const STATS = [
  { value: '250', suffix: '+', label: 'Happy Customers' },
  { value: '10', suffix: '+', label: 'Expert Team' },
  { value: '5', suffix: '★', label: 'Client Rating' },
  { value: '13', suffix: '+', label: 'Years Experience' },
];

export default function HappySection() {
  return (
    <section className="lp-happy">
      <div className="lp-happy__banner">
        <div className="lp-container">
          <div className="lp-happy__banner-content">
            <span className="lp-pill-eyebrow lp-pill-eyebrow--dark">
              <span className="lp-pulse-dot" aria-hidden="true" />
              <span>Proven Track Record</span>
            </span>
            <h2>From the office to your home, we take care of cleaning everywhere</h2>
            <p>
              It is our vision to stay the <b>Best Real Estate Cleaning in Hartford</b> and provide
              of Residential and Commercial cleaning services.
            </p>
          </div>
        </div>
      </div>

      <div className="lp-container">
        <div className="lp-stats-card">
          <ul className="lp-stats-grid">
            {STATS.map((stat) => (
              <li key={stat.label} className="lp-stat">
                <p className="lp-stat__value">
                  {stat.value}
                  <span>{stat.suffix}</span>
                </p>
                <p className="lp-stat__label">{stat.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
