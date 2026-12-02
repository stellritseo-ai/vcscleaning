import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', to: '/home', matches: ['/', '/home'] },
  {
    label: 'About Us',
    to: '/best-cleaning-company-in-hartford',
    matches: ['/about', '/best-cleaning-company-in-hartford'],
  },
  {
    label: 'Services',
    to: '/best-post-construction-cleaning-service-in-hartford',
    matches: [
      '/services',
      '/best-post-construction-cleaning-service-in-hartford',
      '/best-post-construction-cleaning-in-hartford',
    ],
  },
  {
    label: 'Blog',
    to: '/affordable-cleaning-service-in-hartford',
    matches: [
      '/affordable-cleaning-service-in-hartford',
      '/professional-janitorial-maintenance-in-hartford',
      '/best-deep-clean-service-in-hartford',
      '/reliable-move-in-service-in-hartford',
      '/top-post-constuction-cleaning-company-in-hartford',
    ],
  },
  { label: 'Projects', to: '/portfolios', matches: ['/portfolios'] },
  { label: 'Reviews', to: '/reviews', matches: ['/reviews'] },
  { label: 'Contact Us', to: '/contact', matches: ['/contact'] },
];

export default function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [socialActive, setSocialActive] = useState(false);

  const path = location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className={`vcs-header${scrolled ? ' is-scrolled' : ''}`}>
        {/* Top Utility Bar: Email Us, Service Area & Social Media Icons */}
        <div className="vcs-topbar">
          <div className="lp-container vcs-topbar__inner">
            <div className="vcs-topbar__info">
              <a
                href={`mailto:${SITE_CONFIG.headerEmail}`}
                className="vcs-topbar__item"
                title={`Email ${SITE_CONFIG.headerEmail}`}
              >
                <span className="vcs-topbar__icon" aria-hidden="true">
                  <i className="fa fa-envelope" />
                </span>
                <span className="vcs-topbar__label">Email Us:</span>
                <span className="vcs-topbar__val">{SITE_CONFIG.headerEmail}</span>
              </a>

              <span className="vcs-topbar__sep" aria-hidden="true" />

              <div className="vcs-topbar__item">
                <span className="vcs-topbar__icon" aria-hidden="true">
                  <i className="fa fa-map-marker" />
                </span>
                <span className="vcs-topbar__label">Service Area:</span>
                <span className="vcs-topbar__val">{SITE_CONFIG.address}</span>
              </div>
            </div>

            <div className="vcs-topbar__right">
              <span className="vcs-topbar__hours">
                <span className="vcs-topbar__dot" aria-hidden="true" />
                <span>Mon–Sat 8 AM – 5 PM &middot; 24/7 Emergency</span>
              </span>

              <span className="vcs-topbar__sep vcs-topbar__sep--hours" aria-hidden="true" />

              <div className="vcs-topbar__socials">
                <a
                  href="https://www.facebook.com/vanjerrickoscleaning/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <i className="fa fa-facebook" aria-hidden="true" />
                </a>
                <a
                  href="https://www.facebook.com/vanjerrickoscleaning/photos"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <i className="fa fa-instagram" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Sticky Navigation Bar */}
        <div className="vcs-navrow">
          <div className="lp-container">
            {/* Desktop 3-Zone Layout: Logo | Pill Nav | Free Estimate + Call Direct */}
            <div className="vcs-navrow__desktop">
              <Link to="/" className="vcs-brand" title={SITE_CONFIG.companyName}>
                <img
                  src="/images/logo.png"
                  alt={SITE_CONFIG.companyName}
                  width="278"
                  height="210"
                />
              </Link>

              <nav aria-label="Primary navigation">
                <ul className="vcs-pill-nav">
                  {NAV_ITEMS.map((item) => {
                    const active = item.matches.includes(path);
                    return (
                      <li key={item.to} className={active ? 'active' : ''}>
                        <Link
                          to={item.to}
                          title={item.label}
                          aria-current={active ? 'page' : undefined}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="vcs-navrow__actions">
                <Link to="/free-estimate" className="vcs-navrow__estimate">
                  <i className="fa fa-file-text-o" aria-hidden="true" />
                  <span>Free Estimate</span>
                </Link>

                <a href={`tel:${SITE_CONFIG.phone}`} className="vcs-navrow__call">
                  <span className="vcs-navrow__call-icon" aria-hidden="true">
                    <i className="fa fa-phone" />
                  </span>
                  <span className="vcs-navrow__call-text">
                    <span className="vcs-navrow__call-label">Call Direct</span>
                    <span className="vcs-navrow__call-num">{SITE_CONFIG.phone}</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Mobile Compact Bar */}
            <div className="vcs-navrow__mobile">
              <Link to="/" className="vcs-navrow__mobile-logo" title={SITE_CONFIG.companyName}>
                <img
                  src="/images/logo.png"
                  alt={SITE_CONFIG.companyName}
                  width="120"
                  height="90"
                />
              </Link>

              <div className="vcs-navrow__mobile-actions">
                <Link to="/free-estimate" className="vcs-mobile-pill vcs-mobile-pill--navy">
                  Estimate
                </Link>
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="vcs-mobile-pill vcs-mobile-pill--accent"
                >
                  <i className="fa fa-phone" aria-hidden="true" />
                  <span>Call</span>
                </a>
                <button
                  type="button"
                  className="vcs-mobile-toggle"
                  onClick={() => setOpen((v) => !v)}
                  aria-label="Toggle navigation menu"
                  aria-expanded={open}
                >
                  <i className={`fa ${open ? 'fa-times' : 'fa-bars'}`} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer */}
        <div className={`vcs-mobile-drawer${open ? ' is-open' : ''}`} aria-hidden={!open}>
          <div className="vcs-mobile-drawer__inner">
            <div className="vcs-mobile-drawer__card">
              <span className="vcs-mobile-drawer__card-tag">Residential &amp; Commercial</span>
              <h4>Need a Spotless Space?</h4>
              <p>Request a free, no-obligation cleaning quote across Hartford County, CT.</p>
              <Link
                to="/free-estimate"
                className="lp-btn lp-btn--primary"
                style={{ width: '100%' }}
              >
                <span>Request Free Estimate</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>

            <nav aria-label="Mobile navigation">
              <ul className="vcs-mobile-drawer__links">
                {NAV_ITEMS.map((item) => {
                  const active = item.matches.includes(path);
                  return (
                    <li key={item.to} className={active ? 'active' : ''}>
                      <Link to={item.to} aria-current={active ? 'page' : undefined}>
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="vcs-mobile-drawer__contact">
              <a href={`mailto:${SITE_CONFIG.headerEmail}`}>
                <i className="fa fa-envelope" aria-hidden="true" />
                <span>{SITE_CONFIG.headerEmail}</span>
              </a>
              <span>
                <i className="fa fa-map-marker" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Social Share Display */}
      <div className="social_media_block">
        <div
          className="share_icon"
          onMouseEnter={() => setSocialActive(true)}
          onMouseLeave={() => setSocialActive(false)}
        >
          <i className="fa fa-share-alt" aria-hidden="true" />
          <div className={`social_icon${socialActive ? ' active' : ''}`}>
            <ul>
              <li>
                <a
                  href="https://www.facebook.com/vanjerrickoscleaning/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook"
                  aria-label="Facebook"
                >
                  <i className="fa fa-facebook" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/vanjerrickoscleaning/photos"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <i className="fa fa-instagram" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
