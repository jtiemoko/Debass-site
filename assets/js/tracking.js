/* Événements de suivi envoyés à Google Tag Manager (dataLayer).
 * Aucune donnée personnelle n'est transmise : uniquement le type d'action et la page.
 * GTM ne se charge qu'après consentement (voir cookie-consent.js). */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];
  var page = location.pathname.replace(/\/index\.html$/, '/') || '/';
  function track(name, extra) {
    var e = { event: name, page_path: page };
    for (var k in extra) e[k] = extra[k];
    window.dataLayer.push(e);
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var txt = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (/wa\.me\//.test(href)) return track('whatsapp_click', { link_location: a.classList.contains('whatsapp-float') ? 'flottant' : 'pied_de_page' });
    if (/3cx\.sc.*callus/.test(href)) return track('livechat_click', {});
    if (a.id === 'lb-download-link' || /livre-blanc.*\.pdf$/.test(href)) return track('whitepaper_download', {});
    if (/^tel:/.test(href)) return track('phone_click', {});
    if (/^mailto:/.test(href)) return track('email_click', {});
    if (/D[ée]monstration/i.test(txt)) return track('cta_click', { cta: 'demonstration', cta_text: txt });
    if (/Parler à un expert|Postuler|Découvrir nos solutions/i.test(txt)) return track('cta_click', { cta: 'expert', cta_text: txt });
    if (/nelias\.app/.test(href)) return track('nelias_click', {});
    if (/hodi\.host\/aff/.test(href)) return track('hodi_affiliate_click', {});
  }, true);
  document.addEventListener('submit', function (ev) {
    var f = ev.target;
    if (!f || !f.id) return;
    if (f.id === 'lead-form') track('generate_lead', { form_id: 'contact_vtiger' });
    else if (f.id === 'lb-download-form') track('generate_lead', { form_id: 'livre_blanc' });
  }, true);
})();
