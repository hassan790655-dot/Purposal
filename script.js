document.getElementById('openBtn').addEventListener('click', () => {
  const container = document.getElementById('balloon-container');
  for (let i = 0; i < 50; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    container.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }
});