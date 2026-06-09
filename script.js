// =========================================
//  APRESENTAÇÃO — LIXO ELETRÔNICO
//  script.js
// =========================================

const TOTAL_SLIDES = 12;
let current = 1;

// ---- Inicialização ----
document.addEventListener('DOMContentLoaded', () => {
  buildDots();
  spawnParticles();
  updateNav();
});

// ---- Navegar para um slide específico ----
function goTo(target) {
  if (target < 1 || target > TOTAL_SLIDES || target === current) return;

  const currentSlide = document.getElementById(`slide-${current}`);
  const nextSlide    = document.getElementById(`slide-${target}`);

  // Sai pelo lado esquerdo se avançando, direita se voltando
  const exitClass = target > current ? 'exit-left' : '';

  currentSlide.classList.remove('active');
  if (exitClass) currentSlide.classList.add(exitClass);

  // Remove classe de saída depois da transição
  currentSlide.addEventListener('transitionend', () => {
    currentSlide.classList.add('hidden');
    currentSlide.classList.remove('exit-left');
  }, { once: true });

  // Prepara próximo slide (entra pela direita ou esquerda)
  nextSlide.style.transform = target > current ? 'translateX(60px)' : 'translateX(-60px)';
  nextSlide.classList.remove('hidden');

  // Força reflow para a transição funcionar
  void nextSlide.offsetWidth;
  nextSlide.style.transform = '';
  nextSlide.classList.add('active');

  current = target;
  updateNav();
}

// ---- Avançar ----
function nextSlide() {
  goTo(current + 1);
}

// ---- Voltar ----
function prevSlide() {
  goTo(current - 1);
}

// ---- Atualiza botões e dots ----
function updateNav() {
  document.getElementById('btn-prev').disabled = current === 1;
  document.getElementById('btn-next').disabled = current === TOTAL_SLIDES;

  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active-dot', i + 1 === current);
  });

  // Scroll para o topo do slide ativo (útil em mobile)
  const activeSlide = document.getElementById(`slide-${current}`);
  if (activeSlide) activeSlide.scrollTop = 0;
}

// ---- Cria os dots de navegação ----
function buildDots() {
  const container = document.getElementById('nav-dots');
  for (let i = 1; i <= TOTAL_SLIDES; i++) {
    const btn = document.createElement('button');
    btn.className = 'dot' + (i === 1 ? ' active-dot' : '');
    btn.title = `Slide ${i}`;
    btn.addEventListener('click', () => goTo(i));
    container.appendChild(btn);
  }
}

// ---- Partículas animadas na capa ----
function spawnParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const COUNT = 28;
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size   = Math.random() * 14 + 4;
    const left   = Math.random() * 100;
    const delay  = Math.random() * 12;
    const dur    = Math.random() * 10 + 8;

    p.style.cssText = `
      width:${size}px;
      height:${size}px;
      left:${left}%;
      bottom:-${size}px;
      animation-duration:${dur}s;
      animation-delay:-${delay}s;
    `;
    container.appendChild(p);
  }
}

// ---- Navegação por teclado ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
    e.preventDefault();
    nextSlide();
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault();
    prevSlide();
  }
});

// ---- Navegação por swipe (mobile) ----
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  // Só dispara se o movimento horizontal for maior que vertical
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    if (dx < 0) nextSlide();
    else         prevSlide();
  }
}, { passive: true });