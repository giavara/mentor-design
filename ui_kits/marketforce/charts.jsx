/* MarketForce — charts (hand-built SVG, no chart lib). */

// Area + line: current vs previous-year sales.
function SalesChart() {
  const { months, current, prev } = window.MF_DATA.sales;
  const W = 720, H = 260, pad = { t: 16, r: 12, b: 28, l: 44 };
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const max = 200, min = 0;
  const x = (i) => pad.l + (i / (months.length - 1)) * iw;
  const y = (v) => pad.t + ih - ((v - min) / (max - min)) * ih;
  const line = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = (arr) => `${line(arr)} L${x(arr.length - 1)},${y(min)} L${x(0)},${y(min)} Z`;
  const ticks = [0, 50, 100, 150, 200];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="mfArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7237" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FF7237" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--viz-grid)" strokeWidth="1" />
          <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--viz-axis)">{t}k</text>
        </g>
      ))}
      {months.map((m, i) => (
        <text key={m} x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--viz-axis)">{m}</text>
      ))}
      <path d={area(current)} fill="url(#mfArea)" />
      <path d={line(prev)} fill="none" stroke="var(--gray-300)" strokeWidth="2" strokeDasharray="5 5" />
      <path d={line(current)} fill="none" stroke="#FF7237" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {current.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r={i === current.length - 1 ? 4.5 : 0} fill="#FF7237" stroke="#fff" strokeWidth="2" />
      ))}
    </svg>
  );
}

// Horizontal channel breakdown bars.
function ChannelBars() {
  const { channels } = window.MF_DATA;
  const fmt = (n) => '€ ' + n.toLocaleString('it-IT');
  return (
    <div style={{ marginTop: 4 }}>
      {channels.map((c) => (
        <div className="mf-bar-row" key={c.name}>
          <div className="mf-bar-name"><i className="fl" style={{ width: 9, height: 9, borderRadius: '50%', background: c.color, display: 'inline-block' }} />{c.name}</div>
          <div className="mf-bar-track"><div className="mf-bar-fill" style={{ width: c.pct * 1.6 + '%', background: c.color }} /></div>
          <div className="mf-bar-val">{fmt(c.value)}</div>
        </div>
      ))}
    </div>
  );
}

// Donut for margin / share.
function Donut({ value = 58, color = '#FF7237', label = 'Amazon' }) {
  const r = 52, c = 2 * Math.PI * r, off = c * (1 - value / 100);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <svg width="130" height="130" viewBox="0 0 130 130">
        <circle cx="65" cy="65" r={r} fill="none" stroke="var(--gray-150)" strokeWidth="14" />
        <circle cx="65" cy="65" r={r} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={off} transform="rotate(-90 65 65)" />
        <text x="65" y="62" textAnchor="middle" fontSize="26" fontWeight="600" fill="#000">{value}%</text>
        <text x="65" y="80" textAnchor="middle" fontSize="11" fill="var(--gray-500)">quota</text>
      </svg>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
        <div style={{ fontSize: 12.5, color: 'var(--gray-500)', marginTop: 2 }}>canale primario</div>
      </div>
    </div>
  );
}

Object.assign(window, { SalesChart, ChannelBars, Donut });
