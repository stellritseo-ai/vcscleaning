import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { useSecureForm } from '../hooks/useSecureForm';
import HumanVerification from './HumanVerification';

export default function ContactUsSection() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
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
  } = useSecureForm('request-quote');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitForm(formData);
    if (result.ok) {
      navigate('/request-quote-send', {
        state: { submitted: true, delivered: true, formData },
      });
    }
  };

  return (
    <section className="lp-quote" id="free-estimate-home">
      <div className="lp-container">
        <div className="lp-section-head">
          <span className="lp-pill-eyebrow">
            <span className="lp-pulse-dot" aria-hidden="true" />
            <span>Get In Touch</span>
          </span>
          <h2>
            Get A <span className="lp-accent-text">Free Quote</span>
          </h2>
          <p>
            Feel free to reach out for a complimentary consultation across Hartford County, CT.
          </p>
        </div>

        <div className="lp-quote__grid">
          <div className="lp-quote__form-card">
            <p className="lp-quote__desc">
              At Vanjerricko’s Cleaning Service, LLC, the{' '}
              <Link to="/best-cleaning-company-in-hartford">
                best cleaning company in Hartford
              </Link>
              , we treat every project like it’s our own, ensuring top-notch care and attention.
              Our goal is to elevate the cleanliness of your space, enhancing your quality of life.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="lp-form-grid">
                <div>
                  <label htmlFor="quote-name" className="lp-field-label">
                    Full Name
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    name="fullName"
                    className="lp-input"
                    placeholder="Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="quote-email" className="lp-field-label">
                    Email Address
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    name="email"
                    className="lp-input"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="quote-phone" className="lp-field-label">
                    Phone Number
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    name="phone"
                    className="lp-input"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="quote-address" className="lp-field-label">
                    Property Address
                  </label>
                  <input
                    id="quote-address"
                    type="text"
                    name="address"
                    className="lp-input"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="lp-field--full">
                  <label htmlFor="quote-message" className="lp-field-label">
                    Message
                  </label>
                  <textarea
                    id="quote-message"
                    name="message"
                    className="lp-textarea"
                    placeholder="Message"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
                <HumanVerification
                  idPrefix="quote"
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
                    name="btnSubmit"
                    className="lp-btn lp-btn--primary lp-quote__submit"
                    disabled={submitting || regionBlocked}
                  >
                    <span>{submitting ? 'Sending Quote Request...' : 'Send A Quote'}</span>
                    <i
                      className={`fa ${submitting ? 'fa-spinner fa-spin' : 'fa-arrow-right'}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="lp-quote__map-card">
            <div className="lp-quote__map-head">
              <span className="lp-quote__live-pill">
                <span className="lp-quote__live-dot" aria-hidden="true" />
                <span>Hartford County Live</span>
              </span>
              <span className="lp-quote__map-addr">{SITE_CONFIG.address}</span>
            </div>
            <div className="lp-quote__map-frame">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2974.4997492223406!2d-72.60394702398366!3d41.79599357125083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f3.1!3m3!1m2!1s0x89e65688c215eb9b%3A0x7d94cbe25ac8748e!2s150%20Andover%20Rd%2C%20East%20Hartford%2C%20CT%2006108%2C%20USA!5e0!3m2!1sen!2snp!4v1708108820573!5m2!1sen!2snp"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vanjerrickos Cleaning Services Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
