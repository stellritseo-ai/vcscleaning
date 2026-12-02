export default function HumanVerification({
  idPrefix,
  prompt,
  answer,
  onAnswerChange,
  honeypot,
  onHoneypotChange,
  loading,
  regionBlocked,
  error,
  onRefresh,
}) {
  const errorText =
    typeof error === 'string'
      ? error
      : typeof error?.message === 'string'
        ? error.message
        : '';

  return (
    <div className="lp-field--full">
      {/* Hidden Honeypot Trap (Invisible to real visitors; catches automated bots) */}
      <div className="lp-hp-field" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => onHoneypotChange(e.target.value)}
        />
      </div>

      {/* Human Verification Box */}
      <div className={`lp-verify-box${regionBlocked ? ' is-blocked' : ''}`}>
        <div className="lp-verify-box__head">
          <span className="lp-verify-box__badge">
            <i className="fa fa-shield" aria-hidden="true" />
            <span>Human Verification</span>
          </span>
          {!regionBlocked && (
            <button
              type="button"
              className="lp-verify-box__refresh"
              onClick={onRefresh}
              disabled={loading}
              aria-label="Refresh verification question"
            >
              <i className={`fa fa-refresh${loading ? ' fa-spin' : ''}`} aria-hidden="true" />
              <span>New Question</span>
            </button>
          )}
        </div>

        {regionBlocked ? (
          <p className="lp-verify-box__blocked">
            Form submissions from your region are currently unavailable.
          </p>
        ) : (
          <div className="lp-verify-box__row">
            <label htmlFor={`${idPrefix}-verify`} className="lp-verify-box__prompt">
              {loading ? 'Loading verification...' : prompt || 'Click New Question to verify'}
            </label>
            <input
              id={`${idPrefix}-verify`}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={3}
              className="lp-input lp-verify-box__input"
              placeholder="Answer"
              value={answer}
              onChange={(e) => onAnswerChange(e.target.value.replace(/[^0-9]/g, ''))}
              disabled={loading || !prompt}
              required
            />
          </div>
        )}
      </div>

      {errorText && (
        <div className="lp-form-alert" role="alert">
          <i className="fa fa-exclamation-circle" aria-hidden="true" />
          <span>{errorText}</span>
        </div>
      )}
    </div>
  );
}
