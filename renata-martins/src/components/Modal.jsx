import { useEffect } from 'react';

function renderSection(section, i) {
  if (section.type === 'p') {
    return <p key={i} dangerouslySetInnerHTML={{ __html: section.content }} />;
  }
  if (section.type === 'h3') {
    return <h3 key={i}>{section.content}</h3>;
  }
  if (section.type === 'ul') {
    return (
      <ul key={i}>
        {section.items.map((item, j) => <li key={j}>{item}</li>)}
      </ul>
    );
  }
  if (section.type === 'date') {
    return <p key={i} className="rm-modal-date">{section.content}</p>;
  }
  return null;
}

export default function Modal({ content, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="rm-modal-overlay open"
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="rm-modal">
        <div className="rm-modal-header">
          <h2 className="rm-modal-title">{content.title}</h2>
        </div>
        <div className="rm-modal-body">
          {content.sections.map((s, i) => renderSection(s, i))}
        </div>
        <div className="rm-modal-footer">
          <button className="rm-modal-btn-fechar" onClick={onClose}>Fechar</button>
        </div>
      </div>
    </div>
  );
}
