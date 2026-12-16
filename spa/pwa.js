// Hors-cases : installation de l'app (PWA) et bouton « Installer l'app » dans le pied de page.
// Fichier public : aucun contenu de l'enquête ici.
(function () {
  'use strict';
  var script = document.currentScript;
  var base = script && script.src ? new URL('./', script.src) : new URL('/spa/', location.href);

  function enregistrer() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(new URL('sw.js', base).href, { scope: base.pathname }).catch(function () {});
    // Garder pour le mode hors ligne la page d'accueil de la langue et la page ouverte.
    navigator.serviceWorker.ready.then(function (r) {
      var accueil = new URL(location.pathname.indexOf(base.pathname + 'en/') === 0 ? 'en/' : './', base).href;
      if (r.active) r.active.postMessage({ type: 'garder', urls: [accueil, location.href.split('#')[0]] });
    }).catch(function () {});
  }
  if (document.readyState === 'complete') enregistrer(); else window.addEventListener('load', enregistrer);

  var installee = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  if (installee) return;

  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var macSafari = !ios && /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/.test(ua);
  var invite = null;

  var T = {
    fr: {
      bouton: 'Installer l’app',
      titre: 'Installer Hors-cases',
      ios: ['Touchez le bouton <b>Partager</b> (le carré avec une flèche vers le haut).', 'Choisissez <b>Sur l’écran d’accueil</b>.', 'Touchez <b>Ajouter</b>.'],
      mac: ['Dans Safari, ouvrez le menu <b>Fichier</b>.', 'Choisissez <b>Ajouter au Dock</b>.'],
      note: 'L’app vous demandera peut-être le mot de passe la première fois.',
      fermer: 'Fermer'
    },
    en: {
      bouton: 'Install the app',
      titre: 'Install Hors-cases',
      ios: ['Tap the <b>Share</b> button (the square with an arrow pointing up).', 'Choose <b>Add to Home Screen</b>.', 'Tap <b>Add</b>.'],
      mac: ['In Safari, open the <b>File</b> menu.', 'Choose <b>Add to Dock</b>.'],
      note: 'The app may ask for the password the first time.',
      fermer: 'Close'
    }
  };
  function t() { return T[(document.documentElement.lang || '').indexOf('en') === 0 ? 'en' : 'fr']; }

  var style = document.createElement('style');
  style.textContent =
    '.pwa-btn{font:inherit;font-size:15px;font-weight:600;cursor:pointer;background:transparent;color:var(--f-ink,#f2f2f0);border:1.5px solid currentColor;border-radius:0;padding:8px 14px;display:inline-flex;align-items:center;gap:8px}' +
    '.pwa-btn:hover{background:var(--f-ink,#f2f2f0);color:var(--f-bg,#111)}' +
    '.pwa-btn svg{width:16px;height:16px;flex:none}' +
    '.pwa-dlg{max-width:26rem;width:calc(100% - 36px);padding:24px 22px 20px;border:2px solid var(--ink,#111);border-radius:0;background:var(--paper,#fff);color:var(--ink,#111);font-family:var(--font-body,Arial,sans-serif);font-size:17px;line-height:1.55}' +
    '.pwa-dlg::backdrop{background:rgba(0,0,0,.55)}' +
    '.pwa-dlg h2{font-weight:800;font-size:22px;line-height:1.15;margin:0 0 14px}' +
    '.pwa-dlg ol{margin:0 0 14px;padding-left:1.3em}.pwa-dlg li{margin:0 0 6px}' +
    '.pwa-dlg p{margin:0 0 16px;color:var(--muted,#5c5c5a);font-size:15.5px}' +
    '.pwa-dlg button{font:inherit;font-weight:800;letter-spacing:.04em;text-transform:uppercase;width:100%;padding:12px;border:0;border-radius:0;background:var(--ink,#111);color:var(--paper,#fff);cursor:pointer}';
  document.head.appendChild(style);

  var ICONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
  var para = null, bouton = null, dlg = null;

  function etiquette() { if (bouton) bouton.innerHTML = ICONE + '<span>' + t().bouton + '</span>'; }

  function montrer() {
    if (para) { para.hidden = false; return; }
    var lien = document.getElementById('otherlang');
    var col = lien && lien.parentNode && lien.parentNode.parentNode;
    if (!col) return;
    para = document.createElement('p');
    para.className = 'pwa-p';
    bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'pwa-btn';
    etiquette();
    bouton.addEventListener('click', cliquer);
    para.appendChild(bouton);
    col.appendChild(para);
    new MutationObserver(etiquette).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function cliquer() {
    if (invite) {
      var p = invite; invite = null;
      p.prompt();
      p.userChoice.then(function (c) { if (c && c.outcome === 'accepted' && para) para.hidden = true; }).catch(function () {});
      return;
    }
    expliquer();
  }

  function expliquer() {
    var x = t(), etapes = ios ? x.ios : x.mac;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'pwa-dlg';
      dlg.setAttribute('aria-labelledby', 'pwa-titre');
      document.body.appendChild(dlg);
    }
    dlg.innerHTML = '<h2 id="pwa-titre">' + x.titre + '</h2><ol>' + etapes.map(function (e) { return '<li>' + e + '</li>'; }).join('') +
      '</ol><p>' + x.note + '</p><button type="button">' + x.fermer + '</button>';
    dlg.querySelector('button').addEventListener('click', function () { dlg.close(); });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    invite = e;
    montrer();
  });
  window.addEventListener('appinstalled', function () { invite = null; if (para) para.hidden = true; });

  function pret(f) { if (document.readyState !== 'loading') f(); else document.addEventListener('DOMContentLoaded', f); }
  if (ios || macSafari) pret(montrer);
})();
