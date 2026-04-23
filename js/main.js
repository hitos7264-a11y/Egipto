/* ==========================================================
   古代エジプト史サイト 共通JavaScript
   ========================================================== */

(function() {
  'use strict';

  // -------- サイドメニュー制御 --------
  const menuBtn = document.querySelector('.menu-btn');
  const sideMenu = document.querySelector('.side-menu');
  const sideBackdrop = document.querySelector('.side-backdrop');
  const closeBtn = document.querySelector('.side-menu .close-btn');

  function openMenu() {
    sideMenu && sideMenu.classList.add('open');
    sideBackdrop && sideBackdrop.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeMenu() {
    sideMenu && sideMenu.classList.remove('open');
    sideBackdrop && sideBackdrop.classList.remove('show');
    document.body.style.overflow = '';
  }
  menuBtn && menuBtn.addEventListener('click', openMenu);
  closeBtn && closeBtn.addEventListener('click', closeMenu);
  sideBackdrop && sideBackdrop.addEventListener('click', closeMenu);

  // -------- ページトップへ --------
  const toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) toTop.classList.add('show');
      else toTop.classList.remove('show');
    }, { passive: true });
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // -------- 用語集検索 --------
  const glInput = document.getElementById('glossary-search-input');
  if (glInput) {
    glInput.addEventListener('input', () => {
      const q = glInput.value.trim().toLowerCase();
      document.querySelectorAll('.gl-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = (!q || text.includes(q)) ? '' : 'none';
      });
    });
  }

  // -------- フェードアップをIntersectionObserverで --------
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('fadeup');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.part-card, .quick-card, .tl-item, .person-card').forEach(el => io.observe(el));
  }

})();
