import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import HumanVerification from '../components/HumanVerification';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSecureForm } from '../hooks/useSecureForm';

export default function FreeEstimatePage() {
  usePageMeta({
    title: 'Free Estimate - Vanjerrickos Cleaning Services LLC',
    description: 'Vanjerrickos Cleaning Services LLC',
    keywords: 'Vanjerrickos Cleaning Services LLC',
  });

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    cell: '',
    email: '',
    address: '',
    message: '',
  });

  const {
    challengePrompt,
    challengeAnswer,
    setChallengeAnswer,
    honeypot,
    setHoneypot,
    loadingChallenge,
    regionBlocked,
    submitting,
    error,
    refreshChallenge,
    submitForm,
  } = useSecureForm('free-estimate');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitForm(formData);
    if (result.ok) {
      navigate('/free-estimate-send', {
        state: { submitted: true, delivered: true, formData },
      });
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="No-Obligation Quote"
        title="Free Estimate"
        subtitle="Tell us about your residential, commercial, or post-construction cleaning project and we'll provide a transparent, customized estimate."
        breadcrumbLabel="Free Estimate"
      />

      <section className="pg-section pg-section--alt">
        <div className="lp-container">
          <div className="pg-estimate-card">
            <div className="pg-estimate-card__bar">
              <h2>Your Basic Information</h2>
              <span>Or Call Direct: {SITE_CONFIG.phone}</span>
            </div>

            <div className="pg-estimate-card__body">
              <form onSubmit={handleSubmit}>
                <div className="lp-form-grid">
                  <div>
                    <label htmlFor="firstName" className="lp-field-label">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      id="firstName"
                      className="lp-input"
                      placeholder="Enter Your First Name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="lp-field-label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      id="lastName"
                      className="lp-input"
                      placeholder="Enter Your Last Name"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label htmlFor="est-phone" className="lp-field-label">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="est-phone"
                      className="lp-input"
                      placeholder="Enter Your Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="est-cell" className="lp-field-label">
                      Alternate Phone
                    </label>
                    <input
                      type="tel"
                      name="cell"
                      id="est-cell"
                      className="lp-input"
                      placeholder="Enter Your Alternate Phone"
                      value={formData.cell}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label htmlFor="est-email" className="lp-field-label">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="est-email"
                      className="lp-input"
                      placeholder="Enter Your Email Address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="est-address" className="lp-field-label">
                      Contact Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      id="est-address"
                      className="lp-input"
                      placeholder="Enter Your Contact Address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="lp-field--full">
                    <label htmlFor="est-message" className="lp-field-label">
                      Message
                    </label>
                    <textarea
                      name="message"
                      id="est-message"
                      rows="6"
                      className="lp-textarea"
                      placeholder="Type Your Message"
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>
                  <HumanVerification
                    idPrefix="estimate"
                    prompt={challengePrompt}
                    answer={challengeAnswer}
                    onAnswerChange={setChallengeAnswer}
                    honeypot={honeypot}
                    onHoneypotChange={setHoneypot}
                    loading={loadingChallenge}
                    regionBlocked={regionBlocked}
                    error={error}
                    onRefresh={refreshChallenge}
                  />

                  <div className="lp-field--full">
                    <button
                      type="submit"
                      className="lp-btn lp-btn--primary lp-quote__submit"
                      disabled={submitting || regionBlocked}
                    >
                      <span>{submitting ? 'Sending Estimate Request...' : 'Send Now'}</span>
                      <i
                        className={`fa ${submitting ? 'fa-spinner fa-spin' : 'fa-arrow-right'}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
