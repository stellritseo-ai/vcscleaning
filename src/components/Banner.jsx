import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

const SLIDE_DURATION_MS = 3000;

const BANNER_SLIDES = [
  {
    src: '/images/banner2.jpg',
    alt: "Vanjerricko's Cleaning Services LLC fleet van",
    tag: 'Fleet & Rapid Response',
  },
  {
    src: '/images/banner3.jpg',
    alt: "Dunkin' Donuts before and after cleaning transformation",
    tag: 'Commercial Transformations',
  },
  {
    src: '/images/banner1.jpg',
    alt: 'Commercial floor polishing and cleaning',
    tag: 'Floor Care & Maintenance',
  },
];

export default function Banner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  return (
    <section
      className={`lp-hero${isPaused ? ' is-paused' : ''}`}
      aria-roledescription="carousel"
      aria-label="Featured cleaning services banner"
    >
      {/* Full-Bleed Auto-Sliding Background */}
      <div className="lp-hero__bg" aria-hidden="true">
        {BANNER_SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            className={`lp-hero__slide${index === activeIndex ? ' is-active' : ''}`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width="1440"
              height="654"
              fetchPriority={index === 0 ? 'high' : 'auto'}
              loading="eager"
            />
          </div>
        ))}
        <div className="lp-hero__scrim" />
      </div>

      {/* Grid-Aligned Editorial Content (matches Header container & edges) */}
      <div className="lp-container lp-hero__container">
        <div className="lp-hero__grid">
          <div className="lp-hero__content">
            <div className="lp-hero__badge">
              <span className="lp-hero__badge-dot" aria-hidden="true" />
              <span>Hartford County&apos;s Premier Cleaning Experts</span>
            </div>

            <h1 className="lp-hero__title">
              The Most Sought-After{' '}
              <span className="lp-hero__accent">Residential &amp; Commercial</span>{' '}
              Cleaning Service
            </h1>

            <p className="lp-hero__desc">
              From post-construction turnovers and commercial janitorial programs to
              detailed deep home cleanings, Vanjerricko&apos;s Cleaning Services LLC
              delivers spotless, reliable results backed by 15+ years of proven care.
            </p>

            <div className="lp-hero__actions">
              <Link to="/free-estimate" className="lp-hero__btn lp-hero__btn--primary">
                <span>Get a Free Estimate</span>
                <i className="fa fa-arrow-right" aria-hidden="true" />
              </Link>

              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="lp-hero__btn lp-hero__btn--glass"
              >
                <i className="fa fa-phone" aria-hidden="true" />
                <span>Call {SITE_CONFIG.phone}</span>
              </a>
            </div>

            <div className="lp-hero__trust" aria-label="Key service highlights">
              <span className="lp-hero__trust-item">
                <i className="fa fa-check-circle" aria-hidden="true" />
                <span>15+ Years Experience</span>
              </span>
              <span className="lp-hero__trust-item">
                <i className="fa fa-shield" aria-hidden="true" />
                <span>Licensed &amp; Insured</span>
              </span>
              <span className="lp-hero__trust-item">
                <i className="fa fa-star" aria-hidden="true" />
                <span>100% Satisfaction Guarantee</span>
              </span>
            </div>
          </div>

          {/* Right Grid Column: Bottom-Aligned Frosted Glass Slider HUD */}
          <div className="lp-hero__hud-wrap">
            <div className="lp-hero__hud">
              <div className="lp-hero__hud-meta">
                <span className="lp-hero__counter">
                  <strong>0{activeIndex + 1}</strong>
                  <span>/0{BANNER_SLIDES.length}</span>
                </span>
                <span className="lp-hero__slide-tag">
                  {BANNER_SLIDES[activeIndex].tag}
                </span>
              </div>

              <div className="lp-hero__dots" role="tablist" aria-label="Choose slide">
                {BANNER_SLIDES.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={index === activeIndex}
                    aria-label={`Slide ${index + 1}: ${slide.tag}`}
                    className={`lp-hero__dot${index === activeIndex ? ' is-active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    {index === activeIndex && (
                      <span
                        key={`progress-${activeIndex}`}
                        className="lp-hero__dot-fill"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="lp-hero__nav">
                <button
                  type="button"
                  className="lp-hero__ctrl"
                  onClick={goPrev}
                  aria-label="Previous slide"
                >
                  <i className="fa fa-angle-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lp-hero__ctrl"
                  onClick={goNext}
                  aria-label="Next slide"
                >
                  <i className="fa fa-angle-right" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lp-hero__ctrl"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                >
                  <i className={`fa ${isPaused ? 'fa-play' : 'fa-pause'}`} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
