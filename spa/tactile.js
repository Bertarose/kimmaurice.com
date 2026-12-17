// Hors-cases : gestes tactiles (téléphone et tablette).
// - Menu et panneau Télécharger : glisser vers le haut ou sur le côté pour fermer; voile sombre derrière, qu'on touche ou glisse pour fermer.
// - Fenêtres (Trouver mon spa, Installer l'app, etc.) : glisser vers le bas pour fermer, ou toucher à l'extérieur.
// - Images du haut de l'accueil : glisser à gauche ou à droite pour changer d'image.
// Fichier public : aucun contenu de l'enquête ici.
(function () {
  'use strict';
  var tactile = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window;
  if (!tactile) return;
  var calme = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUREE = calme ? 0 : 180;

  var style = document.createElement('style');
  style.textContent =
    'a,button,label,summary,select{touch-action:manipulation}' +
    '.tc-voile{position:fixed;inset:0;z-index:19;background:rgb(0 0 0 / .32);opacity:0;pointer-events:none;transition:opacity .2s}' +
    'html.tc-ouvert .tc-voile{opacity:1;pointer-events:auto}' +
    '.mobmenu::after{content:"";display:block;width:44px;height:5px;border-radius:3px;background:var(--line,#d4d4d0);margin:16px auto 0}' +
    '.tc-glisse{transition:none!important}' +
    '.tc-retour{transition:transform .18s ease,opacity .18s ease!important}' +
    '@media (prefers-reduced-motion: reduce){.tc-voile,.tc-retour{transition:none!important}}';
  document.head.appendChild(style);

  function pret(f) { if (document.readyState !== 'loading') f(); else document.addEventListener('DOMContentLoaded', f); }

  // Suivi d'un glissement à un doigt : décide la direction après 8 px, puis suit le doigt.
  function glisser(el, o) {
    var x0, y0, t0, dx, dy, sens, actif = false;
    el.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1 || (o.peut && !o.peut(e))) { actif = false; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); dx = dy = 0; sens = null; actif = true;
    }, { passive: true });
    el.addEventListener('touchmove', function (e) {
      if (!actif) return;
      dx = e.touches[0].clientX - x0; dy = e.touches[0].clientY - y0;
      if (!sens) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        sens = Math.abs(dx) > Math.abs(dy) ? 'x' : (dy < 0 ? 'haut' : 'bas');
        if (o.sens.indexOf(sens) === -1 || (o.debut && o.debut(sens, e) === false)) { actif = false; return; }
      }
      if (o.bloquer !== false && e.cancelable) e.preventDefault();
      if (o.suivre) o.suivre(sens, dx, dy);
    }, { passive: false });
    function fin() {
      if (!actif || !sens) { actif = false; return; }
      actif = false;
      var d = sens === 'x' ? Math.abs(dx) : Math.abs(dy), v = d / Math.max(1, Date.now() - t0);
      o.fin(sens, d > (o.seuil || 70) || (d > 30 && v > 0.5), dx, dy);
    }
    el.addEventListener('touchend', fin);
    el.addEventListener('touchcancel', function () { if (actif && sens && o.annuler) o.annuler(); actif = false; });
  }

  function remettre(el) {
    el.classList.remove('tc-glisse');
    el.classList.add('tc-retour');
    el.style.transform = ''; el.style.opacity = '';
    setTimeout(function () { el.classList.remove('tc-retour'); }, DUREE + 40);
  }
  function sortir(el, transform, puis) {
    el.classList.remove('tc-glisse');
    el.classList.add('tc-retour');
    el.style.transform = transform; el.style.opacity = '0';
    setTimeout(function () { puis(); el.classList.remove('tc-retour'); el.style.transform = ''; el.style.opacity = ''; }, DUREE);
  }

  pret(function () {
    // ---- Menu et panneau Télécharger ----
    var panneaux = [].slice.call(document.querySelectorAll('.ddpanel[id]'));
    var voile = document.createElement('div');
    voile.className = 'tc-voile';
    voile.setAttribute('aria-hidden', 'true');
    document.body.appendChild(voile);

    function bouton(p) { return document.querySelector('[data-dd][aria-controls="' + p.id + '"]'); }
    function ouverts() { return panneaux.filter(function (p) { return !p.hidden; }); }
    function fermer(p) { var b = bouton(p); if (b && b.getAttribute('aria-expanded') === 'true') b.click(); }
    function maj() { document.documentElement.classList.toggle('tc-ouvert', ouverts().length > 0); }
    var obs = new MutationObserver(maj);
    panneaux.forEach(function (p) { obs.observe(p, { attributes: true, attributeFilter: ['hidden'] }); });

    panneaux.forEach(function (p) {
      glisser(p, {
        sens: ['haut', 'x'],
        debut: function (sens) {
          // Si le panneau défile lui-même, glisser vers le haut sert d'abord à le faire défiler.
          if (sens === 'haut' && p.scrollHeight > p.clientHeight + 2 && p.scrollTop + p.clientHeight < p.scrollHeight - 2) return false;
        },
        suivre: function (sens, dx, dy) {
          var d = sens === 'x' ? dx : Math.min(0, dy);
          p.classList.add('tc-glisse');
          p.style.transform = sens === 'x' ? 'translateX(' + dx + 'px)' : 'translateY(' + d + 'px)';
          p.style.opacity = String(Math.max(0.25, 1 - Math.abs(d) / 300));
        },
        fin: function (sens, assez, dx) {
          if (!assez) { remettre(p); return; }
          sortir(p, sens === 'x' ? 'translateX(' + (dx > 0 ? 100 : -100) + '%)' : 'translateY(-60px)', function () { fermer(p); });
        },
        annuler: function () { remettre(p); }
      });
    });

    // Toucher le voile ferme déjà le menu (clic à l'extérieur); le glisser aussi.
    glisser(voile, {
      sens: ['haut', 'bas', 'x'], seuil: 20,
      fin: function () { ouverts().forEach(fermer); }
    });

    // ---- Fenêtres : glisser vers le bas ou toucher à l'extérieur ----
    function fermerFenetre(d) {
      var b = d.querySelector('#qzx, .qzx, .revok, [data-close]') || [].slice.call(d.querySelectorAll('button')).pop();
      if (b) b.click();
      else { try { d.close(); } catch (err) { d.removeAttribute('open'); } }
    }
    var fen = null;
    glisser(document, {
      sens: ['bas'], seuil: 90,
      peut: function (e) {
        fen = e.target.closest && e.target.closest('dialog[open]');
        if (!fen || e.target.closest('select, input, textarea')) return false;
        // Seulement si le contenu de la fenêtre est déjà tout en haut.
        var el = e.target;
        while (el && el !== fen.parentNode) { if (el.scrollTop > 0) return false; el = el.parentNode; }
        return true;
      },
      suivre: function (sens, dx, dy) {
        fen.classList.add('tc-glisse');
        fen.style.transform = 'translateY(' + Math.max(0, dy) + 'px)';
        fen.style.opacity = String(Math.max(0.35, 1 - Math.max(0, dy) / 400));
      },
      fin: function (sens, assez) {
        var d = fen;
        if (!assez) { remettre(d); return; }
        sortir(d, 'translateY(40%)', function () { fermerFenetre(d); });
      },
      annuler: function () { if (fen) remettre(fen); }
    });
    document.addEventListener('click', function (e) {
      var d = e.target;
      if (!d || d.tagName !== 'DIALOG' || !d.open) return;
      var r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) fermerFenetre(d);
    });

    // ---- Images du haut de l'accueil ----
    var scene = document.querySelector('.slides .slstage');
    if (scene) {
      glisser(scene, {
        sens: ['x'], seuil: 40,
        fin: function (sens, assez, dx) {
          if (!assez) return;
          var points = [].slice.call(document.querySelectorAll('.slides .sldot'));
          if (points.length < 2) return;
          var i = points.findIndex(function (b) { return b.getAttribute('aria-pressed') === 'true'; });
          var n = (Math.max(0, i) + (dx < 0 ? 1 : -1) + points.length) % points.length;
          points[n].click();
        }
      });
    }
  });
})();
