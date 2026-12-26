/*
 * DATANEX — comportements du site.
 * 1. Rendu des cartes d'épisodes depuis window.DATANEX_EPISODES (episodes.js)
 * 2. Apparition douce des blocs au défilement
 * 3. Réseau de nœuds animé dans le hero (canvas)
 * 4. État de l'en-tête au défilement
 */
(function () {
  'use strict';

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Épisodes ---------- */
  var EPISODES = Array.isArray(window.DATANEX_EPISODES) ? window.DATANEX_EPISODES.slice() : [];
  var TIKTOK = window.DATANEX_TIKTOK || 'https://www.tiktok.com/@datanex.tech';

  function pad(n) { return String(n).padStart(2, '0'); }

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Vignettes vectorielles, uniquement les 4 couleurs de la palette. */
  function artMessage() {
    return '' +
      '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="400" height="500" fill="#111E26"/>' +
      '<g stroke="#DBFE01" stroke-opacity="0.08" stroke-width="1">' +
      '<path d="M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M0 300H400M0 350H400M0 400H400M0 450H400"/>' +
      '<path d="M50 0V500M100 0V500M150 0V500M200 0V500M250 0V500M300 0V500M350 0V500"/>' +
      '</g>' +
      '<path d="M300 420 120 300 70 120 250 80" fill="none" stroke="#DBFE01" stroke-opacity="0.14" stroke-width="2" stroke-dasharray="4 8"/>' +
      /* Téléphone */
      '<g transform="translate(58 268)">' +
      '<rect x="0" y="0" width="118" height="190" fill="#111E26" stroke="#EDF2F6" stroke-width="3"/>' +
      '<rect x="10" y="14" width="98" height="148" fill="#DBFE01" fill-opacity="0.08" stroke="#DBFE01" stroke-opacity="0.35" stroke-width="1.5"/>' +
      '<rect x="38" y="6" width="42" height="4" fill="#EDF2F6" fill-opacity="0.6"/>' +
      /* Bulles de message */
      '<rect x="20" y="34" width="60" height="22" fill="#DBFE01" fill-opacity="0.9"/>' +
      '<rect x="36" y="66" width="56" height="20" fill="#EDF2F6" fill-opacity="0.85"/>' +
      '<rect x="20" y="96" width="44" height="18" fill="#DBFE01" fill-opacity="0.55"/>' +
      /* Bouton envoyer */
      '<rect x="20" y="172" width="78" height="18" fill="#DBFE01"/>' +
      '<path d="M74 181h14m-5-5 5 5-5 5" fill="none" stroke="#111E26" stroke-width="2.2"/>' +
      '</g>' +
      /* Trajet et routeurs */
      '<path d="M176 366 C 236 330, 232 250, 286 214 S 322 140, 300 96" fill="none" stroke="#DBFE01" stroke-width="3" stroke-linecap="square"/>' +
      '<path d="M176 366 C 214 300, 180 210, 130 190 S 240 130, 300 96" fill="none" stroke="#DBFE01" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="7 7"/>' +
      '<circle cx="224" cy="292" r="9" fill="#111E26" stroke="#DBFE01" stroke-width="3"/>' +
      '<circle cx="276" cy="220" r="12" fill="#111E26" stroke="#EDF2F6" stroke-width="3"/>' +
      '<rect x="266" y="210" width="20" height="20" fill="none" stroke="#DBFE01" stroke-opacity="0.5" stroke-width="1.5"/>' +
      '<circle cx="300" cy="96" r="8" fill="#FF2801"/>' +
      '<circle cx="300" cy="96" r="20" fill="none" stroke="#FF2801" stroke-opacity="0.45" stroke-width="1.5"/>' +
      /* Avion en papier */
      '<g transform="translate(318 42) rotate(8)">' +
      '<path d="M0 26 64 0 34 44 26 28Z" fill="#DBFE01"/>' +
      '<path d="M26 28 64 0 20 22Z" fill="#111E26" fill-opacity="0.28"/>' +
      '</g>' +
      /* Repères */
      '<g fill="none" stroke="#EDF2F6" stroke-opacity="0.35" stroke-width="1.5">' +
      '<path d="M26 26h14M26 26v14M374 26h-14M374 26v14M26 474h14M26 474v-14"/>' +
      '</g>' +
      '<rect x="356" y="452" width="16" height="16" fill="#FF2801"/>' +
      '</svg>';
  }

  function artIp() {
    return '' +
      '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="400" height="500" fill="#111E26"/>' +
      '<g stroke="#DBFE01" stroke-opacity="0.08" stroke-width="1">' +
      '<path d="M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M0 300H400M0 350H400M0 400H400M0 450H400"/>' +
      '<path d="M50 0V500M100 0V500M150 0V500M200 0V500M250 0V500M300 0V500M350 0V500"/>' +
      '</g>' +
      /* Losange DATANEX en filigrane */
      '<g fill="none" stroke="#DBFE01" stroke-opacity="0.12" stroke-width="10">' +
      '<path d="M200 58 262 118 200 178 138 118Z"/>' +
      '<path d="M200 322 262 382 200 442 138 382Z"/>' +
      '</g>' +
      '<rect x="194" y="234" width="12" height="12" fill="#DBFE01" fill-opacity="0.35"/>' +
      /* Quatre octets de l'adresse */
      '<g font-family="Inter, Arial, sans-serif" font-weight="800" font-size="30" text-anchor="middle">' +
      '<rect x="34" y="196" width="76" height="68" fill="#DBFE01" fill-opacity="0.08" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<text x="72" y="240" fill="#EDF2F6">192</text>' +
      '<rect x="118" y="196" width="76" height="68" fill="#DBFE01" fill-opacity="0.08" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<text x="156" y="240" fill="#DBFE01">168</text>' +
      '<rect x="202" y="196" width="76" height="68" fill="#DBFE01" fill-opacity="0.08" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<text x="240" y="240" fill="#EDF2F6">1</text>' +
      '<rect x="286" y="196" width="76" height="68" fill="#FF2801" fill-opacity="0.12" stroke="#FF2801" stroke-width="2.5"/>' +
      '<text x="324" y="240" fill="#EDF2F6">1</text>' +
      '</g>' +
      '<g fill="#DBFE01">' +
      '<rect x="108" y="227" width="4" height="4"/><rect x="192" y="227" width="4" height="4"/><rect x="276" y="227" width="4" height="4"/>' +
      '</g>' +
      /* Liaisons vers les appareils */
      '<path d="M72 264V300H200M156 264V318M240 264V318M324 264V300H200M200 300V462" fill="none" stroke="#DBFE01" stroke-opacity="0.55" stroke-width="2"/>' +
      '<circle cx="72" cy="300" r="6" fill="#111E26" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<circle cx="156" cy="318" r="6" fill="#111E26" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<circle cx="240" cy="318" r="6" fill="#111E26" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<circle cx="324" cy="300" r="6" fill="#111E26" stroke="#DBFE01" stroke-width="2.5"/>' +
      '<circle cx="200" cy="300" r="9" fill="#DBFE01"/>' +
      /* Serveur / routeur en bas */
      '<g transform="translate(150 400)">' +
      '<rect x="0" y="0" width="100" height="62" fill="#111E26" stroke="#EDF2F6" stroke-width="3"/>' +
      '<path d="M0 21H100M0 42H100" stroke="#EDF2F6" stroke-opacity="0.5" stroke-width="1.5"/>' +
      '<circle cx="14" cy="10.5" r="3.5" fill="#DBFE01"/><circle cx="14" cy="31.5" r="3.5" fill="#DBFE01"/><circle cx="14" cy="52" r="3.5" fill="#FF2801"/>' +
      '<path d="M56 31h26m-8-7 8 7-8 7" fill="none" stroke="#DBFE01" stroke-width="2.5"/>' +
      '</g>' +
      '<text x="200" y="146" fill="#EDF2F6" fill-opacity="0.6" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="12" letter-spacing="3" text-anchor="middle">ADRESSE IP</text>' +
      '<rect x="26" y="452" width="16" height="16" fill="#FF2801"/>' +
      '</svg>';
  }

  function artGeneric() {
    return '' +
      '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="400" height="500" fill="#111E26"/>' +
      '<g stroke="#DBFE01" stroke-opacity="0.08" stroke-width="1">' +
      '<path d="M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M0 300H400M0 350H400M0 400H400M0 450H400"/>' +
      '<path d="M50 0V500M100 0V500M150 0V500M200 0V500M250 0V500M300 0V500M350 0V500"/>' +
      '</g>' +
      '<g transform="translate(140 190)">' +
      '<g fill="none" stroke="#DBFE01" stroke-width="14"><path d="M0 18 60 0 120 18M0 58 60 98 120 58"/></g>' +
      '<rect x="52" y="40" width="16" height="16" fill="#DBFE01"/>' +
      '</g>' +
      '<rect x="356" y="452" width="16" height="16" fill="#FF2801"/>' +
      '</svg>';
  }

  function artVpn() {
    return '' +
      '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="400" height="500" fill="#111E26"/>' +
      '<g stroke="#DBFE01" stroke-opacity="0.08" stroke-width="1">' +
      '<path d="M0 50H400M0 100H400M0 150H400M0 200H400M0 250H400M0 300H400M0 350H400M0 400H400M0 450H400"/>' +
      '<path d="M50 0V500M100 0V500M150 0V500M200 0V500M250 0V500M300 0V500M350 0V500"/>' +
      '</g>' +
      /* Tunnel chiffre entre le telephone et le serveur */
      '<path d="M146 280 C 182 274, 206 250, 236 248 S 258 236, 266 228" fill="none" stroke="#DBFE01" stroke-width="4"/>' +
      '<path d="M146 304 C 190 298, 224 280, 266 258" fill="none" stroke="#DBFE01" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 7"/>' +
      /* Blocs de donnees le long du tunnel */
      '<rect x="148" y="264" width="10" height="10" fill="#DBFE01"/>' +
      '<rect x="246" y="216" width="10" height="10" fill="#FF2801"/>' +
      /* Telephone */
      '<g transform="translate(42 262)">' +
      '<rect x="0" y="0" width="104" height="172" fill="#111E26" stroke="#EDF2F6" stroke-width="3"/>' +
      '<rect x="9" y="13" width="86" height="132" fill="#DBFE01" fill-opacity="0.08" stroke="#DBFE01" stroke-opacity="0.35" stroke-width="1.5"/>' +
      '<rect x="33" y="5" width="38" height="4" fill="#EDF2F6" fill-opacity="0.6"/>' +
      '<rect x="20" y="34" width="46" height="16" fill="#DBFE01" fill-opacity="0.85"/>' +
      '<rect x="34" y="58" width="44" height="14" fill="#EDF2F6" fill-opacity="0.8"/>' +
      '<rect x="20" y="80" width="34" height="12" fill="#DBFE01" fill-opacity="0.5"/>' +
      '<rect x="20" y="156" width="64" height="10" fill="#DBFE01" fill-opacity="0.5"/>' +
      '</g>' +
      /* Serveur */
      '<g transform="translate(266 108)">' +
      '<rect x="0" y="0" width="96" height="44" fill="#111E26" stroke="#EDF2F6" stroke-width="3"/>' +
      '<rect x="0" y="56" width="96" height="44" fill="#111E26" stroke="#EDF2F6" stroke-width="3"/>' +
      '<circle cx="16" cy="22" r="4" fill="#DBFE01"/><path d="M38 22h40" stroke="#EDF2F6" stroke-opacity="0.5" stroke-width="2"/>' +
      '<circle cx="16" cy="78" r="4" fill="#FF2801"/><path d="M38 78h40" stroke="#EDF2F6" stroke-opacity="0.5" stroke-width="2"/>' +
      '</g>' +
      /* Cadenas central */
      '<g transform="translate(200 250)">' +
      '<path d="M-20 -18v-10a20 20 0 0 1 40 0v10" fill="none" stroke="#EDF2F6" stroke-width="6"/>' +
      '<rect x="-36" y="-18" width="72" height="58" fill="#DBFE01"/>' +
      '<circle cx="0" cy="8" r="7" fill="#111E26"/>' +
      '<rect x="-3" y="10" width="6" height="14" fill="#111E26"/>' +
      '</g>' +
      '<text x="200" y="86" fill="#EDF2F6" fill-opacity="0.6" font-family="Inter, Arial, sans-serif" font-weight="700" font-size="12" letter-spacing="3" text-anchor="middle">TUNNEL CHIFFRE</text>' +
      '<rect x="356" y="452" width="16" height="16" fill="#FF2801"/>' +
      '</svg>';
  }

  var ART = { message: artMessage, ip: artIp, vpn: artVpn, generic: artGeneric };

  function renderEpisodes() {
    var grid = document.getElementById('liste-episodes');
    if (!grid) return;
    if (!EPISODES.length) return;

    var sorted = EPISODES.slice().sort(function (a, b) { return b.number - a.number; });
    var html = sorted.map(function (ep) {
      var url = ep.url || TIKTOK;
      var art = (ART[ep.art] || ART.generic)();
      var tags = (ep.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
      var title = esc(ep.title);
      return '' +
        '<article class="episode-card reveal">' +
        '<a class="episode-thumb" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="Regarder l’épisode ' + ep.number + ' sur TikTok : ' + title + '">' +
        '<span class="episode-badge">Ép. ' + pad(ep.number) + '</span>' +
        (ep.duration ? '<span class="episode-duration">' + esc(ep.duration) + '</span>' : '') +
        art +
        '</a>' +
        '<div class="episode-body">' +
        '<p class="episode-tags">' + tags + '</p>' +
        '<h3>' + title + '</h3>' +
        '<p>' + esc(ep.summary) + '</p>' +
        '<a class="episode-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Regarder sur TikTok' +
        '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square"/></svg>' +
        '</a>' +
        '</div>' +
        '</article>';
    }).join('');
    grid.innerHTML = html;

    var count = pad(sorted.length);
    var stat = document.getElementById('stat-episodes');
    var fiche = document.getElementById('fiche-episodes');
    if (stat) stat.textContent = count;
    if (fiche) fiche.textContent = count;
  }

  /* ---------- 2. Apparition au défilement ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (REDUCED || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = el.dataset.delay || 0;
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el, i) {
      el.classList.add('reveal-ready');
      io.observe(el);
      if (el.closest('.themes-grid') || el.closest('.episodes-grid')) {
        el.dataset.delay = (i % 3) * 90;
      }
    });
  }

  /* ---------- 3. Réseau animé du hero ---------- */
  function initNetwork() {
    var canvas = document.getElementById('reseau');
    if (!canvas || REDUCED) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 0, H = 0, dpr = 1, nodes = [], raf = null, visible = true, t = 0;
    var LIME = '219, 254, 1';
    var WHITE = '237, 242, 246';
    var RED = '255, 40, 1';

    function resize() {
      var rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      var count = Math.max(14, Math.min(38, Math.round((W * H) / 26000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() < 0.16 ? 3 : 1.8,
          red: i === 0,
        });
      }
    }

    function draw() {
      t += 0.005;
      ctx.clearRect(0, 0, W, H);
      var linkDist = Math.min(190, Math.max(120, W / 7));
      var i, j, a, b, dx, dy, d, alpha;

      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -20) a.x = W + 20;
        if (a.x > W + 20) a.x = -20;
        if (a.y < -20) a.y = H + 20;
        if (a.y > H + 20) a.y = -20;
      }

      ctx.lineWidth = 1;
      for (i = 0; i < nodes.length; i++) {
        for (j = i + 1; j < nodes.length; j++) {
          a = nodes[i];
          b = nodes[j];
          dx = a.x - b.x;
          dy = a.y - b.y;
          d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            alpha = (1 - d / linkDist) * 0.22;
            ctx.strokeStyle = 'rgba(' + LIME + ',' + alpha.toFixed(3) + ')';
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        var pulse = 0.7 + 0.3 * Math.sin(t * 2 + i);
        if (a.red) {
          ctx.fillStyle = 'rgba(' + RED + ',' + (0.75 * pulse).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r + 1, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(' + RED + ',0.25)';
          ctx.beginPath();
          ctx.arc(a.x, a.y, 10 + 5 * pulse, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(' + WHITE + ',' + (0.35 * pulse).toFixed(3) + ')';
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (visible) raf = requestAnimationFrame(draw);
    }

    function start() {
      if (raf == null) raf = requestAnimationFrame(draw);
    }
    function stop() {
      if (raf != null) { cancelAnimationFrame(raf); raf = null; }
    }

    resize();
    var ro = ('ResizeObserver' in window) ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(canvas);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0 }).observe(canvas);
    } else {
      start();
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else if (visible) start();
    });
  }

  /* ---------- 4. En-tête au défilement ---------- */
  function initHeader() {
    var header = document.getElementById('en-tete');
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Init ---------- */
  renderEpisodes();
  initReveal();
  initHeader();
  try { initNetwork(); } catch (e) { /* le hero reste lisible sans canvas */ }

  var y = document.getElementById('annee');
  if (y) y.textContent = new Date().getFullYear();
})();
