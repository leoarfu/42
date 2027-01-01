/* LEOAF forum: GitHub Discussions on leoarfu/42, shown with giscus.
   All giscus settings live here. Leave the IDs as placeholders until GitHub Discussions is on. */
(function () {
  'use strict';
  if (window.__leoafForum) return;
  window.__leoafForum = true;

  var CONFIG = {
    repo: 'leoarfu/42',
    repoId: 'R_kgDORL49HA',           // from https://giscus.app after enabling Discussions
    category: 'General',
    categoryId: 'DIC_kwDORL49HM4DO8XP',   // ID of the "General" category, also from giscus.app
    generalTerm: 'LEOAF forum',
    categories: [
      { name: 'General', slug: 'general', text: 'All the course discussions, including lesson comments.' },
      { name: 'Q&A', slug: 'q-a', text: 'Questions from learners.' }
    ],
    // GitHub's feed sends no CORS header, so the browser reads the same-site snapshot
    // forum-latest.json by default. Set tryFeed to true only if GitHub starts allowing CORS.
    feed: 'https://github.com/leoarfu/42/discussions.atom',
    tryFeed: false
  };

  var script = document.currentScript;
  var root = script && script.src ? new URL('.', script.src) : new URL('.', location.href);
  function href(file) { return new URL(file, root).href; }
  var here = location.pathname.slice(root.pathname.length) || 'index.html';
  var discussions = 'https://github.com/' + CONFIG.repo + '/discussions';

  function ready(v) { return !!v && !/PLACEHOLDER/.test(v); }
  var configured = ready(CONFIG.repoId) && ready(CONFIG.categoryId);
  var isHome = here === 'index.html' || here === '' || here === '0index.html';
  var isForum = here === 'forum.html';
  var isLesson = /^(m[1-8]-\d+|q1-(5|6|7|8|9|10)|electro\/rf-\d+|mobile\/mobile-\d+)\.html$/.test(here);

  var S = '.leoaf-forum';
  var sans = "'Source Sans 3', system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  var type = "'Special Elite', 'Courier New', monospace";
  var css = [
    S + '{box-sizing:border-box;position:relative;z-index:51;margin:2rem auto!important;width:min(100% - 2rem,72rem);padding:1rem 1.1rem 1.1rem;border:2px solid #141414;border-radius:0;background:#f4f4f1;color:#141414;box-shadow:4px 4px 0 #141414;font:400 1rem/1.45 ' + sans + ';text-align:left;letter-spacing:normal;text-transform:none;opacity:1}',
    S + ', ' + S + ' *{box-sizing:border-box}',
    S + ' h2{margin:0 0 .5rem!important;padding:0!important;border:0!important;font:800 1.35rem/1.15 \'Bricolage Grotesque\', ' + sans + '!important;color:#141414!important;text-shadow:none!important;letter-spacing:0!important;text-transform:none!important}',
    S + ' p{margin:.4rem 0 .8rem;color:#3d3d3d;font:inherit;text-transform:none}',
    S + ' a{color:#c2003a;text-decoration:underline;text-underline-offset:3px}',
    S + ' a:focus-visible{outline:3px solid #006b88;outline-offset:3px}',
    S + ' ul{list-style:none;margin:0;padding:0}',
    S + ' li{margin:0;padding:0}',
    S + ' .lf-thread{display:flex;justify-content:space-between;align-items:baseline;gap:.8rem;padding:.5rem 0;border-top:1px solid #c9c9c2;color:#141414;text-decoration:none;min-height:40px;font:600 .96rem/1.3 ' + sans + '}',
    S + ' .lf-thread:hover{color:#c2003a;text-decoration:underline}',
    S + ' .lf-thread span{min-width:0;overflow-wrap:anywhere}',
    S + ' time{flex:none;color:#555;font:400 .76rem/1.3 ' + type + '}',
    S + ' .lf-open{display:inline-flex;align-items:center;min-height:40px;margin-top:.25rem;font-weight:700}',
    S + ' .lf-widget{margin-top:.6rem;max-width:100%}',
    S + ' .lf-widget iframe{max-width:100%}',
    S + '[hidden],' + S + ' [hidden]{display:none!important}',
    '.leoaf-forum.lf-home{width:auto;margin:.9rem 4px 0 0!important;padding:.7rem .85rem .35rem;box-shadow:3px 3px 0 #00d9ff}',
    '.leoaf-forum.lf-home h2{font:400 .86rem/1.3 ' + type + '!important;text-transform:uppercase!important;margin-bottom:.35rem!important}',
    '.leoaf-forum.lf-home p{margin:.2rem 0;font-size:.92rem}',
    '.leoaf-forum.lf-home .lf-thread{padding:.35rem 0;min-height:34px}',
    '@media print{' + S + '{display:none!important}}'
  ].join('\n');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function link(url, text, cls) {
    var a = el('a', cls, text);
    a.href = url;
    return a;
  }

  function embed(box) {
    var host = el('div', 'lf-widget');
    box.appendChild(host);
    var fallback = el('p', 'lf-fallback');
    box.appendChild(fallback);
    if (!configured) {
      host.hidden = true;
      if (!isForum) fallback.appendChild(link(href('forum.html'), 'Forum opening soon'));
      else fallback.appendChild(document.createTextNode('Forum opening soon. '));
      if (isForum) {
        fallback.appendChild(document.createTextNode('Until then, '));
        fallback.appendChild(link(href('index.html?overview=1&message=1#directAsk'), 'send a message from the homepage'));
        fallback.appendChild(document.createTextNode('.'));
      } else fallback.appendChild(document.createTextNode(' '));
      return;
    }
    fallback.hidden = true;
    var loaded = false;
    function fail() {
      host.hidden = true;
      fallback.hidden = false;
      fallback.textContent = '';
      fallback.appendChild(document.createTextNode('The comments could not load here. '));
      fallback.appendChild(link(discussions, 'Open the discussions on GitHub'));
      fallback.appendChild(document.createTextNode('.'));
    }
    function load() {
      if (loaded) return;
      loaded = true;
      var s = document.createElement('script');
      var attrs = {
        src: 'https://giscus.app/client.js',
        'data-repo': CONFIG.repo,
        'data-repo-id': CONFIG.repoId,
        'data-category': CONFIG.category,
        'data-category-id': CONFIG.categoryId,
        'data-mapping': isForum ? 'specific' : 'pathname',
        'data-strict': '1',
        'data-reactions-enabled': '1',
        'data-emit-metadata': '0',
        'data-input-position': 'top',
        'data-theme': 'light',
        'data-lang': 'en',
        'data-loading': 'lazy'
      };
      if (isForum) attrs['data-term'] = CONFIG.generalTerm;
      Object.keys(attrs).forEach(function (k) { s.setAttribute(k, attrs[k]); });
      s.crossOrigin = 'anonymous';
      s.async = true;
      s.onerror = fail;
      host.appendChild(s);
      window.addEventListener('message', function (e) {
        if (e.origin !== 'https://giscus.app' || !e.data || !e.data.giscus) return;
        if (e.data.giscus.error) fail();
      });
    }
    if (!isForum) {
      load(); // Only called when the visitor first expands the widget.
      return;
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { io.disconnect(); load(); }
      }, { rootMargin: '200px 0px' });
      io.observe(box);
    } else load();
  }

  function safeThreads(list) {
    if (!Array.isArray(list)) return [];
    return list.filter(function (t) {
      if (!t || !t.title || !t.url) return false;
      try {
        var u = new URL(t.url);
        return u.protocol === 'https:' && u.hostname === 'github.com' && u.pathname.indexOf('/' + CONFIG.repo + '/discussions/') === 0;
      } catch (e) { return false; }
    }).sort(function (a, b) { return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0); });
  }
  function get(url, kind) {
    var ctl = 'AbortController' in window ? new AbortController() : null;
    var timer = ctl ? setTimeout(function () { ctl.abort(); }, 6000) : null;
    return fetch(url, ctl ? { signal: ctl.signal, credentials: 'omit' } : { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return kind === 'json' ? r.json() : r.text();
    }).finally(function () { if (timer) clearTimeout(timer); });
  }
  function atom(text) {
    var doc = new DOMParser().parseFromString(text, 'application/xml');
    if (doc.querySelector('parsererror')) throw new Error('Bad feed');
    return Array.prototype.map.call(doc.querySelectorAll('entry'), function (en) {
      function val(sel) { var n = en.querySelector(sel); return n ? n.textContent : ''; }
      var l = en.querySelector('link[rel="alternate"]') || en.querySelector('link');
      return { title: val('title'), url: l ? l.getAttribute('href') : '', date: val('published') || val('updated') };
    });
  }
  function latest() {
    if (!configured) return Promise.resolve([]);
    var snapshot = function () {
      return get(href('forum-latest.json'), 'json').then(function (d) { return Array.isArray(d) ? d : d.threads; });
    };
    if (!CONFIG.tryFeed) return snapshot().then(safeThreads).catch(function () { return []; });
    return get(CONFIG.feed, 'text').then(atom).catch(snapshot).then(safeThreads).catch(function () { return []; });
  }
  function renderLatest(box, limit) {
    var list = el('ul', 'lf-list');
    var msg = el('p', 'lf-empty', configured ? 'Loading the latest threads…' : 'Forum opening soon. Be the first to ask.');
    box.appendChild(msg);
    box.appendChild(list);
    latest().then(function (threads) {
      threads = threads.slice(0, limit);
      if (!threads.length) {
        msg.textContent = configured ? 'No threads yet. Be the first to ask.' : 'Forum opening soon. Be the first to ask.';
        return;
      }
      msg.hidden = true;
      threads.forEach(function (t) {
        var li = el('li');
        var a = link(t.url, null, 'lf-thread');
        a.appendChild(el('span', null, t.title));
        var d = new Date(t.date);
        if (t.date && !isNaN(d)) {
          var time = el('time', null, d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }));
          time.dateTime = d.toISOString();
          a.appendChild(time);
        }
        li.appendChild(a);
        list.appendChild(li);
      });
    });
  }

  var widgetCss = (function () {
    var W = '.lfw';
    function imp(s) {
      return s.split(';').filter(Boolean).map(function (d) { return d + '!important'; }).join(';');
    }
    function rule(sel, decls) { return sel + '{' + imp(decls) + '}'; }
    return [
      rule(W, 'all:initial;box-sizing:border-box;position:relative;z-index:5;display:block;width:auto;max-width:40rem;min-width:0;height:auto;margin:.55rem 0 .8rem;padding:0;border:1.5px solid #141414;border-left:4px solid #ff004f;border-radius:0;background:#f4f4f1;color:#141414;box-shadow:2px 2px 0 #141414;font:400 .88rem/1.3 ' + sans + ';text-align:left;letter-spacing:normal;text-transform:none;opacity:1;visibility:visible;white-space:normal;grid-column:1/-1;flex:1 1 100%;align-self:stretch'),
      rule(W + ' *', 'box-sizing:border-box'),
      rule(W + ' .lfw-bar', 'all:initial;box-sizing:border-box;display:flex;align-items:center;gap:.5rem;width:100%;height:36px;min-height:36px;max-height:36px;margin:0;padding:0 .65rem;border:0;border-radius:0;background:transparent;color:#141414;font:400 .86rem/1 ' + sans + ';text-align:left;cursor:pointer;white-space:nowrap;overflow:hidden'),
      rule(W + ' .lfw-bar:hover', 'background:#e9e9e4'),
      W + ' .lfw-bar:focus-visible,' + W + ' a:focus-visible,' + W + ' .lfw-panel:focus-visible{outline:3px solid #006b88!important;outline-offset:-3px!important}',
      rule(W + ' .lfw-bar svg', 'display:block;flex:none;width:18px;height:18px;margin:0;color:#c2003a'),
      rule(W + ' .lfw-name', 'display:inline;flex:none;margin:0;padding:0;color:#141414;font:800 .92rem/1 ' + sans + ';letter-spacing:normal;text-transform:none'),
      rule(W + ' .lfw-hint', 'display:block;flex:1 1 auto;min-width:0;margin:0;padding:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#3d3d3d;font:400 .84rem/1.2 ' + sans + ';letter-spacing:normal;text-transform:none'),
      rule(W + ' .lfw-bar .lfw-chevron', 'color:#141414;margin-left:auto;transition:transform .15s ease'),
      rule(W + ' .lfw-bar[aria-expanded="true"] .lfw-chevron', 'transform:rotate(180deg);color:#141414;margin-left:auto'),
      rule(W + ' .lfw-panel', 'display:block;position:relative;width:auto;max-width:100%;max-height:min(45vh,380px);margin:0;padding:.55rem .65rem;border:0;border-top:1px solid #141414;background:#f4f4f1;color:#141414;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;font:400 .88rem/1.4 ' + sans + ''),
      rule(W + ' .lfw-panel[hidden],' + W + ' [hidden]', 'display:none'),
      rule(W + ' .lfw-panel p', 'display:block;margin:.2rem 0 .5rem;padding:0;color:#3d3d3d;font:400 .86rem/1.4 ' + sans + ';text-align:left;text-transform:none;letter-spacing:normal'),
      rule(W + ' ul', 'display:block;list-style:none;margin:0;padding:0'),
      rule(W + ' li', 'display:block;margin:0;padding:0;border:0'),
      rule(W + ' a', 'color:#c2003a;text-decoration:underline;text-underline-offset:2px'),
      rule(W + ' a.lfw-thread', 'display:flex;justify-content:space-between;align-items:baseline;gap:.6rem;margin:0;padding:.5rem 0;border:0;border-bottom:1px solid #c9c9c2;background:transparent;color:#141414;text-decoration:none;font:600 .9rem/1.3 ' + sans + ';min-height:36px'),
      rule(W + ' a.lfw-thread:hover', 'color:#c2003a;text-decoration:underline'),
      rule(W + ' .lfw-thread span', 'display:inline;min-width:0;margin:0;padding:0;color:inherit;font:inherit;overflow-wrap:anywhere'),
      rule(W + ' time', 'flex:none;color:#555;font:400 .74rem/1.3 ' + type),
      rule(W + ' a.lfw-open', 'display:inline-flex;align-items:center;min-height:34px;margin:.35rem 0 0;padding:0;font:700 .88rem/1.2 ' + sans),
      rule(W + ' .lf-widget', 'display:block;width:100%;max-width:100%;margin:0;padding:0'),
      rule(W + ' iframe', 'display:block;width:100%;max-width:100%;border:0'),
      '@media (prefers-reduced-motion: reduce){' + W + ' .lfw-bar .lfw-chevron{transition:none!important}}',
      '@media print{' + W + '{display:none!important}}'
    ].join('\n');
  })();

  function buildWidget() {
    var title = document.querySelector('main h1') || document.querySelector('h1');
    var anchor = title;
    if (!anchor) anchor = document.querySelector('body > header, body > main > header');
    if (!anchor) return;

    var box = el('section', 'lfw');
    box.id = isLesson ? 'lesson-discussion' : 'page-forum';
    box.setAttribute('aria-label', 'Forum');
    var bar = el('button', 'lfw-bar');
    bar.type = 'button';
    bar.setAttribute('aria-expanded', 'false');
    bar.setAttribute('aria-controls', box.id + '-panel');
    bar.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span class="lfw-name">Forum</span><span class="lfw-hint"></span><svg class="lfw-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
    var hint = bar.querySelector('.lfw-hint');
    hint.textContent = isLesson ? 'Discuss this lesson' : 'Read and join the discussion';
    var panel = el('div', 'lfw-panel');
    panel.id = box.id + '-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'Forum discussions');
    panel.tabIndex = 0;
    box.appendChild(bar);
    box.appendChild(panel);
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
    if (here === 'reset-password.html') {
      var header = anchor.closest('.ministry-header');
      if (header && header.parentNode) header.parentNode.insertBefore(box, header.nextSibling);
    }

    var threadsPromise = null;
    function threads() {
      if (!threadsPromise) threadsPromise = latest();
      return threadsPromise;
    }
    if (!isLesson && configured) {
      threads().then(function (list) {
        if (list.length) hint.textContent = 'Latest: ' + list[0].title;
        else hint.textContent = 'Be the first to ask';
      });
    }

    var filled = false;
    function fill() {
      if (filled) return;
      filled = true;
      if (isLesson) {
        panel.appendChild(el('p', null, 'Discuss this lesson — comments appear in the forum.'));
        embed(panel);
      } else {
        var msg = el('p', null, configured ? 'Loading the latest threads…' : 'Forum opening soon.');
        var list = el('ul');
        panel.appendChild(msg);
        panel.appendChild(list);
        threads().then(function (items) {
          if (!items.length) {
            msg.textContent = configured ? 'No threads yet. Be the first to ask.' : 'Forum opening soon.';
            return;
          }
          msg.hidden = true;
          items.forEach(function (t) {
            var li = el('li');
            var a = link(t.url, null, 'lfw-thread');
            a.appendChild(el('span', null, t.title));
            var d = new Date(t.date);
            if (t.date && !isNaN(d)) {
              var time = el('time', null, d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }));
              time.dateTime = d.toISOString();
              a.appendChild(time);
            }
            li.appendChild(a);
            list.appendChild(li);
          });
        });
        panel.appendChild(link(href('forum.html'), 'Open full forum →', 'lfw-open'));
      }
    }
    bar.addEventListener('click', function () {
      var open = bar.getAttribute('aria-expanded') !== 'true';
      if (open) fill();
      bar.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
    });
    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) {
        bar.setAttribute('aria-expanded', 'false');
        panel.hidden = true;
        bar.focus();
      }
    });
  }

  function build() {
    if (document.head && /leoaf:redirect:start/.test(document.head.innerHTML)) return;
    // The shared menu loads this script on every non-redirect page.
    var style = document.createElement('style');
    style.id = 'leoaf-forum-css';
    style.textContent = css + '\n' + widgetCss;
    document.head.appendChild(style);

    if (isForum) {
      var l = document.getElementById('forum-latest');
      if (l) renderLatest(l, 10);
      var cats = document.getElementById('forum-categories');
      if (cats) {
        CONFIG.categories.forEach(function (c) {
          var li = el('li');
          var url = configured ? discussions + '/categories/' + c.slug : null;
          var row = url ? link(url, null, 'lf-thread') : el('div', 'lf-thread');
          row.appendChild(el('span', null, c.name));
          li.appendChild(row);
          cats.appendChild(li);
        });
        var all = el('li');
        all.appendChild(configured ? link(discussions, 'All discussions on GitHub →', 'lf-thread') : el('span', null, 'Forum opening soon'));
        cats.appendChild(all);
      }
      var g = document.getElementById('forum-general');
      if (g) embed(g);
      return;
    }
    buildWidget();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else setTimeout(build, 0);
})();
