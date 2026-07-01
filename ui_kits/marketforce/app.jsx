/* MarketForce — root app: nav state, range state, view routing. */

const MF_TITLES = {
  dashboard:   ['Dashboard', 'Panoramica · ultimi 30 giorni'],
  vendite:     ['Vendite', 'Performance di vendita per canale'],
  advertising: ['Advertising', 'Campagne Amazon Ads & DSP'],
  cataloghi:   ['Cataloghi', 'Schede prodotto e contenuti'],
  inventario:  ['Inventario', 'Stock e sincronizzazione feed'],
  resi:        ['Resi', 'Tasso e motivazioni dei resi'],
  report:      ['Report', 'Esportazioni e report pianificati'],
  impostazioni:['Impostazioni', 'Account, canali e team'],
};

function App() {
  const [view, setView] = React.useState('dashboard');
  const [collapsed, setCollapsed] = React.useState(false);
  const [range, setRange] = React.useState('30g');
  const [title, sub] = MF_TITLES[view] || ['', ''];

  let body;
  if (view === 'dashboard') body = <DashboardView />;
  else if (view === 'inventario' || view === 'cataloghi') body = <InventoryView />;
  else body = <Placeholder title={title} />;

  return (
    <div className="mf-app">
      <Sidebar active={view} onNavigate={setView} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="mf-main">
        <Topbar title={title} sub={sub} range={range} onRange={setRange} />
        <div className="mf-content">{body}</div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
