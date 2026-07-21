import VideoCarousel from './VideoCarousel';

export default function Gallery() {
  return (
    <section id="gallery">

      {/* Vídeos — Opinião da profissional */}
      <div style={{ paddingTop: '90px' }}>
        <VideoCarousel />
      </div>

      {/* Separador */}
      <div className="srv-sep" style={{ marginTop: '60px' }}>
        <div className="srv-sep-line"></div>
        <i className="bi bi-geo-alt srv-sep-icon"></i>
        <div className="srv-sep-line"></div>
      </div>

      {/* Localização */}
      <div className="loc-header">
        <div className="loc-header-inner">
          <span className="srv-eyebrow">
            <span className="srv-eyebrow-line"></span>
            Venha nos visitar
            <span className="srv-eyebrow-line"></span>
          </span>
          <h2 className="loc-heading">Onde Nos Encontrar</h2>
          <div className="srv-divider">
            <span className="srv-divider-line"></span>
            <span className="srv-divider-diamond"></span>
            <span className="srv-divider-line"></span>
          </div>
          <p className="loc-sub">Nossa Localização</p>
        </div>
      </div>

      <div className="loc-body">
        <div className="loc-info">
          <div className="loc-info-item">
            <i className="bi bi-geo-alt"></i>
            <div>
              <strong>Endereço</strong>
              <span>R. da Saudade, 180 — Centro</span>
              <span>Andradas — MG, 37795-000</span>
            </div>
          </div>
          <div className="loc-info-item">
            <i className="bi bi-telephone"></i>
            <div>
              <strong>Telefone</strong>
              <span>+55 35 9947-3303</span>
            </div>
          </div>
          <div className="loc-info-item">
            <i className="bi bi-envelope"></i>
            <div>
              <strong>E-mail</strong>
              <span>renatamcl.adv@gmail.com</span>
            </div>
          </div>
          <a
            className="loc-cta"
            href="https://www.google.com/maps/dir/?api=1&destination=R.+da+Saudade%2C+180+-+Centro%2C+Andradas+-+MG%2C+37795-000"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-map"></i> Como Chegar
          </a>
        </div>

        <div className="loc-map-wrap">
          <iframe
            className="loc-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3699.3528!2d-46.5728!3d-22.0637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c5f2b5e5b5e5b5%3A0x0!2sR.+da+Saudade%2C+180+-+Centro%2C+Andradas+-+MG%2C+37795-000!5e0!3m2!1spt-BR!2sbr!4v1714960000000!5m2!1spt-BR!2sbr"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização do escritório"
          ></iframe>
        </div>
      </div>

    </section>
  );
}
