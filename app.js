const STORAGE_KEY = "cifras_catolicas_v2";

// Escape seguro para apóstrofos e aspas
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Tons maiores e menores
const ALL_KEYS = [
  "C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B",
  "Cm", "C#m", "Dm", "Ebm", "Em", "Fm", "F#m", "Gm", "G#m", "Am", "Bbm", "Bm"
];

let APP_SETTINGS = {
  chordColor: "#E0B84C",
  defaultFontSize: 18,
  lineSpacing: "normal",
  stageBackground: "dark",
  keepScreenOn: true,
  notationMode: "sharp",
  lyricsOnly: false
};

let KNOWN_BANDS = [
  "Banda Totus Tuus",
  "Ministério Vozes",
  "Banda Jovem",
  "Grupo de Oração",
  "Solo Violão"
];

let FOLDERS = [
  { id: "f-missa", name: "Missa", parentId: null },
  { id: "f-entrada", name: "Entrada", parentId: "f-missa" },
  { id: "f-ato", name: "Ato Penitencial", parentId: "f-missa" },
  { id: "f-gloria", name: "Glória", parentId: "f-missa" },
  { id: "f-salmo", name: "Salmo", parentId: "f-missa" },
  { id: "f-aclamacao", name: "Aclamação", parentId: "f-missa" },
  { id: "f-ofertorio", name: "Ofertório", parentId: "f-missa" },
  { id: "f-santo", name: "Santo", parentId: "f-missa" },
  { id: "f-comunhao", name: "Comunhão", parentId: "f-missa" },
  { id: "f-final", name: "Final", parentId: "f-missa" },
  { id: "f-adoracao", name: "Adoração", parentId: null },
  { id: "f-ns", name: "Nossa Senhora", parentId: null },
  { id: "f-retiros", name: "Retiros", parentId: null },
  { id: "f-oracoes", name: "Orações", parentId: null },
  { id: "f-louvores", name: "Louvores", parentId: null }
];

let SONGS = [
  {
    id: 0,
    folders: ["Ato Penitencial"],
    pinned: true,
    title: "Senhor, Que Viestes Salvar",
    artist: "Pe. José Weber",
    originalKey: "G",
    capo: 0,
    activeVersionId: "v-totus-0",
    versions: [
      { id: "v-orig-0", name: "Original", key: "G", note: "Cifra base" },
      { id: "v-totus-0", name: "Banda Totus Tuus", key: "A", note: "Entrada suave no violão" }
    ],
    chordPro: `[G]Senhor, que vi[D/F#]estes sal[Em]var
Os cora[C]ções arrepen[Am]didos [D]
[G]Piedade, pie[B7]dade, piedade de [Em]nós [G7]
[C]Piedade, pie[D]dade, piedade de [G]nós`
  },
  {
    id: 1,
    folders: ["Comunhão", "Adoração"],
    pinned: true,
    title: "Prova de Amor Maior Não Há",
    artist: "Pe. José Weber",
    originalKey: "Em",
    capo: 0,
    activeVersionId: "v-orig-1",
    versions: [
      { id: "v-orig-1", name: "Original", key: "Em", note: "" },
      { id: "v-vozes-1", name: "Ministério Vozes", key: "Dm", note: "Voz feminina" }
    ],
    chordPro: `[Em]Prova de amor maior não [Am]há
Que do[B7]ar a vida pelo ir[Em]mão

[E7]Eis que eu vos [Am]dou o meu novo manda[D]mento:
[G]Amai-vos uns aos [C]outros como [F#m7(b5)]eu vos a[B7]mei [Em]`
  },
  {
    id: 2,
    folders: ["Final", "Nossa Senhora"],
    pinned: false,
    title: "Perfeito é Quem Te Criou",
    artist: "Vida Reluz",
    originalKey: "D",
    capo: 0,
    activeVersionId: "v-jovem-2",
    versions: [
      { id: "v-orig-2", name: "Original", key: "D", note: "" },
      { id: "v-jovem-2", name: "Banda Jovem", key: "E", note: "Subir meio tom no último refrão" }
    ],
    chordPro: `[D]Se um dia um anjo decla[A/C#]rou
Que tu eras [Bm]cheia de [Bm/A]Deus
[G]Agora penso: quem sou [Em]eu
Para não te dizer tam[A4]bém [A]
[D]Cheia de graça, ó [G]Mãe? [A]
[D]Cheia de graça, ó [G]Mãe, agraci[D]ada`
  }
];

let PLAYLISTS = [
  {
    id: "p1",
    name: "Missa – Domingo (25/05)",
    pinned: true,
    items: [
      { songId: 0, versionId: "v-totus-0" },
      { songId: 1, versionId: "v-orig-1" },
      { songId: 2, versionId: "v-jovem-2" }
    ]
  }
];

let TRASH = [];

function saveDataToDevice() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      settings: APP_SETTINGS,
      bands: KNOWN_BANDS,
      folders: FOLDERS,
      songs: SONGS,
      playlists: PLAYLISTS,
      trash: TRASH
    }));
  } catch (e) {
    console.warn("Não foi possível salvar no aparelho:", e);
  }
}

function loadDataFromDevice() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.settings) APP_SETTINGS = { ...APP_SETTINGS, ...data.settings };
    if (Array.isArray(data.bands)) KNOWN_BANDS = data.bands;
    if (Array.isArray(data.folders)) FOLDERS = data.folders;
    if (Array.isArray(data.songs)) {
      SONGS = data.songs.map(s => ({
        ...s,
        folders: Array.isArray(s.folders) ? s.folders : (s.folder && s.folder !== "Sem pasta" ? [s.folder] : [])
      }));
    }
    if (Array.isArray(data.playlists)) PLAYLISTS = data.playlists;
    if (Array.isArray(data.trash)) TRASH = data.trash;
  } catch (e) {
    console.warn("Erro ao carregar dados salvos:", e);
  }
}

let wakeLockSentinel = null;
let activeFolderId = null;
let activePlaylistId = null;
let editingSongId = null;
let importTargetIsNew = true;
let pendingImportedCifra = null;

function getSongById(id) {
  return SONGS.find(s => s.id === id);
}

function getSongVersion(song, versionId) {
  return song.versions.find(v => v.id === versionId) || song.versions[0];
}

function getActiveSongVersion(song) {
  return getSongVersion(song, song.activeVersionId);
}

function getSongFoldersLabel(song) {
  return song.folders && song.folders.length > 0 ? song.folders.join(", ") : "Sem pasta";
}

// Motor Musical
const SHARP_SCALE = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_SCALE  = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const FLAT_MAP    = { "Db": "C#", "Eb": "D#", "Gb": "F#", "Ab": "G#", "Bb": "A#" };
const DEGREE_LABELS = ["I", "bII", "II", "bIII", "III", "IV", "#IV", "V", "bVI", "VI", "bVII", "VII"];

function noteToSemitone(note) {
  return SHARP_SCALE.indexOf(FLAT_MAP[note] || note);
}

function getSemitoneDiff(fromKey, toKey) {
  const f = noteToSemitone(fromKey.replace(/m.*$/, ""));
  const t = noteToSemitone(toKey.replace(/m.*$/, ""));
  return (f === -1 || t === -1) ? 0 : t - f;
}

function formatDegreeNote(noteStr, isMinorQuality, tonicSemitone) {
  const idx = noteToSemitone(noteStr);
  if (idx === -1) return noteStr;
  const deg = DEGREE_LABELS[(idx - tonicSemitone + 120) % 12];
  return isMinorQuality ? deg.toLowerCase() : deg;
}

function transposeChord(chord, semitones, forceStandard = false, referenceTonicKey = "C") {
  const mode = forceStandard ? "sharp" : APP_SETTINGS.notationMode;
  if (mode === "degrees") {
    const tonicIdx = Math.max(0, noteToSemitone(referenceTonicKey.replace(/m.*$/, "")));
    const parts = chord.split("/");
    const mainMatch = parts[0].match(/^([A-G][#b]?)(.*)$/);
    let mainDegree = parts[0];
    if (mainMatch) {
      const isMinor = /^m(?!aj)/.test(mainMatch[2]) || /dim/.test(mainMatch[2]);
      const cleanQuality = isMinor ? mainMatch[2].replace(/^m/, "") : mainMatch[2];
      mainDegree = formatDegreeNote(mainMatch[1], isMinor, tonicIdx) + cleanQuality;
    }
    if (parts[1]) {
      const bassMatch = parts[1].match(/^([A-G][#b]?)(.*)$/);
      const bassDegree = bassMatch ? formatDegreeNote(bassMatch[1], false, tonicIdx) + bassMatch[2] : parts[1];
      return `${mainDegree}/${bassDegree}`;
    }
    return mainDegree;
  }
  const scale = mode === "flat" ? FLAT_SCALE : SHARP_SCALE;
  return chord.replace(/[A-G][#b]?/g, (note) => {
    const idx = noteToSemitone(note);
    return idx === -1 ? note : scale[(idx + semitones + 120) % 12];
  });
}

function getEffectiveChordColor(isLightBackground) {
  if (!isLightBackground) return APP_SETTINGS.chordColor;
  return {
    "#E0B84C": "#8A6914",
    "#38BDF8": "#0284C7",
    "#A3E635": "#4D7C0F",
    "#F8FAFC": "#0F2537"
  }[APP_SETTINGS.chordColor] || "#8A6914";
}

function formatInlineStyles(str) {
  let out = escapeHtml(str);
  const hlColors = {
    YELLOW: "#FEF08A",
    BLUE: "#BFDBFE",
    GREEN: "#BBF7D0",
    RED: "#FECACA"
  };
  // Grifos: "COLOR"texto"COLOR"
  out = out.replace(/&quot;(YELLOW|BLUE|GREEN|RED)&quot;(.*?)&quot;\1&quot;/g, (_, c, txt) => {
    const fg = c === "RED" ? "#7F1D1D" : "#0F2537";
    return `<mark style="background:${hlColors[c]}; color:${fg}; padding:0 3px; border-radius:4px;">${txt}</mark>`;
  });
  // Negrito: **texto**
  out = out.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  return out;
}

function renderChordPro(text, fontSize, semitones, options = {}) {
  const { isPdf = false, referenceTonicKey = "C", isLightBg = APP_SETTINGS.stageBackground === "light" } = options;
  const chordColor = isPdf ? "#8A6914" : getEffectiveChordColor(isLightBg);
  const compactClass = !isPdf && APP_SETTINGS.lineSpacing === "compact" ? "compact" : "";
  const hideChords = !isPdf && APP_SETTINGS.lyricsOnly;

  return String(text || "").split("\n").map(line => {
    if (!line.trim()) return `<div class="cp-spacer"></div>`;
    const regex = /\[([^\]]+)\]/g;
    let match, lastIndex = 0;
    const segments = [];
    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        segments.push({ chord: "", lyric: line.slice(lastIndex, match.index) });
      }
      const textStart = regex.lastIndex;
      const nextMatch = line.slice(textStart).search(/\[/);
      const textEnd = nextMatch === -1 ? line.length : textStart + nextMatch;
      segments.push({
        chord: transposeChord(match[1], semitones, isPdf, referenceTonicKey),
        lyric: line.slice(textStart, textEnd)
      });
      lastIndex = textEnd;
      regex.lastIndex = textEnd;
    }
    if (segments.length === 0) segments.push({ chord: "", lyric: line });

    if (hideChords) {
      const fullLyric = segments.map(s => escapeHtml(s.lyric)).join("");
      return `<div class="cp-line ${compactClass}"><span class="cp-lyric" style="font-size:${fontSize}px">${fullLyric}</span></div>`;
    }
    return `<div class="cp-line ${compactClass}">${segments.map(s => `
      <span class="cp-seg">
        <span class="cp-chord" style="font-size:${fontSize * 0.9}px; color:${chordColor};">${s.chord ? escapeHtml(s.chord) + " " : " "}</span>
        <span class="cp-lyric" style="font-size:${fontSize}px">${escapeHtml(s.lyric || "   ")}</span>
      </span>`).join("")}</div>`;
  }).join("");
}

// Conversor de Cifra Tradicional -> ChordPro
function isChordLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return false;
  const tokens = trimmed.split(/\s+/);
  const chordRegex = /^[A-G][#b]?(m|maj|min|dim|aug|sus|add|M|\+)?[0-9]*([+#\-][0-9]*)*(\([^)]+\))?(\/[A-G][#b]?)?$/;
  let count = 0;
  for (const tok of tokens) {
    const clean = tok.replace(/[()|.,]/g, "");
    if (clean && chordRegex.test(clean)) count++;
  }
  return count > 0 && (count / tokens.length) >= 0.65;
}

function convertStandardSheetToChordPro(rawText) {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const output = [];
  let i = 0;
  while (i < lines.length) {
    const current = lines[i];
    if (isChordLine(current)) {
      const next = i + 1 < lines.length ? lines[i + 1] : "";
      const chordMatches = [];
      const tokenRegex = /\S+/g;
      let m;
      while ((m = tokenRegex.exec(current)) !== null) {
        chordMatches.push({ chord: m[0], index: m.index });
      }
      if (next.trim() && !isChordLine(next)) {
        const maxPos = Math.max(next.length, ...chordMatches.map(c => c.index));
        let merged = next.padEnd(maxPos, " ");
        for (let c = chordMatches.length - 1; c >= 0; c--) {
          const { chord, index } = chordMatches[c];
          merged = merged.slice(0, index) + `[${chord}]` + merged.slice(index);
        }
        output.push(merged.trimEnd());
        i += 2;
      } else {
        output.push(chordMatches.map(c => `[${c.chord}]`).join(" "));
        i += 1;
      }
    } else {
      output.push(current);
      i += 1;
    }
  }
  return output.join("\n");
}

// Importar PDF de cifra ou Colar Texto
function openImportOptionsSheet(fromNewSong = true) {
  openPasteConverterSheet(fromNewSong);
}

function triggerPdfSongUpload() {
  closeActionSheet();
  document.getElementById("importPdfSongInput").click();
}

async function handlePdfSongUpload(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;

  if (!window.pdfjsLib) {
    showToast("Leitor de PDF indisponível (verifique a internet)");
    return;
  }

  showToast("Analisando PDF da cifra...");
  try {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
    const allLines = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const content = await page.getTextContent();

      // Agrupa itens na mesma linha vertical (tolerância de 4px)
      const rows = [];
      for (const item of content.items) {
        const text = item.str;
        if (!text || !text.trim()) continue;
        const x = item.transform[4];
        const y = Math.round(item.transform[5]);

        let row = rows.find(r => Math.abs(r.y - y) <= 4);
        if (!row) {
          row = { y, items: [] };
          rows.push(row);
        }
        row.items.push({ x, str: text, width: item.width || text.length * 6 });
      }

      rows.sort((a, b) => b.y - a.y);

      for (const row of rows) {
        row.items.sort((a, b) => a.x - b.x);
        let lineStr = "";
        let cursorX = row.items[0].x;
        const approxCharWidth = 6.2;

        for (const part of row.items) {
          const gap = part.x - cursorX;
          if (gap > approxCharWidth * 0.8) {
            const spaces = Math.min(20, Math.max(1, Math.round(gap / approxCharWidth)));
            lineStr += " ".repeat(spaces);
          } else if (lineStr.length > 0 && !lineStr.endsWith(" ") && !part.str.startsWith(" ")) {
            lineStr += " ";
          }
          lineStr += part.str;
          cursorX = part.x + part.width;
        }
        allLines.push(lineStr.trimEnd());
      }
      if (pageNum < pdf.numPages) allLines.push("");
    }

    const fullRaw = allLines.join("\n").trim();
    if (!fullRaw) {
      showToast("PDF sem texto legível (pode ser imagem escaneada)");
      return;
    }

    const parsed = parseCifraMetadataAndBody(fullRaw, file.name);
    openImportReviewSheet(parsed);
  } catch (err) {
    console.error(err);
    showToast("Erro ao ler o PDF. Tente colar o texto.");
  }
}

function parseCifraMetadataAndBody(rawText, fallbackFileName = "") {
  const rawLines = rawText.replace(/\r\n/g, "\n").split("\n").map(l => l.trimEnd());
  let title = "";
  let artist = "";
  let key = "G";
  let composer = "";
  const bodyLines = [];

  const noiseRegex = /^(cifraclub|afina[çc][ãa]o|capotraste|tablatura|www\.|http)/i;
  const keyRegex = /^tom\s*:\s*([A-G][#b]?m?)/i;
  const composerRegex = /^composi[çc][ãa]o(\s+de)?\s*:\s*(.+)/i;

  let metaPhase = true;

  for (const line of rawLines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (!metaPhase && bodyLines.length > 0) bodyLines.push("");
      continue;
    }

    if (noiseRegex.test(trimmed)) continue;

    const keyMatch = trimmed.match(keyRegex);
    if (keyMatch) {
      const detected = keyMatch[1];
      key = ALL_KEYS.includes(detected) ? detected : (ALL_KEYS.includes(detected.replace(/m$/, "")) ? detected.replace(/m$/, "") : "G");
      metaPhase = false;
      continue;
    }

    const compMatch = trimmed.match(composerRegex);
    if (compMatch) {
      composer = compMatch[2].trim();
      continue;
    }

    if (metaPhase && !isChordLine(trimmed)) {
      if (!title) {
        title = trimmed;
        continue;
      }
      if (!artist) {
        artist = trimmed;
        continue;
      }
    }

    metaPhase = false;
    bodyLines.push(line);
  }

  if (!title) {
    title = fallbackFileName.replace(/\.pdf$/i, "").replace(/[-_]+/g, " ").trim() || "Nova Cifra Importada";
  }

  const chordPro = convertStandardSheetToChordPro(bodyLines.join("\n")).trim();
  return { title, artist, composer, key, chordPro };
}

function openImportReviewSheet(parsed) {
  pendingImportedCifra = parsed;
  const backdrop = document.getElementById("actionSheetBackdrop");
  const sheetCard = document.getElementById("bottomSheetCard");
  sheetCard.classList.remove("stage-theme");

  document.getElementById("sheetTitle").textContent = "Conferir Cifra Importada";
  document.getElementById("sheetSubtitle").textContent = "Revise os dados detectados antes de adicionar à biblioteca";
  document.getElementById("sheetContent").innerHTML = `
    <div style="display:flex; flex-direction:column; gap:8px;">
      <input type="text" id="impTitle" class="form-input" style="margin:0" value="${escapeHtml(parsed.title)}" placeholder="Título da música" />
      <div style="display:flex; gap:8px;">
        <input type="text" id="impArtist" class="form-input" style="margin:0; flex:1;" value="${escapeHtml(parsed.artist || "")}" placeholder="Artista" />
        <select id="impKey" class="form-select" style="margin:0; width:90px;">
          ${ALL_KEYS.map(k => `<option value="${k}" ${k === parsed.key ? 'selected' : ''}>${k}</option>`).join("")}
        </select>
      </div>
      ${parsed.composer ? `<div style="font-size:11.5px; color:var(--text-secondary);">Compositor detectado: ${escapeHtml(parsed.composer)}</div>` : ''}
      <textarea id="impChordPro" class="editor-textarea" style="height:155px; margin:4px 0;">${escapeHtml(parsed.chordPro)}</textarea>
      <button type="button" class="btn-primary" onclick="confirmImportedSongSave()">Salvar na Biblioteca</button>
      <button type="button" class="btn-secondary" onclick="sendImportedToFullEditor()">Abrir no Editor Completo</button>
    </div>
  `;
  backdrop.classList.add("open");
}

function confirmImportedSongSave() {
  const title = document.getElementById("impTitle").value.trim();
  const artist = document.getElementById("impArtist").value.trim();
  const originalKey = document.getElementById("impKey").value;
  const chordPro = document.getElementById("impChordPro").value.trim();

  if (!title || !chordPro) {
    showToast("Preencha o título e a cifra");
    return;
  }

  const newId = SONGS.length > 0 ? Math.max(...SONGS.map(s => s.id)) + 1 : 0;
  const origVerId = "v-orig-" + Date.now();

  SONGS.unshift({
    id: newId,
    folders: [],
    pinned: false,
    title,
    artist,
    originalKey,
    capo: 0,
    activeVersionId: origVerId,
    versions: [
      {
        id: origVerId,
        name: "Original",
        key: originalKey,
        note: pendingImportedCifra && pendingImportedCifra.composer ? `Comp.: ${pendingImportedCifra.composer}` : ""
      }
    ],
    chordPro
  });

  saveDataToDevice();
  closeActionSheet();
  renderLists();
  switchTab("cifras");
  showToast(`"${title}" salva na biblioteca!`);
}

function sendImportedToFullEditor() {
  const title = document.getElementById("impTitle").value.trim();
  const artist = document.getElementById("impArtist").value.trim();
  const key = document.getElementById("impKey").value;
  const chordPro = document.getElementById("impChordPro").value;

  closeActionSheet();
  openNewSongEditor();
  document.getElementById("editorTitleInput").value = title;
  document.getElementById("editorArtistInput").value = artist;
  document.getElementById("editorKeySelect").value = key;
  document.getElementById("editorInput").value = chordPro;
  updateEditorPreview();
}

function openPasteConverterSheet(fromHomeShortcut = false) {
  importTargetIsNew = fromHomeShortcut;
  const backdrop = document.getElementById("actionSheetBackdrop");
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Colar Cifra e Converter";
  document.getElementById("sheetSubtitle").textContent = "Cole a cifra com os acordes na linha de cima";
  document.getElementById("sheetContent").innerHTML = `
    <textarea id="rawPasteTextarea" class="editor-textarea" style="height:175px;" placeholder="Exemplo:\nG            D/F#      Em\nSenhor, que viestes salvar"></textarea>
    <button type="button" class="btn-primary" onclick="applyPastedConversion()">Converter para Conferência</button>
  `;
  backdrop.classList.add("open");
}

function applyPastedConversion() {
  const raw = document.getElementById("rawPasteTextarea").value;
  if (!raw.trim()) {
    showToast("Cole o texto da cifra primeiro");
    return;
  }
  const converted = convertStandardSheetToChordPro(raw);
  closeActionSheet();
  if (importTargetIsNew) openNewSongEditor();
  document.getElementById("editorInput").value = converted;
  updateEditorPreview();
  showToast("Cifra convertida com sucesso!");
}

// Aba Mais (Sanfona e Configurações)
function toggleSettingsAccordion(bodyId, headerBtn) {
  const body = document.getElementById(bodyId);
  if (!body) return;
  const isOpen = body.classList.contains("open");
  body.classList.toggle("open", !isOpen);
  headerBtn.classList.toggle("open", !isOpen);
}

function updateSettingsPreview() {
  const box = document.getElementById("settingsColorPreview");
  if (!box) return;
  box.classList.remove("bg-oled", "bg-light");
  if (APP_SETTINGS.stageBackground === "oled") box.classList.add("bg-oled");
  if (APP_SETTINGS.stageBackground === "light") box.classList.add("bg-light");
  const previewSize = Math.min(20, Math.max(14, APP_SETTINGS.defaultFontSize - 2));
  box.innerHTML = renderChordPro("[G]Senhor, que vi[D/F#]estes sal[Em]var", previewSize, 0, {
    referenceTonicKey: "G",
    isLightBg: APP_SETTINGS.stageBackground === "light"
  });
}

function setChordColor(hex) {
  APP_SETTINGS.chordColor = hex;
  saveDataToDevice();
  syncSettingsUI();
  updateEditorPreview();
  if (document.getElementById("stageOverlay").classList.contains("open")) updateStageView();
  showToast("Cor do acorde atualizada");
}

function setDefaultFontSize(size) {
  APP_SETTINGS.defaultFontSize = size;
  currentFontSize = size;
  saveDataToDevice();
  syncSettingsUI();
  if (document.getElementById("stageOverlay").classList.contains("open")) updateStageView();
  showToast(`Tamanho padrão: ${size}px`);
}

function setLineSpacing(mode) {
  APP_SETTINGS.lineSpacing = mode;
  saveDataToDevice();
  syncSettingsUI();
  updateEditorPreview();
  if (document.getElementById("stageOverlay").classList.contains("open")) updateStageView();
}

function setStageBackground(bgMode) {
  APP_SETTINGS.stageBackground = bgMode;
  saveDataToDevice();
  syncSettingsUI();
  const overlay = document.getElementById("stageOverlay");
  overlay.classList.remove("stage-bg-oled", "stage-bg-light");
  if (bgMode === "oled") overlay.classList.add("stage-bg-oled");
  if (bgMode === "light") overlay.classList.add("stage-bg-light");
  if (overlay.classList.contains("open")) updateStageView();
}

async function manageWakeLock(shouldKeepOn) {
  if (!("wakeLock" in navigator)) return;
  try {
    if (shouldKeepOn && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
    } else if (!shouldKeepOn && wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch (_) {}
}

function setKeepScreenOn(enabled) {
  APP_SETTINGS.keepScreenOn = enabled;
  saveDataToDevice();
  if (document.getElementById("stageOverlay").classList.contains("open")) manageWakeLock(enabled);
}

function setNotationMode(mode) {
  APP_SETTINGS.notationMode = mode;
  saveDataToDevice();
  syncSettingsUI();
  updateEditorPreview();
  if (document.getElementById("stageOverlay").classList.contains("open")) updateStageView();
}

function setLyricsOnly(enabled) {
  APP_SETTINGS.lyricsOnly = enabled;
  saveDataToDevice();
  syncSettingsUI();
  updateEditorPreview();
  if (document.getElementById("stageOverlay").classList.contains("open")) updateStageView();
}

function syncSettingsUI() {
  document.querySelectorAll("#chordColorSwatches .swatch-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.color === APP_SETTINGS.chordColor);
  });
  document.querySelectorAll("#fontSizeSegmented .seg-btn").forEach(btn => {
    btn.classList.toggle("active", parseInt(btn.dataset.val, 10) === APP_SETTINGS.defaultFontSize);
  });
  document.querySelectorAll("#lineSpacingSegmented .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.val === APP_SETTINGS.lineSpacing);
  });
  document.querySelectorAll("#stageBgSegmented .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.val === APP_SETTINGS.stageBackground);
  });
  document.getElementById("keepScreenOnToggle").checked = APP_SETTINGS.keepScreenOn;
  document.querySelectorAll("#notationModeSegmented .seg-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.val === APP_SETTINGS.notationMode);
  });
  document.getElementById("lyricsOnlyToggle").checked = APP_SETTINGS.lyricsOnly;
  const overlay = document.getElementById("stageOverlay");
  overlay.classList.remove("stage-bg-oled", "stage-bg-light");
  if (APP_SETTINGS.stageBackground === "oled") overlay.classList.add("stage-bg-oled");
  if (APP_SETTINGS.stageBackground === "light") overlay.classList.add("stage-bg-light");
  updateSettingsPreview();
}

function syncGoogleDrive() {
  saveDataToDevice();
  const now = new Date();
  document.getElementById("driveSyncSubtitle").textContent =
    `Última sincronização local: Hoje, ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  showToast("Dados salvos no aparelho!");
}

async function exportBackupFile() {
  const payload = JSON.stringify({
    app: "Cifras Católicas",
    exportedAt: new Date().toISOString(),
    settings: APP_SETTINGS,
    bands: KNOWN_BANDS,
    songs: SONGS,
    playlists: PLAYLISTS,
    folders: FOLDERS,
    trash: TRASH
  }, null, 2);

  const fileName = "backup-cifras-catolicas.cifracat";
  const blob = new Blob([payload], { type: "application/json" });

  if (navigator.canShare && typeof File !== "undefined") {
    const shareFile = new File([blob], fileName, { type: "application/json" });
    if (navigator.canShare({ files: [shareFile] })) {
      try {
        await navigator.share({ title: "Backup Cifras Católicas", files: [shareFile] });
        showToast("Backup compartilhado!");
        return;
      } catch (e) {
        if (e.name === "AbortError") return;
      }
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Arquivo .cifracat exportado!");
}

function importBackupFile(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (Array.isArray(data.songs)) SONGS = data.songs;
      if (Array.isArray(data.playlists)) PLAYLISTS = data.playlists;
      if (Array.isArray(data.folders)) FOLDERS = data.folders;
      if (Array.isArray(data.bands)) KNOWN_BANDS = data.bands;
      if (Array.isArray(data.trash)) TRASH = data.trash;
      if (data.settings) APP_SETTINGS = { ...APP_SETTINGS, ...data.settings };
      saveDataToDevice();
      syncSettingsUI();
      renderLists();
      updateMoreCounters();
      showToast("Backup importado com sucesso!");
    } catch (_) {
      showToast("Arquivo inválido ou corrompido");
    }
  };
  reader.readAsText(file);
}

function updateMoreCounters() {
  const bandsSub = document.getElementById("bandsCountSubtitle");
  if (bandsSub) bandsSub.textContent = `${KNOWN_BANDS.length} ${KNOWN_BANDS.length === 1 ? "banda cadastrada" : "bandas cadastradas"}`;
  const trashSub = document.getElementById("trashCountSubtitle");
  if (trashSub) trashSub.textContent = TRASH.length === 0 ? "Nenhum item na lixeira" : `${TRASH.length} ${TRASH.length === 1 ? "item" : "itens"} na lixeira`;
}

// Toast
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

function switchTab(tabName) {
  closeAllMenus();
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${tabName}`).classList.add("active");
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.toggle("active", btn.dataset.tab === tabName));
  if (tabName === "playlists") renderPlaylistsView();
  if (tabName === "pastas") renderFoldersView();
  if (tabName === "mais") updateMoreCounters();
}

function toggleSongMenu(event, menuKey) {
  event.stopPropagation();
  const target = document.getElementById(`menu-${menuKey}`);
  const isOpen = target && target.classList.contains("open");
  closeAllMenus();
  if (target && !isOpen) target.classList.add("open");
}

function closeAllMenus() {
  document.querySelectorAll(".dropdown-menu").forEach(m => m.classList.remove("open"));
}

document.addEventListener("click", closeAllMenus);

function closeActionSheet(event) {
  if (!event || event.target === document.getElementById("actionSheetBackdrop")) {
    document.getElementById("actionSheetBackdrop").classList.remove("open");
  }
}

// Menu de 3 pontos (Cifras)
function buildThreeDotsMenu(song, prefix, contextPlaylistId = null, contextItemIdx = null) {
  const menuKey = `${prefix}-${song.id}-${contextItemIdx ?? 'x'}`;
  let currentVer = getActiveSongVersion(song);
  if (contextPlaylistId) {
    const pl = PLAYLISTS.find(p => p.id === contextPlaylistId);
    if (pl && pl.items[contextItemIdx]) currentVer = getSongVersion(song, pl.items[contextItemIdx].versionId);
  }
  const plParam = contextPlaylistId ? `'${contextPlaylistId}', ${contextItemIdx}` : `null, null`;

  return `
    <button type="button" class="more-dots-btn" title="Opções" onclick="toggleSongMenu(event, '${menuKey}')">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
    </button>
    <div id="menu-${menuKey}" class="dropdown-menu" onclick="event.stopPropagation()">
      <button type="button" class="dropdown-item" onclick="handleMenuAction('editar', ${song.id}, ${plParam})"><span class="dropdown-item-left">Editar</span></button>
      <button type="button" class="dropdown-item" onclick="handleMenuAction('fixar', ${song.id}, ${plParam})"><span class="dropdown-item-left">${song.pinned ? 'Desafixar do Início' : 'Fixar no Início'}</span></button>
      <button type="button" class="dropdown-item" onclick="handleMenuAction('atribuir', ${song.id}, ${plParam})"><span class="dropdown-item-left">Atribuir Pastas</span><span class="dropdown-hint">${song.folders.length}</span></button>
      <button type="button" class="dropdown-item" onclick="handleMenuAction('playlist', ${song.id}, ${plParam})"><span class="dropdown-item-left">Playlist</span></button>
      <button type="button" class="dropdown-item" onclick="handleMenuAction('versao', ${song.id}, ${plParam})"><span class="dropdown-item-left">Versão</span><span class="dropdown-hint">${escapeHtml(currentVer.name)}</span></button>
      <button type="button" class="dropdown-item" onclick="handleMenuAction('tom', ${song.id}, ${plParam})"><span class="dropdown-item-left">Tom</span><span class="dropdown-hint">${escapeHtml(currentVer.key)}</span></button>
      ${contextPlaylistId
        ? `<button type="button" class="dropdown-item danger" onclick="removeSongFromPlaylist('${contextPlaylistId}', ${contextItemIdx})"><span class="dropdown-item-left">Remover da playlist</span></button>`
        : `<button type="button" class="dropdown-item danger" onclick="handleMenuAction('excluir', ${song.id}, ${plParam})"><span class="dropdown-item-left">Mover para lixeira</span></button>`
      }
    </div>
  `;
}

// Menu de 3 pontos (Playlists)
function buildPlaylistThreeDotsMenu(playlist, prefix) {
  const menuKey = `plmenu-${prefix}-${playlist.id}`;
  return `
    <button type="button" class="more-dots-btn" title="Opções da playlist" onclick="toggleSongMenu(event, '${menuKey}')">
      <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
    </button>
    <div id="menu-${menuKey}" class="dropdown-menu" onclick="event.stopPropagation()">
      <button type="button" class="dropdown-item" onclick="copyWhatsAppScale('${playlist.id}')"><span class="dropdown-item-left">Copiar escala (WPP)</span></button>
      <button type="button" class="dropdown-item" onclick="togglePinPlaylist('${playlist.id}')"><span class="dropdown-item-left">${playlist.pinned ? 'Desafixar do Início' : 'Fixar no Início'}</span></button>
      <button type="button" class="dropdown-item" onclick="openReorderPlaylistSheet('${playlist.id}')"><span class="dropdown-item-left">Editar ordem</span></button>
      <button type="button" class="dropdown-item" onclick="openRenamePlaylistSheet('${playlist.id}')"><span class="dropdown-item-left">Renomear playlist</span></button>
      <button type="button" class="dropdown-item" onclick="exportPlaylistPDF('${playlist.id}')"><span class="dropdown-item-left">Exportar PDF</span><span class="dropdown-hint">1 / pág</span></button>
      <button type="button" class="dropdown-item danger" onclick="confirmDeletePlaylistPrompt('${playlist.id}')"><span class="dropdown-item-left">Mover para lixeira</span></button>
    </div>
  `;
}

function togglePinPlaylist(playlistId) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl) return;
  pl.pinned = !pl.pinned;
  saveDataToDevice();
  renderLists();
  showToast(pl.pinned ? "Fixada no Início" : "Desafixada do Início");
}

function copyWhatsAppScale(playlistId) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl || pl.items.length === 0) {
    showToast("Adicione músicas à playlist primeiro");
    return;
  }
  const lines = pl.items.map((item, idx) => {
    const song = getSongById(item.songId);
    if (!song) return "";
    const ver = getSongVersion(song, item.versionId);
    const prefix = song.folders.length > 0 ? `${song.folders[0]}: ` : "";
    return `${idx + 1}. ${prefix}${song.title} (Tom: ${ver.key})`;
  }).filter(Boolean);
  const shareText = `*${pl.name}*\n\n${lines.join("\n")}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).then(() => showToast("Escala copiada para o WhatsApp!")).catch(() => fallbackCopyText(shareText));
  } else {
    fallbackCopyText(shareText);
  }
}

function fallbackCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  showToast("Escala copiada!");
}

// Reordenar Playlist
let tempReorderPlaylistId = null;
let tempReorderItems = [];
function openReorderPlaylistSheet(playlistId) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl || pl.items.length === 0) return;
  tempReorderPlaylistId = playlistId;
  tempReorderItems = pl.items.map(it => ({ ...it }));
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Editar Ordem da Playlist";
  document.getElementById("sheetSubtitle").textContent = pl.name;
  renderReorderSheetContent();
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function renderReorderSheetContent() {
  document.getElementById("sheetContent").innerHTML = `
    <div class="option-list" style="max-height:260px;">
      ${tempReorderItems.map((item, idx) => {
        const song = getSongById(item.songId);
        const ver = getSongVersion(song, item.versionId);
        return `
          <div class="reorder-row">
            <div class="reorder-info">
              <span class="reorder-num">${idx + 1}</span>
              <div style="min-width:0; flex:1;">
                <div style="font-size:13.5px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(song.title)}</div>
                <div style="font-size:11px; color:var(--text-secondary);">${escapeHtml(ver.name)} (${escapeHtml(ver.key)})</div>
              </div>
            </div>
            <div class="reorder-arrows">
              <button type="button" class="arrow-btn" ${idx === 0 ? 'disabled' : ''} onclick="moveReorderItem(${idx}, -1)">↑</button>
              <button type="button" class="arrow-btn" ${idx === tempReorderItems.length - 1 ? 'disabled' : ''} onclick="moveReorderItem(${idx}, 1)">↓</button>
            </div>
          </div>`;
      }).join("")}
    </div>
    <button type="button" class="btn-primary" onclick="savePlaylistOrder()">Salvar Ordem</button>
  `;
}

function moveReorderItem(idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= tempReorderItems.length) return;
  const [moved] = tempReorderItems.splice(idx, 1);
  tempReorderItems.splice(target, 0, moved);
  renderReorderSheetContent();
}

function savePlaylistOrder() {
  const pl = PLAYLISTS.find(p => p.id === tempReorderPlaylistId);
  if (pl) pl.items = tempReorderItems.map(it => ({ ...it }));
  saveDataToDevice();
  closeActionSheet();
  renderLists();
  showToast("Ordem salva!");
}

function openRenamePlaylistSheet(playlistId) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl) return;
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Renomear Playlist";
  document.getElementById("sheetSubtitle").textContent = "Digite o novo nome";
  document.getElementById("sheetContent").innerHTML = `
    <input type="text" id="renamePlaylistInput" class="form-input" value="${escapeHtml(pl.name)}" />
    <button type="button" class="btn-primary" onclick="confirmRenamePlaylist('${playlistId}')">Salvar Nome</button>
  `;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function confirmRenamePlaylist(playlistId) {
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  const val = document.getElementById("renamePlaylistInput").value.trim();
  if (!pl || !val) return;
  pl.name = val;
  saveDataToDevice();
  closeActionSheet();
  renderLists();
  showToast("Playlist renomeada!");
}

function confirmDeletePlaylistPrompt(playlistId) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl) return;
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Mover para Lixeira";
  document.getElementById("sheetSubtitle").textContent = pl.name;
  document.getElementById("sheetContent").innerHTML = `
    <button type="button" class="btn-danger" onclick="confirmDeletePlaylist('${playlistId}')">Sim, mover para lixeira</button>
    <button type="button" class="btn-secondary" onclick="closeActionSheet()">Cancelar</button>
  `;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function confirmDeletePlaylist(playlistId) {
  const idx = PLAYLISTS.findIndex(p => p.id === playlistId);
  if (idx !== -1) {
    const [deleted] = PLAYLISTS.splice(idx, 1);
    const now = new Date();
    TRASH.unshift({
      type: "playlist",
      title: deleted.name,
      deletedAt: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
      data: deleted
    });
    if (activePlaylistId === playlistId) activePlaylistId = null;
    saveDataToDevice();
    updateMoreCounters();
    closeActionSheet();
    renderLists();
    showToast("Movida para a lixeira");
  }
}

function exportPlaylistPDF(playlistId) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl || pl.items.length === 0) {
    showToast("Adicione músicas antes de exportar o PDF");
    return;
  }
  document.getElementById("printPdfArea").innerHTML = pl.items.map((item, idx) => {
    const song = getSongById(item.songId);
    const ver = getSongVersion(song, item.versionId);
    const semitones = getSemitoneDiff(song.originalKey, ver.key);
    return `
      <div class="pdf-page">
        <div class="pdf-header">
          <div>
            <div class="pdf-playlist-label">${escapeHtml(pl.name)} • Música ${idx + 1} de ${pl.items.length}</div>
            <div class="pdf-song-title">${escapeHtml(song.title)}</div>
            <div class="pdf-song-sub">${escapeHtml(song.artist || "Cifra")} • Versão: ${escapeHtml(ver.name)}</div>
          </div>
          <div class="pdf-key-box">Tom: ${escapeHtml(ver.key)}</div>
        </div>
        <div>${renderChordPro(song.chordPro, 15, semitones, { isPdf: true, referenceTonicKey: ver.key })}</div>
      </div>`;
  }).join("");
  showToast("Abrindo geração de PDF...");
  setTimeout(() => window.print(), 250);
}

function removeSongFromPlaylist(playlistId, itemIdx) {
  closeAllMenus();
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  if (!pl || !pl.items[itemIdx]) return;
  pl.items.splice(itemIdx, 1);
  saveDataToDevice();
  renderLists();
  showToast("Música removida da playlist");
}

// Ações de uma cifra
function handleMenuAction(action, songId, contextPlaylistId = null, contextItemIdx = null) {
  closeAllMenus();
  const song = getSongById(songId);
  if (!song) return;

  if (action === "editar") return loadIntoEditor(songId);
  if (action === "fixar") {
    song.pinned = !song.pinned;
    saveDataToDevice();
    renderLists();
    showToast(song.pinned ? "Fixada no Início" : "Desafixada do Início");
    return;
  }
  if (action === "excluir") {
    const idx = SONGS.findIndex(s => s.id === songId);
    if (idx !== -1) {
      const [deleted] = SONGS.splice(idx, 1);
      PLAYLISTS.forEach(pl => { pl.items = pl.items.filter(it => it.songId !== songId); });
      const now = new Date();
      TRASH.unshift({
        type: "song",
        title: deleted.title,
        deletedAt: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
        data: deleted
      });
      saveDataToDevice();
      updateMoreCounters();
      renderLists();
      showToast("Cifra movida para a lixeira");
    }
    return;
  }

  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetSubtitle").textContent = song.title;

  if (action === "atribuir") {
    document.getElementById("sheetTitle").textContent = "Atribuir Pastas";
    document.getElementById("sheetContent").innerHTML = `
      <p style="font-size:12px; color:var(--text-secondary); margin-bottom:8px;">Marque em quais pastas esta música deve aparecer:</p>
      <div class="option-list" style="max-height:260px;">
        ${FOLDERS.map(f => {
          const checked = song.folders.includes(f.name) ? "checked" : "";
          const parent = f.parentId ? FOLDERS.find(p => p.id === f.parentId) : null;
          const label = parent ? `${parent.name} › ${f.name}` : f.name;
          return `
            <label class="check-row">
              <span>${escapeHtml(label)}</span>
              <input type="checkbox" name="assignFolderCheck" value="${escapeHtml(f.name)}" ${checked} />
            </label>`;
        }).join("")}
      </div>
      <button type="button" class="btn-primary" onclick="saveAssignedFolders(${songId})">Salvar Pastas</button>
    `;
  } else if (action === "playlist") {
    document.getElementById("sheetTitle").textContent = "Salvar em Playlist";
    document.getElementById("sheetContent").innerHTML = `
      <div class="option-list">
        ${PLAYLISTS.map(pl => {
          const exists = pl.items.some(it => it.songId === songId);
          return `
            <div class="option-row ${exists ? 'selected' : ''}" onclick="toggleSongInPlaylist(${songId}, '${pl.id}')">
              <span>${escapeHtml(pl.name)}</span>
              <span style="color:var(--accent); font-size:12px;">${exists ? '✓ Salva' : '+ Adicionar'}</span>
            </div>`;
        }).join("")}
      </div>
      <div style="display:flex; gap:8px;">
        <input type="text" id="newPlaylistName" class="form-input" style="margin:0" placeholder="Nova playlist..." />
        <button type="button" class="badge" style="cursor:pointer;" onclick="createAndAddPlaylist(${songId})">Criar</button>
      </div>
    `;
  } else if (action === "versao") {
    document.getElementById("sheetTitle").textContent = "Versões da Música";
    document.getElementById("sheetContent").innerHTML = buildVersionManagerHTML(song, contextPlaylistId, contextItemIdx, false);
  } else if (action === "tom") {
    let ver = getActiveSongVersion(song);
    if (contextPlaylistId) {
      const pl = PLAYLISTS.find(p => p.id === contextPlaylistId);
      if (pl && pl.items[contextItemIdx]) ver = getSongVersion(song, pl.items[contextItemIdx].versionId);
    }
    document.getElementById("sheetTitle").textContent = `Tom (${ver.name})`;
    document.getElementById("sheetContent").innerHTML = `
      <div class="key-grid">
        ${ALL_KEYS.map(k => `<button type="button" class="key-btn ${ver.key === k ? 'active' : ''}" onclick="changeVersionKey(${songId}, '${ver.id}', '${k}')">${k}</button>`).join("")}
      </div>`;
  }

  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function saveAssignedFolders(songId) {
  const song = getSongById(songId);
  if (!song) return;
  song.folders = Array.from(document.querySelectorAll('input[name="assignFolderCheck"]:checked')).map(el => el.value);
  saveDataToDevice();
  closeActionSheet();
  renderLists();
  showToast("Pastas atualizadas!");
}

function toggleSongInPlaylist(songId, playlistId) {
  const pl = PLAYLISTS.find(p => p.id === playlistId);
  const song = getSongById(songId);
  if (!pl || !song) return;
  const idx = pl.items.findIndex(it => it.songId === songId);
  if (idx === -1) pl.items.push({ songId, versionId: song.activeVersionId });
  else pl.items.splice(idx, 1);
  saveDataToDevice();
  renderLists();
  handleMenuAction("playlist", songId);
}

function createAndAddPlaylist(songId) {
  const name = document.getElementById("newPlaylistName").value.trim();
  const song = getSongById(songId);
  if (!name || !song) return;
  PLAYLISTS.unshift({ id: "pl-" + Date.now(), name, pinned: false, items: [{ songId, versionId: song.activeVersionId }] });
  saveDataToDevice();
  renderLists();
  closeActionSheet();
  showToast("Playlist criada!");
}

function changeVersionKey(songId, versionId, newKey) {
  const song = getSongById(songId);
  const ver = getSongVersion(song, versionId);
  ver.key = newKey;
  saveDataToDevice();
  renderLists();
  closeActionSheet();
  showToast(`Tom alterado para ${newKey}`);
}

// Versões
let selectedNewVersionKey = "G";
function buildVersionManagerHTML(song, contextPlaylistId = null, contextItemIdx = null, fromStage = false) {
  let currentVerId = song.activeVersionId;
  if (contextPlaylistId) {
    const pl = PLAYLISTS.find(p => p.id === contextPlaylistId);
    if (pl && pl.items[contextItemIdx]) currentVerId = pl.items[contextItemIdx].versionId;
  }
  const currentVer = getSongVersion(song, currentVerId);
  selectedNewVersionKey = currentVer.key;
  const ctxParams = `${song.id}, ${contextPlaylistId ? `'${contextPlaylistId}'` : 'null'}, ${contextItemIdx ?? 'null'}, ${fromStage}`;

  return `
    <div class="option-list" style="max-height:140px;">
      ${song.versions.map(v => `
        <div class="option-row ${v.id === currentVerId ? 'selected' : ''}" onclick="applySavedVersion('${v.id}', ${ctxParams})">
          <div style="min-width:0; flex:1;">
            <div style="font-weight:600;">${escapeHtml(v.name)}</div>
            ${v.note ? `<div style="font-size:11px; color:var(--text-secondary);">${escapeHtml(v.note)}</div>` : ''}
          </div>
          <span class="badge">${escapeHtml(v.key)}</span>
        </div>`).join("")}
    </div>
    <div class="version-form-box">
      <div class="version-form-title">+ Nova Versão ou Atualizar Banda</div>
      <select id="bandPresetSelect" class="form-select" onchange="onBandPresetChange()">
        <option value="__new__">+ Digitar nova banda / pessoa...</option>
        ${KNOWN_BANDS.map(b => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join("")}
      </select>
      <input type="text" id="newVersionBandInput" class="form-input" placeholder="Nome da banda ou pessoa" />
      <div class="mini-key-grid" id="newVersionKeyGrid">
        ${ALL_KEYS.map(k => `<button type="button" class="mini-key-btn ${k === selectedNewVersionKey ? 'active' : ''}" onclick="pickNewVersionKey('${k}', this)">${k}</button>`).join("")}
      </div>
      <input type="text" id="newVersionNoteInput" class="form-input" placeholder="Observação opcional" />
      <button type="button" class="btn-primary" onclick="saveAndApplyVersion(${ctxParams})">Salvar e Usar Versão</button>
    </div>
  `;
}

function onBandPresetChange() {
  const sel = document.getElementById("bandPresetSelect").value;
  const inp = document.getElementById("newVersionBandInput");
  inp.style.display = sel === "__new__" ? "block" : "none";
  if (sel !== "__new__") inp.value = sel;
}

function pickNewVersionKey(key, btnEl) {
  selectedNewVersionKey = key;
  document.querySelectorAll("#newVersionKeyGrid .mini-key-btn").forEach(b => b.classList.remove("active"));
  btnEl.classList.add("active");
}

function applySavedVersion(versionId, songId, contextPlaylistId, contextItemIdx, fromStage) {
  const song = getSongById(songId);
  const ver = getSongVersion(song, versionId);
  if (contextPlaylistId) {
    const pl = PLAYLISTS.find(p => p.id === contextPlaylistId);
    if (pl && pl.items[contextItemIdx]) pl.items[contextItemIdx].versionId = versionId;
  } else {
    song.activeVersionId = versionId;
  }
  if (fromStage) {
    stageQueue[currentQueuePos].versionId = versionId;
    stageSemitoneOffset = getSemitoneDiff(song.originalKey, ver.key);
    updateStageView();
  }
  saveDataToDevice();
  renderLists();
  closeActionSheet();
  showToast(`Versão "${ver.name}" (${ver.key})`);
}

function saveAndApplyVersion(songId, contextPlaylistId, contextItemIdx, fromStage) {
  const song = getSongById(songId);
  const sel = document.getElementById("bandPresetSelect").value;
  const typed = document.getElementById("newVersionBandInput").value.trim();
  const bandName = sel === "__new__" ? typed : sel;
  const note = document.getElementById("newVersionNoteInput").value.trim();
  if (!bandName) return showToast("Informe o nome da banda");
  if (!KNOWN_BANDS.includes(bandName)) KNOWN_BANDS.unshift(bandName);
  let existing = song.versions.find(v => v.name.toLowerCase() === bandName.toLowerCase());
  if (existing) {
    existing.key = selectedNewVersionKey;
    existing.note = note || existing.note;
  } else {
    existing = { id: "ver-" + Date.now(), name: bandName, key: selectedNewVersionKey, note };
    song.versions.push(existing);
  }
  applySavedVersion(existing.id, songId, contextPlaylistId, contextItemIdx, fromStage);
}

// Criar Nova Playlist / Nova Pasta livre
function openCreatePlaylistSheet() {
  closeAllMenus();
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Nova Playlist";
  document.getElementById("sheetSubtitle").textContent = "Crie um repertório";
  document.getElementById("sheetContent").innerHTML = `
    <input type="text" id="createPlNameInput" class="form-input" placeholder="Ex: Missa – Domingo 01/06" />
    <div class="option-list" style="max-height:170px;">
      ${SONGS.map(s => `<label class="check-row"><span>${escapeHtml(s.title)}</span><input type="checkbox" name="newPlSong" value="${s.id}" /></label>`).join("")}
    </div>
    <button type="button" class="btn-primary" onclick="confirmCreatePlaylist()">Criar Playlist</button>
  `;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function confirmCreatePlaylist() {
  const name = document.getElementById("createPlNameInput").value.trim();
  if (!name) return showToast("Digite o nome");
  const items = Array.from(document.querySelectorAll('input[name="newPlSong"]:checked')).map(el => {
    const sId = parseInt(el.value, 10);
    return { songId: sId, versionId: getSongById(sId).activeVersionId };
  });
  const newPl = { id: "pl-" + Date.now(), name, pinned: false, items };
  PLAYLISTS.unshift(newPl);
  activePlaylistId = newPl.id;
  saveDataToDevice();
  closeActionSheet();
  renderLists();
  switchTab("playlists");
  showToast("Playlist criada!");
}

function openCreateFolderSheet() {
  closeAllMenus();
  const topFolders = FOLDERS.filter(f => !f.parentId);
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Nova Pasta";
  document.getElementById("sheetSubtitle").textContent = "Crie uma pasta principal ou subpasta";
  document.getElementById("sheetContent").innerHTML = `
    <input type="text" id="createFolderNameInput" class="form-input" placeholder="Nome da pasta" />
    <select id="createFolderParentSelect" class="form-select">
      <option value="">Pasta principal (raiz)</option>
      ${topFolders.map(f => `<option value="${f.id}">Subpasta de: ${escapeHtml(f.name)}</option>`).join("")}
    </select>
    <button type="button" class="btn-primary" onclick="confirmCreateFolder()">Criar Pasta</button>
  `;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function confirmCreateFolder() {
  const name = document.getElementById("createFolderNameInput").value.trim();
  const parentId = document.getElementById("createFolderParentSelect").value || null;
  if (!name) return showToast("Digite o nome da pasta");
  FOLDERS.push({ id: "f-" + Date.now(), name, parentId });
  saveDataToDevice();
  closeActionSheet();
  renderLists();
  switchTab("pastas");
  showToast("Pasta criada!");
}

// Gerenciar Bandas e Lixeira
function openManageBandsSheet() {
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Gerenciar Bandas";
  document.getElementById("sheetSubtitle").textContent = "Renomeie ou exclua bandas salvas";
  document.getElementById("sheetContent").innerHTML = KNOWN_BANDS.length === 0
    ? `<p style="font-size:13px; color:var(--text-secondary);">Nenhuma banda cadastrada.</p>`
    : `<div class="option-list">${KNOWN_BANDS.map((band, idx) => `
        <div class="option-row" style="cursor:default;">
          <span style="font-weight:600;">${escapeHtml(band)}</span>
          <div style="display:flex; gap:6px;">
            <button type="button" class="pill-outline-btn" onclick="promptRenameBand(${idx})">Renomear</button>
            <button type="button" class="pill-outline-btn" style="color:var(--danger);" onclick="deleteBand(${idx})">Excluir</button>
          </div>
        </div>`).join("")}</div>`;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function promptRenameBand(idx) {
  const oldName = KNOWN_BANDS[idx];
  document.getElementById("sheetContent").innerHTML = `
    <input type="text" id="renameBandInput" class="form-input" value="${escapeHtml(oldName)}" />
    <button type="button" class="btn-primary" onclick="confirmRenameBand(${idx})">Salvar</button>
    <button type="button" class="btn-secondary" onclick="openManageBandsSheet()">Voltar</button>
  `;
}

function confirmRenameBand(idx) {
  const oldName = KNOWN_BANDS[idx];
  const newName = document.getElementById("renameBandInput").value.trim();
  if (!newName) return;
  KNOWN_BANDS[idx] = newName;
  SONGS.forEach(s => s.versions.forEach(v => { if (v.name === oldName) v.name = newName; }));
  saveDataToDevice();
  renderLists();
  openManageBandsSheet();
}

function deleteBand(idx) {
  const bandName = KNOWN_BANDS[idx];
  KNOWN_BANDS.splice(idx, 1);
  SONGS.forEach(s => {
    s.versions = s.versions.filter(v => v.name !== bandName || v.name === "Original");
    if (!s.versions.some(v => v.id === s.activeVersionId)) s.activeVersionId = s.versions[0].id;
  });
  saveDataToDevice();
  updateMoreCounters();
  renderLists();
  openManageBandsSheet();
}

function openTrashSheet() {
  document.getElementById("bottomSheetCard").classList.remove("stage-theme");
  document.getElementById("sheetTitle").textContent = "Lixeira";
  document.getElementById("sheetSubtitle").textContent = "Restaurar ou apagar definitivamente";
  document.getElementById("sheetContent").innerHTML = TRASH.length === 0
    ? `<p style="font-size:13px; color:var(--text-secondary);">A lixeira está vazia.</p>`
    : `<div class="option-list">${TRASH.map((entry, idx) => `
        <div class="option-row" style="cursor:default;">
          <div>
            <div style="font-weight:600;">${escapeHtml(entry.title)}</div>
            <div style="font-size:11px; color:var(--text-secondary);">${entry.type === "song" ? "Cifra" : "Playlist"} • ${entry.deletedAt}</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button type="button" class="pill-outline-btn" onclick="restoreFromTrash(${idx})">Restaurar</button>
            <button type="button" class="pill-outline-btn" style="color:var(--danger);" onclick="deleteForeverFromTrash(${idx})">Apagar</button>
          </div>
        </div>`).join("")}</div>
      <button type="button" class="btn-danger" onclick="emptyTrash()">Esvaziar Lixeira</button>`;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function restoreFromTrash(idx) {
  const entry = TRASH.splice(idx, 1)[0];
  if (entry.type === "song") SONGS.unshift(entry.data);
  else PLAYLISTS.unshift(entry.data);
  saveDataToDevice();
  updateMoreCounters();
  renderLists();
  openTrashSheet();
}

function deleteForeverFromTrash(idx) {
  TRASH.splice(idx, 1);
  saveDataToDevice();
  updateMoreCounters();
  openTrashSheet();
}

function emptyTrash() {
  TRASH = [];
  saveDataToDevice();
  updateMoreCounters();
  openTrashSheet();
}

// Renderização das Telas
function renderLists(filter = "") {
  const term = filter.trim().toLowerCase();
  const topFolders = FOLDERS.filter(f => !f.parentId);

  document.getElementById("homeFoldersGrid").innerHTML = topFolders.slice(0, 4).map(f => {
    const subCount = FOLDERS.filter(sf => sf.parentId === f.id).length;
    const songCount = SONGS.filter(s => s.folders.includes(f.name)).length;
    return `
      <div class="folder-card" onclick="openFolderFromHome('${f.id}')">
        <div class="folder-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div>
        <div class="folder-info">
          <h4>${escapeHtml(f.name)}</h4>
          <p>${subCount > 0 ? subCount + ' subpastas' : songCount + ' cifras'}</p>
        </div>
      </div>`;
  }).join("");

  const pinnedPlaylists = term ? PLAYLISTS.filter(p => p.name.toLowerCase().includes(term)) : PLAYLISTS.filter(p => p.pinned);
  const pinnedSongs = term
    ? SONGS.filter(s => s.title.toLowerCase().includes(term) || (s.artist || "").toLowerCase().includes(term) || getSongFoldersLabel(s).toLowerCase().includes(term))
    : SONGS.filter(s => s.pinned);

  document.getElementById("pinnedSectionTitle").textContent = term ? "Resultados da Busca" : "Fixados";

  const plHtml = pinnedPlaylists.map(pl => {
    const plIdx = PLAYLISTS.findIndex(p => p.id === pl.id);
    return `
      <div class="item-card">
        <div class="item-clickable" onclick="openPlaylistDetail('${pl.id}')">
          <div class="item-texts">
            <div class="item-title">${escapeHtml(pl.name)}</div>
            <div class="item-sub">Playlist • ${pl.items.length} músicas</div>
          </div>
        </div>
        ${pl.items.length > 0 ? `<button type="button" class="badge" style="cursor:pointer" onclick="openStageFromPlaylist(${plIdx}, 0)">PALCO</button>` : ''}
        ${buildPlaylistThreeDotsMenu(pl, 'home')}
      </div>`;
  }).join("");

  const songHtml = pinnedSongs.map(song => {
    const ver = getActiveSongVersion(song);
    return `
      <div class="item-card">
        <div class="item-clickable" onclick="openStageSingle(${song.id})">
          <div class="item-texts">
            <div class="item-title">${escapeHtml(song.title)}</div>
            <div class="item-sub">${escapeHtml(getSongFoldersLabel(song))} • ${escapeHtml(ver.name)} • Tom: ${escapeHtml(ver.key)}</div>
          </div>
        </div>
        ${buildThreeDotsMenu(song, 'home')}
      </div>`;
  }).join("");

  document.getElementById("pinnedList").innerHTML = (plHtml + songHtml) || `<p style="font-size:13px; color:var(--text-secondary);">Nenhum item encontrado.</p>`;

  document.getElementById("libraryList").innerHTML = SONGS.map(song => {
    const ver = getActiveSongVersion(song);
    return `
      <div class="item-card">
        <div class="item-clickable" onclick="openStageSingle(${song.id})">
          <div class="item-texts">
            <div class="item-title">${escapeHtml(song.title)}</div>
            <div class="item-sub">${song.artist ? escapeHtml(song.artist) + ' • ' : ''}Orig: ${escapeHtml(song.originalKey)}</div>
            <div class="item-meta-tags">
              <span class="mini-tag gold">${escapeHtml(ver.name)} • ${escapeHtml(ver.key)}</span>
              <span class="mini-tag ${song.folders.length === 0 ? 'muted' : ''}">${escapeHtml(getSongFoldersLabel(song))}</span>
            </div>
          </div>
        </div>
        ${buildThreeDotsMenu(song, 'lib')}
      </div>`;
  }).join("");

  renderPlaylistsView();
  renderFoldersView();
}

function renderPlaylistsView() {
  const overview = document.getElementById("playlistsOverview");
  const detail = document.getElementById("playlistDetailView");
  if (!activePlaylistId) {
    overview.style.display = "block";
    detail.style.display = "none";
    document.getElementById("allPlaylistsList").innerHTML = PLAYLISTS.map((pl, plIdx) => `
      <div class="item-card">
        <div class="item-clickable" onclick="openPlaylistDetail('${pl.id}')">
          <div class="item-texts">
            <div class="item-title">${escapeHtml(pl.name)}</div>
            <div class="item-sub">${pl.items.length} músicas</div>
          </div>
        </div>
        ${pl.items.length > 0 ? `<button type="button" class="badge" style="cursor:pointer" onclick="openStageFromPlaylist(${plIdx}, 0)">PALCO</button>` : ''}
        ${buildPlaylistThreeDotsMenu(pl, 'list')}
      </div>`).join("") || `<p style="font-size:13px; color:var(--text-secondary);">Nenhuma playlist criada.</p>`;
  } else {
    const plIdx = PLAYLISTS.findIndex(p => p.id === activePlaylistId);
    const pl = PLAYLISTS[plIdx];
    if (!pl) { activePlaylistId = null; return renderPlaylistsView(); }
    overview.style.display = "none";
    detail.style.display = "block";
    document.getElementById("playlistDetailHeader").innerHTML = `
      <h3 class="section-title">${escapeHtml(pl.name)}</h3>
      <div class="section-actions-group">
        <span class="badge">${pl.items.length} músicas</span>
        ${buildPlaylistThreeDotsMenu(pl, 'detail')}
      </div>`;
    document.getElementById("playlistSongs").innerHTML = pl.items.map((item, idx) => {
      const song = getSongById(item.songId);
      if (!song) return "";
      const ver = getSongVersion(song, item.versionId);
      return `
        <div class="item-card">
          <div class="item-clickable" onclick="openStageFromPlaylist(${plIdx}, ${idx})">
            <div class="item-texts">
              <div class="item-title">${idx + 1}. ${escapeHtml(song.title)}</div>
              <div class="item-meta-tags"><span class="mini-tag gold">${escapeHtml(ver.name)} • Tom: ${escapeHtml(ver.key)}</span></div>
            </div>
          </div>
          ${buildThreeDotsMenu(song, 'pl', pl.id, idx)}
        </div>`;
    }).join("") || `<p style="font-size:13px; color:var(--text-secondary);">Playlist vazia.</p>`;
    const btn = document.getElementById("startPlaylistStageBtn");
    btn.style.display = pl.items.length > 0 ? "block" : "none";
    btn.onclick = () => openStageFromPlaylist(plIdx, 0);
  }
}

function openPlaylistDetail(id) { activePlaylistId = id; switchTab("playlists"); }
function closePlaylistDetail() { activePlaylistId = null; renderPlaylistsView(); }

function renderFoldersView() {
  const navBar = document.getElementById("foldersNavigationBar");
  const titleEl = document.getElementById("foldersTabTitle");
  const gridEl = document.getElementById("allFoldersGrid");
  const songsListEl = document.getElementById("folderSongsList");

  if (!activeFolderId) {
    navBar.style.display = "none";
    titleEl.textContent = "Todas as Pastas";
    gridEl.style.display = "grid";
    songsListEl.style.display = "none";
    gridEl.innerHTML = FOLDERS.filter(f => !f.parentId).map(f => {
      const subs = FOLDERS.filter(sf => sf.parentId === f.id);
      const count = SONGS.filter(s => s.folders.includes(f.name)).length;
      return `
        <div class="folder-card" onclick="openFolder('${f.id}')">
          <div class="folder-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div>
          <div class="folder-info">
            <h4>${escapeHtml(f.name)}</h4>
            <p>${subs.length > 0 ? subs.length + ' subpastas' : count + ' cifras'}</p>
          </div>
        </div>`;
    }).join("");
    return;
  }

  const folder = FOLDERS.find(f => f.id === activeFolderId);
  if (!folder) { activeFolderId = null; return renderFoldersView(); }
  navBar.style.display = "block";
  titleEl.textContent = folder.name;

  const subs = FOLDERS.filter(sf => sf.parentId === folder.id);
  if (subs.length > 0) {
    gridEl.style.display = "grid";
    gridEl.innerHTML = subs.map(sub => {
      const count = SONGS.filter(s => s.folders.includes(sub.name)).length;
      return `
        <div class="folder-card" onclick="openFolder('${sub.id}')">
          <div class="folder-icon"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg></div>
          <div class="folder-info"><h4>${escapeHtml(sub.name)}</h4><p>${count} cifras</p></div>
        </div>`;
    }).join("");
  } else {
    gridEl.style.display = "none";
  }

  const matching = SONGS.filter(s => s.folders.includes(folder.name));
  songsListEl.style.display = matching.length > 0 || subs.length === 0 ? "flex" : "none";
  songsListEl.innerHTML = matching.map(song => {
    const ver = getActiveSongVersion(song);
    return `
      <div class="item-card">
        <div class="item-clickable" onclick="openStageSingle(${song.id})">
          <div class="item-texts">
            <div class="item-title">${escapeHtml(song.title)}</div>
            <div class="item-sub">${escapeHtml(ver.name)} • Tom: ${escapeHtml(ver.key)}</div>
          </div>
        </div>
        ${buildThreeDotsMenu(song, 'fld')}
      </div>`;
  }).join("") || (subs.length === 0 ? `<p style="font-size:13px; color:var(--text-secondary);">Nenhuma cifra nesta pasta.</p>` : "");
}

function openFolder(id) { activeFolderId = id; renderFoldersView(); }
function openFolderFromHome(id) { activeFolderId = id; switchTab("pastas"); }
function resetFolderNavigation() {
  const folder = FOLDERS.find(f => f.id === activeFolderId);
  activeFolderId = folder && folder.parentId ? folder.parentId : null;
  renderFoldersView();
}

document.getElementById("homeSearch").addEventListener("input", (e) => renderLists(e.target.value));
document.getElementById("toggleFolderLayout").addEventListener("click", () => {
  document.getElementById("allFoldersGrid").classList.toggle("list-mode");
});

// Modo Palco (toque na tela mostra/oculta controles + pinça)
let stageQueue = [];
let stageContextPlaylistId = null;
let currentQueuePos = 0;
let stageSemitoneOffset = 0;
let currentFontSize = 18;

function toggleStageControls() {
  const overlay = document.getElementById("stageOverlay");
  overlay.classList.toggle("controls-visible");
  if (!overlay.classList.contains("controls-visible")) closeKeyBalloon();
}

const stageBodyEl = document.getElementById("stageBody");
let initialPinchDistance = null;
let initialPinchFontSize = 18;

stageBodyEl.addEventListener("touchstart", (e) => {
  if (e.touches.length === 2) {
    initialPinchDistance = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    initialPinchFontSize = currentFontSize;
  }
}, { passive: true });

stageBodyEl.addEventListener("touchmove", (e) => {
  if (e.touches.length === 2 && initialPinchDistance) {
    e.preventDefault();
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    const newSize = Math.min(34, Math.max(12, Math.round(initialPinchFontSize * (dist / initialPinchDistance))));
    if (newSize !== currentFontSize) {
      currentFontSize = newSize;
      stageBodyEl.querySelectorAll(".cp-chord").forEach(el => el.style.fontSize = `${currentFontSize * 0.9}px`);
      stageBodyEl.querySelectorAll(".cp-lyric").forEach(el => el.style.fontSize = `${currentFontSize}px`);
    }
  }
}, { passive: false });

stageBodyEl.addEventListener("touchend", (e) => {
  if (e.touches.length < 2) initialPinchDistance = null;
});

function openStageSingle(songId) {
  closeAllMenus();
  closeKeyBalloon();
  stageContextPlaylistId = null;
  currentFontSize = APP_SETTINGS.defaultFontSize;
  stageQueue = SONGS.map(s => ({ songId: s.id, versionId: s.activeVersionId }));
  currentQueuePos = Math.max(0, stageQueue.findIndex(it => it.songId === songId));
  loadStageItem(currentQueuePos);
  const ov = document.getElementById("stageOverlay");
  ov.classList.remove("controls-visible");
  ov.classList.add("open");
  if (APP_SETTINGS.keepScreenOn) manageWakeLock(true);
}

function openStageFromPlaylist(playlistIdx, startIndex) {
  closeAllMenus();
  closeKeyBalloon();
  const pl = PLAYLISTS[playlistIdx];
  if (!pl || pl.items.length === 0) return;
  stageContextPlaylistId = pl.id;
  currentFontSize = APP_SETTINGS.defaultFontSize;
  stageQueue = pl.items.map(it => ({ ...it }));
  currentQueuePos = startIndex;
  loadStageItem(currentQueuePos);
  const ov = document.getElementById("stageOverlay");
  ov.classList.remove("controls-visible");
  ov.classList.add("open");
  if (APP_SETTINGS.keepScreenOn) manageWakeLock(true);
}

function loadStageItem(pos) {
  currentQueuePos = pos;
  const item = stageQueue[pos];
  const song = getSongById(item.songId);
  const ver = getSongVersion(song, item.versionId);
  stageSemitoneOffset = getSemitoneDiff(song.originalKey, ver.key);
  updateStageView();
}

function closeStage() {
  closeKeyBalloon();
  document.getElementById("stageOverlay").classList.remove("open", "controls-visible");
  manageWakeLock(false);
}

function getCurrentStageSong() {
  return getSongById(stageQueue[currentQueuePos].songId);
}

function getCurrentStageVersion() {
  return getSongVersion(getCurrentStageSong(), stageQueue[currentQueuePos].versionId);
}

function toggleKeyBalloon() {
  const balloon = document.getElementById("keyBalloon");
  if (balloon.classList.contains("open")) return balloon.classList.remove("open");
  const song = getCurrentStageSong();
  const activeKey = transposeChord(song.originalKey, stageSemitoneOffset, true);
  document.getElementById("balloonKeyGrid").innerHTML = ALL_KEYS.map(k =>
    `<button type="button" class="balloon-key-btn ${activeKey === k ? 'active' : ''}" onclick="selectStageKey('${k}')">${k}</button>`
  ).join("");
  balloon.classList.add("open");
}

function closeKeyBalloon() {
  document.getElementById("keyBalloon").classList.remove("open");
}

function selectStageKey(targetKey) {
  stageSemitoneOffset = getSemitoneDiff(getCurrentStageSong().originalKey, targetKey);
  closeKeyBalloon();
  updateStageView();
}

function resetStageKey() {
  const song = getCurrentStageSong();
  stageSemitoneOffset = getSemitoneDiff(song.originalKey, getCurrentStageVersion().key);
  closeKeyBalloon();
  updateStageView();
}

function openStageVersionSheet() {
  closeKeyBalloon();
  const song = getCurrentStageSong();
  document.getElementById("bottomSheetCard").classList.add("stage-theme");
  document.getElementById("sheetTitle").textContent = "Versão no Palco";
  document.getElementById("sheetSubtitle").textContent = song.title;
  document.getElementById("sheetContent").innerHTML = buildVersionManagerHTML(
    song,
    stageContextPlaylistId,
    stageContextPlaylistId ? currentQueuePos : null,
    true
  );
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function openStageCapoSheet() {
  closeKeyBalloon();
  const song = getCurrentStageSong();
  document.getElementById("bottomSheetCard").classList.add("stage-theme");
  document.getElementById("sheetTitle").textContent = "Capotraste";
  document.getElementById("sheetSubtitle").textContent = song.title;
  document.getElementById("sheetContent").innerHTML = `<div class="option-list">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(fret =>
    `<div class="option-row ${song.capo === fret ? 'selected' : ''}" onclick="setStageCapo(${fret})"><span>${fret === 0 ? 'Sem capotraste' : fret + 'ª casa'}</span></div>`
  ).join("")}</div>`;
  document.getElementById("actionSheetBackdrop").classList.add("open");
}

function setStageCapo(fret) {
  getCurrentStageSong().capo = fret;
  saveDataToDevice();
  closeActionSheet();
  updateStageView();
}

function navigateStageSong(delta) {
  const next = currentQueuePos + delta;
  if (next >= 0 && next < stageQueue.length) loadStageItem(next);
}

function updateStageView() {
  const song = getCurrentStageSong();
  const ver = getCurrentStageVersion();
  const soundingKey = transposeChord(song.originalKey, stageSemitoneOffset, true);
  const visualShift = stageSemitoneOffset - song.capo;
  const shapeTonic = transposeChord(song.originalKey, visualShift, true);

  document.getElementById("stageMoment").textContent = getSongFoldersLabel(song).toUpperCase();
  document.getElementById("stageTitle").textContent = song.title;
  document.getElementById("stageKeyText").textContent = `Tom: ${soundingKey}`;
  document.getElementById("stageVersionLabel").textContent = `${ver.name} (${ver.key})`;
  document.getElementById("stageCapoLabel").textContent = song.capo === 0 ? "Sem capo" : `${song.capo}ª casa`;
  document.getElementById("stageBody").innerHTML = renderChordPro(song.chordPro, currentFontSize, visualShift, {
    referenceTonicKey: shapeTonic,
    isLightBg: APP_SETTINGS.stageBackground === "light"
  });
  document.getElementById("songCounter").textContent = `${currentQueuePos + 1} de ${stageQueue.length}`;
  document.getElementById("prevSongBtn").disabled = currentQueuePos === 0;
  document.getElementById("nextSongBtn").disabled = currentQueuePos === stageQueue.length - 1;
}

// Editor
const editorInput = document.getElementById("editorInput");
const editorPreview = document.getElementById("editorPreview");

function populateEditorSelects(selectedFolders = []) {
  document.getElementById("editorKeySelect").innerHTML = ALL_KEYS.map(k => `<option value="${k}">${k}</option>`).join("");
  document.getElementById("editorFoldersCheckList").innerHTML = FOLDERS.map(f => {
    const parent = f.parentId ? FOLDERS.find(p => p.id === f.parentId) : null;
    const label = parent ? `${parent.name} › ${f.name}` : f.name;
    const checked = selectedFolders.includes(f.name) ? "checked" : "";
    return `<label class="check-row" style="padding:7px 10px;"><span>${escapeHtml(label)}</span><input type="checkbox" name="editorFolderCheck" value="${escapeHtml(f.name)}" ${checked} /></label>`;
  }).join("");
}

function updateEditorPreview() {
  const refKey = document.getElementById("editorKeySelect").value || "G";
  editorPreview.innerHTML = renderChordPro(editorInput.value, 15, 0, { referenceTonicKey: refKey, isLightBg: false });
}

function openNewSongEditor() {
  editingSongId = null;
  populateEditorSelects([]);
  document.getElementById("editorHeading").textContent = "Nova Cifra";
  document.getElementById("editorTitleInput").value = "";
  document.getElementById("editorArtistInput").value = "";
  document.getElementById("editorKeySelect").value = "G";
  editorInput.value = "";
  updateEditorPreview();
  switchTab("editor");
}

function loadIntoEditor(songId) {
  const song = getSongById(songId);
  if (!song) return;
  editingSongId = songId;
  populateEditorSelects(song.folders);
  document.getElementById("editorHeading").textContent = `Editando: ${song.title}`;
  document.getElementById("editorTitleInput").value = song.title;
  document.getElementById("editorArtistInput").value = song.artist || "";
  document.getElementById("editorKeySelect").value = ALL_KEYS.includes(song.originalKey) ? song.originalKey : "G";
  editorInput.value = song.chordPro;
  updateEditorPreview();
  switchTab("editor");
}

function saveSongFromEditor() {
  const title = document.getElementById("editorTitleInput").value.trim();
  const artist = document.getElementById("editorArtistInput").value.trim();
  const originalKey = document.getElementById("editorKeySelect").value;
  const folders = Array.from(document.querySelectorAll('input[name="editorFolderCheck"]:checked')).map(el => el.value);
  const chordPro = editorInput.value.trim();
  if (!title || !chordPro) return showToast("Preencha o título e a cifra");

  if (editingSongId !== null) {
    const song = getSongById(editingSongId);
    song.title = title;
    song.artist = artist;
    song.originalKey = originalKey;
    song.folders = folders;
    song.chordPro = chordPro;
    const orig = song.versions.find(v => v.name === "Original");
    if (orig) orig.key = originalKey;
  } else {
    const newId = SONGS.length > 0 ? Math.max(...SONGS.map(s => s.id)) + 1 : 0;
    const origVerId = "v-orig-" + Date.now();
    SONGS.unshift({
      id: newId,
      folders,
      pinned: false,
      title,
      artist,
      originalKey,
      capo: 0,
      activeVersionId: origVerId,
      versions: [{ id: origVerId, name: "Original", key: originalKey, note: "" }],
      chordPro
    });
  }
  saveDataToDevice();
  renderLists();
  switchTab("cifras");
  showToast("Cifra salva no aparelho!");
}

editorInput.addEventListener("input", updateEditorPreview);
document.getElementById("editorKeySelect").addEventListener("change", updateEditorPreview);

// Inicialização
loadDataFromDevice();
populateEditorSelects();
syncSettingsUI();
updateMoreCounters();
renderLists();
updateEditorPreview();
