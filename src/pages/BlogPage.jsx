import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { usePageMeta } from '../hooks/usePageMeta';

const BLOG_POSTS = [
  {
    to: '/professional-janitorial-maintenance-in-hartford',
    image: '/images/blog/professional-janitorial-maintenance-in-hartford.jpg',
    alt: 'Professional Janitorial Maintenance in Hartford',
    category: 'Commercial Cleaning',
    title: 'Discover Professional Janitorial Maintenance in Hartford',
    excerpt:
      'In the bustling city of Hartford, Connecticut, maintaining a clean and organized workspace is crucial for both health and productivity. Professional Janitorial Maintenance in Hartford serves as the backbone...',
  },
  {
    to: '/best-deep-clean-service-in-hartford',
    image: '/images/blog/best-deep-clean-service-in-hartford.jpg',
    alt: 'Best Deep Clean Service in Hartford',
    category: 'Deep Cleaning',
    title: 'Transform Your Space with the Best Deep Clean Service in Hartford',
    excerpt:
      'Deep cleaning is a specialized process that goes far beyond routine cleaning tasks. It addresses hard-to-reach areas, stubborn stains, and hidden dirt that accumulates over time.',
  },
  {
    to: '/reliable-move-in-service-in-hartford',
    image: '/images/blog/reliable-move-in-service-in-hartford.jpg',
    alt: 'Reliable Move-in Service in Hartford',
    category: 'Move-In Cleaning',
    title: 'Reliable Move-In Service in Hartford with Vanjerrickos',
    excerpt:
      'Moving into a new home is an exciting chapter of life. It’s a fresh beginning, brimming with potential and the promise of comfort. However, amidst the excitement of unpacking and settling in, one critical task often goes unnoticed—ensuring your new space is immaculate and move-in ready.',
  },
  {
    to: '/top-post-constuction-cleaning-company-in-hartford',
    image: '/images/blog/top-post-constuction-cleaning-company-in-hartford.jpg',
    alt: 'Top Post-Construction Cleaning Company in Hartford',
    category: 'Post-Construction',
    title: 'Top Post-Construction Cleaning Company in Hartford',
    excerpt:
      'Construction projects are marvels of human ingenuity, transforming spaces into functional and aesthetic masterpieces. Yet, these projects often leave behind a trail of dust, debris, and disorder that can overshadow the beauty of the finished work. This is where Vanjerrickos Services LLC steps in.',
  },
];

export default function BlogPage() {
  usePageMeta({
    title: 'Affordable Cleaning Service in Hartford - Vanjerrickos',
    description:
      'Get a sparkling clean space with an affordable cleaning service in Hartford that you can trust for quality.',
    keywords: 'Affordable Cleaning Service in Hartford',
  });

  return (
    <>
      <PageBanner
        eyebrow="Cleaning Insights & Guides"
        title="Blog"
        subtitle="Practical tips, commercial cleaning guides, and insights from Hartford County's trusted residential and commercial cleaning specialists."
        breadcrumbLabel="Blog"
      />

      <section className="pg-section pg-section--alt">
        <div className="lp-container">
          <div className="pg-blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.to} className="pg-blog-card">
                <Link to={post.to} className="pg-blog-card__img">
                  <img src={post.image} alt={post.alt} loading="lazy" />
                </Link>
                <div className="pg-blog-card__body">
                  <span
                    className="lp-pill-eyebrow"
                    style={{ marginBottom: '12px', alignSelf: 'flex-start' }}
                  >
                    <span className="lp-pulse-dot" aria-hidden="true" />
                    <span>{post.category}</span>
                  </span>
                  <Link to={post.to} className="pg-blog-card__title">
                    {post.title}
                  </Link>
                  <p className="pg-blog-card__excerpt">{post.excerpt}</p>
                  <Link to={post.to} className="pg-blog-card__link">
                    <span>Read More</span>
                    <i className="fa fa-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
