import { useState, useRef, useEffect } from 'react';
import { videos } from '../data/content';

export default function VideoCarousel() {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);
  const carouselRef = useRef(null);
  const total = videos.length;

  const pauseAll = () => {
    trackRef.current?.querySelectorAll('video').forEach(v => v.pause());
  };

  const goTo = (index) => {
    const next = ((index % total) + total) % total;
    pauseAll();
    setCurrent(next);
    setTimeout(() => {
      const slides = trackRef.current?.querySelectorAll('.vid-slide');
      slides?.[next]?.querySelector('video')?.play().catch(() => {});
    }, 50);
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const firstVideo = trackRef.current?.querySelectorAll('video')[0];
            if (firstVideo) { firstVideo.muted = true; firstVideo.play().catch(() => {}); }
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  const touchStart = useRef(0);
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  };

  return (
    <div className="vid-wrap">

      {/* Header no padrão do site */}
      <div className="srv-header-inner" style={{ marginBottom: '36px' }}>
        <span className="srv-eyebrow">
          <span className="srv-eyebrow-line"></span>
          Opinião da Profissional
          <span className="srv-eyebrow-line"></span>
        </span>
        <h2 className="srv-heading">Assuntos em Alta</h2>
        <div className="srv-divider">
          <span className="srv-divider-line"></span>
          <span className="srv-divider-diamond"></span>
          <span className="srv-divider-line"></span>
        </div>
      </div>

      <div className="vid-carousel" id="vidCarousel" ref={carouselRef}>
        <div
          className="vid-track"
          ref={trackRef}
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {videos.map((vid, i) => (
            <div className="vid-slide" key={i}>
              <div className="vid-player-wrap">
                <video
                  className="vid-player"
                  controls
                  preload="metadata"
                  playsInline
                  muted
                  onEnded={() => goTo(i + 1)}
                >
                  <source src={vid.src} type="video/mp4" />
                </video>
              </div>
            </div>
          ))}
        </div>

        <div className="vid-controls">
          <button className="srv-faq-btn" onClick={() => goTo(current - 1)} aria-label="Anterior">
            <i className="bi bi-arrow-left"></i>
          </button>
          <div className="vid-dots">
            {videos.map((_, i) => (
              <button
                key={i}
                className={`srv-faq-dot${i === current ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Vídeo ${i + 1}`}
              />
            ))}
          </div>
          <button className="srv-faq-btn" onClick={() => goTo(current + 1)} aria-label="Próximo">
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
