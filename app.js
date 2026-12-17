/* CICT Property Tracker — full long-term feature set */
const KEYS = {
  items: "cict-property-tracker-v1",
  audit: "cict-property-audit-v1",
  settings: "cict-property-settings-v1",
  count: "cict-property-count-v1",
  session: "cict-property-session-v1",
  reset: "cict-property-reset-v1",
  liveStamp: "cict-property-live-stamp-v1",
  bin: "cict-property-bin-v1",
  transfers: "cict-property-transfers-v1",
  snapshots: "cict-property-snapshots-v1",
  lastBackup: "cict-property-last-backup-v1",
  cloud: "cict-property-cloud-v1",
};
const PAGE_SIZE = 50;
const STALE_DAYS = 30;
const LOCATION_ALIASES = {
  "cict computer lab": "CompLab Office",
  "cict computer laboratory": "CompLab Office",
  "computer lab": "CompLab Office",
  "faculty room": "CICT Faculty Office",
  "dean's office": "CICT Faculty Office",
  "deans office": "CICT Faculty Office",
  "room 304": "Room 305-A",
  "room 305": "Room 305-A",
  "cict building": "CICT Smart Classroom",
  "stock room": "CompLab Office",
};

function normalizeLocation(loc) {
  const raw = String(loc || "").trim();
  if (!raw) return "";
  const key = raw.toLowerCase().replace(/\s+/g, " ");
  if (LOCATION_ALIASES[key]) return LOCATION_ALIASES[key];
  // title-case known list match
  const found = DEFAULT_LOCATIONS.find((l) => l.toLowerCase() === key);
  return found || raw;
}

const DEFAULT_LOCATIONS = [
  "CICT Smart Classroom",
  "CICT Faculty Office",
  "Room 104",
  "Room 105",
  "Room 201",
  "Room 202",
  "2nd Floor Hallway",
  "Room 206",
  "Room 207",
  "Room 301",
  "Room 302",
  "Room 303",
  "CompLab Office",
  "3rd floor Hallway",
  "Room 305-A",
  "Room 305-B",
  "Room 306",
  "Room 307",
];

const SEED = [
  seed("PPE", "Airconditioning Unit", "Samsung AR24 split inverter, 2.5 HP", "", "2023-05-02-0007-20-CICT", "2023-09-20", "unit", 59450, 1, "164", "CONCEPCION, MA. BETH S.", "CICT Computer Lab", "CICT Building", "Serviceable", "Existing", "EMCOR, INC."),
  seed("PPE", "Airconditioner", "Koppel floor mounted 3 tonner", "U-221-14-IICT-AC(26)", "2014-05-02-0011-20-CICT", "2014-12-12", "unit", 66745, 1, "164", "CONCEPCION, MA. BETH", "Dean's Office", "CICT Building", "Serviceable", "Existing", ""),
  seed("PPE", "Airconditioner", "Koppel wall mounted inverter", "U-221-16-CICT-AC(410)", "2016-05-02-0025-20-CICT", "2016-06-24", "unit", 54755, 1, "164", "CONCEPCION, MA. BETH", "Room 201", "CICT Building", "Under Repair", "Compressor check", ""),
  seed("PPE", "Blinds", "2-tone combo blinds", "", "2023-07-01-0001-20-CICT", "2023-09-06", "unit", 116000, 1, "164", "CONCEPCION, MA. BETH S.", "CICT Building", "CICT Building", "Serviceable", "Existing", "SOLIDGOLD"),
  seed("PPE", "Camera", "Canon EOS R10 kit lens", "", "2024-05-03-0065-20-CICT-A", "2024-02-21", "unit", 88550, 1, "164", "CONCEPCION, MA. BETH S.", "Room 304", "CICT Building", "Serviceable", "", "CLIPDATA"),
  seed("PPE", "Copying Machine", "Sharp AR-6020N", "U-221-15-IICT-CM(2)", "2015-05-02-0014-20-CICT", "2015-11-09", "unit", 63800, 1, "164", "CONCEPCION, MA. BETH", "Faculty Room", "CICT Building", "For Disposal", "Aging unit", ""),
  seed("PPE", "Desktop Computer", "HP Pavilion TP01-3015D", "", "2022-05-03-0449-20-CICT", "2022-08-06", "unit", 76900, 1, "164", "CONCEPCION, MA. BETH S.", "Room 303", "CICT Building", "Serviceable", "", "EMCOR, INC."),
  seed("PPE", "Desktop Computer", "HP Pavilion TP01-3015D", "", "2022-05-03-0450-20-CICT", "2022-08-06", "unit", 76900, 1, "164", "CONCEPCION, MA. BETH S.", "Room 303", "CICT Building", "Unserviceable", "No display", "EMCOR, INC."),
  seed("Semi-Expandable", "Wireless Router", "TP-Link WR740N", "U-223-14-IICT-R(7)", "2014-10405030-0171-20-CICT", "2013-01-23", "unit", 1115, 1, "164", "CONCEPCION, MA. BETH", "Room 206", "CICT Building", "Unserviceable", "Dead unit", ""),
  seed("Semi-Expandable", "Monobloc Chair", "Ruby light green", "U-222-00-IICT-MBC(1)", "2000-10406010-0427-20-CICT", "2000-10-04", "unit", 7876, 44, "101", "CONCEPCION, MA. BETH", "Room 301", "CICT Building", "Serviceable", "", ""),
  seed("Semi-Expandable", "Filing Cabinet", "Steel 4 drawers", "U-222-07-IICT-FCAB(9)", "2007-10406010-0476-20-CICT", "2007-04-11", "unit", 5000, 1, "164", "CONCEPCION, MA. BETH", "Dean's Office", "CICT Building", "Serviceable", "", ""),
  seed("Semi-Expandable", "Electric Fan", "Astron industrial 18\"", "U-18-10405020-CICTLab-EF(573)", "2018-10405030-0007-20-CICT", "2018-04-10", "unit", 974, 1, "164", "CONCEPCION, MA. BETH", "Room 304", "CICT Building", "Under Repair", "Blade wobble", ""),
  seed("Semi-Expandable", "UPS", "Secure UPS-650VA", "U-19-10405030-CICT-UPS(207)", "2019-10405030-0016-20-CICT", "2019-11-03", "unit", 2750, 1, "164", "CONCEPCION, MA. BETH", "Faculty Room", "CICT Building", "For Disposal", "No charge", ""),
  seed("Low Value", "Cable Tester", "RJ11 and RJ45", "U-223-15-IICT-CT(3)", "2015-10405030-0339-20-CICT", "2015-11-09", "unit", 350, 1, "164", "CONCEPCION, MA. BETH", "Room 304", "CICT Building", "Serviceable", "", ""),
  seed("Low Value", "Electric Screwdriver", "Bosch IXO3", "U-19-10405030-CICT-EScr(1)", "2019-10405030-0195-20-CICT", "2019-03-11", "unit", 4870, 1, "164", "CONCEPCION, MA. BETH", "Room 304", "CICT Building", "Serviceable", "", ""),
  seed("Low Value", "Working Table", "Wooden light violet", "U-222-96-IICT-WT(2)", "1996-10406010-0538-20-CICT", "1996-12-31", "unit", 800, 1, "101", "CONCEPCION, MA. BETH", "Stock Room", "CICT Building", "Unserviceable", "Warped top", ""),
];

function seed(type, article, description, oldNo, propertyNo, acquired, unit, value, quantity, fund, officer, location, building, condition, remarks, supplier) {
  return {
    id: uid(), type, article, description, oldNo, propertyNo, acquired, unit, value, quantity,
    fund, officer, location, building, condition, remarks, notes: "", supplier, photo: "",
    updated: "2026-10-01 08:00",
  };
}

function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }

/** Always use Manila, Philippines time (Asia/Manila, UTC+8 / PHT) */
const TZ_MANILA = "Asia/Manila";

function manilaParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-PH", {
    timeZone: TZ_MANILA,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = {};
  for (const p of fmt.formatToParts(date)) {
    if (p.type !== "literal") parts[p.type] = p.value;
  }
  return parts;
}

function stamp(date = new Date()) {
  const p = manilaParts(date);
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

function stampWithSeconds(date = new Date()) {
  const p = manilaParts(date);
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}:${p.second}`;
}

function manilaDateOnly(date = new Date()) {
  const p = manilaParts(date);
  return `${p.year}-${p.month}-${p.day}`;
}

function manilaTimeOnly(date = new Date()) {
  const p = manilaParts(date);
  return `${p.hour}:${p.minute}:${p.second}`;
}

function money(n) {
  return new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 }).format(Number(n) || 0);
}
function needsAction(c) {
  const s = String(c || "").toLowerCase();
  return s.includes("unservice") || s.includes("disposal") || s.includes("repair") || s.includes("missing");
}

/** Canonical condition label (avoids Serviceable vs SERVICEABLE duplicates) */
/** Short item name for return slips (not full specs) */
function formatEndUserName(name) {
  const n = String(name || "").trim();
  if (!n) return DEFAULT_END_USER;
  // Normalize old inventory spellings to official title
  const low = n.toLowerCase().replace(/\s+/g, " ");
  if (low.includes("beth") && low.includes("concepcion")) return DEFAULT_END_USER;
  return n;
}

function formatEndUserBlock(name) {
  const display = formatEndUserName(name);
  const isDean = display === DEFAULT_END_USER || /beth.*concepcion|concepcion.*beth/i.test(display);
  if (isDean) {
    return `${escapeHtml(DEFAULT_END_USER)}<br/><span style="font-size:0.95em">${escapeHtml(DEFAULT_END_USER_TITLE)}</span>`;
  }
  return escapeHtml(display);
}

function basicDescription(it) {

  const article = String(it.article || "").trim();
  if (article) return article;
  const d = String(it.description || "").trim();
  if (!d) return "—";
  // first phrase only, max ~60 chars
  const cut = d.split(/[,;]/)[0].trim();
  return cut.length > 60 ? cut.slice(0, 57) + "…" : cut;
}

function normalizeCondition(c) {

  const raw = String(c || "").trim();
  if (!raw) return "Unspecified";
  const low = raw.toLowerCase();
  if (low === "serviceable") return "Serviceable";
  if (low.includes("unservice")) return "Unserviceable";
  if (low.includes("repair")) return "Under Repair";
  if (low.includes("disposal")) return "For Disposal";
  if (low.includes("missing")) return "Missing";
  if (low.includes("returned") && low.includes("supply")) return "Returned to Supply";
  if (low.includes("return to supply") || low === "returned to supply") return "Returned to Supply";
  return raw.replace(/\b\w/g, (ch) => ch.toUpperCase());
}
function escapeHtml(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function $(sel) { return document.querySelector(sel); }
/** Year from Property Number (e.g. 2023-05-02-0007-20-CICT → 2023) */
function yearFromPropertyNo(propertyNo) {
  const s = String(propertyNo || "").trim();
  const m = s.match(/^(19|20)\d{2}/);
  return m ? m[0] : "";
}

function yearOf(acquired) {
  const m = String(acquired || "").match(/(19|20)\d{2}/);
  return m ? m[0] : "";
}

/** Prefer Property Number year; fall back to Date Acquired only if needed */
function itemYear(it) {
  return yearFromPropertyNo(it && it.propertyNo) || yearOf(it && it.acquired) || "";
}

function itemAgeYears(itOrAcquired) {
  let y = "";
  if (itOrAcquired && typeof itOrAcquired === "object") y = itemYear(itOrAcquired);
  else y = yearOf(itOrAcquired);
  if (!y) return 0;
  const nowY = +manilaParts().year;
  return Math.max(0, nowY - Number(y));
}
function daysSince(updated) {
  // Treat stored stamps as Manila wall time
  const s = String(updated || "").trim();
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/);
  let t;
  if (m) {
    // Approximate: construct as UTC+8 equivalent
    t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4] - 8, +m[5]);
  } else {
    t = Date.parse(s.replace(" ", "T"));
  }
  if (!t) return 0;
  return Math.floor((Date.now() - t) / 86400000);
}
function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  return String(h);
}

/* ---------- state ---------- */
let items = [];
let audit = [];
let settings = { users: [], locations: DEFAULT_LOCATIONS.slice(), presets: [] };
let session = null; // { username, role }
let page = 1;
let selected = new Set();
let editingId = null;
let statusTargetId = null;
let photoDraft = "";
let countMarks = {};
let chartType, chartLoc, chartAge;
let pendingReplace = null; // { incoming, fileNames, comparison }
let applyingRemote = false;
let recycleBin = [];
let transfers = [];
let snapshots = [];
const HIGH_VALUE = 50000;
const AGING_YEARS = 10;
const DEFAULT_END_USER = "Dr. Ma. Beth S. Concepcion";
const DEFAULT_END_USER_TITLE = "Dean, CICT";

let cloud = { enabled: false, config: null, path: "cictPropertyTracker" };
let firebaseApp = null;
let cloudRef = null;
let cloudListener = null;
let cloudPushTimer = null;
let cloudConnected = false;
let lastCloudWriteAt = 0;

let liveChannel = null;
try {
  liveChannel = new BroadcastChannel("cict-property-live");
} catch {
  liveChannel = null;
}

function ensureMasterLocations() {
  const set = new Set(settings.locations || []);
  for (const loc of DEFAULT_LOCATIONS) set.add(loc);
  settings.locations = [...set].sort((a, b) => a.localeCompare(b));
}

function loadAll() {
  try {
    const raw = localStorage.getItem(KEYS.items);
    items = raw ? JSON.parse(raw) : structuredClone(SEED);
    if (!Array.isArray(items) || !items.length) items = structuredClone(SEED);
  } catch { items = structuredClone(SEED); }
  try {
    audit = JSON.parse(localStorage.getItem(KEYS.audit) || "[]");
    if (!Array.isArray(audit)) audit = [];
  } catch { audit = []; }
  try {
    const s = JSON.parse(localStorage.getItem(KEYS.settings) || "{}");
    settings = { ...settings, ...s };
    if (!Array.isArray(settings.locations) || !settings.locations.length) settings.locations = DEFAULT_LOCATIONS.slice();
    ensureMasterLocations();
    if (!Array.isArray(settings.presets)) settings.presets = [];
    if (!Array.isArray(settings.users)) settings.users = [];
    // migrate old PIN-only installs to a default admin if needed
    if (!settings.users.length && s.pinHash) {
      settings.users.push({ username: "admin", passHash: s.pinHash, role: "officer" });
    }
  } catch { /* keep defaults */ }
  try {
    countMarks = JSON.parse(localStorage.getItem(KEYS.count) || "{}");
  } catch { countMarks = {}; }
  try {
    const sess = sessionStorage.getItem(KEYS.session);
    session = sess ? JSON.parse(sess) : null;
    if (session && !settings.users.some((u) => u.username === session.username)) session = null;
  } catch { session = null; }
  try {
    recycleBin = JSON.parse(localStorage.getItem(KEYS.bin) || "[]");
    if (!Array.isArray(recycleBin)) recycleBin = [];
  } catch { recycleBin = []; }
  try {
    transfers = JSON.parse(localStorage.getItem(KEYS.transfers) || "[]");
    if (!Array.isArray(transfers)) transfers = [];
  } catch { transfers = []; }
  try {
    snapshots = JSON.parse(localStorage.getItem(KEYS.snapshots) || "[]");
    if (!Array.isArray(snapshots)) snapshots = [];
  } catch { snapshots = []; }
  try {
    const c = JSON.parse(localStorage.getItem(KEYS.cloud) || "{}");
    if (c && typeof c === "object") {
      cloud = {
        enabled: !!c.enabled,
        config: c.config || null,
        path: c.path || "cictPropertyTracker",
      };
    }
  } catch { /* keep defaults */ }
}

function persistCloudSettings() {
  localStorage.setItem(KEYS.cloud, JSON.stringify({
    enabled: cloud.enabled,
    config: cloud.config,
    path: cloud.path || "cictPropertyTracker",
  }));
}

function setCloudStatus(msg, mode) {
  const el = $("#cloud-status");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("ok", "err");
  if (mode === "ok") el.classList.add("ok");
  if (mode === "err") el.classList.add("err");
  const dot = $("#ready-cloud-dot");
  const txt = $("#ready-cloud-text");
  if (dot && txt) {
    if (mode === "ok") {
      dot.className = "ready-ok";
      txt.textContent = "Multi-PC cloud sync (connected)";
    } else {
      dot.className = "ready-warn";
      txt.textContent = "Multi-PC cloud sync";
    }
  }
}

function scheduleCloudPush(reason) {
  if (!cloud.enabled || !cloudConnected || applyingRemote) return;
  clearTimeout(cloudPushTimer);
  cloudPushTimer = setTimeout(() => pushToCloud(reason || "auto"), 600);
}

function pushToCloud(reason) {
  if (!cloudRef || !cloudConnected) {
    setCloudStatus("Cloud: not connected", "err");
    return Promise.resolve(false);
  }
  const payload = {
    items,
    audit: audit.slice(0, 500),
    settings: {
      locations: settings.locations,
      presets: settings.presets,
      // users stay mostly local for security; still sync roles list without raw focus on passwords
      users: settings.users,
    },
    updatedAt: stampWithSeconds(),
    updatedBy: isLoggedIn() ? session.username : "system",
    reason: reason || "push",
  };
  lastCloudWriteAt = Date.now();
  setCloudStatus("Cloud: uploading…", null);
  return cloudRef.set(payload).then(() => {
    setCloudStatus(`Cloud: synced · ${payload.updatedAt} PHT · ${items.length} lines`, "ok");
    setLiveStatus("live", manilaTimeOnly() + " PHT");
    return true;
  }).catch((err) => {
    console.error(err);
    setCloudStatus("Cloud error: " + (err.message || err), "err");
    queueCloudOp({ reason: reason || "auto" });
    return false;
  });
}

function applyCloudPayload(data, source) {
  if (!data || typeof data !== "object") return;
  applyingRemote = true;
  setLiveStatus("syncing", "cloud");
  try {
    if (Array.isArray(data.items)) items = data.items;
    if (Array.isArray(data.audit)) audit = data.audit;
    if (data.settings && typeof data.settings === "object") {
      if (Array.isArray(data.settings.locations)) settings.locations = data.settings.locations;
      if (Array.isArray(data.settings.presets)) settings.presets = data.settings.presets;
      if (Array.isArray(data.settings.users) && data.settings.users.length) settings.users = data.settings.users;
      persistSettings();
    }
    // persist local mirrors without re-broadcast storm
    localStorage.setItem(KEYS.items, JSON.stringify(items));
    localStorage.setItem(KEYS.audit, JSON.stringify(audit.slice(0, 2000)));
    touchLiveStamp();
    if (isLoggedIn()) renderAll();
    setCloudStatus(`Cloud: live · ${data.updatedAt || stamp()} · from ${source || data.updatedBy || "remote"}`, "ok");
    pushActivity(`Cloud sync · ${items.length} lines · ${data.updatedAt || ""} PHT`);
    pulseLiveUI();
  } finally {
    applyingRemote = false;
  }
}

function connectCloud() {
  disconnectCloud(false);
  if (!cloud.enabled || !cloud.config) {
    setCloudStatus("Cloud: off · local browser only", null);
    return;
  }
  if (typeof firebase === "undefined") {
    setCloudStatus("Cloud: Firebase SDK not loaded (need internet)", "err");
    return;
  }
  try {
    const cfg = { ...cloud.config };
    if (cfg.databaseURL) cfg.databaseURL = String(cfg.databaseURL).trim().replace(/\/$/, "");
    if (!cfg.databaseURL && cfg.projectId) {
      cfg.databaseURL = `https://${cfg.projectId}-default-rtdb.firebaseio.com`;
    }
    if (!cfg.databaseURL) {
      setCloudStatus("Cloud: databaseURL missing in config", "err");
      return;
    }
    if (!cfg.apiKey || !cfg.appId || !cfg.projectId) {
      setCloudStatus("Cloud: apiKey, appId, and projectId are required", "err");
      return;
    }

    // Tear down any previous Firebase app so a fixed config is applied
    const apps = (firebase.apps || []).slice();
    apps.forEach((a) => {
      try { a.delete(); } catch (e) { console.warn(e); }
    });

    firebaseApp = firebase.initializeApp(cfg);
    const db = firebase.database();
    const path = (cloud.path || "cictPropertyTracker").replace(/[.#$\[\]]/g, "_");
    cloudRef = db.ref(path);
    setCloudStatus("Cloud: connecting…", null);

    // Probe connection + permissions first (clearer errors than a silent hang)
    const connectedRef = db.ref(".info/connected");
    let settled = false;
    const failTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      setCloudStatus(
        "Cloud: timeout. Open Firebase → Realtime Database → Rules and set read/write to true, then Publish.",
        "err"
      );
    }, 10000);

    connectedRef.once("value").then((snap) => {
      // .info/connected may be false briefly; still try data read
      return cloudRef.once("value");
    }).then((snap) => {
      if (settled) return;
      settled = true;
      clearTimeout(failTimer);
      cloudConnected = true;
      const data = snap.val();
      if (!data) {
        if (items.length) {
          pushToCloud("seed").then((ok) => {
            if (ok) setCloudStatus(`Cloud: synced · seeded ${items.length} lines`, "ok");
          });
        } else {
          setCloudStatus("Cloud: connected (empty). Push after you have data.", "ok");
        }
      } else {
        applyCloudPayload(data, "cloud");
        setCloudStatus(`Cloud: synced · ${data.updatedAt || ""} PHT · ${(data.items || []).length} lines`, "ok");
      }
      // Ongoing live listener
      cloudListener = cloudRef.on("value", (s) => {
        const d = s.val();
        if (!d) return;
        if (Date.now() - lastCloudWriteAt < 1500 && d.updatedBy === (session && session.username)) {
          setCloudStatus(`Cloud: synced · ${d.updatedAt || ""} PHT · ${items.length} lines`, "ok");
          return;
        }
        applyCloudPayload(d, "another PC");
      }, (err) => {
        console.error(err);
        setCloudStatus("Cloud live error: " + (err.message || err.code || err), "err");
      });
    }).catch((err) => {
      if (settled) return;
      settled = true;
      clearTimeout(failTimer);
      cloudConnected = false;
      console.error(err);
      const code = err && (err.code || err.message) ? String(err.code || err.message) : String(err);
      if (/PERMISSION|permission|Denied/i.test(code)) {
        setCloudStatus("Cloud: PERMISSION_DENIED — set Rules read/write to true and Publish", "err");
      } else {
        setCloudStatus("Cloud error: " + code, "err");
      }
    });
  } catch (err) {
    console.error(err);
    setCloudStatus("Cloud setup error: " + (err.message || err), "err");
  }
}

function disconnectCloud(updateUi = true) {

  try {
    if (cloudRef && cloudListener) cloudRef.off("value", cloudListener);
  } catch { /* ignore */ }
  cloudListener = null;
  cloudRef = null;
  cloudConnected = false;
  try {
    if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length) {
      firebase.apps.slice().forEach((a) => {
        try { a.delete(); } catch (e) { /* ignore */ }
      });
    }
  } catch { /* ignore */ }
  firebaseApp = null;
  if (updateUi) setCloudStatus("Cloud: disconnected · local only", null);
}

function fillCloudForm() {
  const en = $("#cloud-enabled");
  const ta = $("#cloud-config");
  const path = $("#cloud-path");
  if (en) en.checked = !!cloud.enabled;
  if (ta) ta.value = cloud.config ? JSON.stringify(cloud.config, null, 2) : "";
  if (path) path.value = cloud.path || "cictPropertyTracker";
}


function persistBin() { localStorage.setItem(KEYS.bin, JSON.stringify(recycleBin.slice(0, 500))); }
function persistTransfers() { localStorage.setItem(KEYS.transfers, JSON.stringify(transfers.slice(0, 500))); }
function persistSnapshots() { localStorage.setItem(KEYS.snapshots, JSON.stringify(snapshots.slice(0, 60))); }

function setLiveStatus(mode, message) {
  const badge = $("#live-badge");
  const label = $("#live-label");
  const timeEl = $("#live-time");
  if (!badge) return;
  badge.classList.remove("syncing", "offline");
  if (mode === "syncing") badge.classList.add("syncing");
  if (mode === "offline") badge.classList.add("offline");
  if (label) label.textContent = mode === "offline" ? "OFFLINE" : mode === "syncing" ? "SYNC" : "LIVE";
  if (timeEl && message != null) timeEl.textContent = message;
}

function touchLiveStamp() {
  const t = stampWithSeconds();
  localStorage.setItem(KEYS.liveStamp, t);
  setLiveStatus("live", manilaTimeOnly() + " PHT");
  return t;
}

function broadcastLive(kind) {
  if (applyingRemote) return;
  const payload = { kind, at: Date.now(), by: session ? session.username : "system" };
  try {
    if (liveChannel) liveChannel.postMessage(payload);
  } catch { /* ignore */ }
  // storage event for other tabs (BroadcastChannel is same-origin tabs too, but storage is backup)
  try {
    localStorage.setItem("cict-property-live-ping", String(payload.at));
  } catch { /* ignore */ }
}

function persistItems() {
  localStorage.setItem(KEYS.items, JSON.stringify(items));
  const t = touchLiveStamp();
  broadcastLive("items");
  lastSeenPing = Number(localStorage.getItem("cict-property-live-ping") || 0);
  if (!applyingRemote) {
    pushActivity(`Saved live (Manila PHT) · ${items.length} lines · ${t}`);
    pulseLiveUI();
    scheduleCloudPush("items");
  }
}
function persistAudit() {
  localStorage.setItem(KEYS.audit, JSON.stringify(audit.slice(0, 2000)));
  if (!applyingRemote) broadcastLive("audit");
}
function persistSettings() {
  localStorage.setItem(KEYS.settings, JSON.stringify(settings));
  if (!applyingRemote) broadcastLive("settings");
}
function persistCount() {
  localStorage.setItem(KEYS.count, JSON.stringify(countMarks));
  if (!applyingRemote) broadcastLive("count");
}

function reloadFromStorage() {
  try {
    const raw = localStorage.getItem(KEYS.items);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) items = parsed;
    }
  } catch { /* keep memory */ }
  try {
    const a = JSON.parse(localStorage.getItem(KEYS.audit) || "[]");
    if (Array.isArray(a)) audit = a;
  } catch { /* keep */ }
  try {
    const s = JSON.parse(localStorage.getItem(KEYS.settings) || "{}");
    if (s && typeof s === "object") {
      settings = { ...settings, ...s };
      if (!Array.isArray(settings.users)) settings.users = [];
      if (!Array.isArray(settings.locations)) settings.locations = DEFAULT_LOCATIONS.slice();
      if (!Array.isArray(settings.presets)) settings.presets = [];
    }
  } catch { /* keep */ }
  try {
    countMarks = JSON.parse(localStorage.getItem(KEYS.count) || "{}") || {};
  } catch { countMarks = {}; }
}

function pushActivity(msg) {
  const el = $("#live-activity-text");
  const box = $("#live-activity");
  if (!el || !box) return;
  el.textContent = msg;
  box.classList.remove("flash");
  void box.offsetWidth;
  box.classList.add("flash");
}

function pulseLiveUI() {
  document.querySelectorAll(".kpi").forEach((k) => {
    k.classList.remove("live-pulse");
    void k.offsetWidth;
    k.classList.add("live-pulse");
  });
  const tw = document.querySelector(".table-wrap");
  if (tw) {
    tw.classList.remove("live-pulse");
    void tw.offsetWidth;
    tw.classList.add("live-pulse");
    setTimeout(() => tw.classList.remove("live-pulse"), 1000);
  }
}

function onLiveUpdate(kind, source) {
  if (!isLoggedIn()) return;
  applyingRemote = true;
  setLiveStatus("syncing", "…");
  try {
    const before = items.length;
    reloadFromStorage();
    renderAll();
    const t = localStorage.getItem(KEYS.liveStamp) || stampWithSeconds();
    setLiveStatus("live", manilaTimeOnly() + " PHT");
    const who = source || "another tab";
    pushActivity(`Live update (Manila) · ${kind || "data"} · ${items.length} lines (was ${before}) · via ${who} · ${t} PHT`);
    pulseLiveUI();
  } catch (err) {
    console.error(err);
    setLiveStatus("live", "updated");
    pushActivity("Live update received");
  } finally {
    applyingRemote = false;
  }
}

let lastSeenPing = 0;

function startLiveSync() {
  if (liveChannel) {
    liveChannel.onmessage = (ev) => {
      const data = ev.data || {};
      onLiveUpdate(data.kind || "sync", data.by ? `tab (${data.by})` : "tab");
    };
  }
  window.addEventListener("storage", (e) => {
    if (!e.key) return;
    if (e.key === KEYS.items || e.key === KEYS.audit || e.key === KEYS.settings || e.key === KEYS.count || e.key === "cict-property-live-ping") {
      onLiveUpdate(e.key === KEYS.items ? "items" : "sync", "storage event");
    }
  });
  // Polling fallback: pick up changes even if storage event is missed
  setInterval(() => {
    if (!isLoggedIn() || applyingRemote) return;
    try {
      const ping = Number(localStorage.getItem("cict-property-live-ping") || 0);
      if (ping && ping !== lastSeenPing) {
        // Ignore our own recent writes (within 300ms handled by applyingRemote mostly)
        lastSeenPing = ping;
        // Only pull if items snapshot differs in length or stamp
        const t = localStorage.getItem(KEYS.liveStamp) || "";
        const badgeT = ($("#live-time") && $("#live-time").textContent) || "";
        if (t && !badgeT.includes(t.slice(11))) {
          onLiveUpdate("poll", "live poll");
        }
      }
    } catch { /* ignore */ }
  }, 2000);

  // Live clock every second in Manila time
  setInterval(() => {
    if (!isLoggedIn()) return;
    setLiveStatus("live", manilaTimeOnly() + " PHT");
  }, 1000);
}

function pushItemHistory(item, action, detail) {
  if (!item) return item;
  const hist = Array.isArray(item.history) ? item.history.slice() : [];
  hist.unshift({
    when: stampWithSeconds(),
    by: currentUser(),
    action,
    detail: detail || "",
  });
  item.history = hist.slice(0, 40);
  return item;
}

function logAudit(action, detail) {
  audit.unshift({
    id: uid(),
    when: stamp(),
    action,
    detail: String(detail || "").slice(0, 400),
    by: isLoggedIn() ? `${currentUser()} (${session.role})` : "System",
  });
  if (audit.length > 2000) audit.length = 2000;
  persistAudit();
}

function isLoggedIn() { return !!(session && session.username); }
function roleOf() { return String((session && session.role) || "viewer").toLowerCase(); }
function isAdmin() { return isLoggedIn() && roleOf() === "admin"; }
/** Officer or Admin: full register power (import, delete, users, cloud push) */
function isOfficer() { return isLoggedIn() && (roleOf() === "officer" || roleOf() === "admin"); }
/** Encoder+: can change status/location and notes, not destructive import */
function canEditItems() { return isLoggedIn() && ["encoder", "officer", "admin"].includes(roleOf()); }
function currentUser() { return session ? session.username : "Guest"; }

function persistSession() {
  if (session) sessionStorage.setItem(KEYS.session, JSON.stringify(session));
  else sessionStorage.removeItem(KEYS.session);
}

function applyRoleUI() {
  const r = roleOf();
  document.body.classList.toggle("is-viewer", !canEditItems());
  document.body.classList.toggle("is-encoder", r === "encoder");
  document.body.classList.toggle("is-officer", isOfficer());
  document.body.classList.toggle("is-admin", isAdmin());
  const badge = $("#role-badge");
  const userBadge = $("#user-badge");
  const uname = isLoggedIn() ? String(session.username || "").toUpperCase() : "—";
  if (userBadge) userBadge.textContent = uname;
  const role = isLoggedIn() ? r.toUpperCase() : "VIEWER";
  badge.textContent = role;
  badge.classList.toggle("officer", role === "OFFICER" || role === "ENCODER");
  badge.classList.toggle("admin-role", role === "ADMIN");
}

function showLoginError(id, msg) {
  const el = $(id);
  if (!msg) { el.classList.add("hidden"); el.textContent = ""; return; }
  el.textContent = msg;
  el.classList.remove("hidden");
}

function hasUsers() {
  return Array.isArray(settings.users) && settings.users.length > 0;
}

function showAuthForm(which) {
  ["login-form", "setup-form", "forgot-form", "reset-form"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== which);
  });
}

function openLoginGate() {
  document.body.classList.add("locked");
  const setup = !hasUsers();
  showLoginError("#login-error", "");
  showLoginError("#setup-error", "");
  showLoginError("#forgot-error", "");
  showLoginError("#reset-error", "");
  if (setup) {
    showAuthForm("setup-form");
    $("#login-title").textContent = "Create admin account";
    $("#login-subtitle").textContent = "First-time setup: username, recovery email, and password for the property officer.";
  } else {
    showAuthForm("login-form");
    $("#login-title").textContent = "Sign in";
    $("#login-subtitle").textContent = "Enter your username and password to open the register.";
  }
}

function loadResetToken() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.reset) || "null");
  } catch {
    return null;
  }
}
function saveResetToken(tok) {
  if (tok) localStorage.setItem(KEYS.reset, JSON.stringify(tok));
  else localStorage.removeItem(KEYS.reset);
}
function makeResetCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}
function normalizeEmail(e) {
  return String(e || "").trim().toLowerCase();
}

function unlockApp() {
  document.body.classList.remove("locked");
  applyRoleUI();
  refresh();
  renderUsersList();
  fillMyEmailField();
}

function loginAs(username, password) {
  const user = settings.users.find((u) => u.username.toLowerCase() === username.toLowerCase());
  if (!user || user.passHash !== simpleHash(password)) return false;
  session = { username: user.username, role: user.role || "officer" };
  persistSession();
  logAudit("Login", user.username);
  return true;
}

function logout() {
  if (session) logAudit("Logout", session.username);
  session = null;
  persistSession();
  openLoginGate();
  showNotice("Signed out");
}

function renderUsersList() {
  const box = $("#users-list");
  if (!box) return;
  if (!settings.users.length) {
    box.innerHTML = `<p class="muted">No users yet.</p>`;
    return;
  }
  box.innerHTML = settings.users.map((u) => `
    <div class="user-row">
      <div>
        <strong>${escapeHtml(u.username)}</strong>
        <div class="meta">${escapeHtml(u.role || "officer")}${u.email ? " · " + escapeHtml(u.email) : " · no recovery email"}</div>
      </div>
      ${isOfficer() && u.username !== currentUser()
        ? `<button type="button" class="btn ghost btn-sm" data-del-user="${escapeHtml(u.username)}">Remove</button>`
        : `<span class="meta">${u.username === currentUser() ? "You" : ""}</span>`}
    </div>`).join("");
  box.querySelectorAll("[data-del-user]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isOfficer()) return;
      const name = btn.dataset.delUser;
      if (!confirm(`Remove user “${name}”?`)) return;
      settings.users = settings.users.filter((u) => u.username !== name);
      persistSettings();
      logAudit("Remove user", name);
      renderUsersList();
      showNotice(`Removed ${name}`);
    });
  });
}

/* ---------- helpers ---------- */
function nextPropertyNo(list) {
  const year = new Date().getFullYear();
  return `${year}-NEW-${String(list.length + 1).padStart(4, "0")}-20-CICT`;
}

function knownLocations() {
  const set = new Set(settings.locations);
  for (const it of items) if (it.location) set.add(it.location);
  return [...set].sort((a, b) => a.localeCompare(b));
}

function fillLocationControls() {
  const locs = knownLocations();
  const filter = $("#filter-location");
  const cur = filter.value || "All";
  filter.innerHTML = `<option value="All">All locations</option>` + locs.map((l) => `<option>${escapeHtml(l)}</option>`).join("");
  filter.value = [...filter.options].some((o) => o.value === cur) ? cur : "All";

  const bulkLoc = $("#bulk-location");
  if (bulkLoc) {
    const bcur = bulkLoc.value || "";
    bulkLoc.innerHTML = `<option value="">Set location…</option>` + locs.map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`).join("");
    if (bcur && [...bulkLoc.options].some((o) => o.value === bcur)) bulkLoc.value = bcur;
  }

  const years = [...new Set(items.map((i) => yearFromPropertyNo(i.propertyNo)).filter(Boolean))].sort().reverse();
  const fy = $("#filter-year");
  const ycur = fy.value || "All";
  fy.innerHTML = `<option value="All">All years (Property No.)</option>` +
    years.map((y) => `<option value="${y}">${y}</option>`).join("");
  fy.value = [...fy.options].some((o) => o.value === ycur) ? ycur : "All";

  const dl = $("#location-list");
  dl.innerHTML = locs.map((l) => `<option value="${escapeHtml(l)}"></option>`).join("");

  const cl = $("#count-location");
  const ccur = cl.value;
  cl.innerHTML = locs.map((l) => `<option>${escapeHtml(l)}</option>`).join("") || `<option value="">No locations</option>`;
  if (ccur && [...cl.options].some((o) => o.value === ccur)) cl.value = ccur;

  $("#locations-edit").value = settings.locations.join("\n");

  const preset = $("#filter-preset");
  const pcur = preset.value;
  preset.innerHTML = `<option value="">Saved filters…</option>` +
    settings.presets.map((p, i) => `<option value="${i}">${escapeHtml(p.name)}</option>`).join("");
  if (pcur) preset.value = pcur;
}


function dataQualityIssues() {
  const issues = [];
  const seen = new Map();
  let missingLoc = 0, missingProp = 0, zeroPpe = 0, noCond = 0;
  for (const it of items) {
    const p = (it.propertyNo || "").trim();
    if (p) {
      if (!seen.has(p)) seen.set(p, []);
      seen.get(p).push(it);
    } else missingProp += 1;
    if (!(it.location || "").trim()) missingLoc += 1;
    if (!(it.condition || "").trim()) noCond += 1;
    if ((it.type || "") === "PPE" && !(Number(it.value) > 0)) zeroPpe += 1;
  }
  const dupes = [...seen.entries()].filter(([, arr]) => arr.length > 1);
  if (dupes.length) issues.push({ kind: "duplicate", label: `${dupes.length} duplicate property no(s)`, count: dupes.length });
  if (missingProp) issues.push({ kind: "missing-prop", label: `${missingProp} line(s) without property number`, count: missingProp });
  if (missingLoc) issues.push({ kind: "missing-loc", label: `${missingLoc} line(s) without location`, count: missingLoc });
  if (zeroPpe) issues.push({ kind: "zero-ppe", label: `${zeroPpe} PPE with zero value`, count: zeroPpe });
  if (noCond) issues.push({ kind: "no-cond", label: `${noCond} without condition`, count: noCond });
  return issues;
}

function issLabel(k) {
  return ({
    duplicate: "Showing possible duplicate property numbers",
    "missing-loc": "Showing items with no location",
    "missing-prop": "Showing items with no property number",
    "zero-ppe": "Showing PPE with zero value",
    nocond: "Showing items with no condition",
  })[k] || "Filtered by data quality";
}

function renderDataQuality() {
  const box = $("#data-quality-list");
  if (!box) return;
  const issues = dataQualityIssues();
  if (!issues.length) {
    box.innerHTML = `<li class="compact-empty">No data-quality issues flagged.</li>`;
    return;
  }
  box.innerHTML = issues.map((iss) => `
    <li><button type="button" class="dq-item" data-dq="${iss.kind}">
      <strong>${escapeHtml(iss.label)}</strong>
      <span>Tap to filter / review</span>
    </button></li>`).join("");
  box.querySelectorAll("[data-dq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window._quickFilter = null;
      $("#filter-condition").value = "All";
      $("#filter-type").value = "All";
      $("#filter-location").value = "All";
      $("#filter-year").value = "All";
      $("#search").value = "";
      const k = btn.dataset.dq;
      if (k === "duplicate") window._quickFilter = "dupes";
      else if (k === "missing-loc") window._quickFilter = "noloc";
      else if (k === "missing-prop") window._quickFilter = "noprop";
      else if (k === "zero-ppe") { $("#filter-type").value = "PPE"; window._quickFilter = "zerovalue"; }
      else if (k === "no-cond") window._quickFilter = "nocond";
      setView("register");
      page = 1;
      renderTable();
      showNotice(issLabel(k));
    });
  });
}

function filteredItems() {
  const q = ($("#search").value || "").trim().toLowerCase();
  const type = $("#filter-type").value;
  const condition = $("#filter-condition").value;
  const location = $("#filter-location").value;
  const year = $("#filter-year").value;
  const quick = window._quickFilter || null;
  return items.filter((it) => {
    if (quick === "needs" && !needsAction(it.condition)) return false;
    if (quick === "dupes") {
      const p = (it.propertyNo || "").trim();
      if (!p) return false;
      if (items.filter((x) => (x.propertyNo || "").trim() === p).length < 2) return false;
    }
    if (quick === "noloc" && (it.location || "").trim()) return false;
    if (quick === "noprop" && (it.propertyNo || "").trim()) return false;
    if (quick === "zerovalue" && Number(it.value) > 0) return false;
    if (quick === "nocond" && (it.condition || "").trim()) return false;
    if (quick === "highvalue" && (Number(it.value) || 0) < HIGH_VALUE) return false;
    if (quick === "aging" && itemAgeYears(it) < AGING_YEARS) return false;
    if (type !== "All" && it.type !== type) return false;
    if (condition !== "All" && normalizeCondition(it.condition) !== normalizeCondition(condition)) return false;
    if (location !== "All" && it.location !== location) return false;
    if (year !== "All" && itemYear(it) !== year) return false;
    if (!q) return true;
    const hay = [it.article, it.propertyNo, it.oldNo, it.location, it.officer, it.description, it.remarks, it.condition, it.type]
      .join(" ").toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every((t) => hay.includes(t));
  });
}

function summarize(list) {
  const byType = {}, byCond = {}, byLoc = {}, byYear = {};
  let value = 0, qty = 0, flagged = 0;
  for (const it of list) {
    byType[it.type] = (byType[it.type] || 0) + 1;
    const cond = normalizeCondition(it.condition);
    byCond[cond] = (byCond[cond] || 0) + 1;
    const loc = it.location || "Unassigned";
    byLoc[loc] = (byLoc[loc] || 0) + 1;
    const y = itemYear(it) || "Unknown";
    byYear[y] = (byYear[y] || 0) + 1;
    value += Number(it.value) || 0;
    qty += Number(it.quantity) || 0;
    if (needsAction(it.condition)) flagged += 1;
  }
  return { count: list.length, value, qty, ok: list.length - flagged, flagged, byType, byCond, byLoc, byYear };
}

/* ---------- render ---------- */
function showNotice(msg) {
  const el = $("#notice");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showNotice._t);
  showNotice._t = setTimeout(() => el.classList.add("hidden"), 5000);
}

function renderReminders() {
  const stale = items.filter((i) => needsAction(i.condition) && daysSince(i.updated) >= STALE_DAYS);
  const box = $("#reminders");
  if (!stale.length) {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");
  box.textContent = `${stale.length} item(s) still marked for repair/disposal/missing for ${STALE_DAYS}+ days. Review on Dashboard or filter “Needs action”.`;
}

function renderKpis(s) {
  $("#kpi-count").textContent = s.count;
  $("#kpi-qty").textContent = `${s.qty} pieces on hand`;
  $("#kpi-value").textContent = money(s.value);
  $("#kpi-ok").textContent = s.ok;
  $("#kpi-ok-pct").textContent = `${s.count ? Math.round((s.ok / s.count) * 100) : 0}% of lines`;
  $("#kpi-flagged").textContent = s.flagged;
}

function renderConditionBars(s) {
  const box = $("#condition-bars");
  const entries = Object.entries(s.byCond).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    box.innerHTML = `<p class="compact-empty">No data</p>`;
    return;
  }
  box.innerHTML = entries.map(([name, lines]) => {
    const pct = s.count ? Math.max(4, (lines / s.count) * 100) : 0;
    return `<button type="button" class="cond-row" data-cond-filter="${escapeHtml(name)}" title="Filter register: ${escapeHtml(name)}">
      <div class="cond-row-top"><span>${escapeHtml(name)}</span><span>${lines}</span></div>
      <div class="cond-track"><div class="cond-fill ${needsAction(name) ? "alert" : ""}" style="width:${pct}%"></div></div>
    </button>`;
  }).join("");
  box.querySelectorAll("[data-cond-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window._quickFilter = null;
      const name = btn.dataset.condFilter;
      setView("register");
      // Map to filter option if exact match exists, else search
      const sel = $("#filter-condition");
      const opts = [...sel.options].map((o) => o.value);
      if (opts.includes(name)) sel.value = name;
      else {
        sel.value = "All";
        $("#search").value = name;
      }
      page = 1;
      renderTable();
      showNotice(`Filtered by condition: ${name}`);
    });
  });
}

function renderFlagged() {
  const list = $("#flagged-list");
  const flagged = items.filter((i) => needsAction(i.condition)).slice(0, 8);
  if (!flagged.length) {
    list.innerHTML = `<li class="compact-empty">Nothing flagged.</li>`;
    return;
  }
  list.innerHTML = flagged.map((i) => `
    <li><button type="button" data-open="${i.id}">
      <strong>${escapeHtml(i.article)}</strong>
      <span>${escapeHtml(i.condition)} · ${escapeHtml(i.location)} · ${escapeHtml(i.propertyNo)}</span>
    </button></li>`).join("");
  list.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openEditor(items.find((x) => x.id === btn.dataset.open)));
  });
}

function renderStale() {
  const list = $("#stale-list");
  const stale = items
    .filter((i) => needsAction(i.condition) && daysSince(i.updated) >= STALE_DAYS)
    .sort((a, b) => daysSince(b.updated) - daysSince(a.updated))
    .slice(0, 8);
  if (!stale.length) {
    list.innerHTML = `<li class="compact-empty">No stale follow-ups.</li>`;
    return;
  }
  list.innerHTML = stale.map((i) => `
    <li><button type="button" data-open="${i.id}">
      <strong>${escapeHtml(i.article)}</strong>
      <span>${daysSince(i.updated)} days · ${escapeHtml(i.condition)} · ${escapeHtml(i.propertyNo)}</span>
    </button></li>`).join("");
  list.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openEditor(items.find((x) => x.id === btn.dataset.open)));
  });
}

function renderCharts(s) {
  const typeLabels = Object.keys(s.byType);
  const typeData = Object.values(s.byType);
  const locEntries = Object.entries(s.byLoc).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const yearEntries = Object.entries(s.byYear).sort((a, b) => String(a[0]).localeCompare(String(b[0])));

  if (chartType) chartType.destroy();
  if (chartLoc) chartLoc.destroy();
  if (chartAge) chartAge.destroy();

  chartType = new Chart($("#chart-type"), {
    type: "bar",
    data: { labels: typeLabels, datasets: [{ data: typeData, backgroundColor: "#143044", borderRadius: 6 }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: "#e3dcd0" } } } },
  });
  chartLoc = new Chart($("#chart-loc"), {
    type: "bar",
    data: { labels: locEntries.map((e) => e[0]), datasets: [{ data: locEntries.map((e) => e[1]), backgroundColor: "#143044", borderRadius: 6 }] },
    options: { indexAxis: "y", plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: "#e3dcd0" } }, y: { grid: { display: false } } } },
  });
  chartAge = new Chart($("#chart-age"), {
    type: "bar",
    data: { labels: yearEntries.map((e) => e[0]), datasets: [{ data: yearEntries.map((e) => e[1]), backgroundColor: "#5e6a76", borderRadius: 6 }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: "#e3dcd0" } } } },
  });
}

function renderTable() {
  const rows = filteredItems();
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  if (page > totalPages) page = totalPages;
  const start = (page - 1) * PAGE_SIZE;
  const pageRows = rows.slice(start, start + PAGE_SIZE);

  $("#count-line").textContent = `Showing ${pageRows.length ? start + 1 : 0}–${start + pageRows.length} of ${rows.length} (filtered) · ${items.length} total`;

  const pager = $("#pager");
  pager.innerHTML = "";
  if (totalPages > 1) {
    const addBtn = (label, p, disabled = false) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      if (p === page) b.classList.add("active");
      b.disabled = disabled;
      b.addEventListener("click", () => { page = p; renderTable(); });
      pager.appendChild(b);
    };
    addBtn("Prev", Math.max(1, page - 1), page === 1);
    const windowStart = Math.max(1, page - 2);
    const windowEnd = Math.min(totalPages, windowStart + 4);
    for (let p = windowStart; p <= windowEnd; p++) addBtn(String(p), p);
    addBtn("Next", Math.min(totalPages, page + 1), page === totalPages);
    const info = document.createElement("span");
    info.textContent = `Page ${page}/${totalPages}`;
    pager.appendChild(info);
  }

  const tbody = $("#table-body");
  if (!pageRows.length) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:2rem;color:var(--muted)">No matching items.</td></tr>`;
    updateBulkBar();
    return;
  }

  tbody.innerHTML = pageRows.map((it) => `
    <tr>
      <td class="encoder-only"><input type="checkbox" class="row-check" data-id="${it.id}" ${selected.has(it.id) ? "checked" : ""} /></td>
      <td>
        <span class="item-name">${escapeHtml(it.article)}</span>
        <span class="item-sub">${escapeHtml(it.officer || "")}</span>
        ${it.photo ? `<img class="thumb" src="${it.photo}" alt="" />` : ""}
      </td>
      <td style="font-size:0.8rem">${escapeHtml(it.propertyNo)}</td>
      <td style="font-size:0.8rem">${escapeHtml(it.type)}</td>
      <td>${it.quantity}</td>
      <td>${escapeHtml(it.location)}</td>
      <td><span class="badge ${needsAction(it.condition) ? "alert" : ""}">${escapeHtml(it.condition || "—")}</span></td>
      <td>${money(it.value)}</td>
      <td class="actions-cell">
        <button type="button" class="btn-sm primary btn" data-view="${it.id}">View</button>
        <button type="button" class="btn-sm ghost btn" data-qr="${it.id}">QR</button>
        <button type="button" class="btn-sm ghost btn encoder-only" data-status="${it.id}">Change status</button>
      </td>
    </tr>`).join("");

  tbody.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => openEditor(items.find((x) => x.id === btn.dataset.view)));
  });
  tbody.querySelectorAll("[data-qr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const it = items.find((x) => x.id === btn.dataset.qr);
      if (it) openEditor(it);
    });
  });
  tbody.querySelectorAll("[data-status]").forEach((btn) => {
    btn.addEventListener("click", () => openStatusPicker(btn.dataset.status));
  });
  tbody.querySelectorAll(".row-check").forEach((cb) => {
    cb.addEventListener("change", () => {
      if (cb.checked) selected.add(cb.dataset.id);
      else selected.delete(cb.dataset.id);
      updateBulkBar();
    });
  });
  updateBulkBar();
  applyRoleUI();
}

function updateBulkBar() {
  const bar = $("#bulk-bar");
  const n = selected.size;
  if (!n) {
    bar.classList.add("hidden");
    return;
  }
  bar.classList.remove("hidden");
  $("#bulk-count").textContent = `${n} selected`;
}

function renderAudit() {
  const body = $("#audit-body");
  if (!audit.length) {
    body.innerHTML = `<tr><td colspan="4" class="muted" style="padding:1rem">No audit entries yet.</td></tr>`;
    return;
  }
  body.innerHTML = audit.slice(0, 300).map((a) => `
    <tr>
      <td style="white-space:nowrap;font-size:0.8rem">${escapeHtml(a.when)}</td>
      <td>${escapeHtml(a.action)}</td>
      <td>${escapeHtml(a.detail)}</td>
      <td>${escapeHtml(a.by)}</td>
    </tr>`).join("");
}

function renderCountList() {
  const loc = $("#count-location").value;
  const list = items.filter((i) => i.location === loc);
  const box = $("#count-list");
  if (!list.length) {
    box.innerHTML = `<p class="muted">No items at this location.</p>`;
    return;
  }
  box.innerHTML = list.map((it) => {
    const mark = countMarks[it.id] || "";
    return `<div class="count-item">
      <div>
        <strong>${escapeHtml(it.article)}</strong>
        <div class="item-sub">${escapeHtml(it.propertyNo)} · ${escapeHtml(it.condition)}</div>
      </div>
      <div class="count-marks">
        <button type="button" data-mark="${it.id}" data-val="found" class="${mark === "found" ? "on-found" : ""}">Found</button>
        <button type="button" data-mark="${it.id}" data-val="missing" class="${mark === "missing" ? "on-missing" : ""}">Missing</button>
        <button type="button" data-mark="${it.id}" data-val="damaged" class="${mark === "damaged" ? "on-damaged" : ""}">Damaged</button>
      </div>
    </div>`;
  }).join("");
  box.querySelectorAll("[data-mark]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.mark;
      const val = btn.dataset.val;
      if (countMarks[id] === val) delete countMarks[id];
      else countMarks[id] = val;
      persistCount();
      renderCountList();
    });
  });
}


function renderAlerts() {
  const high = items.filter((i) => (Number(i.value) || 0) >= HIGH_VALUE);
  const aging = items.filter((i) => itemAgeYears(i) >= AGING_YEARS);
  const stale = items.filter((i) => needsAction(i.condition) && daysSince(i.updated) >= STALE_DAYS);
  const elH = $("#alert-high-count");
  if (!elH) return;
  elH.textContent = high.length;
  $("#alert-high-sum").textContent = money(high.reduce((s, i) => s + (Number(i.value) || 0), 0));
  $("#alert-age-count").textContent = aging.length;
  $("#alert-stale-count").textContent = stale.length;
  const last = localStorage.getItem(KEYS.lastBackup) || "Never";
  $("#alert-backup").textContent = last === "Never" ? "Never" : last.slice(0, 10);
  $("#alert-backup-hint").textContent = last === "Never" ? "Create a backup under Tools" : `Last backup ${last} PHT`;
  const bc = $("#bin-count");
  if (bc) bc.textContent = String(recycleBin.length);
}

function renderSnapshots() {
  const list = $("#snapshot-list");
  if (!list) return;
  if (!snapshots.length) {
    list.innerHTML = `<li class="muted" style="padding:0.5rem 0">No snapshots yet. Use “Save monthly snapshot”.</li>`;
    return;
  }
  list.innerHTML = snapshots.slice(0, 8).map((s) => `
    <li style="padding:0.5rem 0;border-top:1px solid var(--line)">
      <strong>${escapeHtml(s.label)}</strong>
      <span style="display:block;font-size:0.75rem;color:var(--muted)">${s.count} lines · ${money(s.value)} · ${escapeHtml(s.when)} PHT</span>
    </li>`).join("");
}

function renderTransfers() {
  const list = $("#transfer-list");
  if (!list) return;
  if (!transfers.length) {
    list.innerHTML = `<li class="muted" style="padding:0.5rem 0">No transfers recorded yet.</li>`;
    return;
  }
  list.innerHTML = transfers.slice(0, 8).map((t) => `
    <li style="padding:0.5rem 0;border-top:1px solid var(--line)">
      <strong>${escapeHtml(t.article)}</strong>
      <span style="display:block;font-size:0.75rem;color:var(--muted)">${escapeHtml(t.fromLoc)} → ${escapeHtml(t.toLoc)} · ${escapeHtml(t.when)} PHT</span>
    </li>`).join("");
}

function renderBin() {
  const body = $("#bin-body");
  if (!body) return;
  if (!recycleBin.length) {
    body.innerHTML = `<tr><td colspan="4" class="muted">Bin is empty.</td></tr>`;
    return;
  }
  body.innerHTML = recycleBin.map((it) => `
    <tr>
      <td>${escapeHtml(it.article)}</td>
      <td style="font-size:0.8rem">${escapeHtml(it.propertyNo)}</td>
      <td style="font-size:0.8rem">${escapeHtml(it.removedAt || "")}</td>
      <td><button type="button" class="btn ghost btn-sm" data-restore="${it.id}">Restore</button></td>
    </tr>`).join("");
  body.querySelectorAll("[data-restore]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.restore;
      const row = recycleBin.find((x) => x.id === id);
      if (!row) return;
      recycleBin = recycleBin.filter((x) => x.id !== id);
      const { removedAt, ...rest } = row;
      items.unshift({ ...rest, updated: stamp() });
      persistBin();
      logAudit("Restore from bin", row.propertyNo || row.article);
      refresh();
      renderBin();
      showNotice("Item restored");
    });
  });
}


function unserviceableItems() {
  return items.filter((it) => normalizeCondition(it.condition) === "Unserviceable");
}


function highValueUnserviceableItems() {
  return items.filter((it) => {
    if (normalizeCondition(it.condition) !== "Unserviceable") return false;
    return (Number(it.value) || 0) >= HIGH_VALUE;
  });
}

function openPrsModal() {
  if (!isOfficer()) {
    showNotice("Officer role required for Property Return Slip");
    return;
  }
  const list = highValueUnserviceableItems();
  const body = $("#prs-body");
  if (!list.length) {
    body.innerHTML = `<tr><td colspan="6" class="muted">No unserviceable items with unit value ≥ ₱50,000.</td></tr>`;
  } else {
    body.innerHTML = list.map((it) => {
      const checked = selected.has(it.id) ? "checked" : "";
      return `<tr>
        <td><input type="checkbox" class="prs-check" data-id="${it.id}" ${checked} /></td>
        <td>${escapeHtml(it.article)}</td>
        <td style="font-size:0.8rem">${escapeHtml(it.propertyNo)}</td>
        <td>${money(it.value)}</td>
        <td>${escapeHtml(it.quantity)}</td>
        <td><span class="pill bad">${escapeHtml(it.condition)}</span></td>
      </tr>`;
    }).join("");
  }
  updatePrsCount();
  body.querySelectorAll(".prs-check").forEach((cb) => cb.addEventListener("change", updatePrsCount));
  if (!$("#prs-by").value) $("#prs-by").value = DEFAULT_END_USER;
  else $("#prs-by").value = formatEndUserName($("#prs-by").value);
  $("#prs-modal").classList.remove("hidden");
}

function updatePrsCount() {
  const n = document.querySelectorAll(".prs-check:checked").length;
  const el = $("#prs-count");
  if (el) el.textContent = `${n} selected`;
}

function selectedPrsItems() {
  const ids = [...document.querySelectorAll(".prs-check:checked")].map((cb) => cb.dataset.id);
  return items.filter((it) => ids.includes(it.id));
}

function printPropertyReturnSlip(rows) {
  if (!rows.length) {
    showNotice("Select at least one unserviceable item ≥ ₱50,000");
    return;
  }
  const office = ($("#prs-office").value || "CICT Computer Laboratory").trim();
  const prsNo = ($("#prs-no").value || "").trim();
  const purpose = ($("#prs-purpose").value || "Disposal").trim();
  const returnedBy = ($("#prs-by").value || "").trim();
  const receivedBy = ($("#prs-received").value || "BASILIA G. GALVAN").trim();
  const p = manilaParts();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const longDate = `${months[Number(p.month) - 1] || p.month} ${Number(p.day)}, ${p.year}`;

  const purposes = ["Disposal", "Repair", "Returned to Stock", "Others"];
  const purposeLine = purposes.map((x) => {
    const mark = x === purpose ? "☑" : "☐";
    return `${mark} ${x}`;
  }).join(" &nbsp;&nbsp; ");

  const minRows = Math.max(rows.length, 14);
  const dataRows = [];
  let grand = 0;
  for (let i = 0; i < minRows; i++) {
    const it = rows[i];
    if (it) {
      const qty = Number(it.quantity) || 1;
      const unitVal = Number(it.value) || 0;
      const total = qty * unitVal;
      grand += total;
      dataRows.push(`<tr>
        <td style="text-align:center">${escapeHtml(String(qty))}</td>
        <td style="text-align:center">${escapeHtml(it.unit || "unit")}</td>
        <td>${escapeHtml(basicDescription(it))}</td>
        <td>${escapeHtml(it.propertyNo || "")}</td>
        <td style="text-align:center">${escapeHtml(it.acquired || "")}</td>
        <td style="text-align:right">${unitVal ? unitVal.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : ""}</td>
        <td style="text-align:right">${total ? total.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : ""}</td>
      </tr>`);
    } else {
      dataRows.push(`<tr><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`);
    }
  }

  const root = $("#print-root");
  root.innerHTML = `
    <div class="prs-slip">
      <table style="width:100%;border-collapse:collapse;margin-bottom:6px">
        <tr>
          <td style="width:18%;border:1px solid #000;text-align:center;padding:4px;font-size:9px">WVSU<br/>Logo</td>
          <td style="border:1px solid #000;text-align:center;padding:6px">
            <strong>WEST VISAYAS STATE UNIVERSITY</strong><br/>
            <strong style="font-size:13px">PROPERTY RETURN SLIP</strong>
          </td>
          <td style="width:32%;padding:0;border:1px solid #000">
            <table class="doc-meta" style="width:100%;border-collapse:collapse">
              <tr><td>Document No.</td><td>WVSU-SPM-SOI-04-F01</td></tr>
              <tr><td>Issue No.</td><td>1</td></tr>
              <tr><td>Revision No.</td><td>1</td></tr>
              <tr><td>Date of Effectivity</td><td>June 24, 2024</td></tr>
              <tr><td>Issued by</td><td>SPMU</td></tr>
              <tr><td>Page No.</td><td>Page 1 of 1</td></tr>
            </table>
          </td>
        </tr>
      </table>
      <p style="margin:4px 0"><strong>Name of Office:</strong> ${escapeHtml(office)}
        &nbsp;&nbsp;&nbsp;<strong>PRS No.:</strong> ${escapeHtml(prsNo || "____________")}</p>
      <p class="purpose"><strong>Purpose:</strong> ${purposeLine}</p>
      <p style="margin:2px 0 6px;font-size:9px"><strong>Date:</strong> ${escapeHtml(longDate)}</p>
      <table class="grid">
        <thead>
          <tr>
            <th>Qty.</th>
            <th>Unit</th>
            <th>Description</th>
            <th>Property Number</th>
            <th>Date Acquired</th>
            <th>Unit Value</th>
            <th>Total Value</th>
          </tr>
        </thead>
        <tbody>
          ${dataRows.join("")}
          <tr>
            <td colspan="6" style="text-align:right"><strong>Total</strong></td>
            <td style="text-align:right"><strong>${grand.toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></td>
          </tr>
        </tbody>
      </table>
      <p style="text-align:center;margin:10px 0 4px"><strong>CERTIFICATION</strong></p>
      <table class="cert">
        <tr>
          <td>
            <p>I HEREBY CERTIFY that I have this ____ day of __________ RETURNED TO:</p>
            <p style="margin-top:28px;text-align:center">_______________________________<br/>
            (Name of Head of Supply and Property Management Unit)<br/>
            the items / articles described above</p>
            <p style="margin-top:24px;text-align:center">_______________________________<br/>
            (Name and Signature of End-User)<br/>
            <strong>${formatEndUserBlock(returnedBy)}</strong></p>
          </td>
          <td>
            <p>I HEREBY CERTIFY that this ____ day of __________ RECEIVED FROM:</p>
            <p style="margin-top:28px;text-align:center">_______________________________<br/>
            (Name of End-User)<br/>
            <strong>${formatEndUserBlock(returnedBy)}</strong><br/>
            the items / articles described above</p>
            <p style="margin-top:24px;text-align:center">_______________________________<br/>
            (Name and Signature of Head of Supply and Property Management Unit)<br/>
            <strong>${escapeHtml(receivedBy)}</strong></p>
          </td>
        </tr>
      </table>
    </div>`;
  window.print();

  if ($("#prs-mark") && $("#prs-mark").checked) {
    const ids = new Set(rows.map((r) => r.id));
    items = items.map((it) => {
      if (!ids.has(it.id)) return it;
      return {
        ...it,
        condition: "Returned to Supply",
        updated: stamp(),
        remarks: [it.remarks, `PRS ${prsNo || "n/a"} ${purpose} ` + stamp()].filter(Boolean).join(" · "),
      };
    });
    logAudit("Property Return Slip ≥50k", `${rows.length} item(s) · ${purpose} · PRS ${prsNo || "n/a"}`);
    refresh();
    showNotice(`${rows.length} high-value item(s) marked Returned to Supply`);
  } else {
    showNotice("Property Return Slip sent to printer");
  }
  $("#prs-modal").classList.add("hidden");
}

function openReturnModal() {
  if (!isOfficer()) {
    showNotice("Officer role required for return to supply");
    return;
  }
  const list = unserviceableItems();
  const body = $("#return-body");
  if (!list.length) {
    body.innerHTML = `<tr><td colspan="6" class="muted">No unserviceable items in the register.</td></tr>`;
  } else {
    // Pre-check rows that are already selected in register, else none
    body.innerHTML = list.map((it) => {
      const checked = selected.has(it.id) ? "checked" : "";
      return `<tr>
        <td><input type="checkbox" class="return-check" data-id="${it.id}" ${checked} /></td>
        <td>${escapeHtml(it.article)}</td>
        <td style="font-size:0.8rem">${escapeHtml(it.propertyNo)}</td>
        <td>${escapeHtml(it.quantity)}</td>
        <td style="font-size:0.8rem">${escapeHtml(it.location)}</td>
        <td><span class="pill bad">${escapeHtml(it.condition)}</span></td>
      </tr>`;
    }).join("");
  }
  updateReturnCount();
  body.querySelectorAll(".return-check").forEach((cb) => {
    cb.addEventListener("change", updateReturnCount);
  });
  // default returned by from first selected officer or blank
  if (!$("#return-by").value) {
    $("#return-by").value = DEFAULT_END_USER;
  } else {
    $("#return-by").value = formatEndUserName($("#return-by").value);
  }

  $("#return-modal").classList.remove("hidden");
}

function updateReturnCount() {
  const n = document.querySelectorAll(".return-check:checked").length;
  const el = $("#return-count");
  if (el) el.textContent = `${n} selected`;
}

function selectedReturnItems() {
  const ids = [...document.querySelectorAll(".return-check:checked")].map((cb) => cb.dataset.id);
  return items.filter((it) => ids.includes(it.id));
}

function printReturnSlip(rows) {
  if (!rows.length) {
    showNotice("Select at least one unserviceable item");
    return;
  }
  const office = ($("#return-office").value || "CICT Computer Laboratory").trim();
  const rrsp = ($("#return-rrsp").value || "").trim();
  const returnedBy = ($("#return-by").value || "").trim();
  const receivedBy = ($("#return-received").value || "BASILIA G. GALVAN").trim();
  const dateStr = manilaDateOnly();
  // format nicer date
  const p = manilaParts();
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const longDate = `${months[Number(p.month) - 1] || p.month} ${Number(p.day)}, ${p.year}`;

  // blank rows so form looks official
  const minRows = Math.max(rows.length, 12);
  const dataRows = [];
  for (let i = 0; i < minRows; i++) {
    const it = rows[i];
    if (it) {
      dataRows.push(`<tr>
        <td>${escapeHtml(it.article || "")}</td>
        <td>${escapeHtml(basicDescription(it))}</td>
        <td style="text-align:center">${escapeHtml(it.quantity || "1")}</td>
        <td>${escapeHtml(it.propertyNo || "")}</td>
        <td>${escapeHtml(it.oldNo || "")}</td>
        <td>${formatEndUserBlock(it.officer || returnedBy)}</td>
        <td>${escapeHtml(remarksForCondition(it.remarks, it.condition) || (normalizeCondition(it.condition) === "Unserviceable" ? "Unserviceable" : ""))}</td>
      </tr>`);
    } else {
      dataRows.push(`<tr>
        <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      </tr>`);
    }
  }

  const root = $("#print-root");
  root.innerHTML = `
    <div class="return-slip">
      <p class="annex">Annex A.6</p>
      <h1>Receipt of Returned Semi-Expandable Property</h1>
      <table class="meta">
        <tr>
          <td><strong>Entity Name:</strong> WEST VISAYAS STATE UNIVERSITY — MAIN</td>
          <td style="text-align:right"><strong>Date:</strong> ${escapeHtml(longDate)}</td>
        </tr>
        <tr>
          <td><strong>Office/College:</strong> ${escapeHtml(office)}</td>
          <td style="text-align:right"><strong>RRSP No.:</strong> ${escapeHtml(rrsp || "____________")}</td>
        </tr>
      </table>
      <p style="text-align:center;margin:6px 0 8px"><em>This is to acknowledge receipt of the returned Semi-expandable Property</em></p>
      <table>
        <thead>
          <tr>
            <th>Article</th>
            <th>Item Description</th>
            <th>Qty</th>
            <th>Property Number</th>
            <th>ICS No.</th>
            <th>End-User</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          ${dataRows.join("")}
        </tbody>
      </table>
      <table class="sign">
        <tr>
          <td>
            <p><strong>Returned by:</strong></p>
            <div class="line"></div>
            <p><strong>${formatEndUserBlock(returnedBy)}</strong><br/>End-User<br/>Date: __________</p>
          </td>
          <td>
            <p><strong>Received by:</strong></p>
            <div class="line"></div>
            <p>${escapeHtml(receivedBy)}<br/>Head-Supply and Property Management Unit<br/>Date: __________</p>
          </td>
        </tr>
      </table>
    </div>`;
  window.print();

  if ($("#return-mark") && $("#return-mark").checked) {
    const ids = new Set(rows.map((r) => r.id));
    items = items.map((it) => {
      if (!ids.has(it.id)) return it;
      return {
        ...it,
        condition: "Returned to Supply",
        updated: stamp(),
        remarks: [it.remarks, "Returned to Supply " + stamp()].filter(Boolean).join(" · "),
      };
    });
    logAudit("Return to Supply", `${rows.length} item(s) · RRSP ${rrsp || "n/a"}`);
    refresh();
    showNotice(`${rows.length} item(s) marked Returned to Supply`);
  } else {
    showNotice("Return slip sent to printer");
  }
  if (confirm("Open email draft to Supply Office with return summary?")) {
    const sub = encodeURIComponent("CICT Return slip (Annex A.6) · " + (rrsp || stamp()));
    const body = encodeURIComponent(
      `Good day,\n\nPlease find return of ${rows.length} item(s) from ${office}.\nRRSP: ${rrsp || "n/a"}\nReturned by: ${returnedBy}\n\nItems:\n` +
      rows.map((r) => `- ${r.article} | ${r.propertyNo} | ${basicDescription(r)}`).join("\n") +
      `\n\nGenerated ${stampWithSeconds()} PHT\n`
    );
    location.href = `mailto:?subject=${sub}&body=${body}`;
  }
  $("#return-modal").classList.add("hidden");
}

function printGroupedReport(groupBy) {
  const map = {};
  for (const it of items) {
    const key = (groupBy === "officer" ? it.officer : it.location) || "Unassigned";
    if (!map[key]) map[key] = [];
    map[key].push(it);
  }
  const keys = Object.keys(map).sort((a, b) => a.localeCompare(b));
  const root = $("#print-root");
  root.innerHTML = `
    <h1>CICT Property Report by ${groupBy === "officer" ? "Accountable Officer" : "Location"}</h1>
    <p>Printed ${stampWithSeconds()} PHT · ${items.length} total lines</p>
    ${keys.map((k) => {
      const rows = map[k];
      const val = rows.reduce((s, i) => s + (Number(i.value) || 0), 0);
      return `<h2 style="margin:14px 0 6px;font-size:14px">${escapeHtml(k)} (${rows.length}) · ${money(val)}</h2>
      <table><thead><tr><th>Item</th><th>Property No.</th><th>Class</th><th>Qty</th><th>Condition</th><th>Value</th></tr></thead>
      <tbody>${rows.map((it) => `<tr>
        <td>${escapeHtml(it.article)}</td><td>${escapeHtml(it.propertyNo)}</td><td>${escapeHtml(it.type)}</td>
        <td>${it.quantity}</td><td>${escapeHtml(it.condition)}</td><td>${money(it.value)}</td>
      </tr>`).join("")}</tbody></table>`;
    }).join("")}`;
  window.print();
}

function renderAll() {
  fillLocationControls();
  const s = summarize(items);
  renderKpis(s);
  renderConditionBars(s);
  renderDataQuality();
  renderFlagged();
  renderStale();
  renderCharts(s);
  renderTable();
  renderAudit();
  renderReminders();
  renderAlerts();
  renderSnapshots();
  renderTransfers();
  applyRoleUI();
  if (!$("#view-count").classList.contains("hidden")) renderCountList();
  setLiveStatus("live", manilaTimeOnly() + " PHT");
}

function refresh() {
  if (!applyingRemote) {
    try {
      persistItems();
    } catch (err) {
      setLiveStatus("offline", "save failed");
      showNotice("Could not save live data: " + (err.message || err));
    }
  }
  renderAll();
}

/* ---------- editor / status ---------- */
function openEditor(item) {
  const isNew = !item;
  editingId = isNew ? null : item.id;
  const form = $("#item-form");
  $("#modal-title").textContent = isNew ? "Add to the register" : (isOfficer() ? "Update record" : "View record");
  $("#btn-delete").classList.toggle("hidden", isNew || !isOfficer());
  $("#btn-save-item").classList.toggle("hidden", !canEditItems());
  const blank = {
    article: "", type: "PPE", propertyNo: "", oldNo: "", description: "",
    quantity: 1, value: 0, acquired: manilaDateOnly(),
    unit: "unit", location: "", building: "CICT Building", condition: "Serviceable",
    officer: DEFAULT_END_USER, fund: "164", supplier: "", remarks: "",
  };
  const data = item || blank;
  photoDraft = item?.photo || "";
  for (const el of form.elements) {
    if (!el.name) continue;
    if (data[el.name] != null) el.value = data[el.name];
  }
  const prev = $("#photo-preview");
  if (photoDraft) {
    prev.src = photoDraft;
    prev.classList.remove("hidden");
  } else {
    prev.classList.add("hidden");
    prev.removeAttribute("src");
  }
  $("#photo-input").value = "";
  // lock fields for viewer
  [...form.elements].forEach((el) => {
    if (el.closest(".modal-actions")) return;
    if (el.id === "btn-clear-photo" || el.id === "photo-input") return;
    el.disabled = !canEditItems() && !isNew;
  });
  renderItemQr(data);
  renderItemHistory(data);
  $("#modal").classList.remove("hidden");
}

function renderItemHistory(data) {
  const box = $("#item-history");
  if (!box) return;
  const hist = Array.isArray(data.history) ? data.history : [];
  // also related transfers
  const xfers = transfers.filter((t) => t.itemId === data.id || (data.propertyNo && t.propertyNo === data.propertyNo)).slice(0, 10);
  if (!hist.length && !xfers.length) {
    box.innerHTML = `<p class="muted compact-empty">No history yet for this item.</p>`;
    return;
  }
  const rows = hist.map((h) => `
    <div class="hist-row">
      <strong>${escapeHtml(h.action)}</strong>
      <span>${escapeHtml(h.detail || "")}</span>
      <span class="hist-meta">${escapeHtml(h.when || "")} · ${escapeHtml(h.by || "")}</span>
    </div>`).join("");
  const xrows = xfers.map((t) => `
    <div class="hist-row">
      <strong>Transfer</strong>
      <span>${escapeHtml(t.fromLoc)} → ${escapeHtml(t.toLoc)}</span>
      <span class="hist-meta">${escapeHtml(t.when || "")} · ${escapeHtml(t.by || "")}</span>
    </div>`).join("");
  box.innerHTML = rows + xrows;
}

function renderItemQr(data) {
  const box = $("#qr-box");
  const host = $("#qr-code");
  const cap = $("#qr-caption");
  if (!box || !host) return;
  host.innerHTML = "";
  const prop = (data && data.propertyNo) ? String(data.propertyNo).trim() : "";
  if (!prop || typeof QRCode === "undefined") {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");
  // Payload: property identity for quick lookup / stickers
  const payload = [
    "CICT Property Tracker",
    `Property No: ${prop}`,
    data.article ? `Item: ${data.article}` : "",
    data.location ? `Location: ${data.location}` : "",
    data.condition ? `Condition: ${data.condition}` : "",
  ].filter(Boolean).join("\n");
  try {
    new QRCode(host, {
      text: payload,
      width: 140,
      height: 140,
      correctLevel: QRCode.CorrectLevel.M,
    });
  } catch (err) {
    console.error(err);
    box.classList.add("hidden");
    return;
  }
  cap.textContent = prop;
  window._lastQrPayload = payload;
  window._lastQrProp = prop;
}

function closeEditor() {
  $("#modal").classList.add("hidden");
  editingId = null;
  photoDraft = "";
}

function openStatusPicker(id) {
  if (!canEditItems()) {
    showNotice("Encoder or Officer role required to change status/location");
    return;
  }
  const item = items.find((x) => x.id === id);
  if (!item) return;
  statusTargetId = id;
  $("#status-item-name").textContent = item.article;
  $("#status-item-prop").textContent = item.propertyNo || "";
  const current = normalizeCondition(item.condition);
  document.querySelectorAll(".status-choice").forEach((btn) => {
    btn.classList.toggle("active", normalizeCondition(btn.dataset.condition) === current);
  });
  // Fill location choices from master list + current if missing
  const locBox = $("#location-choices");
  if (locBox) {
    const locs = [...new Set([...(settings.locations || DEFAULT_LOCATIONS), item.location].filter(Boolean))];
    locs.sort((a, b) => a.localeCompare(b));
    locBox.innerHTML = locs.map((loc) => {
      const active = loc === item.location ? "active" : "";
      return `<button type="button" class="status-choice location-choice ${active}" data-location="${escapeHtml(loc)}">${escapeHtml(loc)}</button>`;
    }).join("");
    locBox.querySelectorAll(".location-choice").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!statusTargetId) return;
        changeLocation(statusTargetId, btn.dataset.location);
      });
    });
  }
  const curLoc = $("#status-current-location");
  if (curLoc) curLoc.textContent = item.location ? `Current location: ${item.location}` : "Current location: —";
  $("#status-modal").classList.remove("hidden");
}

function closeStatusPicker() {
  $("#status-modal").classList.add("hidden");
  statusTargetId = null;
}

function remarksForCondition(existing, condition) {
  const cond = normalizeCondition(condition);
  let r = String(existing || "").trim();
  if (cond === "Unserviceable") {
    // Put Unserviceable in remarks (keep other notes if present)
    if (!/unserviceable/i.test(r)) {
      r = r ? `Unserviceable · ${r}` : "Unserviceable";
    } else if (!r) {
      r = "Unserviceable";
    }
  }
  return r;
}

function changeCondition(id, condition, extra) {
  const idx = items.findIndex((i) => i.id === id);
  if (idx < 0) return;
  const old = items[idx].condition;
  const nextCond = normalizeCondition(condition);
  let next = {
    ...items[idx],
    condition: nextCond,
    remarks: remarksForCondition(items[idx].remarks, nextCond),
    updated: stamp(),
  };
  if (extra && extra.note) {
    next.remarks = [next.remarks, extra.note].filter(Boolean).join(" · ");
  }
  if (extra && extra.photo) next.photo = extra.photo;
  next = pushItemHistory(next, "Status change", `${old || "—"} → ${nextCond}${extra && extra.note ? " · " + extra.note : ""}`);
  items[idx] = next;
  logAudit("Status change", `${next.propertyNo || next.article}: ${old} → ${nextCond}`);
  closeStatusPicker();
  refresh();
  showNotice(`Condition set to ${nextCond}`);
}

function changeLocation(id, location) {
  const idx = items.findIndex((i) => i.id === id);
  if (idx < 0) return;
  const prev = items[idx];
  const nextLoc = normalizeLocation(location);
  if (!nextLoc || prev.location === nextLoc) {
    closeStatusPicker();
    return;
  }
  transfers.unshift({
    id: uid(),
    itemId: prev.id,
    article: prev.article,
    propertyNo: prev.propertyNo,
    fromLoc: prev.location || "—",
    toLoc: nextLoc,
    fromOfficer: prev.officer || "—",
    toOfficer: prev.officer || "—",
    when: stampWithSeconds(),
    by: currentUser(),
  });
  if (transfers.length > 500) transfers.length = 500;
  persistTransfers();
  let next = { ...prev, location: nextLoc, updated: stamp() };
  next = pushItemHistory(next, "Location change", `${prev.location || "—"} → ${nextLoc}`);
  items[idx] = next;
  logAudit("Set location", `${prev.propertyNo || prev.article}: ${prev.location || "—"} → ${nextLoc}`);
  closeStatusPicker();
  refresh();
  showNotice(`Location set to ${nextLoc}`);
}


function cell(row, names) {
  const map = {};
  for (const k of Object.keys(row)) map[String(k).toLowerCase().trim()] = row[k];
  for (const n of names) {
    const v = map[n.toLowerCase()];
    if (v != null && String(v).trim()) return String(v).trim();
  }
  return "";
}
function guessType(sheet) {
  const k = String(sheet).toLowerCase();
  if (k.includes("semi")) return "Semi-Expandable";
  if (k.includes("low")) return "Low Value";
  return "PPE";
}

function parseWorkbook(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const wb = XLSX.read(data, { type: "array" });
        const out = [];
        for (const name of wb.SheetNames) {
          const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: "" });
          const type = guessType(name);
          for (const row of rows) {
            const article = cell(row, ["article/item", "article/ item", "article", "item", "name"]);
            const propertyNo = cell(row, [
              "new property number", "new property no.", "semi-expendable new property no.",
              "property number", "property no.",
            ]);
            if (!article && !propertyNo) continue;
            const qty = Number(cell(row, ["quantity per actual count", "on hand per count (quantity)", "quantity", "qty"])) || 1;
            const value = Number(String(cell(row, ["final total value", "final total value ", "value", "cost"])).replace(/,/g, "")) || 0;
            out.push({
              id: uid(),
              type: cell(row, ["inventory type"]) || type,
              article: article || "Untitled",
              description: cell(row, ["description"]),
              oldNo: cell(row, ["old property no.", "semi-expendable old property no.", "old property number"]),
              propertyNo: propertyNo || nextPropertyNo(out),
              acquired: cell(row, ["date acquired"]).slice(0, 10),
              unit: cell(row, ["unit measure", "unit of measure"]) || "unit",
              value, quantity: qty,
              fund: cell(row, ["fund"]),
              officer: cell(row, ["accountable officer -new", "accountable officer"]),
              location: cell(row, ["location/whereabouts", "location"]),
              building: cell(row, ["building"]),
              condition: cell(row, ["condition", "condition "]) || "Serviceable",
              location: normalizeLocation(cell(row, ["location", "whereabouts", "room"]) || ""),
              remarks: cell(row, ["remarks"]),
              notes: cell(row, ["notes"]),
              supplier: cell(row, ["supplier"]),
              photo: "",
              updated: stamp(),
            });
          }
        }
        resolve(out);
      } catch (err) { reject(err); }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

function findDuplicatePropertyNos(list) {
  const counts = {};
  for (const it of list) {
    const k = (it.propertyNo || "").trim();
    if (!k) continue;
    counts[k] = (counts[k] || 0) + 1;
  }
  return Object.entries(counts).filter(([, n]) => n > 1);
}

function mergeByPropertyNo(existing, incoming) {
  const map = new Map();
  for (const row of existing) {
    const key = (row.propertyNo || "").trim() || row.id;
    map.set(key, row);
  }
  let added = 0, updated = 0;
  for (const row of incoming) {
    const key = (row.propertyNo || "").trim() || row.id;
    if (map.has(key)) {
      const old = map.get(key);
      map.set(key, { ...row, id: old.id, photo: row.photo || old.photo, updated: stamp() });
      updated += 1;
    } else {
      map.set(key, { ...row, id: row.id || uid(), updated: stamp() });
      added += 1;
    }
  }
  return { items: [...map.values()], added, updated };
}


function compareRegisters(current, incoming) {
  const curMap = new Map();
  for (const it of current) {
    const k = (it.propertyNo || "").trim() || it.id;
    curMap.set(k, it);
  }
  const newMap = new Map();
  for (const it of incoming) {
    const k = (it.propertyNo || "").trim() || it.id;
    newMap.set(k, it);
  }
  const added = [];
  const removed = [];
  const updated = [];
  const unchanged = [];
  for (const [k, neu] of newMap) {
    if (!curMap.has(k)) added.push(neu);
    else {
      const old = curMap.get(k);
      const fields = ["article", "condition", "location", "quantity", "value", "type", "officer", "description"];
      const changes = fields.filter((f) => String(old[f] ?? "") !== String(neu[f] ?? ""));
      if (changes.length) updated.push({ old, neu, changes });
      else unchanged.push(neu);
    }
  }
  for (const [k, old] of curMap) {
    if (!newMap.has(k)) removed.push(old);
  }
  const oldValue = current.reduce((s, i) => s + (Number(i.value) || 0), 0);
  const newValue = incoming.reduce((s, i) => s + (Number(i.value) || 0), 0);
  return {
    added, removed, updated, unchanged,
    oldCount: current.length,
    newCount: incoming.length,
    oldValue, newValue,
  };
}

function openReplacePreview(incoming, fileNames) {
  const comparison = compareRegisters(items, incoming);
  pendingReplace = { incoming, fileNames, comparison };
  const c = comparison;
  $("#replace-summary").innerHTML = `
    <div class="replace-stat"><strong>${c.oldCount}</strong><span>Current lines</span></div>
    <div class="replace-stat"><strong>${c.newCount}</strong><span>Corrected file lines</span></div>
    <div class="replace-stat"><strong class="tag-added">+${c.added.length}</strong><span>New property nos.</span></div>
    <div class="replace-stat alert"><strong>−${c.removed.length}</strong><span>Removed from register</span></div>
    <div class="replace-stat"><strong class="tag-updated">${c.updated.length}</strong><span>Updated rows</span></div>
    <div class="replace-stat"><strong>${c.unchanged.length}</strong><span>Unchanged matches</span></div>
    <div class="replace-stat"><strong>${money(c.oldValue)}</strong><span>Current total value</span></div>
    <div class="replace-stat"><strong>${money(c.newValue)}</strong><span>Corrected total value</span></div>
  `;
  const rows = [];
  c.added.slice(0, 40).forEach((it) => {
    rows.push(`<tr><td class="tag-added">Added</td><td>${escapeHtml(it.propertyNo)}</td><td>${escapeHtml(it.article)}</td><td>${escapeHtml(it.condition)} · ${escapeHtml(it.location)}</td></tr>`);
  });
  c.removed.slice(0, 40).forEach((it) => {
    rows.push(`<tr><td class="tag-removed">Removed</td><td>${escapeHtml(it.propertyNo)}</td><td>${escapeHtml(it.article)}</td><td>Will no longer be in register</td></tr>`);
  });
  c.updated.slice(0, 40).forEach(({ old, neu, changes }) => {
    const detail = changes.map((f) => `${f}: ${old[f] ?? "—"} → ${neu[f] ?? "—"}`).join("; ");
    rows.push(`<tr><td class="tag-updated">Updated</td><td>${escapeHtml(neu.propertyNo)}</td><td>${escapeHtml(neu.article)}</td><td>${escapeHtml(detail)}</td></tr>`);
  });
  if (!rows.length) {
    rows.push(`<tr><td colspan="4" class="muted">No row-level differences detected (same property numbers and main fields).</td></tr>`);
  } else if (c.added.length + c.removed.length + c.updated.length > 40) {
    rows.push(`<tr><td colspan="4" class="muted">Showing first differences only. Full file will still replace everything.</td></tr>`);
  }
  $("#replace-diff-body").innerHTML = rows.join("");
  $("#replace-modal").classList.remove("hidden");
}

function closeReplacePreview() {
  $("#replace-modal").classList.add("hidden");
  pendingReplace = null;
}

function applyPendingReplace() {
  if (!pendingReplace) {
    showNotice("Nothing to replace — select a corrected file again");
    return;
  }
  if (!isOfficer()) {
    showNotice("Only officers can overwrite the register");
    return;
  }
  const { incoming, fileNames, comparison } = pendingReplace;
  if (!Array.isArray(incoming) || !incoming.length) {
    showNotice("Corrected file has no rows");
    return;
  }
  // Full overwrite
  items = incoming.map((row) => ({ ...row }));
  try {
    persistItems();
  } catch (err) {
    showNotice("Could not save replaced data: " + (err.message || err));
    return;
  }
  logAudit(
    "Replace corrected data",
    `${(fileNames || []).join(", ")} · ${comparison.oldCount} → ${comparison.newCount} lines · +${comparison.added.length} / −${comparison.removed.length} / ~${comparison.updated.length}`
  );
  closeReplacePreview();
  setView("register");
  page = 1;
  selected.clear();
  try {
    refresh();
  } catch (err) {
    // Data already persisted; still show success
    console.error(err);
  }
  showNotice(`Register overwritten with corrected data (${items.length} lines)`);
}

async function importFiles(fileList, mode) {
  const files = [...(fileList || [])].filter(Boolean);
  if (!files.length) {
    showNotice("No file selected or the file list was empty");
    return;
  }
  let incoming = [];
  for (const file of files) incoming = incoming.concat(await parseWorkbook(file));
  if (!incoming.length) {
    showNotice("No rows found in the selected file(s)");
    return;
  }
  const dupesInFile = findDuplicatePropertyNos(incoming);
  if (dupesInFile.length) {
    const ok = confirm(`Warning: ${dupesInFile.length} duplicate property number(s) inside the import file(s).\n\nContinue anyway?`);
    if (!ok) return;
  }
  if (mode === "replace") {
    openReplacePreview(incoming, files.map((f) => f.name));
    return;
  }
  const before = items.length;
  const result = mergeByPropertyNo(items, incoming);
  items = result.items;
  logAudit("Import merge", `${files.length} file(s): +${result.added} / ~${result.updated}`);
  setView("register");
  page = 1;
  selected.clear();
  refresh();
  showNotice(`Merged: ${result.added} added, ${result.updated} updated · ${items.length} total (was ${before})`);
}

function exportCsv() {
  const headers = [
    "Inventory Type", "Article/Item", "Description", "Old Property No.", "Property Number",
    "Date Acquired", "Unit Measure", "Final Total Value", "Quantity", "Fund",
    "Accountable Officer", "Location/Whereabouts", "Building", "Condition", "Remarks", "Supplier",
  ];
  const lines = [headers.join(",")];
  for (const it of filteredItems()) {
    const row = [
      it.type, it.article, it.description, it.oldNo, it.propertyNo, it.acquired, it.unit,
      it.value, it.quantity, it.fund, it.officer, it.location, it.building, it.condition, it.remarks, it.supplier,
    ].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`);
    lines.push(row.join(","));
  }
  downloadBlob(new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" }), `CICT_Inventory_${manilaDateOnly()}.csv`);
  showNotice("Exported CSV (current filter)");
}

function downloadBlob(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

function printOfficialReport(kind) {
  const rows = filteredItems();
  const root = $("#print-root");
  const title = ({
    inventory: "Inventory Listing (filtered)",
    byroom: "Inventory by Location",
    bycond: "Inventory by Condition",
    aging: "Aging Property (10+ years)",
    accountability: "Accountability by End-User",
  })[kind] || "Report";
  let body = "";
  if (kind === "byroom" || kind === "accountability") {
    const keyFn = kind === "byroom" ? (it) => it.location || "Unassigned" : (it) => it.officer || "Unassigned";
    const map = {};
    rows.forEach((it) => {
      const k = keyFn(it);
      if (!map[k]) map[k] = [];
      map[k].push(it);
    });
    body = Object.keys(map).sort().map((k) => {
      const list = map[k];
      const total = list.reduce((s, it) => s + (Number(it.value) || 0) * (Number(it.quantity) || 1), 0);
      return `<h2 style="font-size:13px;margin:12px 0 4px">${escapeHtml(k)} · ${list.length} line(s) · ${money(total)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:10px">
          <tr><th style="border:1px solid #ccc;text-align:left">Article</th><th style="border:1px solid #ccc">Property No.</th><th style="border:1px solid #ccc">Cond.</th><th style="border:1px solid #ccc">Value</th></tr>
          ${list.map((it) => `<tr>
            <td style="border:1px solid #ccc">${escapeHtml(it.article)}</td>
            <td style="border:1px solid #ccc">${escapeHtml(it.propertyNo)}</td>
            <td style="border:1px solid #ccc">${escapeHtml(it.condition)}</td>
            <td style="border:1px solid #ccc;text-align:right">${money(it.value)}</td>
          </tr>`).join("")}
        </table>`;
    }).join("");
  } else {
    const list = kind === "aging" ? rows.filter((it) => itemAgeYears(it) >= AGING_YEARS) : rows;
    body = `<table style="width:100%;border-collapse:collapse;font-size:10px">
      <tr>
        <th style="border:1px solid #ccc;text-align:left">Article</th>
        <th style="border:1px solid #ccc">Property No.</th>
        <th style="border:1px solid #ccc">Location</th>
        <th style="border:1px solid #ccc">Condition</th>
        <th style="border:1px solid #ccc">Value</th>
      </tr>
      ${list.map((it) => `<tr>
        <td style="border:1px solid #ccc">${escapeHtml(it.article)}</td>
        <td style="border:1px solid #ccc">${escapeHtml(it.propertyNo)}</td>
        <td style="border:1px solid #ccc">${escapeHtml(it.location)}</td>
        <td style="border:1px solid #ccc">${escapeHtml(it.condition)}</td>
        <td style="border:1px solid #ccc;text-align:right">${money(it.value)}</td>
      </tr>`).join("")}
    </table>
    <p style="font-size:11px">Lines: ${list.length}</p>`;
  }
  root.innerHTML = `<div style="font-family:sans-serif;padding:12px">
    <h1 style="font-size:16px;margin:0">CICT · ${escapeHtml(title)}</h1>
    <p style="font-size:11px;color:#555">West Visayas State University · Generated ${stampWithSeconds()} PHT · Manila</p>
    ${body}
  </div>`;
  window.print();
}

function printRoomLabels() {
  const loc = $("#filter-location").value;
  const rows = filteredItems().filter((it) => (it.propertyNo || "").trim());
  if (!rows.length) {
    showNotice("No items to print labels for — adjust filters");
    return;
  }
  if (rows.length > 150 && !confirm(`Print ${rows.length} labels?`)) return;
  const root = $("#print-root");
  root.innerHTML = `<div class="qr-sheet">${rows.map((it, i) => `
    <div class="qr-card label-card">
      <h3>${escapeHtml(basicDescription(it))}</h3>
      <div class="qr-host" id="label-qr-${i}"></div>
      <p><strong>${escapeHtml(it.propertyNo)}</strong></p>
      <p>${escapeHtml(it.location || "")}</p>
    </div>`).join("")}</div>`;
  rows.forEach((it, i) => {
    try {
      new QRCode(document.getElementById(`label-qr-${i}`), {
        text: `CICT|${it.propertyNo}|${basicDescription(it)}`,
        width: 90, height: 90, correctLevel: QRCode.CorrectLevel.M,
      });
    } catch (e) { console.error(e); }
  });
  setTimeout(() => window.print(), Math.min(1200, 150 + rows.length * 6));
  showNotice(`Preparing ${rows.length} room/property labels`);
}

function printReport() {
  const rows = filteredItems();
  const root = $("#print-root");
  root.innerHTML = `
    <h1>CICT Property Inventory</h1>
    <p>Printed ${stamp()} · ${rows.length} line(s) · Total ${money(rows.reduce((s, i) => s + (Number(i.value) || 0), 0))}</p>
    <table>
      <thead><tr>
        <th>Item</th><th>Property No.</th><th>Class</th><th>Qty</th>
        <th>Location</th><th>Condition</th><th>Value</th><th>Officer</th>
      </tr></thead>
      <tbody>
        ${rows.map((it) => `<tr>
          <td>${escapeHtml(it.article)}</td>
          <td>${escapeHtml(it.propertyNo)}</td>
          <td>${escapeHtml(it.type)}</td>
          <td>${it.quantity}</td>
          <td>${escapeHtml(it.location)}</td>
          <td>${escapeHtml(it.condition)}</td>
          <td>${money(it.value)}</td>
          <td>${escapeHtml(it.officer)}</td>
        </tr>`).join("")}
      </tbody>
    </table>`;
  window.print();
}

/* ---------- views ---------- */
function setView(name) {
  document.querySelectorAll("#main-tabs .tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
  ["dashboard", "register", "count", "history", "tools"].forEach((v) => {
    $(`#view-${v}`).classList.toggle("hidden", v !== name);
  });
  if (name === "count") renderCountList();
  if (name === "history") renderAudit();
  if (name === "tools") renderUsersList();
}

/* ---------- events ---------- */
document.querySelectorAll("#main-tabs .tab").forEach((tab) => {
  tab.addEventListener("click", () => setView(tab.dataset.view));
});

["search", "filter-type", "filter-condition", "filter-location", "filter-year"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener(id === "search" ? "input" : "change", () => {
    window._quickFilter = null;
    page = 1;
    renderTable();
  });
});

$("#filter-preset").addEventListener("change", () => {
  const i = $("#filter-preset").value;
  if (i === "") return;
  const p = settings.presets[Number(i)];
  if (!p) return;
  $("#search").value = p.q || "";
  $("#filter-type").value = p.type || "All";
  $("#filter-condition").value = p.condition || "All";
  $("#filter-location").value = p.location || "All";
  $("#filter-year").value = p.year || "All";
  page = 1;
  renderTable();
  showNotice(`Loaded filter “${p.name}”`);
});

$("#btn-save-preset").addEventListener("click", () => {
  if (!isOfficer()) return;
  const name = prompt("Name this filter");
  if (!name) return;
  settings.presets.push({
    name: name.trim(),
    q: $("#search").value,
    type: $("#filter-type").value,
    condition: $("#filter-condition").value,
    location: $("#filter-location").value,
    year: $("#filter-year").value,
  });
  persistSettings();
  fillLocationControls();
  showNotice("Filter saved");
});

$("#btn-add").addEventListener("click", () => openEditor(null));
$("#btn-cancel").addEventListener("click", closeEditor);
$("#btn-export").addEventListener("click", exportCsv);
$("#btn-print").addEventListener("click", printReport);

$("#modal").addEventListener("click", (e) => { if (e.target === $("#modal")) closeEditor(); });
$("#status-modal").addEventListener("click", (e) => { if (e.target === $("#status-modal")) closeStatusPicker(); });
$("#btn-status-cancel").addEventListener("click", closeStatusPicker);

document.querySelectorAll("#status-modal .status-choice").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!statusTargetId) return;
    if (btn.dataset.location) return; // location buttons handled separately
    const cond = btn.dataset.condition;
    if (!cond) return;
    const needsEvidence = needsAction(cond) || normalizeCondition(cond) === "Unserviceable";
    if (needsEvidence) {
      const note = prompt(`Optional note for status "${cond}" (recommended for audit):`, "") || "";
      changeCondition(statusTargetId, cond, { note: note.trim() });
    } else {
      changeCondition(statusTargetId, cond);
    }
  });
});

$("#btn-delete").addEventListener("click", () => {
  if (!editingId || !isOfficer()) return;
  if (!confirm("Move this item to the recycle bin?")) return;
  const it = items.find((i) => i.id === editingId);
  if (!it) return;
  items = items.filter((i) => i.id !== editingId);
  recycleBin.unshift({ ...it, removedAt: stampWithSeconds() });
  persistBin();
  logAudit("Move to bin", `${it.propertyNo} ${it.article}`);
  closeEditor();
  refresh();
  showNotice("Moved to recycle bin");
});

$("#item-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isOfficer()) return;
  const f = e.target;
  const article = f.article.value.trim();
  if (!article) { showNotice("Article / item name is required"); return; }
  const propNo = (f.propertyNo && f.propertyNo.value || "").trim();
  if ((f.type.value === "PPE" || f.type.value === "Semi-Expandable") && !propNo) {
    showNotice("Property Number is required for PPE and Semi-Expandable");
    return;
  }
  if (f.type.value === "PPE" && !(Number(f.value.value) > 0)) {
    showNotice("PPE should have a unit value greater than zero");
    return;
  }
  const propertyNo = f.propertyNo.value.trim();
  const location = f.location.value.trim();
  const condition = f.condition.value;
  if (!article || !propertyNo || !location || !condition) {
    showNotice("Article, Property Number, Location, and Condition are required");
    return;
  }
  // duplicate property no check (other rows)
  const clash = items.find((i) => i.propertyNo === propertyNo && i.id !== editingId);
  if (clash && !confirm(`Property Number ${propertyNo} already exists on another item. Save anyway?`)) return;

  const row = {
    id: editingId || uid(),
    type: f.type.value,
    article, description: f.description.value.trim(),
    oldNo: f.oldNo.value.trim(), propertyNo,
    acquired: f.acquired.value.trim(),
    unit: f.unit.value.trim() || "unit",
    value: Number(f.value.value) || 0,
    quantity: Number(f.quantity.value) || 0,
    fund: f.fund.value.trim(),
    officer: f.officer.value.trim(),
    location, building: f.building.value.trim(),
    condition, remarks: remarksForCondition(f.remarks.value.trim(), f.condition.value),
    notes: "", supplier: f.supplier.value.trim(),
    photo: photoDraft || "",
    updated: stamp(),
  };
  const idx = items.findIndex((i) => i.id === row.id);
  if (idx >= 0) {
    const prev = items[idx];
    if ((prev.location || "") !== (row.location || "") || (prev.officer || "") !== (row.officer || "")) {
      transfers.unshift({
        id: uid(),
        itemId: row.id,
        article: row.article,
        propertyNo: row.propertyNo,
        fromLoc: prev.location || "—",
        toLoc: row.location || "—",
        fromOfficer: prev.officer || "—",
        toOfficer: row.officer || "—",
        when: stampWithSeconds(),
        by: currentUser(),
      });
      persistTransfers();
      logAudit("Transfer", `${row.propertyNo}: ${prev.location} → ${row.location}`);
    }
    items[idx] = row;
    logAudit("Edit", `${row.propertyNo} ${row.article}`);
  } else {
    items.unshift(row);
    logAudit("Add", `${row.propertyNo} ${row.article}`);
  }
  if (location && !settings.locations.includes(location)) {
    settings.locations.push(location);
    persistSettings();
  }
  closeEditor();
  refresh();
  showNotice(`Saved ${row.article}`);
});

$("#photo-input").addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (file.size > 150 * 1024) {
    showNotice("Photo must be under 150 KB");
    e.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    photoDraft = reader.result;
    const prev = $("#photo-preview");
    prev.src = photoDraft;
    prev.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});
$("#btn-clear-photo").addEventListener("click", () => {
  photoDraft = "";
  $("#photo-preview").classList.add("hidden");
  $("#photo-input").value = "";
});

$("#file-input").addEventListener("change", async (e) => {
  // Snapshot files BEFORE clearing the input (FileList is live and becomes empty)
  const files = [...(e.target.files || [])];
  e.target.value = "";
  if (!files.length) return;
  if (!isOfficer()) {
    showNotice("Only officers can replace register data");
    return;
  }
  try {
    await importFiles(files, "replace");
  } catch (err) {
    showNotice("Could not read file: " + (err.message || err));
  }
});

$("#btn-replace-cancel").addEventListener("click", closeReplacePreview);
$("#replace-modal").addEventListener("click", (e) => {
  if (e.target === $("#replace-modal")) closeReplacePreview();
});
$("#btn-replace-confirm").addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  applyPendingReplace();
});
// Backup: capture clicks on confirm even if node was re-rendered
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "btn-replace-confirm") {
    e.preventDefault();
    applyPendingReplace();
  }
});

$("#merge-input").addEventListener("change", async (e) => {
  const files = [...(e.target.files || [])];
  e.target.value = "";
  if (!files.length) return;
  if (!isOfficer()) {
    showNotice("Only officers can merge Excel files");
    return;
  }
  try {
    await importFiles(files, "merge");
  } catch (err) {
    showNotice("Could not merge file: " + (err.message || err));
  }
});

$("#check-all").addEventListener("change", (e) => {
  const rows = filteredItems().slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  rows.forEach((it) => {
    if (e.target.checked) selected.add(it.id);
    else selected.delete(it.id);
  });
  renderTable();
});
$("#btn-bulk-clear").addEventListener("click", () => {
  selected.clear();
  $("#check-all").checked = false;
  renderTable();
});
$("#btn-bulk-apply").addEventListener("click", () => {
  if (!canEditItems()) return;
  if (!selected.size) return;
  const cond = ($("#bulk-condition") && $("#bulk-condition").value) || "";
  const loc = ($("#bulk-location") && $("#bulk-location").value) || "";
  if (!cond && !loc) {
    showNotice("Choose a condition and/or a location to apply");
    return;
  }
  let n = 0;
  items = items.map((it) => {
    if (!selected.has(it.id)) return it;
    n += 1;
    let next = { ...it, updated: stamp() };
    if (cond) {
      const nextCond = normalizeCondition(cond);
      next.condition = nextCond;
      next.remarks = remarksForCondition(it.remarks, nextCond);
    }
    if (loc) {
      if ((it.location || "") !== loc) {
        transfers.unshift({
          id: uid(),
          itemId: it.id,
          article: it.article,
          propertyNo: it.propertyNo,
          fromLoc: it.location || "—",
          toLoc: loc,
          fromOfficer: it.officer || "—",
          toOfficer: it.officer || "—",
          when: stampWithSeconds(),
          by: currentUser(),
        });
      }
      next.location = loc;
    }
    return next;
  });
  if (transfers.length > 500) transfers.length = 500;
  if (loc) persistTransfers();
  const parts = [];
  if (cond) parts.push(`condition → ${cond}`);
  if (loc) parts.push(`location → ${loc}`);
  logAudit("Bulk update", `${parts.join("; ")} on ${n} item(s)`);
  selected.clear();
  if ($("#bulk-condition")) $("#bulk-condition").value = "";
  if ($("#bulk-location")) $("#bulk-location").value = "";
  refresh();
  showNotice(`Updated ${n} item(s)`);
});

$("#count-location").addEventListener("change", renderCountList);
$("#btn-count-reset").addEventListener("click", () => {
  const loc = $("#count-location").value;
  items.filter((i) => i.location === loc).forEach((i) => { delete countMarks[i.id]; });
  persistCount();
  renderCountList();
  showNotice("Marks cleared for this room");
});
$("#btn-count-apply").addEventListener("click", () => {
  if (!isOfficer()) return;
  let n = 0;
  items = items.map((it) => {
    const m = countMarks[it.id];
    if (!m) return it;
    n += 1;
    let condition = it.condition;
    if (m === "found") condition = "Serviceable";
    if (m === "missing") condition = "Missing";
    if (m === "damaged") condition = "Unserviceable";
    return { ...it, condition, updated: stamp(), remarks: m === "damaged" ? (it.remarks || "Damaged on physical count") : it.remarks };
  });
  logAudit("Physical count", `Applied ${n} mark(s) for ${$("#count-location").value}`);
  refresh();
  showNotice(`Applied ${n} count mark(s) to the register`);
});

$("#btn-export-audit").addEventListener("click", () => {
  const lines = ["When,Action,Detail,By"];
  for (const a of audit) {
    lines.push([a.when, a.action, a.detail, a.by].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));
  }
  downloadBlob(new Blob([lines.join("\n")], { type: "text/csv" }), `CICT_Audit_${manilaDateOnly()}.csv`);
});
$("#btn-clear-audit").addEventListener("click", () => {
  if (!isOfficer() || !confirm("Clear the entire audit log?")) return;
  audit = [];
  persistAudit();
  renderAudit();
  showNotice("Audit log cleared");
});

$("#btn-backup").addEventListener("click", () => {
  const payload = {
    version: 2,
    exportedAt: stamp(),
    items, audit, settings: { ...settings, role: "viewer" },
  };
  downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), `CICT_Backup_${manilaDateOnly()}.json`);
  localStorage.setItem(KEYS.lastBackup, stampWithSeconds());
  logAudit("Backup", `${items.length} items`);
  renderAlerts();
  showNotice("Backup downloaded");
});
$("#restore-input").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  e.target.value = "";
  if (!file || !isOfficer()) return;
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!Array.isArray(data.items)) throw new Error("Invalid backup");
    if (!confirm(`Restore ${data.items.length} items from backup? This replaces current data.`)) return;
    items = data.items;
    audit = Array.isArray(data.audit) ? data.audit : audit;
    if (data.settings) {
      const keepSession = session;
      settings = { ...settings, ...data.settings };
      if (!Array.isArray(settings.users)) settings.users = [];
      session = keepSession;
    }
    persistItems();
    persistAudit();
    persistSettings();
    logAudit("Restore", `${items.length} items from backup`);
    page = 1;
    selected.clear();
    refresh();
    showNotice("Backup restored");
  } catch (err) {
    showNotice("Could not restore: " + (err.message || err));
  }
});

$("#btn-scan-dupes").addEventListener("click", () => {
  const dupes = findDuplicatePropertyNos(items);
  const box = $("#dupe-list");
  if (!dupes.length) {
    box.innerHTML = `<li class="muted" style="padding:0.5rem 0">No duplicate property numbers.</li>`;
    return;
  }
  box.innerHTML = dupes.map(([pn, n]) => {
    const sample = items.filter((i) => i.propertyNo === pn).map((i) => i.article).slice(0, 3).join("; ");
    return `<li class="dupe-row"><strong>${escapeHtml(pn)}</strong><span>${n} rows · ${escapeHtml(sample)}</span></li>`;
  }).join("");
  showNotice(`Found ${dupes.length} duplicate property number(s)`);
});

$("#btn-logout").addEventListener("click", () => {
  if (!confirm("Log out of Property Tracker?")) return;
  logout();
});

$("#login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = $("#login-user").value.trim();
  const pass = $("#login-pass").value;
  if (!loginAs(user, pass)) {
    showLoginError("#login-error", "Incorrect username or password");
    return;
  }
  $("#login-pass").value = "";
  unlockApp();
  showNotice(`Welcome, ${session.username}`);
});

$("#setup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = $("#setup-user").value.trim();
  const email = normalizeEmail($("#setup-email").value);
  const pass = $("#setup-pass").value;
  const pass2 = $("#setup-pass2").value;
  if (user.length < 3) {
    showLoginError("#setup-error", "Username must be at least 3 characters");
    return;
  }
  if (!email || !email.includes("@")) {
    showLoginError("#setup-error", "Enter a valid recovery email");
    return;
  }
  if (pass.length < 6) {
    showLoginError("#setup-error", "Password must be at least 6 characters");
    return;
  }
  if (pass !== pass2) {
    showLoginError("#setup-error", "Passwords do not match");
    return;
  }
  settings.users = [{ username: user, passHash: simpleHash(pass), role: "officer", email }];
  persistSettings();
  session = { username: user, role: "officer" };
  persistSession();
  logAudit("Setup", `Admin account created: ${user}`);
  unlockApp();
  showNotice("Admin account created. You are signed in.");
});

$("#btn-add-user").addEventListener("click", () => {
  if (!isOfficer()) return;
  const username = $("#new-user").value.trim();
  const role = $("#new-user-role").value;
  const email = normalizeEmail($("#new-user-email").value);
  const pass = $("#new-user-pass").value;
  const pass2 = $("#new-user-pass2").value;
  if (username.length < 3) { showNotice("Username must be at least 3 characters"); return; }
  if (!email || !email.includes("@")) { showNotice("Recovery email is required for password reset"); return; }
  if (pass.length < 6) { showNotice("Password must be at least 6 characters"); return; }
  if (pass !== pass2) { showNotice("Passwords do not match"); return; }
  if (settings.users.some((u) => u.username.toLowerCase() === username.toLowerCase())) {
    showNotice("Username already exists");
    return;
  }
  settings.users.push({ username, passHash: simpleHash(pass), role, email });
  persistSettings();
  logAudit("Add user", `${username} (${role})`);
  $("#new-user").value = "";
  $("#new-user-email").value = "";
  $("#new-user-pass").value = "";
  $("#new-user-pass2").value = "";
  renderUsersList();
  showNotice(`User ${username} added`);
});

$("#btn-change-pw").addEventListener("click", () => {
  if (!isLoggedIn()) return;
  const cur = $("#pw-current").value;
  const neu = $("#pw-new").value;
  const user = settings.users.find((u) => u.username === session.username);
  if (!user || user.passHash !== simpleHash(cur)) {
    showNotice("Current password is incorrect");
    return;
  }
  if (neu.length < 6) {
    showNotice("New password must be at least 6 characters");
    return;
  }
  user.passHash = simpleHash(neu);
  persistSettings();
  $("#pw-current").value = "";
  $("#pw-new").value = "";
  logAudit("Password change", session.username);
  showNotice("Password updated");
});

$("#btn-save-email").addEventListener("click", () => {
  if (!isLoggedIn()) return;
  const email = normalizeEmail($("#my-email").value);
  if (!email || !email.includes("@")) {
    showNotice("Enter a valid recovery email");
    return;
  }
  const user = settings.users.find((u) => u.username === session.username);
  if (!user) return;
  user.email = email;
  persistSettings();
  logAudit("Recovery email updated", session.username);
  renderUsersList();
  showNotice("Recovery email saved");
});

function fillMyEmailField() {
  const el = $("#my-email");
  if (!el || !session) return;
  const user = settings.users.find((u) => u.username === session.username);
  el.value = user?.email || "";
}

$("#btn-forgot-link").addEventListener("click", () => {
  showAuthForm("forgot-form");
  $("#login-title").textContent = "Reset password";
  $("#login-subtitle").textContent = "Enter your username and recovery email. A one-time code will be prepared for your email app.";
  showLoginError("#forgot-error", "");
  $("#forgot-info").textContent = "";
});

$("#btn-forgot-back").addEventListener("click", () => openLoginGate());
$("#btn-reset-back").addEventListener("click", () => {
  showAuthForm("forgot-form");
  $("#login-title").textContent = "Reset password";
});

$("#forgot-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = $("#forgot-user").value.trim();
  const email = normalizeEmail($("#forgot-email").value);
  const user = settings.users.find((u) => u.username.toLowerCase() === username.toLowerCase());
  if (!user || normalizeEmail(user.email) !== email) {
    showLoginError("#forgot-error", "Username and recovery email do not match our records");
    return;
  }
  const code = makeResetCode();
  const token = {
    username: user.username,
    codeHash: simpleHash(code),
    expires: Date.now() + 15 * 60 * 1000,
  };
  saveResetToken(token);
  logAudit("Password reset requested", user.username);

  // Open the user's email client with the code (standalone apps cannot send SMTP mail themselves)
  const subject = encodeURIComponent("CICT Property Tracker — password reset code");
  const body = encodeURIComponent(
    `Hello ${user.username},\n\nYour one-time password reset code is: ${code}\n\nThis code expires in 15 minutes.\n\nIf you did not request this, you can ignore this message.\n`
  );
  window.location.href = `mailto:${encodeURIComponent(user.email)}?subject=${subject}&body=${body}`;

  $("#forgot-info").textContent =
    "Your email app should open with the reset code. If it does not, the code is also shown below for this offline tool: " + code;
  showLoginError("#forgot-error", "");
  showAuthForm("reset-form");
  $("#login-title").textContent = "Enter reset code";
  $("#login-subtitle").textContent = "Check your email draft/sent message, then enter the 6-digit code and a new password.";
  $("#reset-code").value = "";
  $("#reset-pass").value = "";
  $("#reset-pass2").value = "";
});

$("#reset-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = $("#reset-code").value.trim();
  const pass = $("#reset-pass").value;
  const pass2 = $("#reset-pass2").value;
  const token = loadResetToken();
  if (!token || Date.now() > token.expires) {
    showLoginError("#reset-error", "Reset code expired. Request a new one.");
    return;
  }
  if (simpleHash(code) !== token.codeHash) {
    showLoginError("#reset-error", "Incorrect reset code");
    return;
  }
  if (pass.length < 6) {
    showLoginError("#reset-error", "Password must be at least 6 characters");
    return;
  }
  if (pass !== pass2) {
    showLoginError("#reset-error", "Passwords do not match");
    return;
  }
  const user = settings.users.find((u) => u.username === token.username);
  if (!user) {
    showLoginError("#reset-error", "User no longer exists");
    return;
  }
  user.passHash = simpleHash(pass);
  persistSettings();
  saveResetToken(null);
  logAudit("Password reset completed", user.username);
  session = { username: user.username, role: user.role || "officer" };
  persistSession();
  unlockApp();
  showNotice("Password updated. You are signed in.");
});

$("#btn-save-locations").addEventListener("click", () => {
  if (!isOfficer()) return;
  settings.locations = $("#locations-edit").value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  persistSettings();
  fillLocationControls();
  showNotice("Locations saved");
});

$("#btn-live-test")?.addEventListener("click", () => {
  if (!isOfficer()) {
    showNotice("Sign in as Officer to test a live write");
    return;
  }
  // Touch-update one field to force a live write without changing meaning
  if (!items.length) {
    showNotice("No items to update");
    return;
  }
  items = items.map((it, i) => (i === 0 ? { ...it, updated: stamp() } : it));
  refresh();
  showNotice("Live write sent — open another tab to see it arrive");
  pushActivity(`Test live write sent · ${stamp()}`);
});


document.querySelectorAll("[data-quick]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const q = btn.dataset.quick;
    $("#filter-type").value = "All";
    $("#filter-condition").value = "All";
    $("#filter-location").value = "All";
    $("#filter-year").value = "All";
    $("#search").value = "";
    if (q === "needs") {
      // approximate: show unserviceable etc via condition - use search empty and custom filter
      setView("register");
      // set multi by using condition For Disposal first - better: filter client-side
      window._quickFilter = "needs";
    } else if (q === "ppe") {
      window._quickFilter = null;
      $("#filter-type").value = "PPE";
    } else if (q === "missing") {
      window._quickFilter = null;
      $("#filter-condition").value = "Missing";
    } else if (q === "unserviceable") {
      window._quickFilter = null;
      $("#filter-condition").value = "Unserviceable";
    } else if (q === "highvalue") {
      window._quickFilter = "highvalue";
    } else if (q === "aging") {
      window._quickFilter = "aging";
    } else {
      window._quickFilter = null;
    }
    if (q === "ppe" || q === "missing" || q === "unserviceable") window._quickFilter = null;
    setView("register");
    page = 1;
    renderTable();
    showNotice("Quick view applied");
  });
});

$("#btn-report-location")?.addEventListener("click", () => printGroupedReport("location"));
$("#btn-report-officer")?.addEventListener("click", () => printGroupedReport("officer"));
$("#btn-snapshot")?.addEventListener("click", () => {
  if (!isOfficer()) { showNotice("Officer role required"); return; }
  const s = summarize(items);
  const label = manilaParts().year + "-" + manilaParts().month;
  snapshots.unshift({
    id: uid(),
    label: `Snapshot ${label}`,
    when: stampWithSeconds(),
    count: s.count,
    value: s.value,
    ok: s.ok,
    flagged: s.flagged,
  });
  persistSnapshots();
  renderSnapshots();
  logAudit("Monthly snapshot", label);
  showNotice(`Snapshot saved for ${label}`);
});
$("#btn-open-bin")?.addEventListener("click", () => {
  renderBin();
  $("#bin-modal").classList.remove("hidden");
});
$("#btn-bin-close")?.addEventListener("click", () => $("#bin-modal").classList.add("hidden"));
$("#bin-modal")?.addEventListener("click", (e) => { if (e.target === $("#bin-modal")) $("#bin-modal").classList.add("hidden"); });
$("#btn-bin-empty")?.addEventListener("click", () => {
  if (!isOfficer()) return;
  if (!recycleBin.length) return;
  if (!confirm("Permanently delete all items in the recycle bin?")) return;
  logAudit("Empty recycle bin", `${recycleBin.length} items`);
  recycleBin = [];
  persistBin();
  renderBin();
  renderAlerts();
  showNotice("Recycle bin emptied");
});

function qrPayloadFor(it) {
  const base = (typeof location !== "undefined" && location.origin && location.pathname)
    ? `${location.origin}${location.pathname}#p=${encodeURIComponent(it.propertyNo || "")}`
    : "";
  return [
    "CICT Property Tracker",
    `Property No: ${it.propertyNo || ""}`,
    it.article ? `Item: ${it.article}` : "",
    it.location ? `Location: ${it.location}` : "",
    it.condition ? `Condition: ${it.condition}` : "",
    base ? `Open: ${base}` : "",
  ].filter(Boolean).join("\n");
}

function printSingleQrFromModal() {
  const prop = window._lastQrProp || "";
  const payload = window._lastQrPayload || prop;
  const host = $("#qr-code");
  if (!host || !prop) return;
  const img = host.querySelector("img") || host.querySelector("canvas");
  let src = "";
  if (img && img.tagName === "IMG") src = img.src;
  else if (img && img.toDataURL) src = img.toDataURL("image/png");
  const root = $("#print-root");
  root.innerHTML = `
    <div style="text-align:center;padding:24px;font-family:sans-serif">
      <h1 style="font-size:16px;margin:0 0 8px">CICT Property Tag</h1>
      <p style="margin:0 0 12px;font-size:12px">College of Information and Communications Technology</p>
      ${src ? `<img src="${src}" width="180" height="180" alt="QR" />` : ""}
      <p style="margin:12px 0 4px;font-size:14px;font-weight:700">${escapeHtml(prop)}</p>
      <p style="margin:0;font-size:11px;white-space:pre-wrap">${escapeHtml(payload)}</p>
    </div>`;
  window.print();
}

function printAllQrCodes(list) {
  if (typeof QRCode === "undefined") {
    showNotice("QR library not loaded. Check your internet connection and refresh.");
    return;
  }
  const rows = (list || filteredItems()).filter((it) => (it.propertyNo || "").trim());
  if (!rows.length) {
    showNotice("No items with Property Numbers to print");
    return;
  }
  if (rows.length > 100) {
    const ok = confirm(
      `This will generate ${rows.length} QR codes in one print job.\n\n` +
      `Tip: filter the register first to print a smaller set.\n\nContinue?`
    );
    if (!ok) return;
  }

  showNotice(`Preparing ${rows.length} QR codes for printing…`);
  const root = $("#print-root");
  root.innerHTML = `
    <div style="font-family:sans-serif;padding:8px 4px 4px">
      <h1 style="font-size:15px;margin:0 0 4px;text-align:center">CICT Property QR Tags</h1>
      <p style="font-size:11px;margin:0 0 10px;text-align:center;color:#555">
        College of Information and Communications Technology · ${rows.length} tag(s) · ${stampWithSeconds()} PHT
      </p>
      <div class="qr-sheet" id="qr-sheet"></div>
    </div>`;

  const sheet = root.querySelector("#qr-sheet");
  rows.forEach((it, i) => {
    const card = document.createElement("div");
    card.className = "qr-card";
    card.innerHTML = `
      <h3>${escapeHtml(it.article || "Item")}</h3>
      <div class="qr-host" id="qr-batch-${i}"></div>
      <p><strong>${escapeHtml(it.propertyNo || "")}</strong></p>
      <p>${escapeHtml(it.location || "")}${it.condition ? " · " + escapeHtml(it.condition) : ""}</p>`;
    sheet.appendChild(card);
    try {
      new QRCode(card.querySelector(`#qr-batch-${i}`), {
        text: qrPayloadFor(it),
        width: 100,
        height: 100,
        correctLevel: QRCode.CorrectLevel.M,
      });
    } catch (err) {
      console.error("QR failed", it.propertyNo, err);
    }
  });

  // Allow QR canvases/images to paint before opening the print dialog
  setTimeout(() => {
    window.print();
    showNotice(`Print dialog opened for ${rows.length} QR code(s)`);
  }, Math.min(1500, 200 + rows.length * 8));
}

$("#btn-print-qr")?.addEventListener("click", printSingleQrFromModal);
$("#btn-print-all-qr")?.addEventListener("click", () => {
  if (selected && selected.size) {
    const list = items.filter((it) => selected.has(it.id));
    if (list.length && confirm(`Print QR for ${list.length} selected item(s)?\n\nCancel = print all currently filtered rows instead.`)) {
      printAllQrCodes(list);
      return;
    }
  }
  printAllQrCodes();
});



$("#btn-return-supply")?.addEventListener("click", openReturnModal);
$("#btn-return-slip")?.addEventListener("click", openReturnModal);
$("#btn-return-cancel")?.addEventListener("click", () => $("#return-modal").classList.add("hidden"));
$("#return-modal")?.addEventListener("click", (e) => { if (e.target === $("#return-modal")) $("#return-modal").classList.add("hidden"); });
$("#btn-return-select-all")?.addEventListener("click", () => {
  document.querySelectorAll(".return-check").forEach((cb) => { cb.checked = true; });
  updateReturnCount();
});
$("#btn-return-clear")?.addEventListener("click", () => {
  document.querySelectorAll(".return-check").forEach((cb) => { cb.checked = false; });
  updateReturnCount();
});
$("#btn-return-print")?.addEventListener("click", () => {
  printReturnSlip(selectedReturnItems());
});


$("#btn-return-prs")?.addEventListener("click", openPrsModal);
$("#btn-return-prs-reg")?.addEventListener("click", openPrsModal);
$("#btn-prs-cancel")?.addEventListener("click", () => $("#prs-modal").classList.add("hidden"));
$("#prs-modal")?.addEventListener("click", (e) => { if (e.target === $("#prs-modal")) $("#prs-modal").classList.add("hidden"); });
$("#btn-prs-select-all")?.addEventListener("click", () => {
  document.querySelectorAll(".prs-check").forEach((cb) => { cb.checked = true; });
  updatePrsCount();
});
$("#btn-prs-clear")?.addEventListener("click", () => {
  document.querySelectorAll(".prs-check").forEach((cb) => { cb.checked = false; });
  updatePrsCount();
});
$("#btn-prs-print")?.addEventListener("click", () => printPropertyReturnSlip(selectedPrsItems()));


/* Backup reminder */
function checkBackupReminder() {
  const last = localStorage.getItem(KEYS.lastBackup);
  const el = $("#backup-reminder");
  if (!el) return;
  if (!last) {
    el.classList.remove("hidden");
    el.textContent = "No backup yet — download one from TOOLS this week.";
    return;
  }
  const days = daysSince(last);
  if (days >= 7) {
    el.classList.remove("hidden");
    el.textContent = `Last backup was ${days} day(s) ago (Manila). Please download a fresh backup.`;
  } else {
    el.classList.add("hidden");
  }
}

/* QR / property deep link: #p=PROPERTYNO or ?p= */
function openFromHash() {
  const hash = (location.hash || "").replace(/^#/, "");
  const params = new URLSearchParams(location.search);
  let prop = params.get("p") || params.get("property");
  if (hash.startsWith("p=")) prop = decodeURIComponent(hash.slice(2));
  if (!prop) return;
  const it = items.find((x) => (x.propertyNo || "").trim() === prop.trim());
  if (it) {
    setView("register");
    $("#search").value = prop.trim();
    page = 1;
    renderTable();
    openEditor(it);
    showNotice("Opened from QR / link: " + prop.trim());
  }
}

/* Offline cloud queue */
function queueCloudOp(payload) {
  try {
    const q = JSON.parse(localStorage.getItem("cict-cloud-queue") || "[]");
    q.push({ ...payload, queuedAt: stampWithSeconds() });
    localStorage.setItem("cict-cloud-queue", JSON.stringify(q.slice(-20)));
    setCloudStatus("Cloud: offline — change queued (" + q.length + ")", "err");
  } catch { /* ignore */ }
}

function flushCloudQueue() {
  if (!cloudConnected || !cloudRef) return;
  let q = [];
  try { q = JSON.parse(localStorage.getItem("cict-cloud-queue") || "[]"); } catch { q = []; }
  if (!q.length) return;
  localStorage.removeItem("cict-cloud-queue");
  pushToCloud("queue-flush");
  showNotice("Flushed offline cloud queue");
}


$("#btn-report-aging")?.addEventListener("click", () => printOfficialReport("aging"));
$("#btn-report-cond")?.addEventListener("click", () => printOfficialReport("bycond"));
$("#btn-report-location")?.addEventListener("click", () => printOfficialReport("byroom"));
$("#btn-report-officer")?.addEventListener("click", () => printOfficialReport("accountability"));
$("#btn-labels-room")?.addEventListener("click", printRoomLabels);

/* Cloud UI */
function saveCloudFromForm() {
  try {
    const raw = ($("#cloud-config").value || "").trim();
    let cfg = null;
    if (raw) {
      cfg = JSON.parse(raw);
      if (!cfg || typeof cfg !== "object") throw new Error("Config must be a JSON object");
    }
    cloud.enabled = !!$("#cloud-enabled").checked;
    cloud.config = cfg;
    cloud.path = ($("#cloud-path").value || "cictPropertyTracker").trim() || "cictPropertyTracker";
    persistCloudSettings();
    if (cloud.enabled && cloud.config) {
      connectCloud();
      showNotice("Cloud sync enabled — connect the same config on other PCs");
      logAudit("Cloud connect", cloud.path);
    } else {
      disconnectCloud();
      showNotice("Cloud sync disabled");
    }
  } catch (err) {
    setCloudStatus("Invalid config: " + (err.message || err), "err");
    showNotice("Could not save cloud config");
  }
}

$("#btn-cloud-save")?.addEventListener("click", saveCloudFromForm);
$("#btn-cloud-disconnect")?.addEventListener("click", () => {
  cloud.enabled = false;
  persistCloudSettings();
  fillCloudForm();
  disconnectCloud();
  showNotice("Disconnected from cloud");
});
$("#btn-cloud-push")?.addEventListener("click", async () => {
  if (!cloud.enabled) { showNotice("Enable cloud sync first"); return; }
  if (!isOfficer()) { showNotice("Officer role required to push"); return; }
  const ok = await pushToCloud("manual");
  if (ok) showNotice("Pushed this PC’s data to the cloud");
});
$("#btn-cloud-pull")?.addEventListener("click", () => {
  if (!cloudRef) { showNotice("Connect to cloud first"); return; }
  cloudRef.once("value").then((snap) => {
    const data = snap.val();
    if (!data) { showNotice("Cloud is empty"); return; }
    applyCloudPayload(data, "manual pull");
    showNotice("Pulled cloud data onto this PC");
  }).catch((err) => showNotice(String(err.message || err)));
});

/* boot */
loadAll();
startLiveSync();
fillCloudForm();
if (cloud.enabled && cloud.config) {
  // slight delay so DOM + Firebase scripts are ready
  setTimeout(connectCloud, 400);
}
if (!isLoggedIn()) {
  openLoginGate();
  setLiveStatus("offline", "sign in");
} else {
  unlockApp();
  setLiveStatus("live", "ready");
  pushActivity(`Live channel on · ${items.length} lines loaded · ${stamp()}`);
}
