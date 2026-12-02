import { useEffect, useState } from 'react';

export default function Copyright() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackTop(window.scrollY > 140);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="back-top" style={{ display: showBackTop ? 'block' : 'none' }}>
      <a href="#top" onClick={scrollToTop} aria-label="Back to top">
        <span>
          <i className="fa fa-angle-double-up" aria-hidden="true"></i>
        </span>
      </a>
    </div>
  );
}
