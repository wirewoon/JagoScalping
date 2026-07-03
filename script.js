/* =========================================================
   JAGO SCALPING — SCRIPT
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------
     0. GANTI ID VIDEO YOUTUBE TESTIMONI DI SINI
     Ambil ID dari URL: youtube.com/watch?v=INI_ID_NYA
  --------------------------------------------- */
  const YOUTUBE_IDS = {
    testi1: 'Jj3RkC2Smeg',
    testi2: 'qLKEbbLowhI',
    testi3: '7QmRdW1BN1c',
  };

  /* ---------------------------------------------
     1. STICKY HEADER SHADOW ON SCROLL
  --------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------
     2. MOBILE NAV TOGGLE
  --------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');
  if (hamburger && mainNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------------------------------------
     3. PRICE TICKER (dekoratif, simulasi harga)
  --------------------------------------------- */
  const tickerTrack = document.getElementById('tickerTrack');
  if (tickerTrack) {
    const pairs = [
      { label: 'XAU/USD', base: 2412.35 },
      { label: 'EUR/USD', base: 1.0842 },
      { label: 'GBP/USD', base: 1.2695 },
      { label: 'USD/JPY', base: 156.21 },
      { label: 'XAU/USD', base: 2412.35 },
      { label: 'BTC/USD', base: 67230 },
    ];
    const items = pairs.map(p => {
      const change = (Math.random() * 1.2 - 0.4).toFixed(2);
      const isUp = Number(change) >= 0;
      return `<span>${p.label} <b>${p.base.toLocaleString('en-US', { minimumFractionDigits: p.base > 100 ? 2 : 4 })}</b> <span class="${isUp ? 'up' : 'down'}">${isUp ? '▲' : '▼'} ${Math.abs(change)}%</span></span>`;
    });
    // duplikat supaya loop mulus
    tickerTrack.innerHTML = items.join('') + items.join('');
  }

  /* ---------------------------------------------
     4. HERO CANDLESTICK CHART (SVG generatif)
  --------------------------------------------- */
  const svg = document.getElementById('candlesSvg');
  if (svg) {
    const NS = 'http://www.w3.org/2000/svg';
    const width = 1200, height = 500, count = 46;
    let price = 250;
    const candles = [];
    for (let i = 0; i < count; i++) {
      const open = price;
      const move = (Math.random() - 0.48) * 30;
      const close = Math.max(60, open + move);
      const high = Math.max(open, close) + Math.random() * 14;
      const low = Math.min(open, close) - Math.random() * 14;
      candles.push({ open, close, high, low });
      price = close;
    }
    const maxV = Math.max(...candles.map(c => c.high));
    const minV = Math.min(...candles.map(c => c.low));
    const scaleY = v => height - ((v - minV) / (maxV - minV)) * height;
    const gap = width / count;

    candles.forEach((c, i) => {
      const x = i * gap + gap * 0.5;
      const isUp = c.close >= c.open;
      const color = isUp ? '#2FBF71' : '#E5484D';

      const wick = document.createElementNS(NS, 'line');
      wick.setAttribute('x1', x);
      wick.setAttribute('x2', x);
      wick.setAttribute('y1', scaleY(c.high));
      wick.setAttribute('y2', scaleY(c.low));
      wick.setAttribute('stroke', color);
      wick.setAttribute('stroke-width', '1.5');
      wick.setAttribute('opacity', '0.55');
      svg.appendChild(wick);

      const body = document.createElementNS(NS, 'rect');
      const yOpen = scaleY(c.open), yClose = scaleY(c.close);
      const bodyW = gap * 0.5;
      body.setAttribute('x', x - bodyW / 2);
      body.setAttribute('y', Math.min(yOpen, yClose));
      body.setAttribute('width', bodyW);
      body.setAttribute('height', Math.max(2, Math.abs(yClose - yOpen)));
      body.setAttribute('fill', color);
      body.setAttribute('opacity', '0.55');
      body.setAttribute('rx', '1.5');
      svg.appendChild(body);
    });
  }

  /* ---------------------------------------------
     5. COUNTUP HERO STATS
  --------------------------------------------- */
  const counters = document.querySelectorAll('[data-count]');
  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    };
    requestAnimationFrame(tick);
  };

  /* ---------------------------------------------
     6. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        if (entry.target.querySelector('[data-count]')) {
          entry.target.querySelectorAll('[data-count]').forEach(countUp);
        }
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------------------------------------------
     7. COUNTDOWN TIMER (early bird — 5 hari dari sekarang)
     Ganti targetDate sesuai deadline promo Anda.
  --------------------------------------------- */
  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMinutes = document.getElementById('cdMinutes');
  const cdSeconds = document.getElementById('cdSeconds');
  if (cdDays) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 5); // GANTI: jumlah hari sampai deadline promo

    const pad = n => String(n).padStart(2, '0');
    const updateCountdown = () => {
      const diff = targetDate - new Date();
      if (diff <= 0) {
        cdDays.textContent = cdHours.textContent = cdMinutes.textContent = cdSeconds.textContent = '00';
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      cdDays.textContent = pad(d);
      cdHours.textContent = pad(h);
      cdMinutes.textContent = pad(m);
      cdSeconds.textContent = pad(s);
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  /* ---------------------------------------------
     8. FAQ ACCORDION
  --------------------------------------------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------------------------------------------
     9. TESTIMONI YOUTUBE (lazy load modal)
  --------------------------------------------- */
  const ytIdList = [YOUTUBE_IDS.testi1, YOUTUBE_IDS.testi2, YOUTUBE_IDS.testi3];
  document.querySelectorAll('.yt-embed').forEach((card, idx) => {
    const id = ytIdList[idx] || card.getAttribute('data-yt-id');
    const thumb = card.querySelector('.yt-thumb');
    const wrap = card.querySelector('.yt-thumb-wrap');
    // update thumbnail sesuai ID yang sudah diganti
    if (thumb) thumb.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    wrap.addEventListener('click', () => openYoutubeModal(id));
  });

  const ytModal = document.getElementById('ytModal');
  const ytModalFrame = document.getElementById('ytModalFrame');
  const ytModalClose = document.getElementById('ytModalClose');

  function openYoutubeModal(id) {
    ytModalFrame.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="Testimoni peserta" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    ytModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeYoutubeModal() {
    ytModal.classList.remove('open');
    ytModalFrame.innerHTML = '';
    document.body.style.overflow = '';
  }
  if (ytModalClose) ytModalClose.addEventListener('click', closeYoutubeModal);
  if (ytModal) ytModal.addEventListener('click', (e) => { if (e.target === ytModal) closeYoutubeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeYoutubeModal(); });

  /* ---------------------------------------------
     10. FOOTER YEAR
  --------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------
     11. GANTI LINK TOMBOL DAFTAR
     Arahkan semua tombol "Daftar" ke link checkout/registrasi Anda.
  --------------------------------------------- */
  const REGISTER_URL = '#'; // GANTI dengan link pendaftaran/checkout Anda
  document.querySelectorAll('#ctaDaftar').forEach(btn => {
    if (REGISTER_URL !== '#') btn.setAttribute('href', REGISTER_URL);
  });

});
