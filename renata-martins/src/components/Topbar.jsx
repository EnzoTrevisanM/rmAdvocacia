export default function Topbar() {
  return (
    <div id="topbar">
      <div className="topbar-inner">
        <div className="contact-info">
          <span className="topbar-item">
            <i className="bi bi-telephone"></i>
            <span>+55 35 9947-3303</span>
          </span>
          <span className="topbar-item">
            <i className="bi bi-envelope"></i>
            <span>renatamcl.adv@gmail.com</span>
          </span>
        </div>
        <div className="languages">
          <span className="lang-item active">Pt / Br</span>
        </div>
      </div>
    </div>
  );
}
