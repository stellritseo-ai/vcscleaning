import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const GALLERY_IMAGES = [
  { src: '/images/project-thumbnail-1.jpg', alt: 'Completed residential and post-construction clean 1' },
  { src: '/images/project-thumbnail-2.jpg', alt: 'Completed residential and post-construction clean 2' },
  { src: '/images/project-thumbnail-3.jpg', alt: 'Completed residential and post-construction clean 3' },
  { src: '/images/project-thumbnail-5.jpg', alt: 'Completed residential and post-construction clean 4' },
  { src: '/images/project-thumbnail-4.jpg', alt: 'Completed residential and post-construction clean 5' },
];

const TESTIMONIALS = [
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
    text: 'Vanessa, Miko, and their team truly do a fantastic job. As a commercial location, we see them everyday and have been truly impressed with their cleaning. Not only are they some of the nicest people you will ever meet but they do a fantastic job and pay attention to all of the small details. Would recommend them to anyone in need of a fantastic cleaning team.',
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

export default function ProjectSection() {
  const dialogRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [reviewStart, setReviewStart] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setLightboxIndex(null);
  };

  useEffect(() => {
    if (reviewsPaused) return undefined;
    const timer = window.setInterval(() => {
      setReviewStart((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [reviewsPaused]);

  const visibleReviews = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(reviewStart + offset) % TESTIMONIALS.length]
  );

  return (
    <section className="lp-projects">
      <div className="lp-container">
        {/* Section Header (electrical/Projects.tsx split header) */}
        <div className="lp-projects__head">
          <div className="lp-projects__head-copy">
            <span className="lp-pill-eyebrow lp-pill-eyebrow--white">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>Gallery</span>
            </span>
            <h2>
              Our <span className="lp-accent-text">Recent Projects</span>
            </h2>
            <p>
              A selection of recent residential, real estate turnover, and post-construction
              cleaning projects across Hartford County, CT.
            </p>
          </div>

          <Link to="/portfolios" className="lp-btn lp-btn--navy">
            <span>View Full Portfolio</span>
            <i className="fa fa-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <div className="lp-gallery-grid">
          {GALLERY_IMAGES.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              className="lp-gallery-item"
              onClick={() => openLightbox(idx)}
              aria-label={`View project photo ${idx + 1}`}
            >
              <img src={item.src} alt={item.alt} width="224" height="230" loading="lazy" />
              <span className="lp-gallery-item__overlay" aria-hidden="true">
                <span className="lp-gallery-item__zoom">
                  <i className="fa fa-search-plus" />
                </span>
              </span>
            </button>
          ))}
        </div>

        <div className="lp-projects__actions">
          <a
            href="https://www.facebook.com/vanjerrickoscleaning/photos"
            target="_blank"
            rel="noopener noreferrer"
            className="lp-btn lp-btn--outline"
          >
            <span>More Photos on Facebook</span>
            <i className="fa fa-external-link" aria-hidden="true" />
          </a>
        </div>

        {/* Testimonials (electrical/Testimonials.tsx card system) */}
        <div
          className="lp-testimonials"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div className="lp-testimonials__header">
            <div>
              <span className="lp-pill-eyebrow lp-pill-eyebrow--white">
                <span className="lp-pulse-dot" aria-hidden="true" />
                <span>Client Reviews</span>
              </span>
              <h2>
                Our <span className="lp-accent-text">Testimonials</span>
              </h2>
            </div>

            <div className="lp-testimonials__controls">
              <button
                type="button"
                className="lp-icon-btn"
                onClick={() => setReviewsPaused((prev) => !prev)}
              >
                <i
                  className={`fa ${reviewsPaused ? 'fa-play' : 'fa-pause'}`}
                  aria-hidden="true"
                />
                <span>{reviewsPaused ? 'Play' : 'Pause'}</span>
              </button>
              <button
                type="button"
                className="lp-icon-btn"
                onClick={() =>
                  setReviewStart((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous testimonials"
              >
                <i className="fa fa-arrow-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="lp-icon-btn"
                onClick={() => setReviewStart((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonials"
              >
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lp-testimonials__grid">
            {visibleReviews.map((review) => (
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
                    <h4 className="lp-review-card__name">{review.name}</h4>
                    <a
                      href="https://www.facebook.com/vanjerrickoscleaning/reviews"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lp-review-card__source"
                    >
                      On Facebook
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="lp-testimonials__dots" role="tablist" aria-label="Choose testimonial">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={idx === reviewStart}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`lp-testimonials__dot${idx === reviewStart ? ' is-active' : ''}`}
                onClick={() => setReviewStart(idx)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Native Dialog Lightbox */}
      <dialog
        ref={dialogRef}
        className="lp-lightbox"
        onClose={() => setLightboxIndex(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        onKeyDown={(e) => {
          if (lightboxIndex === null) return;
          if (e.key === 'ArrowLeft') {
            setLightboxIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
          } else if (e.key === 'ArrowRight') {
            setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
          }
        }}
      >
        {lightboxIndex !== null && (
          <div className="lp-lightbox__frame">
            <img
              src={GALLERY_IMAGES[lightboxIndex].src}
              alt={GALLERY_IMAGES[lightboxIndex].alt}
            />
            <div className="lp-lightbox__bar">
              <span>
                Project {lightboxIndex + 1} of {GALLERY_IMAGES.length}
              </span>
              <div className="lp-lightbox__btns">
                <button
                  type="button"
                  className="lp-lightbox__btn"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIndex(
                      (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
                    )
                  }
                >
                  <i className="fa fa-angle-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lp-lightbox__btn"
                  aria-label="Next image"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length)}
                >
                  <i className="fa fa-angle-right" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lp-lightbox__btn"
                  aria-label="Close lightbox"
                  onClick={closeLightbox}
                >
                  &times;
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
