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
