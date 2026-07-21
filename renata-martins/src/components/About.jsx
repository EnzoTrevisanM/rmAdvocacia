export default function About() {
  return (
    <section id="about">

      {/* Bloco 1 — texto */}
      <div className="about-block-1">
        <div className="about-wrap-text">
          <h2 className="about-heading">Sobre Nós</h2>
          <p className="about-sub">
            <i className="bi bi-check-circle"></i> Advocacia e Consultoria Jurídica
          </p>
          <div className="about-rule">
            <div className="about-rule-line"></div>
          </div>
          <p className="about-intro-text">
            Fundado para oferecer assessoria jurídica de excelência, atuamos com ética, comprometimento e respeito pelos direitos de cada cliente.
          </p>
          <div className="about-body">
            <p>
              Nossa atuação abrange as principais áreas do Direito, sempre com foco no atendimento humanizado e personalizado. Acreditamos que cada caso é único e merece atenção dedicada, por isso, construímos relacionamentos de confiança, baseados na transparência e no diálogo aberto.
            </p>
          </div>
          <div className="about-footer-row">
            <div className="about-oab">OAB MG 165.365</div>
            <div className="about-rule-line-right"></div>
          </div>
        </div>
      </div>

      {/* Separador */}
      <div className="about-sep">
        <div className="about-sep-line"></div>
        <i className="bi bi-scales about-sep-icon"></i>
        <div className="about-sep-line"></div>
      </div>

      {/* Bloco 2 — foto + texto */}
      <div className="about-block-2">
        <div className="about-wrap about-wrap--img-left">
          <div className="about-text-side">
            <span className="about-eyebrow">A profissional por trás do escritório</span>
            <h2 className="about-heading">Quem é Renata Martins?</h2>
            <div className="about-body">
              <p>
                Advogada inscrita na OAB/MG sob o nº 165.365, <strong>Renata Martins</strong> construiu sua carreira sobre pilares sólidos: estudo aprofundado, dedicação integral e uma genuína vontade de fazer a diferença na vida das pessoas que a procuram.
              </p>
              <p>
                Com anos de experiência na advocacia consultiva e contenciosa, Renata desenvolve estratégias jurídicas precisas e eficazes, sempre orientadas ao melhor resultado para seus clientes. Sua atuação vai além da técnica — ela está presente em cada etapa do processo, tornando o caminho menos árido para quem enfrenta desafios legais.
              </p>
            </div>
            <blockquote className="about-quote">
              "Defender direitos é, acima de tudo, um ato de respeito ao ser humano."
            </blockquote>
          </div>

          <div className="about-img-side">
            <img src="/img/renatac.jpeg" alt="Dra. Renata Martins" className="img-photo" />
            <div className="about-img-deco"></div>
          </div>
        </div>
      </div>

    </section>
  );
}
