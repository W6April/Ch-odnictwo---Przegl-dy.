// Tabela ciśnień względnych [barG] -> temperatura nasycenia [°C]
const PT_TABLES = {
  R449A: [
    { p: 0.5, dew: -35.2, bubble: -39.8 },
    { p: 1.0, dew: -27.5, bubble: -32.0 },
    { p: 1.5, dew: -21.3, bubble: -25.7 },
    { p: 2.0, dew: -16.1, bubble: -20.5 },
    { p: 2.5, dew: -11.6, bubble: -15.9 },
    { p: 3.0, dew: -7.6,  bubble: -11.9 },
    { p: 3.5, dew: -4.0,  bubble: -8.2 },
    { p: 4.0, dew: -0.7,  bubble: -4.9 },
    { p: 4.5, dew: 2.4,   bubble: -1.8 },
    { p: 5.0, dew: 5.2,   bubble: 1.0 },
    { p: 10.0, dew: 25.4, bubble: 21.3 },
    { p: 12.0, dew: 31.3, bubble: 27.3 },
    { p: 14.0, dew: 36.5, bubble: 32.6 },
    { p: 16.0, dew: 41.2, bubble: 37.3 },
    { p: 18.0, dew: 45.4, bubble: 41.6 },
    { p: 20.0, dew: 49.3, bubble: 45.6 },
    { p: 22.0, dew: 52.9, bubble: 49.3 }
  ],
  R404A: [
    { p: 0.5, dew: -37.2, bubble: -37.9 },
    { p: 1.0, dew: -29.5, bubble: -30.2 },
    { p: 1.5, dew: -23.3, bubble: -24.0 },
    { p: 2.0, dew: -18.1, bubble: -18.8 },
    { p: 2.5, dew: -13.6, bubble: -14.3 },
    { p: 3.0, dew: -9.6,  bubble: -10.3 },
    { p: 3.5, dew: -6.0,  bubble: -6.7 },
    { p: 4.0, dew: -2.7,  bubble: -3.4 },
    { p: 4.5, dew: 0.4,   bubble: -0.3 },
    { p: 5.0, dew: 3.2,   bubble: 2.5 },
    { p: 10.0, dew: 23.3, bubble: 22.7 },
    { p: 12.0, dew: 29.2, bubble: 28.6 },
    { p: 14.0, dew: 34.4, bubble: 33.8 },
    { p: 16.0, dew: 39.0, bubble: 38.4 },
    { p: 18.0, dew: 43.2, bubble: 42.6 },
    { p: 20.0, dew: 47.0, bubble: 46.5 },
    { p: 22.0, dew: 50.6, bubble: 50.1 }
  ],
  R134a: [
    { p: 0.5, dew: -18.7, bubble: -18.7 },
    { p: 1.0, dew: -10.1, bubble: -10.1 },
    { p: 1.5, dew: -3.1,  bubble: -3.1 },
    { p: 2.0, dew: 2.9,   bubble: 2.9 },
    { p: 2.5, dew: 8.1,   bubble: 8.1 },
    { p: 3.0, dew: 12.7,  bubble: 12.7 },
    { p: 6.0, dew: 31.3,  bubble: 31.3 },
    { p: 8.0, dew: 40.3,  bubble: 40.3 },
    { p: 10.0, dew: 47.7, bubble: 47.7 },
    { p: 12.0, dew: 54.1, bubble: 54.1 }
  ],
  R290: [
    { p: 0.5, dew: -31.8, bubble: -31.8 },
    { p: 1.0, dew: -23.3, bubble: -23.3 },
    { p: 1.5, dew: -16.4, bubble: -16.4 },
    { p: 2.0, dew: -10.5, bubble: -10.5 },
    { p: 2.5, dew: -5.4,  bubble: -5.4 },
    { p: 3.0, dew: -0.9,  bubble: -0.9 },
    { p: 3.5, dew: 3.2,   bubble: 3.2 },
    { p: 8.0, dew: 26.8,  bubble: 26.8 },
    { p: 10.0, dew: 34.0, bubble: 34.0 },
    { p: 12.0, dew: 40.3, bubble: 40.3 },
    { p: 14.0, dew: 45.9, bubble: 45.9 }
  ],
  R410A: [
    { p: 3.0, dew: -15.3, bubble: -15.4 },
    { p: 4.0, dew: -9.0,  bubble: -9.1 },
    { p: 5.0, dew: -3.6,  bubble: -3.7 },
    { p: 6.0, dew: 1.2,   bubble: 1.1 },
    { p: 7.0, dew: 5.5,   bubble: 5.4 },
    { p: 16.0, dew: 30.8, bubble: 30.7 },
    { p: 20.0, dew: 38.6, bubble: 38.5 },
    { p: 24.0, dew: 45.3, bubble: 45.2 },
    { p: 28.0, dew: 51.2, bubble: 51.1 }
  ]
};

const STORAGE_KEY = "hvac_checklist_state_v3";
const SITES_KEY = "hvac_sites_db_v1";

let sites = []; // Lista zapisanych obiektów z historią wizyt

let state = {
  focusMode: false,
  currentStepIdx: 0,
  activeSiteId: "",
  meta: { clientName: "", unitModel: "", foundState: "", generalNotes: "" },
  calc: { refrigerant: "R449A", lp: "", suctionTemp: "", hp: "", liquidTemp: "" },
  amps: { fla: "", l1: "", l2: "", l3: "" },
  steps: {}
};

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

function loadData() {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) state = { ...state, ...JSON.parse(savedState) };
    const savedSites = localStorage.getItem(SITES_KEY);
    if (savedSites) sites = JSON.parse(savedSites);
  } catch (e) {
    console.warn("Błąd odczytu pamięci lokalnej", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    alert("Brak miejsca w pamięci przeglądarki (zbyt wiele zdjęć). Usuń część zdjęć.");
  }
}

function saveSites() {
  try {
    localStorage.setItem(SITES_KEY, JSON.stringify(sites));
    updateSitesUI();
  } catch (e) {
    alert("Brak miejsca w pamięci na zapis bazy obiektów.");
  }
}

// --- ZARZĄDZANIE BAZĄ OBIEKTÓW ---

function updateSitesUI() {
  document.getElementById("sitesCount").textContent = sites.length;

  // Aktualizacja listy rozwijanej w zakładce Przegląd
  const select = document.getElementById("activeSiteSelect");
  const currentVal = state.activeSiteId;
  select.innerHTML = `<option value="">-- Nowy / Jednorazowy obiekt (bez wyboru z bazy) --</option>`;
  sites.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s.id;
    opt.textContent = `${s.name}${s.address ? " (" + s.address + ")" : ""}`;
    select.appendChild(opt);
  });
  select.value = currentVal || "";
  renderLastVisitBanner();
  renderSitesList();
}

function renderLastVisitBanner() {
  const banner = document.getElementById("lastVisitBanner");
  const site = sites.find(s => s.id === state.activeSiteId);
  if (!site) {
    banner.classList.add("hidden");
    return;
  }

  let html = `<div><strong>Obiekt z bazy:</strong> ${site.name}</div>`;
  if (site.controller) html += `<div><strong>Sterownik:</strong> ${site.controller} | <strong>Zawór:</strong> ${site.expansion || "—"}</div>`;
  if (site.staticNotes) html += `<div style="color:#fde68a; margin-top:4px;"><strong>Uwaga stała:</strong> ${site.staticNotes}</div>`;

  if (site.visits && site.visits.length > 0) {
    const last = site.visits[0];
    html += `
      <div style="margin-top:8px; padding-top:8px; border-top:1px solid rgba(59,130,246,0.3);">
        <div><strong>Ostatnia wizyta (${last.date}):</strong></div>
        <div><em>Zastano wtedy:</em> ${last.foundState || "Brak opisu"}</div>
        <div><em>Pomiary:</em> ${last.measurements || "—"}</div>
        <div><em>Wykonano / Zalecenia:</em> ${last.notes || "—"}</div>
      </div>
    `;
  } else {
    html += `<div style="margin-top:6px; color:#94a3b8;">Brak wcześniejszych wizyt w historii tego obiektu.</div>`;
  }

  banner.innerHTML = html;
  banner.classList.remove("hidden");
}

function renderSitesList() {
  const container = document.getElementById("sitesListContainer");
  const query = document.getElementById("siteSearchInput").value.toLowerCase().trim();
  container.innerHTML = "";

  const filtered = sites.filter(s =>
    s.name.toLowerCase().includes(query) ||
    (s.address && s.address.toLowerCase().includes(query)) ||
    (s.gas && s.gas.toLowerCase().includes(query)) ||
    (s.unit && s.unit.toLowerCase().includes(query))
  );

  if (filtered.length === 0) {
    container.innerHTML = `<p class="subtitle" style="text-align:center; padding:16px;">Brak zapisanych obiektów. Kliknij "+ Nowy punkt", aby dodać pierwszy obiekt.</p>`;
    return;
  }

  filtered.forEach(site => {
    const item = document.createElement("div");
    item.className = "site-item";

    const mapUrl = site.gps
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.gps)}`
      : site.address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`
        : null;

    let historyHtml = "";
    if (site.visits && site.visits.length > 0) {
      historyHtml = `<div class="visit-history-list hidden" id="hist-${site.id}">
        <strong style="font-size:0.85rem;">Historia wizyt (${site.visits.length}):</strong>
        ${site.visits.map(v => `
          <div class="visit-entry">
            <div class="visit-entry-date">${v.date}</div>
            <div><strong>Stan zastany:</strong> ${v.foundState || "—"}</div>
            <div><strong>Pomiary:</strong> ${v.measurements || "—"}</div>
            <div><strong>Wynik / Uwagi:</strong> ${v.notes || "—"}</div>
          </div>
        `).join("")}
      </div>`;
    }

    item.innerHTML = `
      <div class="site-item-header">
        <div>
          <div class="site-item-title">${site.name}</div>
          <div class="site-item-sub">${site.address || "Brak adresu"} ${site.contact ? "• " + site.contact : ""}</div>
        </div>
      </div>

      <div class="site-tags">
        ${site.unit ? `<span class="site-tag">Agregat: ${site.unit}</span>` : ""}
        ${site.gas ? `<span class="site-tag">Czynnik: ${site.gas}</span>` : ""}
        ${site.controller ? `<span class="site-tag">Sterownik: ${site.controller}</span>` : ""}
        ${site.expansion ? `<span class="site-tag">Zawór: ${site.expansion}</span>` : ""}
      </div>

      ${site.staticNotes ? `<div class="site-static-note">${site.staticNotes}</div>` : ""}

      <div class="site-actions-row">
        <button class="btn-primary" data-start-site="${site.id}">Rozpocznij przegląd</button>
        ${mapUrl ? `<a href="${mapUrl}" target="_blank" class="btn-secondary">Nawiguj</a>` : ""}
        ${site.visits && site.visits.length > 0 ? `<button class="btn-secondary" data-toggle-hist="${site.id}">Historia (${site.visits.length})</button>` : ""}
        <button class="btn-secondary" data-edit-site="${site.id}">Edytuj</button>
        <button class="btn-danger-outline" data-del-site="${site.id}">Usuń</button>
      </div>
      ${historyHtml}
    `;

    // Rozpocznij przegląd na tym obiekcie
    item.querySelector(`[data-start-site="${site.id}"]`).addEventListener("click", () => {
      state.activeSiteId = site.id;
      state.meta.clientName = site.name + (site.address ? ` (${site.address})` : "");
      state.meta.unitModel = `${site.unit || ""} | ${site.gas || ""}`.trim();
      if (site.gas) {
        const match = ["R449A", "R404A", "R134a", "R290", "R410A"].find(r => site.gas.toUpperCase().includes(r.toUpperCase()));
        if (match) state.calc.refrigerant = match;
      }
      saveState();
      syncMetaInputs();
      updateSitesUI();
      switchTab("checklist");
    });

    // Historia
    const histBtn = item.querySelector(`[data-toggle-hist="${site.id}"]`);
    if (histBtn) {
      histBtn.addEventListener("click", () => {
        document.getElementById(`hist-${site.id}`).classList.toggle("hidden");
      });
    }

    // Edycja
    item.querySelector(`[data-edit-site="${site.id}"]`).addEventListener("click", () => {
      openSiteForm(site);
    });

    // Usuwanie
    item.querySelector(`[data-del-site="${site.id}"]`).addEventListener("click", () => {
      if (confirm(`Usunąć obiekt "${site.name}" wraz z całą jego historią?`)) {
        sites = sites.filter(x => x.id !== site.id);
        if (state.activeSiteId === site.id) state.activeSiteId = "";
        saveState();
        saveSites();
      }
    });

    container.appendChild(item);
  });
}

function openSiteForm(site = null) {
  const box = document.getElementById("siteFormBox");
  box.classList.remove("hidden");
  document.getElementById("siteFormTitle").textContent = site ? "Edytuj punkt serwisowy" : "Dodaj nowy punkt serwisowy";
  document.getElementById("editSiteId").value = site ? site.id : "";
  document.getElementById("siteName").value = site ? site.name : "";
  document.getElementById("siteAddress").value = site ? site.address : "";
  document.getElementById("siteGps").value = site ? site.gps : "";
  document.getElementById("siteContact").value = site ? site.contact : "";
  document.getElementById("siteUnit").value = site ? site.unit : "";
  document.getElementById("siteGas").value = site ? site.gas : "";
  document.getElementById("siteController").value = site ? site.controller : "";
  document.getElementById("siteExpansion").value = site ? site.expansion : "";
  document.getElementById("siteStaticNotes").value = site ? site.staticNotes : "";
}

function saveSiteFromForm() {
  const name = document.getElementById("siteName").value.trim();
  if (!name) {
    alert("Podaj nazwę obiektu.");
    return;
  }
  const editId = document.getElementById("editSiteId").value;
  const siteData = {
    id: editId || "site-" + Date.now(),
    name,
    address: document.getElementById("siteAddress").value.trim(),
    gps: document.getElementById("siteGps").value.trim(),
    contact: document.getElementById("siteContact").value.trim(),
    unit: document.getElementById("siteUnit").value.trim(),
    gas: document.getElementById("siteGas").value.trim(),
    controller: document.getElementById("siteController").value.trim(),
    expansion: document.getElementById("siteExpansion").value.trim(),
    staticNotes: document.getElementById("siteStaticNotes").value.trim(),
    visits: editId ? (sites.find(s => s.id === editId)?.visits || []) : []
  };

  if (editId) {
    sites = sites.map(s => (s.id === editId ? siteData : s));
  } else {
    sites.unshift(siteData);
  }

  document.getElementById("siteFormBox").classList.add("hidden");
  saveSites();
}

function saveCurrentVisitToSite() {
  let targetSite = sites.find(s => s.id === state.activeSiteId);

  // Jeśli użytkownik wpisał nowy obiekt ręcznie i chce go od razu dodać do bazy
  if (!targetSite) {
    const manualName = state.meta.clientName.trim();
    if (!manualName) {
      alert("Wybierz obiekt z listy lub wpisz jego nazwę przed zapisem do historii.");
      return;
    }
    if (confirm(`Obiekt "${manualName}" nie jest jeszcze w bazie. Dodać go teraz do Twoich obiektów i zapisać tę wizytę?`)) {
      targetSite = {
        id: "site-" + Date.now(),
        name: manualName,
        address: "",
        gps: "",
        contact: "",
        unit: state.meta.unitModel,
        gas: state.calc.refrigerant,
        controller: "",
        expansion: "",
        staticNotes: "",
        visits: []
      };
      sites.unshift(targetSite);
      state.activeSiteId = targetSite.id;
      saveState();
    } else {
      return;
    }
  }

  const issues = PROCEDURES
    .filter(p => state.steps[p.id]?.status === "warn" || state.steps[p.id]?.note)
    .map(p => `${p.title}: ${state.steps[p.id]?.note || "Oznaczono uwagę"}`)
    .join("; ");

  const measurements = [
    state.calc.lp ? `LP: ${state.calc.lp} barG` : "",
    state.calc.hp ? `HP: ${state.calc.hp} barG` : "",
    (state.amps.l1 || state.amps.l2 || state.amps.l3) ? `Prądy: ${state.amps.l1}/${state.amps.l2}/${state.amps.l3} A` : ""
  ].filter(Boolean).join(" | ");

  const visitRecord = {
    date: new Date().toLocaleDateString("pl-PL") + " " + new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" }),
    foundState: state.meta.foundState,
    measurements,
    notes: [state.meta.generalNotes, issues ? `Usterki: ${issues}` : ""].filter(Boolean).join(" | ")
  };

  targetSite.visits.unshift(visitRecord);
  saveSites();
  alert(`Zapisano wizytę w historii obiektu "${targetSite.name}"!`);
}

// --- KALKULATORY I CHECKLISTA ---

function interpolateTemp(ref, pressure, type) {
  const table = PT_TABLES[ref];
  if (!table || isNaN(pressure)) return null;
  if (pressure <= table[0].p) return table[0][type];
  if (pressure >= table[table.length - 1].p) return table[table.length - 1][type];

  for (let i = 0; i < table.length - 1; i++) {
    const a = table[i];
    const b = table[i + 1];
    if (pressure >= a.p && pressure <= b.p) {
      const ratio = (pressure - a.p) / (b.p - a.p);
      return a[type] + ratio * (b[type] - a[type]);
    }
  }
  return null;
}

function updateCalculators() {
  const ref = state.calc.refrigerant;
  const lp = parseFloat(state.calc.lp);
  const sTemp = parseFloat(state.calc.suctionTemp);
  const hp = parseFloat(state.calc.hp);
  const lTemp = parseFloat(state.calc.liquidTemp);

  const shEl = document.getElementById("shResult");
  const scEl = document.getElementById("scResult");
  const badge = document.getElementById("ptStatusBadge");

  let shText = "Temp. rosy: — | Przegrzanie (SH): —";
  let scText = "Temp. wrzenia: — | Dochłodzenie (SC): —";
  let statusMsg = "Wpisz ciśnienia";

  if (!isNaN(lp)) {
    const tDew = interpolateTemp(ref, lp, "dew");
    if (tDew !== null) {
      if (!isNaN(sTemp)) {
        const sh = sTemp - tDew;
        shText = `Temp. rosy: ${tDew.toFixed(1)} °C | SH: ${sh.toFixed(1)} K`;
        if (sh < 3) statusMsg = "Uwaga: Zbyt niskie SH (ryzyko zalania)";
        else if (sh > 12) statusMsg = "Uwaga: Wysokie SH (niedobór czynnika / TZR)";
        else statusMsg = "Parametry SH w normie";
      } else {
        shText = `Temp. rosy: ${tDew.toFixed(1)} °C | SH: wpisz temp. rury`;
      }
    }
  }

  if (!isNaN(hp)) {
    const tBubble = interpolateTemp(ref, hp, "bubble");
    if (tBubble !== null) {
      if (!isNaN(lTemp)) {
        const sc = tBubble - lTemp;
        scText = `Temp. wrzenia: ${tBubble.toFixed(1)} °C | SC: ${sc.toFixed(1)} K`;
        if (sc < 2) statusMsg = "Uwaga: Niskie SC (brak dochłodzenia)";
        else if (sc > 10) statusMsg = "Uwaga: Wysokie SC (przeładowanie / skraplacz)";
      } else {
        scText = `Temp. wrzenia: ${tBubble.toFixed(1)} °C | SC: wpisz temp. cieczy`;
      }
    }
  }

  shEl.textContent = shText;
  scEl.textContent = scText;
  badge.textContent = statusMsg;

  const l1 = parseFloat(state.amps.l1);
  const l2 = parseFloat(state.amps.l2);
  const l3 = parseFloat(state.amps.l3);
  const fla = parseFloat(state.amps.fla);
  const ampRes = document.getElementById("ampResult");

  if (!isNaN(l1) && !isNaN(l2) && !isNaN(l3)) {
    const avg = (l1 + l2 + l3) / 3;
    const maxDev = Math.max(Math.abs(l1 - avg), Math.abs(l2 - avg), Math.abs(l3 - avg));
    const asym = avg > 0 ? (maxDev / avg) * 100 : 0;
    const maxAmp = Math.max(l1, l2, l3);
    let warn = asym > 5 ? " [PRZEKROCZONA ASYMETRIA!]" : " [OK]";
    if (!isNaN(fla) && maxAmp > fla) warn += " [PRZEKROCZONE FLA!]";
    ampRes.textContent = `Średnia: ${avg.toFixed(1)} A | Asymetria: ${asym.toFixed(1)}%${warn}`;
    ampRes.style.color = (asym > 5 || (!isNaN(fla) && maxAmp > fla)) ? "#ef4444" : "#10b981";
  } else {
    ampRes.textContent = "Asymetria faz: — (wpisz L1, L2, L3)";
    ampRes.style.color = "#38bdf8";
  }
}

function updateProgress() {
  const total = PROCEDURES.length;
  const done = PROCEDURES.filter(p => state.steps[p.id]?.status === "ok" || state.steps[p.id]?.status === "warn").length;
  document.getElementById("progressText").textContent = `Postęp: ${done} / ${total} kroków`;
  document.getElementById("progressBarFill").style.width = `${(done / total) * 100}%`;
}

function compressImage(file, callback) {
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const maxDim = 800;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      callback(canvas.toDataURL("image/jpeg", 0.65));
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function renderSteps() {
  const container = document.getElementById("stepsContainer");
  container.innerHTML = "";

  const focusNav = document.getElementById("focusNav");
  const toggleBtn = document.getElementById("toggleModeBtn");

  if (state.focusMode) {
    focusNav.classList.remove("hidden");
    toggleBtn.textContent = "Tryb: Krok po kroku";
    document.getElementById("focusCounter").textContent = `Krok ${state.currentStepIdx + 1} z ${PROCEDURES.length}`;
  } else {
    focusNav.classList.add("hidden");
    toggleBtn.textContent = "Tryb: Lista";
  }

  const listToRender = state.focusMode ? [PROCEDURES[state.currentStepIdx]] : PROCEDURES;

  listToRender.forEach((proc) => {
    const sData = state.steps[proc.id] || { status: null, note: "", photo: "", guideOpen: state.focusMode };
    const card = document.createElement("article");
    card.className = "step-card";
    if (sData.status === "ok") card.classList.add("status-ok");
    if (sData.status === "warn") card.classList.add("status-warn");

    const showIssue = sData.status === "warn" || sData.note || sData.photo;

    card.innerHTML = `
      <div class="step-header">
        <div>
          <div class="step-category">${proc.category}</div>
          <div class="step-title">${proc.title}</div>
        </div>
      </div>

      <div class="step-actions">
        <button class="btn-status ${sData.status === "ok" ? "active-ok" : ""}" data-action="ok">OK</button>
        <button class="btn-status ${sData.status === "warn" ? "active-warn" : ""}" data-action="warn">Uwaga</button>
        <button class="btn-guide" data-action="guide">${sData.guideOpen ? "Ukryj opis" : "Jak to zrobić?"}</button>
      </div>

      <div class="guide-panel ${sData.guideOpen ? "" : "hidden"}">
        <div class="guide-block">
          <span class="guide-label">Potrzebne narzędzia:</span>
          <ul class="guide-list">${proc.tools.map(t => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div class="guide-block guide-setup">
          <span class="guide-label">Ustawienie przyrządów:</span>
          ${proc.meterSetup}
        </div>
        <div class="guide-block">
          <span class="guide-label">Postępowanie krok po kroku:</span>
          <ol class="guide-list">${proc.steps.map(st => `<li>${st}</li>`).join("")}</ol>
        </div>
        <div class="guide-block guide-norm">
          <span class="guide-label">Norma / Wartości prawidłowe:</span>
          ${proc.norms}
        </div>
        <div class="guide-block guide-warn">
          <span class="guide-label">Ostrzeżenie BHP / Pułapki:</span>
          ${proc.warning}
        </div>
      </div>

      <div class="issue-panel ${showIssue ? "" : "hidden"}">
        <div class="field">
          <label>Opis usterki / Pomiary szczegółowe</label>
          <textarea rows="2" placeholder="Opisz wykrytą nieprawidłowość..." data-input="note">${sData.note || ""}</textarea>
        </div>
        <div class="photo-row">
          <label class="btn-secondary" style="cursor:pointer;">
            Dodaj zdjęcie
            <input type="file" accept="image/*" capture="environment" style="display:none;" data-input="photo">
          </label>
          ${sData.photo ? `<img src="${sData.photo}" class="photo-preview" alt="Zdjęcie usterki"><button class="btn-danger-outline" data-action="del-photo">Usuń</button>` : ""}
        </div>
      </div>
    `;

    card.querySelector('[data-action="ok"]').addEventListener("click", () => {
      state.steps[proc.id] = { ...sData, status: sData.status === "ok" ? null : "ok" };
      saveState();
      renderSteps();
      updateProgress();
    });

    card.querySelector('[data-action="warn"]').addEventListener("click", () => {
      state.steps[proc.id] = { ...sData, status: sData.status === "warn" ? null : "warn" };
      saveState();
      renderSteps();
      updateProgress();
    });

    card.querySelector('[data-action="guide"]').addEventListener("click", () => {
      state.steps[proc.id] = { ...sData, guideOpen: !sData.guideOpen };
      saveState();
      renderSteps();
    });

    const noteInput = card.querySelector('[data-input="note"]');
    if (noteInput) {
      noteInput.addEventListener("input", (e) => {
        state.steps[proc.id] = { ...state.steps[proc.id], note: e.target.value };
        saveState();
      });
    }

    const photoInput = card.querySelector('[data-input="photo"]');
    if (photoInput) {
      photoInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        compressImage(file, (base64) => {
          state.steps[proc.id] = { ...state.steps[proc.id], photo: base64 };
          saveState();
          renderSteps();
        });
      });
    }

    const delPhotoBtn = card.querySelector('[data-action="del-photo"]');
    if (delPhotoBtn) {
      delPhotoBtn.addEventListener("click", () => {
        state.steps[proc.id] = { ...state.steps[proc.id], photo: "" };
        saveState();
        renderSteps();
      });
    }

    container.appendChild(card);
  });
}

function generateTextReport() {
  const dateStr = new Date().toLocaleString("pl-PL");
  let lines = [
    `PROTOKÓŁ PRZEGLĄDU CHŁODNICZEGO (${dateStr})`,
    `Obiekt: ${state.meta.clientName || "Brak danych"}`,
    `Urządzenie / Czynnik: ${state.meta.unitModel || "Brak danych"} (${state.calc.refrigerant})`,
    `Stan zastany na miejscu: ${state.meta.foundState || "Brak uwag wstępnych"}`,
    `----------------------------------------`,
    `POMIARY TERMODYNAMICZNE:`,
    `LP: ${state.calc.lp || "—"} barG | Temp. ssania: ${state.calc.suctionTemp || "—"} °C`,
    `HP: ${state.calc.hp || "—"} barG | Temp. cieczy: ${state.calc.liquidTemp || "—"} °C`,
    document.getElementById("shResult").textContent,
    document.getElementById("scResult").textContent,
    `----------------------------------------`,
    `POMIARY ELEKTRYCZNE:`,
    `FLA: ${state.amps.fla || "—"} A | L1: ${state.amps.l1 || "—"} A | L2: ${state.amps.l2 || "—"} A | L3: ${state.amps.l3 || "—"} A`,
    document.getElementById("ampResult").textContent,
    `----------------------------------------`,
    `WYNIKI CHECKLISTY:`
  ];

  PROCEDURES.forEach((p, idx) => {
    const s = state.steps[p.id];
    const stText = s?.status === "ok" ? "[OK]" : s?.status === "warn" ? "[UWAGA]" : "[POMINIĘTO]";
    lines.push(`${idx + 1}. ${stText} ${p.title}`);
    if (s?.note) lines.push(`   -> Uwaga: ${s.note}`);
  });

  if (state.meta.generalNotes) {
    lines.push(`----------------------------------------`);
    lines.push(`WYKONANE PRACE I ZALECENIA: ${state.meta.generalNotes}`);
  }

  return lines.join("\n");
}

function switchTab(tab) {
  const checklistView = document.getElementById("checklistView");
  const sitesView = document.getElementById("sitesView");
  const progressWrap = document.getElementById("progressBarWrap");
  const btnCheck = document.getElementById("tabChecklistBtn");
  const btnSites = document.getElementById("tabSitesBtn");

  if (tab === "sites") {
    checklistView.classList.add("hidden");
    progressWrap.classList.add("hidden");
    sitesView.classList.remove("hidden");
    btnSites.className = "btn-primary";
    btnCheck.className = "btn-secondary";
  } else {
    sitesView.classList.add("hidden");
    checklistView.classList.remove("hidden");
    progressWrap.classList.remove("hidden");
    btnCheck.className = "btn-primary";
    btnSites.className = "btn-secondary";
  }
}

function syncMetaInputs() {
  document.getElementById("clientName").value = state.meta.clientName || "";
  document.getElementById("unitModel").value = state.meta.unitModel || "";
  document.getElementById("foundState").value = state.meta.foundState || "";
  document.getElementById("generalNotes").value = state.meta.generalNotes || "";
  document.getElementById("refrigerantSelect").value = state.calc.refrigerant || "R449A";
}

function init() {
  loadData();
  syncMetaInputs();

  document.getElementById("lpPressure").value = state.calc.lp;
  document.getElementById("suctionTemp").value = state.calc.suctionTemp;
  document.getElementById("hpPressure").value = state.calc.hp;
  document.getElementById("liquidTemp").value = state.calc.liquidTemp;

  document.getElementById("ampFLA").value = state.amps.fla;
  document.getElementById("ampL1").value = state.amps.l1;
  document.getElementById("ampL2").value = state.amps.l2;
  document.getElementById("ampL3").value = state.amps.l3;

  // Nawigacja zakładek
  document.getElementById("tabChecklistBtn").addEventListener("click", () => switchTab("checklist"));
  document.getElementById("tabSitesBtn").addEventListener("click", () => switchTab("sites"));

  // Formularz obiektów
  document.getElementById("newSiteToggleBtn").addEventListener("click", () => openSiteForm(null));
  document.getElementById("cancelSiteBtn").addEventListener("click", () => document.getElementById("siteFormBox").classList.add("hidden"));
  document.getElementById("saveSiteBtn").addEventListener("click", saveSiteFromForm);
  document.getElementById("siteSearchInput").addEventListener("input", renderSitesList);

  document.getElementById("getGpsBtn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      alert("Twoje urządzenie nie obsługuje GPS.");
      return;
    }
    const btn = document.getElementById("getGpsBtn");
    btn.textContent = "Szukam...";
    navigator.geolocation.getCurrentPosition(
      pos => {
        document.getElementById("siteGps").value = `${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`;
        btn.textContent = "Pobierz GPS";
      },
      () => {
        alert("Nie udało się pobrać lokalizacji (sprawdź uprawnienia GPS w przeglądarce).");
        btn.textContent = "Pobierz GPS";
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  });

  // Wybór obiektu w checkliście
  document.getElementById("activeSiteSelect").addEventListener("change", e => {
    state.activeSiteId = e.target.value;
    const site = sites.find(s => s.id === state.activeSiteId);
    if (site) {
      state.meta.clientName = site.name + (site.address ? ` (${site.address})` : "");
      state.meta.unitModel = `${site.unit || ""} | ${site.gas || ""}`.trim();
      if (site.gas) {
        const match = ["R449A", "R404A", "R134a", "R290", "R410A"].find(r => site.gas.toUpperCase().includes(r.toUpperCase()));
        if (match) state.calc.refrigerant = match;
      }
      syncMetaInputs();
      updateCalculators();
    }
    saveState();
    renderLastVisitBanner();
  });

  // Eksport / Import kopii zapasowej JSON
  document.getElementById("exportBackupBtn").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sites, null, 2));
    const a = document.createElement("a");
    a.href = dataStr;
    a.download = `baza_serwisowa_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  });

  document.getElementById("importBackupInput").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (Array.isArray(imported)) {
          sites = imported;
          saveSites();
          alert(`Wczytano ${sites.length} obiektów z kopii zapasowej!`);
        } else {
          alert("Nieprawidłowy format pliku kopii zapasowej.");
        }
      } catch {
        alert("Błąd odczytu pliku JSON.");
      }
    };
    reader.readAsText(file);
  });

  // Pola tekstowe bieżącego przeglądu
  document.getElementById("clientName").addEventListener("input", e => { state.meta.clientName = e.target.value; saveState(); });
  document.getElementById("unitModel").addEventListener("input", e => { state.meta.unitModel = e.target.value; saveState(); });
  document.getElementById("foundState").addEventListener("input", e => { state.meta.foundState = e.target.value; saveState(); });
  document.getElementById("generalNotes").addEventListener("input", e => { state.meta.generalNotes = e.target.value; saveState(); });

  ["refrigerantSelect", "lpPressure", "suctionTemp", "hpPressure", "liquidTemp"].forEach(id => {
    document.getElementById(id).addEventListener("input", e => {
      const map = { refrigerantSelect: "refrigerant", lpPressure: "lp", suctionTemp: "suctionTemp", hpPressure: "hp", liquidTemp: "liquidTemp" };
      state.calc[map[id]] = e.target.value;
      saveState();
      updateCalculators();
    });
  });

  ["ampFLA", "ampL1", "ampL2", "ampL3"].forEach(id => {
    document.getElementById(id).addEventListener("input", e => {
      const map = { ampFLA: "fla", ampL1: "l1", ampL2: "l2", ampL3: "l3" };
      state.amps[map[id]] = e.target.value;
      saveState();
      updateCalculators();
    });
  });

  document.getElementById("toggleCalcBtn").addEventListener("click", () => {
    const body = document.getElementById("calcBody");
    body.classList.toggle("hidden");
    document.getElementById("calcArrow").textContent = body.classList.contains("hidden") ? "▼" : "▲";
  });

  document.getElementById("toggleAmpBtn").addEventListener("click", () => {
    const body = document.getElementById("ampBody");
    body.classList.toggle("hidden");
    document.getElementById("ampArrow").textContent = body.classList.contains("hidden") ? "▼" : "▲";
  });

  document.getElementById("toggleModeBtn").addEventListener("click", () => {
    state.focusMode = !state.focusMode;
    saveState();
    renderSteps();
  });

  document.getElementById("prevStepBtn").addEventListener("click", () => {
    if (state.currentStepIdx > 0) {
      state.currentStepIdx--;
      saveState();
      renderSteps();
    }
  });

  document.getElementById("nextStepBtn").addEventListener("click", () => {
    if (state.currentStepIdx < PROCEDURES.length - 1) {
      state.currentStepIdx++;
      saveState();
      renderSteps();
    }
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (confirm("Wyczyścić bieżący formularz przeglądu? (Zapisane obiekty i ich historia pozostaną nienaruszone)")) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });

  document.getElementById("saveVisitToSiteBtn").addEventListener("click", saveCurrentVisitToSite);

  document.getElementById("generateReportBtn").addEventListener("click", () => {
    const box = document.getElementById("reportOutputBox");
    const out = document.getElementById("reportOutput");
    out.value = generateTextReport();
    box.classList.remove("hidden");
  });

  document.getElementById("copyReportBtn").addEventListener("click", () => {
    const out = document.getElementById("reportOutput");
    out.select();
    navigator.clipboard.writeText(out.value);
    alert("Raport skopiowany do schowka!");
  });

  document.getElementById("printPdfBtn").addEventListener("click", () => {
    window.print();
  });

  updateSitesUI();
  updateCalculators();
  updateProgress();
  renderSteps();
}

document.addEventListener("DOMContentLoaded", init);
