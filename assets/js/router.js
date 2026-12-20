(() => {
  const ROUTES = {
    'home':         { file: './pages/home.html',         title: 'Home — Avka Solutions Pvt. Ltd.' },
    'services':     { file: './pages/services.html',     title: 'Services — Avka Solutions Pvt. Ltd.' },
    'our-approach': { file: './pages/our-approach.html', title: 'Our Approach — Avka Solutions Pvt. Ltd.' },
    'about-us':     { file: './pages/about-us.html',     title: 'About Us — Avka Solutions Pvt. Ltd.' },
    'contact-us':   { file: './pages/contact-us.html',   title: 'Contact Us — Avka Solutions Pvt. Ltd.' },
  };

  const HOME_STACK = ['home', 'services', 'our-approach', 'about-us', 'contact-us'];

  const cache = new Map();
  const stage = document.getElementById('view-stage');
  const progress = document.getElementById('scroll-progress');
  const drawer = document.getElementById('mobile-drawer');
  const toggleBtn = document.getElementById('mobile-toggle');

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  window.addEventListener('scroll', () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
  }, { passive: true });

  document.addEventListener('mousemove', (e) => {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  window.avkaToast = (title, body) => {
    const el = document.getElementById('avka-toast');
    if (!el) return;
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-body').textContent = body;
    el.classList.remove('translate-y-6', 'opacity-0', 'pointer-events-none');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      el.classList.add('translate-y-6', 'opacity-0', 'pointer-events-none');
    }, 4200);
  };

  toggleBtn?.addEventListener('click', () => {
    if (!drawer) return;
    const open = !drawer.classList.toggle('hidden');
    toggleBtn.setAttribute('aria-expanded', String(open));
  });

  // Particle Constellation Background
  const canvas = document.getElementById('avka-particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let dots = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      dots = Array.from({ length: Math.min(48, Math.floor(w / 32)) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        d.x = (d.x + d.vx + w) % w;
        d.y = (d.y + d.vy + h) % h;
        ctx.fillStyle = 'rgba(212, 175, 55, 0.55)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const dist = Math.hypot(d.x - dots[j].x, d.y - dots[j].y);
          if (dist < 125) {
            ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - dist / 125) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    };
    draw();
  }

  // Navbar Chatbot
  const chatToggle = document.getElementById('chat-toggle');
  const chatPanel = document.getElementById('chat-panel');
  const chatClose = document.getElementById('chat-close');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');

  const replyFor = (q) => {
    const t = q.toLowerCase();
    if (
      t.includes('contact') ||
      t.includes('phone') ||
      t.includes('number') ||
      t.includes('email') ||
      t.includes('address') ||
      t.includes('hyd')
    ) {
      return 'Phone: 6301-504741 | Email: avkasolutionspvtltd@gmail.com | Office: Sri Krishna Nagar, Yousufguda, Khairatabad, Hyderabad, Telangana-500045.';
    }
    if (t.includes('service') || t.includes('stack') || t.includes('tech')) {
      return 'We deliver Software, Web & Mobile Apps, AWS/Docker Cloud & DevOps, AI Automation, and IT Consulting.';
    }
    if (t.includes('approach') || t.includes('process') || t.includes('step')) {
      return '6-step delivery: 01 Discover → 02 Plan → 03 Design → 04 Develop → 05 Test → 06 Deliver.';
    }
    return 'Reach us at 6301-504741 or avkasolutionspvtltd@gmail.com, or open Contact Us.';
  };

  const pushMsg = (text, fromUser = false) => {
    if (!chatMessages) return;
    const div = document.createElement('div');
    div.className = fromUser
      ? 'ml-auto max-w-[85%] rounded-2xl bg-gold-500 text-obsidian font-semibold px-3.5 py-2.5'
      : 'mr-auto max-w-[90%] rounded-2xl bg-charcoal border border-gold-500/20 text-zinc-200 px-3.5 py-2.5';
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  chatToggle?.addEventListener('click', () => chatPanel?.classList.toggle('hidden'));
  chatClose?.addEventListener('click', () => chatPanel?.classList.add('hidden'));

  document.querySelectorAll('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.q || '';
      if (!q) return;
      pushMsg(q, true);
      setTimeout(() => pushMsg(replyFor(q)), 200);
    });
  });

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = chatInput?.value.trim() || '';
    if (!q) return;
    pushMsg(q, true);
    chatInput.value = '';
    setTimeout(() => pushMsg(replyFor(q)), 200);
  });

  function setActiveNav(route) {
    document.querySelectorAll('[data-route]').forEach((a) => {
      const match = a.dataset.route === route;
      a.classList.toggle('is-active', match && a.classList.contains('nav-link'));
      a.classList.toggle('text-gold-400', match);
    });
  }

  function hydratePage(route) {
    if (route === 'services' && typeof window.__initAvkaServices === 'function') window.__initAvkaServices();
    if (route === 'our-approach' && typeof window.__initAvkaApproach === 'function') window.__initAvkaApproach();
    if (route === 'contact-us' && typeof window.__initAvkaContact === 'function') window.__initAvkaContact();
  }

  async function fetchFragment(key) {
    let html = cache.get(key);
    if (!html) {
      const res = await fetch(ROUTES[key].file, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      html = await res.text();
      cache.set(key, html);
    }
    return html;
  }

  function injectFragment(targetEl, html) {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    const scripts = [...temp.querySelectorAll('script')];
    scripts.forEach((s) => s.remove());

    const wrapper = document.createElement('div');
    wrapper.className = 'page-enter';
    wrapper.innerHTML = temp.innerHTML;
    targetEl.appendChild(wrapper);

    scripts.forEach((oldScript) => {
      const s = document.createElement('script');
      s.textContent = oldScript.textContent;
      targetEl.appendChild(s);
    });
  }

  async function navigate(routeKey) {
    const route = ROUTES[routeKey] ? routeKey : 'home';
    const meta = ROUTES[route];
    document.title = meta.title;
    setActiveNav(route);
    drawer?.classList.add('hidden');

    stage.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 py-28 text-center">
        <div class="inline-block w-9 h-9 rounded-full border-2 border-gold-500/30 border-t-gold-400 animate-spin"></div>
      </div>
    `;

    try {
      stage.innerHTML = '';

      if (route === 'home') {
        const fragments = await Promise.all(HOME_STACK.map((k) => fetchFragment(k)));
        fragments.forEach((html, i) => {
          const key = HOME_STACK[i];
          const section = document.createElement('div');
          section.id = `section-${key}`;
          if (i > 0) section.className = 'border-t border-gold-500/15';
          injectFragment(section, html);
          stage.appendChild(section);
        });
        HOME_STACK.forEach((k) => hydratePage(k));
      } else {
        const html = await fetchFragment(route);
        injectFragment(stage, html);
        hydratePage(route);
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      stage.innerHTML = `
        <div class="max-w-xl mx-auto my-24 p-8 rounded-2xl bg-onyx border border-gold-500/30 text-center text-sm text-zinc-300">
          Run via a local server (Live Server / <code>npx serve</code>). Error: ${err.message}
        </div>
      `;
    }
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-route]');
    if (!link) return;
    e.preventDefault();
    const target = link.dataset.route;
    window.location.hash = `#/${target}`;
    navigate(target);
  });

  window.addEventListener('hashchange', () => {
    navigate(window.location.hash.replace(/^#\/?/, '') || 'home');
  });

  navigate(window.location.hash.replace(/^#\/?/, '') || 'home');
})();