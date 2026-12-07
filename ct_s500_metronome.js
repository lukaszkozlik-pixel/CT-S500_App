// Casio CT-S500 — Moduł interaktywnego przewodnika: Metronom (bez symulatora)
// Obsługuje renderowanie sekcji informacyjnej oraz motyw jasny/ciemny.

(function () {
  "use strict";

  const THEME_KEYS = ["cts500_dsp_theme", "cts500_theme"];
  const STORAGE_STATE_KEY = "cts500_metronome_state";

  const METRONOME_DATA = {
    instrument: "Casio CT-S500",
    title: "Metronom",
    subtitle:
      "Zakres tempa 20–255 BPM, Tap Tempo, metrum / akcent (Off lub 1–16), osobna głośność funkcji oraz praktyczne wskazówki do ćwiczeń i nagrywania.",
    specs: [
      {
        param: "Tempo",
        range: "20–255 BPM",
        control: "Dial / – / + / Tap Tempo",
        notes: "Wspólne tempo dla metronomu, rytmu/akompaniamentu i odtwarzania."
      },
      {
        param: "Metrum / akcent (Beat / Bell)",
        range: "Off lub 1–16",
        control: "Dial / – / +",
        notes: "Off = brak akcentu (równy klik); 1–16 = liczba uderzeń w takcie z akcentem na 1. miarę."
      },
      {
        param: "Głośność metronomu",
        range: "Regulacja poziomu funkcji",
        control: "Function Volume (Metronome)",
        notes: "Pozwala dopasować głośność kliku względem dźwięku gry i akompaniamentu."
      },
      {
        param: "Tryby pracy",
        range: "Solo / Rytm / Rejestrator",
        control: "Panel / funkcje instrumentu",
        notes: "Przydatny przy nauce tempa, grze z podkładem i kontroli równości partii."
      }
    ],
    workflow: [
      {
        step: 1,
        title: "Włączenie i wyłączenie metronomu",
        action: "Przycisk / skrót Metronome na panelu",
        detail:
          "Uruchom metronom na panelu CT-S500, aby usłyszeć równomierny puls. Ponowne użycie przycisku/skrótu wyłącza klik."
      },
      {
        step: 2,
        title: "Ustawienie tempa (20–255 BPM) lub Tap Tempo",
        action: "Dial / – / + lub Tap Tempo",
        detail:
          "Dobierz dokładną wartość w zakresie 20–255 pokrętłem lub przyciskami –/+, albo wystukaj tempo w czasie rzeczywistym przez Tap Tempo."
      },
      {
        step: 3,
        title: "Wybór metrum / akcentu (Off lub 1–16)",
        action: "Parametr metrum / akcentu",
        detail:
          "Ustaw liczbę uderzeń w takcie (1–16), aby wyróżniać pierwszą miarę, albo wybierz Off, jeśli chcesz jednakowy klik na każde uderzenie."
      },
      {
        step: 4,
        title: "Dopasowanie głośności metronomu",
        action: "Function Volume → Metronome",
        detail:
          "Ustaw poziom metronomu tak, aby był czytelny nad akompaniamentem i tonem, ale nie męczył uszu podczas dłuższych ćwiczeń."
      }
    ],
    tipsAndGotchas: [
      {
        title: "Brak słyszalnego kliku po włączeniu",
        tag: "Głośność i odsłuch",
        text: "Sprawdź głośność funkcji (Function Volume dla Metronome), główny suwak/pokrętło VOLUME oraz podłączenie słuchawek."
      },
      {
        title: "Ćwiczenie trudnych fragmentów",
        tag: "Praktyka",
        text: "Zacznij od wolnego tempa (np. 60–80 BPM) z wyraźnym akcentem (np. 4 lub 3) i podnoś tempo stopniowo co kilka BPM."
      },
      {
        title: "Kiedy wybrać Off zamiast metrum 1–16",
        tag: "Równy puls",
        text: "Opcja Off sprawdza się przy ćwiczeniu nieregularnych fraz, zmian metrum albo gdy akcent na 1. mierze odwraca uwagę od innego podziału."
      },
      {
        title: "Spójność tempa z rytmem i rejestratorem",
        tag: "Synchronizacja",
        text: "Przed nagraniem lub odtworzeniem upewnij się, że tempo i metrum odpowiadają zamierzonemu rytmowi/frazie."
      }
    ]
  };

  function getSavedTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;

    for (const key of THEME_KEYS) {
      try {
        const val = localStorage.getItem(key);
        if (val === "light" || val === "dark") return val;
      } catch (_) {}
    }

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  function saveTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    for (const key of THEME_KEYS) {
      try {
        localStorage.setItem(key, theme);
      } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent("cts500:themechange", { detail: { theme } }));
  }

  function loadSavedState() {
    const defaults = {
      theme: getSavedTheme(),
      tab: "overview" // overview | guide
    };
    try {
      const raw = sessionStorage.getItem(STORAGE_STATE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        theme: getSavedTheme(),
        tab: parsed.tab === "guide" ? "guide" : "overview"
      };
    } catch (_) {
      return defaults;
    }
  }

  function persistState(state) {
    try {
      sessionStorage.setItem(STORAGE_STATE_KEY, JSON.stringify({ tab: state.tab }));
    } catch (_) {}
  }

  function getIndexUrl() {
    const root = document.getElementById("metronome-app") || document.getElementById("dsp-app");
    if (root && root.dataset.indexUrl) return root.dataset.indexUrl;
    if (typeof window.DSP_INDEX_URL === "string" && window.DSP_INDEX_URL) return window.DSP_INDEX_URL;
    return "index.html";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function injectStyles() {
    if (document.getElementById("ct-s500-metronome-styles")) return;
    const style = document.createElement("style");
    style.id = "ct-s500-metronome-styles";
    style.textContent = `
      :root,
      :root[data-theme="dark"] {
        --met-bg: #0f131a;
        --met-panel: #171d28;
        --met-panel-2: #1f2736;
        --met-text: #eef2f7;
        --met-muted: #9aa7bd;
        --met-accent: #4da3ff;
        --met-accent-soft: rgba(77, 163, 255, 0.16);
        --met-border: #2a3548;
        --met-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      }
      :root[data-theme="light"] {
        --met-bg: #f4f7fb;
        --met-panel: #ffffff;
        --met-panel-2: #eef2f7;
        --met-text: #141b26;
        --met-muted: #526075;
        --met-accent: #1967d2;
        --met-accent-soft: rgba(25, 103, 210, 0.12);
        --met-border: #d5dde8;
        --met-shadow: 0 8px 24px rgba(20, 27, 38, 0.08);
      }
      .met-wrap {
        max-width: 1240px;
        margin: 0 auto;
        padding: 24px 18px 64px;
        color: var(--met-text);
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      }
      .met-header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: flex-start;
        gap: 14px;
        margin-bottom: 16px;
      }
      .met-title-row {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        margin-bottom: 6px;
      }
      .met-title-row h1, .met-title-row h2 {
        margin: 0;
        font-size: 1.55rem;
      }
      .met-badge {
        background: var(--met-accent-soft);
        color: var(--met-accent);
        padding: 3px 9px;
        border-radius: 6px;
        font-size: 0.78rem;
        font-weight: 700;
      }
      .met-subtitle {
        margin: 0;
        color: var(--met-muted);
        font-size: 0.94rem;
        max-width: 780px;
      }
      .met-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .met-btn {
        background: var(--met-panel);
        color: var(--met-text);
        border: 1px solid var(--met-border);
        padding: 8px 13px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        font-size: 0.86rem;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-shadow: var(--met-shadow);
      }
      .met-btn:hover {
        border-color: var(--met-accent);
        color: var(--met-accent);
      }
      .met-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 18px;
      }
      .met-tab {
        background: var(--met-panel);
        color: var(--met-muted);
        border: 1px solid var(--met-border);
        padding: 8px 14px;
        border-radius: 8px;
        cursor: pointer;
        font-weight: 600;
        font-size: 0.88rem;
      }
      .met-tab.active {
        background: var(--met-accent-soft);
        color: var(--met-text);
        border-color: var(--met-accent);
      }
      .met-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(275px, 1fr));
        gap: 12px;
      }
      .met-card {
        background: var(--met-panel);
        border: 1px solid var(--met-border);
        border-radius: 10px;
        padding: 14px;
      }
      .met-card h3, .met-card h4 {
        margin: 0 0 6px;
        font-size: 1.02rem;
      }
      .met-card p {
        margin: 0;
        color: var(--met-muted);
        font-size: 0.88rem;
      }
      .met-table-wrap {
        overflow-x: auto;
        margin-bottom: 16px;
      }
      .met-table {
        width: 100%;
        border-collapse: collapse;
        background: var(--met-panel);
        border-radius: 8px;
        font-size: 0.88rem;
      }
      .met-table th, .met-table td {
        border-bottom: 1px solid var(--met-border);
        padding: 9px 11px;
        text-align: left;
      }
      .met-table th {
        color: var(--met-muted);
        font-weight: 600;
      }
      .met-step-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-bottom: 6px;
      }
      .met-step-num {
        font-weight: 700;
        font-size: 0.8rem;
      }
    `;
    document.head.appendChild(style);
  }

  const state = loadSavedState();

  function renderOverview() {
    return `
      <div class="met-table-wrap">
        <table class="met-table">
          <thead>
            <tr>
              <th>Element</th>
              <th>Zakres / opcje</th>
              <th>Sterowanie</th>
              <th>Opis praktyczny</th>
            </tr>
          </thead>
          <tbody>
            ${METRONOME_DATA.specs
              .map(
                (s) => `
              <tr>
                <td><strong>${escapeHtml(s.param)}</strong></td>
                <td><code>${escapeHtml(s.range)}</code></td>
                <td>${escapeHtml(s.control)}</td>
                <td>${escapeHtml(s.notes)}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="met-grid">
        ${METRONOME_DATA.tipsAndGotchas
          .map(
            (item) => `
          <article class="met-card">
            <div class="met-step-head">
              <span class="met-badge">${escapeHtml(item.tag)}</span>
            </div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.text)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderGuide() {
    return `
      <div class="met-grid">
        ${METRONOME_DATA.workflow
          .map(
            (w) => `
          <article class="met-card">
            <div class="met-step-head">
              <span class="met-step-num">Krok ${w.step}</span>
              <span class="met-badge">${escapeHtml(w.action)}</span>
            </div>
            <h4>${escapeHtml(w.title)}</h4>
            <p>${escapeHtml(w.detail)}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function render() {
    injectStyles();
    const root = document.getElementById("metronome-app") || document.getElementById("dsp-app") || document.body;
    const isDark = state.theme === "dark";
    const themeLabel = isDark ? "☀️ Jasny motyw" : "🌙 Ciemny motyw";
    const indexUrl = getIndexUrl();

    const tabContent = state.tab === "guide" ? renderGuide() : renderOverview();

    root.innerHTML = `
      <section class="met-wrap" aria-label="Moduł Metronom — Casio CT-S500">
        <header class="met-header">
          <div>
            <div class="met-title-row">
              <h2>${escapeHtml(METRONOME_DATA.title)}</h2>
              <span class="met-badge">${escapeHtml(METRONOME_DATA.instrument)}</span>
              <span class="met-badge">20–255 BPM • Off / 1–16</span>
            </div>
            <p class="met-subtitle">${escapeHtml(METRONOME_DATA.subtitle)}</p>
          </div>
          <div class="met-actions">
            <a href="${escapeHtml(indexUrl)}" class="met-btn">← Index</a>
            <button type="button" id="metThemeBtn" class="met-btn" aria-pressed="${!isDark}">${themeLabel}</button>
          </div>
        </header>

        <nav class="met-tabs" role="tablist">
          <button type="button" class="met-tab ${state.tab === "overview" ? "active" : ""}" data-met-tab="overview">Parametry i wskazówki</button>
          <button type="button" class="met-tab ${state.tab === "guide" ? "active" : ""}" data-met-tab="guide">Obsługa krok po kroku</button>
        </nav>

        <div class="met-body">${tabContent}</div>
      </section>
    `;

    bindEvents();
  }

  function bindEvents() {
    const themeBtn = document.getElementById("metThemeBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveTheme(state.theme);
        render();
      });
    }

    document.querySelectorAll("[data-met-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.metTab;
        persistState(state);
        render();
      });
    });
  }

  window.addEventListener("cts500:themechange", (e) => {
    const nextTheme = e && e.detail && e.detail.theme;
    if ((nextTheme === "light" || nextTheme === "dark") && nextTheme !== state.theme) {
      state.theme = nextTheme;
      render();
    }
  });

  window.addEventListener("storage", (e) => {
    if (THEME_KEYS.includes(e.key) && (e.newValue === "light" || e.newValue === "dark")) {
      if (e.newValue !== state.theme) {
        state.theme = e.newValue;
        document.documentElement.setAttribute("data-theme", state.theme);
        render();
      }
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();