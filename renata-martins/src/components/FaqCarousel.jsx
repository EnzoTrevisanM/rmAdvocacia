import { useState, useEffect, useRef, useCallback } from 'react';
import { faqs } from '../data/content';

export default function FaqCarousel() {
  const [current, setCurrent] = useState(0);
  const autoplayRef = useRef(null);
  const total = faqs.length;

  const goTo = useCallback((index) => {
    setCurrent(((index % total) + total) % total);
  }, [total]);

  const startAutoplay = useCallback(() => {
    autoplayRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % total);
    }, 6000);
  }, [total]);

  const stopAutoplay = () => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
  };

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
  }, [startAutoplay]);

  // Touch support
  const touchStart = useRef(0);
  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  };

  return (
    <div className="srv-faq-wrap">
      <div className="srv-faq-header">
        <span className="srv-eyebrow">
          <span className="srv-eyebrow-line"></span>
          Tire suas dúvidas
          <span className="srv-eyebrow-line"></span>
        </span>
        <h3 className="srv-faq-heading">Perguntas Frequentes</h3>
      </div>

      <div
        className="srv-faq-carousel"
        onMouseEnter={stopAutoplay}
        onMouseLeave={startAutoplay}
      >
        <div
          className="srv-faq-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {faqs.map((faq, i) => (
            <div className="srv-faq-slide" key={i}>
              <div className="srv-faq-number">{faq.number}</div>
              <h4 className="srv-faq-question">{faq.question}</h4>
              <p className="srv-faq-answer">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="srv-faq-controls">
          <button className="srv-faq-btn" onClick={() => goTo(current - 1)} aria-label="Anterior">
            <i className="bi bi-arrow-left"></i>
          </button>
          <div className="srv-faq-dots">
            {faqs.map((_, i) => (
              <button
                key={i}
                className={`srv-faq-dot${i === current ? ' active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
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
