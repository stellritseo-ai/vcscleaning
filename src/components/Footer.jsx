import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="vcs-footer">
      <div className="vcs-footer__glow-1" aria-hidden="true" />
      <div className="vcs-footer__glow-2" aria-hidden="true" />

      <div className="lp-container vcs-footer__inner">
        <div className="vcs-footer__grid">
          {/* Brand Column */}
          <div>
            <Link to="/" className="vcs-footer__logo-wrap" title={SITE_CONFIG.companyName}>
              <img
                src="/images/logo.png"
                alt={SITE_CONFIG.companyName}
                width="160"
                height="120"
                loading="lazy"
              />
            </Link>

            <p className="vcs-footer__desc">
              Welcome to Vanjerricko’s Cleaning Service, LLC, your trusted partner in cleanliness
              for over 13 years and counting. Family-owned in East Hartford, CT, serving homes,
              offices, and industrial spaces across neighboring counties.
            </p>

            <div className="vcs-footer__socials">
              <a
                href="https://www.facebook.com/vanjerrickoscleaning/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="fa fa-facebook" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/vanjerrickoscleaning/photos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="fa fa-instagram" aria-hidden="true" />
              </a>
            </div>

            <div className="vcs-footer__badges">
              <span className="vcs-footer__badge">
                <span className="vcs-footer__badge-dot" aria-hidden="true" />
                <span>13+ Years Experience</span>
              </span>
              <span className="vcs-footer__badge">
                <span className="vcs-footer__badge-dot" aria-hidden="true" />
                <span>Licensed &amp; Insured</span>
              </span>
              <span className="vcs-footer__badge">
                <span className="vcs-footer__badge-dot" aria-hidden="true" />
                <span>BBB Accredited</span>
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="vcs-footer__col-title">Quick Links</h5>
            <ul className="vcs-footer__links">
              <li>
                <Link to="/home">Home</Link>
              </li>
              <li>
                <Link to="/best-cleaning-company-in-hartford">About Us</Link>
              </li>
              <li>
                <Link to="/best-post-construction-cleaning-service-in-hartford">Services</Link>
              </li>
              <li>
                <Link to="/affordable-cleaning-service-in-hartford">Blog</Link>
              </li>
              <li>
                <Link to="/portfolios">Projects</Link>
              </li>
              <li>
                <Link to="/reviews">Reviews</Link>
              </li>
              <li>
                <Link to="/free-estimate">Free Estimate</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h5 className="vcs-footer__col-title">Contact Us</h5>
            <ul className="vcs-footer__contacts">
              <li>
                <a href={`tel:${SITE_CONFIG.phone}`} className="vcs-footer__contact">
                  <span className="vcs-footer__contact-icon" aria-hidden="true">
                    <i className="fa fa-phone" />
                  </span>
                  <span>
                    <span className="vcs-footer__contact-label">Phone Number</span>
                    <span className="vcs-footer__contact-val">{SITE_CONFIG.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE_CONFIG.email}`} className="vcs-footer__contact">
                  <span className="vcs-footer__contact-icon" aria-hidden="true">
                    <i className="fa fa-envelope" />
                  </span>
                  <span>
                    <span className="vcs-footer__contact-label">Email Address</span>
                    <span className="vcs-footer__contact-val">{SITE_CONFIG.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <div className="vcs-footer__contact">
                  <span className="vcs-footer__contact-icon" aria-hidden="true">
                    <i className="fa fa-map-marker" />
                  </span>
                  <span>
                    <span className="vcs-footer__contact-label">Areas We Serve</span>
                    <span className="vcs-footer__contact-val">
                      {SITE_CONFIG.address} &amp; Surrounding Counties
                    </span>
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Service Hours Boxed Card */}
          <div>
            <h5 className="vcs-footer__col-title">Hours Of Operation</h5>
            <div className="vcs-footer__hours-box">
              <span className="vcs-footer__hours-status">
                <span className="lp-ping-dot" aria-hidden="true" />
                <span>24/7 Emergency Active</span>
              </span>
              <p>
                <strong>Standard Hours:</strong>
                Monday - Saturday : 8 AM - 5 PM
                <br />
                Sat - Sun : By Appointment
              </p>
              <p>
                <strong>Areas We Serve:</strong>
                All the counties surrounding Hartford County
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="vcs-footer__bottom">
          <span>
            Copyright © {currentYear} - Vanjerrickos Cleaning Services LLC. All Rights Reserved.
            Designed By:{' '}
            <a
              href="http://stellrit.com"
              target="_blank"
              rel="noopener noreferrer"
              title="StellR IT Inc"
            >
              Stellr IT Inc
            </a>
          </span>

          <button
            type="button"
            className="vcs-footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <span>Back to Top</span>
            <i className="fa fa-arrow-up" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
