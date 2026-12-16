// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use std::collections::HashSet;
use std::sync::{Mutex, MutexGuard};
use tauri::{
    webview::{PageLoadEvent, WebviewBuilder}, AppHandle, Emitter, Manager, PhysicalPosition, PhysicalSize, Url,
    WebviewUrl, WebviewWindowBuilder, WindowEvent,
};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::fs;
use std::path::{Path, PathBuf};

/// Height of the tab strip in the main window (top layout).
const TAB_BAR_HEIGHT: u32 = 36;
/// Height of the URL bar in the main window; the tab webviews sit below it.
/// Keep in sync with .tabbar and .urlbar in src/styles.css.
const URL_BAR_HEIGHT: u32 = 48;
/// Total chrome height above the tab webviews (top layout).
const CHROME_HEIGHT: u32 = TAB_BAR_HEIGHT + URL_BAR_HEIGHT;
/// Width of the vertical tab strip in side layout. Keep in sync with
/// body.side in src/styles.css.
const SIDE_TABS_WIDTH: u32 = 200;
/// Width of the vertical tab strip in side layout with compact (favicon-only) tabs.
const SIDE_TABS_WIDTH_COMPACT: u32 = 40;

/// A browser tab as sent to the frontend.
#[derive(Clone, Serialize)]
struct TabInfo {
    label: String,
    url: String,
    title: String,
    active: bool,
}

/// Internal tab record kept in state.
#[derive(Clone)]
struct Tab {
    label: String,
    url: String,
    title: String,
}

/// A saved bookmark.
#[derive(Clone, Serialize, Deserialize)]
struct Bookmark {
    title: String,
    url: String,
}

/// A tab as persisted to disk.
#[derive(Clone, Serialize, Deserialize)]
struct SavedTab {
    url: String,
    #[serde(default)]
    title: String,
}

/// Everything persisted across restarts.
#[derive(Default, Serialize, Deserialize)]
struct SavedState {
    #[serde(default)]
    tabs: Vec<SavedTab>,
    #[serde(default)]
    active: Option<usize>,
    #[serde(default)]
    bookmarks: Vec<Bookmark>,
}

#[derive(Default)]
struct TabState {
    tabs: Vec<Tab>,
    active: Option<String>,
    next_id: u32,
    /// Tab strip on the left instead of the top.
    side: bool,
    /// Tabs show only the favicon.
    compact: bool,
    /// Main window device pixel ratio, reported by the frontend. Tauri's
    /// scale_factor() can disagree with the webview's actual DPI (1.0 on a
    /// 125% monitor), so the frontend is the source of truth. 0 = unknown.
    scale: f64,
    /// Saved bookmarks, persisted to disk.
    bookmarks: Vec<Bookmark>,
    /// Tabs whose audio-playing event has already been subscribed, so we only
    /// register the WebView2 handler once per tab (not on every navigation).
    audio_watched: HashSet<String>,
}

/// Lock the tab state. `.inner()` yields the long-lived managed-state borrow so
/// the guard is not tied to the temporary `State` wrapper.
fn tabs_lock(app: &AppHandle) -> MutexGuard<'_, TabState> {
    app.state::<Mutex<TabState>>().inner().lock().unwrap()
}

/// Where tabs + bookmarks are persisted across restarts.
fn state_path(app: &AppHandle) -> Option<PathBuf> {
    app.path()
        .app_data_dir()
        .ok()
        .map(|d| d.join("state.json"))
}

fn load_state(app: &AppHandle) -> SavedState {
    state_path(app)
        .and_then(|p| fs::read_to_string(p).ok())
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default()
}

/// Persist the current tabs (url/title/active) and bookmarks.
fn save_state(app: &AppHandle) {
    let Some(path) = state_path(app) else {
        return;
    };
    let saved = {
        let st = tabs_lock(app);
        let active = st
            .active
            .as_ref()
            .and_then(|a| st.tabs.iter().position(|t| t.label == *a));
        SavedState {
            tabs: st
                .tabs
                .iter()
                .map(|t| SavedTab {
                    url: t.url.clone(),
                    title: t.title.clone(),
                })
                .collect(),
            active,
            bookmarks: st.bookmarks.clone(),
        }
    };
    if let Some(parent) = path.parent() {
        let _ = fs::create_dir_all(parent);
    }
    if let Ok(json) = serde_json::to_string(&saved) {
        let _ = fs::write(path, json);
    }
}

/// Unpacked extensions directory, applied to every tab webview.
/// Overridable via BROWSER_EXTENSIONS_DIR.
/// shortcut: hardcoded dev path; switch to resource_dir() for a packaged build.
fn extensions_dir() -> std::path::PathBuf {
    std::env::var("BROWSER_EXTENSIONS_DIR")
        .map(std::path::PathBuf::from)
        .unwrap_or_else(|_| std::path::PathBuf::from("G:\\code\\browser-rust\\src-tauri\\extensions"))
}

fn normalize_url(url: &str) -> Result<Url, String> {
    let url = url.trim();
    if url.is_empty() {
        return Err("empty url".into());
    }
    // Already absolute (https://..., about:blank, ...)? Use as-is; otherwise a
    // bare host like "youtube.com" needs the https:// scheme prepended.
    match Url::parse(url) {
        Ok(u) => Ok(u),
        Err(_) => format!("https://{url}").parse().map_err(|e| format!("invalid url: {e}")),
    }
}

/// Snapshot of the current tabs for the frontend.
fn snapshot(app: &AppHandle) -> Vec<TabInfo> {
    let st = tabs_lock(app);
    st.tabs
        .iter()
        .map(|t| TabInfo {
            label: t.label.clone(),
            url: t.url.clone(),
            title: t.title.clone(),
            active: st.active.as_deref() == Some(t.label.as_str()),
        })
        .collect()
}

/// Emit the current tab list to the main window (the URL-bar page) and persist
/// the session so it can be restored on the next launch.
fn emit_tabs(app: &AppHandle) {
    let _ = app.emit_to("main", "tabs-changed", snapshot(app));
    save_state(app);
}

/// Suspend a tab webview if it is not playing audio (Windows only).
/// WebView2's TrySuspend pauses scripts and lets the OS reclaim renderer
/// memory; best-effort, so failures are silently ignored. On other platforms
/// this is a no-op.
#[cfg(windows)]
fn suspend_if_idle(app: &AppHandle, label: &str) {
    use webview2_com::Microsoft::Web::WebView2::Win32::ICoreWebView2_8;
    use webview2_com::TrySuspendCompletedHandler;
    use windows_core::Interface;

    if let Some(wv) = app.get_webview(label) {
        let _ = wv.with_webview(move |pw| {
            let controller = pw.controller();
            if let Ok(webview) = unsafe { controller.CoreWebView2() } {
                if let Ok(wv8) = webview.cast::<ICoreWebView2_8>() {
                    let mut playing: i32 = 0;
                    // BOOL is pub(crate) in windows-core so we can't name it;
                    // transmute through i32 (BOOL = i32, same size/representation).
                    if unsafe { wv8.IsDocumentPlayingAudio(std::mem::transmute(&mut playing)) }.is_ok() && playing != 0 {
                        return;
                    }
                    let handler = TrySuspendCompletedHandler::create(Box::new(
                        |_, _| -> windows_core::Result<()> { Ok(()) },
                    ));
                    let _ = unsafe { wv8.TrySuspend(&handler) };
                }
            }
        });
    }
}

#[cfg(not(windows))]
fn suspend_if_idle(_app: &AppHandle, _label: &str) {}

/// Resume a suspended tab webview (Windows only). No-op on other platforms.
#[cfg(windows)]
fn resume_webview(app: &AppHandle, label: &str) {
    use webview2_com::Microsoft::Web::WebView2::Win32::ICoreWebView2_8;
    use windows_core::Interface;

    if let Some(wv) = app.get_webview(label) {
        let _ = wv.with_webview(move |pw| {
            let controller = pw.controller();
            if let Ok(webview) = unsafe { controller.CoreWebView2() } {
                if let Ok(wv8) = webview.cast::<ICoreWebView2_8>() {
                    let _ = unsafe { wv8.Resume() };
                }
            }
        });
    }
}

#[cfg(not(windows))]
fn resume_webview(_app: &AppHandle, _label: &str) {}

/// Subscribe to a tab's audio-playing changes and forward them to the frontend
/// so the tab strip can show a sound icon while the page makes noise. The event
/// carries no state, so the handler re-queries IsDocumentPlayingAudio. Windows
/// only; a no-op elsewhere.
#[cfg(windows)]
fn watch_audio(app: &AppHandle, label: &str) {
    use webview2_com::Microsoft::Web::WebView2::Win32::ICoreWebView2_8;
    use webview2_com::IsDocumentPlayingAudioChangedEventHandler;
    use windows_core::Interface;

    if let Some(wv) = app.get_webview(label) {
        // Own the handles so the closures below are 'static (with_webview and
        // the COM handler both outlive this function).
        let h = app.clone();
        let label = label.to_string();
        let _ = wv.with_webview(move |pw| {
            let controller = pw.controller();
            if let Ok(webview) = unsafe { controller.CoreWebView2() } {
                if let Ok(wv8) = webview.cast::<ICoreWebView2_8>() {
                    let handler = IsDocumentPlayingAudioChangedEventHandler::create(Box::new(
                        move |sender, _| -> windows_core::Result<()> {
                            let mut playing: i32 = 0;
                            if let Some(wv) = sender {
                                if let Ok(wv8) = wv.cast::<ICoreWebView2_8>() {
                                    // BOOL is pub(crate) in windows-core, so transmute via i32.
                                    let _ = unsafe {
                                        wv8.IsDocumentPlayingAudio(std::mem::transmute(&mut playing))
                                    };
                                }
                            }
                            let _ = h.emit_to(
                                "main",
                                "tab-audio-changed",
                                serde_json::json!({ "label": label, "playing": playing != 0 }),
                            );
                            Ok(())
                        },
                    ));
                    // The token is an out-param; we never remove the handler, so
                    // we just hand it a scratch i64 and ignore the value.
                    let mut token: i64 = 0;
                    let _ = unsafe { wv8.add_IsDocumentPlayingAudioChanged(&handler, &mut token) };
                }
            }
        });
    }
}

#[cfg(not(windows))]
fn watch_audio(_app: &AppHandle, _label: &str) {}

/// Show `active` and hide every other tab webview.
fn show_only(app: &AppHandle, active: &str) {
    let labels: Vec<String> = {
        let st = tabs_lock(app);
        st.tabs.iter().map(|t| t.label.clone()).collect()
    };
    for label in &labels {
        if let Some(wv) = app.get_webview(label) {
            let _ = if label == active { wv.show() } else { wv.hide() };
        }
    }
    resume_webview(app, active);
}

/// Make `label` the active tab.
fn activate_label(app: &AppHandle, label: &str) {
    let old_active = {
        let mut st = tabs_lock(app);
        let old = st.active.clone();
        st.active = Some(label.to_string());
        old
    };
    if let Some(old) = &old_active {
        if old != label {
            suspend_if_idle(app, old);
        }
    }
    show_only(app, label);
    emit_tabs(app);
}

/// Convert a logical (CSS) pixel value to physical pixels for the current
/// monitor scale, so layout constants stay monitor-independent.
fn css_to_phys(v: u32, scale: f64) -> u32 {
    ((v as f64) * scale).round() as u32
}

#[cfg(test)]
mod tests {
    use super::css_to_phys;

    #[test]
    fn css_to_phys_scales_with_monitor() {
        assert_eq!(css_to_phys(200, 1.0), 200);
        assert_eq!(css_to_phys(200, 1.5), 300);
        assert_eq!(css_to_phys(40, 1.25), 50);
        assert_eq!(css_to_phys(84, 2.0), 168);
    }
}

/// Where tab webviews go, given the current layout. Keep in sync with the
/// grid in src/styles.css (body / body.side). The layout constants are logical
/// (CSS) pixels; convert to physical pixels with the window's scale factor so
/// the webview aligns with the strip on any monitor.
fn tab_geometry(app: &AppHandle) -> Option<(PhysicalPosition<i32>, PhysicalSize<u32>)> {
    let main = app.get_window("main")?;
    let size = main.inner_size().ok()?;
    let st = tabs_lock(app);
    let scale = if st.scale > 0.0 { st.scale } else { 1.0 };
    let to_phys = |v: u32| css_to_phys(v, scale);
    if st.side {
        // URL bar lives in the left strip, so the webview fills the whole
        // right column from the top.
        let w = to_phys(if st.compact { SIDE_TABS_WIDTH_COMPACT } else { SIDE_TABS_WIDTH });
        Some((
            PhysicalPosition::new(w as i32, 0),
            PhysicalSize::new(size.width.saturating_sub(w), size.height),
        ))
    } else {
        let h = to_phys(CHROME_HEIGHT);
        Some((
            PhysicalPosition::new(0, h as i32),
            PhysicalSize::new(size.width, size.height.saturating_sub(h)),
        ))
    }
}

/// Create a tab webview with browser extensions enabled.
fn create_tab(app: &AppHandle, label: &str, url: Url) -> Result<(), String> {
    let main = app.get_window("main").ok_or("main window missing")?;
    let (position, size) = tab_geometry(app).ok_or("main window missing")?;
    let dir = extensions_dir();
    main.add_child(
        WebviewBuilder::new(label, WebviewUrl::External(url))
            .browser_extensions_enabled(true)
            .extensions_path(&dir)
            .on_document_title_changed({
                let h = app.clone();
                move |webview, title| {
                    let label = webview.label().to_string();
                    {
                        let mut st = tabs_lock(&h);
                        if let Some(tab) = st.tabs.iter_mut().find(|t| t.label == label) {
                            tab.title = title;
                        }
                    }
                    emit_tabs(&h);
                }
            })
            // Keep the tab's URL in sync with the page as it navigates (link
            // clicks, redirects), so the URL bar reflects the current page.
            .on_page_load({
                let h = app.clone();
                move |webview, payload| {
                    if !matches!(payload.event(), PageLoadEvent::Finished) {
                        return;
                    }
                    let label = webview.label().to_string();
                    let url = payload.url().to_string();
                    let first_load = {
                        let mut st = tabs_lock(&h);
                        if let Some(tab) = st.tabs.iter_mut().find(|t| t.label == label) {
                            tab.url = url;
                        }
                        st.audio_watched.insert(label.clone())
                    };
                    // Subscribe to audio changes once, on the tab's first load.
                    if first_load {
                        watch_audio(&h, &label);
                    }
                    emit_tabs(&h);
                }
            }),
        position,
        size,
    )
    .map_err(|e| e.to_string())?;
    Ok(())
}

/// Create a new tab, register it, and make it active.
fn open_tab_inner(app: &AppHandle, url: Url) -> Result<(), String> {
    let label = {
        let mut st = tabs_lock(app);
        st.next_id += 1;
        format!("tab-{}", st.next_id)
    };
    create_tab(app, &label, url.clone())?;
    let old_active = {
        let mut st = tabs_lock(app);
        st.tabs.push(Tab {
            label: label.clone(),
            url: url.to_string(),
            title: String::new(),
        });
        let old = st.active.clone();
        st.active = Some(label.clone());
        old
    };
    if let Some(old) = &old_active {
        if old != &label {
            suspend_if_idle(app, old);
        }
    }
    show_only(app, &label);
    emit_tabs(app);
    Ok(())
}

#[tauri::command]
fn open_tab(app: AppHandle, url: String) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        let parsed = match normalize_url(&url) {
            Ok(u) => u,
            Err(e) => {
                eprintln!("open_tab failed: {e}");
                return;
            }
        };
        if let Err(e) = open_tab_inner(&handle, parsed) {
            eprintln!("open_tab failed: {e}");
        }
    });
    Ok(())
}

#[tauri::command]
fn close_tab(app: AppHandle, label: String) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        if let Some(wv) = handle.get_webview(&label) {
            let _ = wv.close();
        }
        let new_active = {
            let mut st = tabs_lock(&handle);
            if let Some(pos) = st.tabs.iter().position(|t| t.label == label) {
                st.tabs.remove(pos);
                if st.active.as_deref() == Some(label.as_str()) {
                    let idx = pos.min(st.tabs.len().saturating_sub(1));
                    st.active = st.tabs.get(idx).map(|t| t.label.clone());
                }
            }
            st.active.clone()
        };
        if let Some(active) = &new_active {
            show_only(&handle, active);
        }
        emit_tabs(&handle);
    });
    Ok(())
}

#[tauri::command]
fn activate_tab(app: AppHandle, label: String) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        let valid = {
            let st = tabs_lock(&handle);
            st.tabs.iter().any(|t| t.label == label)
        };
        if valid {
            activate_label(&handle, &label);
        }
    });
    Ok(())
}

/// Reorder the tab strip to match `labels` (drag-and-drop in the frontend).
/// Tabs the caller didn't mention keep their relative order at the end, so a
/// partial or stale list can never lose tabs. The new order is persisted by
/// emit_tabs -> save_state, and restored in order on the next launch.
#[tauri::command]
fn reorder_tabs(app: AppHandle, labels: Vec<String>) -> Result<(), String> {
    {
        let mut st = tabs_lock(&app);
        let mut ordered: Vec<Tab> = Vec::with_capacity(st.tabs.len());
        for label in &labels {
            if let Some(pos) = st.tabs.iter().position(|t| &t.label == label) {
                ordered.push(st.tabs.remove(pos));
            }
        }
        ordered.extend(st.tabs.drain(..));
        st.tabs = ordered;
    }
    emit_tabs(&app);
    Ok(())
}

#[tauri::command]
fn navigate(app: AppHandle, url: String) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        let parsed = match normalize_url(&url) {
            Ok(u) => u,
            Err(e) => {
                eprintln!("navigate failed: {e}");
                return;
            }
        };
        let active = {
            let st = tabs_lock(&handle);
            st.active.clone()
        };
        // Navigate the active tab in place if it still exists.
        if let Some(label) = active.as_deref() {
            if let Some(wv) = handle.get_webview(label) {
                if let Err(e) = wv.navigate(parsed.clone()) {
                    eprintln!("navigate failed: {e}");
                    return;
                }
                {
                    let mut st = tabs_lock(&handle);
                    if let Some(t) = st.tabs.iter_mut().find(|t| t.label == label) {
                        t.url = parsed.to_string();
                    }
                }
                emit_tabs(&handle);
                return;
            }
        }
        // No active tab: open a new one.
        if let Err(e) = open_tab_inner(&handle, parsed) {
            eprintln!("navigate failed: {e}");
        }
    });
    Ok(())
}

#[tauri::command]
fn list_tabs(app: AppHandle) -> Vec<TabInfo> {
    snapshot(&app)
}

// ---------- Bookmarks ----------

#[tauri::command]
fn list_bookmarks(app: AppHandle) -> Vec<Bookmark> {
    let st = tabs_lock(&app);
    st.bookmarks.clone()
}

#[tauri::command]
fn add_bookmark(app: AppHandle, url: String, title: String) -> Result<(), String> {
    let url = url.trim().to_string();
    if url.is_empty() {
        return Err("empty url".into());
    }
    let mut st = tabs_lock(&app);
    if !st.bookmarks.iter().any(|b| b.url == url) {
        st.bookmarks.push(Bookmark {
            title: title.trim().to_string(),
            url,
        });
    }
    drop(st);
    save_state(&app);
    Ok(())
}

#[tauri::command]
fn delete_bookmark(app: AppHandle, url: String) -> Result<(), String> {
    let url = url.trim().to_string();
    let mut st = tabs_lock(&app);
    st.bookmarks.retain(|b| b.url != url);
    drop(st);
    save_state(&app);
    Ok(())
}

/// Switch the tab strip between top and side, and toggle compact (favicon-only) tabs.
#[tauri::command]
fn set_tab_layout(app: AppHandle, side: bool, compact: bool) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        {
            let mut st = tabs_lock(&handle);
            st.side = side;
            st.compact = compact;
        }
        reposition_tabs(&handle);
    });
    Ok(())
}

/// The frontend reports its devicePixelRatio (the ground truth for CSS→physical
/// mapping; Tauri's scale_factor() can disagree). Reposition tabs when it changes,
/// e.g. when the window moves between monitors with different scaling.
#[tauri::command]
fn set_scale(app: AppHandle, scale: f64) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        let changed = {
            let mut st = tabs_lock(&handle);
            let changed = (st.scale - scale).abs() > 0.001;
            st.scale = scale;
            changed
        };
        if changed {
            reposition_tabs(&handle);
        }
    });
    Ok(())
}

/// Hide every tab webview while the settings modal is open (the modal lives in
/// the main window's DOM, which the child webview HWNDs would cover), and
/// restore the active tab when it closes.
#[tauri::command]
fn set_modal_open(app: AppHandle, open: bool) -> Result<(), String> {
    let handle = app.clone();
    std::thread::spawn(move || {
        let labels: Vec<String> = {
            let st = tabs_lock(&handle);
            st.tabs.iter().map(|t| t.label.clone()).collect()
        };
        let active: Option<String> = {
            let st = tabs_lock(&handle);
            st.active.clone()
        };
        for label in &labels {
            if let Some(wv) = handle.get_webview(label) {
                let _ = if !open && active.as_deref() == Some(label.as_str()) {
                    wv.show()
                } else {
                    wv.hide()
                };
            }
        }
    });
    Ok(())
}

/// Move and resize every tab webview to fit the current layout.
fn reposition_tabs(app: &AppHandle) {
    let Some((position, size)) = tab_geometry(app) else {
        return;
    };
    let labels: Vec<String> = {
        let st = tabs_lock(app);
        st.tabs.iter().map(|t| t.label.clone()).collect()
    };
    for label in &labels {
        if let Some(wv) = app.get_webview(label) {
            let _ = wv.set_position(position);
            let _ = wv.set_size(size);
        }
    }
}

// ---------- Extension manager ----------

/// An installed extension as sent to the frontend.
#[derive(Clone, Serialize)]
struct ExtensionInfo {
    id: String,
    name: String,
    version: String,
    options_page: Option<String>,
    extension_id: String,
}

#[derive(Deserialize)]
struct Manifest {
    #[serde(default)]
    name: Option<String>,
    #[serde(default)]
    version: Option<String>,
    options_ui: Option<OptionsUi>,
    options_page: Option<String>,
}

#[derive(Deserialize)]
struct OptionsUi {
    page: Option<String>,
}

fn read_manifest(path: &Path) -> Option<Manifest> {
    let content = fs::read_to_string(path.join("manifest.json")).ok()?;
    serde_json::from_str(&content).ok()
}

/// Resolve a manifest `__MSG_key__` placeholder via the extension's _locales.
fn resolve_msg(name: &str, ext_path: &Path) -> String {
    let Some(inner) = name.strip_prefix("__MSG_").and_then(|s| s.strip_suffix("__")) else {
        return name.to_string();
    };
    let locales = ext_path.join("_locales");
    let mut candidates = vec![
        locales.join("en_US").join("messages.json"),
        locales.join("en_GB").join("messages.json"),
        locales.join("en").join("messages.json"),
    ];
    if let Ok(entries) = fs::read_dir(&locales) {
        for e in entries.flatten() {
            candidates.push(e.path().join("messages.json"));
        }
    }
    for mf in candidates {
        if let Ok(content) = fs::read_to_string(&mf) {
            if let Ok(v) = serde_json::from_str::<serde_json::Value>(&content) {
                if let Some(msg) = v.get(inner).and_then(|m| m.get("message")).and_then(|m| m.as_str()) {
                    return msg.to_string();
                }
            }
        }
    }
    name.to_string()
}

/// Chromium derives an unpacked extension's ID from SHA-256 of its path
/// (UTF-16LE on Windows), first 16 bytes, each hex nibble mapped to a-p.
/// Verified against the loaded AdBlock Plus ID.
fn extension_id(ext_path: &Path) -> String {
    let path_str = ext_path.to_string_lossy();
    let utf16: Vec<u8> = path_str.encode_utf16().flat_map(|u| u.to_le_bytes()).collect();
    let mut hasher = Sha256::new();
    hasher.update(&utf16);
    let hash = hasher.finalize();
    let mut id = String::with_capacity(32);
    for b in hash.iter().take(16) {
        id.push(char::from_u32(97 + u32::from(b >> 4)).unwrap());
        id.push(char::from_u32(97 + u32::from(b & 0x0f)).unwrap());
    }
    id
}

fn copy_dir(src: &Path, dst: &Path) -> Result<(), String> {
    fs::create_dir_all(dst).map_err(|e| e.to_string())?;
    for entry in fs::read_dir(src).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;
        let ty = entry.file_type().map_err(|e| e.to_string())?;
        let dest = dst.join(entry.file_name());
        if ty.is_dir() {
            copy_dir(&entry.path(), &dest)?;
        } else {
            fs::copy(entry.path(), &dest).map_err(|e| e.to_string())?;
        }
    }
    Ok(())
}

fn valid_id(id: &str) -> bool {
    !id.is_empty() && !id.contains("..") && !id.contains('/') && !id.contains('\\')
}

#[tauri::command]
fn list_extensions() -> Vec<ExtensionInfo> {
    let mut out = Vec::new();
    if let Ok(entries) = fs::read_dir(extensions_dir()) {
        for entry in entries.flatten() {
            let path = entry.path();
            if !path.is_dir() {
                continue;
            }
            let Some(manifest) = read_manifest(&path) else {
                continue;
            };
            let folder = entry.file_name().to_string_lossy().to_string();
            let raw_name = manifest.name.unwrap_or_default();
            let name = resolve_msg(&raw_name, &path);
            let name = if name.trim().is_empty() { folder.clone() } else { name };
            let options_page = manifest
                .options_ui
                .as_ref()
                .and_then(|o| o.page.clone())
                .or(manifest.options_page.clone());
            out.push(ExtensionInfo {
                id: folder,
                name,
                version: manifest.version.unwrap_or_default(),
                options_page,
                extension_id: extension_id(&path),
            });
        }
    }
    out.sort_by(|a, b| a.name.to_lowercase().cmp(&b.name.to_lowercase()));
    out
}

#[tauri::command]
fn install_extension(src: String) -> Result<(), String> {
    let src_path = PathBuf::from(src.trim());
    if !src_path.join("manifest.json").is_file() {
        return Err("source folder has no manifest.json (not an unpacked extension)".into());
    }
    let folder = src_path.file_name().ok_or("invalid source path")?;
    let dst = extensions_dir().join(folder);
    if dst.exists() {
        return Err(format!("extension '{}' is already installed", folder.to_string_lossy()));
    }
    fs::create_dir_all(extensions_dir()).map_err(|e| e.to_string())?;
    copy_dir(&src_path, &dst)?;
    Ok(())
}

#[tauri::command]
fn delete_extension(id: String) -> Result<(), String> {
    let id = id.trim();
    if !valid_id(id) {
        return Err("invalid extension id".into());
    }
    let path = extensions_dir().join(id);
    if !path.is_dir() {
        return Err(format!("extension '{}' not found", id));
    }
    fs::remove_dir_all(&path).map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn update_extension(id: String, src: String) -> Result<(), String> {
    let id = id.trim();
    if !valid_id(id) {
        return Err("invalid extension id".into());
    }
    let src_path = PathBuf::from(src.trim());
    if !src_path.join("manifest.json").is_file() {
        return Err("source folder has no manifest.json (not an unpacked extension)".into());
    }
    let dst = extensions_dir().join(id);
    if dst.exists() {
        fs::remove_dir_all(&dst).map_err(|e| e.to_string())?;
    }
    copy_dir(&src_path, &dst)?;
    Ok(())
}

#[tauri::command]
fn configure_extension(app: AppHandle, id: String) -> Result<(), String> {
    let id = id.trim().to_string();
    if !valid_id(&id) {
        return Err("invalid extension id".into());
    }
    let path = extensions_dir().join(&id);
    let manifest = read_manifest(&path).ok_or_else(|| format!("extension '{}' not found", id))?;
    let options_page = manifest
        .options_ui
        .as_ref()
        .and_then(|o| o.page.clone())
        .or(manifest.options_page.clone())
        .ok_or_else(|| format!("extension '{}' has no options page", id))?;
    let url = format!("chrome-extension://{}/{}", extension_id(&path), options_page);
    let parsed: Url = url.parse().map_err(|e| format!("invalid options url: {e}"))?;
    let handle = app.clone();
    std::thread::spawn(move || {
        if let Err(e) = open_tab_inner(&handle, parsed) {
            eprintln!("configure_extension failed: {e}");
        }
    });
    Ok(())
}

#[tauri::command]
fn open_extension_manager(app: AppHandle) -> Result<(), String> {
    // build() blocks on the command thread (same class as add_child), so run it
    // on a worker thread.
    let handle = app.clone();
    std::thread::spawn(move || {
        if let Some(w) = handle.get_webview_window("extensions") {
            let _ = w.set_focus();
            return;
        }
        match WebviewWindowBuilder::new(&handle, "extensions", WebviewUrl::App("extension-manager.html".into()))
            .title("Extensions")
            .inner_size(560.0, 640.0)
            .browser_extensions_enabled(true)
            .build()
        {
            Ok(win) => {
                let _ = win.set_focus();
            }
            Err(e) => eprintln!("manager window build failed: {e}"),
        }
    });
    Ok(())
}

/// App version, shown by the menu's About item.
#[tauri::command]
fn app_version(app: AppHandle) -> String {
    app.package_info().version.to_string()
}

/// Exit the app: persist the session first, then quit.
#[tauri::command]
fn exit_app(app: AppHandle) {
    save_state(&app);
    app.exit(0);
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            greet,
            navigate,
            open_tab,
            close_tab,
            activate_tab,
            reorder_tabs,
            list_tabs,
            list_bookmarks,
            add_bookmark,
            delete_bookmark,
            set_tab_layout,
            set_scale,
            set_modal_open,
            list_extensions,
            install_extension,
            delete_extension,
            update_extension,
            configure_extension,
            open_extension_manager,
            app_version,
            exit_app
        ])
        .setup(|app| {
            app.manage(Mutex::new(TabState::default()));
            // Create the main window programmatically with browser extensions
            // enabled. WebView2 requires AreBrowserExtensionsEnabled to match
            // across every environment sharing the user-data folder; the tab
            // webviews enable it, so the main window must too, or creation of a
            // child webview fails with 0x8007139F. No extensions_path is set here,
            // so nothing loads on the URL-bar page itself.
            let main = WebviewWindowBuilder::new(
                app.handle(),
                "main",
                WebviewUrl::App("index.html".into()),
            )
            .title("browser-rust")
            .inner_size(800.0, 600.0)
            .browser_extensions_enabled(true)
            .build()
            .expect("main window");
            let handle = app.handle().clone();
            let handle_for_args = handle.clone();
            main.on_window_event(move |event| {
                // Reposition on resize and on monitor moves that change the
                // scale factor, so the webview stays aligned with the CSS strip.
                if let WindowEvent::Resized(_) | WindowEvent::ScaleFactorChanged { .. } = event {
                    reposition_tabs(&handle);
                }
            });

            // Restore the previous session's tabs, then open any URL passed on
            // the command line (e.g. `browser-rust youtube.com`).
            let url_arg = std::env::args().nth(1);
            std::thread::spawn(move || {
                std::thread::sleep(std::time::Duration::from_millis(500));
                let state = load_state(&handle_for_args);
                // Load bookmarks into memory before opening tabs, so the first
                // save_state (triggered by tab-open) does not wipe them.
                {
                    let mut st = tabs_lock(&handle_for_args);
                    st.bookmarks = state.bookmarks.clone();
                }
                for t in &state.tabs {
                    if let Ok(u) = normalize_url(&t.url) {
                        if let Err(e) = open_tab_inner(&handle_for_args, u) {
                            eprintln!("restore failed: {e}");
                        }
                    }
                }
                if let Some(url) = url_arg {
                    if let Ok(u) = normalize_url(&url) {
                        if let Err(e) = open_tab_inner(&handle_for_args, u) {
                            eprintln!("failed to open {url}: {e}");
                        }
                    }
                }
                if let Some(idx) = state.active {
                    let label = {
                        let st = tabs_lock(&handle_for_args);
                        st.tabs.get(idx).map(|t| t.label.clone())
                    };
                    if let Some(l) = label {
                        activate_label(&handle_for_args, &l);
                    }
                }
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}