// Renders lesson position and previous/next links from course-data.js.
(function () {
  var C = window.LEOAF_COURSE, id = document.body && document.body.dataset.leoafLesson;
  if (!C || !id || !C.byId[id]) return;
  var l = C.byId[id], p = C.parts[l.part - 1];
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function link(file, text, cls) { var a = el('a', cls, text); a.href = C.url(file); return a; }
  function big(target, dir, cls, rel) {
    var a = link(target ? target.file : 'course.html#part-' + l.part, null, 'lc-link ' + cls);
    a.dataset.lc = rel;
    if (rel === 'prev' || rel === 'next') a.rel = rel;
    a.appendChild(el('span', 'lc-dir', target ? dir + (target.part !== l.part ? ' · Part ' + target.part : '') : dir));
    a.appendChild(el('span', 'lc-title', target ? target.title : 'Back to the course'));
    return a;
  }
  function render() {
    var n = C.neighbours(l, false);
    var top = el('nav', 'lc-top', null); top.id = 'lc-top'; top.setAttribute('aria-label', 'Course position');
    var pos = 'Part ' + l.part + ', lesson ' + l.x + ' of ' + l.y + ' — ' + p.name;
    top.appendChild(el('span', 'lc-pos', pos));
    var links = el('span', 'lc-links');
    links.appendChild(link('course.html#part-' + l.part, 'Course index'));
    if (n.prev) links.appendChild(link(n.prev.file, '← Previous'));
    if (n.next) links.appendChild(link(n.next.file, 'Next →'));
    top.appendChild(links);

    var bottom = el('nav', 'lc-bottom'); bottom.id = 'lc-bottom'; bottom.setAttribute('aria-label', 'Previous and next lessons');
    bottom.appendChild(big(n.prev, '← Previous', 'lc-prev', 'prev'));
    bottom.appendChild(big(n.next, 'Next →', 'lc-next', 'next'));
    var extra = el('div', 'lc-extra');
    extra.appendChild(link('course.html#part-' + l.part, 'Course index — Part ' + l.part));
    bottom.appendChild(extra);

    var oldTop = document.getElementById('lc-top'), oldBottom = document.getElementById('lc-bottom');
    if (oldTop) oldTop.replaceWith(top); else {
      var h = document.querySelector('body > header, body > main > header');
      if (h) h.insertAdjacentElement('afterend', top); else document.body.insertAdjacentElement('afterbegin', top);
    }
    if (oldBottom) oldBottom.replaceWith(bottom); else document.body.appendChild(bottom);

    if (p.recap && p.recap.length && p.items[0] === l && !document.getElementById('lc-recap')) {
      var r = el('div', 'lc-recap'); r.id = 'lc-recap';
      r.appendChild(document.createTextNode('Recap: this part builds on two lessons from Part 6 — '));
      p.recap.forEach(function (rid, i) { var x = C.byId[rid]; if (i) r.appendChild(document.createTextNode(' and ')); r.appendChild(link(x.file, x.title)); });
      r.appendChild(document.createTextNode('.'));
      top.insertAdjacentElement('afterend', r);
    } else {
      var rr = document.getElementById('lc-recap'); if (rr) top.insertAdjacentElement('afterend', rr);
    }
  }
  window.LEOAF_NEXT = function () {
    var n = C.neighbours(l, false).next;
    return n ? C.url(n.file) : C.url('course.html');
  };
  function initRfProgress() {
    if (!l.progressId || document.getElementById('completeBtn')) return;
    if (!document.getElementById('lc-complete-css')) {
      var st = document.createElement('style');
      st.id = 'lc-complete-css';
      st.textContent =
        '.complete-wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:22px 0;margin:40px 0 20px;border-block:1px solid var(--line,#D3CFC0)}' +
        '.complete-btn{font:600 12px/1 var(--sans,system-ui,sans-serif);letter-spacing:1px;text-transform:uppercase;background:var(--ink,#17232E);color:#fff;border:0;padding:13px 22px;cursor:pointer;transition:background .2s,opacity .2s}' +
        '.complete-btn:hover:not(:disabled){opacity:.9}' +
        '.complete-btn:disabled{opacity:.55;cursor:default}' +
        '.complete-btn.done{background:var(--green,#1D7A4C)}' +
        '.complete-msg{font:400 11px/1.6 var(--mono,ui-monospace,monospace);color:var(--brown,#5D534A)}';
      document.head.appendChild(st);
    }
    var wrap = el('div', 'complete-wrap'); wrap.id = 'lc-complete';
    var btn = el('button', 'complete-btn', 'MARK LESSON COMPLETE');
    btn.type = 'button'; btn.id = 'completeBtn'; btn.disabled = true;
    var msg = el('span', 'complete-msg', 'Checking status...');
    msg.id = 'completeMsg'; msg.setAttribute('aria-live', 'polite');
    wrap.appendChild(btn); wrap.appendChild(msg);
    var bottom = document.getElementById('lc-bottom');
    var main = document.querySelector('main');
    if (bottom && main && main.contains(bottom)) bottom.insertAdjacentElement('beforebegin', wrap);
    else if (main) main.appendChild(wrap);
    else if (bottom) bottom.insertAdjacentElement('beforebegin', wrap);
    else document.body.appendChild(wrap);

    var preview = location.protocol === 'file:' && new URLSearchParams(location.search).get('preview') === '1';
    if (preview) { msg.textContent = 'Preview mode — progress is not saved.'; return; }

    (async function () {
      try {
        if (!window.LEOAF_AUTH || typeof window.LEOAF_AUTH.progress !== 'function') throw new Error('Missing auth helper');
        if (!(await window.LEOAF_AUTH.progress())) {
          msg.textContent = 'Sign in to save your progress.';
          return;
        }
        if (typeof getMasteredSections !== 'function' || typeof upsertSection !== 'function') {
          throw new Error('Progress functions unavailable');
        }
        var mastered = await getMasteredSections();
        if (!Array.isArray(mastered)) throw new Error('Unexpected progress data');
        var done = mastered.indexOf(l.progressId) >= 0;
        function draw() {
          btn.classList.toggle('done', done);
          btn.textContent = done ? 'MARKED COMPLETE — CLICK TO UNDO' : 'MARK LESSON COMPLETE';
          msg.textContent = done ? 'Saved. Click again to undo.' : 'Not yet marked complete.';
        }
        draw();
        btn.disabled = false;
        btn.addEventListener('click', async function () {
          btn.disabled = true;
          msg.textContent = 'Saving...';
          try {
            if (await upsertSection(l.progressId, !done)) { done = !done; draw(); }
            else msg.textContent = 'Error saving. Try again.';
          } catch (e) {
            msg.textContent = 'Error saving. Try again.';
          } finally {
            btn.disabled = false;
          }
        });
      } catch (e) {
        console.error(e);
        msg.textContent = 'Progress unavailable — lesson remains readable.';
      }
    })();
  }
  function pad2(n) { n = String(n); return n.length < 2 ? '0' + n : n; }
  function setEyebrow() {
    var text = 'PART ' + l.part + ' · LESSON ' + pad2(l.x) + ' OF ' + l.y;
    var tag = document.querySelector('.lesson-tag');
    if (!tag) {
      var eb = document.querySelector('.lesson-head .eyebrow, main .eyebrow, .eyebrow');
      if (eb && !eb.closest('.toc')) tag = eb;
    }
    if (!tag) {
      var h1 = document.querySelector('h1');
      if (!h1) return;
      tag = document.createElement('div');
      tag.className = 'lesson-tag';
      h1.parentNode.insertBefore(tag, h1);
    }
    tag.classList.add('leoaf-eyebrow');
    tag.textContent = text;
  }

  function lessonHeader() {
    if (!document.body || !document.body.dataset.leoafLesson) return;
    if (document.querySelector('header.masthead.short-header')) return;
    var rootUrl = (function () {
      var sc = document.querySelector('script[src*="course-nav.js"]');
      return sc && sc.src ? new URL('.', sc.src) : new URL('.', location.href);
    })();
    function href(file) { return new URL(file, rootUrl).href; }

    if (!document.querySelector('link[href*="site-header.css"]')) {
      var css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = href('site-header.css');
      document.head.appendChild(css);
    }
    if (!document.querySelector('link[href*="lesson-look.css"]')) {
      var look = document.createElement('link');
      look.rel = 'stylesheet';
      look.href = href('lesson-look.css');
      document.head.appendChild(look);
    }
    if (!document.getElementById('leoaf-lesson-chrome-css')) {
      var st = document.createElement('style');
      st.id = 'leoaf-lesson-chrome-css';
      st.textContent = [
        ':root{--paper:#f4f4f1;--paper-2:#e9e9e4;--ink:#141414;--ink-2:#3d3d3d;--hair:#c9c9c2;--red:#ff004f;--body:"Source Sans 3",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;--type:"Special Elite","Courier New",monospace}',
        'body > header:not(.masthead), body > .breadcrumb, .posbar, #lc-top{display:none!important}',
        '.leoaf-lesson-nav{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px;margin:14px 0 8px;padding:8px 0;border-top:1px solid #c9c9c2;border-bottom:1px solid #c9c9c2;color:#141414;font:600 14px/1.35 "Source Sans 3",system-ui,sans-serif}',
        '.leoaf-lesson-nav .lln-pos{font:400 13px/1.3 "Special Elite","Courier New",monospace;color:#3d3d3d}',
        '.leoaf-lesson-nav .lln-links{display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}',
        '.leoaf-lesson-nav a{display:inline-flex;align-items:center;min-height:36px;padding:4px 10px;border:2px solid #141414;background:#f4f4f1;color:#141414;text-decoration:none;font:700 13px/1.2 "Source Sans 3",system-ui,sans-serif}',
        '.leoaf-lesson-nav a:hover{background:#141414;color:#f4f4f1}',
        '.leoaf-lesson-nav a:focus-visible{outline:3px solid #006b88;outline-offset:2px}'
      ].join('\n');
      document.head.appendChild(st);
    }

    var bolt = '<svg aria-hidden="true" class="logo-bolt" focusable="false" viewBox="0 0 100 220"><defs><clipPath id="boltTop"><rect height="120" width="130" x="-10" y="-10"></rect></clipPath><clipPath id="boltBot"><rect height="130" width="130" x="-10" y="110"></rect></clipPath></defs><polygon class="mis-b" fill="#00d9ff" points="70,0 30,110 65,110 40,220 100,95 60,95"></polygon><polygon clip-path="url(#boltTop)" fill="#ff004f" points="70,0 30,110 65,110 40,220 100,95 60,95"></polygon><polygon clip-path="url(#boltBot)" fill="#00d9ff" points="70,0 30,110 65,110 40,220 100,95 60,95"></polygon><polygon fill="none" points="70,0 30,110 65,110 40,220 100,95 60,95" stroke="#141414" stroke-linejoin="miter" stroke-width="5"></polygon></svg>';
    var header = document.createElement('header');
    header.className = 'masthead short-header';
    header.innerHTML = '<div class="wrap"><a aria-label="LEOAF, LEO Architecture Fundamentals, home" class="logo" href="' + href('index.html') + '">' + bolt + '<span class="logo-lockup"><span class="logo-word">LEO<span>AF</span></span><span class="logo-expansion">LEO Architecture Fundamentals</span></span></a><nav aria-label="Site"><a class="header-btn" href="' + href('index.html?overview=1') + '">HOME</a><a class="header-btn" href="' + href('dashboard.html') + '">DASHBOARD</a><a class="header-btn" href="' + href('index.html?overview=1') + '" data-back>BACK</a></nav></div>';

    var old = document.querySelector('body > header');
    if (old) old.parentNode.insertBefore(header, old);
    else document.body.insertBefore(header, document.body.firstChild);

    var back = header.querySelector('[data-back]');
    back.addEventListener('click', function (e) {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var previous = null;
      try { previous = document.referrer ? new URL(document.referrer) : null; } catch (err) {}
      if (previous && previous.origin === location.origin && history.length > 1) history.back();
      else location.href = href('index.html?overview=1');
    });

    setEyebrow();
    document.querySelectorAll('table').forEach(function (t) {
      if (t.closest('.leoaf-table-scroll') || t.closest('header')) return;
      var w = document.createElement('div');
      w.className = 'leoaf-table-scroll';
      t.parentNode.insertBefore(w, t);
      w.appendChild(t);
    });

    var h1 = document.querySelector('h1');
    if (false && h1 && !document.getElementById('leoaf-lesson-nav-top')) {
      var n = C.neighbours(l, false);
      var box = document.createElement('nav');
      box.className = 'leoaf-lesson-nav';
      box.id = 'leoaf-lesson-nav-top';
      box.setAttribute('aria-label', 'Lesson position');
      var pos = document.createElement('span');
      pos.className = 'lln-pos';
      pos.textContent = 'Part ' + l.part + ', lesson ' + l.x + ' of ' + l.y + ' — ' + p.name;
      box.appendChild(pos);
      var links = document.createElement('span');
      links.className = 'lln-links';
      function add(target, label) {
        var a = document.createElement('a');
        a.href = target ? C.url(target.file) : C.url('course.html#part-' + l.part);
        a.textContent = label;
        links.appendChild(a);
      }
      if (n.prev) add(n.prev, '← Previous');
      else add(null, 'Course index');
      if (n.next) add(n.next, 'Next →');
      box.appendChild(links);
      var after = h1.nextElementSibling;
      if (after && after.classList && after.classList.contains('lfw')) after = after.nextElementSibling;
      if (after) h1.parentNode.insertBefore(box, after);
      else h1.parentNode.appendChild(box);
    }
  }

  render();
  lessonHeader();
  initRfProgress();
  window.addEventListener('pageshow', function (e) { if (e.persisted) render(); });
  function placeLessonNav() {
    var nav = document.getElementById('leoaf-lesson-nav-top');
    var h1 = document.querySelector('h1');
    if (!nav || !h1) return;
    var forum = h1.nextElementSibling;
    if (forum && forum.classList && forum.classList.contains('lfw') && forum.nextElementSibling !== nav) {
      forum.parentNode.insertBefore(nav, forum.nextSibling);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(placeLessonNav, 0); });
  else setTimeout(placeLessonNav, 0);
  window.addEventListener('load', placeLessonNav);
})();
