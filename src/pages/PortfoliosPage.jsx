import { useRef, useState } from 'react';
import PageBanner from '../components/PageBanner';
import { usePageMeta } from '../hooks/usePageMeta';

const PORTFOLIO_GROUPS = [
  { id: 'one', title: 'Post Construction Cleaning', folder: 'one', count: 12 },
  { id: 'two', title: 'Dunkin Donut Post Remodeling Cleanings', folder: 'two', count: 7 },
  { id: 'three', title: 'Event And Floor Cleanup', folder: 'three', count: 12 },
  { id: 'four', title: 'Floor Cleaning', folder: 'four', count: 12 },
  { id: 'fifth', title: 'Home And Office Cleaning', folder: 'fifth', count: 10 },
];

export default function PortfoliosPage() {
  usePageMeta({
    title: 'Best Real Estate Cleaning in Hartford - Vanjerrickos Delivers',
    description:
      'Boost your property’s appeal with Vanjerrickos’ expert the best real estate cleaning in Hartford. Perfect for a quick market sale!',
    keywords: 'Best Real Estate Cleaning in Hartford',
  });

  const [activeGroup, setActiveGroup] = useState('all');
  const [lightbox, setLightbox] = useState(null);
  const dialogRef = useRef(null);

  const visibleGroups =
    activeGroup === 'all'
      ? PORTFOLIO_GROUPS
      : PORTFOLIO_GROUPS.filter((g) => g.id === activeGroup);

  const openLightbox = (group, imageIndex) => {
    setLightbox({ group, imageIndex });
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
    setLightbox(null);
  };

  const stepLightbox = (delta) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const nextIdx = (prev.imageIndex + delta + prev.group.count) % prev.group.count;
      return { ...prev, imageIndex: nextIdx };
    });
  };

  return (
    <>
      <PageBanner
        eyebrow="Featured Portfolio"
        title="Our Recent Projects"
        subtitle="Browse real post-construction turnovers, commercial remodeling cleanups, floor polishing, and residential projects completed across Hartford County."
        breadcrumbLabel="Projects"
      />

      <section className="pg-section pg-section--alt">
        <div className="lp-container">
          {/* Category Filter Tabs (electrical/Projects.tsx pattern) */}
          <div className="pg-filter-bar" role="tablist" aria-label="Filter project categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeGroup === 'all'}
              className={`pg-filter-tab${activeGroup === 'all' ? ' is-active' : ''}`}
              onClick={() => setActiveGroup('all')}
            >
              All Projects (53)
            </button>
            {PORTFOLIO_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === group.id}
                className={`pg-filter-tab${activeGroup === group.id ? ' is-active' : ''}`}
                onClick={() => setActiveGroup(group.id)}
              >
                {group.title}
              </button>
            ))}
          </div>

          {visibleGroups.map((group) => (
            <div key={group.id} className="pg-portfolio-group">
              <div className="pg-portfolio-group__head">
                <h2 className="pg-h2" style={{ fontSize: '24px' }}>
                  {group.title}
                </h2>
                <span className="pg-portfolio-group__count">{group.count} Photos</span>
              </div>

              <div className="pg-portfolio-grid">
                {Array.from({ length: group.count }, (_, idx) => {
                  const num = idx + 1;
                  const src = `/project/${group.folder}/project-thumbnail-${num}.jpeg`;
                  return (
                    <button
                      key={src}
                      type="button"
                      className="lp-gallery-item"
                      onClick={() => openLightbox(group, idx)}
                      aria-label={`View ${group.title} photo ${num}`}
                    >
                      <img
                        src={src}
                        alt={`${group.title} - Photo ${num}`}
                        loading={idx < 4 ? 'eager' : 'lazy'}
                      />
                      <span className="lp-gallery-item__overlay" aria-hidden="true">
                        <span className="lp-gallery-item__zoom">
                          <i className="fa fa-search-plus" />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Native Accessible Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        className="lp-lightbox"
        onClose={() => setLightbox(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeLightbox();
        }}
        onKeyDown={(e) => {
          if (!lightbox) return;
          if (e.key === 'ArrowLeft') stepLightbox(-1);
          else if (e.key === 'ArrowRight') stepLightbox(1);
        }}
      >
        {lightbox && (
          <div className="lp-lightbox__frame">
            <img
              src={`/project/${lightbox.group.folder}/project-thumbnail-${lightbox.imageIndex + 1}.jpeg`}
              alt={`${lightbox.group.title} - Photo ${lightbox.imageIndex + 1}`}
            />
            <div className="lp-lightbox__bar">
              <span>
                {lightbox.group.title} &middot; {lightbox.imageIndex + 1} / {lightbox.group.count}
              </span>
              <div className="lp-lightbox__btns">
                <button
                  type="button"
                  className="lp-lightbox__btn"
                  aria-label="Previous photo"
                  onClick={() => stepLightbox(-1)}
                >
                  <i className="fa fa-angle-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="lp-lightbox__btn"
                  aria-label="Next photo"
                  onClick={() => stepLightbox(1)}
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
    </>
  );
}
