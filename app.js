const STORAGE_KEY = 'les-project-manager-v2-demo';

const icons = {
  dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v16H4z"/><path d="M4 14h4l2 3h4l2-3h4"/></svg>',
  projects: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 7h7l2 2h9v10H3z"/><path d="M3 7V5h7l2 2"/></svg>',
  customers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  tasks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m20 6-11 11-5-5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M5 20h14"/></svg>',
  reset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'
};

const pvLabels = [
  ['ownership','Eigentumsverhältnis','Eigentümer oder Freigabe vorhanden'],
  ['roof','Geeignete Dachfläche','Ausrichtung, Statik und Verschattung'],
  ['cable','Kabelführungsmöglichkeit','Weg vom Dach zum Technikraum'],
  ['techRoom','Raumreserven Technikraum','Platz für Wechselrichter und Speicher'],
  ['meter','Eignung Zählerschrank','Technischer Zustand und Reserven'],
  ['grounding','Eignung Erdung','Potentialausgleich und Erdungsanlage'],
  ['data','Datenanbindungsmöglichkeit','LAN, WLAN oder Mobilfunk verfügbar']
];

const seed = {
  requests: [
    {id:'A-24017', customerId:'K-1001', customer:'Familie Becker', email:'becker@example.demo', phone:'+49 170 000 1001', address:'Waldstraße 18, 79110 Freiburg', type:'PV + Speicher', source:'Website', status:'Prüfung', created:'2026-12-01', note:'Interesse an möglichst hoher Eigenverbrauchsquote. E-Auto vorhanden.', pv:{ownership:'yes',roof:'yes',cable:'yes',techRoom:'open',meter:'open',grounding:'yes',data:'yes'}, activities:[['Anfrage eingegangen','01.12.2026 · Website-Formular'],['Telefonat geführt','02.12.2026 · Bedarf aufgenommen']]},
    {id:'A-24018', customerId:'K-1002', customer:'Schreinerei König GmbH', email:'info@koenig.example.demo', phone:'+49 761 000 2202', address:'Industriestraße 7, 79211 Denzlingen', type:'Gewerbe-PV', source:'Empfehlung', status:'Neu', created:'2026-12-03', note:'Große Hallenfläche, Lastprofil noch anfordern.', pv:{ownership:'yes',roof:'open',cable:'open',techRoom:'yes',meter:'open',grounding:'open',data:'yes'}, activities:[['Anfrage eingegangen','03.12.2026 · Empfehlung durch Bestandskunde']]},
    {id:'A-24015', customerId:'K-1003', customer:'Miriam Schneider', email:'m.schneider@example.demo', phone:'+49 170 000 3303', address:'Talweg 4, 79104 Freiburg', type:'Wallbox', source:'Telefon', status:'Angebot', created:'2026-11-25', note:'11 kW Wallbox, dynamisches Lastmanagement prüfen.', pv:{ownership:'yes',roof:'na',cable:'yes',techRoom:'yes',meter:'yes',grounding:'yes',data:'yes'}, activities:[['Anfrage eingegangen','25.11.2026 · Telefon'],['Ortstermin abgeschlossen','30.11.2026 · Technische Prüfung positiv']]},
    {id:'A-24014', customerId:'K-1004', customer:'Jonas Weber', email:'weber@example.demo', phone:'+49 170 000 4404', address:'Hauptstraße 91, 79219 Staufen', type:'PV-Anlage', source:'Website', status:'Prüfung', created:'2026-11-23', note:'Satteldach Süd-West, ca. 130 m².', pv:{ownership:'yes',roof:'yes',cable:'yes',techRoom:'yes',meter:'no',grounding:'open',data:'yes'}, activities:[['Anfrage eingegangen','23.11.2026 · Website-Formular'],['Dachbilder erhalten','24.11.2026 · 5 Fotos abgelegt']]}
  ],
  projects: [
    {id:'P-26041', requestId:'A-24011', customerId:'K-1005', customer:'Bäckerei Huber', title:'PV-Anlage 48 kWp', address:'Gewerbeweg 2, 79115 Freiburg', status:'Montage', progress:68, start:'2026-11-12', due:'2026-12-18', type:'Gewerbe-PV', note:'Montageabschnitt 2 beginnt am Montag.', photos:[], notes:[{text:'Gerüstfreigabe liegt vor. Module vollständig geliefert.',date:'03.12.2026 · Max Keller'}]},
    {id:'P-26042', requestId:'A-24012', customerId:'K-1006', customer:'Familie Wagner', title:'PV + Speicher 12 kWp', address:'Am Rebberg 14, 79235 Vogtsburg', status:'Planung', progress:34, start:'2026-11-28', due:'2027-01-15', type:'PV + Speicher', note:'Netzanmeldung eingereicht.', photos:[], notes:[{text:'Zählerschrank muss vor Montage erweitert werden.',date:'01.12.2026 · Julia Braun'}]},
    {id:'P-26039', requestId:'A-24008', customerId:'K-1007', customer:'Autohaus Meier', title:'Ladeinfrastruktur 6 Ladepunkte', address:'Basler Straße 122, 79115 Freiburg', status:'Abnahme', progress:92, start:'2026-10-10', due:'2026-12-09', type:'Ladeinfrastruktur', note:'Messprotokoll finalisieren.', photos:[], notes:[]}
  ],
  customers: [
    {id:'K-1001',name:'Familie Becker',email:'becker@example.demo',phone:'+49 170 000 1001',address:'Waldstraße 18, 79110 Freiburg'},
    {id:'K-1002',name:'Schreinerei König GmbH',email:'info@koenig.example.demo',phone:'+49 761 000 2202',address:'Industriestraße 7, 79211 Denzlingen'},
    {id:'K-1003',name:'Miriam Schneider',email:'m.schneider@example.demo',phone:'+49 170 000 3303',address:'Talweg 4, 79104 Freiburg'},
    {id:'K-1004',name:'Jonas Weber',email:'weber@example.demo',phone:'+49 170 000 4404',address:'Hauptstraße 91, 79219 Staufen'},
    {id:'K-1005',name:'Bäckerei Huber',email:'technik@huber.example.demo',phone:'+49 761 000 5505',address:'Gewerbeweg 2, 79115 Freiburg'},
    {id:'K-1006',name:'Familie Wagner',email:'wagner@example.demo',phone:'+49 170 000 6606',address:'Am Rebberg 14, 79235 Vogtsburg'},
    {id:'K-1007',name:'Autohaus Meier',email:'service@meier.example.demo',phone:'+49 761 000 7707',address:'Basler Straße 122, 79115 Freiburg'}
  ],
  events: [
    {id:'E-1',title:'Vor-Ort-Check Becker',date:'2026-12-07',time:'09:00',type:'Ortstermin',linkId:'A-24017'},
    {id:'E-2',title:'Montagestart Bäckerei Huber',date:'2026-12-08',time:'07:30',type:'Montage',linkId:'P-26041'},
    {id:'E-3',title:'Abnahme Autohaus Meier',date:'2026-12-09',time:'14:00',type:'Abnahme',linkId:'P-26039'},
    {id:'E-4',title:'Erstgespräch König GmbH',date:'2026-12-11',time:'10:30',type:'Gespräch',linkId:'A-24018'},
    {id:'E-5',title:'Technikplanung Wagner',date:'2026-12-15',time:'13:00',type:'Planung',linkId:'P-26042'}
  ],
  tasks: [
    {id:'T-1',title:'Lastprofil bei König GmbH anfordern',ref:'A-24018',status:'open',priority:'high',due:'Heute'},
    {id:'T-2',title:'Zählerschrank-Fotos Becker prüfen',ref:'A-24017',status:'open',priority:'medium',due:'07.12.'},
    {id:'T-3',title:'Netzbetreiber-Rückfrage Wagner',ref:'P-26042',status:'progress',priority:'medium',due:'08.12.'},
    {id:'T-4',title:'Messprotokoll Autohaus finalisieren',ref:'P-26039',status:'progress',priority:'high',due:'Heute'},
    {id:'T-5',title:'Modulbelegung Huber freigeben',ref:'P-26041',status:'done',priority:'medium',due:'02.12.'}
  ]
};

function clone(v){ return JSON.parse(JSON.stringify(v)); }
function loadState(){
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : clone(seed); }
  catch { return clone(seed); }
}
let state = loadState();
let route = {view:'dashboard', id:null, tab:'overview'};

function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function esc(s=''){ return String(s).replace(/[&<>'"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c])); }
function fmtDate(s){ return new Intl.DateTimeFormat('de-DE',{day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(s+'T12:00:00')); }
function initials(name){ return name.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase(); }
function toast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toast.timer); toast.timer=setTimeout(()=>t.classList.remove('show'),2500); }
function statusClass(s){ return ({'Neu':'blue','Prüfung':'amber','Angebot':'green','Planung':'blue','Montage':'amber','Abnahme':'green','Abgeschlossen':'green'}[s]||'gray'); }
function pvCount(pv){ return pvLabels.filter(([k])=>pv[k]==='yes').length; }
function navTo(view,id=null,tab='overview'){ route={view,id,tab}; render(); window.scrollTo({top:0,behavior:'smooth'}); }
function titleForView(){ return ({dashboard:'Übersicht',requests:'Kundenanfragen',requestDetail:'Anfrage bearbeiten',projects:'Projekte',projectDetail:'Projektakte',customers:'Kunden',calendar:'Kalender',tasks:'Aufgaben'}[route.view]||'LES Project Manager'); }

const navItems = [
  ['dashboard','Übersicht','dashboard'],['requests','Anfragen','inbox'],['projects','Projekte','projects'],['customers','Kunden','customers'],['calendar','Kalender','calendar'],['tasks','Aufgaben','tasks']
];
function shell(content){
  const active = route.view.startsWith('request')?'requests':route.view.startsWith('project')?'projects':route.view;
  return `<div class="app-shell">
    <aside class="sidebar">
      <div class="brand"><div class="brand-mark">${icons.zap}</div><div><strong>LES Manager</strong><span>Lux Electric Solutions</span></div></div>
      <nav class="nav">${navItems.map(([v,l,i])=>`<button data-nav="${v}" class="${active===v?'active':''}">${icons[i]}<span>${l}</span>${v==='requests'?`<em class="count">${state.requests.length}</em>`:''}</button>`).join('')}</nav>
      <div class="sidebar-footer"><div class="demo-chip">Interaktive Demo</div><p>Nur fiktive Beispieldaten. Änderungen bleiben lokal in diesem Browser.</p></div>
    </aside>
    <main class="main">
      <header class="topbar"><div><h1>${titleForView()}</h1><div class="topbar-sub">Freitag, 4. Dezember 2026</div></div><div class="top-actions"><div class="search-wrap">${icons.search}<input id="global-search" aria-label="Suchen" placeholder="Suchen …"></div><button class="icon-btn" id="reset-demo" title="Demo zurücksetzen">${icons.reset}</button><div class="user-pill"><div class="avatar">MK</div><span>Max Keller<small>Projektleitung</small></span></div></div></header>
      <div class="content">${content}</div>
    </main>
    <nav class="mobile-nav">${navItems.filter(([v])=>['dashboard','requests','projects','calendar','tasks'].includes(v)).map(([v,l,i])=>`<button data-nav="${v}" class="${active===v?'active':''}">${icons[i]}<span>${l}</span></button>`).join('')}</nav>
  </div>`;
}

function notice(){ return `<div class="notice">${icons.info}<div><strong>Prototyp / Simulation:</strong> Alle Namen, Kontaktdaten und Vorgänge sind frei erfunden. Es gibt keine Server-Synchronisierung; Eingaben werden nur im lokalen Browserspeicher dieses Geräts abgelegt.</div></div>`; }
function pageHead(eyebrow,title,desc,actions=''){ return `<div class="page-head"><div><div class="eyebrow">${eyebrow}</div><h2>${title}</h2><p>${desc}</p></div><div class="head-actions">${actions}</div></div>`; }

function dashboard(){
  const openTasks=state.tasks.filter(t=>t.status!=='done').length;
  const todayEvents=state.events.filter(e=>e.date==='2026-12-04').length;
  return `${notice()}${pageHead('Arbeitsbereich','Guten Morgen, Max','Hier ist der aktuelle Stand Ihrer Anfragen, Projekte und Termine.')}
  <div class="grid stats">
    ${stat('inbox',state.requests.length,'Offene Anfragen','2 neu diese Woche','')}
    ${stat('projects',state.projects.length,'Aktive Projekte','Gesamtwert simuliert','green')}
    ${stat('calendar',state.events.length,'Termine im Dezember',todayEvents+' heute','cyan')}
    ${stat('tasks',openTasks,'Offene Aufgaben','2 mit hoher Priorität','amber')}
  </div>
  <div class="grid dashboard-grid"><div>
    <section class="card"><div class="card-head"><div><h3>Projekt-Pipeline</h3><p>Verteilung der laufenden Vorgänge</p></div><button class="btn btn-secondary btn-sm" data-nav="projects">Alle Projekte</button></div><div class="card-body"><div class="pipeline">${pipe('Anfrage',state.requests.length,70,'')}${pipe('Planung',state.projects.filter(p=>p.status==='Planung').length,38,'cyan')}${pipe('Montage',state.projects.filter(p=>p.status==='Montage').length,68,'amber')}${pipe('Abnahme',state.projects.filter(p=>p.status==='Abnahme').length,92,'green')}</div></div></section>
    <section class="card"><div class="card-head"><div><h3>Neueste Kundenanfragen</h3><p>Zuletzt eingegangene Vorgänge</p></div><button class="btn btn-secondary btn-sm" data-nav="requests">Alle anzeigen</button></div><div class="list">${state.requests.slice(0,4).map(requestRow).join('')}</div></section>
  </div><aside>
    <section class="card"><div class="card-head"><div><h3>Nächste Termine</h3><p>Dezember 2026</p></div><button class="icon-btn btn-sm" data-action="new-event">${icons.plus}</button></div><div class="list">${state.events.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,5).map(eventRow).join('')}</div></section>
    <section class="card"><div class="card-head"><div><h3>Dringende Aufgaben</h3><p>Heute und als Nächstes</p></div><button class="btn btn-secondary btn-sm" data-nav="tasks">Aufgaben</button></div><div class="list">${state.tasks.filter(t=>t.status!=='done').slice(0,4).map(taskRow).join('')}</div></section>
  </aside></div>`;
}
function stat(icon,value,label,trend,cls){ return `<div class="stat ${cls}"><div class="stat-icon">${icons[icon]}</div><span class="value">${value}</span><span class="label">${label}</span><span class="trend">${trend}</span></div>`; }
function pipe(label,count,height,cls){ return `<div class="pipe-col"><div class="pipe-track"><div class="pipe-fill ${cls}" style="height:${Math.max(14,height)}%"><strong>${count}</strong></div></div><span>${label}</span></div>`; }
function requestRow(r){ return `<div class="list-row clickable" data-request="${r.id}"><div class="row-icon">${initials(r.customer)}</div><div class="row-main"><strong>${esc(r.customer)}</strong><span>${esc(r.type)} · ${r.id}</span></div><span class="status ${statusClass(r.status)}">${r.status}</span></div>`; }
function eventRow(e){ const d=new Date(e.date+'T12:00:00'); return `<div class="list-row"><div class="row-icon">${String(d.getDate()).padStart(2,'0')}</div><div class="row-main"><strong>${esc(e.title)}</strong><span>${fmtDate(e.date)} · ${e.time} Uhr</span></div></div>`; }
function taskRow(t){ return `<div class="list-row"><div class="row-icon">${icons.check}</div><div class="row-main"><strong>${esc(t.title)}</strong><span>${t.ref} · ${t.due}</span></div></div>`; }

function requests(){
  return `${pageHead('Vertrieb','Kundenanfragen','Anfragen erfassen, qualifizieren und mit vollständiger Historie in Projekte überführen.',`<button class="btn btn-primary" data-action="new-request">${icons.plus} Neue Anfrage</button>`)}
  <div class="toolbar"><div class="search-wrap">${icons.search}<input id="request-search" placeholder="Anfragen durchsuchen …"></div><select class="select" id="request-status"><option value="">Alle Status</option><option>Neu</option><option>Prüfung</option><option>Angebot</option></select><select class="select" id="request-type"><option value="">Alle Bereiche</option><option>PV</option><option>Wallbox</option></select></div>
  <section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Kunde</th><th>Anfrage</th><th>Eingang</th><th>PV-Check</th><th>Status</th></tr></thead><tbody id="request-body">${state.requests.map(requestTableRow).join('')}</tbody></table></div></section>`;
}
function requestTableRow(r){ const n=pvCount(r.pv); return `<tr data-request="${r.id}" data-search="${esc((r.customer+' '+r.id+' '+r.type).toLowerCase())}" data-status="${r.status}" data-type="${r.type}"><td><div class="name-cell"><div class="mini-avatar">${initials(r.customer)}</div><div><strong>${esc(r.customer)}</strong><small>${esc(r.address)}</small></div></div></td><td><strong>${esc(r.type)}</strong><br><small>${r.id} · ${esc(r.source)}</small></td><td>${fmtDate(r.created)}</td><td><div class="pv-mini"><div><span>Erfüllt</span><strong>${n}/7</strong></div><div class="progress"><i style="width:${n/7*100}%"></i></div></div></td><td><span class="status ${statusClass(r.status)}">${r.status}</span></td></tr>`; }

function requestDetail(){
  const r=state.requests.find(x=>x.id===route.id); if(!r) return requests();
  const tabs=[['overview','Übersicht'],['pv','PV-Checkliste'],['notes','Notizen & Verlauf']];
  return `<div class="detail-hero"><div class="hero-info"><button class="back" data-nav="requests">${icons.back}</button><div><span class="status ${statusClass(r.status)}">${r.status}</span><h2>${esc(r.customer)}</h2><p>${r.id} · ${esc(r.type)} · Eingang ${fmtDate(r.created)}</p></div></div><div class="hero-actions"><button class="btn btn-secondary" data-action="new-event" data-link="${r.id}">${icons.calendar} Termin</button><button class="btn btn-primary" data-action="convert" data-id="${r.id}">${icons.projects} In Projekt umwandeln</button></div></div>
  <div class="grid detail-grid"><div><div class="tabs">${tabs.map(([t,l])=>`<button data-tab="${t}" class="${route.tab===t?'active':''}">${l}</button>`).join('')}</div>${requestTab(r)}</div><aside>
  <section class="card"><div class="card-head"><h3>Anfrage-Status</h3></div><div class="card-body"><div class="form-group"><label>Status ändern</label><select class="select field" id="detail-status"><option ${r.status==='Neu'?'selected':''}>Neu</option><option ${r.status==='Prüfung'?'selected':''}>Prüfung</option><option ${r.status==='Angebot'?'selected':''}>Angebot</option></select></div><div class="side-facts"><div class="fact"><label>Quelle</label><strong>${esc(r.source)}</strong></div><div class="fact"><label>Zuständig</label><strong>Max Keller</strong></div><div class="fact"><label>PV-Check vollständig</label><strong>${pvCount(r.pv)} von 7 positiv</strong></div></div></div></section>
  <section class="card"><div class="card-head"><h3>Nächste Schritte</h3></div><div class="card-body"><button class="btn btn-primary" style="width:100%;margin-bottom:9px" data-action="new-task" data-link="${r.id}">${icons.plus} Aufgabe anlegen</button><button class="btn btn-secondary" style="width:100%" data-action="new-event" data-link="${r.id}">${icons.calendar} Termin erstellen</button></div></section></aside></div>`;
}
function requestTab(r){
  if(route.tab==='pv') return `<section class="card"><div class="card-head"><div><h3>PV-Eignungsprüfung</h3><p>Technische und organisatorische Erstqualifizierung</p></div><strong>${pvCount(r.pv)}/7</strong></div><div class="card-body"><div class="checklist">${pvLabels.map(([k,l,h])=>`<div class="check-item ${r.pv[k]==='yes'?'ok':r.pv[k]==='open'?'open':''}"><div><strong>${l}</strong><span>${h}</span></div><select class="select pv-select" data-key="${k}"><option value="open" ${r.pv[k]==='open'?'selected':''}>Noch zu prüfen</option><option value="yes" ${r.pv[k]==='yes'?'selected':''}>Geeignet / erfüllt</option><option value="no" ${r.pv[k]==='no'?'selected':''}>Nicht geeignet</option><option value="na" ${r.pv[k]==='na'?'selected':''}>Nicht relevant</option></select></div>`).join('')}</div></div></section>`;
  if(route.tab==='notes') return `<section class="card"><div class="card-head"><h3>Notizen & Verlauf</h3><button class="btn btn-secondary btn-sm" data-action="add-request-note">${icons.plus} Notiz</button></div><div class="card-body"><div class="note"><p>${esc(r.note)}</p><span>Aktuelle Notiz</span></div><div class="timeline">${r.activities.map(a=>`<div class="time-item"><strong>${esc(a[0])}</strong><span>${esc(a[1])}</span></div>`).join('')}</div></div></section>`;
  return `<section class="card"><div class="card-head"><h3>Kundendaten</h3></div><div class="card-body"><div class="info-grid"><div class="info-item"><label>Name</label><div>${esc(r.customer)}</div></div><div class="info-item"><label>Anfragetyp</label><div>${esc(r.type)}</div></div><div class="info-item"><label>E-Mail</label><div>${esc(r.email)}</div></div><div class="info-item"><label>Telefon</label><div>${esc(r.phone)}</div></div><div class="info-item" style="grid-column:1/-1"><label>Adresse</label><div>${esc(r.address)}</div></div></div></div></section><section class="card"><div class="card-head"><h3>Bedarf & Hinweise</h3></div><div class="card-body"><p style="margin:0;line-height:1.6;font-size:.88rem">${esc(r.note)}</p></div></section>`;
}

function projects(){ return `${pageHead('Ausführung','Aktive Projekte','Planung, Montage und Abnahme auf einen Blick.',`<button class="btn btn-secondary" data-nav="requests">Aus Anfrage erstellen</button>`)}<div class="project-cards">${state.projects.map(p=>`<article class="project-card" data-project="${p.id}"><div class="project-card-top"><span class="status ${statusClass(p.status)}">${p.status}</span><small>${p.id}</small></div><h3>${esc(p.title)}</h3><p>${esc(p.customer)} · ${esc(p.address)}</p><div class="progress"><i style="width:${p.progress}%"></i></div><div class="project-card-foot"><span>${p.progress}% erledigt</span><span>Bis ${fmtDate(p.due)}</span></div></article>`).join('')}</div>`; }
function projectDetail(){
 const p=state.projects.find(x=>x.id===route.id); if(!p) return projects();
 const tabs=[['overview','Übersicht'],['media','Fotos & Notizen']];
 return `<div class="detail-hero"><div class="hero-info"><button class="back" data-nav="projects">${icons.back}</button><div><span class="status ${statusClass(p.status)}">${p.status}</span><h2>${esc(p.title)}</h2><p>${p.id} · ${esc(p.customer)} · aus ${p.requestId}</p></div></div><div class="hero-actions"><button class="btn btn-secondary" data-action="new-event" data-link="${p.id}">${icons.calendar} Termin</button><button class="btn btn-primary" data-action="new-task" data-link="${p.id}">${icons.plus} Aufgabe</button></div></div><div class="tabs">${tabs.map(([t,l])=>`<button data-tab="${t}" class="${route.tab===t?'active':''}">${l}</button>`).join('')}</div>${route.tab==='media'?projectMedia(p):projectOverview(p)}`;
}
function projectOverview(p){ return `<div class="grid detail-grid"><div><section class="card"><div class="card-head"><div><h3>Projektfortschritt</h3><p>${p.progress}% abgeschlossen</p></div><strong>${p.progress}%</strong></div><div class="card-body"><div class="progress" style="height:10px"><i style="width:${p.progress}%"></i></div><div class="info-grid" style="margin-top:22px"><div class="info-item"><label>Start</label><div>${fmtDate(p.start)}</div></div><div class="info-item"><label>Zieltermin</label><div>${fmtDate(p.due)}</div></div><div class="info-item"><label>Anlagentyp</label><div>${esc(p.type)}</div></div><div class="info-item"><label>Adresse</label><div>${esc(p.address)}</div></div></div></div></section><section class="card"><div class="card-head"><h3>Projektinformation</h3></div><div class="card-body"><p style="margin:0;line-height:1.6">${esc(p.note)}</p></div></section></div><aside><section class="card"><div class="card-head"><h3>Verknüpfte Daten</h3></div><div class="card-body"><div class="side-facts"><div class="fact"><label>Kunde</label><strong>${esc(p.customer)}</strong></div><div class="fact"><label>Ursprungsanfrage</label><strong>${p.requestId}</strong></div><div class="fact"><label>Dokumente</label><strong>3 Demo-Dateien</strong></div></div></div></section></aside></div>`; }
function projectMedia(p){ return `<div class="grid detail-grid"><section class="card"><div class="card-head"><div><h3>Projektfotos</h3><p>Werden lokal im Browser gespeichert</p></div></div><div class="card-body"><div class="media-grid">${(p.photos||[]).map((ph,i)=>`<figure class="photo-card"><img src="${ph.data}" alt="Projektfoto ${i+1}"><figcaption>${esc(ph.name)}</figcaption></figure>`).join('')}<label class="upload-box">${icons.upload}<span>Foto hinzufügen<br><small>lokale Demo-Ablage</small></span><input id="photo-upload" type="file" accept="image/*"></label></div></div></section><aside><section class="card"><div class="card-head"><h3>Notizen</h3><button class="btn btn-secondary btn-sm" data-action="add-project-note">${icons.plus} Neu</button></div><div class="card-body">${(p.notes||[]).length?p.notes.map(n=>`<div class="note"><p>${esc(n.text)}</p><span>${esc(n.date)}</span></div>`).join(''):'<div class="empty">Noch keine Notizen.</div>'}</div></section></aside></div>`; }

function customers(){ return `${pageHead('Stammdaten','Kunden','Kontakte und zugehörige Vorgänge in einer gemeinsamen Übersicht.')}<section class="card"><div class="table-wrap"><table class="data-table"><thead><tr><th>Kunde</th><th>Kontakt</th><th>Adresse</th><th>Vorgänge</th></tr></thead><tbody>${state.customers.map(c=>{const n=state.requests.filter(r=>r.customerId===c.id).length+state.projects.filter(p=>p.customerId===c.id).length;return `<tr><td><div class="name-cell"><div class="mini-avatar">${initials(c.name)}</div><strong>${esc(c.name)}</strong></div></td><td>${esc(c.email)}<br><small>${esc(c.phone)}</small></td><td>${esc(c.address)}</td><td><span class="status blue">${n} Vorgänge</span></td></tr>`}).join('')}</tbody></table></div></section>`; }

function calendar(){
 const year=2026, month=11; const first=(new Date(year,month,1).getDay()+6)%7; const days=new Date(year,month+1,0).getDate(); const cells=[];
 for(let i=0;i<first;i++){const d=new Date(year,month,1-first+i);cells.push({n:d.getDate(),date:d.toISOString().slice(0,10),muted:true});}
 for(let d=1;d<=days;d++)cells.push({n:d,date:`2026-12-${String(d).padStart(2,'0')}`});
 while(cells.length%7)cells.push({n:cells.length-days-first+1,date:'',muted:true});
 return `${pageHead('Zeitplanung','Kalender','Termine für Beratung, Planung, Montage und Abnahme.',`<button class="btn btn-primary" data-action="new-event">${icons.plus} Termin erstellen</button>`)}<div class="grid calendar-layout"><section class="card"><div class="card-head"><h3>Dezember 2026</h3><span class="status blue">Monatsansicht</span></div><div class="calendar"><div class="cal-head">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<div>${x}</div>`).join('')}</div><div class="cal-grid">${cells.map(c=>`<div class="cal-day ${c.muted?'muted':''} ${c.date==='2026-12-04'?'today':''}"><span class="day-num">${c.n}</span>${c.date?state.events.filter(e=>e.date===c.date).map(e=>`<span class="event-pill ${e.type==='Montage'?'amber':e.type==='Abnahme'?'green':''}">${e.time} ${esc(e.title)}</span>`).join(''):''}</div>`).join('')}</div></div></section><aside><section class="card"><div class="card-head"><div><h3>Anstehende Termine</h3><p>Chronologisch</p></div></div><div class="list">${state.events.slice().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(eventRow).join('')}</div></section></aside></div>`;
}

function tasks(){ const cols=[['open','Offen'],['progress','In Bearbeitung'],['done','Erledigt']]; return `${pageHead('Organisation','Aufgaben','Persönliche und projektbezogene To-dos koordinieren.',`<button class="btn btn-primary" data-action="new-task">${icons.plus} Aufgabe erstellen</button>`)}<div class="task-board">${cols.map(([s,l])=>{const items=state.tasks.filter(t=>t.status===s);return `<section class="task-col"><div class="task-col-head"><h3>${l}</h3><span class="task-count">${items.length}</span></div>${items.map(t=>`<article class="task-card"><strong>${esc(t.title)}</strong><p>${t.ref} · Fällig ${t.due}</p><div class="task-foot"><span style="font-size:.72rem"><i class="priority ${t.priority}"></i>${t.priority==='high'?'Hoch':t.priority==='medium'?'Mittel':'Normal'}</span>${s!=='done'?`<button class="btn btn-secondary btn-sm" data-action="advance-task" data-id="${t.id}">${s==='open'?'Starten':'Erledigen'}</button>`:'<span class="status green">Fertig</span>'}</div></article>`).join('')}</section>`}).join('')}</div>`; }

function render(){
 let view=route.view==='dashboard'?dashboard():route.view==='requests'?requests():route.view==='requestDetail'?requestDetail():route.view==='projects'?projects():route.view==='projectDetail'?projectDetail():route.view==='customers'?customers():route.view==='calendar'?calendar():tasks();
 document.getElementById('app').innerHTML=shell(view); bind();
}

function bind(){
 document.querySelectorAll('[data-nav]').forEach(el=>el.addEventListener('click',()=>navTo(el.dataset.nav)));
 document.querySelectorAll('[data-request]').forEach(el=>el.addEventListener('click',()=>navTo('requestDetail',el.dataset.request)));
 document.querySelectorAll('[data-project]').forEach(el=>el.addEventListener('click',()=>navTo('projectDetail',el.dataset.project)));
 document.querySelectorAll('[data-tab]').forEach(el=>el.addEventListener('click',()=>{route.tab=el.dataset.tab;render();}));
 document.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',()=>action(el.dataset.action,el.dataset)));
 const reset=document.getElementById('reset-demo'); if(reset)reset.onclick=()=>openConfirmReset();
 const gs=document.getElementById('global-search'); if(gs)gs.onkeydown=e=>{if(e.key==='Enter'&&gs.value.trim()){route.view='requests';render();const rs=document.getElementById('request-search');if(rs){rs.value=gs.value;filterRequests();}}};
 const qs=document.getElementById('request-search'), ss=document.getElementById('request-status'), ts=document.getElementById('request-type'); [qs,ss,ts].forEach(x=>{if(x)x.addEventListener('input',filterRequests)});
 const ds=document.getElementById('detail-status'); if(ds)ds.onchange=()=>{const r=state.requests.find(x=>x.id===route.id);r.status=ds.value;save();toast('Status aktualisiert');render();};
 document.querySelectorAll('.pv-select').forEach(el=>el.onchange=()=>{const r=state.requests.find(x=>x.id===route.id);r.pv[el.dataset.key]=el.value;save();toast('PV-Check gespeichert');render();});
 const pu=document.getElementById('photo-upload'); if(pu)pu.onchange=handlePhoto;
}
function filterRequests(){ const q=(document.getElementById('request-search')?.value||'').toLowerCase(),s=document.getElementById('request-status')?.value||'',t=document.getElementById('request-type')?.value||'';document.querySelectorAll('#request-body tr').forEach(r=>r.style.display=(!q||r.dataset.search.includes(q))&&(!s||r.dataset.status===s)&&(!t||r.dataset.type.includes(t))?'':'none'); }
function action(a,d){
 if(a==='new-request')openRequestModal();
 if(a==='new-event')openEventModal(d.link||'');
 if(a==='new-task')openTaskModal(d.link||'');
 if(a==='convert')convertRequest(d.id);
 if(a==='advance-task'){const t=state.tasks.find(x=>x.id===d.id);t.status=t.status==='open'?'progress':'done';save();render();toast('Aufgabe aktualisiert');}
 if(a==='add-request-note')openNoteModal('request');
 if(a==='add-project-note')openNoteModal('project');
}
function modal(title,body,submitLabel,onSubmit){
 const root=document.getElementById('modal-root');root.innerHTML=`<div class="modal-backdrop"><form class="modal" id="active-modal"><div class="modal-head"><h3>${title}</h3><button type="button" class="icon-btn" id="modal-close">×</button></div><div class="modal-body">${body}</div><div class="modal-foot"><button type="button" class="btn btn-secondary" id="modal-cancel">Abbrechen</button><button class="btn btn-primary" type="submit">${submitLabel}</button></div></form></div>`;
 const close=()=>root.innerHTML='';document.getElementById('modal-close').onclick=close;document.getElementById('modal-cancel').onclick=close;root.querySelector('.modal-backdrop').onclick=e=>{if(e.target===e.currentTarget)close();};document.getElementById('active-modal').onsubmit=e=>{e.preventDefault();onSubmit(new FormData(e.currentTarget));close();};
}
function openRequestModal(){ modal('Neue Kundenanfrage',`<div class="form-grid"><div class="form-group"><label>Kundenname *</label><input class="field" name="customer" required placeholder="z. B. Familie Mustermann"></div><div class="form-group"><label>Anfragetyp *</label><select class="select field" name="type"><option>PV + Speicher</option><option>PV-Anlage</option><option>Wallbox</option><option>Elektroinstallation</option></select></div><div class="form-group"><label>E-Mail</label><input class="field" name="email" type="email" placeholder="name@example.demo"></div><div class="form-group"><label>Telefon</label><input class="field" name="phone" placeholder="+49 …"></div><div class="form-group wide"><label>Adresse *</label><input class="field" name="address" required></div><div class="form-group wide"><label>Bedarf / Notiz</label><textarea class="field" name="note"></textarea></div></div>`, 'Anfrage anlegen',fd=>{const n=state.requests.length+19,id=`A-240${n}`,cid=`K-${1100+n}`;const r={id,customerId:cid,customer:fd.get('customer'),email:fd.get('email')||'nicht angegeben',phone:fd.get('phone')||'nicht angegeben',address:fd.get('address'),type:fd.get('type'),source:'Manuell',status:'Neu',created:'2026-12-04',note:fd.get('note')||'Noch keine Notiz.',pv:Object.fromEntries(pvLabels.map(([k])=>[k,'open'])),activities:[['Anfrage angelegt','04.12.2026 · Manuelle Erfassung']]};state.requests.unshift(r);state.customers.push({id:cid,name:r.customer,email:r.email,phone:r.phone,address:r.address});save();navTo('requestDetail',id);toast('Neue Anfrage angelegt');}); }
function openEventModal(link=''){ modal('Termin erstellen',`<div class="form-group"><label>Titel *</label><input class="field" name="title" required placeholder="z. B. Vor-Ort-Termin"></div><div class="form-grid"><div class="form-group"><label>Datum *</label><input class="field" type="date" name="date" value="2026-12-10" required></div><div class="form-group"><label>Uhrzeit *</label><input class="field" type="time" name="time" value="09:00" required></div><div class="form-group"><label>Art</label><select class="select field" name="type"><option>Ortstermin</option><option>Gespräch</option><option>Planung</option><option>Montage</option><option>Abnahme</option></select></div><div class="form-group"><label>Verknüpfung</label><input class="field" name="link" value="${esc(link)}" placeholder="Anfrage oder Projekt"></div></div>`, 'Termin speichern',fd=>{state.events.push({id:'E-'+Date.now(),title:fd.get('title'),date:fd.get('date'),time:fd.get('time'),type:fd.get('type'),linkId:fd.get('link')});save();render();toast('Termin im Kalender gespeichert');}); }
function openTaskModal(link=''){ modal('Aufgabe erstellen',`<div class="form-group"><label>Aufgabe *</label><input class="field" name="title" required></div><div class="form-grid"><div class="form-group"><label>Verknüpfung</label><input class="field" name="ref" value="${esc(link)}" placeholder="A-… oder P-…"></div><div class="form-group"><label>Fällig</label><input class="field" name="due" placeholder="z. B. 10.12."></div><div class="form-group"><label>Priorität</label><select class="select field" name="priority"><option value="medium">Mittel</option><option value="high">Hoch</option><option value="low">Normal</option></select></div></div>`, 'Aufgabe speichern',fd=>{state.tasks.unshift({id:'T-'+Date.now(),title:fd.get('title'),ref:fd.get('ref')||'Allgemein',status:'open',priority:fd.get('priority'),due:fd.get('due')||'ohne Termin'});save();render();toast('Aufgabe angelegt');}); }
function openNoteModal(kind){ modal('Notiz hinzufügen',`<div class="form-group"><label>Notiz *</label><textarea class="field" name="text" required placeholder="Wichtige Information festhalten …"></textarea></div>`, 'Notiz speichern',fd=>{if(kind==='request'){const r=state.requests.find(x=>x.id===route.id);r.activities.unshift(['Notiz ergänzt','04.12.2026 · '+fd.get('text')]);}else{const p=state.projects.find(x=>x.id===route.id);p.notes=p.notes||[];p.notes.unshift({text:fd.get('text'),date:'04.12.2026 · Max Keller'});}save();render();toast('Notiz gespeichert');}); }
function convertRequest(id){ const r=state.requests.find(x=>x.id===id); if(!r)return; if(state.projects.some(p=>p.requestId===id)){toast('Diese Anfrage ist bereits ein Projekt');return;} modal('Anfrage in Projekt umwandeln',`<div class="notice">${icons.info}<div>Alle Kunden-, Anfrage- und PV-Checkdaten bleiben erhalten und werden über die Referenz <strong>${r.id}</strong> verknüpft.</div></div><div class="form-group"><label>Projekttitel *</label><input class="field" name="title" value="${esc(r.type)} · ${esc(r.customer)}" required></div><div class="form-grid"><div class="form-group"><label>Projektstart</label><input class="field" name="start" type="date" value="2026-12-07"></div><div class="form-group"><label>Zieltermin</label><input class="field" name="due" type="date" value="2027-01-30"></div></div>`, 'Projekt erstellen',fd=>{const pid=`P-${26040+state.projects.length+1}`;state.projects.unshift({id:pid,requestId:r.id,customerId:r.customerId,customer:r.customer,title:fd.get('title'),address:r.address,status:'Planung',progress:10,start:fd.get('start'),due:fd.get('due'),type:r.type,note:r.note,photos:[],notes:[{text:`Aus Anfrage ${r.id} übernommen. PV-Check: ${pvCount(r.pv)} von 7 Kriterien positiv.`,date:'04.12.2026 · System (Simulation)'}]});r.status='Angebot';r.activities.unshift(['In Projekt umgewandelt',`04.12.2026 · Projekt ${pid} erstellt`]);save();navTo('projectDetail',pid);toast('Projekt erstellt – alle Daten wurden übernommen');}); }
function openConfirmReset(){ modal('Demo zurücksetzen',`<p style="margin:0;line-height:1.6">Alle lokal vorgenommenen Änderungen werden entfernt und die fiktiven Ausgangsdaten wiederhergestellt.</p>`, 'Demo zurücksetzen',()=>{state=clone(seed);save();navTo('dashboard');toast('Demo-Daten zurückgesetzt');}); }
function handlePhoto(e){ const file=e.target.files[0];if(!file)return;if(file.size>2_500_000){toast('Bitte ein Bild unter 2,5 MB wählen');return;}const reader=new FileReader();reader.onload=()=>{const p=state.projects.find(x=>x.id===route.id);p.photos=p.photos||[];p.photos.push({name:file.name,data:reader.result});try{save();render();toast('Foto lokal gespeichert');}catch{p.photos.pop();toast('Lokaler Speicher ist voll');}};reader.readAsDataURL(file); }

render();
