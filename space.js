const canvas = document.querySelector('.space-trails');
const spaceHero = document.querySelector('.hero');
const motionToggle = document.querySelector('.motion-toggle');
const context = canvas.getContext('2d');

if (context) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const stars = Array.from({ length: 115 }, () => ({
    angle: Math.random() * Math.PI * 2,
    distance: Math.random(),
    speed: .0015 + Math.random() * .002,
    brightness: .2 + Math.random() * .55,
  }));
  let width;
  let height;
  let frame;
  let previousTime;
  let isVisible = true;
  let userPaused = false;

  function draw(step = 0) {
    context.clearRect(0, 0, width, height);
    const centerX = width * .73;
    const centerY = height * .44;
    const reach = Math.hypot(width, height);

    for (const star of stars) {
      star.distance = (star.distance + star.speed * step) % 1;
      const radius = star.distance ** 2 * reach;
      const tail = Math.max(0, radius - 2 - star.distance ** 3 * 96);
      const x = Math.cos(star.angle);
      const y = Math.sin(star.angle);
      const endX = centerX + x * radius;
      const endY = centerY + y * radius;
      if (endX < -100 || endX > width + 100 || endY < -100 || endY > height + 100) continue;

      const startX = centerX + x * tail;
      const startY = centerY + y * tail;
      const trail = context.createLinearGradient(startX, startY, endX, endY);
      trail.addColorStop(0, 'transparent');
      trail.addColorStop(1, `rgba(188, 218, 255, ${star.brightness})`);
      context.strokeStyle = trail;
      context.lineWidth = 1 + star.distance;
      context.beginPath();
      context.moveTo(startX, startY);
      context.lineTo(endX, endY);
      context.stroke();
    }
  }

  function animate(time) {
    const step = previousTime === undefined ? 0 : Math.min(time - previousTime, 32) / 16;
    previousTime = time;
    draw(step);
    frame = requestAnimationFrame(animate);
  }

  function updateMotion() {
    cancelAnimationFrame(frame);
    previousTime = undefined;
    motionToggle.hidden = reducedMotion.matches;
    motionToggle.textContent = userPaused ? 'Play motion' : 'Pause motion';
    const shouldAnimate = !reducedMotion.matches && !userPaused && isVisible && !document.hidden;
    spaceHero.dataset.motion = shouldAnimate ? 'playing' : 'paused';
    if (shouldAnimate) {
      frame = requestAnimationFrame(animate);
    }
  }

  new ResizeObserver(() => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw();
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    updateMotion();
  }).observe(canvas);
  motionToggle.addEventListener('click', () => {
    userPaused = !userPaused;
    updateMotion();
  });
  document.addEventListener('visibilitychange', updateMotion);
  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
}
