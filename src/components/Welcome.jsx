import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

const PILLARS = [
  {
    icon: 'fa-building-o',
    title: 'Residential & Commercial',
    sub: 'Homes, offices & industrial',
  },
  {
    icon: 'fa-refresh',
    title: 'Detail-Clean System',
    sub: 'Precision rotation standards',
  },
  {
    icon: 'fa-shield',
    title: 'Satisfaction Guaranteed',
    sub: 'Family-owned & insured',
  },
];

export default function Welcome() {
  return (
    <section className="lp-welcome">
      <div className="lp-container">
        <div className="lp-welcome__grid">
          {/* Left Column: Organic Two-Photo Collage + Anchored Trust Cards */}
          <div className="lp-welcome__media">
            <div className="lp-welcome__dots-bg" aria-hidden="true" />

            <div className="lp-welcome__collage">
              <img
                src="/images/welcome.png"
                alt="Vanjerrickos Cleaning Services LLC fleet van and commercial floor cleaning specialist"
                width="505"
                height="656"
                loading="lazy"
              />
            </div>

            {/* Top-Right Pocket: BBB A+ Accredited Card */}
            <div className="lp-welcome__bbb-card">
              <img
                src="/images/bbb.png"
                alt="Better Business Bureau A+ Accredited Business"
                width="186"
                height="185"
                loading="lazy"
              />
              <div className="lp-welcome__bbb-text">
                <span className="lp-welcome__bbb-rating">A+ Rating</span>
                <span className="lp-welcome__bbb-sub">BBB Accredited</span>
              </div>
            </div>

            {/* Bottom-Left Pocket: Years of Experience Card */}
            <div className="lp-welcome__exp-card">
              <div className="lp-welcome__exp-top">
                <span className="lp-welcome__exp-num">13+</span>
                <span className="lp-welcome__exp-label">
                  Years Of
                  <br />
                  Experience
                </span>
              </div>
              <span className="lp-welcome__exp-foot">
                <i className="fa fa-map-marker" aria-hidden="true" />
                <span>East Hartford &amp; CT</span>
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Story, Pillars & Actions */}
          <div className="lp-welcome__content">
            <span className="lp-pill-eyebrow">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>Welcome To Vanjerrickos</span>
            </span>

            <h2 className="lp-welcome__title">
              Vanjerrickos Cleaning Services LLC,{' '}
              <span className="lp-accent-text">The Best Real Estate Cleaning in Hartford</span>
            </h2>

            <div className="lp-divider" aria-hidden="true">
              <span className="lp-divider__bar" />
              <span className="lp-divider__sub" />
            </div>

            <div className="lp-welcome__copy">
              <p className="lp-welcome__lead">
                Welcome to Vanjerricko&rsquo;s Cleaning Service, LLC, your{' '}
                <b>Best Real Estate Cleaning in Hartford</b> for over 13 years and counting. As a
                family-owned business based in East Hartford, CT County, we proudly extend our
                services to neighboring counties, ensuring homes, offices, and industrial spaces
                gleam with perfection.
              </p>

              <p className="lp-welcome__body">
                Specializing in residential, commercial, and industrial cleaning, we tackle every
                task with precision and pride. Our vision is simple yet ambitious: to be the most
                sought-after provider of residential and commercial cleaning services in the region.
                No task is too big or too small for our dedicated team; we approach each job with
                enthusiasm, professionalism, and a smile—leaving your space immaculate and your
                satisfaction guaranteed.
              </p>
            </div>

            <div className="lp-welcome__pillars">
              {PILLARS.map((item) => (
                <div key={item.title} className="lp-welcome__pillar">
                  <span className="lp-welcome__pillar-icon" aria-hidden="true">
                    <i className={`fa ${item.icon}`} />
                  </span>
                  <div className="lp-welcome__pillar-text">
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="lp-welcome__footer">
              <div className="lp-welcome__actions">
                <Link to="/free-estimate" className="lp-btn lp-btn--primary">
                  <span>Book an Appointment</span>
                  <i className="fa fa-arrow-right" aria-hidden="true" />
                </Link>
                <Link to="/about" className="lp-btn lp-btn--outline">
                  <span>Read More</span>
                </Link>
              </div>

              <a href={`tel:${SITE_CONFIG.phone}`} className="lp-welcome__call">
                <span className="lp-welcome__call-icon" aria-hidden="true">
                  <i className="fa fa-phone" />
                </span>
                <span className="lp-welcome__call-meta">
                  <span className="lp-welcome__call-kicker">Speak With Us</span>
                  <span className="lp-welcome__call-num">{SITE_CONFIG.phone}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
