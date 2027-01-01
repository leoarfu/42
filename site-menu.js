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

  function build() {
    if (document.querySelector('.leoaf-menu')) return;
    var style = document.createElement('style');
    style.id = 'leoaf-menu-css';
    style.textContent = css;
    document.head.appendChild(style);
    var onHome = here === 'index.html' || here === '' || here === '0index.html';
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
