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
  sound.currentTime = 0;          
  sound.play().catch(() => {});    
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
  });

  
  card.addEventListener('click', e => {
    if (e.target.closest('.play-btn')) return;    
    if (matchMedia('(hover: hover)').matches) return;
    card.classList.toggle('flipped');
    playFlip();
  });

});