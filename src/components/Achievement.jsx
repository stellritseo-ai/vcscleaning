const AWARDS = [
  { src: '/images/achievements-1.png', alt: 'Cleaning Excellence Award 1', width: 211, height: 147 },
  { src: '/images/achievements-2.png', alt: 'Cleaning Excellence Award 2', width: 199, height: 147 },
  { src: '/images/achievements-3.png', alt: 'Cleaning Excellence Award 3', width: 308, height: 173 },
  { src: '/images/achievements-4.png', alt: 'Cleaning Excellence Award 4', width: 179, height: 169 },
];

export default function Achievement() {
  return (
    <section className="lp-awards">
      <div className="lp-container">
        <p className="lp-awards__label">Our Achievements &middot; Licensed, Insured &amp; Highly Rated</p>

        <div className="lp-awards__grid">
          {AWARDS.map((award) => (
            <div key={award.src} className="lp-award-card">
              <img
                src={award.src}
                alt={award.alt}
                width={award.width}
                height={award.height}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
