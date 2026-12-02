import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

const REASONS = [
  {
    icon: '/images/why-icon-1.png',
    width: 46,
    height: 46,
    title: 'Your Satisfaction is Our Priority',
    description:
      'We are dedicated to providing an exceptional experience for our customers on every project.',
  },
  {
    icon: '/images/why-icon-2.png',
    width: 55,
    height: 51,
    title: 'Expect Great Results',
    description:
      'With our experienced team, you can rest assured that your project will be completed on time.',
  },
  {
    icon: '/images/why-icon-3.png',
    width: 55,
    height: 55,
    title: 'Service to Suit Your Schedule',
    description:
      'We offer 24/7 service and clean after hours and on weekends to avoid disruptions of your business operations.',
  },
  {
    icon: '/images/why-icon-4.png',
    width: 61,
    height: 35,
    title: 'Trust Our Team',
    description:
      'Whether you need a one-time cleanup or ongoing maintenance, we have the experience, training, and equipment to care for your property.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="lp-why">
      <div className="lp-container">
        <div className="lp-why__grid">
          <div className="lp-why__media-card">
            <img
              src="/images/why-choose-thum.png"
              alt="Why choose Vanjerrickos Cleaning Services"
              width="585"
              height="669"
              loading="lazy"
            />
            <div className="lp-why__media-scrim" aria-hidden="true" />
            <div className="lp-why__glass-badge">
              <div>
                <p className="lp-why__glass-eyebrow">Vanjerrickos Quality</p>
                <p className="lp-why__glass-title">Hartford County Cleaning Specialists</p>
              </div>
              <span className="lp-why__glass-pill">13+ Years</span>
            </div>
          </div>

          <div>
            <span className="lp-pill-eyebrow">
              <span className="lp-ping-dot" aria-hidden="true" />
              <span>Why Choose Us</span>
            </span>

            <h2 className="lp-why__title">
              We Care For Your Home{' '}
              <span className="lp-accent-text">Like It’s Our Own.</span>
            </h2>

            <ul className="lp-why__list">
              {REASONS.map((reason) => (
                <li key={reason.title} className="lp-why__item">
                  <div className="lp-why__icon">
                    <img
                      src={reason.icon}
                      alt=""
                      width={reason.width}
                      height={reason.height}
                      loading="lazy"
                    />
                  </div>
                  <div className="lp-why__item-text">
                    <h4>{reason.title}</h4>
                    <p>{reason.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="lp-why__actions">
              <Link to="/services" className="lp-btn lp-btn--navy">
                <span>Explore Services</span>
              </Link>
              <a href={`tel:${SITE_CONFIG.phone}`} className="lp-btn lp-btn--primary">
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
