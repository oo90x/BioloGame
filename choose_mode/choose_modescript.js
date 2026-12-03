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

document.querySelectorAll('.logos, .innerstart').forEach(element => {
  element.addEventListener('mouseenter', playHoverSound);
});

const sound = document.getElementById('flipSound');

function playFlip() {
  sound.currentTime = 0;            // restart so quick flips still play
  sound.play().catch(() => {});     // ignore if the browser blocks it
}

document.querySelectorAll('.card').forEach(card => {

  // Desktop: mouse hover
  card.addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse') return;
    card.classList.add('flipped');
    playFlip();
  });
  card.addEventListener('pointerleave', e => {
    if (e.pointerType !== 'mouse') return;
    card.classList.remove('flipped');
    playFlip();
  });

  // Mobile: tap to flip (a tap on the Play button is not caught here)
  card.addEventListener('click', e => {
    if (e.target.closest('.play-btn')) return;       // let the link work
    if (matchMedia('(hover: hover)').matches) return; // desktop already handled
    card.classList.toggle('flipped');
    playFlip();
  });

});