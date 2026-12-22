(function () {
  'use strict';

  const slides = document.querySelectorAll('.slide');
  const TOTAL = slides.length;
  let cur = 0;
  let animating = false;

  const labels = [
    'Title', 'Introduction', 'Overview', 'Canoe Gallery', 'Canoe Didactic',
    'Locomotive Gallery', 'Locomotive Didactic', 'Hydro Gallery', 'Hydro Didactic',
    'Canadarm Gallery', 'Canadarm Didactic', 'BlackBerry Gallery', 'BlackBerry Didactic',
    'Summary', 'Thank You', 'References', 'Restart'
  ];

  const groups = [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7];

  const yearTexts = [
    'START',
    'THEME',
    'OVERVIEW',
    '1600s', '1600s',
    '1853', '1853',
    '1906', '1906',
    '1981', '1981',
    '2003', '2003',
    'SUMMARY',
    'END',
    'CITATIONS',
    'RESTART'
  ];

  // Build bottom navigation dots
  const nav = document.getElementById('slideNav');
  const counter = document.getElementById('slideCounter');
  const hint = document.querySelector('.key-hint');
  let lastGroup = -1;

  for (let i = 0; i < TOTAL; i++) {
    if (groups[i] !== lastGroup && lastGroup !== -1) {
      const sep = document.createElement('div');
      sep.className = 'nav-separator';
      nav.appendChild(sep);
    }
    lastGroup = groups[i];

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'nav-dot' + (
      i % 2 === 1 && i > 2 && i < 13
        ? ' image-dot'
        : i % 2 === 0 && i > 2 && i < 13
          ? ' panel-dot'
          : ''
    );
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', 'Go to ' + labels[i]);
    dot.innerHTML = '<span class="nav-label">' + labels[i] + '</span>';
    dot.addEventListener('click', () => goTo(i));
    dot.dataset.index = i;
    nav.appendChild(dot);
  }

  function updateUIElements(n) {
    const isRestart = n === 16;
    const opacity = isRestart ? '0' : '1';
    nav.style.opacity = opacity;
    nav.style.pointerEvents = isRestart ? 'none' : 'auto';
    counter.style.opacity = opacity;
    hint.style.opacity = opacity;
  }

  function applySlideChange(n) {
    const prev = slides[cur];
    prev.classList.remove('active');
    prev.classList.remove('show-fact');

    if (n === cur - 1 && slides[n].classList.contains('image-slide')) {
      slides[n].classList.add('show-fact');
    } else {
      slides[n].classList.remove('show-fact');
    }

    cur = n;
    slides[cur].classList.add('active');

    nav.querySelectorAll('.nav-dot').forEach((d, i) => {
      d.classList.toggle('active', i === cur);
    });

    counter.textContent = String(cur + 1).padStart(2, '0') + ' / ' + TOTAL;
    updateUIElements(cur);
  }

  function goTo(n) {
    if (n === cur || animating || n < 0 || n >= TOTAL) return;
    animating = true;

    const shouldAnimateClock = groups[n] !== groups[cur];

    if (shouldAnimateClock) {
      const overlay = document.getElementById('timeClockOverlay');
      const destLabel = document.getElementById('timeDestination');
      destLabel.textContent = yearTexts[n];

      overlay.classList.remove('active');
      void overlay.offsetWidth;
      overlay.classList.add('active');

      setTimeout(() => {
        applySlideChange(n);
      }, 350);

      setTimeout(() => {
        overlay.classList.remove('active');
        animating = false;
      }, 700);
    } else {
      applySlideChange(n);
      setTimeout(() => {
        animating = false;
      }, 400);
    }
  }

  function handleNext() {
    const activeSlide = slides[cur];
    if (activeSlide.classList.contains('image-slide')) {
      if (!activeSlide.classList.contains('show-fact')) {
        activeSlide.classList.add('show-fact');
        return;
      }
    }
    goTo(cur + 1);
  }

  function handlePrev() {
    const activeSlide = slides[cur];
    if (activeSlide.classList.contains('image-slide')) {
      if (activeSlide.classList.contains('show-fact')) {
        activeSlide.classList.remove('show-fact');
        return;
      }
    }
    goTo(cur - 1);
  }

  // Buttons using data-goto (overview timeline, summary, and restart actions)
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = parseInt(el.dataset.goto, 10);
      if (!Number.isNaN(target)) goTo(target);
    });
  });

  // Fullscreen toggle
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const fsEnterIcon = document.getElementById('fsEnterIcon');
  const fsExitIcon = document.getElementById('fsExitIcon');

  function syncFullscreenState() {
    const isFs = Boolean(document.fullscreenElement);
    fullscreenBtn.setAttribute('aria-pressed', String(isFs));
    fullscreenBtn.setAttribute('aria-label', isFs ? 'Exit fullscreen mode' : 'Enter fullscreen mode');
    fsEnterIcon.hidden = isFs;
    fsExitIcon.hidden = !isFs;
  }

  function toggleFullscreen() {
    if (!document.fullscreenEnabled) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }

  if (!document.fullscreenEnabled) {
    fullscreenBtn.hidden = true;
  } else {
    fullscreenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFullscreen();
    });
    document.addEventListener('fullscreenchange', syncFullscreenState);
  }

  // Hamburger menu and navigation overlay
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navOverlay = document.getElementById('nav-overlay');

  function setMenuOpen(open) {
    navOverlay.classList.toggle('open', open);
    hamburgerBtn.classList.toggle('active', open);
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    navOverlay.setAttribute('aria-hidden', String(!open));
  }

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(!navOverlay.classList.contains('open'));
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const slideIndex = parseInt(link.dataset.slide, 10);
      goTo(slideIndex);
      setMenuOpen(false);
    });
  });

  navOverlay.addEventListener('click', (e) => {
    if (e.target === navOverlay) {
      setMenuOpen(false);
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (navOverlay.classList.contains('open')) {
        setMenuOpen(false);
        return;
      }
      const activeSlide = slides[cur];
      if (activeSlide.classList.contains('show-fact')) {
        activeSlide.classList.remove('show-fact');
      }
      return;
    }

    if (navOverlay.classList.contains('open')) return;

    const tag = e.target && e.target.tagName;
    const onInteractive = tag === 'BUTTON' || tag === 'A' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

    if ((e.key === 'f' || e.key === 'F') && !onInteractive && !e.metaKey && !e.ctrlKey && !e.altKey) {
      toggleFullscreen();
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || (e.key === ' ' && !onInteractive)) {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrev();
    }
  });

  // Touch swipe support (horizontal and vertical directions)
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (navOverlay.classList.contains('open')) return;

    let parent = e.target;
    while (parent && parent !== document.body) {
      if (parent.scrollHeight > parent.clientHeight) {
        const style = window.getComputedStyle(parent);
        if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
          return;
        }
      }
      parent = parent.parentElement;
    }

    const diffX = touchStartX - e.changedTouches[0].clientX;
    const diffY = touchStartY - e.changedTouches[0].clientY;

    if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY)) {
      if (diffX > 0) handleNext();
      else handlePrev();
    } else if (Math.abs(diffY) > 50 && Math.abs(diffY) > Math.abs(diffX)) {
      if (diffY > 0) handleNext();
      else handlePrev();
    }
  }, { passive: true });

  // Tap/click anywhere to advance (excluding interactive controls and text selection)
  document.addEventListener('click', (e) => {
    if (navOverlay.classList.contains('open')) return;
    const isInteractive = e.target.closest('a, button, input, textarea, select, .nav-dot, .timeline-item, .hamburger-btn, .fullscreen-btn, .restart-btn, .stay-btn');
    if (isInteractive) return;
    const selection = window.getSelection && window.getSelection().toString();
    if (selection) return;
    handleNext();
  });
})();
