(function () {
  'use strict';
  const current = document.currentScript;
  const scriptUrl = new URL(current.src, location.href);
  const root = new URL('./', scriptUrl);
  const file = current.getAttribute('data-file');
  const localPreview = location.protocol === 'file:' &&
    new URLSearchParams(location.search).get('preview') === '1';
  let notice = null, state = 'checking', message = '', settled = false;
  let timer;
  const inertElements = [];

  function setInert(locked) {
    if (!document.body) return;
    if (locked) {
      Array.from(document.body.children).forEach(el => {
        if (el.id !== 'leoaf-auth-notice' && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE' && !el.inert) {
          el.inert = true;
          inertElements.push(el);
        }
      });
    } else {
      inertElements.splice(0).forEach(el => { el.inert = false; });
    }
  }

  function render() {
    if (!document.body) return;
    if (state === 'allowed') {
      if (notice) { notice.remove(); notice = null; }
      setInert(false);
      document.documentElement.classList.remove('leoaf-locked');
      document.documentElement.setAttribute('data-leoaf-auth', 'allowed');
      return;
    }
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'leoaf-auth-notice';
      notice.setAttribute('role', 'status');
      notice.setAttribute('aria-live', 'polite');
      document.body.appendChild(notice);
    }
    notice.replaceChildren();
    const title = document.createElement('h1');
    title.textContent = state === 'error' ? 'Unable to check your sign-in' : 'LEOAF';
    const p = document.createElement('p');
    p.textContent = message;
    notice.append(title, p);
    if (state === 'error') {
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Try again';
      retry.addEventListener('click', () => location.reload());
      notice.appendChild(retry);
    }
    const back = document.createElement('a');
    back.href = new URL('course.html', root).href;
    back.textContent = 'Back to the course';
    notice.appendChild(back);
    setInert(true);
    document.documentElement.setAttribute('data-leoaf-auth', state);
  }

  function show(next, text) {
    state = next;
    message = text;
    document.documentElement.classList.add('leoaf-locked');
    render();
  }

  function load(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Could not load the sign-in service'));
      document.head.appendChild(s);
    });
  }

  let libraries = null;
  function ensureLibraries() {
    if (!libraries) {
      libraries = (async () => {
        if (!window.supabase) await load('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2');
        if (typeof client === 'undefined' || !client) await load(new URL('supabase.js', root).href);
        if (typeof client === 'undefined' || !client || !client.auth) throw new Error('Sign-in service unavailable');
        return client;
      })();
    }
    return libraries;
  }

  function loginUrl() {
    const u = new URL('index.html', root);
    u.searchParams.set('return', file + location.search + location.hash);
    return u.href;
  }

  state = 'checking';
  message = 'Checking your sign-in…';
  if (localPreview) {
    state = 'allowed';
    render();
  } else {
    document.documentElement.classList.add('leoaf-locked');
  }

  let resolveReady;
  const ready = new Promise(resolve => { resolveReady = resolve; });

  async function check() {
    if (localPreview) {
      settled = true;
      resolveReady(true);
      return;
    }
    timer = setTimeout(() => fail(), 12000);
    try {
      const c = await ensureLibraries();
      const result = await c.auth.getSession();
      if (result.error) throw result.error;
      if (settled) return;
      clearTimeout(timer);
      settled = true;
      if (!result.data || !result.data.session) {
        show('redirecting', 'Blast-off to continue to this page. Redirecting you to sign-in…');
        resolveReady(false);
        location.replace(loginUrl());
        return;
      }
      show('allowed', '');
      resolveReady(true);
      if (c.auth.onAuthStateChange) {
        c.auth.onAuthStateChange((event, session) => {
          if (event === 'SIGNED_OUT' && !session) {
            setTimeout(() => {
              show('redirecting', 'You have signed out. Redirecting you to sign-in…');
              location.replace(loginUrl());
            }, 0);
          }
        });
      }
    } catch (e) {
      fail();
    }
  }

  function fail() {
    if (settled) return;
    clearTimeout(timer);
    settled = true;
    show('error', 'The sign-in service could not be loaded or did not respond. This page remains closed. Check your connection and try again.');
    resolveReady(false);
  }

  window.LEOAF_AUTH = {
    ready,
    preview: localPreview,
    async progress() {
      const ok = await ready;
      if (!ok || localPreview) return false;
      if (typeof getMasteredSections !== 'function') {
        await load(new URL('user_progress.js', root).href);
      }
      return true;
    }
  };

  function domReady() {
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', domReady);
  else setTimeout(domReady, 0);

  window.addEventListener('pageshow', async event => {
    if (!event.persisted || localPreview) return;
    show('checking', 'Checking your sign-in…');
    try {
      const c = await ensureLibraries();
      const result = await c.auth.getSession();
      if (result.error) throw result.error;
      if (!result.data || !result.data.session) {
        show('redirecting', 'Blast-off to continue to this page. Redirecting you to sign-in…');
        location.replace(loginUrl());
      } else show('allowed', '');
    } catch (e) {
      show('error', 'The sign-in service could not be loaded or did not respond. This page remains closed. Check your connection and try again.');
    }
  });

  check();
})();
