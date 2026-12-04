
// Tabela ciśnień względnych [barG] -> temperatura nasycenia [°C]
// Dla mieszanin z poślizgiem (R449A, R404A): dew = punkt rosy (SH), bubble = punkt wrzenia (SC)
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

const STORAGE_KEY = "hvac_checklist_state_v2";

let state = {
  focusMode: false,
  currentStepIdx: 0,
  meta: { clientName: "", unitModel: "", generalNotes: "" },
  calc: { refrigerant: "R449A", lp: "", suctionTemp: "", hp: "", liquidTemp: "" },
  amps: { fla: "", l1: "", l2: "", l3: "" },
  steps: {} // { [id]: { status: 'ok'|'warn'|null, note: '', photo: '', guideOpen: false } }
};

// Rejestracja Service Workera (tryb offline)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
    }
  } catch (e) {
    console.warn("Błąd odczytu pamięci lokalnej", e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    alert("Brak miejsca w pamięci przeglądarki (zbyt wiele zdjęć). Usuń część zdjęć lub wygeneruj PDF.");
  }
}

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

  // Prądy i asymetria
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

    // Zdarzenia przycisków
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
    lines.push(`ZALECENIA OGÓLNE: ${state.meta.generalNotes}`);
  }

  return lines.join("\n");
}

function init() {
  loadState();

  // Wypełnienie pól z pamięci
  document.getElementById("clientName").value = state.meta.clientName;
  document.getElementById("unitModel").value = state.meta.unitModel;
  document.getElementById("generalNotes").value = state.meta.generalNotes;

  document.getElementById("refrigerantSelect").value = state.calc.refrigerant;
  document.getElementById("lpPressure").value = state.calc.lp;
  document.getElementById("suctionTemp").value = state.calc.suctionTemp;
  document.getElementById("hpPressure").value = state.calc.hp;
  document.getElementById("liquidTemp").value = state.calc.liquidTemp;

  document.getElementById("ampFLA").value = state.amps.fla;
  document.getElementById("ampL1").value = state.amps.l1;
  document.getElementById("ampL2").value = state.amps.l2;
  document.getElementById("ampL3").value = state.amps.l3;

  // Nasłuchiwanie zmian
  document.getElementById("clientName").addEventListener("input", e => { state.meta.clientName = e.target.value; saveState(); });
  document.getElementById("unitModel").addEventListener("input", e => { state.meta.unitModel = e.target.value; saveState(); });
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

  // Harmonijki kalkulatorów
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

  // Tryb Focus Mode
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

  // Reset
  document.getElementById("resetBtn").addEventListener("click", () => {
    if (confirm("Wyczyścić wszystkie wpisy, pomiary i zdjęcia z bieżącego przeglądu?")) {
      localStorage.removeItem(STORAGE_KEY);
      location.reload();
    }
  });

  // Raport i wydruk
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

  updateCalculators();
  updateProgress();
  renderSteps();
}

document.addEventListener("DOMContentLoaded", init);
