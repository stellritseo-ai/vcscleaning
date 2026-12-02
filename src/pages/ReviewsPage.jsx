import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { usePageMeta } from '../hooks/usePageMeta';

const REVIEWS = [
  {
    name: 'Orangetheory Fitness Jersey City',
    initials: 'OF',
    avatarColor: '#1D4ED8',
    text: 'Vanessa and her team were extremely professional and diligent during their visit to our Orangetheory Fitness Avon location. We just finished construction of our brand new location and Vanessa’s team got every dust bunny, dirt, and stain gone in a day! Thanks to their team we got “grand opening ready” in less than 24 hours. Pleased by this service is an understatement. If you want a job done and done right, call Vanessa!',
  },
  {
    name: 'Sharon Gordon',
    initials: 'SG',
    avatarColor: '#7C3AED',
    text: "Vanessa and her team did a fantastic job cleaning at my parents’ house! The property needed some TLC and the Vanjerricko's crew delivered for us! Our real estate agent says everything looks wonderful (I am out of state) and he has already been showing the house. I highly recommend Vanjerricko's!!!",
  },
  {
    name: 'Richard Brown',
    initials: 'RB',
    avatarColor: '#065F46',
    text: 'Vanjerricko’s has cleaned a number of my properties. This company is my go to for post construction. They do a great job. If you’re looking for the best in the cleaning business, Vanjerrico’s is it.',
  },
  {
    name: 'Jen Kinsey Bernard',
    initials: 'JB',
    avatarColor: '#B45309',
    text: 'Very professional, hardworking and detail oriented! Used as a one time pre-sale deep clean but would hire for everyday cleaning without hesitation!! Highly recommend Vanessa and her cleaning crew!',
  },
  {
    name: 'Carolyn Stratton',
    initials: 'CS',
    avatarColor: '#BE185D',
    text: 'Vanessa, Miko, and their team truly do a fantastic job. As a commercial location, we see them everyday and have been truly impressed with their cleaning. Not only are they some of the nicest people you will ever meet but they do a fantastic job and pay attention to all of the small details. Would reccomend them to anyone in need of a fantastic cleaning team.',
  },
  {
    name: 'Jennifer Meisterling',
    initials: 'JM',
    avatarColor: '#0F766E',
    text: 'I love that Vanessa and her crew were quick to accommodate my needs for my Airbnb. They made the house look sparkling clean and smell great! Thank you so much .....Jennifer',
  },
  {
    name: 'Patti DeSorbo',
    initials: 'PD',
    avatarColor: '#DC2626',
    text: 'I bought a fixer upper house and it was a mess after the renovations. Vanessa came in and got all the dust (and there was a LOT) out and made it look beautiful! It made moving into our house so much easier not having to worry about cleaning up after all the sanding and painting. Plus, Vanessa is very easy to work with and communicate with. She and her crew were so friendly!! I will definitely use Vanjerricko’s again for any cleaning needs!',
  },
];

export default function ReviewsPage() {
  usePageMeta({
    title: 'Best Real Estate Cleaning in Hartford - Vanjerrickos Delivers',
    description:
      'Boost your property’s appeal with Vanjerrickos’ expert the best real estate cleaning in Hartford. Perfect for a quick market sale!',
    keywords: 'Best Real Estate Cleaning in Hartford',
  });

  return (
    <>
      <PageBanner
        eyebrow="Verified Client Feedback"
        title="What Our Clients Say"
        subtitle="Real experiences from homeowners, real estate agents, and commercial clients across Hartford County, CT."
        breadcrumbLabel="Reviews"
      />

      <section className="pg-section pg-section--alt">
        <div className="lp-container">
          <div className="lp-section-head">
            <span className="lp-pill-eyebrow lp-pill-eyebrow--white">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>5.0 Rated On Facebook</span>
            </span>
            <h2>
              Testimonials From <span className="lp-accent-text">Happy Clients</span>
            </h2>
            <p>Some of these reviews on Facebook</p>
          </div>

          <div className="pg-reviews-grid">
            {REVIEWS.map((review) => (
              <article key={review.name} className="lp-review-card">
                <div className="lp-review-card__stars" aria-label="5 out of 5 stars">
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                  <i className="fa fa-star" aria-hidden="true" />
                </div>

                <p className="lp-review-card__text">&ldquo;{review.text}&rdquo;</p>

                <div className="lp-review-card__author">
                  <div
                    className="lp-review-card__avatar"
                    style={{ backgroundColor: review.avatarColor }}
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>
                  <div>
                    <h3 className="lp-review-card__name">{review.name}</h3>
                    <a
                      href="https://www.facebook.com/vanjerrickoscleaning/reviews"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lp-review-card__source"
                    >
                      Verified Review on Facebook
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="lp-projects__actions" style={{ marginTop: '40px' }}>
            <Link to="/free-estimate" className="lp-btn lp-btn--primary">
              <span>Request Your Free Estimate</span>
              <i className="fa fa-arrow-right" aria-hidden="true" />
            </Link>
            <a
              href="https://www.facebook.com/vanjerrickoscleaning/reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="lp-btn lp-btn--outline"
            >
              <span>See All Facebook Reviews</span>
              <i className="fa fa-external-link" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
