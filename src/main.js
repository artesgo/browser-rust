const { invoke } = window.__TAURI__.core;
const { listen } = window.__TAURI__.event;

const input = document.querySelector("#url-input");
const goBtn = document.querySelector("#go-btn");
const tabbar = document.querySelector("#tabbar");
const sideBtn = document.querySelector("#side-btn");
const compactBtn = document.querySelector("#compact-btn");

// Shown for tabs without a fetchable favicon (about:blank, offline, ...).
const DEFAULT_FAVICON =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="none" stroke="#999"/><ellipse cx="8" cy="8" rx="3" ry="6.5" fill="none" stroke="#999"/><line x1="1.5" y1="8" x2="14.5" y2="8" stroke="#999"/></svg>'
  );

function faviconUrl(tab) {
  try {
    const u = new URL(tab.url);
    if (u.protocol === "http:" || u.protocol === "https:") {
      return "https://www.google.com/s2/favicons?sz=32&domain_url=" + encodeURIComponent(u.hostname);
    }
  } catch {}
  return DEFAULT_FAVICON;
}

let prevLabels = new Set();
let lastTabs = [];
let lastActiveUrl = null;

// Racing signature: five grid lights, built once and kept across re-renders so
// the start-light animation isn't reset. Hidden outside the racing theme via CSS.
const gridLights = document.createElement("div");
gridLights.className = "grid-lights";
gridLights.title = "Start lights";
for (let i = 0; i < 5; i++) {
  const light = document.createElement("span");
  light.className = "light";
  light.style.setProperty("--i", i);
  gridLights.appendChild(light);
}

// Show the active tab's URL in the bar. Only touch the bar when the active
// URL actually changes (navigation, tab switch), so we never clobber what the
// user is typing. A new/empty tab (about:blank) clears the bar.
function syncUrlInput(tabs) {
  const active = tabs.find((t) => t.active);
  if (!active || active.url === lastActiveUrl) return;
  lastActiveUrl = active.url;
  input.value = active.url === "about:blank" ? "" : active.url;
}

function renderTabs(tabs) {
  lastTabs = tabs;
  // A label that is new and active means a tab was just created; the new
  // webview grabs focus when shown, so focus the URL bar here (after the
  // backend reports it) rather than on click (too early).
  const newActive = tabs.find((t) => t.active && !prevLabels.has(t.label));
  // Drop the tabs and the add button, but keep the grid lights so their
  // start-light animation survives a re-render.
  for (const child of Array.from(tabbar.children)) {
    if (child !== gridLights) child.remove();
  }
  for (const tab of tabs) {
    const el = document.createElement("div");
    el.className = "tab" + (tab.active ? " active" : "");
    const icon = document.createElement("img");
    icon.className = "tab-favicon";
    icon.src = faviconUrl(tab);
    icon.alt = "";
    // If the favicon service is unreachable, fall back to the default globe
    // so a tab always shows an icon.
    icon.onerror = () => {
      icon.onerror = null;
      icon.src = DEFAULT_FAVICON;
    };
    el.appendChild(icon);
    const title = document.createElement("span");
    title.className = "tab-title";
    title.textContent = tab.title || tab.url || "New tab";
    el.appendChild(title);
    const close = document.createElement("button");
    close.className = "tab-close";
    close.textContent = "\u00d7";
    close.addEventListener("click", (e) => {
      e.stopPropagation();
      invoke("close_tab", { label: tab.label });
    });
    el.appendChild(close);
    el.addEventListener("click", () => invoke("activate_tab", { label: tab.label }));
    el.addEventListener("mousedown", (e) => { if (e.button === 1) { e.preventDefault(); invoke("close_tab", { label: tab.label }); } });
    tabbar.appendChild(el);
  }
  const add = document.createElement("button");
  add.className = "tab-add";
  add.innerHTML =
    '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  add.title = "New tab";
  add.addEventListener("click", () => {
    invoke("open_tab", { url: searchEngineUrl() });
    input.focus();
  });
  tabbar.appendChild(add);
  tabbar.appendChild(gridLights);
  prevLabels = new Set(tabs.map((t) => t.label));
  syncUrlInput(tabs);
  if (newActive) input.focus();
}

listen("tabs-changed", (e) => renderTabs(e.payload));

// Ctrl+Tab cycles forward, Ctrl+Shift+Tab cycles backward (wrapping).
// Ctrl+1..9 focuses tab by index, Ctrl+0 focuses the 10th tab.
document.addEventListener("keydown", (e) => {
  if (!e.ctrlKey) return;
  if (e.key === "Tab") {
    if (lastTabs.length < 2) return;
    e.preventDefault();
    const i = lastTabs.findIndex((t) => t.active);
    const n = e.shiftKey ? (i + lastTabs.length - 1) % lastTabs.length : (i + 1) % lastTabs.length;
    invoke("activate_tab", { label: lastTabs[n].label });
  } else if (e.key >= "0" && e.key <= "9") {
    const idx = e.key === "0" ? 9 : parseInt(e.key) - 1;
    if (idx < lastTabs.length) {
      e.preventDefault();
      invoke("activate_tab", { label: lastTabs[idx].label });
    }
  }
});

// Fire the grid start: lights illuminate one by one, then go out. Restart-safe
// (remove + reflow + re-add) so every Go press replays it.
function runStartLights() {
  gridLights.classList.remove("launch");
  void gridLights.offsetWidth;
  gridLights.classList.add("launch");
}

async function go() {
  const url = input.value.trim();
  if (!url) return;
  runStartLights();
  try {
    await invoke("navigate", { url });
  } catch (e) {
    console.error("navigate failed:", e);
  }
}

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") go();
});
goBtn.addEventListener("click", go);

let side = false;
let compact = false;

function applyLayout() {
  document.body.classList.toggle("side", side);
  document.body.classList.toggle("compact", compact);
  sideBtn.classList.toggle("active", side);
  compactBtn.classList.toggle("active", compact);
  invoke("set_tab_layout", { side, compact }).catch((e) =>
    console.error("set_tab_layout failed:", e)
  );
}

sideBtn.addEventListener("click", () => {
  side = !side;
  applyLayout();
});
compactBtn.addEventListener("click", () => {
  compact = !compact;
  applyLayout();
});

document.querySelector("#ext-btn").addEventListener("click", () => {
  invoke("open_extension_manager").catch((e) => console.error("open_extension_manager failed:", e));
});

// ---------- Settings modal ----------

const THEMES = [
  { id: "light", name: "Light", swatch: "#f6f6f6" },
  { id: "sand", name: "Sand", swatch: "#f7f3ea" },
  { id: "slate", name: "Slate", swatch: "#262b33" },
  { id: "dark", name: "Dark", swatch: "#16181d" },
  { id: "colorful", name: "Colorful", swatch: "linear-gradient(135deg, #200a3e, #ff2e88)" },
  { id: "racing", name: "Racing", swatch: "linear-gradient(135deg, #0c0e12 55%, #ff1e00)" },
];

const modal = document.querySelector("#settings-modal");
const themeOptions = document.querySelector("#theme-options");

function applyTheme(id) {
  if (id === "light") document.body.removeAttribute("data-theme");
  else document.body.dataset.theme = id;
  localStorage.setItem("theme", id);
  for (const btn of themeOptions.children) {
    btn.classList.toggle("selected", btn.dataset.theme === id);
  }
}

for (const t of THEMES) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-option";
  btn.dataset.theme = t.id;
  const swatch = document.createElement("span");
  swatch.className = "theme-swatch";
  swatch.style.background = t.swatch;
  btn.appendChild(swatch);
  btn.appendChild(document.createTextNode(t.name));
  btn.addEventListener("click", () => applyTheme(t.id));
  themeOptions.appendChild(btn);
}

applyTheme(localStorage.getItem("theme") || "light");

// ---------- Search engine ----------
// New tabs open the configured engine's homepage instead of a blank page.

const SEARCH_ENGINES = [
  { id: "google", name: "Google", url: "https://www.google.com" },
  { id: "duckduckgo", name: "DuckDuckGo", url: "https://duckduckgo.com" },
  { id: "bing", name: "Bing", url: "https://www.bing.com" },
];

const searchOptions = document.querySelector("#search-options");

function searchEngineUrl() {
  const e = SEARCH_ENGINES.find((s) => s.id === localStorage.getItem("searchEngine"));
  return (e || SEARCH_ENGINES[0]).url;
}

function applySearchEngine(id) {
  localStorage.setItem("searchEngine", id);
  for (const btn of searchOptions.children) {
    btn.classList.toggle("selected", btn.dataset.engine === id);
  }
}

for (const e of SEARCH_ENGINES) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-option";
  btn.dataset.engine = e.id;
  btn.appendChild(document.createTextNode(e.name));
  btn.addEventListener("click", () => applySearchEngine(e.id));
  searchOptions.appendChild(btn);
}

applySearchEngine(localStorage.getItem("searchEngine") || "google");

function openSettings() {
  modal.classList.add("open");
  // The tab webviews are child HWNDs that would cover the modal, so hide them.
  invoke("set_modal_open", { open: true }).catch((e) => console.error("set_modal_open failed:", e));
}

function closeSettings() {
  modal.classList.remove("open");
  invoke("set_modal_open", { open: false }).catch((e) => console.error("set_modal_open failed:", e));
}

document.querySelector("#settings-btn").addEventListener("click", openSettings);
document.querySelector("#settings-close").addEventListener("click", closeSettings);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeSettings();
});

// ---------- Bookmarks ----------

const bmodal = document.querySelector("#bookmarks-modal");
const blist = document.querySelector("#bookmark-list");

function renderBookmarks(list) {
  blist.innerHTML = "";
  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "bm-empty";
    empty.textContent = "No bookmarks yet. Use the star button to save the current page.";
    blist.appendChild(empty);
    return;
  }
  for (const b of list) {
    const row = document.createElement("div");
    row.className = "bm-row";
    const link = document.createElement("button");
    link.className = "bm-link";
    link.textContent = b.title || b.url;
    link.title = b.url;
    link.addEventListener("click", () => {
      closeBookmarks();
      invoke("navigate", { url: b.url });
    });
    const del = document.createElement("button");
    del.className = "bm-del";
    del.textContent = "×";
    del.title = "Remove bookmark";
    del.addEventListener("click", () => {
      invoke("delete_bookmark", { url: b.url }).then(refreshBookmarks);
    });
    row.appendChild(link);
    row.appendChild(del);
    blist.appendChild(row);
  }
}

function refreshBookmarks() {
  invoke("list_bookmarks")
    .then(renderBookmarks)
    .catch((e) => console.error("list_bookmarks failed:", e));
}

function openBookmarks() {
  bmodal.classList.add("open");
  invoke("set_modal_open", { open: true }).catch((e) => console.error("set_modal_open failed:", e));
  refreshBookmarks();
}

function closeBookmarks() {
  bmodal.classList.remove("open");
  invoke("set_modal_open", { open: false }).catch((e) => console.error("set_modal_open failed:", e));
}

document.querySelector("#bookmark-btn").addEventListener("click", () => {
  const active = lastTabs.find((t) => t.active);
  if (!active) return;
  invoke("add_bookmark", { url: active.url, title: active.title || active.url }).catch((e) =>
    console.error("add_bookmark failed:", e)
  );
});
document.querySelector("#marks-btn").addEventListener("click", openBookmarks);
document.querySelector("#bookmarks-close").addEventListener("click", closeBookmarks);
bmodal.addEventListener("click", (e) => {
  if (e.target === bmodal) closeBookmarks();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modal.classList.contains("open")) closeSettings();
  if (bmodal.classList.contains("open")) closeBookmarks();
});

// Report the main window's devicePixelRatio so the backend can place tab
// webviews at the right physical pixels on any monitor. Re-report on resize,
// which fires when the window moves between monitors with different scaling.
const reportScale = () =>
  invoke("set_scale", { scale: window.devicePixelRatio }).catch(() => {});
reportScale();
window.addEventListener("resize", reportScale);

invoke("list_tabs").then(renderTabs);