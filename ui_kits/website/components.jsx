/* mentor site — chrome: Icon, Button, Nav, Hero, Footer */

function Icon({ name, size = 20, strokeWidth }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.lucide) return;
    el.innerHTML = `<i data-lucide="${name}"></i>`;
    window.lucide.createIcons();
    const svg = el.querySelector('svg');
    if (svg) { svg.setAttribute('width', size); svg.setAttribute('height', size); if (strokeWidth) svg.setAttribute('stroke-width', strokeWidth); }
  });
  return <span className="icon" ref={ref} style={{ width: size, height: size }} />;
}

function Button({ variant = 'primary', size, onDark, children, href = '#', icon }) {
  const cls = `btn btn-${variant} ${size === 'lg' ? 'btn-lg' : ''} ${onDark ? 'on-dark' : ''}`;
  return <a className={cls} href={href}>{children}{icon && <Icon name={icon} size={18} />}</a>;
}

function Nav() {
  const { nav } = window.SITE;
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <img src="assets/mentor-logo-black-dot.svg" alt="mentor" />
        <nav className="nav-links">
          {nav.slice(0, 4).map((n) => (
            <a key={n} className="nav-link" href="#">{n}<Icon name="chevron-down" size={15} /></a>
          ))}
        </nav>
        <div className="nav-cta">
          <Button variant="ghost">Contatti</Button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="eyebrow">Partner per i marketplace globali</div>
        <h1>Diamo ai brand italiani la potenza globale dei marketplace<span className="dot-o">.</span></h1>
        <p>Ti guidiamo dentro la complessità dei marketplace e lavoriamo operativamente ogni giorno, con partnership dirette con le principali piattaforme.</p>
        <div className="hero-cta">
          <Button variant="primary" size="lg" icon="arrow-right">Scopri le soluzioni</Button>
          <Button variant="ghost" size="lg" onDark>Parla con un Mentor</Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <img src="assets/mentor-logo-white-dot.svg" alt="mentor" />
            <p className="foot-blurb">Siamo i partner che danno ai brand italiani la potenza globale dei marketplace.</p>
          </div>
          <div className="foot-col">
            <h5>Soluzioni</h5>
            <a href="#">Amazon</a><a href="#">Amazon Advertising</a><a href="#">Marketplace</a><a href="#">MarketForce</a>
          </div>
          <div className="foot-col">
            <h5>About</h5>
            <a href="#">Chi siamo</a><a href="#">Casi di successo</a><a href="#">Testimonianze</a><a href="#">Lavora con noi</a>
          </div>
          <div className="foot-col">
            <h5>Sedi</h5>
            <a href="#">Padova — Via San Crispino 46</a><a href="#">Milano — Via Copernico 27</a>
            <a href="#">Contattaci</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 mentor® — VAT IT05014910284 — REA PD436278</span>
          <span>Privacy Policy · Cookie Policy · LinkedIn</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Icon, Button, Nav, Hero, Footer });
