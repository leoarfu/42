/* LEOAF site menu: Home · Course · Glossary · Blast-off / Dashboard.
   One shared script for every page. It finds the site root from its own URL. */
(function () {
  'use strict';
  if (window.__leoafMenu) return;
  window.__leoafMenu = true;
  var script = document.currentScript;
  var root = script && script.src ? new URL('.', script.src) : new URL('.', location.href);
  function href(file) { return new URL(file, root).href; }
  var here = location.pathname.slice(root.pathname.length) || 'index.html';

  var css = [
    '.leoaf-menu{box-sizing:border-box;position:relative;z-index:70;display:flex;align-items:center;gap:4px 18px;flex-wrap:wrap;padding:6px max(16px,calc((100% - 72rem)/2));background:#f4f4f1;color:#141414;border-bottom:2px solid #141414;font:600 15px/1.2 "Source Sans 3",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:left}',
    '.leoaf-menu *{box-sizing:border-box}',
    '.leoaf-menu a{display:inline-flex;align-items:center;min-height:36px;padding:2px 0;color:#141414;text-decoration:none;border-bottom:3px solid transparent}',
    '.leoaf-menu a:hover{color:#c2003a}',
    '.leoaf-menu a[aria-current="page"]{border-bottom-color:#ff004f}',
    '.leoaf-menu a:focus-visible{outline:3px solid #006b88;outline-offset:2px}',
    '.leoaf-menu .lm-auth{margin-left:auto;padding:2px 10px;border:2px solid #141414;background:#f4f4f1;font:inherit;cursor:pointer;min-height:36px;color:#141414;text-decoration:none;display:inline-flex;align-items:center}',
    '.leoaf-menu .lm-auth:hover{background:#141414;color:#f4f4f1}',
    '@media(max-width:640px){.leoaf-menu{gap:2px 14px;padding:2px 12px;font-size:14px}.leoaf-menu a{min-height:34px}.leoaf-menu .lm-auth{min-height:32px;padding:1px 8px}}',
    '#launchBtn[hidden]{display:none!important}',
    '@media print{.leoaf-menu{display:none}}'
  ].join('\n');

  function hasSession() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!/^sb-.*-auth-token$/.test(k)) continue;
        var v = JSON.parse(localStorage.getItem(k) || 'null');
        if (v && (v.access_token || (v.currentSession && v.currentSession.access_token))) return true;
      }
    } catch (e) {}
    return false;
  }

  function simpleLink(url, text) {
    var a = document.createElement('a');
    a.href = url;
    a.textContent = text;
    return a;
  }

  function build() {
    if (document.querySelector('.leoaf-menu')) return;
    var style = document.createElement('style');
    style.id = 'leoaf-menu-css';
    style.textContent = css;
    document.head.appendChild(style);
    var onHome = here === 'index.html' || here === '' || here === '0index.html';
    // Lesson pages use the dashboard-style header instead of the text menu.
    if (document.body && document.body.dataset && document.body.dataset.leoafLesson) return;
    // Homepage: no separate menu bar. The header already has Blast-off beside the logo.
    if (onHome) {
      var launchHome = document.getElementById('launchBtn');
      if (launchHome && hasSession()) launchHome.textContent = 'Dashboard';
      return;
    }
    // Dashboard: same header as the homepage, with its own sign-out button beside the logo.
    if (here === 'dashboard.html' || here === '0dashboard.html') return;
    var nav = document.createElement('nav');
    nav.className = 'leoaf-menu';
    nav.setAttribute('aria-label', 'Site');
    if (here === 'forum.html' || here === 'cheatsheet.html') {
      // The forum and cheat sheet share the dashboard-style header.
      var back = document.querySelector('header.short-header [data-back]');
      if (back) back.addEventListener('click', function (e) {
        if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        var previous = null;
        try { previous = document.referrer ? new URL(document.referrer) : null; } catch (err) {}
        if (previous && previous.origin === location.origin && history.length > 1) history.back();
        else location.href = href('index.html?overview=1');
      });
      return;
    }
    var items = [['index.html', 'Home'], ['course.html', 'Course'], ['glossary.html', 'Glossary']];
    items.forEach(function (it) {
      var a = document.createElement('a');
      a.href = href(it[0] === 'index.html' ? 'index.html?overview=1' : it[0]);
      a.textContent = it[1];
      if (here === it[0] || (it[0] === 'index.html' && here === '')) a.setAttribute('aria-current', 'page');
      nav.appendChild(a);
    });
    var auth = document.createElement('a');
    auth.className = 'lm-auth';
    var signedIn = hasSession();
    auth.textContent = signedIn ? 'Dashboard' : 'Blast-off';
    auth.href = signedIn ? href('dashboard.html') : href('index.html?overview=1&signin=1');
    if (here === 'dashboard.html') auth.setAttribute('aria-current', 'page');
    var launch = document.getElementById('launchBtn');
    if (launch && !signedIn) {
      auth.href = '#signin';
      auth.setAttribute('aria-haspopup', 'dialog');
      auth.addEventListener('click', function (e) {
        if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        launch.click();
      });
      // The menu carries Blast-off, so the old header button is not repeated.
      launch.hidden = true;
    }
    nav.appendChild(auth);
    var mast = document.querySelector('header.masthead');
    if (mast && mast.parentNode) mast.parentNode.insertBefore(nav, mast);
    else document.body.insertBefore(nav, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();

  // Homepage: ?signin=1 from another page opens the sign-in popup.
  if (document.getElementById('launchBtn') && new URLSearchParams(location.search).get('signin') === '1') {
    var tries = 0;
    var t = setInterval(function () {
      var modal = document.getElementById('authModal');
      tries++;
      if (modal && getComputedStyle(modal).display === 'flex') { clearInterval(t); return; }
      if (tries > 20) { clearInterval(t); return; }
      if (tries === 3 && !hasSession()) document.getElementById('launchBtn').click();
    }, 250);
  }
})();

/* LEOAF shared footer and back-to-top button.
   The footer is the homepage footer, from the Twin Peaks chevron border down.
   Redirect hub pages (leoaf:redirect) get neither. */
(function () {
  'use strict';
  if (window.__leoafFooter) return;
  window.__leoafFooter = true;
  var script = document.currentScript;
  var root = script && script.src ? new URL('.', script.src) : new URL('.', location.href);
  function href(file) { return new URL(file, root).href; }
  var here = location.pathname.slice(root.pathname.length) || 'index.html';
  var onHome = here === 'index.html' || here === '' || here === '0index.html';

  var CHEVRON = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2724%27%20height%3D%2712%27%20viewBox%3D%270%200%2024%2012%27%3E%3Crect%20width%3D%2724%27%20height%3D%2712%27%20fill%3D%27%23111%27%2F%3E%3Cpath%20d%3D%27M-12%2010%20L0%202%20L12%2010%20L24%202%20L36%2010%27%20fill%3D%27none%27%20stroke%3D%27%23f4f1e6%27%20stroke-width%3D%274%27%2F%3E%3C%2Fsvg%3E\")";
  var SANS = "'Source Sans 3', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  var F = 'footer.leoaf-footer';
  var css = [
    /* Same values as the homepage footer (index.html .site-footer), pinned with !important so no page style leaks in. */
    F + '{all:revert!important;box-sizing:border-box!important;display:block!important;position:relative!important;float:none!important;clear:both!important;width:auto!important;max-width:none!important;margin:0!important;border:0!important;padding:1.35rem 0 .8rem!important;background:#f4f4f1!important;color:#3d3d3d!important;opacity:1!important;font:400 .9rem/1.55 ' + SANS + '!important;letter-spacing:normal!important;text-align:left!important;text-transform:none!important;z-index:1!important}',
    F + '::before{content:""!important;display:block!important;position:absolute!important;inset:0 0 auto!important;height:12px!important;background:' + CHEVRON + ' repeat-x 0 0!important;border-block:1px solid #141414!important;pointer-events:none!important}',
    F + ' .leoaf-footer-wrap{box-sizing:border-box!important;width:min(100% - 2.5rem, 76rem)!important;margin-inline:auto!important;padding:0!important;display:flex!important;flex-wrap:wrap!important;justify-content:flex-start!important;align-items:center!important;gap:.3rem 1.2rem!important}',
    F + ' .leoaf-footer-wrap>span:not(.leoaf-footer-panic){display:inline!important;margin:0!important;padding:0!important;color:#3d3d3d!important;font:inherit!important;letter-spacing:normal!important;opacity:1!important}',
    F + ' .leoaf-footer-panic{display:inline-block!important;padding:1px 7px!important;border:1.5px solid #141414!important;color:#141414!important;font:800 .95rem/1.25 \'Bricolage Grotesque\', \'Source Sans 3\', system-ui, sans-serif!important;letter-spacing:.02em!important;transform:rotate(-2deg)!important}',
    '@media (max-width: 640px){' + F + '{font-size:.9rem!important;line-height:1.45!important}' + F + ' .leoaf-footer-wrap{width:calc(100% - 1.6rem)!important}}',
    /* Course page: the "More" links that used to sit in its footer stay above the new footer. */
    '.leoaf-more{padding-block:26px 28px;font-size:14px;color:var(--ink-2,#3d3d3d)}',
    '.leoaf-more p{margin:0}',
    '.leoaf-more a{margin-right:14px}',
    /* Back to top */
    '.leoaf-top{all:revert!important;box-sizing:border-box!important;position:fixed!important;right:calc(16px + env(safe-area-inset-right, 0px))!important;bottom:calc(76px + env(safe-area-inset-bottom, 0px))!important;z-index:60!important;display:flex!important;align-items:center!important;justify-content:center!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;margin:0!important;padding:0!important;border:2px solid #141414!important;border-radius:0!important;background:#f4f4f1!important;color:#141414!important;box-shadow:3px 3px 0 #ff004f!important;cursor:pointer!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;transform:translateY(6px)!important;transition:opacity .2s ease, transform .2s ease, visibility 0s linear .2s!important;-webkit-tap-highlight-color:transparent!important}',
    '.leoaf-top.is-visible{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important;transition:opacity .2s ease, transform .2s ease, visibility 0s!important}',
    '.leoaf-top:hover{background:#141414!important;color:#f4f4f1!important;box-shadow:3px 3px 0 #00d9ff!important}',
    '.leoaf-top:active{transform:translate(2px,2px)!important;box-shadow:1px 1px 0 #ff004f!important}',
    '.leoaf-top:focus-visible{outline:3px solid #006b88!important;outline-offset:3px!important}',
    '.leoaf-top svg{display:block!important;width:22px!important;height:22px!important;pointer-events:none!important}',
    /* Homepage: the invader parks in the bottom-right corner, so the arrow sits above it. */
        '@media (prefers-reduced-motion: reduce){.leoaf-top{transition:none!important;transform:none!important}}',
    '@media print{.leoaf-top{display:none!important}}',
    /* Hide the arrow while it would cover a link, button, field or text. */
    '.leoaf-top.leoaf-top-blocked{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:none!important}'
  ].join('\n');

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';

  function isRedirect() {
    return !!document.querySelector('script') && /leoaf:redirect:start/.test(document.head ? document.head.innerHTML : '');
  }

  function ensureFonts() {
    if (document.querySelector('link[href*="Bricolage+Grotesque"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Source+Sans+3:wght@400&display=swap';
    l.setAttribute('data-leoaf-footer-fonts', '');
    document.head.appendChild(l);
  }

  function buildFooter() {
    if (onHome) return; // The homepage already has this footer in its HTML.
    if (document.querySelector(F)) return;
    var olds = Array.prototype.slice.call(document.querySelectorAll('footer'));
    olds.forEach(function (old) {
      if (old.querySelector('a') && /course\.html$/.test(here)) {
        // Keep the course page's "More" links, as a plain block rather than a footer.
        var more = document.createElement('div');
        more.className = 'leoaf-more';
        while (old.firstChild) more.appendChild(old.firstChild);
        old.parentNode.replaceChild(more, old);
      } else {
        old.parentNode.removeChild(old);
      }
    });
    ensureFonts();
    var f = document.createElement('footer');
    f.className = 'leoaf-footer';
    f.innerHTML = '<div class="leoaf-footer-wrap"><span class="leoaf-footer-panic">Don\u2019t panic.</span><span>&copy; 2027 LEOAF</span><span>Established in the future</span></div>';
    document.body.appendChild(f);
    var bs = getComputedStyle(document.body);
    if (bs.display.indexOf('flex') !== -1 && bs.flexDirection.indexOf('row') === 0) {
      // A row flex body (reset-password) would put the footer beside the content.
      document.body.style.setProperty('flex-wrap', 'wrap');
      f.style.setProperty('flex', '0 0 100vw', 'important');
      f.style.setProperty('width', '100vw', 'important');
      f.style.setProperty('max-width', '100vw', 'important');
      f.style.setProperty('margin-left', '-' + bs.paddingLeft, 'important');
      f.style.setProperty('margin-right', '-' + bs.paddingRight, 'important');
      f.style.setProperty('margin-bottom', '-' + bs.paddingBottom, 'important');
      f.style.setProperty('align-self', 'flex-start', 'important');
    }
  }

  function buildTop() {
    if (document.querySelector('.leoaf-top')) return;
    var old = document.getElementById('backToTop');
    var b;
    if (old) {
      // Lessons already had an arrow; reuse it so their own scripts keep working.
      b = old.cloneNode(false); // drops the old click handler (always smooth)
      old.parentNode.replaceChild(b, old);
      b.removeAttribute('style');
      b.removeAttribute('title');
    } else {
      b = document.createElement('button');
      document.body.appendChild(b);
    }
    b.type = 'button';
    b.className = 'leoaf-top';
    if (old) {
      // Ignore lesson handlers attached later: they would force smooth scrolling
      // and fight the shared visibility rules.
      var nativeAdd = b.addEventListener.bind(b);
      var shared = true;
      b.addEventListener = function (type, listener, options) {
        if (shared && (type === 'click')) return;
        return nativeAdd(type, listener, options);
      };
      b.__leoafAdd = nativeAdd;
    }
    b.setAttribute('aria-label', 'Back to top');
    b.innerHTML = ARROW;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    function update() {
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var maxY = document.documentElement.scrollHeight - window.innerHeight;
      // About one screen down; on short pages (under two screens) once the footer is reached.
      var show = y > window.innerHeight * 0.9 || (maxY > 160 && y >= maxY - 4);
      var blocked = show && coversContent(b);
      b.classList.toggle('leoaf-top-blocked', blocked);
      show = show && !blocked;
      b.classList.toggle('is-visible', show);
      b.classList.toggle('visible', show);
      if (show) b.removeAttribute('tabindex'); else b.setAttribute('tabindex', '-1');
      b.setAttribute('aria-hidden', show ? 'false' : 'true');
    }
    // True when the arrow's box (plus its shadow) meets a visible link, button,
    // field or piece of text. The box is measured even while the arrow is hidden.
    var TAP = 'a[href],button,summary,input,select,textarea,label,[role="button"],[onclick]';
    function shown(el) {
      for (var e = el; e && e.nodeType === 1; e = e.parentElement) {
        var s = getComputedStyle(e);
        if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) < 0.05) return false;
        if (e.tagName === 'DETAILS' && !e.open && !(el.closest && el.closest('summary') && el.closest('summary').parentNode === e)) return false;
      }
      return true;
    }
    function clippedOut(el, r) {
      // Ignore parts cut off by a scrolling or clipping ancestor (e.g. wide code blocks).
      for (var e = el.parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
        var s = getComputedStyle(e);
        if (s.overflowX !== 'visible' || s.overflowY !== 'visible') {
          var c = e.getBoundingClientRect();
          if (r.right <= c.left || r.left >= c.right || r.bottom <= c.top || r.top >= c.bottom) return true;
          r = { left: Math.max(r.left, c.left), right: Math.min(r.right, c.right), top: Math.max(r.top, c.top), bottom: Math.min(r.bottom, c.bottom) };
        }
      }
      return false;
    }
    function coversContent(b) {
      var q = b.getBoundingClientRect();
      if (q.width <= 0 || q.height <= 0) return false;
      var box = { left: q.left - 3, top: q.top - 3, right: q.right + 4, bottom: q.bottom + 4 };
      function hits(r) {
        return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight &&
          box.left < r.right && box.right > r.left && box.top < r.bottom && box.bottom > r.top;
      }
      var taps = document.querySelectorAll(TAP);
      for (var i = 0; i < taps.length; i++) {
        var t = taps[i];
        if (t === b || b.contains(t) || t.contains(b)) continue;
        if (t.classList.contains('leoaf-skip')) continue;
        var rects = t.getClientRects();
        for (var k = 0; k < rects.length; k++) {
          var r = rects[k];
          if (hits(r) && shown(t) && !clippedOut(t, r)) { return true; }
        }
      }
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      var n;
      while ((n = walker.nextNode())) {
        if (!n.nodeValue.trim()) continue;
        var pe = n.parentElement;
        if (!pe || b.contains(pe) || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(pe.tagName)) continue;
        var rg = document.createRange();
        rg.selectNodeContents(n);
        var trs = rg.getClientRects();
        for (var m = 0; m < trs.length; m++) {
          var tr = trs[m];
          if (hits(tr) && shown(pe) && !clippedOut(pe, tr)) return true;
        }
      }
      return false;
    }
    var queued = false;
    function schedule() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; update(); });
    }
    (b.__leoafAdd || b.addEventListener.bind(b))('click', function () {
      window.scrollTo({ top: 0, left: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
      var target = document.querySelector('header.masthead a, .leoaf-menu a, header a, h1');
      if (target && target.focus) {
        if (!target.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT)$/.test(target.tagName)) target.setAttribute('tabindex', '-1');
        try { target.focus({ preventScroll: true }); } catch (e) {}
      }
    });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    window.addEventListener('pageshow', schedule);
    document.addEventListener('toggle', schedule, true);
    document.addEventListener('click', function () { setTimeout(schedule, 0); }, true);
    document.addEventListener('input', schedule, true);
    if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    update();
  }

  function build() {
    if (isRedirect()) return;
    var style = document.createElement('style');
    style.id = 'leoaf-footer-css';
    style.textContent = css;
    document.head.appendChild(style);
    buildFooter();
    buildTop();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();


/* Skip links stay out of sight until reached with the keyboard. */
(function () {
  'use strict';
  if (document.head && /leoaf:redirect:start/.test(document.head.innerHTML)) return;
  var sel = '.skip-link, .skip-nav, .skip-to-content, a[class*="skip"]';
  var hidden = [
    'position:fixed!important','top:0!important','left:0!important','width:1px!important','height:1px!important',
    'min-width:0!important','min-height:0!important','margin:0!important','padding:0!important','overflow:hidden!important',
    'clip-path:inset(50%)!important','clip:rect(0,0,0,0)!important','white-space:nowrap!important','border:0!important','transform:none!important'
  ].join(';');
  var shown = [
    'position:fixed!important','top:.5rem!important','left:.5rem!important','width:auto!important','height:auto!important',
    'margin:0!important','padding:.5rem .8rem!important','overflow:visible!important','clip-path:none!important','clip:auto!important',
    'white-space:nowrap!important','transform:none!important','visibility:visible!important','opacity:1!important','z-index:2147483000!important',
    'background:#141414!important','color:#f4f4f1!important','outline:3px solid #00d9ff!important','outline-offset:2px!important','pointer-events:auto!important'
  ].join(';');
  var style=document.createElement('style');
  style.id='leoaf-skip-css';
  style.textContent='a.leoaf-skip{'+hidden+'}a.leoaf-skip:focus-visible{'+shown+'}';
  (document.head||document.documentElement).appendChild(style);
  function mark(){
    var list=document.querySelectorAll(sel);
    for(var i=0;i<list.length;i++) list[i].classList.add('leoaf-skip');
    var links=document.querySelectorAll('a[href^="#"]');
    for(var j=0;j<links.length;j++) if(/^\s*skip\s+to\b/i.test(links[j].textContent||'')) links[j].classList.add('leoaf-skip');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mark); else mark();
})();

/* Forum components: every non-redirect page. */
(function () {
  'use strict';
  if (document.head && /leoaf:redirect:start/.test(document.head.innerHTML)) return;
  var script = document.currentScript;
  if (!script || !script.src) return;
  var root = new URL('.', script.src);
  var here = location.pathname.slice(root.pathname.length) || 'index.html';
  var s = document.createElement('script');
  s.src = new URL('site-forum.js', root).href;
  s.async = false;
  document.head.appendChild(s);
})();
