/* MarketForce — mock data (fittizio). All figures illustrative. */
window.MF_DATA = {
  marketplaces: [
    { id: 'all',      name: 'Tutti i canali', color: '#FF7237' },
    { id: 'amazon',   name: 'Amazon',         color: '#FF7237' },
    { id: 'kaufland', name: 'Kaufland',       color: '#E0474D' },
    { id: 'bol',      name: 'Bol',            color: '#2D8FC4' },
    { id: 'ebay',     name: 'eBay',           color: '#1F9D63' },
    { id: 'allegro',  name: 'Allegro',        color: '#E5A019' },
  ],

  kpis: [
    { id:'rev',   label:'Vendite',  icon:'euro',     value:'€ 1.284.500', delta:'+18,4%', dir:'up',   sub:'vs. mese prec.' },
    { id:'ord',   label:'Ordini',   icon:'package',  value:'14.208',      delta:'+11,2%', dir:'up',   sub:'vs. mese prec.' },
    { id:'marg',  label:'Margine',  icon:'percent',  value:'31,2%',       delta:'+2,1 pt', dir:'up',  sub:'vs. mese prec.' },
    { id:'ret',   label:'Resi',     icon:'rotate-ccw',value:'4,7%',       delta:'+0,8 pt', dir:'down',sub:'vs. mese prec.' },
  ],

  // monthly sales series (this year vs last) — values in € thousands
  sales: {
    months: ['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'],
    current: [62, 71, 88, 79, 96, 104, 112, 98, 121, 134, 158, 184],
    prev:    [55, 58, 64, 69, 72, 81,  85,  79, 92,  101, 118, 132],
  },

  channels: [
    { name:'Amazon',   color:'#FF7237', value:742000, pct:58 },
    { name:'Kaufland', color:'#E0474D', value:218000, pct:17 },
    { name:'Bol',      color:'#2D8FC4', value:151000, pct:12 },
    { name:'eBay',     color:'#1F9D63', value:103000, pct:8  },
    { name:'Allegro',  color:'#E5A019', value:70500,  pct:5  },
  ],

  products: [
    { name:'Penna Legami M-Color',   sku:'LG-PEN-204', ch:'Amazon IT',   sales:'€ 84.200', delta:'+22%', dir:'up',  stock:'In stock',     state:'ok'   },
    { name:'Agenda 18 mesi Daily',   sku:'LG-AGD-118', ch:'Kaufland DE', sales:'€ 41.980', delta:'+9%',  dir:'up',  stock:'Stock basso',  state:'warn' },
    { name:'Set Acquerelli 24',      sku:'AR-ACQ-024', ch:'Bol NL',      sales:'€ 28.640', delta:'+14%', dir:'up',  stock:'In stock',     state:'ok'   },
    { name:'Zaino Trolley Scuola',   sku:'LG-ZAI-771', ch:'Amazon DE',   sales:'€ 22.310', delta:'−6%',  dir:'down',stock:'Errore feed',  state:'err'  },
    { name:'Borraccia Termica 500',  sku:'DM-BOR-500', ch:'eBay IT',     sales:'€ 17.905', delta:'+31%', dir:'up',  stock:'In stock',     state:'ok'   },
    { name:'Quaderno A5 Pois',       sku:'LG-QDN-A5',  ch:'Allegro PL',  sales:'€ 12.470', delta:'+4%',  dir:'up',  stock:'In revisione', state:'info' },
  ],

  alerts: [
    { state:'err',  icon:'x-circle',       title:'Errore feed inventario',  text:'3 ASIN su Amazon DE non sincronizzati', time:'12 min fa' },
    { state:'warn', icon:'alert-triangle', title:'Stock sotto soglia',      text:'Agenda 18 mesi — 42 pz rimanenti',     time:'1 h fa' },
    { state:'ok',   icon:'trending-up',    title:'Buy Box riconquistata',   text:'Penna M-Color ora al 96% Buy Box',     time:'3 h fa' },
  ],

  nav: [
    { group:'Generale', items:[
      { id:'dashboard', label:'Dashboard', icon:'layout-dashboard' },
      { id:'vendite',   label:'Vendite',   icon:'trending-up' },
      { id:'advertising',label:'Advertising',icon:'megaphone' },
    ]},
    { group:'Operatività', items:[
      { id:'cataloghi', label:'Cataloghi', icon:'layers' },
      { id:'inventario',label:'Inventario',icon:'boxes' },
      { id:'resi',      label:'Resi',      icon:'rotate-ccw' },
    ]},
    { group:'Account', items:[
      { id:'report',    label:'Report',    icon:'file-bar-chart' },
      { id:'impostazioni',label:'Impostazioni',icon:'settings' },
    ]},
  ],
};
