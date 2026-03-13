/* ════════════════════════════════════════
   SOCAR QX App — Logic
   ════════════════════════════════════════ */

'use strict';

/* ── Real SOCAR station data for Tbilisi ── */
const STATIONS = [
    { id: '012', name: 'SOCAR #012 — გლდანი', addr: 'გლდანი–ნაძალადევის გზ., 1', lat: 41.7880, lng: 44.7790, score: 4.8, dist: '3.4 კმ', open24: true },
    { id: '031', name: 'SOCAR #031 — საბურთალო', addr: 'ი. ჭავჭავაძის გამზ. 78', lat: 41.7190, lng: 44.7680, score: 4.7, dist: '1.1 კმ', open24: true },
    { id: '047', name: 'SOCAR #047 — ვაკე', addr: 'ი. ჭავჭავაძის გამზ. 45', lat: 41.7120, lng: 44.7640, score: 4.9, dist: '0.3 კმ', open24: true },
    { id: '058', name: 'SOCAR #058 — ვარკეთილი', addr: 'ვარკეთილის გამზ. 22', lat: 41.7390, lng: 44.8240, score: 4.6, dist: '4.1 კმ', open24: false },
    { id: '064', name: 'SOCAR #064 — ისანი', addr: 'კახეთის გ/მ. 8', lat: 41.6940, lng: 44.8280, score: 4.7, dist: '5.2 კმ', open24: true },
    { id: '079', name: 'SOCAR #079 — სამგორი', addr: 'სამგორის ქ. 3', lat: 41.7070, lng: 44.8640, score: 4.5, dist: '6.8 კმ', open24: false },
    { id: '083', name: 'SOCAR #083 — ნაძალადევი', addr: 'ი. გოგებაშვილის ქ. 4', lat: 41.7650, lng: 44.7960, score: 4.8, dist: '3.9 კმ', open24: true },
    { id: '091', name: 'SOCAR #091 — დიდუბე', addr: 'მ. კოსტავას ქ. 60', lat: 41.7510, lng: 44.7870, score: 4.9, dist: '2.8 კმ', open24: true },
];

let prevView = 'home';
let currentView = 'splash';
let leafletMap = null;

/* ── View navigation ── */
function showView(id) {
    document.querySelectorAll('.view').forEach(v => {
        v.classList.remove('active');
        v.style.transform = 'translateX(-20px)';
    });

    const target = document.getElementById(id);
    if (target) {
        target.classList.add('active');
        target.style.transform = 'translateX(0)';
        target.scrollTop = 0;
    }

    const navMap = { home: 'home', 'map-view': 'map', station: 'map', champion: 'champion', social: 'social' };
    const globalNav = document.getElementById('global-nav');
    globalNav.style.display = id === 'splash' ? 'none' : 'flex';

    const navKey = navMap[id];
    globalNav.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === navKey);
    });

    prevView = currentView;
    currentView = id;

    if (id === 'map-view') {
        initMap();
    }
}

function goBack() {
    showView(prevView === currentView ? 'home' : prevView);
}

/* ── Leaflet map ── */
function initMap() {
    if (leafletMap) {
        setTimeout(() => leafletMap.invalidateSize(), 100);
        return;
    }

    leafletMap = L.map('leaflet-map', {
        center: [41.7300, 44.7900],
        zoom: 12,
        zoomControl: false,
        attributionControl: false,
    });

    // Dark tile layer (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd',
    }).addTo(leafletMap);

    // Attribution in a non-obtrusive place
    L.control.attribution({ position: 'bottomright', prefix: false })
        .addAttribution('&copy; <a href="https://carto.com/">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>')
        .addTo(leafletMap);

    // Custom SOCAR pin icon
    function makePinIcon(score) {
        const color = score >= 4.8 ? '#C8F135' : score >= 4.6 ? '#ffd700' : '#FF9F45';
        return L.divIcon({
            className: '',
            html: `
        <div style="
          width:36px;height:36px;
          background:${color};
          border-radius:50% 50% 50% 0;
          transform:rotate(-45deg);
          box-shadow:0 4px 14px rgba(0,0,0,0.5);
          display:flex;align-items:center;justify-content:center;
        ">
          <svg style="transform:rotate(45deg)" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 22V9l9-7 9 7v13"/><path d="M9 22V13h6v9"/>
          </svg>
        </div>`,
            iconSize: [36, 36],
            iconAnchor: [18, 36],
            popupAnchor: [0, -38],
        });
    }

    STATIONS.forEach(s => {
        L.marker([s.lat, s.lng], { icon: makePinIcon(s.score) })
            .addTo(leafletMap)
            .bindPopup(`
        <div class="map-popup-name">${s.name}</div>
        <div class="map-popup-addr">${s.addr}</div>
        <div class="map-popup-score">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="#C8F135" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${s.score} QX Score
        </div>`,
                { className: 'socar-popup' });
    });

    // User location dot
    L.circleMarker([41.7150, 44.7670], {
        radius: 7,
        fillColor: '#4A9EFF',
        color: '#fff',
        weight: 3,
        fillOpacity: 1,
    }).addTo(leafletMap).bindPopup('<div style="color:white;font-size:12px;font-weight:700">შენი მდებარეობა</div>');

    setTimeout(() => leafletMap.invalidateSize(), 150);
}

/* ── QR scan overlay ── */
function showQR() {
    document.getElementById('qr-overlay').classList.add('show');
}

function closeQR() {
    document.getElementById('qr-overlay').classList.remove('show');
    showToast('check', '+5 QX ქულა დაგეთვალა!');
}

/* ── Star rating ── */
function rateStar(n) {
    document.querySelectorAll('#stars .star-btn').forEach((b, i) => {
        b.classList.toggle('active', i < n);
    });
    showToast('check', '+10 QX ქულა შეფასებისთვის!');
}

/* ── Filter chips ── */
function filterChip(el) {
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');

    const filter = el.textContent.trim();
    const cards = document.querySelectorAll('#map-view .map-list .station-card');
    cards.forEach(card => {
        const score = parseFloat(card.dataset.score);
        const dist  = parseFloat(card.dataset.dist);
        const open24 = card.dataset.open24 === 'true';

        let visible = true;
        if (filter === 'ახლოს')  visible = dist <= 2;
        else if (filter === 'QX 4.8+') visible = score >= 4.8;
        else if (filter === '24/7')    visible = open24;
        // 'ყველა' — show all

        card.style.display = visible ? '' : 'none';
    });
}

/* ── Notifications ── */
function showNotifs() {
    document.getElementById('notif-overlay').classList.add('show');
}

function closeNotifs() {
    document.getElementById('notif-overlay').classList.remove('show');
}

/* ── Toast ── */
let toastTimer;
function showToast(icon, msg) {
    const t = document.getElementById('toast');
    const icons = {
        check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8F135" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
        info: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4A9EFF" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        share: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8F135" stroke-width="2.5" stroke-linecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    };
    t.innerHTML = (icons[icon] || icons.info) + `<span>${msg}</span>`;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

/* ── Station detail navigation ── */
function openStation(idx) {
    const s = STATIONS[idx];
    document.querySelector('.station-hdr-title').textContent = `SOCAR #${s.id}`;
    document.querySelector('.station-hdr-sub').textContent = s.addr;
    showView('station');
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.view:not(.active)').forEach(v => {
        v.style.transform = 'translateX(20px)';
    });
});
