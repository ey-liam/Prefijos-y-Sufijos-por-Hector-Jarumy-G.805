/* =====================================================================
   enhance.js — mejoras progresivas, animaciones y estabilidad.
   No reemplaza app.js; solo añade comportamiento de forma defensiva.
   ===================================================================== */
(function () {
  'use strict';

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) { reduceMotion = false; }

  document.documentElement.classList.add('js');

  /* ---------- Estabilidad: captura de errores sin romper la UI ---------- */
  window.addEventListener('error', function (ev) {
    try { console.error('[app]', ev.message || ev.error || ev); } catch (_) {}
  });
  window.addEventListener('unhandledrejection', function (ev) {
    try { console.error('[app] promesa rechazada', ev.reason); } catch (_) {}
    // No re-lanzar: evita que una promesa rota rompa el resto de la página.
    if (ev && typeof ev.preventDefault === 'function') ev.preventDefault();
  });

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }


  /* ---------- Accesibilidad: nombres accesibles y etiquetas ---------- */
  function humanize(key) {
    if (!key) return '';
    return key.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[-_]/g, ' ').replace(/\b(text|btn|label|key)\b/gi, '').trim();
  }

  function labelControls(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var fields = scope.querySelectorAll('input, textarea, select');
    Array.prototype.forEach.call(fields, function (el) {
      if (el.type === 'hidden') return;
      var hasName = (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title'));
      var hasLabel = el.labels && el.labels.length > 0;
      if (hasName || hasLabel) return;
      var label = '';
      if (el.id) {
        var forLabel = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(el.id) : el.id) + '"]');
        if (forLabel) label = (forLabel.textContent || '').trim();
      }
      if (!label && el.closest) {
        var wrap = el.closest('label');
        if (wrap) label = (wrap.textContent || '').trim();
      }
      if (!label) label = el.getAttribute('placeholder') || '';
      if (!label) label = humanize(el.getAttribute('data-editable-key') || el.getAttribute('data-role') || el.name || el.id);
      if (!label) label = el.type === 'file' ? 'Subir archivo' : (el.tagName === 'SELECT' ? 'Seleccionar' : 'Campo');
      try { el.setAttribute('aria-label', label.replace(/\s+/g, ' ').trim()); } catch (_) {}
    });
  }

  function ensureButtonNames(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var buttons = scope.querySelectorAll('button, [role="button"]');
    Array.prototype.forEach.call(buttons, function (btn) {
      var name = (btn.getAttribute('aria-label') || btn.getAttribute('title') || (btn.textContent || '').trim());
      if (name) return;
      var img = btn.querySelector('img[alt], svg title');
      if (img && (img.getAttribute('alt') || (img.textContent || '').trim())) return;
      var hint = humanize(btn.getAttribute('data-editable-key') || btn.id || btn.getAttribute('data-label') || btn.getAttribute('onclick') || '');
      var label = hint || (btn.querySelector('svg') ? 'Acción' : 'Botón');
      try { btn.setAttribute('aria-label', label); } catch (_) {}
    });
  }

  /* ---------- Scroll reveal con IntersectionObserver ---------- */
  var revealObserver = null;
  function observeReveal(el) {
    if (!el || el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add('is-visible');
  }

  function scanReveal(root) {
    if (reduceMotion) { /* sin animación: mostrar todo */ }
    var scope = root && root.querySelectorAll ? root : document;
    labelControls(scope);
    ensureButtonNames(scope);
    var nodes = scope.querySelectorAll('.surface-card');
    Array.prototype.forEach.call(nodes, function (node, i) {
      if (node.classList.contains('reveal')) return;
      node.style.setProperty('--reveal-delay', Math.min(i * 45, 220) + 'ms');
      observeReveal(node);
    });
  }

  /* ---------- Scroll progress + back-to-top ---------- */
  function injectChrome() {
    if (!document.getElementById('scrollProgress')) {
      var bar = document.createElement('div');
      bar.id = 'scrollProgress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }
    if (!document.getElementById('backToTop')) {
      var btn = document.createElement('button');
      btn.id = 'backToTop';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Volver arriba');
      btn.innerHTML =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 19V5M5 12l7-7 7 7"/></svg>';
      btn.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); }
        catch (_) { window.scrollTo(0, 0); }
      });
      document.body.appendChild(btn);
    }
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var doc = document.documentElement;
      var scrollTop = window.pageYOffset || doc.scrollTop || 0;
      var height = (doc.scrollHeight - window.innerHeight) || 1;
      var progress = Math.min(Math.max(scrollTop / height, 0), 1);
      var bar = document.getElementById('scrollProgress');
      if (bar) bar.style.transform = 'scaleX(' + progress + ')';
      var btn = document.getElementById('backToTop');
      if (btn) btn.classList.toggle('is-visible', scrollTop > 480);
      ticking = false;
    });
  }

  /* ---------- Ripple en botones ---------- */
  function addRipple(btn, ev) {
    if (reduceMotion) return;
    try {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var span = document.createElement('span');
      span.className = 'ripple';
      var x = (ev.clientX != null ? ev.clientX - rect.left : rect.width / 2) - size / 2;
      var y = (ev.clientY != null ? ev.clientY - rect.top : rect.height / 2) - size / 2;
      span.style.width = span.style.height = size + 'px';
      span.style.left = x + 'px';
      span.style.top = y + 'px';
      btn.appendChild(span);
      span.addEventListener('animationend', function () { span.remove(); });
      setTimeout(function () { if (span.parentNode) span.remove(); }, 800);
    } catch (_) {}
  }

  /* ---------- Teclado accesible para role=button no nativos ---------- */
  function onKeydown(ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ' && ev.key !== 'Spacebar') return;
    var t = ev.target;
    if (!t || !t.getAttribute) return;
    if (t.getAttribute('role') === 'button' && t.tagName !== 'BUTTON' && t.tagName !== 'A') {
      ev.preventDefault();
      t.click();
    }
  }

  /* ---------- Re-escanear tras cambios de DOM de app.js ---------- */
  var scanTimer = null;
  function scheduleScan(root) {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(function () { scanReveal(root || document); }, 60);
  }

  ready(function () {
    try {
      if ('IntersectionObserver' in window && !reduceMotion) {
        revealObserver = new IntersectionObserver(function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
      }

      injectChrome();
      scanReveal(document);
      onScroll();

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      document.addEventListener('keydown', onKeydown);

      // Ripple + clase para botones (delegación)
      document.addEventListener('click', function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('button, .btn-accent, .btn-primary-dark') : null;
        if (!btn || btn.disabled) return;
        btn.classList.add('btn-ripple');
        addRipple(btn, ev);
      }, { passive: true });

      // Observa re-renderizados de app.js (innerHTML) para re-animar nuevas tarjetas
      if ('MutationObserver' in window) {
        var mo = new MutationObserver(function (muts) {
          for (var i = 0; i < muts.length; i++) {
            if (muts[i].addedNodes && muts[i].addedNodes.length) { scheduleScan(document); return; }
          }
        });
        mo.observe(document.body, { childList: true, subtree: true });
      }

      // Si la preferencia de movimiento cambia en vivo
      try {
        var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        var onMq = function (e) { reduceMotion = e.matches; };
        if (mq.addEventListener) mq.addEventListener('change', onMq);
        else if (mq.addListener) mq.addListener(onMq);
      } catch (_) {}
    } catch (e) {
      try { console.error('[enhance] init', e); } catch (_) {}
    }
  });
})();
