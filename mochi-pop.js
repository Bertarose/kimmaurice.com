/* mochi-pop.js — Mochi, la petite bibite à flatter.
   Un bouton rond dépasse du bord droit de la page; au clic, Mochi s'ouvre dans un popup.
   La simulation 3D (dossier /mochi/) n'est chargée qu'à l'ouverture et retirée à la fermeture,
   pour ne pas ralentir le site. Échap ou × pour fermer. */
(function () {
  'use strict';
  if (window.__mochiPop) return; window.__mochiPop = true;

  var en = function () { var b = document.getElementById('langBtn'); return b && b.textContent.trim() === 'FR'; };
  var T = function () { return en()
    ? { ouvrir: 'Pet Mochi', fermer: 'Close', titre: 'Mochi', sous: 'A little creature to pet' }
    : { ouvrir: 'Flatter Mochi', fermer: 'Fermer', titre: 'Mochi', sous: 'Une petite bibite à flatter' }; };

  var css = ''
    + '.mochi-btn{position:fixed;right:-14px;top:58%;z-index:9300;width:64px;height:64px;border-radius:50%;padding:0;border:2px solid rgba(242,241,246,.35);background:#0a0911 url(mochi/mochi-vignette.webp) center/cover;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.45);transition:right .35s cubic-bezier(.2,.9,.3,1.3),transform .2s}'
    + '.mochi-btn:hover,.mochi-btn:focus-visible{right:12px;transform:rotate(-8deg)}'
    + '.mochi-btn:focus-visible{outline:2px solid #c9ff3d;outline-offset:3px}'
    + '.mochi-btn .mochi-bulle{position:absolute;right:74px;top:50%;transform:translateY(-50%);white-space:nowrap;background:#f2f1f6;color:#0a0911;font:600 11px/1 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;padding:7px 10px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s}'
    + '.mochi-btn:hover .mochi-bulle,.mochi-btn:focus-visible .mochi-bulle{opacity:1}'
    + '.mochi-pop{position:fixed;right:20px;bottom:20px;z-index:9400;width:min(380px,calc(100vw - 24px));height:min(460px,calc(100vh - 40px));background:#0a0911;border:1px solid rgba(242,241,246,.22);border-radius:18px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.6);display:flex;flex-direction:column;animation:mochiIn .35s cubic-bezier(.2,.9,.3,1.25)}'
    + '@keyframes mochiIn{from{opacity:0;transform:translateY(24px) scale(.94)}to{opacity:1;transform:none}}'
    + '.mochi-tete{display:flex;align-items:center;justify-content:space-between;padding:10px 12px 10px 16px;border-bottom:1px solid rgba(242,241,246,.12);color:#f2f1f6;font:400 12px/1.3 "Inter",system-ui,sans-serif}'
    + '.mochi-tete strong{display:block;font:600 14px/1.2 "Inter Tight","Inter",system-ui,sans-serif}'
    + '.mochi-tete span{opacity:.65}'
    + '.mochi-x{width:32px;height:32px;border-radius:50%;border:1px solid rgba(242,241,246,.25);background:transparent;color:#f2f1f6;font-size:18px;line-height:1;cursor:pointer}'
    + '.mochi-x:focus-visible{outline:2px solid #c9ff3d;outline-offset:2px}'
    + '.mochi-pop iframe{flex:1;width:100%;border:0;display:block;background:#0a0911}'
    + '@media(max-width:640px){.mochi-btn{top:auto;bottom:calc(76px + env(safe-area-inset-bottom));width:54px;height:54px}.mochi-pop{right:12px;left:12px;bottom:calc(70px + env(safe-area-inset-bottom));width:auto;height:min(420px,70vh)}}'
    + 'html.nb .mochi-btn,html.nb .mochi-pop{filter:none!important}'
    + '@media(prefers-reduced-motion:reduce){.mochi-btn,.mochi-pop{transition:none;animation:none}}';

  var st = document.createElement('style'); st.id = 'mochi-css'; st.textContent = css; document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'mochi-btn';
  btn.innerHTML = '<span class="mochi-bulle"></span>';
  function libelles() { var t = T(); btn.setAttribute('aria-label', t.ouvrir); btn.querySelector('.mochi-bulle').textContent = t.ouvrir; }
  libelles();
  document.body.appendChild(btn);

  var pop = null;
  function ouvrir() {
    if (pop) return;
    var t = T();
    pop = document.createElement('div');
    pop.className = 'mochi-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', t.titre);
    pop.innerHTML = '<div class="mochi-tete"><div><strong></strong><span></span></div><button type="button" class="mochi-x">×</button></div>'
      + '<iframe title="Mochi" allow="autoplay" loading="eager"></iframe>';
    pop.querySelector('strong').textContent = t.titre;
    pop.querySelector('.mochi-tete span').textContent = t.sous;
    var x = pop.querySelector('.mochi-x'); x.setAttribute('aria-label', t.fermer);
    x.addEventListener('click', fermer);
    pop.querySelector('iframe').src = 'mochi/' + (en() ? '?lang=en' : '');
    document.body.appendChild(pop);
    btn.style.display = 'none';
    x.focus();
  }
  function fermer() {
    if (!pop) return;
    pop.remove(); pop = null;          // retire l'iframe : la carte graphique se repose
    btn.style.display = '';
    btn.focus();
  }
  btn.addEventListener('click', ouvrir);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop) fermer(); });
  // suit le changement de langue du site
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#langBtn')) setTimeout(libelles, 0); });
})();
