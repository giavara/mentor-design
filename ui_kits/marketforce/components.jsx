/* MarketForce — primitives + chrome: Icon, Badge, Sidebar, Topbar, KpiCard */

function Icon({ name, size = 20, color, strokeWidth }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.lucide) return;
    el.innerHTML = `<i data-lucide="${name}"></i>`;
    window.lucide.createIcons();
    const svg = el.querySelector('svg');
    if (svg) {
      svg.setAttribute('width', size);
      svg.setAttribute('height', size);
      if (strokeWidth) svg.setAttribute('stroke-width', strokeWidth);
    }
  });
  return <span className="icon" ref={ref} style={{ width: size, height: size, color }} />;
}

function Badge({ state = 'neutral', icon, children }) {
  return (
    <span className={`mf-badge ${state}`}>
      {icon && <Icon name={icon} size={13} />}
      {children}
    </span>
  );
}

function Sidebar({ active, onNavigate, collapsed, onToggle }) {
  const D = window.MF_DATA;
  return (
    <aside className={`mf-side ${collapsed ? 'collapsed' : ''}`}>
      <div className="mf-brand">
        <img className="mark" src="assets/mentor-mark-white.svg" alt="mentor" />
        <img className="word" src="assets/mentor-logo-white-dot.svg" alt="mentor" />
      </div>
      <div style={{ overflowY: 'auto', flex: 1 }}>
        {D.nav.map((grp) => (
          <div key={grp.group}>
            <div className="mf-navlabel">{grp.group}</div>
            <nav className="mf-nav">
              {grp.items.map((it) => (
                <button
                  key={it.id}
                  className={`mf-navitem ${active === it.id ? 'active' : ''}`}
                  onClick={() => onNavigate(it.id)}
                  title={it.label}
                >
                  <Icon name={it.icon} size={19} />
                  <span>{it.label}</span>
                </button>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <div className="mf-side-foot">
        <button className="mf-collapse" onClick={onToggle} title="Comprimi">
          <Icon name={collapsed ? 'chevron-right' : 'chevron-left'} size={18} />
          {!collapsed && <span>Comprimi</span>}
        </button>
      </div>
    </aside>
  );
}

function Topbar({ title, sub, range, onRange }) {
  const ranges = ['7g', '30g', 'Trim.', 'Anno'];
  return (
    <header className="mf-topbar">
      <div>
        <div className="mf-pagetitle">{title}</div>
        <div className="mf-pagesub">{sub}</div>
      </div>
      <div className="mf-spacer" />
      <div className="mf-search">
        <Icon name="search" size={16} />
        <input placeholder="Cerca prodotto, ASIN, ordine…" />
      </div>
      <div className="mf-seg">
        {ranges.map((r) => (
          <button key={r} className={range === r ? 'on' : ''} onClick={() => onRange(r)}>{r}</button>
        ))}
      </div>
      <button className="mf-iconbtn" title="Notifiche"><Icon name="bell" size={18} /><span className="dot" /></button>
      <div className="mf-avatar" title="Account">MR</div>
    </header>
  );
}

function KpiCard({ label, icon, value, delta, dir, sub, danger }) {
  return (
    <div className="mf-card mf-kpi">
      <div className="mf-kpi-top">
        <span className="mf-kpi-label">{label}</span>
        <span className="mf-kpi-ic">
          <Icon name={icon} size={17} />
        </span>
      </div>
      <div className="mf-kpi-val">{value}</div>
      <div className={`mf-kpi-delta ${dir}`}>
        <Icon name={dir === 'up' ? 'arrow-up-right' : 'arrow-down-right'} size={14} />
        {delta}
        {sub && <span className="sub">{sub}</span>}
      </div>
    </div>
  );
}

Object.assign(window, { Icon, Badge, Sidebar, Topbar, KpiCard });
