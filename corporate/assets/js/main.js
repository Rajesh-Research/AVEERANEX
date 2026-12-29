/* ==========================================================================
   AVEERANEX Dark Black Theme — Welcome Portal, Click-to-Menu, 3D Sphere & UI
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Full-Screen "WELCOME TO AVEERANEX" -> Click AVEERANEX -> "OUR INFO" Tab
        -> Click "OUR INFO" -> Clean 6-Option Menu -> Landing Pages
     ------------------------------------------------------------------------ */
  const portal = document.getElementById('welcome-portal');
  const brandTrigger = document.getElementById('welcome-brand-trigger');
  const ourInfoTab = document.getElementById('our-info-tab');
  const openMenuTriggers = Array.from(document.querySelectorAll('[data-open-portal-menu]'));
  const enterHomeBtn = document.querySelector('[data-enter-home]');

  function showPortal(revealOurInfo, expandOptions) {
    if (!portal) return;
    portal.classList.remove('is-dismissed');
    portal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('welcome-locked');
    portal.classList.toggle('menu-revealed', Boolean(revealOurInfo));
    portal.classList.toggle('info-expanded', Boolean(expandOptions));
    if (brandTrigger) brandTrigger.setAttribute('aria-expanded', revealOurInfo ? 'true' : 'false');
    if (ourInfoTab) ourInfoTab.setAttribute('aria-expanded', expandOptions ? 'true' : 'false');
  }

  function dismissPortal() {
    if (!portal) return;
    portal.classList.add('is-dismissed');
    portal.classList.remove('info-expanded');
    portal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('welcome-locked');
    if (ourInfoTab) ourInfoTab.setAttribute('aria-expanded', 'false');
  }

  if (portal) {
    const isHomePage = portal.getAttribute('data-portal-mode') === 'splash';
    const hash = window.location.hash || '';

    // Fresh open of index.html -> pure WELCOME TO AVEERANEX
    // #info -> shows OUR INFO tab; #menu -> shows OUR INFO expanded with 6 clean options; #home -> main Home page
    if (isHomePage && hash === '#menu') {
      showPortal(true, true);
    } else if (isHomePage && hash === '#info') {
      showPortal(true, false);
    } else if (isHomePage && hash !== '#home') {
      showPortal(false, false);
    } else {
      portal.style.transition = 'none';
      dismissPortal();
      requestAnimationFrame(() => {
        portal.style.transition = '';
      });
    }

    // Step 1 -> Step 2: Click glowing AVEERANEX logo -> reveal OUR INFO tab
    if (brandTrigger) {
      brandTrigger.addEventListener('click', () => {
        if (!portal.classList.contains('menu-revealed')) {
          portal.classList.add('menu-revealed');
          brandTrigger.setAttribute('aria-expanded', 'true');
        } else if (isHomePage && portal.classList.contains('info-expanded')) {
          dismissPortal();
        } else if (ourInfoTab) {
          portal.classList.add('info-expanded');
          ourInfoTab.setAttribute('aria-expanded', 'true');
        }
      });
    }

    // Step 2 -> Step 3: Click OUR INFO tab -> reveal clean 6 menu options directly underneath
    if (ourInfoTab) {
      ourInfoTab.addEventListener('click', () => {
        const expanded = portal.classList.toggle('info-expanded');
        ourInfoTab.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      });
    }

    // Clicking "Home" inside the revealed menu enters index.html cleanly
    if (enterHomeBtn && isHomePage) {
      enterHomeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        dismissPortal();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Clicking the AVEERANEX logo or "OUR INFO" button in the top header opens the portal overlay on ANY page
  openMenuTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (!portal) return;
      e.preventDefault();
      if (portal.classList.contains('is-dismissed')) {
        showPortal(true, true);
      } else {
        dismissPortal();
      }
    });
  });

  /* ------------------------------------------------------------------------
     1B. Subtle Luxury Sparkles — Strictly 1 or 2 Glints at a Time in Different Spots
     ------------------------------------------------------------------------ */
  const sparkleCanvas = document.getElementById('welcome-sparkles');
  if (sparkleCanvas && sparkleCanvas.getContext) {
    const sctx = sparkleCanvas.getContext('2d');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Curated positions along the AVEERANEX letter contours (x%, y%, accent color)
    const ANCHORS = [
      { u: 0.11, v: 0.34, c: '#FFFFFF' },  // A apex
      { u: 0.25, v: 0.62, c: '#FFFFFF' },  // V vertex
      { u: 0.37, v: 0.38, c: '#E0F2FE' },  // first E
      { u: 0.51, v: 0.44, c: '#FFFFFF' },  // R curve
      { u: 0.61, v: 0.35, c: '#E0F2FE' },  // second A apex
      { u: 0.72, v: 0.42, c: '#38BDF8' },  // N diagonal
      { u: 0.81, v: 0.50, c: '#2DD4BF' },  // teal E
      { u: 0.90, v: 0.40, c: '#4ADE80' }   // green X
    ];

    function resizeSparkles() {
      const rect = sparkleCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sparkleCanvas.width = Math.round(rect.width * dpr);
      sparkleCanvas.height = Math.round(rect.height * dpr);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function pickAnchor(excludeIdx) {
      let idx = Math.floor(Math.random() * ANCHORS.length);
      if (idx === excludeIdx) idx = (idx + 3) % ANCHORS.length;
      return idx;
    }

    // Only 2 staggered slots — at any given moment only 1 or 2 glints shine smoothly
    const SLOTS = [
      { anchorIdx: 1, progress: 0.35, speed: 0.009, wait: 0, size: 7.5 },
      { anchorIdx: 6, progress: -0.35, speed: 0.008, wait: 36, size: 6.5 }
    ];

    function drawStar(x, y, radius, alpha, color) {
      sctx.save();
      sctx.translate(x, y);
      sctx.globalAlpha = alpha;

      const glow = sctx.createRadialGradient(0, 0, 0, 0, 0, radius * 1.8);
      glow.addColorStop(0, color);
      glow.addColorStop(0.3, color);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      sctx.fillStyle = glow;
      sctx.beginPath();
      sctx.arc(0, 0, radius * 1.8, 0, Math.PI * 2);
      sctx.fill();

      sctx.fillStyle = '#FFFFFF';
      sctx.beginPath();
      const inner = radius * 0.12;
      sctx.moveTo(0, -radius);
      sctx.quadraticCurveTo(inner, -inner, radius, 0);
      sctx.quadraticCurveTo(inner, inner, 0, radius);
      sctx.quadraticCurveTo(-inner, inner, -radius, 0);
      sctx.quadraticCurveTo(-inner, -inner, 0, -radius);
      sctx.closePath();
      sctx.fill();
      sctx.restore();
    }

    function renderSparkles() {
      const rect = sparkleCanvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        sctx.clearRect(0, 0, rect.width, rect.height);
        for (let i = 0; i < SLOTS.length; i++) {
          const slot = SLOTS[i];
          if (slot.wait > 0) {
            slot.wait -= 1;
            continue;
          }
          slot.progress += slot.speed;
          if (slot.progress >= 1) {
            slot.progress = 0;
            slot.wait = 45 + Math.floor(Math.random() * 55);
            const otherIdx = SLOTS[1 - i].anchorIdx;
            slot.anchorIdx = pickAnchor(otherIdx);
            slot.size = 5.5 + Math.random() * 3.0;
            continue;
          }
          if (slot.progress > 0) {
            const intensity = Math.sin(slot.progress * Math.PI);
            const sharp = Math.pow(intensity, 1.8);
            const pt = ANCHORS[slot.anchorIdx];
            const x = pt.u * rect.width;
            const y = pt.v * rect.height;
            drawStar(x, y, slot.size * (0.65 + sharp * 0.45), sharp * 0.92, pt.c);
          }
        }
      }
      if (!reduceMotion && portal && !portal.classList.contains('is-dismissed')) {
        requestAnimationFrame(renderSparkles);
      }
    }

    resizeSparkles();
    window.addEventListener('resize', resizeSparkles);
    if (!reduceMotion) {
      renderSparkles();
    } else {
      const rect = sparkleCanvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        drawStar(0.61 * rect.width, 0.35 * rect.height, 6.5, 0.8, '#E0F2FE');
        drawStar(0.81 * rect.width, 0.50 * rect.height, 6, 0.75, '#2DD4BF');
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. Global Search Modal (Ctrl+K / Search icon)
     ------------------------------------------------------------------------ */
  const SEARCH_ITEMS = [
    { title: 'AVEERANEX Learn', desc: 'Interactive AI, statistics, and hands-on computing labs.', tag: 'Product', url: 'https://www.aveeranex.com/products/learn', external: true },
    { title: 'AVEERANEX RISEUP', desc: 'Events, competitions, and hackathons platform.', tag: 'Product', url: 'https://riseup.aveeranex.com', external: true },
    { title: 'AI-Ready Medico 2030', desc: 'Preparing doctors and medical students for AI-enabled healthcare.', tag: 'Product', url: 'https://medico.aveeranex.com', external: true },
    { title: 'Home', desc: 'AVEERANEX corporate hub and product glimpses.', tag: 'Page', url: '/#home', external: false },
    { title: 'About AVEERANEX', desc: 'Founding belief, research-to-scale process, and corporate profile.', tag: 'Page', url: '/about', external: false },
    { title: 'Vision & Mission', desc: 'Our long-term technology vision and strategic mission.', tag: 'Page', url: '/vision-mission', external: false },
    { title: 'Team & Leadership', desc: "Dr. Kumar K V R, Director's Message, and divisions.", tag: 'Page', url: '/team', external: false },
    { title: "Director's Message", desc: 'Leadership message from the Founder & Director.', tag: 'Leadership', url: '/directors-message', external: false },
    { title: 'Research & Projects', desc: 'Structured portfolio across AI + X domains.', tag: 'Projects', url: '/projects', external: false },
    { title: 'Contact', desc: 'Connect with AVEERANEX at Info@aveeranex.com.', tag: 'Page', url: '/contact', external: false }
  ];

  const searchModal = document.querySelector('.search-modal');
  const searchOpenBtns = document.querySelectorAll('[data-search-open]');
  const searchCloseBtns = document.querySelectorAll('[data-search-close]');
  const searchInput = document.getElementById('global-search-input');
  const searchResults = document.getElementById('global-search-results');

  function renderSearch(query) {
    if (!searchResults) return;
    const q = (query || '').trim().toLowerCase();
    const matches = SEARCH_ITEMS.filter((item) => !q || `${item.title} ${item.desc} ${item.tag}`.toLowerCase().includes(q));
    if (!matches.length) {
      searchResults.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:14px;">No matching items found.</div>';
      return;
    }
    searchResults.innerHTML = matches
      .map(
        (m) => `
      <a class="search-result-item" href="${m.url}" ${m.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
        <div>
          <div class="search-result-title">${m.title}${m.external ? ' ↗' : ''}</div>
          <div class="search-result-desc">${m.desc}</div>
        </div>
        <span class="search-result-tag">${m.tag}</span>
      </a>`
      )
      .join('');
  }

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add('is-open');
    searchModal.setAttribute('aria-hidden', 'false');
    renderSearch(searchInput ? searchInput.value : '');
    setTimeout(() => searchInput && searchInput.focus(), 40);
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove('is-open');
    searchModal.setAttribute('aria-hidden', 'true');
  }

  searchOpenBtns.forEach((b) => b.addEventListener('click', openSearch));
  searchCloseBtns.forEach((b) => b.addEventListener('click', closeSearch));
  if (searchInput) searchInput.addEventListener('input', (e) => renderSearch(e.target.value));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal && searchModal.classList.contains('is-open')) closeSearch();
      else openSearch();
    } else if (e.key === 'Escape') {
      closeSearch();
      if (portal && !portal.classList.contains('is-dismissed') && portal.classList.contains('menu-revealed')) {
        dismissPortal();
      }
    }
  });

  /* ------------------------------------------------------------------------
     3. Dark Luminous Retina 3D Geodesic Intelligence Sphere
     ------------------------------------------------------------------------ */
  const sphereCanvas = document.getElementById('hero-sphere');
  if (sphereCanvas && sphereCanvas.getContext) {
    const ctx = sphereCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 390;
    sphereCanvas.width = size * dpr;
    sphereCanvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const N = 72;
    const R = 148;
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push({
        x: Math.cos(theta) * r * R,
        y: y * R,
        z: Math.sin(theta) * r * R,
        accent: i % 9 === 0 ? '#00C2FF' : i % 13 === 0 ? '#22C55E' : '#FFFFFF'
      });
    }

    const edges = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dx = pts[i].x - pts[j].x;
        const dy = pts[i].y - pts[j].y;
        const dz = pts[i].z - pts[j].z;
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < 66) edges.push([i, j]);
      }
    }

    let angleY = 0.45;
    const angleX = 0.22;
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function drawSphere() {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = pts.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = 420 / (420 - z2);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          depth: (z2 + R) / (2 * R),
          accent: p.accent
        };
      });

      ctx.lineWidth = 0.85;
      for (let k = 0; k < edges.length; k++) {
        const a = projected[edges[k][0]];
        const b = projected[edges[k][1]];
        const alpha = 0.05 + ((a.depth + b.depth) / 2) * 0.2;
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const radius = p.accent === '#FFFFFF' ? 1.4 + p.depth * 1.1 : 2.3 + p.depth * 1.4;
        const alpha = p.accent === '#FFFFFF' ? 0.18 + p.depth * 0.52 : 0.5 + p.depth * 0.5;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion) {
        angleY += 0.0024;
        requestAnimationFrame(drawSphere);
      }
    }
    drawSphere();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Ecosystem Orbit Readout
     ------------------------------------------------------------------------ */
  const ECOSYSTEM_DATA = {
    learn: {
      tag: 'AVEERANEX LEARN · LIVE',
      desc: 'Interactive AI, statistics, and hands-on computing labs built for learning by doing.',
      linkLabel: 'Visit AVEERANEX Learn ↗',
      url: 'https://www.aveeranex.com/products/learn',
      external: true
    },
    riseup: {
      tag: 'AVEERANEX RISEUP · LIVE',
      desc: 'Events, competitions, and hackathons platform for universities, colleges, and corporates.',
      linkLabel: 'Visit AVEERANEX RISEUP ↗',
      url: 'https://riseup.aveeranex.com',
      external: true
    },
    medico: {
      tag: 'AI-READY MEDICO 2030 · LIVE',
      desc: 'Preparing doctors and medical students for responsible AI in the digital hospital of 2030.',
      linkLabel: 'Visit AI-Ready Medico 2030 ↗',
      url: 'https://medico.aveeranex.com',
      external: true
    },
    research: {
      tag: 'RESEARCH & PROJECTS',
      desc: 'Applied AI initiatives uniting academic rigor, pedagogy, ethics, and human-centered design.',
      linkLabel: 'Explore Projects →',
      url: '/projects',
      external: false
    }
  };

  const orbitNodes = Array.from(document.querySelectorAll('.orbit-node[data-eco]'));
  const ecoTag = document.getElementById('eco-tag');
  const ecoDesc = document.getElementById('eco-desc');
  const ecoLink = document.getElementById('eco-link');

  orbitNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const info = ECOSYSTEM_DATA[node.getAttribute('data-eco')];
      if (!info) return;
      orbitNodes.forEach((n) => {
        const active = n === node;
        n.classList.toggle('is-selected', active);
        n.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (ecoTag) ecoTag.textContent = info.tag;
      if (ecoDesc) ecoDesc.textContent = info.desc;
      if (ecoLink) {
        ecoLink.textContent = info.linkLabel;
        ecoLink.setAttribute('href', info.url);
        if (info.external) {
          ecoLink.setAttribute('target', '_blank');
          ecoLink.setAttribute('rel', 'noopener noreferrer');
        } else {
          ecoLink.removeAttribute('target');
          ecoLink.removeAttribute('rel');
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Projects Domain Filter & Privacy-First Contact Composer
     ------------------------------------------------------------------------ */
  const projFilters = Array.from(document.querySelectorAll('[data-project-filter]'));
  const projRows = Array.from(document.querySelectorAll('[data-project-cats]'));
  const projCount = document.getElementById('project-count');

  projFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-project-filter');
      let shown = 0;
      projRows.forEach((row) => {
        const cats = (row.getAttribute('data-project-cats') || '').split(',');
        const visible = cat === 'all' || cats.includes(cat);
        row.classList.toggle('is-hidden', !visible);
        if (visible) shown += 1;
      });
      projFilters.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (projCount) projCount.textContent = `${shown} ${shown === 1 ? 'initiative' : 'initiatives'}`;
    });
  });

  const contactForm = document.getElementById('aveeranex-contact-form');
  const contactFeedback = document.getElementById('contact-form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cf-name')?.value || '').trim();
      const email = (document.getElementById('cf-email')?.value || '').trim();
      const org = (document.getElementById('cf-org')?.value || '').trim();
      const topic = (document.getElementById('cf-topic')?.value || 'General Inquiry').trim();
      const message = (document.getElementById('cf-message')?.value || '').trim();

      const subject = encodeURIComponent(`[AVEERANEX] ${topic} — ${name || 'Inquiry'}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nOrganization: ${org || 'Not specified'}\nTopic: ${topic}\n\n${message}`);
      const mailto = `mailto:Info@aveeranex.com?subject=${subject}&body=${body}`;

      if (contactFeedback) {
        contactFeedback.innerHTML = `Email draft prepared for <strong>Info@aveeranex.com</strong>. If your mail app didn't open automatically, <a href="${mailto}" style="color:var(--nex-cyan);text-decoration:underline;">launch your email client here</a>.`;
        contactFeedback.style.display = 'block';
      }
      window.location.href = mailto;
    });
  }
})();

