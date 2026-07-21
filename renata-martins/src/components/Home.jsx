export default function Home() {
  return (
    <section id="home">
      <div className="home-bg">
        <img
          src="/img/fundoHome.png"
          alt=""
          className="home-bg-img"
          aria-hidden="true"
        />
        <div className="home-bg-overlay"></div>
        <div className="home-bg-vignette"></div>
        <div className="home-bg-stripe"></div>
      </div>

      <div className="home-grid-lines">
        <span></span><span></span><span></span><span></span>
      </div>

      <div className="home-content">
        <p className="home-eyebrow">
          <span className="home-eyebrow-line"></span>
          Advocacia &amp; Consultoria Jurídica
          <span className="home-eyebrow-line"></span>
        </p>
      </div>

      <div className="home-scroll">
        <span className="home-scroll-label">Rolar</span>
        <span className="home-scroll-line"></span>
      </div>
    </section>
  );
}
