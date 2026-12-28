/**
 * Microsoft 中国官网静态复刻 — 交互脚本
 * 原生 JS，不依赖框架；负责轮播、搜索、移动菜单和可关闭提示条。
 * 无 JS 时页面内容仍完整可读，轮播只显示第一张。
 */
(function () {
  'use strict';

  // 查询单个 / 多个元素的小工具，避免依赖 jQuery。
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  // 尊重系统“减少动态效果”设置，此时不自动播放。
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Hero carousel ---------------- */
  var heroTrack = $('#heroTrack');
  var heroSlides = $$('.hero-slide', heroTrack);
  var heroDots = $$('[data-hero-dot]');
  var heroPrev = $('#heroPrev');
  var heroNext = $('#heroNext');
  var heroPause = $('#heroPause');
  // 当前页、定时器和播放状态集中管理，避免多个入口各自计时。
  var heroIndex = 0;
  var heroTimer = null;
  var heroPlaying = !reduceMotion;

  // 切换到指定页：取模实现首尾循环，并同步视觉与无障碍状态。
  function showHero(index) {
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    // 轨道整体平移，比逐张改 left 更流畅。
    heroTrack.style.transform = 'translateX(-' + (heroIndex * 100) + '%)';
    heroSlides.forEach(function (slide, i) {
      slide.setAttribute('aria-hidden', i === heroIndex ? 'false' : 'true');
    });
    heroDots.forEach(function (dot, i) {
      var active = i === heroIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  // 清理旧定时器，防止快速点击时叠加多个 interval。
  function stopHero() {
    if (heroTimer) { window.clearInterval(heroTimer); heroTimer = null; }
  }

  // 每 7 秒自动前进；暂停或“减少动态效果”时不启动。
  function startHero() {
    stopHero();
    if (!heroPlaying || reduceMotion) return;
    heroTimer = window.setInterval(function () { showHero(heroIndex + 1); }, 7000);
  }

  // 播放/暂停按钮同时维护图标状态、aria-pressed 和 aria-label。
  function setHeroPlaying(playing) {
    heroPlaying = playing;
    heroPause.classList.toggle('is-paused', !playing);
    heroPause.setAttribute('aria-pressed', playing ? 'false' : 'true');
    heroPause.setAttribute('aria-label', playing ? '暂停幻灯片自动播放' : '播放幻灯片');
    if (playing) { startHero(); } else { stopHero(); }
  }

  if (heroTrack && heroSlides.length) {
    // 手动切换后重新计时，避免用户刚操作完马上又自动跳走。
    heroPrev.addEventListener('click', function () { showHero(heroIndex - 1); startHero(); });
    heroNext.addEventListener('click', function () { showHero(heroIndex + 1); startHero(); });
    heroDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        showHero(parseInt(dot.getAttribute('data-hero-dot'), 10));
        startHero();
      });
    });
    heroPause.addEventListener('click', function () { setHeroPlaying(!heroPlaying); });
    setHeroPlaying(heroPlaying);
    if (reduceMotion) setHeroPlaying(false);

    // 触屏左右滑动；45px 阈值用于过滤轻触点按，鼠标拖动不参与。
    var heroViewport = $('.hero-viewport');
    var heroStartX = null;
    heroViewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      heroStartX = e.clientX;
    });
    heroViewport.addEventListener('pointerup', function (e) {
      if (heroStartX === null) return;
      var dx = e.clientX - heroStartX;
      heroStartX = null;
      if (Math.abs(dx) < 45) return;
      showHero(dx < 0 ? heroIndex + 1 : heroIndex - 1);
      startHero();
    });
  }

  /* ---------------- Story carousel ---------------- */
  // 案例轮播与主视觉逻辑相同，但只有左右按钮，没有圆点。
  var storyTrack = $('#storyTrack');
  var storySlides = storyTrack ? $$('.story-slide', storyTrack) : [];
  var storyPrev = $('#storyPrev');
  var storyNext = $('#storyNext');
  var storyPause = $('#storyPause');
  var storyIndex = 0;
  var storyTimer = null;
  var storyPlaying = !reduceMotion;

  function showStory(index) {
    storyIndex = (index + storySlides.length) % storySlides.length;
    storyTrack.style.transform = 'translateX(-' + (storyIndex * 100) + '%)';
    storySlides.forEach(function (slide, i) {
      slide.setAttribute('aria-hidden', i === storyIndex ? 'false' : 'true');
    });
  }

  function stopStory() {
    if (storyTimer) { window.clearInterval(storyTimer); storyTimer = null; }
  }

  // 每 8 秒自动切换，节奏比主视觉稍慢，便于阅读案例文案。
  function startStory() {
    stopStory();
    if (!storyPlaying || reduceMotion) return;
    storyTimer = window.setInterval(function () { showStory(storyIndex + 1); }, 8000);
  }

  // 同步暂停按钮的图标与无障碍状态。
  function setStoryPlaying(playing) {
    storyPlaying = playing;
    storyPause.classList.toggle('is-paused', !playing);
    storyPause.setAttribute('aria-pressed', playing ? 'false' : 'true');
    storyPause.setAttribute('aria-label', playing ? '暂停案例自动播放' : '播放案例');
    if (playing) { startStory(); } else { stopStory(); }
  }

  if (storyTrack && storySlides.length) {
    storyPrev.addEventListener('click', function () { showStory(storyIndex - 1); startStory(); });
    storyNext.addEventListener('click', function () { showStory(storyIndex + 1); startStory(); });
    storyPause.addEventListener('click', function () { setStoryPlaying(!storyPlaying); });
    setStoryPlaying(storyPlaying);
    if (reduceMotion) setStoryPlaying(false);

    var storyViewport = $('.story-viewport');
    var storyStartX = null;
    storyViewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      storyStartX = e.clientX;
    });
    storyViewport.addEventListener('pointerup', function (e) {
      if (storyStartX === null) return;
      var dx = e.clientX - storyStartX;
      storyStartX = null;
      if (Math.abs(dx) < 45) return;
      showStory(dx < 0 ? storyIndex + 1 : storyIndex - 1);
      startStory();
    });
  }

  /* ---------------- Header search ---------------- */
  // 搜索面板展开后把焦点移入输入框；Esc 关闭并把焦点还给搜索按钮。
  var searchToggle = $('#searchToggle');
  var searchPanel = $('#searchPanel');
  var searchClose = $('#searchClose');
  var searchInput = $('#searchInput');

  function openSearch() {
    searchPanel.hidden = false;
    searchToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('search-open');
    window.setTimeout(function () { searchInput.focus(); }, 40);
  }

  function closeSearch() {
    searchPanel.hidden = true;
    searchToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('search-open');
  }

  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', function () {
      if (searchPanel.hidden) { openSearch(); } else { closeSearch(); }
    });
    searchClose.addEventListener('click', closeSearch);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !searchPanel.hidden) { closeSearch(); searchToggle.focus(); }
    });
  }

  /* ---------------- Mobile navigation ---------------- */
  // 移动菜单是独立的 fixed 层；点击链接、按 Esc 或放大窗口都会收起。
  var mobileToggle = $('#mobileToggle');
  var mobileNav = $('#mobileNav');

  function closeMobile() {
    mobileNav.hidden = true;
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-label', '打开菜单');
    document.body.classList.remove('nav-open');
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
      document.body.classList.toggle('nav-open', open);
    });
    $$('a', mobileNav).forEach(function (link) { link.addEventListener('click', closeMobile); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileNav.hidden) { closeMobile(); mobileToggle.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1084 && !mobileNav.hidden) closeMobile();
    });
  }

  /* ---------------- Dismissible bars ---------------- */
  // 顶部三条提示都可关闭；本复刻不写入真实 Cookie 偏好，只做界面演示。
  var cookieBar = $('#cookieBar');
  var promoBar = $('#promoBar');
  var announcement = $('#announcement');

  // 接受 / 拒绝 / 管理在此静态复刻中都只关闭提示条，不保存偏好。
  $$('[data-cookie-accept], [data-cookie-reject], [data-cookie-manage]').forEach(function (btn) {
    btn.addEventListener('click', function () { if (cookieBar) cookieBar.hidden = true; });
  });
  var promoDismiss = $('[data-promo-dismiss]');
  if (promoDismiss) promoDismiss.addEventListener('click', function () { promoBar.hidden = true; });
  var announcementClose = $('[data-announcement-close]');
  if (announcementClose) announcementClose.addEventListener('click', function () { announcement.hidden = true; });
  var openCookie = $$('[data-open-cookie]');
  openCookie.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      // 页脚链接指向 #cookieBar，这里重新显示提示条并平滑回到顶部。
      cookieBar.hidden = false;
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  /* ---------------- Header shadow ---------------- */
  // 页面滚动超过 4px 时加分割线和轻阴影，与白色首屏区分。
  var header = $('#siteHeader');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- “所有 Microsoft”菜单 ---------------- */
  // 用原生 <details> 实现展开，这里只补点击外部 / Esc 关闭。
  var allMenu = $('.all-ms');
  if (allMenu) {
    document.addEventListener('click', function (e) {
      if (allMenu.open && !allMenu.contains(e.target)) allMenu.open = false;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && allMenu.open) { allMenu.open = false; allMenu.querySelector('summary').focus(); }
    });
  }
})();
