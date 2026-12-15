# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The general public: people who download browser-rust and use it as their everyday browser on Windows. The developer is also the primary tester during development.

## Product Purpose

A lightweight, fast web browser. It exists to give people a browser that opens quickly, stays out of the way, and browses smoothly. Success means fast startup and navigation, minimal chrome, and no noticeable bloat.

## Positioning

Lightweight and fast: a minimal-chrome browser where the UI gets out of the way (compact tab mode, side tab strip, icon-only controls) — something heavyweight browsers like Chrome or Edge cannot truthfully copy without shedding their own baggage.

## Operating Context

Windows desktop. Users browse the web in tabs (top strip, side strip, or compact favicon-only), type URLs in the URL bar, and manage extensions through the built-in extension manager. Settings (theme) live in a modal.

## Capabilities and Constraints

- Tabs: top, side, and compact (favicon-only) layouts; favicons always shown.
- URL bar with Go; side mode moves the URL bar and buttons into the side strip.
- Extension manager: install, update, delete, configure extensions.
- Settings modal with 5 themes (light, sand, slate, dark, colorful), persisted per user.
- Frontend is plain HTML/JS/CSS with no npm or bundler; Rust (Tauri v2) backend.
- WebView2 requires consistent browser-extension settings across environments sharing the user-data folder.
- Undecided: packaging/distribution details for a public release.

## Evidence on Hand

None yet: no brand assets, logo, testimonials, or press. Do not fabricate any.

## Product Principles

1. Lightweight and fast first: every feature must earn its weight.
2. Minimal chrome: the UI recedes; content is the product.
3. Built for the public: ship-quality behavior, not just a personal tool.
4. No bloat: no dependencies or features that do not serve browsing.