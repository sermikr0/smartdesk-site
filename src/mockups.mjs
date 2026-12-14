// Product interface illustrations, rebuilt in HTML/CSS from the real console:
// same navigation, page names, labels and colours. Data shown is sample data.
import { icon } from './icons.mjs';

const logo = '<img src="/assets/logo.svg" alt="" width="16" height="16">';
const chev = icon('chevron', 'xs');

const winBar = (title) =>
  `<div class="w-bar"><span class="w-title">${logo}${title}</span><span class="w-ctl"><i class="w-min"></i><i class="w-max"></i><i class="w-x"></i></span></div>`;

function shell(active, content, online = 42) {
  const nav = (id, ic, label, badge) =>
    `<div class="m-nav${id === active ? ' on' : ''}">${icon(ic)}<span>${label}</span>${badge ? `<b>${badge}</b>` : ''}</div>`;
  return `<div class="win">${winBar('SmartDesk — Console')}
<div class="m-top"><div class="m-brand">${logo.replace('16" height="16', '22" height="22')}<span>Smart<em>Desk</em></span></div><div class="m-search">${icon('search')}<span>PC name, domain, IP...</span></div><div class="m-chip"><i></i>Server running · ${online} online</div></div>
<div class="m-body"><aside class="m-side"><div class="m-lbl">Main</div>${nav('dashboard', 'dashboard', 'Dashboard')}${nav('agents', 'monitor', 'Agents', online)}${nav('screenshots', 'capture', 'Screenshots')}${nav('recordings', 'record', 'Recordings')}${nav('compress', 'archive', 'Compress')}<div class="m-sep"></div><div class="m-lbl">Management</div>${nav('policy', 'shield', 'Policy')}${nav('logs', 'logs', 'Logs')}</aside><div class="m-page">${content}</div></div></div>`;
}

const LOG = {
  online: ['ok', 'network', 'Agent connected'],
  exec: ['warn', 'block', 'Launch blocked'],
  view: ['info', 'monitor', 'Viewing started'],
  guard: ['warn', 'fileguard', 'Risky file blocked'],
  control: ['warn', 'cursor', 'Control started'],
  dl: ['warn', 'download', 'File downloaded'],
  power: ['crit', 'power', 'Power action'],
  shot: ['info', 'capture', 'Screenshot'],
};
const logRow = ([time, kind, pc, dom, detail]) => {
  const [sev, ic, label] = LOG[kind];
  return `<div class="m-tr"><span class="m-dim mono">${time}</span><span class="m-kind ${sev}">${icon(ic)}${label}</span><span><b>${pc}</b></span><span class="m-dim">${dom}</span><span class="m-dim ell">${detail}</span></div>`;
};
const EVENTS = [
  ['14:31:52', 'exec', 'ACC-PC-014', 'CORP.LOCAL', 'utorrent.exe · blacklist'],
  ['14:30:11', 'view', 'DEV-WS-21', 'CORP.LOCAL', 'Monitor 1 · H.264'],
  ['14:28:40', 'guard', 'HR-PC-03', 'CORP.LOCAL', 'invoice_2291.iso'],
  ['14:25:03', 'control', 'SALES-NB-07', 'BRANCH.LOCAL', 'Approved by the user'],
  ['14:21:47', 'dl', 'ACC-PC-014', 'CORP.LOCAL', 'D:\\Reports\\q3-summary.xlsx'],
  ['14:20:15', 'online', 'RECEPTION-01', '—', 'v1.0.164 · 10.0.12.31'],
  ['14:12:30', 'shot', 'HR-PC-03', 'CORP.LOCAL', 'Interval · every 60 s'],
  ['14:02:09', 'power', 'DEV-WS-09', 'CORP.LOCAL', 'Restart · 15-second countdown'],
];

/* ───────── Dashboard ───────── */
const domRow = (name, on, total) =>
  `<div class="m-dom">${icon('domain')}<b>${name}</b><span class="m-dim">${on} / ${total} online</span><div class="m-bar g"><i style="width:${Math.round((on / total) * 100)}%"></i></div></div>`;

export const dashboard = () =>
  shell(
    'dashboard',
    `<div class="m-head"><h4>Dashboard</h4><span class="m-dim">Updated: 14:32:08</span></div>
<div class="m-stats">
<div class="m-card m-stat"><span class="m-k"><i class="dot g"></i>Online agents</span><strong>42</strong><span class="m-link">Open Agents →</span></div>
<div class="m-card m-stat"><span class="m-k"><i class="dot"></i>Offline agents</span><strong>6</strong><span class="m-link">All →</span></div>
<div class="m-card m-stat"><span class="m-k"><i class="dot a"></i>Errors · 24 h</span><strong>0</strong><span class="m-link">All →</span></div>
<div class="m-card m-stat"><span class="m-k"><i class="dot p"></i>Memory (RAM)</span><strong>38<small>%</small></strong><div class="m-bar p"><i style="width:38%"></i></div><span class="m-dim">Free · 62%</span></div>
</div>
<div class="m-cols">
<div class="m-card"><div class="m-card-h"><b>Active Directory · 39 computers</b><span class="m-mini">${icon('search')}Search domain...</span></div>
${domRow('CORP.LOCAL', 27, 31)}${domRow('BRANCH.LOCAL', 8, 8)}
<div class="m-sub">Not joined to Active Directory · 9 devices</div>
${domRow('Non-domain devices', 7, 9)}</div>
<div class="m-card"><div class="m-card-h"><b>Storage</b><span class="m-dim">Server disk · D:\\</span></div>
<div class="m-disk"><i style="width:29%" class="s1"></i><i style="width:8%" class="s2"></i><i style="width:4%" class="s3"></i></div>
<div class="m-disk-l"><span>Used · 41%</span><span>Free · 59%</span></div>
<div class="m-sub">SmartDesk data by type</div>
<div class="m-leg"><i class="s1"></i>Videos (zip)<b>212 GB</b></div>
<div class="m-leg"><i class="s2"></i>Screenshots (zip)<b>18.4 GB</b></div>
<div class="m-leg"><i class="s3"></i>Raw, not archived yet<b>9.7 GB</b></div></div>
</div>
<div class="m-card m-table logs">${EVENTS.slice(0, 4).map(logRow).join('')}</div>`
  );

/* ───────── Remote view ───────── */
const sheet = () => {
  const cols = ['Region', 'Jul', 'Aug', 'Sep', 'Total'];
  const rows = [
    ['North', '128 400', '131 250', '140 900', '400 550'],
    ['South', '96 120', '101 480', '99 300', '296 900'],
    ['East', '74 800', '79 150', '88 640', '242 590'],
    ['West', '110 300', '108 900', '121 700', '340 900'],
    ['Online', '59 700', '66 200', '73 450', '199 350'],
  ];
  return `<div class="r-sheet"><div class="r-row h"><i></i>${cols.map((c) => `<span>${c}</span>`).join('')}</div>${rows
    .map((r, i) => `<div class="r-row"><i>${i + 2}</i>${r.map((c) => `<span>${c}</span>`).join('')}</div>`)
    .join('')}<div class="r-row t"><i>7</i><span>Total</span><span>469 320</span><span>486 980</span><span>523 990</span><span>1 480 290</span></div></div>`;
};

export const viewer = () => `<div class="win">${winBar('Remote View — d.karimov (ACC-PC-014)')}
<div class="v-tools"><span class="v-btn on">Monitor 1</span><span class="v-btn">Monitor 2</span><span class="v-sep"></span><span class="v-chip">H.264</span><span class="v-live"><i></i>LIVE</span><span class="v-grow"></span><span class="v-btn red">${icon('cursor')}Control</span><span class="v-btn">${icon('clipboard')}Clipboard</span><span class="v-btn">${icon('upload')}Send file</span><span class="v-btn">${icon('capture')}Screenshot</span><span class="v-btn">${icon('cpu')}Tools</span></div>
<div class="v-screen"><div class="r-desk">
<div class="r-win"><div class="r-win-h"><i class="xl"></i>Q3 Sales Report.xlsx<span></span></div><div class="r-win-b">${sheet()}<div class="r-chart"><b>Revenue by month</b><div class="r-bars"><i style="height:62%"></i><i style="height:71%"></i><i style="height:88%"></i></div><div class="r-x"><span>Jul</span><span>Aug</span><span>Sep</span></div></div></div></div>
<div class="r-consent"><div class="r-consent-i">${icon('cursor')}</div><div><b>Remote control request</b><span>Your administrator is asking to control this computer.</span><div class="r-consent-b"><em class="yes">Allow</em><em>Deny</em></div></div></div>
<div class="r-task"><span class="r-start">${icon('panes')}</span><i></i><i class="on"></i><i></i><i></i><span class="r-clock">14:32</span></div>
<span class="r-cursor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 7-6 2-2.500 6z" fill="#fff" stroke="#1d1719" stroke-width="1.400" stroke-linejoin="round"/></svg></span>
</div></div>
<div class="v-status"><span class="v-wait"><i></i>Waiting for the user's permission…</span><span>No answer — denied</span></div></div>`;

/* ───────── Recordings ───────── */
const recRow = ([user, pc, mon, at, len, size], i) =>
  `<div class="m-tr${i === 1 ? ' sel' : ''}"><span class="m-play">${icon('play')}</span><span><b>${user}</b></span><span class="m-dim">${pc}</span><span class="m-dim">Monitor ${mon}</span><span class="m-dim mono">${at}</span><span class="mono">${len}</span><span class="m-dim mono">${size}</span></div>`;

export const recordings = () =>
  shell(
    'recordings',
    `<div class="m-head"><h4>Recordings</h4><div class="m-actions"><span class="m-dd">All users${chev}</span><span class="m-seg">Segment min:<b>10</b></span><span class="m-btn">Apply</span><span class="m-rec"><i></i>Recording</span></div></div>
<div class="m-cols rec">
<div class="m-card m-table recs"><div class="m-tr th"><span></span><span>User</span><span>Computer</span><span>Screen</span><span>Started</span><span>Length</span><span>Size</span></div>${[
      ['d.karimov', 'ACC-PC-014', 1, '14:20:00', '10:00', '38.2 MB'],
      ['a.petrova', 'HR-PC-03', 1, '14:20:00', '10:00', '24.7 MB'],
      ['m.chen', 'DEV-WS-21', 1, '14:20:00', '10:00', '51.9 MB'],
      ['m.chen', 'DEV-WS-21', 2, '14:20:00', '10:00', '44.3 MB'],
      ['s.ali', 'SALES-NB-07', 1, '14:10:00', '10:00', '19.6 MB'],
      ['j.miller', 'RECEPTION-01', 1, '14:10:00', '10:00', '12.1 MB'],
      ['d.karimov', 'ACC-PC-014', 1, '14:10:00', '10:00', '36.8 MB'],
    ]
      .map(recRow)
      .join('')}</div>
<div class="m-card m-player"><div class="m-card-h"><b>a.petrova · HR-PC-03</b><span class="m-dim">Monitor 1</span></div>
<div class="p-screen"><div class="p-doc"><i></i><i></i><i class="s"></i><i></i><i class="s"></i><i></i></div><span class="p-play">${icon('play')}</span></div>
<div class="p-line"><i></i></div><div class="p-time"><span class="mono">04:12</span><span class="mono m-dim">10:00</span></div>
<div class="p-btns"><span class="m-btn pri">${icon('play')}Play</span><span class="m-btn">${icon('download')}Download</span><span class="m-btn ico">${icon('trash')}</span></div></div>
</div>`
  );

/* ───────── Policy ───────── */
const cat = (ic, title, desc, on, off = []) =>
  `<div class="m-card m-cat"><div class="m-cat-h"><span class="m-cat-i">${icon(ic)}</span><div><b>${title}</b><span>${desc}</span></div><em>${on.length}/${on.length + off.length}</em></div><div class="m-chips">${on
    .map((e) => `<i class="on">.${e}</i>`)
    .join('')}${off.map((e) => `<i>.${e}</i>`).join('')}</div></div>`;

export const policy = () =>
  shell(
    'policy',
    `<div class="m-head"><div><h4>Policy Control</h4><span class="m-dim">Per-device control by file types, domains and apps</span></div><div class="m-actions"><span class="m-dd">${icon('domain')}CORP.LOCAL${chev}</span><span class="m-dd">All users${chev}</span></div></div>
<div class="m-tabs"><span>Blacklist &amp; Whitelist</span><span class="on">File Format Block</span><span>Domain Block</span></div>
<div class="m-cats">
${cat('cpu', 'Executables &amp; libraries', 'Programs and libraries that run code directly', ['exe', 'scr', 'com', 'pif', 'dll', 'ocx', 'cpl', 'sys'])}
${cat('app', 'Scripts', 'Windows Script Host, PowerShell, Python, registry and HTML apps', ['bat', 'cmd', 'vbs', 'js', 'wsf', 'ps1', 'reg', 'hta'], ['py'])}
${cat('archive', 'Installers &amp; packages', 'Installer and app-package formats, ClickOnce, Java', ['msi', 'msp', 'appx', 'msix', 'jar', 'jnlp'])}
${cat('storage', 'Disk images', 'Mountable images that bypass download protection', ['iso', 'img', 'vhd', 'vhdx'])}
${cat('clipboard', 'Office macros &amp; add-ins', 'Macro-enabled Office documents, add-ins and web queries', ['docm', 'xlsm', 'pptm', 'xlam', 'xll'], ['chm'])}
${cat('folder', 'Archives', 'Archive formats often used to deliver malware', ['rar', '7z', 'cab'], ['zip'])}
</div>`
  );

/* ───────── Tools ───────── */
const proc = ([name, cpu, mem, th], i) =>
  `<div class="m-tr${i === 4 ? ' sel' : ''}"><span><b>${name}</b></span><span class="mono">${cpu}</span><span class="mono m-dim">${mem}</span><span class="mono m-dim">${th}</span></div>`;
const pw = (ic, label, hint, cls = '') =>
  `<div class="t-pw ${cls}">${icon(ic)}<div><b>${label}</b><span>${hint}</span></div></div>`;

export const tools = () => `<div class="win">${winBar('Tools — d.karimov (ACC-PC-014)')}
<div class="t-body"><div class="t-main">
<div class="m-tabs"><span class="on">${icon('cpu')}Processes</span><span>${icon('folder')}Files</span><span>${icon('power')}Power</span></div>
<div class="m-card m-table procs"><div class="m-tr th"><span>Name</span><span>CPU %</span><span>Memory</span><span>Threads</span></div>${[
  ['chrome.exe', '12.4', '1 284 MB', 48],
  ['Teams.exe', '2.6', '688 MB', 54],
  ['EXCEL.EXE', '3.1', '412 MB', 31],
  ['OUTLOOK.EXE', '0.8', '301 MB', 27],
  ['utorrent.exe', '7.9', '96 MB', 19],
  ['explorer.exe', '0.3', '142 MB', 62],
  ['SearchHost.exe', '0.0', '88 MB', 23],
]
  .map(proc)
  .join('')}</div>
<div class="t-foot"><span class="m-dim">utorrent.exe selected</span><span class="m-btn">${icon('refresh')}Refresh</span><span class="m-btn danger">${icon('block')}End process</span></div>
</div>
<aside class="t-side"><div class="m-lbl">Power action</div>
${pw('lock', 'Lock', "Locks the user's screen (Win+L).")}
${pw('user', 'Sign out', 'Signs the user out. Unsaved work will be lost.')}
${pw('refresh', 'Restart', 'With a 15-second countdown. The user sees a warning on screen.', 'warn')}
${pw('power', 'Shut down', 'With a 15-second countdown. The user sees a warning on screen.', 'crit')}
${pw('keyboard', 'Ctrl+Alt+Del', 'Opens the secure screen.')}
</aside></div></div>`;

/* ───────── Logs ───────── */
export const logs = () =>
  shell(
    'logs',
    `<div class="m-head"><h4>Logs</h4><div class="m-actions"><span class="m-dd">All events${chev}</span><span class="m-dd">All computers${chev}</span><span class="m-dd">Today${chev}</span></div></div>
<div class="m-card m-table logs full"><div class="m-tr th"><span>Time</span><span>Event</span><span>Computer</span><span>Domain</span><span>Detail</span></div>${EVENTS.map(logRow).join('')}</div>`
  );
