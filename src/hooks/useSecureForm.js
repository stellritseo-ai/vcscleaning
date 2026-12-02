import { useCallback, useEffect, useState } from 'react';

function extractErrorMessage(data, fallback) {
  if (typeof data?.error === 'string' && data.error.trim()) return data.error;
  if (typeof data?.error?.message === 'string' && data.error.message.trim()) {
    return data.error.message;
  }
  if (typeof data?.message === 'string' && data.message.trim()) return data.message;
  return fallback;
}

export function useSecureForm(formType) {
  const [challengeToken, setChallengeToken] = useState('');
  const [challengePrompt, setChallengePrompt] = useState('');
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loadingChallenge, setLoadingChallenge] = useState(true);
  const [regionBlocked, setRegionBlocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadChallenge = useCallback(async () => {
    setLoadingChallenge(true);
    setChallengeAnswer('');
    try {
      const res = await fetch('/api/form-challenge', {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 403 && data?.code === 'REGION_BLOCKED') {
        setRegionBlocked(true);
        setError(
          extractErrorMessage(
            data,
            'Form submissions from your region are currently not accepted.'
          )
        );
        setChallengeToken('');
        setChallengePrompt('');
        return;
      }
      if (!res.ok || !data?.ok) {
        setError(
          extractErrorMessage(
            data,
            'Could not load human verification. Please click New Question or call (860) 268-6686.'
          )
        );
        return;
      }
      setRegionBlocked(false);
      setChallengeToken(String(data.token || ''));
      setChallengePrompt(String(data.prompt || ''));
      setError('');
    } catch {
      setError('Unable to reach the form server. Please refresh or call (860) 268-6686.');
    } finally {
      setLoadingChallenge(false);
    }
  }, []);

  useEffect(() => {
    loadChallenge();
  }, [loadChallenge]);

  const submitForm = useCallback(
    async (formData) => {
      if (regionBlocked) {
        setError('Form submissions from your region are currently not accepted.');
        return { ok: false };
      }

      if (!challengeToken) {
        setError('Human verification is still loading. Please click New Question and try again.');
        return { ok: false };
      }

      if (!challengeAnswer.trim()) {
        setError('Please solve the human verification question before submitting.');
        return { ok: false };
      }

      setSubmitting(true);
      setError('');

      try {
        const res = await fetch('/api/submit-form', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            formType,
            website: honeypot,
            challengeToken,
            challengeAnswer: challengeAnswer.trim(),
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (res.status === 403 && data?.code === 'REGION_BLOCKED') {
          setRegionBlocked(true);
          setError(
            extractErrorMessage(
              data,
              'Form submissions from your region are currently not accepted.'
            )
          );
          return { ok: false };
        }

        if (!res.ok || !data?.ok) {
          const errMsg = extractErrorMessage(data, 'Unable to submit form. Please try again.');
          setError(errMsg);
          if (data?.code !== 'VALIDATION_ERROR') {
            loadChallenge();
          }
          return { ok: false, error: errMsg };
        }

        return { ok: true, message: data.message, messageId: data.messageId };
      } catch {
        setError('Network error while sending your request. Please call (860) 268-6686.');
        return { ok: false };
      } finally {
        setSubmitting(false);
      }
    },
    [challengeAnswer, challengeToken, formType, honeypot, loadChallenge, regionBlocked]
  );

  return {
    challengePrompt,
    challengeAnswer,
    setChallengeAnswer,
    honeypot,
    setHoneypot,
    loadingChallenge,
    regionBlocked,
    submitting,
    error,
    setError,
    refreshChallenge: loadChallenge,
    submitForm,
  };
}
