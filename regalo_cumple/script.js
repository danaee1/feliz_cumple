const openGift = document.getElementById('openGift');
const letter = document.getElementById('letter');
const toast = document.getElementById('toast');

openGift.addEventListener('click', () => {
  letter.scrollIntoView({ behavior: 'smooth' });
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
  makeHearts(18);
});

function makeHearts(amount) {
  const symbols = ['♡', '✦', '✧', '♥'];
  for (let i = 0; i < amount; i++) {
    const item = document.createElement('span');
    item.className = 'heart-particle';
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.left = `${10 + Math.random() * 80}vw`;
    item.style.top = `${55 + Math.random() * 35}vh`;
    item.style.color = Math.random() > 0.5 ? '#f4b9c8' : '#f4d7a0';
    item.style.animationDelay = `${Math.random() * 0.7}s`;
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 3200);
  }
}

// Pequeño efecto de destellos al tocar la página
document.addEventListener('click', (event) => {
  if (event.target.closest('button')) return;
  const star = document.createElement('span');
  star.className = 'heart-particle';
  star.textContent = '✧';
  star.style.left = `${event.clientX}px`;
  star.style.top = `${event.clientY}px`;
  star.style.color = '#f4d7a0';
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 2400);
});
