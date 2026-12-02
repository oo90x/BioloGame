document.querySelectorAll('.char').forEach(img => {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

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
    img.classList.toggle('hovering', alpha > 10);
  });
  img.addEventListener('mouseleave', () => img.classList.remove('hovering'));
});