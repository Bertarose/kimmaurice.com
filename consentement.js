/* consentement.js — bandeau Loi 25 (Québec) pour Google Analytics.
   Google Analytics ne se charge QUE si la personne accepte. Choix gardé dans le navigateur.
   Un lien avec data-consentement (ex. dans le pied de page) rouvre le bandeau. */
(function () {
  'use strict';
  var GA_ID = 'G-WYM83ME5LK', CLE = 'kim-consentement';
  var lire = function () { try { return localStorage.getItem(CLE); } catch (e) { return null; } };
  var ecrire = function (v) { try { localStorage.setItem(CLE, v); } catch (e) {} };
  var charge = false;
  function chargerGA() {
    if (charge) return; charge = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
  }
  function langue() { var b = document.getElementById('langBtn'); return b && b.textContent.trim() === 'FR' ? 'en' : 'fr'; }
  var T = {
    fr: { txt: 'Ce site utilise Google Analytics pour compter les visites, seulement si vous l’acceptez. Aucune donnée n’est vendue.', oui: 'Accepter', non: 'Refuser' },
    en: { txt: 'This site uses Google Analytics to count visits, only if you agree. No data is sold.', oui: 'Accept', non: 'Decline' }
  };
  var css = '.kc{position:fixed;left:1rem;bottom:1rem;z-index:9600;max-width:min(420px,calc(100vw - 2rem));background:rgba(10,9,17,.96);color:#f2f1f6;border:1px solid rgba(242,241,246,.22);' +
    'padding:.9rem 1rem;font:400 .8rem/1.5 "Inter",system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.5);backdrop-filter:blur(8px)}' +
    '.kc p{margin:0 0 .7rem}.kc div{display:flex;gap:.5rem}.kc button{flex:1;padding:.55rem .6rem;font:600 .72rem/1 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border:1px solid rgba(242,241,246,.3);background:transparent;color:#f2f1f6}' +
    '.kc button.oui{background:#f2f1f6;color:#0a0911;border-color:#f2f1f6}.kc button:focus-visible{outline:2px solid #c9ff3d;outline-offset:2px}' +
    '@media(max-width:640px){.kc{left:.6rem;right:.6rem;bottom:calc(.6rem + 56px);max-width:none}}';
  var boite = null;
  function montrer() {
    if (boite) return;
    if (!document.getElementById('kc-css')) { var st = document.createElement('style'); st.id = 'kc-css'; st.textContent = css; document.head.appendChild(st); }
    var t = T[langue()];
    boite = document.createElement('div'); boite.className = 'kc'; boite.setAttribute('role', 'dialog'); boite.setAttribute('aria-label', 'Témoins / Cookies');
    boite.innerHTML = '<p></p><div><button type="button" class="non"></button><button type="button" class="oui"></button></div>';
    boite.querySelector('p').textContent = t.txt;
    boite.querySelector('.non').textContent = t.non; boite.querySelector('.oui').textContent = t.oui;
    boite.querySelector('.oui').onclick = function () { ecrire('oui'); fermer(); chargerGA(); };
    boite.querySelector('.non').onclick = function () {
      ecrire('non'); fermer();
      if (charge) location.reload();   // si on retire son accord, on recharge sans Analytics
    };
    document.body.appendChild(boite);
  }
  function fermer() { if (boite) { boite.remove(); boite = null; } }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-consentement]');
    if (el) { e.preventDefault(); montrer(); }
  });
  var choix = lire();
  if (choix === 'oui') chargerGA();
  else if (choix !== 'non') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montrer); else montrer();
  }
})();
