import { useState } from 'react';
import Modal from './Modal';
import { politicaContent, termosContent } from '../data/content';

export default function Footer() {
  const [modal, setModal] = useState(null); // 'politica' | 'termos' | null

  return (
    <>
      <footer id="footer">
        <div className="footer-top">
          <div className="footer-inner">

            <div className="footer-col footer-about">
              <h4>Sobre</h4>
              <p>Renata Martins Advocacia — entre em contato para consultorias e atendimento personalizado!</p>
            </div>

            <div className="footer-col footer-links">
              <h4>Política e Termos</h4>
              <ul>
                <li>
                  <a onClick={() => setModal('politica')} href="#politica">Política de Privacidade</a>
                </li>
                <li>
                  <a onClick={() => setModal('termos')} href="#termos">Termos de Uso</a>
                </li>
              </ul>
            </div>

            <div className="footer-col footer-social">
              <h4>Redes Sociais</h4>
              <div className="social-links">
                <a
                  href="https://www.facebook.com/renata.martinscoutolorena?locale=pt_BR"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <i className="bi bi-facebook"></i>
                </a>
                <a
                  href="https://www.instagram.com/rmconsltoriaeadvocacia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <i className="bi bi-instagram"></i>
                </a>
              </div>
            </div>

          </div>
        </div>

        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} <span>Renata Martins Advocacia</span> — Todos os direitos reservados.
        </div>
      </footer>

      {modal === 'politica' && (
        <Modal content={politicaContent} onClose={() => setModal(null)} />
      )}
      {modal === 'termos' && (
        <Modal content={termosContent} onClose={() => setModal(null)} />
      )}
    </>
  );
}
