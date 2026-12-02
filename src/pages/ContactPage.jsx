import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import HumanVerification from '../components/HumanVerification';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSecureForm } from '../hooks/useSecureForm';

export default function ContactPage() {
  usePageMeta({
    title: 'Best Real Estate Cleaning in Hartford - Vanjerrickos Delivers',
    description:
      'Boost your property’s appeal with Vanjerrickos’ expert the best real estate cleaning in Hartford. Perfect for a quick market sale!',
    keywords: 'Best Real Estate Cleaning in Hartford',
  });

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
  } = useSecureForm('contact');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await submitForm(formData);
    if (result.ok) {
      navigate('/contact-send', {
        state: { submitted: true, delivered: true, formData },
      });
    }
  };

  return (
    <>
      <PageBanner
        eyebrow="Get In Touch"
        title="Contact Us"
        subtitle="Have a question, need a personalized cleaning quote, or want to schedule a consultation in Hartford County? We're here to help."
        breadcrumbLabel="Contact Us"
      />

      <section className="pg-section pg-section--alt">
        <div className="lp-container">
          <div className="pg-contact-grid">
            {/* Left Dark Dispatch Card (electrical/GetInTouch.tsx pattern) */}
            <div className="pg-dispatch-card">
              <div>
                <span
                  className="lp-quote__live-pill"
                  style={{ marginBottom: '18px', display: 'inline-flex' }}
                >
                  <span className="lp-quote__live-dot" aria-hidden="true" />
                  <span>Hartford County Dispatch</span>
                </span>
                <h2>Get In Touch With Us</h2>
                <p>
                  We are a locally owned and operated company that values honesty and integrity and
                  treats your home as if it were our own. We offer a variety of services that are
                  customizable to each individual project. You will find us to be competitively
                  priced, paying close attention to the details of each and every project that we
                  are involved with.
                </p>

                <ul className="pg-dispatch-help">
                  <li>
                    <i className="fa fa-check-circle" aria-hidden="true" />
                    <span>Any questions on the services we provide.</span>
                  </li>
                  <li>
                    <i className="fa fa-check-circle" aria-hidden="true" />
                    <span>Get a personalized quote for your project.</span>
                  </li>
                  <li>
                    <i className="fa fa-check-circle" aria-hidden="true" />
                    <span>Schedule a consultation with us — and much more!</span>
                  </li>
                </ul>
              </div>

              <ul className="pg-dispatch-items">
                <li>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="pg-dispatch-item">
                    <span className="pg-dispatch-icon pg-dispatch-icon--call" aria-hidden="true">
                      <i className="fa fa-phone" />
                    </span>
                    <span>
                      <span className="pg-dispatch-label">Phone Number</span>
                      <span className="pg-dispatch-val">{SITE_CONFIG.phone}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="pg-dispatch-item">
                    <span className="pg-dispatch-icon" aria-hidden="true">
                      <i className="fa fa-envelope" />
                    </span>
                    <span>
                      <span className="pg-dispatch-label">Email Address</span>
                      <span className="pg-dispatch-val">{SITE_CONFIG.email}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <div className="pg-dispatch-item">
                    <span className="pg-dispatch-icon" aria-hidden="true">
                      <i className="fa fa-map-marker" />
                    </span>
                    <span>
                      <span className="pg-dispatch-label">Address</span>
                      <span className="pg-dispatch-val">{SITE_CONFIG.address}</span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Right White Elevated Form Card */}
            <div className="lp-quote__form-card">
              <span className="lp-pill-eyebrow">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>Send Us A Message</span>
              </span>
              <h2 className="pg-h2">Contact Us</h2>
              <div className="lp-divider" aria-hidden="true">
                <span className="lp-divider__bar" />
                <span className="lp-divider__sub" />
              </div>
              <p className="lp-quote__desc">Please note all fields are required.</p>

              <form onSubmit={handleSubmit} id="form">
                <div className="lp-form-grid">
                  <div>
                    <label htmlFor="contact-name" className="lp-field-label">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="fullName"
                      className="lp-input"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="lp-field-label">
                      Email *
                    </label>
                    <input
                      id="contact-email"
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
                    <label htmlFor="contact-phone" className="lp-field-label">
                      Phone *
                    </label>
                    <input
                      id="contact-phone"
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
                    <label htmlFor="contact-address" className="lp-field-label">
                      Address *
                    </label>
                    <input
                      id="contact-address"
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
                    <label htmlFor="contact-message" className="lp-field-label">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="lp-textarea"
                      rows="6"
                      placeholder="Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <HumanVerification
                    idPrefix="contact"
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
                      <span>{submitting ? 'Sending Message...' : 'Submit Message'}</span>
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

          <div className="pg-map-wrap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d380763.82071444!2d-73.04847631379518!3d41.79130477721154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f3.1!3m3!1m2!1s0x89e7acaaa7b710b7%3A0xbd6a2db7d9bef222!2sHartford%20County%2C%20CT%2C%20USA!5e0!3m2!1sen!2snp!4v1708467354197!5m2!1sen!2snp"
              allowFullScreen=""
              loading="lazy"
              title="Hartford County Location Map"
            />
          </div>
        </div>
      </section>
    </>
  );
}
