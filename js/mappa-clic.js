/* mappa-clic.js — la carte Google se charge seulement après le clic : avant, aucune requête à Google (giro privacy 1/10/2026).
   Textes en français (langue de la page) et en anglais, qui suivent <html lang>. */
(function () {
  'use strict';
  var T = {
    fr: ['Afficher la carte', 'La carte est fournie par Google : en l’ouvrant, Google reçoit votre adresse IP et peut utiliser ses cookies.'],
    en: ['Show the map', 'The map is provided by Google: opening it sends your IP address to Google, which may use its cookies.'],
    it: ['Mostra la mappa', 'La mappa è di Google: aprendola, Google riceve il tuo indirizzo IP e può usare i suoi cookie.']
  };
  function testi() {
    var l = (document.documentElement.getAttribute('lang') || 'fr').slice(0, 2);
    var t = T[l] || T.fr;
    document.querySelectorAll('[data-mappa-clic]').forEach(function (m) {
      var b = m.querySelector('.mappa-clic__btn'), n = m.querySelector('.mappa-clic__nota');
      if (b && b.textContent !== t[0]) b.textContent = t[0];
      if (n && n.textContent !== t[1]) n.textContent = t[1];
    });
  }
  document.querySelectorAll('[data-mappa-clic]').forEach(function (m) {
    var b = m.querySelector('.mappa-clic__btn');
    var tpl = m.querySelector('template');
    if (!b || !tpl || !tpl.content) return; /* sans <template> le bouton reste un lien vers Google Maps */
    b.addEventListener('click', function (e) {
      var f = tpl.content.querySelector('iframe');
      if (!f) return;
      e.preventDefault();
      f = document.importNode(f, true);
      f.removeAttribute('loading');
      m.parentNode.replaceChild(f, m);
    });
  });
  testi();
  if ('MutationObserver' in window) new MutationObserver(testi).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
