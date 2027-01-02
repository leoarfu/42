// LEOAF end-of-part quiz. One shared script for every quiz/part-N.html page.
// Questions come from quiz-data.js. Pass = 7/10. A pass is saved as quiz-part-N in user_progress.
// Best score, attempts and missed questions stay in this browser (localStorage).
(function () {
  'use strict';
  var part = document.body.getAttribute('data-quiz-part');
  var Q = window.LEOAF_QUIZZES && window.LEOAF_QUIZZES[part];
  var C = window.LEOAF_COURSE;
  var app = document.getElementById('quiz-app');
  if (!app) return;
  if (!Q) { app.textContent = 'This quiz is not available yet.'; return; }
  var KEY = 'leoaf-quiz-part-' + part;
  var PID = 'quiz-part-' + part;
  var PASS = Q.pass || 7;
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function lesson(id) { return C && C.byId[id] ? C.byId[id] : null; }
  function lessonHref(id) { var l = lesson(id); return l ? C.url(l.file) : C.url('course.html#part-' + part); }
  function lessonName(id) { var l = lesson(id); return l ? l.title : id; }
  function readStore() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && typeof v === 'object' ? v : null; } catch (e) { return null; }
  }
  function writeStore(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }

  var run = null; // {order:[{q, opts:[original indexes]}], i, score, missed:[], results:[]}

  function startScreen() {
    run = null;
    app.textContent = '';
    var s = readStore();
    var card = el('section', 'content-block qz-start');
    card.appendChild(el('div', 'tl-kicker', 'BEFORE YOU START'));
    card.appendChild(el('h2', null, 'How this quiz works'));
    var ul = el('ul', 'qz-rules');
    [
      Q.questions.length + ' questions from across Part ' + part + ', in lesson order on the first try.',
      'Pick one answer, then press Check. You see the right answer and a short explanation, with a link to the lesson.',
      'One question is a small calculation. Work it out, open "Show working", then mark yourself.',
      'You pass with ' + PASS + ' out of ' + Q.questions.length + '. The quiz is optional.',
      'You can retake it as often as you like. A retake shuffles the questions and the answers. Your best score is kept.'
    ].forEach(function (t) { ul.appendChild(el('li', null, t)); });
    card.appendChild(ul);
    if (s && s.attempts) {
      var p = el('p', 'qz-prev');
      p.textContent = 'On this device: best ' + s.best + '/' + Q.questions.length + ' · ' + s.attempts + (s.attempts === 1 ? ' attempt' : ' attempts') + (s.passed ? ' · passed' : '') + (s.date ? ' · last try ' + fmtDate(s.date) : '');
      card.appendChild(p);
    }
    var b = el('button', 'qz-btn qz-primary', s && s.attempts ? 'Retake the quiz' : 'Start the quiz');
    b.type = 'button';
    b.addEventListener('click', startRun);
    card.appendChild(b);
    app.appendChild(card);
    b.focus({ preventScroll: true });
  }

  function startRun() {
    var first = !(readStore() && readStore().attempts);
    var qs = Q.questions.map(function (q) {
      var opts = q.type === 'mcq' ? q.options.map(function (_, i) { return i; }) : [];
      return { q: q, opts: first ? opts : shuffle(opts) };
    });
    if (!first) qs = shuffle(qs);
    run = { order: qs, i: 0, score: 0, missed: [], results: [] };
    showQuestion();
  }

  function progress() {
    var p = el('p', 'qz-progress', 'Question ' + (run.i + 1) + ' of ' + run.order.length + ' · Score so far ' + run.score);
    return p;
  }

  function lessonLine(q) {
    var p = el('p', 'qz-lesson');
    p.appendChild(document.createTextNode('From lesson: '));
    var a = el('a', null, lessonName(q.lesson));
    a.href = lessonHref(q.lesson);
    p.appendChild(a);
    if (q.source) {
      p.appendChild(document.createTextNode(' · Source: '));
      var s = el('a', null, q.source.text);
      s.href = q.source.url;
      p.appendChild(s);
    }
    return p;
  }

  function nextButton(card) {
    var last = run.i === run.order.length - 1;
    var b = el('button', 'qz-btn qz-primary', last ? 'See my result' : 'Next question');
    b.type = 'button';
    b.addEventListener('click', function () {
      if (last) finish(); else { run.i++; showQuestion(); }
    });
    card.appendChild(b);
    b.focus({ preventScroll: true });
    b.scrollIntoView({ block: 'nearest' });
  }

  function showQuestion() {
    app.textContent = '';
    var item = run.order[run.i], q = item.q;
    var card = el('section', 'content-block qz-card');
    card.appendChild(progress());
    var h = el('h2', 'qz-question');
    h.appendChild(el('span', 'qz-num', (q.type === 'calc' ? 'Calculation. ' : '')));
    h.appendChild(document.createTextNode(q.q));
    card.appendChild(h);

    if (q.type === 'mcq') {
      var chosen = null;
      var opts = el('div', 'quiz-options qz-options');
      opts.setAttribute('role', 'group');
      opts.setAttribute('aria-label', 'Answers');
      var buttons = item.opts.map(function (orig, k) {
        var b = el('button', 'quiz-opt');
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.appendChild(el('span', 'qz-letter', LETTERS[k] + '. '));
        b.appendChild(document.createTextNode(q.options[orig]));
        b.addEventListener('click', function () {
          chosen = orig;
          buttons.forEach(function (x) { x.classList.remove('chosen'); x.setAttribute('aria-pressed', 'false'); });
          b.classList.add('chosen');
          b.setAttribute('aria-pressed', 'true');
          check.disabled = false;
        });
        opts.appendChild(b);
        return b;
      });
      card.appendChild(opts);
      var check = el('button', 'qz-btn qz-primary', 'Check');
      check.type = 'button';
      check.disabled = true;
      card.appendChild(check);
      var fb = el('div', 'quiz-feedback qz-feedback');
      fb.setAttribute('aria-live', 'polite');
      card.appendChild(fb);
      check.addEventListener('click', function () {
        if (chosen == null) return;
        var ok = chosen === q.correct;
        buttons.forEach(function (b, k) {
          b.disabled = true;
          var orig = item.opts[k];
          if (orig === q.correct) b.classList.add('correct');
          else if (orig === chosen) b.classList.add('wrong');
        });
        check.remove();
        record(q, ok);
        fb.classList.add(ok ? 'is-right' : 'is-wrong');
        fb.appendChild(el('p', 'qz-verdict', ok ? 'Correct.' : 'Not quite. The right answer is ' + LETTERS[item.opts.indexOf(q.correct)] + ': ' + q.options[q.correct]));
        fb.appendChild(el('p', null, q.explanation));
        fb.appendChild(lessonLine(q));
        nextButton(card);
      });
    } else {
      card.appendChild(el('p', 'qz-hint', 'Work it out on paper or in your head, then open the working and mark yourself.'));
      var d = el('details', 'qz-working');
      d.appendChild(el('summary', null, 'Show working'));
      var ol = el('ol');
      q.working.forEach(function (w) { ol.appendChild(el('li', null, w)); });
      d.appendChild(ol);
      d.appendChild(el('p', 'qz-answer', 'Answer: ' + q.answer));
      card.appendChild(d);
      var row = el('div', 'qz-self');
      var yes = el('button', 'qz-btn', 'I got it');
      var no = el('button', 'qz-btn', 'I missed it');
      yes.type = no.type = 'button';
      row.appendChild(yes); row.appendChild(no);
      card.appendChild(row);
      var fb2 = el('div', 'quiz-feedback qz-feedback');
      fb2.setAttribute('aria-live', 'polite');
      card.appendChild(fb2);
      function mark(ok) {
        d.open = true;
        yes.disabled = no.disabled = true;
        (ok ? yes : no).classList.add(ok ? 'is-right' : 'is-wrong');
        record(q, ok);
        fb2.classList.add(ok ? 'is-right' : 'is-wrong');
        fb2.appendChild(el('p', 'qz-verdict', ok ? 'Marked as correct.' : 'Marked as missed.'));
        fb2.appendChild(el('p', null, q.explanation));
        fb2.appendChild(lessonLine(q));
        nextButton(card);
      }
      yes.addEventListener('click', function () { mark(true); });
      no.addEventListener('click', function () { mark(false); });
    }
    app.appendChild(card);
    card.scrollIntoView({ block: 'start' });
  }

  function record(q, ok) {
    if (ok) run.score++; else if (run.missed.indexOf(q.id) < 0) run.missed.push(q.id);
    run.results.push({ id: q.id, ok: ok });
  }

  function finish() {
    var total = run.order.length;
    var score = run.score;
    var passed = score >= PASS;
    var s = readStore() || { best: 0, attempts: 0, passed: false, missed: [] };
    s.attempts = (s.attempts || 0) + 1;
    s.best = Math.max(s.best || 0, score);
    s.last = score;
    s.passed = !!s.passed || passed;
    s.missed = run.missed.slice();
    s.date = new Date().toISOString();
    writeStore(s);

    app.textContent = '';
    var card = el('section', 'content-block qz-result ' + (passed ? 'is-pass' : 'is-fail'));
    card.appendChild(el('div', 'tl-kicker', 'YOUR RESULT'));
    card.appendChild(el('h2', null, score + ' out of ' + total));
    card.appendChild(el('p', 'qz-verdict', passed ? 'Passed. Well done.' : 'Not passed yet. You need ' + PASS + ' out of ' + total + ' to pass.'));
    var best = el('p', 'qz-best', 'Best score on this device: ' + s.best + '/' + total + ' · Attempts: ' + s.attempts + (s.passed && !passed ? ' · You passed on an earlier try, and that pass stays.' : ''));
    card.appendChild(best);
    var saved = el('p', 'qz-saved');
    saved.setAttribute('aria-live', 'polite');
    card.appendChild(saved);
    if (passed) {
      saved.textContent = 'Saving your pass…';
      savePass(saved);
    } else {
      saved.textContent = 'Your best score is kept in this browser.';
    }

    if (!passed) {
      var lessons = [];
      run.missed.forEach(function (id) {
        var q = Q.questions.filter(function (x) { return x.id === id; })[0];
        if (q && lessons.indexOf(q.lesson) < 0) lessons.push(q.lesson);
      });
      if (C) lessons.sort(function (a, b) { return C.all.indexOf(C.byId[a]) - C.all.indexOf(C.byId[b]); });
      if (lessons.length) {
        var box = el('div', 'qz-reread');
        box.appendChild(el('h3', null, 'Lessons to reread'));
        var ul = el('ul');
        lessons.forEach(function (id) {
          var li = el('li'), a = el('a', null, lessonName(id));
          a.href = lessonHref(id);
          li.appendChild(a); ul.appendChild(li);
        });
        box.appendChild(ul);
        card.appendChild(box);
      }
    }

    var rev = el('details', 'qz-review');
    rev.appendChild(el('summary', null, 'See all questions and explanations'));
    run.order.forEach(function (item, k) {
      var q = item.q;
      var r = run.results.filter(function (x) { return x.id === q.id; })[0];
      var d = el('div', 'tl-q');
      d.appendChild(el('p', null, (k + 1) + '. ' + q.q));
      var ans = q.type === 'mcq' ? q.options[q.correct] : q.answer;
      d.appendChild(el('p', 'qz-review-ans', (r && r.ok ? '✓ ' : '✗ ') + 'Answer: ' + ans + '. ' + q.explanation));
      d.appendChild(lessonLine(q));
      rev.appendChild(d);
    });
    card.appendChild(rev);

    var row = el('div', 'qz-actions');
    var again = el('button', 'qz-btn qz-primary', 'Retake the quiz (shuffled)');
    again.type = 'button';
    again.addEventListener('click', startRun);
    row.appendChild(again);
    var idx = el('a', 'qz-btn', 'Course index: Part ' + part);
    idx.href = C.url('course.html#part-' + part);
    row.appendChild(idx);
    if (Q.next) {
      var nx = el('a', 'qz-btn', 'Next: Part ' + Q.next.part + ', ' + Q.next.title + ' →');
      nx.href = C.url(Q.next.file);
      row.appendChild(nx);
    }
    card.appendChild(row);
    app.appendChild(card);
    card.scrollIntoView({ block: 'start' });
  }

  async function savePass(node) {
    try {
      if (window.LEOAF_AUTH && window.LEOAF_AUTH.ready) await window.LEOAF_AUTH.ready;
      if (typeof upsertSection !== 'function') throw new Error('no progress');
      var ok = await upsertSection(PID, true);
      node.textContent = ok ? 'Pass saved to your account.' : 'Your pass is kept in this browser, but it could not be saved to your account. Try again later.';
    } catch (e) {
      node.textContent = 'Your pass is kept in this browser, but it could not be saved to your account.';
    }
  }

  function boot() {
    var go = function () { startScreen(); };
    if (window.LEOAF_AUTH && window.LEOAF_AUTH.ready) window.LEOAF_AUTH.ready.then(go, go);
    else go();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
