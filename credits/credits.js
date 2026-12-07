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

document.querySelectorAll('.navbar .logos, .navbar .back-home').forEach(element => {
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

document.querySelectorAll('.member, .thanks').forEach(element => {
  element.addEventListener('mouseenter', playCardHoverSound);
});

// ---------- 1. reveal cards as they scroll into view ----------
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.12}s`;   // cards pop in one after another
    observer.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

// clear the stagger delay after the entrance so hover feels instant
revealEls.forEach((el) => {
  el.addEventListener('transitionend', () => { el.style.transitionDelay = '0s'; }, { once: true });
});

// ---------- 2. fallback when a photo is missing ----------
document.querySelectorAll('.photo img').forEach((img) => {
  const showInitial = () => {
    const box = document.createElement('div');
    box.className = 'initial';
    box.textContent = img.dataset.initial || '?';
    box.setAttribute('aria-label', img.alt);
    img.replaceWith(box);
  };
  img.addEventListener('error', showInitial, { once: true });
  if (img.complete && img.naturalWidth === 0) showInitial();
});

// ---------- 3. copy email to clipboard with a little toast ----------
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // fallback for older browsers / non-secure pages
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}

document.querySelectorAll('.contact.copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.copy;
    const ok = await copyText(email);
    showToast(ok ? 'Email copied! ✦' : email);   // if copying fails, show the address instead
  });
});
