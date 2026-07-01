/* mentor site — sections: Stats/Map, Solutions, Testimonials, Clients, MFTeaser, CTA */

function Stats() {
  const { stats } = window.SITE;
  return (
    <section id="dove">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-eyebrow">Dove operiamo</div>
          <h2 className="sec-title">Specializzati nella vendita strategica sui marketplace globali.</h2>
          <p className="sec-sub">Supportiamo i brand nell’espansione internazionale e nell’ottimizzazione delle performance di vendita.</p>
        </div>
        <div className="mapbox">
          <div>
            <Icon name="map" size={46} />
            <div style={{ marginTop: 12, fontSize: 14 }}>Mappa presenza internazionale — inserire asset cliente</div>
          </div>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-num">{s.num}{s.unit && <span className="dot-o"> {s.unit}</span>}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Solutions() {
  const { solutions } = window.SITE;
  const [active, setActive] = React.useState('amazon');
  const sol = solutions.find((s) => s.id === active);
  return (
    <section id="soluzioni" style={{ background: 'var(--gray-050)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-eyebrow">Cosa facciamo</div>
          <h2 className="sec-title">Gestiamo i marketplace come tuoi partner: strategia, operatività, tecnologia.</h2>
        </div>
        <div className="sol-tabs">
          {solutions.map((s) => (
            <button key={s.id} className={`sol-tab ${active === s.id ? 'on' : ''}`} onClick={() => setActive(s.id)}>{s.tab}</button>
          ))}
        </div>
        <div className="sol-panel">
          <div>
            <h3>{sol.title}</h3>
            <p>{sol.body}</p>
            <ul className="sol-list">
              {sol.points.map((p) => (
                <li key={p}><Icon name="check" size={18} strokeWidth={2.4} />{p}</li>
              ))}
            </ul>
            <Button variant="ghost" icon="arrow-right">Scopri di più</Button>
          </div>
          <div className="sol-visual"><img src="assets/mentor-mark-black.svg" alt="" /></div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { testimonials } = window.SITE;
  return (
    <section id="risultati">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-eyebrow">Quando i brand scelgono mentor</div>
          <h2 className="sec-title">Focalizzati su vendite e marginalità. E si vede nei risultati.</h2>
        </div>
        <div className="tgrid">
          {testimonials.map((t, i) => (
            <div className="tcard" key={i}>
              <div className="tmark">”</div>
              <div className="quote" dangerouslySetInnerHTML={{ __html: t.quote }} />
              <div className="tmeta">
                <div className="who">{t.who}</div>
                <div className="role">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Clients() {
  const { clients } = window.SITE;
  return (
    <div className="clients">
      <div className="wrap">
        <div className="sec-eyebrow" style={{ textAlign: 'center', marginBottom: 28 }}>Brand che crescono con noi</div>
        <div className="client-grid">
          {clients.map((c) => <div className="client-cell" key={c}>{c}</div>)}
        </div>
      </div>
    </div>
  );
}

function MFTeaser() {
  const { mfFeats } = window.SITE;
  return (
    <section className="mf-teaser">
      <div className="wrap">
        <div className="sec-head">
          <div className="sec-eyebrow">Ti presentiamo MarketForce</div>
          <h2 className="sec-title">Comanda tutti i tuoi canali di vendita da un’unica piattaforma<span className="dot-o">.</span></h2>
          <p className="sec-sub">Sprigiona la forza del mercato con dashboard reali e utili, controllo cataloghi e una centrale di comando unica.</p>
        </div>
        <div className="mf-feats">
          {mfFeats.map((f) => (
            <div className="mf-feat" key={f.title}>
              <Icon name={f.icon} size={26} />
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40 }}>
          <Button variant="primary" size="lg" icon="arrow-up-right">Scopri di più su MarketForce</Button>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="cta">
      <div className="wrap">
        <h2>Crescita nei marketplace, senza fumo<span className="dot-o">.</span></h2>
        <div className="cta-row">
          <Button variant="primary" size="lg">Caso di successo</Button>
          <Button variant="ghost" size="lg">Content hub</Button>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Stats, Solutions, Testimonials, Clients, MFTeaser, CTA });
