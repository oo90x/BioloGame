(function(){
  const hoverSound = new Audio('../sound/hoverClickSound.mp3');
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

  const rowHoverSound = new Audio('../sound/subtleHoverClickSound.mp3');
  rowHoverSound.preload = 'auto';
  let rowHoverSoundWarningShown = false;

  const playRowHoverSound = () => {
    rowHoverSound.currentTime = 0;
    rowHoverSound.play().catch(error => {
      if (!rowHoverSoundWarningShown) {
        console.warn('Unable to play the score row hover sound:', error);
        rowHoverSoundWarningShown = true;
      }
    });
  };

  document.querySelectorAll('.scoreboard .row').forEach(element => {
    element.addEventListener('mouseenter', playRowHoverSound);
    element.addEventListener('mouseleave', () => {
      rowHoverSound.pause();
      rowHoverSound.currentTime = 0;
    });
  });

  const readStoredNumber = (key, fallback) => {
    const rawValue = localStorage.getItem(key);
    if (rawValue === null || rawValue.trim() === '') {
      return fallback;
    }

    const value = Number(rawValue);
    return Number.isFinite(value) ? value : fallback;
  };

  const scores = [
    {
      badgeId: 'scoreBadge_replication',
      score: readStoredNumber('replicationScore', 0),
      max: readStoredNumber('replicationMax', 7),
    },
    {
      badgeId: 'scoreBadge_transcription',
      score: readStoredNumber('transcriptionScore', 0),
      max: readStoredNumber('transcriptionMax', 3),
    },
    {
      badgeId: 'scoreBadge_translation',
      score: readStoredNumber('translationScore', 0),
      max: readStoredNumber('translationMax', 3),
    },
  ];

  scores.forEach(({ badgeId, score, max }) => {
    document.getElementById(badgeId).textContent = `${score}/${max}`;
  });
})();
