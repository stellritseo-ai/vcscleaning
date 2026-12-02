import { Link, useLocation } from 'react-router-dom';

export default function FormResultPage({ type }) {
  const location = useLocation();
  const state = location.state;
  const data = state?.formData || {};

  let errorMessage = null;
  if (!state?.submitted) {
    errorMessage = 'Sorry! You are not enter your Full Name.';
  } else if (type === 'free-estimate') {
    if (!data.firstName?.trim()) errorMessage = 'Sorry! You are not enter your Full Name.';
    else if (!data.email?.trim()) errorMessage = 'Sorry! You are not enter your Email Address.';
    else if (!data.phone?.trim()) errorMessage = 'Sorry! You are not enter your Phone Number.';
  } else {
    if (!data.fullName?.trim()) errorMessage = 'Sorry! You are not enter your Full Name.';
    else if (!data.email?.trim()) errorMessage = 'Sorry! You are not enter your Email Address.';
    else if (!data.phone?.trim()) errorMessage = 'Sorry! You are not enter your Phone Number.';
  }

  const successMessage =
    type === 'reviews'
      ? 'Your review has been submitted. Thank you!'
      : "Your request is complete. We'll get back to you soon. Thank you!";

  const isError = Boolean(errorMessage);

  return (
    <section className="pg-result">
      <div className="lp-container">
        <div className="pg-result__card">
          <div className={`pg-result__icon ${isError ? 'pg-result__icon--err' : 'pg-result__icon--ok'}`}>
            <i className={`fa ${isError ? 'fa-exclamation-triangle' : 'fa-check'}`} aria-hidden="true" />
          </div>
          <h1>{isError ? 'Missing Information' : 'Request Received'}</h1>
          <p>{isError ? errorMessage : successMessage}</p>
          <div className="pg-notfound__actions">
            <Link to="/home" className="lp-btn lp-btn--primary">
              <span>Back to Homepage</span>
            </Link>
            <Link to="/contact" className="lp-btn lp-btn--outline">
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
