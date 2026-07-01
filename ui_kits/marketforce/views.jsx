/* MarketForce — views: Dashboard, Inventario (table), generic placeholder */

function MarketplaceChips() {
  const D = window.MF_DATA;
  const [sel, setSel] = React.useState('all');
  return (
    <div className="mf-chips">
      {D.marketplaces.map((m) => (
        <button key={m.id} className={`mf-chip ${sel === m.id ? 'on' : ''}`} onClick={() => setSel(m.id)}>
          {m.id !== 'all' && <i className="fl" style={{ background: m.color }} />}
          {m.name}
        </button>
      ))}
    </div>
  );
}

function AlertList() {
  const { alerts } = window.MF_DATA;
  return (
    <div>
      {alerts.map((a, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 0', borderBottom: i < alerts.length - 1 ? '1px solid var(--gray-150)' : 'none' }}>
          <span className={`mf-badge ${a.state}`} style={{ width: 28, height: 28, padding: 0, borderRadius: 8, flex: 'none', justifyContent: 'center' }}>
            <Icon name={a.icon} size={15} />
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>{a.title}</div>
            <div style={{ fontSize: 12.5, color: 'var(--gray-500)' }}>{a.text}</div>
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--gray-400)', whiteSpace: 'nowrap' }}>{a.time}</div>
        </div>
      ))}
    </div>
  );
}

function ProductsTable({ rows }) {
  const data = rows || window.MF_DATA.products;
  const stateLabel = { ok: 'check', warn: 'alert-triangle', err: 'x-circle', info: 'clock' };
  return (
    <table className="mf-table">
      <thead>
        <tr>
          <th>Prodotto</th><th>Canale</th><th className="mf-num">Vendite</th>
          <th className="mf-num">Δ 30g</th><th>Stato</th>
        </tr>
      </thead>
      <tbody>
        {data.map((p) => (
          <tr key={p.sku}>
            <td>
              <div className="mf-prod">
                <span className="mf-thumb"><Icon name="image" size={15} /></span>
                <div>
                  <div>{p.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--gray-400)' }}>{p.sku}</div>
                </div>
              </div>
            </td>
            <td style={{ color: 'var(--gray-600)' }}>{p.ch}</td>
            <td className="mf-num">{p.sales}</td>
            <td className={`mf-num ${p.dir === 'up' ? 'mf-up' : 'mf-down'}`}>{p.delta}</td>
            <td><Badge state={p.state} icon={stateLabel[p.state]}>{p.stock}</Badge></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function DashboardView() {
  const D = window.MF_DATA;
  return (
    <div>
      <MarketplaceChips />

      <div className="mf-kpis">
        {D.kpis.map((k) => <KpiCard key={k.id} {...k} danger={k.id === 'ret'} />)}
      </div>

      <div className="mf-grid">
        <div className="mf-card mf-panel">
          <div className="mf-panel-head">
            <div>
              <div className="mf-panel-title">Andamento vendite</div>
              <div className="mf-panel-sub">Ricavi mensili · anno corrente vs precedente</div>
            </div>
            <Badge state="ok" icon="trending-up">+18,4%</Badge>
          </div>
          <SalesChart />
          <div className="mf-legend">
            <span><i style={{ background: '#FF7237' }} />Anno corrente</span>
            <span><i style={{ background: 'var(--gray-300)' }} />Anno precedente</span>
          </div>
        </div>

        <div className="mf-card mf-panel">
          <div className="mf-panel-head">
            <div className="mf-panel-title">Quota per canale</div>
          </div>
          <Donut value={58} label="Amazon" />
          <div style={{ height: 14 }} />
          <ChannelBars />
        </div>
      </div>

      <div className="mf-grid" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        <div className="mf-card">
          <div className="mf-thead">
            <div className="mf-panel-title">Prodotti top</div>
            <Badge state="neutral" icon="arrow-up-down">Ordina</Badge>
          </div>
          <ProductsTable rows={D.products.slice(0, 4)} />
        </div>
        <div className="mf-card mf-panel">
          <div className="mf-panel-head">
            <div className="mf-panel-title">Avvisi</div>
            <span style={{ fontSize: 12, color: 'var(--orange-600)', fontWeight: 600, cursor: 'pointer' }}>Tutti</span>
          </div>
          <AlertList />
        </div>
      </div>
    </div>
  );
}

function InventoryView() {
  return (
    <div>
      <MarketplaceChips />
      <div className="mf-card">
        <div className="mf-thead">
          <div className="mf-panel-title">Catalogo &amp; inventario</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge state="err" icon="x-circle">1 errore feed</Badge>
            <Badge state="warn" icon="alert-triangle">1 stock basso</Badge>
          </div>
        </div>
        <ProductsTable />
      </div>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="mf-empty">
      <img src="assets/mentor-mark-white.svg" style={{ filter: 'grayscale(1) opacity(.4)' }} alt="" />
      <h3>{title}</h3>
      <p>Questa sezione del kit è lasciata vuota di proposito — dati non disponibili nel materiale fornito.</p>
    </div>
  );
}

Object.assign(window, { DashboardView, InventoryView, Placeholder, ProductsTable, MarketplaceChips });
