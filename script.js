/* ════════════════════════════════════════
   WEDDING INVITATION JS – Jithu & Saranya
   ════════════════════════════════════════ */

// ─── COUNTDOWN TIMER ─────────────────────────────────────────
(function initCountdown() {
  const weddingDate = new Date('2027-01-24T10:30:00+05:30');

  function pad(n) { return String(n).padStart(2, '0'); }

  function tick() {
    const now  = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('days').textContent    = '00';
      document.getElementById('hours').textContent   = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    animateNumber('days',    pad(days));
    animateNumber('hours',   pad(hours));
    animateNumber('minutes', pad(minutes));
    animateNumber('seconds', pad(seconds));
  }

  function animateNumber(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.textContent !== value) {
      el.style.transform = 'scale(1.2)';
      el.style.color = 'var(--gold)';
      setTimeout(() => {
        el.textContent = value;
        el.style.transform = 'scale(1)';
        el.style.color = '';
      }, 150);
    }
  }

  tick();
  setInterval(tick, 1000);
})();

// ─── FLOATING PARTICLES ──────────────────────────────────────
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 5 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 10;
    const opacity = Math.random() * 0.5 + 0.1;

    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      opacity: ${opacity};
      background: ${Math.random() > 0.5 ? '#C5A059' : '#D6A0A8'};
    `;
    container.appendChild(p);
  }
})();

// ─── SCROLL ANIMATIONS ───────────────────────────────────────
(function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  // Add fade-in class to key sections
  const sections = document.querySelectorAll(
    '.countdown-section, .invitation-section, .couple-section, .gallery-section, .event-section, .wishes-section, .glimpses-section, .quote-section'
  );
  sections.forEach(sec => {
    sec.style.opacity = '0';
    sec.style.transform = 'translateY(30px)';
    sec.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(sec);
  });

  // IntersectionObserver callback adds 'visible' class
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    .countdown-section.visible,
    .invitation-section.visible,
    .couple-section.visible,
    .gallery-section.visible,
    .event-section.visible,
    .wishes-section.visible,
    .glimpses-section.visible,
    .quote-section.visible {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
  `;
  document.head.appendChild(styleEl);
})();

// ─── PERSON CARDS STAGGER ────────────────────────────────────
(function staggerCards() {
  const cards = document.querySelectorAll('.person-card, .count-box');
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
          }, i * 120);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px) scale(0.97)';
    card.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    obs.observe(card);
  });
})();

// ─── GALLERY ITEMS STAGGER ANIMATION ─────────────────────────
(function staggerGallery() {
  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(items).indexOf(entry.target);
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
          }, index * 140);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(28px) scale(0.96)';
    item.style.transition = 'opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)';
    obs.observe(item);
  });
})();

// ─── IMAGE FALLBACK ──────────────────────────────────────────
(function handleImageFallback() {
  const brideImg = document.getElementById('bride-img');
  const groomImg = document.getElementById('groom-img');

  function setupFallback(img) {
    if (!img) return;
    img.addEventListener('error', function () {
      this.style.display = 'none';
      const fallback = this.parentElement.querySelector('.photo-fallback');
      if (fallback) fallback.style.display = 'flex';
    });
  }

  setupFallback(brideImg);
  setupFallback(groomImg);
})();

// ─── SMOOTH SCROLL ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── LOCATION BUTTON RIPPLE ───────────────────────────────────
document.querySelectorAll('.btn-loc').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      width: 10px; height: 10px;
      background: rgba(255,255,255,0.4);
      border-radius: 50%;
      pointer-events: none;
      transform: scale(0);
      animation: rippleAnim 0.6s ease-out;
      left: ${e.offsetX - 5}px;
      top: ${e.offsetY - 5}px;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(20); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// Initialize Lucide vector icons
if (window.lucide) {
  lucide.createIcons();
}

// ─── BACKGROUND MUSIC PLAYER ──────────────────────────────────
(function initMusicPlayer() {
  const musicBtn = document.createElement('button');
  musicBtn.className = 'music-toggle';
  musicBtn.setAttribute('aria-label', 'Toggle Music');
  musicBtn.innerHTML = '<i data-lucide="volume-x"></i>';
  document.body.appendChild(musicBtn);

  const audio = document.createElement('audio');
  audio.id = 'bg-music';
  audio.src = 'song.mp3';
  audio.loop = true;
  document.body.appendChild(audio);

  let isPlaying = false;

  function togglePlay() {
    if (isPlaying) {
      audio.pause();
      musicBtn.classList.remove('playing');
      musicBtn.innerHTML = '<i data-lucide="volume-x"></i>';
      if (window.lucide) lucide.createIcons();
    } else {
      audio.play().then(() => {
        musicBtn.classList.add('playing');
        musicBtn.innerHTML = '<i data-lucide="volume-2"></i>';
        if (window.lucide) lucide.createIcons();
        startFloatingNotes();
      }).catch(err => {
        console.log("Autoplay prevented:", err);
        isPlaying = false;
      });
    }
    isPlaying = !isPlaying;
  }

  musicBtn.addEventListener('click', togglePlay);

  // Attempt to play on first user interaction (scroll or click)
  function handleFirstInteraction() {
    if (!isPlaying) {
      togglePlay();
    }
    window.removeEventListener('click', handleFirstInteraction);
    window.removeEventListener('scroll', handleFirstInteraction);
  }
  window.addEventListener('click', handleFirstInteraction);
  window.addEventListener('scroll', handleFirstInteraction);

  // Floating music notes effect
  let noteInterval;
  function startFloatingNotes() {
    if (noteInterval) clearInterval(noteInterval);
    noteInterval = setInterval(() => {
      if (!isPlaying) {
        clearInterval(noteInterval);
        return;
      }
      const note = document.createElement('span');
      note.className = 'music-note';
      note.textContent = Math.random() > 0.5 ? '🎵' : '🎶';
      const btnRect = musicBtn.getBoundingClientRect();
      note.style.left = `${btnRect.left + 15 + Math.random() * 20}px`;
      note.style.top = `${btnRect.top + window.scrollY - 10}px`;
      note.style.position = 'absolute';
      document.body.appendChild(note);
      setTimeout(() => note.remove(), 2000);
    }, 800);
  }
})();

// Lock body scroll on load
document.body.classList.add('scroll-locked');

// Preloader Hide
(function initPreloader() {
  const el = document.getElementById("preloader");
  if (!el) return;
  window.addEventListener("load", () => {
    setTimeout(() => el.classList.add("is-hidden"), 500);
  });
  setTimeout(() => el.classList.add("is-hidden"), 3000);
})();

// ─── ENVELOPE INTRO (tap to open) ─────────────────────────────
(function initEnvelopeIntro() {
  const intro    = document.getElementById('intro');
  const stage    = document.getElementById('introStage');
  const envelope = document.getElementById('envelope');
  const flap     = document.getElementById('envFlap');
  const card     = document.getElementById('envCard');
  const hero     = document.getElementById('hero');
  const petalBox = document.getElementById('introPetals');

  function unlockSite() {
    document.body.classList.remove('scroll-locked');
    if (hero) hero.classList.add('is-open');
  }
  if (!intro || !envelope) { unlockSite(); return; }

  window.scrollTo(0, 0);

  // floating lotus petals
  (function spawnPetals() {
    if (!petalBox) return;
    const small = window.innerWidth < 600;
    const count = small ? 14 : 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'fl-petal';
      const w = 9 + Math.random() * 11;
      p.style.width  = w + 'px';
      p.style.height = (w * 1.25) + 'px';
      p.style.left   = (Math.random() * 100) + '%';
      p.style.animationDuration = (9 + Math.random() * 9) + 's';
      p.style.animationDelay    = (-Math.random() * 14) + 's';
      p.style.setProperty('--sway', ((Math.random() * 120) - 60).toFixed(0) + 'px');
      p.style.setProperty('--spin', ((Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 360)).toFixed(0) + 'deg');
      petalBox.appendChild(p);
    }
  })();

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = reduced ? 0.35 : 1;          // time scale
  let opened = false;
  const later = (fn, ms) => setTimeout(fn, ms * T);

  function playMusic() {
    // starts inside the tap, so mobile browsers allow the audio
    const musicBtn = document.querySelector('.music-toggle');
    if (musicBtn && !musicBtn.classList.contains('playing')) musicBtn.click();
  }

  function bringCardForward() {
    // measure where the risen card is, then fly it to the centre of the screen
    const r  = card.getBoundingClientRect();
    const vw = window.innerWidth, vh = window.innerHeight;
    const cw = card.offsetWidth,  ch = card.offsetHeight;
    const scale = Math.max(1, Math.min((vw * 0.88) / cw, (vh * 0.62) / ch, 440 / cw));
    const dx = (vw / 2) - (r.left + r.width / 2);
    const dy = (vh / 2) - (r.top + r.height / 2);
    card.style.setProperty('--tx', dx + 'px');
    card.style.setProperty('--ty', (-0.62 * ch + dy) + 'px');
    card.style.setProperty('--s',  scale.toFixed(3));
    card.classList.add('is-forward');
    envelope.classList.add('is-dropping');
  }

  function openEnvelope() {
    if (opened) return;
    opened = true;

    playMusic();                                         // 1. music
    envelope.classList.add('is-open');                   // 2. wax seal gently disappears
    stage.classList.add('is-opened');
    intro.classList.add('is-glowing');

    later(() => flap.classList.add('is-flipped'), 650);                 // 3. flap opens (3D)
    later(() => flap.classList.add('is-behind'), 650 + 520);            //    …and tucks behind the card
    later(() => {                                                       // 4. card slides up
      card.classList.add('is-risen');
      later(() => card.classList.add('is-revealed'), 700);              //    names revealed
    }, 1950);
    later(bringCardForward, 4300);                                      // 5. card steps forward
    later(() => {                                                       // 6. melt into the website
      card.classList.add('is-fading');
      intro.classList.add('is-leaving');
      unlockSite();
    }, 6000);
    later(() => { intro.classList.add('is-gone'); }, 7400);
  }

  envelope.addEventListener('click', openEnvelope);
})();

console.log('💍 Jithu & Saranya Wedding Website Loaded');
