const hoverSound = new Audio(new URL('./sound/hoverClickSound.mp3', import.meta.url).href);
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

document.querySelectorAll('.char').forEach(img => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let isHoveringArtwork = false;

  const setup = () => {
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    ctx.drawImage(img, 0, 0);
  };
  img.complete ? setup() : img.addEventListener('load', setup);

  img.addEventListener('mousemove', e => {
    const r = img.getBoundingClientRect();
    const x = (e.clientX - r.left) * (img.naturalWidth / r.width);
    const y = (e.clientY - r.top) * (img.naturalHeight / r.height);
    const alpha = ctx.getImageData(x, y, 1, 1).data[3];
    const isHovering = alpha > 10;

    if (isHovering && !isHoveringArtwork) {
      playHoverSound();
    }

    isHoveringArtwork = isHovering;
    img.classList.toggle('hovering', isHovering);
  });
  img.addEventListener('mouseleave', () => {
    isHoveringArtwork = false;
    img.classList.remove('hovering');
  });
});