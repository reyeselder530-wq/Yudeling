const field = document.getElementById('flower-field');
const total = 14;
const height = 430;

function createFlower() {
  const flower = document.createElement('div');
  flower.className = 'flower';

  const s = 0.75 + Math.random() * 0.6;
  flower.style.width = `${90 * s}px`;
  flower.style.height = `${90 * s}px`;

  const x = Math.random() * 85;
  const y = Math.random() * (height - 140) + 90;
  flower.style.left = `${x}%`;
  flower.style.top = `${y}px`;

  flower.style.animationDuration = `${4 + Math.random() * 2.2}s`;
  flower.style.animationDelay = `${Math.random() * 1.2}s`;
  flower.style.filter = `drop-shadow(0 0 ${10 * s}px rgba(255, 204, 20, .75))`;

  const leaf1 = document.createElement('div');
  leaf1.className = 'leaf left';
  flower.appendChild(leaf1);

  const leaf2 = document.createElement('div');
  leaf2.className = 'leaf right';
  flower.appendChild(leaf2);

  for (let p = 0; p < 8; p++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    flower.appendChild(petal);
  }

  const center = document.createElement('div');
  center.className = 'center';
  flower.appendChild(center);

  const glow = document.createElement('div');
  glow.className = 'glow';
  glow.style.left = '50%';
  glow.style.top = '48%';
  flower.appendChild(glow);

  flower.addEventListener('mouseover', () => {
    flower.style.transform = flower.style.transform.replace(/scale\([0-9.]+\)/g, '');
    flower.style.transform += ' scale(1.12)';
    flower.style.transition = 'transform 0.3s ease';
  });

  flower.addEventListener('mouseleave', () => {
    flower.style.transition = 'transform 0.3s ease';
    flower.style.transform = flower.style.transform.replace(/scale\([0-9.]+\)/g, '') + ' scale(1)';
  });

  return flower;
}

function populate() {
  field.innerHTML = '';
  for (let i = 0; i < total; i++) {
    field.appendChild(createFlower());
  }
}

populate();

window.addEventListener('resize', () => {
  populate();
});