import { services } from '../data/content';
import FaqCarousel from './FaqCarousel';

function ServiceCard({ service }) {
  return (
    <div className={`srv-card${service.highlight ? ' srv-card--highlight' : ''}`}>
      {service.highlight && (
        <div className="srv-card-highlight-label">{service.highlightLabel}</div>
      )}
      <div className="srv-card-icon">
        <i className={`bi ${service.icon}`}></i>
      </div>
      <h3 className="srv-card-title">{service.title}</h3>
      <p className="srv-card-desc">{service.desc}</p>
      <span className="srv-card-tag">{service.tag}</span>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services">

      {/* Header */}
      <div className="srv-header">
        <div className="srv-header-inner">
          <span className="srv-eyebrow">
            <span className="srv-eyebrow-line"></span>
            Atuação Jurídica
            <span className="srv-eyebrow-line"></span>
          </span>
          <h2 className="srv-heading">Nossos Serviços</h2>
          <div className="srv-divider">
            <span className="srv-divider-line"></span>
            <span className="srv-divider-diamond"></span>
            <span className="srv-divider-line"></span>
          </div>
          <p className="srv-desc">
            Assessoria jurídica especializada para pessoas físicas e empresas,<br />
            com atuação consultiva e contenciosa em diversas áreas do Direito.
          </p>
        </div>
      </div>

      {/* Grid de serviços */}
      <div className="srv-grid-wrap">
        <div className="srv-grid">
          {services.map((svc, i) => (
            <ServiceCard key={i} service={svc} />
          ))}
        </div>
      </div>

      {/* Separador FAQ */}
      <div className="srv-sep">
        <div className="srv-sep-line"></div>
        <i className="bi bi-chat-square-quote srv-sep-icon"></i>
        <div className="srv-sep-line"></div>
      </div>

      <FaqCarousel />

    </section>
  );
}
