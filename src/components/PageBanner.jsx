import { Link } from 'react-router-dom';

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  parentBreadcrumb,
  backgroundImage = '/images/about-wrap.jpg',
}) {
  return (
    <section className="pg-header">
      <div className="pg-header__bg" aria-hidden="true">
        <img src={backgroundImage} alt="" loading="eager" fetchPriority="high" />
        <div className="pg-header__scrim" />
      </div>
      <div className="pg-header__glow-1" aria-hidden="true" />
      <div className="pg-header__glow-2" aria-hidden="true" />

      <div className="lp-container pg-header__inner">
        {eyebrow && (
          <div className="pg-header__eyebrow">
            <span className="lp-pulse-dot" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
        )}

        <h1 className="pg-header__title">{title}</h1>

        {subtitle && <p className="pg-header__subtitle">{subtitle}</p>}

        <nav className="pg-header__crumbs" aria-label="Breadcrumb">
          <Link to="/home">Home</Link>
          <span aria-hidden="true">/</span>
          {parentBreadcrumb && (
            <>
              <Link to={parentBreadcrumb.to}>{parentBreadcrumb.label}</Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span>{breadcrumbLabel || title}</span>
        </nav>
      </div>
    </section>
  );
}
