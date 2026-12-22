const STORAGE_KEY = 'jogja_trip_planner_v1';
const SYNC_CFG_KEY = 'jogja_trip_sync_cfg_v1';
const THEME_KEY = 'jogja_trip_theme_v1';
const CLIENT_ID = `c_${Math.random().toString(36).slice(2, 10)}`;

const DAYS = [
  { id: '2026-12-30', label: 'Day 1 • 30 Des', fullLabel: 'Rabu, 30 Desember 2026', tag: 'Arrival' },
  { id: '2026-12-31', label: 'Day 2 • 31 Des', fullLabel: 'Kamis, 31 Desember 2026', tag: 'New Year Eve 🎉', isNye: true },
  { id: '2027-01-01', label: 'Day 3 • 1 Jan', fullLabel: 'Jumat, 1 Januari 2027', tag: 'Day 3' },
  { id: '2027-01-02', label: 'Day 4 • 2 Jan', fullLabel: 'Sabtu, 2 Januari 2027', tag: 'Day 4' },
  { id: '2027-01-03', label: 'Day 5 • 3 Jan', fullLabel: 'Minggu, 3 Januari 2027', tag: 'Pulang' }
];

const CATEGORIES = ['Transport', 'Penginapan', 'Kuliner', 'Wisata', 'Belanja', 'Lainnya'];

const createSampleState = () => ({
  schemaVersion: 1,
  updatedAt: 0,
  updatedBy: CLIENT_ID,
  meta: {
    emoji: '🌋',
    title: 'Kita ke Jogja ✨',
    startDate: '2026-12-30',
    endDate: '2027-01-03',
    person1: 'Eri',
    person2: 'Teman',
    targetBudget: 5000000
  },
  categoryBudgets: {},
  activities: [
    {
      id: 'act_1',
      dayId: '2026-12-30',
      time: '07:00',
      title: 'Berangkat ke Yogyakarta (Kereta / Travel)',
      category: 'Transport',
      cost: 900000,
      location: 'Stasiun Tugu Yogyakarta',
      status: 'planned',
      notes: 'Contoh item — ganti sesuai jadwal tiket PP kamu'
    },
    {
      id: 'act_2',
      dayId: '2026-12-30',
      time: '14:00',
      title: 'Check-in Penginapan & Titip Barang',
      category: 'Penginapan',
      cost: 1600000,
      location: 'Prawirotaman Yogyakarta',
      status: 'planned',
      notes: 'Total 4 malam (30 Des - 3 Jan)'
    },
    {
      id: 'act_3',
      dayId: '2026-12-30',
      time: '17:30',
      title: 'Sore Santai & Makan Malam Area Kota',
      category: 'Kuliner',
      cost: 150000,
      location: 'Kawasan Malioboro Yogyakarta',
      status: 'planned',
      notes: 'Bisa diganti tempat makan favoritmu'
    },
    {
      id: 'act_4',
      dayId: '2026-12-31',
      time: '08:30',
      title: 'Explore Wisata / Kopi Pagi',
      category: 'Wisata',
      cost: 200000,
      location: 'Kaliurang Yogyakarta',
      status: 'planned',
      notes: 'Berangkat pagi biar tidak macet libur tahun baru'
    },
    {
      id: 'act_5',
      dayId: '2026-12-31',
      time: '20:00',
      title: 'Makan Malam & Malam Tahun Baru',
      category: 'Kuliner',
      cost: 250000,
      location: 'Tugu Yogyakarta',
      status: 'planned',
      notes: 'Waspada rekayasa lalu lintas malam 31 Des'
    },
    {
      id: 'act_6',
      dayId: '2027-01-01',
      time: '10:00',
      title: 'Santai Tahun Baru & Cafe Hopping',
      category: 'Kuliner',
      cost: 180000,
      location: 'Kotabaru Yogyakarta',
      status: 'planned',
      notes: ''
    },
    {
      id: 'act_7',
      dayId: '2027-01-03',
      time: '14:00',
      title: 'Beli Oleh-oleh & Persiapan Pulang',
      category: 'Belanja',
      cost: 300000,
      location: 'Bakpia Pathok Yogyakarta',
      status: 'planned',
      notes: ''
    }
  ],
  expenses: [
    {
      id: 'exp_1',
      date: '2026-12-30',
      title: 'DP Penginapan (Contoh)',
      category: 'Penginapan',
      amount: 500000,
      paidBy: 'person1',
      split: 'equal',
      notes: 'Hapus atau edit sesuai pengeluaran asli'
    }
  ],
  bookings: [
    {
      id: 'book_1',
      type: 'Hotel / Homestay',
      code: 'CONTOH-123',
      name: 'Penginapan Jogja (30 Des – 3 Jan)',
      detail: 'Check-in 14:00 • Check-out 12:00'
    }
  ],
  packing: [
    { id: 'pack_1', text: 'KTP & Kartu ATM / E-Money', checked: false },
    { id: 'pack_2', text: 'Powerbank & Kabel Charger', checked: false },
    { id: 'pack_3', text: 'Jas Hujan / Payung Lipat (musim hujan Desember!)', checked: false },
    { id: 'pack_4', text: 'Obat pribadi & Sunblock', checked: false }
  ],
  wishlist: [
    {
      id: 'wish_1',
      title: 'Kopi Klotok Kaliurang',
      category: 'Kuliner',
      estCost: 80000,
      notes: 'Datang pagi sebelum jam 9 biar tidak antre panjang'
    },
    {
      id: 'wish_2',
      title: 'Taman Sari & Sekitarnya',
      category: 'Wisata',
      estCost: 50000,
      notes: 'Spot foto klasik area Keraton'
    }
  ]
});

const createBlankState = () => ({
  schemaVersion: 1,
  updatedAt: Date.now(),
  updatedBy: CLIENT_ID,
  meta: {
    emoji: '🌋',
    title: 'Kita ke Jogja ✨',
    startDate: '2026-12-30',
    endDate: '2027-01-03',
    person1: 'Eri',
    person2: 'Teman',
    targetBudget: 5000000
  },
  categoryBudgets: {},
  activities: [],
  expenses: [],
  bookings: [],
  packing: [],
  wishlist: []
});

// Application State
let state = loadLocalState();
let selectedDayFilter = 'all';
let selectedExpenseFilter = 'all';
let cloudCtx = {
  connected: false,
  roomId: '',
  unsubscribe: null,
  saveTimer: null,
  dbMod: null,
  docRef: null
};

// DOM Utilities
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatRp(num) {
  const n = Number(num) || 0;
  return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

function uid(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function showToast(message) {
  const box = $('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function buildMapsUrl(location) {
  const val = (location || '').trim();
  if (!val) return '';
  if (/^https?:\/\//i.test(val)) return val;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(val)}`;
}

// Persistence
function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSampleState();
    const parsed = JSON.parse(raw);
    return normalizeState(parsed);
  } catch {
    return createSampleState();
  }
}

function normalizeState(raw) {
  const base = createBlankState();
  const rawCatBudgets = raw.categoryBudgets && typeof raw.categoryBudgets === 'object' ? raw.categoryBudgets : {};
  const cleanCatBudgets = {};
  CATEGORIES.forEach((cat) => {
    if (typeof rawCatBudgets[cat] === 'number' && !Number.isNaN(rawCatBudgets[cat])) {
      cleanCatBudgets[cat] = Math.max(0, rawCatBudgets[cat]);
    }
  });
  return {
    ...base,
    ...raw,
    meta: { ...base.meta, ...(raw.meta || {}) },
    categoryBudgets: cleanCatBudgets,
    activities: Array.isArray(raw.activities) ? raw.activities : [],
    expenses: Array.isArray(raw.expenses) ? raw.expenses : [],
    bookings: Array.isArray(raw.bookings) ? raw.bookings : [],
    packing: Array.isArray(raw.packing) ? raw.packing : [],
    wishlist: Array.isArray(raw.wishlist) ? raw.wishlist : []
  };
}

function commitState(syncToCloud = true) {
  state.updatedAt = Date.now();
  state.updatedBy = CLIENT_ID;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderAll();
  if (syncToCloud && cloudCtx.connected) {
    scheduleCloudSave();
  }
}

// Theme
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  $('btnThemeToggle').addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });
}

// Modals
function openModal(id) {
  $(id).hidden = false;
}

function closeModal(id) {
  $(id).hidden = true;
}

function wireModalClosers() {
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });
}

// Tabs
function wireTabs() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('active', p.id === `panel-${target}`);
      });
    });
  });
}

// Rendering
function renderAll() {
  renderHeaderAndKpis();
  renderDayPills();
  renderItinerary();
  renderBudgetTab();
  renderChecklistTab();
  populateDynamicSelects();
}

function renderHeaderAndKpis() {
  const { meta, activities, expenses } = state;
  $('tripEmoji').textContent = meta.emoji || '🌋';
  $('tripTitle').textContent = meta.title || 'Kita ke Jogja ✨';
  $('topbarTitle').textContent = meta.title || 'Kita ke Jogja';
  $('metaTravelers').textContent = `${meta.person1} & ${meta.person2} (2 Orang)`;
  $('metaTargetBudget').textContent = formatRp(meta.targetBudget);

  // Countdown relative to trip start 2026-12-30
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(`${meta.startDate}T00:00:00`);
  const end = new Date(`${meta.endDate}T00:00:00`);
  const diffDays = Math.ceil((start - today) / 86400000);
  let cdText = 'Sedang berlangsung!';
  if (diffDays > 0) cdText = `${diffDays} hari lagi`;
  else if (today > end) cdText = 'Trip selesai ✨';
  $('metaCountdownText').textContent = cdText;

  const estTotal = activities.reduce((sum, a) => sum + (Number(a.cost) || 0), 0);
  const actualTotal = expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const target = Number(meta.targetBudget) || 0;
  const remaining = target - actualTotal;
  const pct = target > 0 ? Math.min(100, Math.round((actualTotal / target) * 100)) : 0;

  $('kpiEstimated').textContent = formatRp(estTotal);
  $('kpiEstimatedPerPerson').textContent = `${formatRp(estTotal / 2)} / orang`;
  $('kpiActual').textContent = formatRp(actualTotal);
  $('kpiActualPerPerson').textContent = `${formatRp(actualTotal / 2)} / orang`;
  $('kpiRemaining').textContent = formatRp(remaining);

  const fill = $('kpiProgressFill');
  fill.style.width = `${pct}%`;
  fill.classList.remove('warn', 'danger');
  const tag = $('kpiStatusTag');
  tag.classList.remove('kpi-tag-warn', 'kpi-tag-danger');

  if (remaining < 0) {
    fill.classList.add('danger');
    tag.classList.add('kpi-tag-danger');
    tag.textContent = 'Over Budget';
  } else if (pct >= 80) {
    fill.classList.add('warn');
    tag.classList.add('kpi-tag-warn');
    tag.textContent = `${pct}% terpakai`;
  } else {
    tag.textContent = `${pct}% terpakai`;
  }

  const doneCount = activities.filter((a) => a.status === 'done').length;
  const totalAct = activities.length;
  const actPct = totalAct > 0 ? Math.round((doneCount / totalAct) * 100) : 0;
  $('kpiActivityDone').textContent = `${doneCount} / ${totalAct}`;
  $('kpiActivityPct').textContent = `${actPct}% aktivitas selesai`;
}

function renderDayPills() {
  const wrap = $('dayPills');
  const pills = [
    `<button class="day-pill ${selectedDayFilter === 'all' ? 'active' : ''}" data-day="all">Semua Hari</button>`,
    ...DAYS.map(
      (d) =>
        `<button class="day-pill ${selectedDayFilter === d.id ? 'active' : ''}" data-day="${d.id}">${escapeHtml(d.label)}</button>`
    )
  ];
  wrap.innerHTML = pills.join('');
  wrap.querySelectorAll('.day-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedDayFilter = btn.dataset.day;
      renderDayPills();
      renderItinerary();
    });
  });
}

function renderItinerary() {
  const container = $('itineraryContainer');
  const visibleDays = selectedDayFilter === 'all' ? DAYS : DAYS.filter((d) => d.id === selectedDayFilter);

  container.innerHTML = visibleDays
    .map((day) => {
      const items = state.activities
        .filter((a) => a.dayId === day.id)
        .sort((a, b) => (a.time || '').localeCompare(b.time || ''));
      const dayEst = items.reduce((s, a) => s + (Number(a.cost) || 0), 0);

      const itemsHtml = items.length
        ? items.map((act) => renderActivityCard(act)).join('')
        : `<div class="empty-state">Belum ada agenda di ${escapeHtml(day.label)}. Klik <strong>+ Tambah Aktivitas</strong> untuk mulai mengisi.</div>`;

      return `
        <section class="day-section">
          <div class="day-header">
            <div class="day-title-wrap">
              <span class="day-badge ${day.isNye ? 'nye' : ''}">${escapeHtml(day.tag)}</span>
              <h2 class="day-heading">${escapeHtml(day.fullLabel)}</h2>
            </div>
            <div class="toolbar-actions">
              <span class="day-cost-pill">Estimasi: ${formatRp(dayEst)}</span>
              <button class="btn btn-ghost btn-sm" data-quick-add-day="${day.id}">+ Tambah</button>
            </div>
          </div>
          <div class="timeline-list">${itemsHtml}</div>
        </section>
      `;
    })
    .join('');

  // Bind itinerary action handlers
  container.querySelectorAll('[data-quick-add-day]').forEach((btn) => {
    btn.addEventListener('click', () => openActivityModal(null, btn.dataset.quickAddDay));
  });
  container.querySelectorAll('[data-act-status]').forEach((btn) => {
    btn.addEventListener('click', () => cycleActivityStatus(btn.dataset.actStatus));
  });
  container.querySelectorAll('[data-act-edit]').forEach((btn) => {
    btn.addEventListener('click', () => openActivityModal(btn.dataset.actEdit));
  });
  container.querySelectorAll('[data-act-del]').forEach((btn) => {
    btn.addEventListener('click', () => deleteActivity(btn.dataset.actDel));
  });
  container.querySelectorAll('[data-act-to-exp]').forEach((btn) => {
    btn.addEventListener('click', () => convertActivityToExpense(btn.dataset.actToExp));
  });
}

function renderActivityCard(act) {
  const statusMap = {
    planned: { label: 'Rencana', cls: '' },
    booked: { label: 'Booked', cls: 'booked' },
    done: { label: 'Selesai', cls: 'done' }
  };
  const st = statusMap[act.status] || statusMap.planned;
  const mapsUrl = buildMapsUrl(act.location);

  return `
    <article class="activity-card ${act.status === 'done' ? 'is-done' : ''}">
      <div class="act-time">${escapeHtml(act.time || '--:--')}</div>
      <div class="act-main">
        <div class="act-title-row">
          <span class="act-title">${escapeHtml(act.title)}</span>
          <span class="cat-tag cat-${escapeHtml(act.category)}">${escapeHtml(act.category)}</span>
        </div>
        <div class="act-meta">
          ${act.location ? `<span>📍 ${escapeHtml(act.location)}</span>` : ''}
          ${mapsUrl ? `<a class="act-maps-link" href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer">Buka Maps ↗</a>` : ''}
        </div>
        ${act.notes ? `<p class="act-notes">${escapeHtml(act.notes)}</p>` : ''}
      </div>
      <div class="act-right">
        <span class="act-cost">${formatRp(act.cost)}</span>
        <div class="act-actions">
          <button class="status-btn ${st.cls}" data-act-status="${act.id}" title="Klik untuk ubah status">${st.label}</button>
          <button class="icon-btn" data-act-to-exp="${act.id}" title="Catat sebagai Pengeluaran Aktual">💸</button>
          <button class="icon-btn" data-act-edit="${act.id}" title="Edit">✏️</button>
          <button class="icon-btn" data-act-del="${act.id}" title="Hapus">🗑️</button>
        </div>
      </div>
    </article>
  `;
}

function renderBudgetTab() {
  renderCategoryBreakdown();
  renderSplitBill();
  renderExpenseTable();
}

function getCategoryStats(cat) {
  const itineraryEst = state.activities
    .filter((a) => a.category === cat)
    .reduce((s, a) => s + (Number(a.cost) || 0), 0);
  const actual = state.expenses
    .filter((e) => e.category === cat)
    .reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const manualVal = state.categoryBudgets?.[cat];
  const hasManual = typeof manualVal === 'number' && !Number.isNaN(manualVal);
  const budget = hasManual ? manualVal : itineraryEst;
  return { itineraryEst, actual, budget, hasManual };
}

function renderCategoryBreakdown() {
  const box = $('categoryBreakdown');
  box.innerHTML = CATEGORIES.map((cat) => {
    const { actual, budget, hasManual } = getCategoryStats(cat);
    const pct = actual === 0 ? 0 : (budget === 0 ? 100 : Math.min(100, Math.round((actual / budget) * 100)));
    let barCls = '';
    if (budget > 0 && actual > budget) barCls = 'danger';
    else if ((budget > 0 && actual / budget >= 0.8) || (budget === 0 && actual > 0)) barCls = 'warn';

    return `
      <div class="cat-row-item" data-open-cat-budget="${escapeHtml(cat)}" title="Klik untuk atur anggaran ${escapeHtml(cat)}">
        <div class="cat-row-top">
          <span>
            <strong>${escapeHtml(cat)}</strong>
            ${hasManual ? '<span class="cat-manual-badge">Manual</span>' : ''}
          </span>
          <span class="cat-row-nums">${formatRp(actual)} / ${formatRp(budget)}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${barCls}" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('');

  box.querySelectorAll('[data-open-cat-budget]').forEach((row) => {
    row.addEventListener('click', () => openCategoryBudgetsModal(row.dataset.openCatBudget));
  });
}

function computeSplitBillStats() {
  const { person1, person2 } = state.meta;
  let paid1 = 0;
  let paid2 = 0;
  let sharedTotal = 0;

  state.expenses.forEach((exp) => {
    const amt = Number(exp.amount) || 0;
    if (exp.split === 'equal') {
      sharedTotal += amt;
      if (exp.paidBy === 'person1') paid1 += amt;
      else if (exp.paidBy === 'person2') paid2 += amt;
      else if (exp.paidBy === 'both') {
        paid1 += amt / 2;
        paid2 += amt / 2;
      }
    }
  });

  const fairShare = sharedTotal / 2;
  const diff = paid1 - fairShare; // positive => person2 owes person1

  let settlementPlain = 'Belum ada pengeluaran patungan.';
  let settlementHtml = settlementPlain;
  if (sharedTotal > 0) {
    if (Math.abs(diff) < 100) {
      settlementPlain = 'Sudah impas! Tidak ada selisih patungan.';
      settlementHtml = '✨ Sudah impas! Tidak ada selisih patungan.';
    } else if (diff > 0) {
      settlementPlain = `${person2} transfer ${formatRp(diff)} ke ${person1}`;
      settlementHtml = `${escapeHtml(person2)} transfer <strong>${formatRp(diff)}</strong> ke ${escapeHtml(person1)}`;
    } else {
      settlementPlain = `${person1} transfer ${formatRp(Math.abs(diff))} ke ${person2}`;
      settlementHtml = `${escapeHtml(person1)} transfer <strong>${formatRp(Math.abs(diff))}</strong> ke ${escapeHtml(person2)}`;
    }
  }

  return { person1, person2, paid1, paid2, sharedTotal, fairShare, diff, settlementPlain, settlementHtml };
}

function renderSplitBill() {
  const { person1, person2, paid1, paid2, sharedTotal, settlementHtml } = computeSplitBillStats();

  $('splitBillSummary').innerHTML = `
    <div class="split-person-row">
      <span>Total Patungan Bersama</span>
      <strong class="mono">${formatRp(sharedTotal)}</strong>
    </div>
    <div class="split-person-row">
      <span>Talangan ${escapeHtml(person1)}</span>
      <strong class="mono">${formatRp(paid1)}</strong>
    </div>
    <div class="split-person-row">
      <span>Talangan ${escapeHtml(person2)}</span>
      <strong class="mono">${formatRp(paid2)}</strong>
    </div>
    <div class="split-settlement">${settlementHtml}</div>
  `;
}

function renderExpenseTable() {
  const tbody = $('expenseTableBody');
  const { person1, person2 } = state.meta;
  const list = state.expenses
    .filter((e) => selectedExpenseFilter === 'all' || e.category === selectedExpenseFilter)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state">Belum ada catatan pengeluaran untuk filter ini.</div></td></tr>`;
    return;
  }

  const paidByLabel = (code) => {
    if (code === 'person1') return person1;
    if (code === 'person2') return person2;
    return '50:50';
  };

  tbody.innerHTML = list
    .map((exp) => {
      const dayObj = DAYS.find((d) => d.id === exp.date);
      const dayTxt = dayObj ? dayObj.label.replace(/^Day \d+ • /, '') : exp.date;
      return `
        <tr>
          <td>${escapeHtml(dayTxt)}</td>
          <td>
            <strong>${escapeHtml(exp.title)}</strong>
            ${exp.notes ? `<div class="muted-text">${escapeHtml(exp.notes)}</div>` : ''}
          </td>
          <td><span class="cat-tag cat-${escapeHtml(exp.category)}">${escapeHtml(exp.category)}</span></td>
          <td>${escapeHtml(paidByLabel(exp.paidBy))}</td>
          <td>${exp.split === 'equal' ? 'Dibagi 2' : 'Pribadi'}</td>
          <td class="text-right mono">${formatRp(exp.amount)}</td>
          <td class="text-right">
            <span class="expense-actions">
              <button class="icon-btn" data-exp-edit="${exp.id}" title="Edit">✏️</button>
              <button class="icon-btn" data-exp-del="${exp.id}" title="Hapus">🗑️</button>
            </span>
          </td>
        </tr>
      `;
    })
    .join('');

  tbody.querySelectorAll('[data-exp-edit]').forEach((btn) => {
    btn.addEventListener('click', () => openExpenseModal(btn.dataset.expEdit));
  });
  tbody.querySelectorAll('[data-exp-del]').forEach((btn) => {
    btn.addEventListener('click', () => deleteExpense(btn.dataset.expDel));
  });
}

function renderChecklistTab() {
  // Bookings
  const bList = $('bookingList');
  bList.innerHTML = state.bookings.length
    ? state.bookings
        .map(
          (b) => `
          <div class="booking-item">
            <div>
              <div class="act-title-row">
                <span class="cat-tag cat-Lainnya">${escapeHtml(b.type)}</span>
                ${b.code ? `<span class="booking-code">${escapeHtml(b.code)}</span>` : ''}
              </div>
              <strong>${escapeHtml(b.name)}</strong>
              ${b.detail ? `<p class="muted-text">${escapeHtml(b.detail)}</p>` : ''}
            </div>
            <button class="icon-btn" data-book-del="${b.id}" title="Hapus">🗑️</button>
          </div>`
        )
        .join('')
    : '<div class="empty-state">Belum ada catatan kode booking.</div>';

  bList.querySelectorAll('[data-book-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bookings = state.bookings.filter((b) => b.id !== btn.dataset.bookDel);
      commitState();
    });
  });

  // Packing
  const pList = $('packingList');
  const checkedCount = state.packing.filter((p) => p.checked).length;
  $('packingProgressText').textContent = `${checkedCount} / ${state.packing.length} siap dibawa`;
  pList.innerHTML = state.packing.length
    ? state.packing
        .map(
          (p) => `
          <div class="check-row ${p.checked ? 'checked' : ''}">
            <label>
              <input type="checkbox" data-pack-toggle="${p.id}" ${p.checked ? 'checked' : ''} />
              <span>${escapeHtml(p.text)}</span>
            </label>
            <button class="icon-btn" data-pack-del="${p.id}" title="Hapus">✕</button>
          </div>`
        )
        .join('')
    : '<div class="empty-state">Belum ada daftar barang bawaan.</div>';

  pList.querySelectorAll('[data-pack-toggle]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const item = state.packing.find((p) => p.id === chk.dataset.packToggle);
      if (item) {
        item.checked = chk.checked;
        commitState();
      }
    });
  });
  pList.querySelectorAll('[data-pack-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.packing = state.packing.filter((p) => p.id !== btn.dataset.packDel);
      commitState();
    });
  });

  // Wishlist
  const wGrid = $('wishlistGrid');
  wGrid.innerHTML = state.wishlist.length
    ? state.wishlist
        .map(
          (w) => `
          <div class="wish-card">
            <div>
              <div class="act-title-row">
                <span class="cat-tag cat-${escapeHtml(w.category)}">${escapeHtml(w.category)}</span>
                <span class="mono">${formatRp(w.estCost)}</span>
              </div>
              <strong>${escapeHtml(w.title)}</strong>
              ${w.notes ? `<p class="muted-text">${escapeHtml(w.notes)}</p>` : ''}
            </div>
            <div class="wish-actions">
              <button class="btn btn-ghost btn-sm" data-wish-move="${w.id}">+ Masuk Itinerary</button>
              <button class="icon-btn" data-wish-del="${w.id}" title="Hapus">🗑️</button>
            </div>
          </div>`
        )
        .join('')
    : '<div class="empty-state">Wishlist masih kosong. Tambahkan tempat atau kuliner incaranmu di Jogja!</div>';

  wGrid.querySelectorAll('[data-wish-move]').forEach((btn) => {
    btn.addEventListener('click', () => moveWishlistToItinerary(btn.dataset.wishMove));
  });
  wGrid.querySelectorAll('[data-wish-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.wishlist = state.wishlist.filter((w) => w.id !== btn.dataset.wishDel);
      commitState();
    });
  });
}

function populateDynamicSelects() {
  const dayOptions = DAYS.map((d) => `<option value="${d.id}">${escapeHtml(d.label)}</option>`).join('');
  $('actDay').innerHTML = dayOptions;
  $('expDate').innerHTML = dayOptions;

  const { person1, person2 } = state.meta;
  $('expPaidBy').innerHTML = `
    <option value="person1">${escapeHtml(person1)}</option>
    <option value="person2">${escapeHtml(person2)}</option>
    <option value="both">Patungan Langsung (50:50)</option>
  `;
}

// CRUD Actions
function openActivityModal(actId = null, prefillDay = null) {
  const form = $('formActivity');
  form.reset();
  if (actId) {
    const act = state.activities.find((a) => a.id === actId);
    if (!act) return;
    $('modalActivityTitle').textContent = 'Edit Aktivitas';
    $('actId').value = act.id;
    $('actDay').value = act.dayId;
    $('actTime').value = act.time || '09:00';
    $('actTitle').value = act.title;
    $('actCategory').value = act.category;
    $('actCost').value = act.cost || 0;
    $('actLocation').value = act.location || '';
    $('actStatus').value = act.status || 'planned';
    $('actNotes').value = act.notes || '';
  } else {
    $('modalActivityTitle').textContent = 'Tambah Aktivitas';
    $('actId').value = '';
    $('actDay').value = prefillDay || (selectedDayFilter !== 'all' ? selectedDayFilter : DAYS[0].id);
    $('actTime').value = '09:00';
    $('actCost').value = 0;
  }
  openModal('modalActivity');
}

function cycleActivityStatus(actId) {
  const order = ['planned', 'booked', 'done'];
  const act = state.activities.find((a) => a.id === actId);
  if (!act) return;
  const idx = order.indexOf(act.status || 'planned');
  act.status = order[(idx + 1) % order.length];
  commitState();
}

function deleteActivity(actId) {
  state.activities = state.activities.filter((a) => a.id !== actId);
  commitState();
  showToast('Aktivitas dihapus');
}

function convertActivityToExpense(actId) {
  const act = state.activities.find((a) => a.id === actId);
  if (!act) return;
  openExpenseModal(null, {
    date: act.dayId,
    title: act.title,
    category: act.category,
    amount: act.cost || 0,
    notes: 'Dicatat dari itinerary'
  });
}

function openExpenseModal(expId = null, prefill = null) {
  $('formExpense').reset();
  if (expId) {
    const exp = state.expenses.find((e) => e.id === expId);
    if (!exp) return;
    $('modalExpenseTitle').textContent = 'Edit Pengeluaran';
    $('expId').value = exp.id;
    $('expDate').value = exp.date;
    $('expCategory').value = exp.category;
    $('expTitle').value = exp.title;
    $('expAmount').value = exp.amount;
    $('expPaidBy').value = exp.paidBy;
    $('expSplit').value = exp.split;
    $('expNotes').value = exp.notes || '';
  } else {
    $('modalExpenseTitle').textContent = 'Catat Pengeluaran';
    $('expId').value = '';
    $('expDate').value = prefill?.date || DAYS[0].id;
    $('expCategory').value = prefill?.category || 'Kuliner';
    $('expTitle').value = prefill?.title || '';
    $('expAmount').value = prefill?.amount ?? '';
    $('expNotes').value = prefill?.notes || '';
  }
  openModal('modalExpense');
}

function deleteExpense(expId) {
  state.expenses = state.expenses.filter((e) => e.id !== expId);
  commitState();
  showToast('Pengeluaran dihapus');
}

function moveWishlistToItinerary(wishId) {
  const wish = state.wishlist.find((w) => w.id === wishId);
  if (!wish) return;
  openActivityModal(null, selectedDayFilter !== 'all' ? selectedDayFilter : DAYS[0].id);
  $('actTitle').value = wish.title;
  $('actCategory').value = wish.category;
  $('actCost').value = wish.estCost || 0;
  $('actLocation').value = `${wish.title} Yogyakarta`;
  $('actNotes').value = wish.notes || '';
}

// Form Event Listeners
function wireFormsAndButtons() {
  // Inline editable title
  $('tripTitle').addEventListener('blur', () => {
    const text = $('tripTitle').textContent.trim();
    if (text && text !== state.meta.title) {
      state.meta.title = text;
      commitState();
    }
  });

  // Edit Meta Modal
  const openMetaModal = () => {
    $('inputTripEmoji').value = state.meta.emoji || '🌋';
    $('inputTripTitle').value = state.meta.title || '';
    $('inputPerson1').value = state.meta.person1 || 'Eri';
    $('inputPerson2').value = state.meta.person2 || 'Teman';
    $('inputTargetBudget').value = state.meta.targetBudget || 0;
    openModal('modalTripMeta');
  };
  $('btnEditTripMeta').addEventListener('click', openMetaModal);
  $('metaTargetBudget').addEventListener('click', openMetaModal);

  $('formTripMeta').addEventListener('submit', (e) => {
    e.preventDefault();
    state.meta.emoji = $('inputTripEmoji').value.trim() || '🌋';
    state.meta.title = $('inputTripTitle').value.trim() || 'Kita ke Jogja';
    state.meta.person1 = $('inputPerson1').value.trim() || 'Eri';
    state.meta.person2 = $('inputPerson2').value.trim() || 'Teman';
    state.meta.targetBudget = Number($('inputTargetBudget').value) || 0;
    closeModal('modalTripMeta');
    commitState();
    showToast('Info trip diperbarui');
  });

  // Activity Form
  $('btnAddActivity').addEventListener('click', () => openActivityModal());
  $('formActivity').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = $('actId').value;
    const payload = {
      id: id || uid('act'),
      dayId: $('actDay').value,
      time: $('actTime').value,
      title: $('actTitle').value.trim(),
      category: $('actCategory').value,
      cost: Number($('actCost').value) || 0,
      location: $('actLocation').value.trim(),
      status: $('actStatus').value,
      notes: $('actNotes').value.trim()
    };
    if (id) {
      state.activities = state.activities.map((a) => (a.id === id ? payload : a));
    } else {
      state.activities.push(payload);
    }
    closeModal('modalActivity');
    commitState();
    showToast('Aktivitas tersimpan');
  });

  // Expense Form
  $('btnAddExpense').addEventListener('click', () => openExpenseModal());
  $('filterExpenseCategory').addEventListener('change', (e) => {
    selectedExpenseFilter = e.target.value;
    renderExpenseTable();
  });
  $('formExpense').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = $('expId').value;
    const payload = {
      id: id || uid('exp'),
      date: $('expDate').value,
      title: $('expTitle').value.trim(),
      category: $('expCategory').value,
      amount: Number($('expAmount').value) || 0,
      paidBy: $('expPaidBy').value,
      split: $('expSplit').value,
      notes: $('expNotes').value.trim()
    };
    if (id) {
      state.expenses = state.expenses.map((ex) => (ex.id === id ? payload : ex));
    } else {
      state.expenses.push(payload);
    }
    closeModal('modalExpense');
    commitState();
    showToast('Pengeluaran dicatat');
  });

  // Booking Form
  $('btnAddBooking').addEventListener('click', () => {
    $('formBooking').reset();
    openModal('modalBooking');
  });
  $('formBooking').addEventListener('submit', (e) => {
    e.preventDefault();
    state.bookings.push({
      id: uid('book'),
      type: $('bookType').value,
      code: $('bookCode').value.trim(),
      name: $('bookName').value.trim(),
      detail: $('bookDetail').value.trim()
    });
    closeModal('modalBooking');
    commitState();
    showToast('Booking ditambahkan');
  });

  // Packing Form
  $('packingAddForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('packingInput').value.trim();
    if (!text) return;
    state.packing.push({ id: uid('pack'), text, checked: false });
    $('packingInput').value = '';
    commitState();
  });

  // Wishlist Form
  $('btnAddWishlist').addEventListener('click', () => {
    $('formWishlist').reset();
    openModal('modalWishlist');
  });
  $('formWishlist').addEventListener('submit', (e) => {
    e.preventDefault();
    state.wishlist.push({
      id: uid('wish'),
      title: $('wishTitle').value.trim(),
      category: $('wishCategory').value,
      estCost: Number($('wishEstCost').value) || 0,
      notes: $('wishNotes').value.trim()
    });
    closeModal('modalWishlist');
    commitState();
    showToast('Wishlist ditambahkan');
  });

  // Print & Backup / Export Modals
  $('btnPrint').addEventListener('click', () => window.print());
  $('btnExportImport').addEventListener('click', () => openModal('modalExport'));
  $('btnQuickExportExcel').addEventListener('click', exportToExcel);
  $('btnExportExcel').addEventListener('click', exportToExcel);
  $('btnExportCsv').addEventListener('click', exportToCsv);

  $('btnDownloadJson').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jogja-trip-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON diunduh');
  });

  $('inputImportJson').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      state = normalizeState(parsed);
      commitState();
      closeModal('modalExport');
      showToast('Backup berhasil dimuat');
    } catch {
      showToast('File JSON tidak valid');
    }
    e.target.value = '';
  });

  $('btnResetBlank').addEventListener('click', () => {
    if (!confirm('Yakin kosongkan semua jadwal, pengeluaran, dan checklist?')) return;
    state = createBlankState();
    commitState();
    closeModal('modalExport');
    showToast('Semua data dikosongkan');
  });

  $('btnRestoreSample').addEventListener('click', () => {
    state = createSampleState();
    commitState();
    closeModal('modalExport');
    showToast('Template Jogja dimuat ulang');
  });

  wireCategoryBudgetsModal();
}

function getPaidByLabel(code) {
  if (code === 'person1') return state.meta.person1 || 'Eri';
  if (code === 'person2') return state.meta.person2 || 'Teman';
  return 'Patungan 50:50';
}

function getStatusLabel(status) {
  if (status === 'booked') return 'Sudah Booking';
  if (status === 'done') return 'Selesai';
  return 'Rencana';
}

function buildExportSheetsData() {
  const { meta, activities, expenses, bookings, packing, wishlist } = state;
  const estTotal = activities.reduce((s, a) => s + (Number(a.cost) || 0), 0);
  const actualTotal = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const target = Number(meta.targetBudget) || 0;
  const split = computeSplitBillStats();

  const summaryRows = [
    ['RINGKASAN TRIP', ''],
    ['Judul Trip', meta.title || 'Kita ke Jogja'],
    ['Tanggal', `${meta.startDate} s.d. ${meta.endDate}`],
    ['Peserta', `${meta.person1} & ${meta.person2} (2 Orang)`],
    ['Target Budget (Rp)', target],
    ['Total Estimasi Itinerary (Rp)', estTotal],
    ['Total Aktual Terpakai (Rp)', actualTotal],
    ['Sisa Target Budget (Rp)', target - actualTotal],
    [],
    ['RINGKASAN PER KATEGORI', 'Anggaran (Rp)', 'Sumber Anggaran', 'Estimasi Itinerary (Rp)', 'Aktual Terpakai (Rp)', 'Sisa / Selisih (Rp)'],
    ...CATEGORIES.map((cat) => {
      const st = getCategoryStats(cat);
      return [
        cat,
        st.budget,
        st.hasManual ? 'Manual' : 'Otomatis (Itinerary)',
        st.itineraryEst,
        st.actual,
        st.budget - st.actual
      ];
    }),
    [],
    ['HITUNG PATUNGAN (SPLIT BILL 2 ORANG)', ''],
    ['Total Patungan Bersama (Rp)', split.sharedTotal],
    [`Talangan ${split.person1} (Rp)`, split.paid1],
    [`Talangan ${split.person2} (Rp)`, split.paid2],
    ['Keterangan Settlement', split.settlementPlain]
  ];

  const sortedActivities = [...activities].sort(
    (a, b) => (a.dayId || '').localeCompare(b.dayId || '') || (a.time || '').localeCompare(b.time || '')
  );
  const itineraryRows = [
    ['Hari', 'Tanggal', 'Jam', 'Aktivitas / Tempat', 'Kategori', 'Lokasi', 'Estimasi Biaya (Rp)', 'Status', 'Catatan', 'Link Maps'],
    ...sortedActivities.map((a) => {
      const dayObj = DAYS.find((d) => d.id === a.dayId);
      return [
        dayObj ? dayObj.label : a.dayId,
        a.dayId,
        a.time || '',
        a.title || '',
        a.category || '',
        a.location || '',
        Number(a.cost) || 0,
        getStatusLabel(a.status),
        a.notes || '',
        buildMapsUrl(a.location)
      ];
    })
  ];

  const sortedExpenses = [...expenses].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const expenseRows = [
    ['Tanggal', 'Keperluan / Item', 'Kategori', 'Dibayar Oleh', 'Pembagian', 'Nominal (Rp)', 'Catatan'],
    ...sortedExpenses.map((e) => [
      e.date || '',
      e.title || '',
      e.category || '',
      getPaidByLabel(e.paidBy),
      e.split === 'equal' ? 'Patungan 50:50' : 'Pribadi',
      Number(e.amount) || 0,
      e.notes || ''
    ])
  ];

  const checklistRows = [
    ['TIKET & INFO BOOKING', '', '', ''],
    ['Jenis', 'Kode Booking', 'Nama / Rute', 'Detail'],
    ...bookings.map((b) => [b.type || '', b.code || '', b.name || '', b.detail || '']),
    [],
    ['PACKING LIST', '', '', ''],
    ['Barang Bawaan', 'Status', '', ''],
    ...packing.map((p) => [p.text || '', p.checked ? 'Sudah Siap' : 'Belum', '', '']),
    [],
    ['WISHLIST JOGJA', '', '', ''],
    ['Tempat / Kuliner', 'Kategori', 'Perkiraan Biaya (Rp)', 'Catatan'],
    ...wishlist.map((w) => [w.title || '', w.category || '', Number(w.estCost) || 0, w.notes || ''])
  ];

  return [
    { name: 'Ringkasan & Patungan', rows: summaryRows },
    { name: 'Itinerary', rows: itineraryRows },
    { name: 'Pengeluaran Aktual', rows: expenseRows },
    { name: 'Booking & Checklist', rows: checklistRows }
  ];
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function exportToExcel() {
  const dateStamp = new Date().toISOString().slice(0, 10);
  try {
    showToast('Menyiapkan file Excel...');
    const XLSX = await import('https://cdn.sheetjs.com/xlsx-0.20.3/package/xlsx.mjs');
    const wb = XLSX.utils.book_new();
    const sheets = buildExportSheetsData();

    sheets.forEach(({ name, rows }) => {
      const ws = XLSX.utils.aoa_to_sheet(rows);
      const colWidths = [];
      rows.forEach((row) => {
        row.forEach((cell, idx) => {
          const len = String(cell ?? '').length;
          colWidths[idx] = Math.min(44, Math.max(colWidths[idx] || 12, len + 3));
        });
      });
      ws['!cols'] = colWidths.map((wch) => ({ wch }));
      XLSX.utils.book_append_sheet(wb, ws, name);
    });

    XLSX.writeFile(wb, `Kita_ke_Jogja_${dateStamp}.xlsx`);
    closeModal('modalExport');
    showToast('File Excel (.xlsx) berhasil diunduh 📊');
  } catch (err) {
    console.error('Excel export fallback to CSV:', err);
    exportToCsv();
    showToast('Gagal memuat generator .xlsx, dialihkan ke CSV');
  }
}

function csvCell(val) {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function exportToCsv() {
  const dateStamp = new Date().toISOString().slice(0, 10);
  const sheets = buildExportSheetsData();
  const lines = [];
  sheets.forEach((sheet, idx) => {
    if (idx > 0) lines.push('', '');
    lines.push(`=== ${sheet.name.toUpperCase()} ===`);
    sheet.rows.forEach((row) => {
      lines.push(row.map(csvCell).join(','));
    });
  });

  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  triggerBlobDownload(blob, `Kita_ke_Jogja_${dateStamp}.csv`);
  closeModal('modalExport');
  showToast('File CSV berhasil diunduh 📄');
}

function updateCategoryBudgetTotalPreview() {
  let total = 0;
  CATEGORIES.forEach((cat) => {
    const input = document.querySelector(`[data-cat-budget-input="${cat}"]`);
    const raw = input ? input.value.trim() : '';
    if (raw !== '') {
      total += Math.max(0, Number(raw) || 0);
    } else {
      total += getCategoryStats(cat).itineraryEst;
    }
  });
  const target = Number(state.meta.targetBudget) || 0;
  $('categoryBudgetTotalRow').innerHTML = `
    <span>Total Anggaran Kategori</span>
    <span class="mono">${formatRp(total)} <span class="muted-text">/ ${formatRp(target)}</span></span>
  `;
}

function openCategoryBudgetsModal(focusCat = null) {
  const wrap = $('categoryBudgetFields');
  wrap.innerHTML = CATEGORIES.map((cat) => {
    const { itineraryEst, actual, hasManual, budget } = getCategoryStats(cat);
    const valAttr = hasManual ? String(budget) : '';
    return `
      <div class="cat-budget-input-row">
        <div>
          <strong>${escapeHtml(cat)}</strong>
          <div class="muted-text">Itinerary: ${formatRp(itineraryEst)} • Aktual: ${formatRp(actual)}</div>
        </div>
        <input
          type="number"
          min="0"
          step="10000"
          data-cat-budget-input="${escapeHtml(cat)}"
          value="${escapeHtml(valAttr)}"
          placeholder="Auto (${formatRp(itineraryEst)})"
          aria-label="Anggaran ${escapeHtml(cat)}"
        />
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('[data-cat-budget-input]').forEach((inp) => {
    inp.addEventListener('input', updateCategoryBudgetTotalPreview);
  });
  updateCategoryBudgetTotalPreview();
  openModal('modalCategoryBudgets');

  if (focusCat) {
    const targetInput = wrap.querySelector(`[data-cat-budget-input="${focusCat}"]`);
    if (targetInput) setTimeout(() => targetInput.focus(), 50);
  }
}

function wireCategoryBudgetsModal() {
  $('btnEditCategoryBudgets').addEventListener('click', () => openCategoryBudgetsModal());

  $('btnResetCategoryBudgets').addEventListener('click', () => {
    document.querySelectorAll('[data-cat-budget-input]').forEach((inp) => {
      inp.value = '';
    });
    updateCategoryBudgetTotalPreview();
  });

  $('formCategoryBudgets').addEventListener('submit', (e) => {
    e.preventDefault();
    const nextBudgets = {};
    CATEGORIES.forEach((cat) => {
      const inp = document.querySelector(`[data-cat-budget-input="${cat}"]`);
      const raw = inp ? inp.value.trim() : '';
      if (raw !== '') {
        nextBudgets[cat] = Math.max(0, Number(raw) || 0);
      }
    });
    state.categoryBudgets = nextBudgets;
    closeModal('modalCategoryBudgets');
    commitState();
    showToast('Anggaran kategori diperbarui');
  });
}

// Cloud Sync (Firebase Firestore Modular v10)
const isPreconfiguredCloud = Boolean(window.JOGJA_FIREBASE_CONFIG?.firebaseConfig?.projectId);

function getOnlineBadgeText(roomId) {
  return isPreconfiguredCloud ? 'Live' : `Online • ${roomId}`;
}

function updateSyncBadge(mode, label) {
  const dot = $('syncDot');
  dot.classList.remove('online', 'syncing');
  if (mode === 'online') dot.classList.add('online');
  if (mode === 'syncing') dot.classList.add('syncing');
  $('syncLabel').textContent = label;
}

function getSavedSyncConfig() {
  // Priority 1: URL hash #sync=<base64> (shared link for friend)
  if (location.hash.startsWith('#sync=')) {
    try {
      const decoded = JSON.parse(atob(decodeURIComponent(location.hash.slice(6))));
      if (decoded?.firebaseConfig?.projectId && decoded?.roomId) {
        localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(decoded));
        history.replaceState(null, '', location.pathname + location.search);
        return decoded;
      }
    } catch {
      // Ignore malformed hash
    }
  }
  // Priority 2: Pre-configured firebase-config.js in GitHub repo
  if (window.JOGJA_FIREBASE_CONFIG?.firebaseConfig?.projectId) {
    return window.JOGJA_FIREBASE_CONFIG;
  }
  // Priority 3: Saved in browser localStorage
  try {
    const raw = localStorage.getItem(SYNC_CFG_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function connectCloudSync(cfg) {
  if (!cfg?.firebaseConfig?.projectId || !cfg?.roomId) return;
  updateSyncBadge('syncing', 'Menghubungkan...');
  try {
    if (cloudCtx.unsubscribe) cloudCtx.unsubscribe();
    const { initializeApp, getApps } = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js');
    const { getFirestore, doc, onSnapshot, setDoc } = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');

    const app = getApps().length ? getApps()[0] : initializeApp(cfg.firebaseConfig);
    const db = getFirestore(app);
    const docRef = doc(db, 'trips', cfg.roomId);

    cloudCtx.dbMod = { setDoc };
    cloudCtx.docRef = docRef;
    cloudCtx.roomId = cfg.roomId;
    let isFirstSnapshot = true;

    cloudCtx.unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        cloudCtx.connected = true;
        updateSyncBadge('online', getOnlineBadgeText(cfg.roomId));
        if (snap.exists()) {
          const remote = normalizeState(snap.data());
          const shouldAdopt =
            remote.updatedBy !== CLIENT_ID &&
            (remote.updatedAt > (state.updatedAt || 0) || (isFirstSnapshot && !localStorage.getItem(STORAGE_KEY)));
          if (shouldAdopt) {
            state = remote;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            renderAll();
            if (!isFirstSnapshot) {
              showToast('Update terbaru dari teman diterima ✨');
            }
          }
        } else {
          // Initialize cloud doc with current local state
          saveToCloudNow();
        }
        isFirstSnapshot = false;
      },
      (err) => {
        console.error('Firestore sync error:', err);
        cloudCtx.connected = false;
        updateSyncBadge('local', isPreconfiguredCloud ? 'Offline' : 'Sync Gagal (Mode Lokal)');
      }
    );
  } catch (err) {
    console.error('Failed to load Firebase:', err);
    updateSyncBadge('local', isPreconfiguredCloud ? 'Offline' : 'Mode Lokal');
    showToast('Gagal terhubung ke Firebase — cek config');
  }
}

function scheduleCloudSave() {
  clearTimeout(cloudCtx.saveTimer);
  updateSyncBadge('syncing', 'Menyimpan...');
  cloudCtx.saveTimer = setTimeout(saveToCloudNow, 450);
}

async function saveToCloudNow() {
  if (!cloudCtx.docRef || !cloudCtx.dbMod) return;
  try {
    await cloudCtx.dbMod.setDoc(cloudCtx.docRef, state);
    updateSyncBadge('online', getOnlineBadgeText(cloudCtx.roomId));
  } catch (err) {
    console.error('Save error:', err);
    updateSyncBadge('local', 'Gagal Simpan Cloud');
  }
}

function parseFirebaseConfigInput(rawText) {
  const text = (rawText || '').trim();
  try {
    return JSON.parse(text);
  } catch {
    // Support pasting raw JS snippet directly from Firebase Console (`const firebaseConfig = { ... };`)
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('Invalid config');
    const jsonLike = match[0]
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/([{,]\s*)([A-Za-z0-9_]+)\s*:/g, '$1"$2":')
      .replace(/'([^']*)'/g, '"$1"')
      .replace(/,\s*}/g, '}');
    return JSON.parse(jsonLike);
  }
}

function wireSyncModal() {
  if (isPreconfiguredCloud) {
    const pill = $('btnOpenSync');
    pill.classList.add('sync-pill-static');
    pill.title = 'Tersinkron otomatis secara online';
    pill.setAttribute('aria-disabled', 'true');
    return;
  }

  $('btnOpenSync').addEventListener('click', () => {
    const saved = getSavedSyncConfig();
    if (saved) {
      $('syncRoomId').value = saved.roomId || 'jogja-2026-eri';
      $('syncFirebaseConfig').value = JSON.stringify(saved.firebaseConfig, null, 2);
    }
    openModal('modalSync');
  });

  $('formSync').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const roomId = $('syncRoomId').value.trim();
      const firebaseConfig = parseFirebaseConfigInput($('syncFirebaseConfig').value);
      if (!roomId || !firebaseConfig.projectId) {
        showToast('Isi Kode Room dan Firebase Config yang valid');
        return;
      }
      const cfg = { roomId, firebaseConfig };
      localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));
      closeModal('modalSync');
      await connectCloudSync(cfg);
      showToast('Terhubung ke Cloud Sync!');
    } catch {
      showToast('Format Firebase Config belum valid — tempel objek { apiKey: ... }');
    }
  });

  $('btnCopyShareLink').addEventListener('click', async () => {
    try {
      const roomId = $('syncRoomId').value.trim();
      const firebaseConfig = parseFirebaseConfigInput($('syncFirebaseConfig').value);
      const token = encodeURIComponent(btoa(JSON.stringify({ roomId, firebaseConfig })));
      const shareUrl = `${location.origin}${location.pathname}#sync=${token}`;
      await navigator.clipboard.writeText(shareUrl);
      showToast('Link share disalin! Kirim ke temanmu 🔗');
    } catch {
      showToast('Isi Firebase Config dulu sebelum menyalin link');
    }
  });

  $('btnDisconnectSync').addEventListener('click', () => {
    if (cloudCtx.unsubscribe) cloudCtx.unsubscribe();
    cloudCtx.connected = false;
    localStorage.removeItem(SYNC_CFG_KEY);
    updateSyncBadge('local', 'Mode Lokal');
    closeModal('modalSync');
    showToast('Kembali ke Mode Lokal');
  });
}

// Bootstrap
initTheme();
wireModalClosers();
wireTabs();
wireFormsAndButtons();
wireSyncModal();
renderAll();

const initialSyncCfg = getSavedSyncConfig();
if (initialSyncCfg) {
  connectCloudSync(initialSyncCfg);
}
