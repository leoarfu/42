// Course index. Reads progress only; completion is marked inside each lesson.
(function () {
  var C = window.LEOAF_COURSE;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return String(n).padStart(2, '0'); }
  var mastered = null;
  var QUIZZES = { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true };
  var LOCK = '<svg class="lock" viewBox="0 0 16 16" role="img" aria-label="Sign-in required"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';

  function render() {
    document.getElementById('summary').textContent = 'One course in ' + C.parts.length + ' parts and ' + C.all.length + ' lessons, in the order to take them. A lock marks a lesson that needs sign-in.';
    document.getElementById('toc').innerHTML = C.parts.map(function (p) {
      return '<li><a href="#part-' + p.n + '"><b>' + pad(p.n) + '</b><span>' + esc(p.name) + '</span></a></li>';
    }).join('');

    document.getElementById('parts').innerHTML = C.parts.map(function (p) {
      var items = p.items;
      var tracked = items.filter(function (l) { return l.progressId; });
      var done = mastered ? tracked.filter(function (l) { return mastered.has(l.progressId); }).length : 0;
      var html = '<section class="part" id="part-' + p.n + '" aria-labelledby="h-' + p.n + '"><div>' +
        '<div class="part-meta"><span>Part ' + pad(p.n) + ' / ' + pad(C.parts.length) + '</span></div>' +
        '<h2 id="h-' + p.n + '">' + p.n + '. ' + esc(p.name) + '</h2>' +
        '<p class="purpose">' + esc(p.purpose) + '</p>' +
        '<p class="prereq"><strong>Before this part:</strong> ' + esc(p.prereq) + '</p>' +
        '<p class="count">' + items.length + (items.length === 1 ? ' lesson' : ' lessons') + (mastered && tracked.length ? ' · ' + done + ' of ' + tracked.length + (tracked.length === items.length ? ' lessons complete' : ' tracked lessons complete') : '') + '</p>';
      if (p.recap && p.recap.length) {
        html += '<p class="recap"><strong>Recap:</strong> revisit ' + p.recap.map(function (id) {
          var x = C.byId[id]; return '<a href="' + esc(x.file) + '">' + esc(x.title) + '</a>';
        }).join(' and ') + ', both from Part ' + C.byId[p.recap[0]].part + '.</p>';
      }
      html += '</div><div>';
      if (items.length) {
        html += '<ol class="lessons">' + items.map(function (l) {
          var tags = '';
          if (l.id === C.all[0].id) tags += '<span class="tag start-tag">Start here</span>';
          if (!l.open) tags += LOCK;
          if (mastered && l.progressId && mastered.has(l.progressId)) tags += '<span class="tag done">✓ Complete</span>';
          return '<li data-lesson="' + esc(l.id) + '"><a href="' + esc(l.file) + '"><span class="num">' + pad(l.x) + '</span><span class="name">' + esc(l.title) +
            '</span><span class="tags">' + tags + '</span></a></li>';
        }).join('') + '</ol>';
      }
      if (p.planned.length) {
        html += '<ul class="planned" aria-label="Planned lessons">' + p.planned.map(function (t) {
          return '<li><span>' + esc(t) + '</span><span class="tag">Planned</span></li>';
        }).join('') + '</ul>';
      }
      // End-of-part quiz: every part has a quiz page. Not a lesson.
      if (QUIZZES[p.n]) {
        var passed = mastered && mastered.has('quiz-part-' + p.n);
        html += '<p class="part-quiz"><a href="quiz/part-' + p.n + '.html">End-of-part quiz: Part ' + p.n + ' →</a>' +
          '<span class="part-quiz-note">Optional · 10 questions · pass mark 7</span>' +
          (passed ? '<span class="tag done">✓ Passed</span>' : '') + '</p>';
      }
      return html + '</div></section>';
    }).join('');

    var start = document.getElementById('start'), note = document.getElementById('start-note');
    start.href = C.all[0].file;
    start.textContent = 'Start here: ' + C.all[0].title + ' →';
    note.innerHTML = 'Or try the other lesson open without sign-in: ' + C.all.filter(function (l) { return l.open && l !== C.all[0]; }).map(function (l) {
      return '<a href="' + esc(l.file) + '">' + esc(l.title) + '</a>';
    }).join(', ') + '.';

    var box = document.getElementById('progress');
    if (mastered) {
      var list = C.all;
      var tr = list.filter(function (l) { return l.progressId; });
      var d = tr.filter(function (l) { return mastered.has(l.progressId); }).length;
      var missing = list.length - tr.length;
      var pct = tr.length ? Math.round(100 * d / tr.length) : 0;
      box.innerHTML = d + ' of ' + tr.length + (missing ? ' tracked lessons complete' : ' lessons complete') +
        (missing ? '<br>' + missing + ' lesson' + (missing === 1 ? ' has' : 's have') + ' no completion tracking and ' + (missing === 1 ? 'is' : 'are') + ' not counted.' : '') +
        '<div class="meter" role="img" aria-label="' + pct + '% complete"><i style="width:' + pct + '%"></i></div>';
      var resume = list.find(function (l) { return l.progressId && !mastered.has(l.progressId); });
      if (d > 0 && resume) note.innerHTML += '<br><a href="' + esc(resume.file) + '">Continue with: ' + esc(resume.title) + ' →</a>';
    }
  }

  render();
  if (location.hash) { var target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView({ behavior: 'instant' }); }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script'); s.src = src; s.onload = resolve;
      s.onerror = function () { reject(new Error('Cannot load ' + src)); };
      document.head.appendChild(s);
    });
  }
  async function progress() {
    var box = document.getElementById('progress');
    try {
      var work = (async function () {
        await loadScript('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
        await loadScript('supabase.js');
        await loadScript('user_progress.js');
        var r = await client.auth.getSession();
        if (r.error) throw r.error;
        if (!r.data.session) return null;
        return await getMasteredSections();
      })();
      var timeout = new Promise(function (_, reject) { setTimeout(function () { reject(new Error('timeout')); }, 10000); });
      var result = await Promise.race([work, timeout]);
      if (result === null) {
        box.innerHTML = '<a href="index.html?overview=1&amp;return=course.html">Blast-off</a> to see and save your progress.';
        return;
      }
      if (!Array.isArray(result)) throw new Error('Unexpected progress data');
      mastered = new Set(result);
      render();
    } catch (e) {
      box.textContent = 'Progress is unavailable right now. You can still read the course list.';
    }
  }
  progress();
})();
