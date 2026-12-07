import { getMode } from '../common/ui.js';

const hoverSound = new Audio(new URL('../sound/hoverClickSound.mp3', import.meta.url).href);
hoverSound.preload = 'auto';
let hoverSoundWarningShown = false;

const playHoverSound = () => {
  hoverSound.currentTime = 0;
  hoverSound.play().catch(error => {
    if (!hoverSoundWarningShown) {
      console.warn('Unable to play the hover sound:', error);
      hoverSoundWarningShown = true;
    }
  });
};

document.querySelectorAll('.logos').forEach(element => {
  element.addEventListener('mouseenter', playHoverSound);
});

const cardHoverSound = new Audio(new URL('../sound/subtleHoverClickSound.mp3', import.meta.url).href);
cardHoverSound.preload = 'auto';
let cardHoverSoundWarningShown = false;

const playCardHoverSound = () => {
  cardHoverSound.currentTime = 0;
  cardHoverSound.play().catch(error => {
    if (!cardHoverSoundWarningShown) {
      console.warn('Unable to play the card hover sound:', error);
      cardHoverSoundWarningShown = true;
    }
  });
};

const mode = getMode();

// map mode -> path ของ config
const cfgMap = {
  replication: '../mode/replication/config.js',
  transcription: '../mode/transcription/config.js',
  translation: '../mode/translation/config.js',
};

let CATALOG = [];
let MAX_SCORE = 8; 

try {
  const mod = await import(cfgMap[mode]);
  CATALOG = mod.CATALOG;
  MAX_SCORE = mod.MAX_SCORE ?? MAX_SCORE;
} catch (e) {
  console.warn('Config not found, falling back to default ENZYMES.', e);
  // fallback ชุดเดิมของคุณ
  CATALOG = [
    { id:"topoisomerase", name:"Topoisomerase", img:"../image/newenzyme/topoisomerase.png" },
    { id:"helicase", name:"Helicase", img:"../image/helicase.png" },
    { id:"primase", name:"Primase", img:"../image/primase.png" },
    { id:"ligase", name:"Ligase", img:"../image/ligase.png" },
    { id:"dna_pol_iii", name:"DNA Polymerase III", img:"../image/DNA_pol_iii.png" },
    { id:"dna_pol_i", name:"DNA Polymerase I", img:"../image/DNA_pol_i.png" },
    { id:"SSB_Protein", name:"SSB Protein", img:"../image/SSB_Protein-fotor-bg-remover-20250811192919.png" },
    { id:"oxidoreductase", name:"Oxidoreductase", img:"../image/Oxidoreductase.png" },
    { id:"amylase", name:"Amylase", img:"../image/SSB_Protein-fotor-bg-remover-20250811192919.png" },
    { id: "modification", name: "5' cap & poly A-tail & Splicing", color: red },
  ];
}

localStorage.setItem('currentMode', mode);
localStorage.setItem(`${mode}Max`, String(MAX_SCORE));

const LS_KEY = "selectedEnzymes";

// restore state
let selected = loadSelected();

// render grid
const grid = document.getElementById("grid");
function renderGrid() {
  const shuffledCatalog = [...CATALOG];
  for (let i = shuffledCatalog.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledCatalog[i], shuffledCatalog[j]] = [shuffledCatalog[j], shuffledCatalog[i]];
  }
  grid.innerHTML = shuffledCatalog.map((e) => cardHTML(e)).join("");
  attachCardHandlers();
  updateButtonStates();
}
renderGrid();
window.addEventListener('pageshow', event => {
  if (event.persisted) renderGrid();
});

// render dots
renderDots();

document.getElementById('clearBtn').addEventListener('click', (e) => {
  e.preventDefault();
  selected = [];
  renderDots();
  saveSelected();
  updateButtonStates();
});


// go button
document.getElementById("goBtn").addEventListener("click", (e) => {
  e.preventDefault();
  saveSelected();
    // เซฟทั้ง 2 อย่างให้ game อ่าน
  localStorage.setItem('enzymesCatalog', JSON.stringify(CATALOG));
  localStorage.setItem('selectedEnzymes', JSON.stringify(selected));
  window.location.href = `../game/game.html?mode=${encodeURIComponent(mode)}` ;
});


function cardHTML(e) {
  return `
    <article class="card" data-id="${e.id}">
      <div class="pic" >
        <img src="${e.img}" alt="${e.name}" />
      </div>
      <div class="controls">
        <button class="ctrl plus" title="Add ${e.name}" aria-label="Add ${e.name}">+</button>
        <button class="ctrl minus" title="Remove ${e.name}" aria-label="Remove ${e.name}">−</button>
      </div>
      <div class="label">${e.name}</div>
    </article>
  `;
}



function attachCardHandlers(){
  grid.querySelectorAll('.card').forEach(card => {
    const id = card.getAttribute('data-id');
    const plusBtn = card.querySelector('.plus');
    const minusBtn = card.querySelector('.minus');

    card.addEventListener('mouseenter', playCardHoverSound);
    plusBtn.addEventListener('click', () => addEnzyme(id));
    minusBtn.addEventListener('click', () => removeEnzyme(id));
  });
}


function addEnzyme(id){
  const warningBox = document.getElementById("warning");
  if(selected.length >= 7){
    warningBox.textContent = "You can only select up to 7 enzymes.";
    return;
  }
  if (selected.includes(id)) return;
  selected.push(id);
  renderDots();
  saveSelected();
  updateButtonStates();
  warningBox.textContent = "";

}

function removeEnzyme(id){
  const idx = selected.indexOf(id);
  if (idx === -1) return; // not in list

  selected.splice(idx, 1);
  renderDots();
  saveSelected();
  updateButtonStates();
}
function updateButtonStates(){
  grid.querySelectorAll('.card').forEach(card => {
    const id = card.getAttribute('data-id');
    const plusBtn = card.querySelector('.plus');

    if (selected.includes(id)) {
      plusBtn.disabled = true;
      plusBtn.classList.add('disabled');
    } else {
      plusBtn.disabled = false;
      plusBtn.classList.remove('disabled');
    }
  });
}


function renderDots() {
  const track = document.getElementById("dotTrack");
  track.innerHTML = "";
  selected.forEach((id) => {
    const e = CATALOG.find((x) => x.id === id);
    if (!e) return;

    if (e.img) {
      const wrap = document.createElement("span");
      wrap.className = "dot dot-img";
      const img = document.createElement("img");
      img.src = e.img;
      img.alt = e.name;
      wrap.appendChild(img);
      track.appendChild(wrap);
    } else {
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.style.background = e.color;
      track.appendChild(dot);
    }
  });
}

function saveSelected() {
  localStorage.setItem(LS_KEY, JSON.stringify(selected));
}

function loadSelected() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

localStorage.setItem('enzymesCatalog', JSON.stringify(CATALOG));

const modeTitles = {
  replication: "DNA REPLICATION",
  transcription: "DNA TRANSCRIPTION",
  translation: "DNA TRANSLATION"
};

const titleEl = document.getElementById("modeTitle");
if (titleEl && modeTitles[mode]) {
  titleEl.textContent = modeTitles[mode];
}
