import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFoundPage() {
  usePageMeta({
    title: '404 - Page Not Found | Vanjerrickos Cleaning Services LLC',
  });

  return (
    <div className="pg-notfound">
      <div className="pg-notfound__box">
        <div className="pg-notfound__badge">404</div>
        <h1>Page Not Found</h1>
        <p>
          The page you are looking for doesn&apos;t exist or has been relocated. Browse our
          cleaning services or contact our team for immediate assistance.
        </p>

        <div className="pg-notfound__links">
          <Link to="/best-cleaning-company-in-hartford">About Us</Link>
          <Link to="/best-post-construction-cleaning-service-in-hartford">Services</Link>
          <Link to="/portfolios">Projects</Link>
          <Link to="/affordable-cleaning-service-in-hartford">Blog</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/free-estimate">Free Estimate</Link>
        </div>

        <div className="pg-notfound__actions">
          <Link to="/home" className="lp-btn lp-btn--primary">
            <span>Back To Home</span>
          </Link>
          <a href={`tel:${SITE_CONFIG.phone}`} className="lp-btn lp-btn--outline">
            <i className="fa fa-phone" aria-hidden="true" />
            <span>Call {SITE_CONFIG.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
