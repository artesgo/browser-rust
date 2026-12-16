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
// Labels of tabs whose page is currently playing audio, kept across re-renders
// so the sound icon survives a tab rebuild. Updated by tab-audio-changed.
let playingLabels = new Set();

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
  // Forget the audio state of tabs that no longer exist (closed).
  for (const l of Array.from(playingLabels)) {
    if (!tabs.some((t) => t.label === l)) playingLabels.delete(l);
  }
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
    el.dataset.label = tab.label;
    if (playingLabels.has(tab.label)) el.classList.add("playing");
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
    // Sound indicator, shown only while the page is playing audio (CSS).
    const sound = document.createElement("span");
    sound.className = "tab-sound";
    sound.title = "Playing audio";
    sound.innerHTML =
      '<svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    el.appendChild(sound);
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
    // Drag-and-drop reordering: drag a tab onto another to move it. Dropping on
    // the first half of the target inserts before it, the second half after, so
    // a tab can reach either end of the strip. The favicon is natively
    // draggable, so disable it to keep the tab div as the drag source.
    icon.draggable = false;
    el.draggable = true;
    el.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", tab.label);
      e.dataTransfer.effectAllowed = "move";
      el.classList.add("dragging");
    });
    el.addEventListener("dragend", () => el.classList.remove("dragging"));
    el.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
    });
    el.addEventListener("drop", (e) => {
      e.preventDefault();
      const from = e.dataTransfer.getData("text/plain");
      if (!from || from === tab.label) return;
      const rect = el.getBoundingClientRect();
      const after = side
        ? e.clientY > rect.top + rect.height / 2
        : e.clientX > rect.left + rect.width / 2;
      const labels = lastTabs.map((t) => t.label).filter((l) => l !== from);
      labels.splice(labels.indexOf(tab.label) + (after ? 1 : 0), 0, from);
      invoke("reorder_tabs", { labels });
    });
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

// The backend reports audio-playing changes per tab; toggle the sound icon.
listen("tab-audio-changed", (e) => {
  const { label, playing } = e.payload;
  if (playing) playingLabels.add(label);
  else playingLabels.delete(label);
  const el = tabbar.querySelector(`.tab[data-label="${label}"]`);
  if (el) el.classList.toggle("playing", playing);
});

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

// ---------- Hamburger menu ----------

const menuBtn = document.querySelector("#menu-btn");
const appMenu = document.querySelector("#app-menu");
const menuDrops = document.querySelector("#menu-drops");
const urlbar = document.querySelector(".urlbar");

// Toolbar buttons that can be dragged into / out of the menu. The Go button and
// the menu button itself stay put.
const MOVABLE = ["side-btn", "compact-btn", "ext-btn", "settings-btn", "bookmark-btn", "marks-btn"];

function openMenu() {
  // Anchor the dropdown below the button, right-aligned to its right edge, so it
  // works in both the top and side layouts.
  const r = menuBtn.getBoundingClientRect();
  appMenu.style.top = r.bottom + 4 + "px";
  appMenu.style.right = Math.max(4, window.innerWidth - r.right) + "px";
  appMenu.classList.add("open");
  // The dropdown overlaps the tab webviews (child HWNDs render above the main
  // window's DOM), so hide them while it is open, like the modals do.
  invoke("set_modal_open", { open: true }).catch((e) => console.error("set_modal_open failed:", e));
}

function closeMenu() {
  appMenu.classList.remove("open");
  invoke("set_modal_open", { open: false }).catch((e) => console.error("set_modal_open failed:", e));
}

menuBtn.addEventListener("click", () => {
  if (appMenu.classList.contains("open")) closeMenu();
  else openMenu();
});

// Close when clicking outside the menu (the button's own click toggles it).
document.addEventListener("click", (e) => {
  if (!appMenu.classList.contains("open")) return;
  if (appMenu.contains(e.target) || e.target === menuBtn || menuBtn.contains(e.target)) return;
  closeMenu();
});

document.querySelector("#menu-themes").addEventListener("click", () => {
  closeMenu();
  openSettings();
});

document.querySelector("#menu-exit").addEventListener("click", () => {
  invoke("exit_app").catch((e) => console.error("exit_app failed:", e));
});

document.querySelector("#menu-about").addEventListener("click", () => {
  closeMenu();
  openAbout();
});

// ---------- Drag toolbar buttons in / out of the menu ----------

let dragging = null;

function saveMenuLayout() {
  const inMenu = Array.from(menuDrops.children).map((el) => el.id);
  localStorage.setItem("menuLayout", JSON.stringify(inMenu));
}

function moveToMenu(el) {
  el.classList.add("menu-item");
  const label = document.createElement("span");
  label.className = "menu-label";
  label.textContent = el.title || "";
  el.appendChild(label);
  menuDrops.appendChild(el);
  saveMenuLayout();
}

function moveToToolbar(el) {
  el.classList.remove("menu-item");
  const label = el.querySelector(".menu-label");
  if (label) label.remove();
  urlbar.insertBefore(el, menuBtn);
  saveMenuLayout();
}

for (const id of MOVABLE) {
  const el = document.getElementById(id);
  el.draggable = true;
  el.addEventListener("dragstart", (e) => {
    dragging = el;
    el.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", el.id);
  });
  el.addEventListener("dragend", () => {
    el.classList.remove("dragging");
    dragging = null;
  });
}

// The menu is a drop zone (toolbar -> menu).
appMenu.addEventListener("dragover", (e) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
  menuDrops.classList.add("drag-over");
});
appMenu.addEventListener("dragleave", () => menuDrops.classList.remove("drag-over"));
appMenu.addEventListener("drop", (e) => {
  e.preventDefault();
  menuDrops.classList.remove("drag-over");
  if (dragging && dragging.parentElement !== menuDrops) moveToMenu(dragging);
});

// The toolbar is a drop zone (menu -> toolbar).
urlbar.addEventListener("dragover", (e) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
  urlbar.classList.add("drag-over");
});
urlbar.addEventListener("dragleave", () => urlbar.classList.remove("drag-over"));
urlbar.addEventListener("drop", (e) => {
  e.preventDefault();
  urlbar.classList.remove("drag-over");
  if (dragging && dragging.parentElement === menuDrops) moveToToolbar(dragging);
});

// Restore the saved layout: move any buttons the user parked in the menu.
(function restoreMenuLayout() {
  let inMenu = [];
  try {
    inMenu = JSON.parse(localStorage.getItem("menuLayout") || "[]");
  } catch {}
  for (const id of inMenu) {
    const el = document.getElementById(id);
    if (el && MOVABLE.includes(id)) moveToMenu(el);
  }
})();

// ---------- About modal ----------

const amodal = document.querySelector("#about-modal");
const abody = document.querySelector("#about-body");

function openAbout() {
  amodal.classList.add("open");
  invoke("set_modal_open", { open: true }).catch((e) => console.error("set_modal_open failed:", e));
  abody.textContent = "";
  const name = document.createElement("div");
  name.textContent = "browser-rust";
  abody.appendChild(name);
  const ver = document.createElement("div");
  ver.className = "about-version";
  ver.textContent = "Version …";
  abody.appendChild(ver);
  invoke("app_version")
    .then((v) => {
      ver.textContent = "Version " + v;
    })
    .catch((e) => {
      ver.textContent = "Version unknown";
      console.error("app_version failed:", e);
    });
}

function closeAbout() {
  amodal.classList.remove("open");
  invoke("set_modal_open", { open: false }).catch((e) => console.error("set_modal_open failed:", e));
}

document.querySelector("#about-close").addEventListener("click", closeAbout);
amodal.addEventListener("click", (e) => {
  if (e.target === amodal) closeAbout();
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (modal.classList.contains("open")) closeSettings();
  if (bmodal.classList.contains("open")) closeBookmarks();
  if (amodal.classList.contains("open")) closeAbout();
  if (appMenu.classList.contains("open")) closeMenu();
});

// Report the main window's devicePixelRatio so the backend can place tab
// webviews at the right physical pixels on any monitor. Re-report on resize,
// which fires when the window moves between monitors with different scaling.
const reportScale = () =>
  invoke("set_scale", { scale: window.devicePixelRatio }).catch(() => {});
reportScale();
window.addEventListener("resize", reportScale);

invoke("list_tabs").then(renderTabs);