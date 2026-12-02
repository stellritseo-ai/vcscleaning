import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

const POST_CONSTRUCTION_BENEFITS = [
  'Exemplary Cleaning Standards',
  'Detail-Oriented Approach',
  'Environmentally Conscious Practices',
  'Reliable and Efficient Service',
  'Meticulous Attention to Every Detail',
];

const MOVE_IN_LIST = [
  'Cleaning the insides of drawers and cabinets if requested',
  'Cleaning and sanitizing countertops, sinks, bathtubs, showers, and more',
  'Cleaning microwaves, ovens, ranges, and other appliances',
  'Vacuuming all floors and cleaning all wood, vinyl, tile, and other flooring',
  'Spot cleaning doors and door frames',
  'Dusting every surface, including window frames, light fixtures, and ceiling fans',
];

const MOVE_OUT_LIST = [
  'The job will meet your satisfaction',
  'The property will be spotless from corner to corner',
  'Our team will be punctual and complete the work as efficiently as possible',
  'We will use eco-friendly, sustainable cleaning products',
  'Our cleaners are fully trained and insured',
];

const DEEP_CLEAN_LIST = [
  'Moderate cost',
  'Deep cleans dirt and grime that regular cleaning cannot',
  'Leaves floors looking bright and refreshed',
  'Clear Seal protects against staining and allows tile and grout to be cleaned more easily',
];

const COMMERCIAL_LIST = [
  'Professionally trained cleaning staff',
  'Fully bonded and insured services',
  'Customized cleaning solutions to fit your needs',
  'Emergency commercial cleaning',
  'A satisfaction guarantee',
];

const CARPET_LIST = [
  'Advanced Carpet Cleaning Techniques',
  'Deep Stain Removal Expertise',
  'Use of High-Quality Cleaning Products',
  'Thorough and Efficient Cleaning Process',
  "Restoration of Carpet's Original Appearance",
];

const PROPERTY_MGMT_LIST = [
  'Enhanced Property Appearance',
  'Increased Tenant Satisfaction',
  'Preservation of Property Condition',
  'Prevention of Unnecessary Repair Expenses',
];

function CheckList({ items, twoCol = false }) {
  return (
    <ul className={`pg-checklist${twoCol ? ' pg-checklist--2col' : ''}`}>
      {items.map((item) => (
        <li key={item}>
          <span className="pg-checklist__icon" aria-hidden="true">
            <i className="fa fa-check" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  usePageMeta({
    title: 'Vanjerrickos: Best Post-Construction Cleaning Service in Hartford',
    description:
      'Our team at Vanjerrickos ensures the best post-construction cleaning service in Hartford for homes and businesses.',
    keywords: 'Best Post-Construction Cleaning Service in Hartford',
  });

  return (
    <>
      <PageBanner
        eyebrow="Our Services"
        title="Residential, Commercial & Post-Construction Cleaning"
        subtitle="Comprehensive cleaning solutions tailored for homeowners, contractors, real estate professionals, and commercial properties across Hartford County, CT."
        breadcrumbLabel="Services"
      />

      <section className="pg-section pg-section--alt">
        <div className="lp-container pg-service-stack">
          {/* 1. Post-Construction */}
          <article className="pg-card">
            <span className="lp-pill-eyebrow">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>01 &middot; Post-Construction</span>
            </span>
            <h2 className="pg-h2">Best Post-Construction Cleaning Service in Hartford</h2>
            <div className="lp-divider" aria-hidden="true">
              <span className="lp-divider__bar" />
              <span className="lp-divider__sub" />
            </div>
            <p className="pg-body">
              At Vanjerrickos Cleaning Services LLC, we take pride in being the Best
              Post-Construction Cleaning Service in Hartford. With over 13 years of experience, we
              specialize in transforming construction sites into spotless, move-in-ready spaces. Our
              team understands the challenges of post-construction cleanup, from removing fine dust
              to disposing of debris safely and efficiently. We use advanced cleaning equipment and
              eco-friendly products to ensure every surface is thoroughly cleaned and safe for use.
              Whether you’re a homeowner, contractor, or developer, our professional services
              guarantee your space will shine, reflecting the quality of your project. Trust
              Vanjerrickos Cleaning Services LLC for unparalleled post-construction cleaning in
              Hartford!
            </p>
            <h3 className="pg-h3" style={{ marginTop: '20px' }}>
              By choosing our Best Post-Construction Cleaning Service in Hartford, you&apos;ll
              benefit from:
            </h3>
            <CheckList items={POST_CONSTRUCTION_BENEFITS} twoCol />
            <div className="pg-callout">
              <p>Call at {SITE_CONFIG.phone} to request a free quote today.</p>
              <Link to="/free-estimate" className="lp-btn lp-btn--primary">
                <span>Request Free Quote</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* 2. Move In & Move Out */}
          <article className="pg-card">
            <span className="lp-pill-eyebrow">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>02 &middot; Relocation &amp; Real Estate Prep</span>
            </span>
            <h2 className="pg-h2">Move In &amp; Move Out Cleaning Services</h2>
            <div className="lp-divider" aria-hidden="true">
              <span className="lp-divider__bar" />
              <span className="lp-divider__sub" />
            </div>
            <p className="pg-lead">Relocating? Trust Our Experts to Take Care of the Cleaning!</p>
            <p className="pg-body">
              Moving can be overwhelming, and the last thing you need is the added stress of
              cleaning your old residence or new home. Let Vanjerrickos Cleaning Services LLC handle
              your move in and move out cleanings so you can focus on other aspects of your move.
              Our professional services are tailored to your property size and cleaning needs. With
              our free estimates, you&apos;ll know what to expect without any hidden costs or fees.
              Trust our skilled team to handle your move in and move out cleaning, allowing you to
              concentrate on a seamless moving experience.
            </p>

            <h3 className="pg-h3" style={{ marginTop: '24px' }}>
              New Home Cleaning Services
            </h3>
            <p className="pg-body">
              Moving is an exciting yet labor-intensive process. It&apos;s disheartening to receive
              the keys to your new home only to discover that it requires a thorough cleaning before
              you can move in. Vanjerrickos Cleaning Services LLC can take care of all the move in
              cleaning and sanitization, ensuring you have a pristine space for your belongings and
              furniture.
            </p>
            <div className="pg-service-split">
              <div>
                <h4 className="pg-h3" style={{ fontSize: '17px' }}>
                  Our move in cleaning services include:
                </h4>
                <CheckList items={MOVE_IN_LIST} />
              </div>
              <div className="pg-service-photo">
                <img src="/images/moveout.jpg" alt="Move in cleaning service" loading="lazy" />
              </div>
            </div>

            <h3 className="pg-h3" style={{ marginTop: '32px' }}>
              Move Out Cleaning
            </h3>
            <p className="pg-body">
              A comprehensive move out cleaning may be necessary as part of a lease or sale
              agreement or to protect your security deposit when leaving a rental property. For a
              job well done, trust Vanjerricko’s Cleaning Services LLC.
            </p>
            <div className="pg-service-split">
              <div>
                <h4 className="pg-h3" style={{ fontSize: '17px' }}>
                  With our move out cleaning services, you can be confident that:
                </h4>
                <CheckList items={MOVE_OUT_LIST} />
              </div>
              <div className="pg-service-photo">
                <img src="/images/moveclean.jpg" alt="Move out cleaning service" loading="lazy" />
              </div>
            </div>

            <div className="pg-callout">
              <p>
                From vacuuming under long-forgotten furniture to tackling stubborn grime on walls
                and doors, our cleaning experts have you covered. Call {SITE_CONFIG.phone} today for
                a free estimate! Trust Vanjerrickos Cleaning Services LLC with your move in and move
                out cleaning needs.
              </p>
              <a href={`tel:${SITE_CONFIG.phone}`} className="lp-btn lp-btn--primary">
                <i className="fa fa-phone" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>
          </article>

          {/* 3. Tile & Grout + Best Deep Clean */}
          <article className="pg-card">
            <span className="lp-pill-eyebrow">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>03 &middot; Tile, Grout &amp; Deep Clean</span>
            </span>
            <h2 className="pg-h2">Tile &amp; Grout Cleaning — Best Deep Clean Service in Hartford</h2>
            <div className="lp-divider" aria-hidden="true">
              <span className="lp-divider__bar" />
              <span className="lp-divider__sub" />
            </div>
            <p className="pg-body">
              When was the last time you had the tile and grout surfaces in your home cleaned and
              sealed? If you can&apos;t remember, or if it&apos;s been a while, now is the time! The
              tile and grout surfaces in your home can easily become dirty and unattractive, which
              is why they need to be periodically cleaned and sealed. Let Vanjerricko’s Cleaning
              Services LLC handle your tile and grout cleaning.
            </p>
            <p className="pg-body">
              We give the{' '}
              <Link to="/best-deep-clean-service-in-hartford">
                <i>Best Deep Clean Service in Hartford</i>
              </Link>{' '}
              grout by machine with a high-speed, yet gentle scrubber that also extracts the dirt
              from your tile and grout. For particularly stubborn areas, vapor steam cleaning may be
              used.
            </p>
            <h3 className="pg-h3" style={{ marginTop: '20px' }}>
              Key Deep Cleaning Benefits:
            </h3>
            <CheckList items={DEEP_CLEAN_LIST} twoCol />
          </article>

          {/* 4. Commercial & Industrial */}
          <article className="pg-card">
            <span className="lp-pill-eyebrow">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>04 &middot; Commercial &amp; Industrial</span>
            </span>
            <h2 className="pg-h2">Commercial Cleaning &amp; Industrial Cleaning Services</h2>
            <div className="lp-divider" aria-hidden="true">
              <span className="lp-divider__bar" />
              <span className="lp-divider__sub" />
            </div>
            <p className="pg-lead">
              Our Expert Commercial Cleaning &amp; Industrial Cleaners Have You Covered
            </p>
            <p className="pg-body">
              Maintaining a clean and presentable business environment is crucial for attracting
              customers and providing a comfortable workspace for employees. If you&apos;re in need
              of top-notch commercial cleaning services, Vanjerricko’s Cleaning Services is here to
              help! We take your business as seriously as you do and strive to deliver the
              exceptional cleanliness your establishment deserves.
            </p>
            <p className="pg-body">
              Vanjerricko’s Cleaning Services is renowned for providing outstanding residential
              cleaning services across the Hartford county. When you choose our Commercial Cleaning
              &amp; Industrial cleaning services, you can expect the same level of care and
              professionalism that has earned us our reputation in the residential sector.
            </p>
            <h3 className="pg-h3" style={{ marginTop: '20px' }}>
              By choosing our Commercial Cleaning &amp; Industrial cleaners, you&apos;ll benefit
              from:
            </h3>
            <CheckList items={COMMERCIAL_LIST} twoCol />
            <div className="pg-callout">
              <p>
                Call us at {SITE_CONFIG.phone} to learn more about our services and discover how our
                commercial cleaners can help your business shine.
              </p>
              <Link to="/contact" className="lp-btn lp-btn--primary">
                <span>Contact Our Team</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* 5 & 6. Commercial Carpet + Property Management */}
          <div className="pg-two-col" style={{ marginTop: 0 }}>
            <article className="pg-card">
              <span className="lp-pill-eyebrow">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>05 &middot; Carpet Care</span>
              </span>
              <h2 className="pg-h2" style={{ fontSize: '24px' }}>
                Commercial Carpet Cleaning Service
              </h2>
              <div className="lp-divider" aria-hidden="true">
                <span className="lp-divider__bar" />
                <span className="lp-divider__sub" />
              </div>
              <p className="pg-body">
                When you choose Vanjerricko’s Cleaning Services for your commercial carpet cleaning
                needs, you’re choosing a team of experienced professionals who believe that great
                service at a fair price matters. We want to grow our business based on happy and
                satisfied clients:
              </p>
              <CheckList items={CARPET_LIST} />
              <p className="pg-lead" style={{ marginTop: '18px', marginBottom: 0 }}>
                Call at {SITE_CONFIG.phone} to request a free quote today.
              </p>
            </article>

            <article className="pg-card">
              <span className="lp-pill-eyebrow">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>06 &middot; Property Management</span>
              </span>
              <h2 className="pg-h2" style={{ fontSize: '24px' }}>
                Property Management Cleaning Services
              </h2>
              <div className="lp-divider" aria-hidden="true">
                <span className="lp-divider__bar" />
                <span className="lp-divider__sub" />
              </div>
              <p className="pg-body">
                It is crucial to keep your property clean. Without cleaning the property, it can be
                difficult to keep the property at a level that will keep tenants satisfied. Our
                Vanjerricko’s Cleaning Services can go a long way toward keeping the rental property
                in good condition and improving the overall satisfaction of your tenants.
              </p>
              <h3 className="pg-h3" style={{ fontSize: '17px' }}>
                Regular and Scheduled Maintenance
              </h3>
              <CheckList items={PROPERTY_MGMT_LIST} />
              <p className="pg-lead" style={{ marginTop: '18px', marginBottom: 0 }}>
                Call at {SITE_CONFIG.phone} to request a free quote today.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
