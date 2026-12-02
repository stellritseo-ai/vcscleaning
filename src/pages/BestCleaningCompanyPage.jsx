import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import Achievement from '../components/Achievement';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

const JSON_LD = {
  '@context': 'https://schema.org/',
  '@type': 'WebSite',
  name: 'Vanjerrickos Cleaning Service | Best Cleaning Company in Hartford',
  url: 'https://vcscleaningllc.com',
  potentialAction: {
    '@type': 'SearchAction',
    target:
      'https://vcscleaningllc.com/best-cleaning-company-in-hartford{search_term_string}https://vcscleaningllc.com/best-cleaning-company-in-hartford',
    'query-input': 'required name=search_term_string',
  },
};

const WHY_ITEMS = [
  "We're focused on your satisfaction—and safety.",
  'We use environment friendly cleaning products.',
  'Our Detail clean rotation system ensures every part of your space gets a deep cleaning.',
  'We can come as often as you like - your Cleaning schedule can be tailored to your needs.',
  'You can customize our cleaning services to meet your needs and concerns.',
];

const INCLUDED_AREAS = [
  'Kitchens',
  'Bathrooms',
  'Sleeping Areas',
  'Living Areas',
  'Hardwood Floors',
  'Carpet and Area Rugs',
  'Manufactured Flooring',
  'Appliances',
];

export default function BestCleaningCompanyPage() {
  usePageMeta({
    title: 'Discover the Best Cleaning Company in Hartford | Vanjerrickos',
    description:
      'For over 13 years, Vanjerrickos has been the best cleaning company in Hartford, delivering top-notch services with a smile!',
    keywords: 'Best Cleaning Company in Hartford',
    jsonLd: JSON_LD,
  });

  return (
    <>
      <PageBanner
        eyebrow="About Vanjerrickos"
        title="Vanjerricko’s Cleaning Services"
        subtitle="For over 13 years, Vanjerrickos has been the best cleaning company in Hartford—delivering eco-friendly residential, commercial, and real estate cleaning with a smile."
        breadcrumbLabel="About Us"
      />

      <section className="pg-section">
        <div className="lp-container">
          <div className="pg-about-grid">
            <div className="pg-card">
              <span className="lp-pill-eyebrow">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>Best Cleaning Company in Hartford</span>
              </span>
              <h2 className="pg-h2">Welcome to Vanjerricko’s Cleaning Services LLC</h2>
              <div className="lp-divider" aria-hidden="true">
                <span className="lp-divider__bar" />
                <span className="lp-divider__sub" />
              </div>

              <p className="pg-body">
                In a world where cleanliness is paramount, we understand the challenges of
                maintaining a pristine environment amidst life&apos;s demands.
              </p>
              <p className="pg-body">
                At Vanjerricko’s Cleaning Services LLC, <b>Best Cleaning Company in Hartford</b>,
                your satisfaction and safety are our priorities. We exclusively use environmentally
                friendly cleaning products and employ the Detail-Clean Rotation System to ensure a
                thorough cleaning of every nook and cranny in your space.
              </p>
              <p className="pg-body">
                Whether you opt for ongoing services or a one-time clean, our flexible scheduling
                allows you to customize your cleaning plan. From kitchens to hardwood floors, our
                expert team is equipped to handle any cleaning project.
              </p>

              <div style={{ marginTop: '28px' }}>
                <h3 className="pg-h3">
                  Why Choose Vanjerricko’s Cleaning Services, Best Cleaning Company in Hartford
                </h3>
                <ul className="pg-checklist">
                  {WHY_ITEMS.map((item) => (
                    <li key={item}>
                      <span className="pg-checklist__icon" aria-hidden="true">
                        <i className="fa fa-check" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pg-about-side">
              <div className="pg-about-img">
                <img
                  src="/images/about-wrap.jpg"
                  alt="Vanjerrickos Cleaning Services LLC in Hartford County"
                  loading="lazy"
                />
              </div>

              <div className="pg-card pg-card--soft">
                <h3 className="pg-h3">Our Services Include</h3>
                <ul className="pg-checklist pg-checklist--2col">
                  {INCLUDED_AREAS.map((area) => (
                    <li key={area}>
                      <span className="pg-checklist__icon" aria-hidden="true">
                        <i className="fa fa-check" />
                      </span>
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pg-two-col">
            <div className="pg-card">
              <span className="lp-pill-eyebrow">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>Your Time, Our Priority</span>
              </span>
              <h3 className="pg-h3">Choose the Cleaning Services That Suit You</h3>
              <p className="pg-body">
                Rather than spending hours on cleaning, entrust the task to our professionals. Free
                yourself to focus on what truly matters – yourself, your career, and your loved
                ones.
              </p>
              <p className="pg-body">
                Whether you prefer weekly cleanings, a one-time service, or specific a la carte
                items, we the <b>Best Cleaning Company in Hartford</b> are here to accommodate your
                needs. Our goal is to alleviate the burden of cleaning from your shoulders, giving
                you the freedom to enjoy your time.
              </p>
            </div>

            <div className="pg-card">
              <span className="lp-pill-eyebrow">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>Complimentary Consultation</span>
              </span>
              <h3 className="pg-h3">Call for a Free Estimate</h3>
              <p className="pg-body">
                Say goodbye to the stress of end-of-day cleaning. Trust Vanjerrickos Cleaning
                Services LLC the <b>Best Cleaning Company in Hartford</b> for professional,
                friendly, and efficient cleaning. Our adherence to strict cleaning standards and use
                of eco-friendly products ensure a spotless property without compromising the
                environment or your loved ones.
              </p>
              <div className="lp-welcome__actions" style={{ marginTop: '20px' }}>
                <Link to="/free-estimate" className="lp-btn lp-btn--primary">
                  <span>Request Free Estimate</span>
                  <i className="fa fa-arrow-right" aria-hidden="true" />
                </Link>
                <a href={`tel:${SITE_CONFIG.phone}`} className="lp-btn lp-btn--navy">
                  <i className="fa fa-phone" aria-hidden="true" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Achievement />
    </>
  );
}
