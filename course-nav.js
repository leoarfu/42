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
  render();
  window.addEventListener('pageshow', function (e) { if (e.persisted) render(); });
})();
