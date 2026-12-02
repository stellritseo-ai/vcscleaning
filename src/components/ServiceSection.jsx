import { Link } from 'react-router-dom';

const SERVICES = [
  {
    title: 'Move In & Move Out Cleaning',
    image: '/images/service-thumbnail-1.png',
    to: '/portfolios',
  },
  {
    title: 'Tile & Grout Cleaning',
    image: '/images/service-thumbnail-2.png',
    to: '/portfolios',
  },
  {
    title: 'Post Construction Cleaning',
    image: '/images/service-thumbnail-3.png',
    to: '/portfolios',
  },
  {
    title: 'Carpet Cleaning Service',
    image: '/images/service-thumbnail-4.png',
    to: '/portfolios',
  },
  {
    title: 'Commercial & Industrial Cleaning',
    image: '/images/service-thumbnail-5.png',
    to: '/portfolios',
  },
  {
    title: 'Property Management Unit Cleanings',
    image: '/images/service-thumbnail-6.png',
    to: '/portfolios',
  },
];

export default function ServiceSection() {
  return (
    <section className="lp-services">
      <div className="lp-container">
        <div className="lp-section-head">
          <span className="lp-pill-eyebrow">
            <span className="lp-pulse-dot" aria-hidden="true" />
            <span>What We Offer</span>
          </span>
          <h2>
            A Cleaning Service That’s <span className="lp-accent-text">Professional &amp; Affordable</span>
          </h2>
          <div className="lp-divider lp-divider--center" aria-hidden="true">
            <span className="lp-divider__bar" />
            <span className="lp-divider__sub" />
          </div>
          <p>
            Tailored cleaning solutions for homes, real estate turnovers, commercial offices, and
            post-construction projects across Hartford County.
          </p>
        </div>

        <div className="lp-services__grid">
          {SERVICES.map((service) => (
            <Link key={service.title} to={service.to} className="lp-service-card">
              <img
                src={service.image}
                alt={service.title}
                width="370"
                height="290"
                loading="lazy"
                className="lp-service-card__img"
              />
              <div className="lp-service-card__scrim" aria-hidden="true" />
              <div className="lp-service-card__body">
                <h3 className="lp-service-card__title">{service.title}</h3>
                <span className="lp-service-card__cta">
                  <span>View Project</span>
                  <i className="fa fa-arrow-right" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="lp-services__footer">
          <Link to="/services" className="lp-btn lp-btn--primary">
            <span>View More Services</span>
            <i className="fa fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
