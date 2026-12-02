import { SITE_CONFIG } from '../config/siteConfig';

const STEPS = [
  {
    num: 1,
    icon: '/images/how1.png',
    width: 45,
    height: 42,
    title: 'Pick a Suitable Plan',
    description:
      'What type of services are you searching for—a reliable weekly, bi-weekly, monthly, or one-time cleaning service provider?',
    showCall: true,
  },
  {
    num: 2,
    icon: '/images/how2.png',
    width: 40,
    height: 39,
    title: 'Set Your Schedule',
    description:
      'No matter what your cleaning needs may be, our dedicated local cleaning company can help. Schedule the house cleaning service you need now.',
    showCall: false,
  },
  {
    num: 3,
    icon: '/images/how3.png',
    width: 48,
    height: 40,
    title: 'Get Things Done',
    description:
      'Vanjerrickos Cleaning will meet with you and work together to establish what makes most sense for your cleaning needs during our FREE in-home consultation.',
    showCall: false,
  },
];

export default function HowWeWork() {
  return (
    <section className="lp-steps">
      <div className="lp-container">
        <div className="lp-section-head">
          <span className="lp-pill-eyebrow">
            <span className="lp-pulse-dot" aria-hidden="true" />
            <span>Step By Step Process</span>
          </span>
          <h2>
            How We <span className="lp-accent-text">Work</span>
          </h2>
          <p>Get amazing cleaning in 3 simple steps</p>
        </div>

        <div className="lp-steps__grid">
          {STEPS.map((item) => (
            <div key={item.num} className="lp-step-card">
              <div className="lp-step-node">
                <span className="lp-step-node__num" aria-hidden="true">
                  {item.num}
                </span>
                <img
                  src={item.icon}
                  alt=""
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.showCall && (
                <div className="lp-step-card__cta">
                  <a href={`tel:${SITE_CONFIG.phone}`} className="lp-btn lp-btn--navy">
                    <i className="fa fa-phone" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
