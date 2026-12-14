// SmartDesk icon set — hand-drawn for this site.
// 24×24 grid, 1.7 stroke, round caps and joins, no third-party icons.

const P = {
  dashboard:
    '<rect x="3" y="3" width="8" height="10" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="15" width="8" height="6" rx="2"/>',
  monitor:
    '<rect x="2.5" y="3.5" width="19" height="13" rx="2.5"/><path d="M8.5 20.5h7M12 16.5v4"/><path d="M6.8 10c1.3-2.3 3.1-3.4 5.2-3.4s3.9 1.1 5.2 3.4c-1.3 2.3-3.1 3.4-5.2 3.4S8.1 12.300 6.8 10z"/><circle cx="12" cy="10" r="1.5"/>',
  cursor:
    '<path d="M5 4l13 5.300-5.400 2.100L10.500 17z"/><path d="M14 14.500l5 5"/>',
  record:
    '<rect x="2.500" y="5.500" width="13.500" height="13" rx="3"/><path d="M16 10.500l5.500-3v9l-5.500-3"/><circle cx="9.250" cy="12" r="2.300" fill="currentColor" stroke="none"/>',
  capture:
    '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3.250"/>',
  shield:
    '<path d="M12 3l7.500 2.800v5.400c0 4.600-3 8.300-7.500 9.800-4.500-1.500-7.500-5.200-7.500-9.800V5.800z"/><path d="M8.700 12.200l2.300 2.300 4.300-4.700"/>',
  fileguard:
    '<path d="M11 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6.500L19 8.500V11"/><path d="M13.500 3v5.500H19"/><rect x="13.500" y="15.500" width="7" height="5.500" rx="1.400"/><path d="M15.250 15.500v-1.200a1.750 1.750 0 0 1 3.500 0v1.200"/>',
  logs:
    '<circle cx="4.500" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4.500" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.500" cy="18" r="1" fill="currentColor" stroke="none"/><path d="M8.500 6h12M8.500 12h12M8.500 18h8"/>',
  archive:
    '<rect x="2.500" y="3.500" width="19" height="4.500" rx="1.300"/><path d="M4 8v10.500a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M12 10.500v1.300M12 13.600v1.300"/><rect x="10.700" y="16" width="2.600" height="2.400" rx=".7"/>',
  domain:
    '<rect x="9" y="2.500" width="6" height="5" rx="1.300"/><rect x="2.500" y="16.500" width="6" height="5" rx="1.300"/><rect x="15.500" y="16.500" width="6" height="5" rx="1.300"/><path d="M12 7.500V12M5.500 16.500V14a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v2.500"/>',
  cpu:
    '<rect x="6" y="6" width="12" height="12" rx="2.200"/><rect x="9.500" y="9.500" width="5" height="5" rx=".9"/><path d="M9.500 3v3M14.500 3v3M9.500 18v3M14.500 18v3M3 9.500h3M3 14.500h3M18 9.500h3M18 14.500h3"/>',
  folder:
    '<path d="M3 7a2 2 0 0 1 2-2h4.300l2 2.500H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  power: '<path d="M12 3.500v8"/><path d="M7.200 6.600a7.500 7.500 0 1 0 9.600 0"/>',
  clipboard:
    '<rect x="5" y="4.500" width="14" height="16.500" rx="2.200"/><rect x="9" y="2.500" width="6" height="4" rx="1.300"/><path d="M9 11.500h6M9 15.500h4"/>',
  server:
    '<rect x="3" y="3.500" width="18" height="7" rx="2"/><rect x="3" y="13.500" width="18" height="7" rx="2"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/><circle cx="7" cy="17" r="1" fill="currentColor" stroke="none"/><path d="M11 7h6M11 17h6"/>',
  lock:
    '<rect x="4.500" y="10.500" width="15" height="10.500" rx="2.300"/><path d="M8 10.500v-3a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.200" r="1.300"/><path d="M12 16.500v1.700"/>',
  nocloud:
    '<path d="M9.200 6.300A6 6 0 0 1 17.900 10.600a4 4 0 0 1 2.300 6.700M17 18.500H7a4.600 4.600 0 0 1-1.400-9"/><path d="M4 4l16 16"/>',
  user:
    '<circle cx="12" cy="8" r="3.700"/><path d="M4.500 20.500c.8-3.800 3.700-5.800 7.500-5.800s6.700 2 7.500 5.800"/>',
  consent:
    '<circle cx="12" cy="12" r="9"/><path d="M8 12.300l2.700 2.700L16 9.400"/>',
  bell:
    '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 2h-15z"/><path d="M10 20.500a2.200 2.200 0 0 0 4 0"/>',
  download: '<path d="M12 3.500v11M7.500 10.500L12 15l4.500-4.500M4 19.500h16"/>',
  upload: '<path d="M12 15V4M7.500 8.500L12 4l4.500 4.500M4 19.500h16"/>',
  arrow: '<path d="M4.500 12h15M13.500 6l6 6-6 6"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.600 2.500 3.900 5.500 3.900 9s-1.300 6.500-3.900 9c-2.600-2.500-3.900-5.500-3.900-9S9.400 5.500 12 3z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  block: '<circle cx="12" cy="12" r="9"/><path d="M5.700 5.700l12.600 12.600"/>',
  app:
    '<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M3 8.500h18"/><circle cx="6.200" cy="6.250" r=".7" fill="currentColor" stroke="none"/><circle cx="8.700" cy="6.250" r=".7" fill="currentColor" stroke="none"/><path d="M9.500 12.300l-2 2 2 2M14.500 12.300l2 2-2 2"/>',
  play: '<path d="M7.500 4.800v14.400L19.500 12z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.200l3.400 2"/>',
  screens:
    '<rect x="2.500" y="4" width="12.500" height="9" rx="1.800"/><path d="M11 13v2.500a2 2 0 0 0 2 2h6.500a2 2 0 0 0 2-2V11a2 2 0 0 0-2-2H15"/><path d="M6.500 16.500h4M14.500 20.500h4"/>',
  key:
    '<circle cx="8" cy="15.500" r="4.500"/><path d="M11.300 12.200L20 3.500M16.500 7l3 3M14 9.500l2 2"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M3.500 7.200l8.500 6.300 8.500-6.300"/>',
  refresh:
    '<path d="M20 11a8 8 0 0 0-14.300-4.400L4 8.500M4 4.500v4h4M4 13a8 8 0 0 0 14.300 4.400L20 15.500M20 19.500v-4h-4"/>',
  panes: '<rect x="3.500" y="3.500" width="17" height="17" rx="2.200"/><path d="M12 3.500v17M3.500 12h17"/>',
  keyboard:
    '<rect x="2.500" y="6" width="19" height="12" rx="2.300"/><path d="M6.500 10h.010M10 10h.010M13.500 10h.010M17.500 10h.010M7.500 14h9"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
  network:
    '<circle cx="12" cy="5" r="2.500"/><circle cx="5" cy="18.500" r="2.500"/><circle cx="19" cy="18.500" r="2.500"/><path d="M10.800 7.200L6.200 16.300M13.200 7.200l4.600 9.100M7.500 18.500h9"/>',
  storage:
    '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.700 3.600 3 8 3s8-1.300 8-3V6M4 12v6c0 1.700 3.600 3 8 3s8-1.300 8-3v-6"/>',
  timer:
    '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 3h5M12 3v3"/>',
  tray:
    '<rect x="2.500" y="4" width="19" height="13" rx="2.300"/><path d="M2.500 13.500h19M7 20.500h10M12 17v3.500"/><circle cx="17.500" cy="15.250" r=".8" fill="currentColor" stroke="none"/>',
  trash:
    '<path d="M4.500 6.500h15M9.500 6.500V4.500h5v2M6.500 6.500l.8 12.200a2 2 0 0 0 2 1.800h5.400a2 2 0 0 0 2-1.800l.8-12.200M10 10.500v6M14 10.500v6"/>',
  send: '<path d="M20.500 3.500L3.500 10l6.500 3 3 6.500z"/><path d="M10 13l4.500-4.500"/>',
};

export function icon(name, cls = '') {
  const body = P[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

// Brand mark, redrawn as vector from the application icon.
export const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="SmartDesk"><defs><linearGradient id="sdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0354A"/><stop offset="1" stop-color="#C40E24"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#sdg)"/><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="3.6" d="M14 24v-5a5 5 0 0 1 5-5h5M40 14h5a5 5 0 0 1 5 5v5M50 40v5a5 5 0 0 1-5 5h-5M24 50h-5a5 5 0 0 1-5-5v-5"/><path stroke-width="5.4" d="M39.600 25.600c-1.600-2.600-4.300-4-7.700-4-4.400 0-7.300 2.300-7.300 5.600 0 7.600 15.600 3.600 15.600 11.400 0 3.600-3.200 6-8 6-3.700 0-6.600-1.500-8.300-4.200"/></g></svg>`;
