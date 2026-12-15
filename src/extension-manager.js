const { invoke } = window.__TAURI__.core;

// Match the main window's theme (localStorage is shared across windows).
const theme = localStorage.getItem("theme");
if (theme && theme !== "light") document.body.dataset.theme = theme;

const svg = (paths) =>
  '<svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
  'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + paths + "</svg>";

const ICONS = {
  install: svg(
    '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'
  ),
  configure: svg(
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
  ),
  update: svg(
    '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>'
  ),
  delete: svg(
    '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/>'
  ),
};

const srcInput = document.querySelector("#ext-src");
const installBtn = document.querySelector("#ext-install");
const listEl = document.querySelector("#ext-list");
const statusEl = document.querySelector("#ext-status");

function setStatus(msg, isError) {
  statusEl.textContent = msg;
  statusEl.style.color = isError ? "var(--error)" : "var(--muted)";
}

function button(label, icon, onClick) {
  const b = document.createElement("button");
  b.innerHTML = icon + '<span class="btn-label">' + label + "</span>";
  b.addEventListener("click", onClick);
  return b;
}

async function refresh() {
  let exts;
  try {
    exts = await invoke("list_extensions");
  } catch (e) {
    setStatus("Failed to list extensions: " + e, true);
    return;
  }
  listEl.innerHTML = "";
  if (exts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "ext-empty";
    empty.textContent = "No extensions installed.";
    listEl.appendChild(empty);
    return;
  }
  for (const ext of exts) {
    const row = document.createElement("div");
    row.className = "ext-row";

    const info = document.createElement("div");
    info.className = "ext-info";
    const name = document.createElement("div");
    name.className = "ext-name";
    name.textContent = ext.name;
    const ver = document.createElement("div");
    ver.className = "ext-version";
    ver.textContent = ext.version ? "v" + ext.version : "";
    info.appendChild(name);
    info.appendChild(ver);
    row.appendChild(info);

    const actions = document.createElement("div");
    actions.className = "ext-actions";
    if (ext.options_page) {
      actions.appendChild(
        button("Configure", ICONS.configure, () =>
          invoke("configure_extension", { id: ext.id }).catch((e) => setStatus(String(e), true))
        )
      );
    }
    actions.appendChild(button("Update", ICONS.update, () => doUpdate(ext)));
    actions.appendChild(button("Delete", ICONS.delete, () => doDelete(ext)));
    row.appendChild(actions);

    listEl.appendChild(row);
  }
}

async function doInstall() {
  const src = srcInput.value.trim();
  if (!src) {
    setStatus("Enter the folder path of an unpacked extension.", true);
    return;
  }
  try {
    await invoke("install_extension", { src });
    setStatus("Installed. Open a new tab for it to load.");
    srcInput.value = "";
    await refresh();
  } catch (e) {
    setStatus(String(e), true);
  }
}

async function doUpdate(ext) {
  const src = srcInput.value.trim();
  if (!src) {
    setStatus("Enter the new version's folder path above, then click Update on " + ext.name + " again.", true);
    return;
  }
  try {
    await invoke("update_extension", { id: ext.id, src });
    setStatus("Updated " + ext.name + ". Open a new tab for changes to load.");
    srcInput.value = "";
    await refresh();
  } catch (e) {
    setStatus(String(e), true);
  }
}

async function doDelete(ext) {
  try {
    await invoke("delete_extension", { id: ext.id });
    setStatus("Deleted " + ext.name + ".");
    await refresh();
  } catch (e) {
    setStatus(String(e), true);
  }
}

installBtn.addEventListener("click", doInstall);
srcInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") doInstall();
});

refresh();