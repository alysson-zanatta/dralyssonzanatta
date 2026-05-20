/* global React */
// Shared UI components for the Alysson Zanatta click-thru kit.

const { useState } = React;

// ───── ICONS (Lucide-inspired, 1.5-stroke outline) ─────
function Icon({ name, size = 22, color = "currentColor" }) {
  const stroke = { strokeWidth: 1.5, stroke: color, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
  const common = { width: size, height: size, viewBox: "0 0 24 24", ...stroke };
  switch (name) {
    case "arrow":   return <svg {...common}><path d="M5 12h14M13 5l7 7-7 7" /></svg>;
    case "arrowDown": return <svg {...common}><path d="M12 5v14M5 13l7 7 7-7" /></svg>;
    case "whatsapp":return <svg {...common}><path d="M21 11.5a8.5 8.5 0 1 1-3.4-6.8L21 4l-1 3.6A8.5 8.5 0 0 1 21 11.5z" /><path d="M8 10c.5 2 2 3.5 4 4l1.5-1.2 2 1c-.3 1-1.6 1.7-3 1.6A6 6 0 0 1 7 9.5C6.9 8.1 7.6 6.8 8.6 6.5l1 2L8.4 10z" /></svg>;
    case "leaf":    return <svg {...common}><path d="M11 21a8 8 0 0 1 8-8c1 0 2 0 2-1 0-5-7-9-13-7C4 6 3 11 5 15s4 6 6 6z" /><path d="M5 21l9-9" /></svg>;
    case "spark":   return <svg {...common}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" /></svg>;
    case "wave":    return <svg {...common}><path d="M3 12c2 0 2-3 4-3s2 6 4 6 2-6 4-6 2 3 4 3" /><path d="M3 17c2 0 2-2 4-2s2 4 4 4 2-4 4-4 2 2 4 2" /></svg>;
    case "drop":    return <svg {...common}><path d="M12 3c3 4 6 7 6 11a6 6 0 1 1-12 0c0-4 3-7 6-11z" /></svg>;
    case "pin":     return <svg {...common}><path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" /><circle cx="12" cy="9" r="2.5" /></svg>;
    case "phone":   return <svg {...common}><path d="M22 17v3a2 2 0 0 1-2.2 2 19 19 0 0 1-8.3-3 19 19 0 0 1-6-6A19 19 0 0 1 2.6 4.2 2 2 0 0 1 4.6 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2L9 9.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" /></svg>;
    case "clock":   return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case "mail":    return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>;
    case "instagram": return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".5" fill="currentColor" stroke="none" /></svg>;
    case "youtube": return <svg {...common}><rect x="2" y="6" width="20" height="12" rx="3" /><path d="M10 9l5 3-5 3z" /></svg>;
    case "menu":    return <svg {...common}><path d="M3 6h18M3 12h18M3 18h18" /></svg>;
    case "ornament":return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 3v18M3 12h18" /><path d="M5 5l14 14M19 5L5 19" />
      </svg>);
    case "check":   return <svg {...common}><path d="M4 12l5 5 11-11" /></svg>;
    default: return null;
  }
}

// ───── BUTTONS ─────
function Button({ children, variant = "primary", icon, onClick, size = "md", style }) {
  const sz = size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "btn-md";
  return (
    <button className={`btn btn-${variant} ${sz}`} onClick={onClick} style={style}>
      <span>{children}</span>
      {icon ? <Icon name={icon} size={16} /> : null}
    </button>
  );
}

// ───── NAV / HEADER ─────
function Nav({ page, onNav }) {
  const D = window.AZ_DATA;
  return (
    <header className="nav">
      <a className="nav-brand" onClick={() => onNav("home")}>
        <img src="../assets/logo-alysson-zanatta.png" alt="Alysson Zanatta — Ginecologia e Endometriose" />
      </a>
      <nav className="nav-links">
        {D.pages.map(p => (
          <a key={p.id} className={"nav-link" + (page === p.id ? " is-active" : "")} onClick={() => onNav(p.id)}>{p.label}</a>
        ))}
      </nav>
      <Button variant="primary" icon="whatsapp" onClick={() => onNav("contato")}>Agendar avaliação</Button>
    </header>
  );
}

// ───── FOOTER ─────
function Footer({ onNav }) {
  const D = window.AZ_DATA;
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col footer-brand">
          <img className="footer-logo" src="../assets/logo-alysson-zanatta.png" alt="" />
          <p className="footer-tag">Ginecologia · Endometriose · Cirurgia Laparoscópica</p>
          <p className="footer-credentials">{D.doctor.credentials}</p>
        </div>
        <div className="footer-col">
          <h4>Consultório</h4>
          <p>{D.clinic.address}</p>
          <p>{D.clinic.city}</p>
          <p style={{marginTop: 12}}>{D.clinic.hours}</p>
        </div>
        <div className="footer-col">
          <h4>Contato</h4>
          <p><a>{D.clinic.whatsapp}</a> · WhatsApp</p>
          <p><a>{D.clinic.phone}</a> · Recepção</p>
          <p><a>{D.clinic.instagram}</a></p>
        </div>
        <div className="footer-col">
          <h4>Navegar</h4>
          {D.pages.map(p => <p key={p.id}><a onClick={() => onNav(p.id)}>{p.label}</a></p>)}
        </div>
      </div>
      <div className="footer-base">
        <span>© Dr. Alysson Zanatta · Todos os direitos reservados</span>
        <span>Site em conformidade com a Resolução CFM nº 1.974/2011 · Resp. técnico: Dr. Alysson Zanatta — CRM 19471/DF</span>
      </div>
    </footer>
  );
}

// ───── STATS ROW ─────
function StatRow() {
  const stats = window.AZ_DATA.stats;
  return (
    <div className="stat-row">
      {stats.map((s, i) => (
        <React.Fragment key={i}>
          <div className="stat">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
          {i < stats.length - 1 && <span className="stat-sep"><Icon name="ornament" size={20} color="var(--az-primary)" /></span>}
        </React.Fragment>
      ))}
    </div>
  );
}

// ───── PHOTO PLACEHOLDER (briefing photos are not delivered yet) ─────
function PhotoSlot({ caption, aspect = "3/4", style }) {
  return (
    <div className="photo-slot" style={{ aspectRatio: aspect, ...style }}>
      <div className="photo-slot-bars">
        {Array.from({ length: 6 }).map((_, i) => <span key={i} />)}
      </div>
      <div className="photo-slot-caption">
        <span className="photo-slot-tag">Foto a fornecer</span>
        <span className="photo-slot-desc">{caption}</span>
      </div>
    </div>
  );
}

// ───── SECTION ─────
function Section({ id, eyebrow, title, lead, cream, narrow, children }) {
  return (
    <section id={id} className={`sect${cream ? " sect--cream" : ""}${narrow ? " sect--narrow" : ""}`}>
      <div className="sect-inner">
        {(eyebrow || title || lead) && (
          <header className="sect-head">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2 className="display-lg">{title}</h2>}
            {lead && <p className="lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

Object.assign(window, { Icon, Button, Nav, Footer, StatRow, PhotoSlot, Section });
