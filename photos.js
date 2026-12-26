/* دليل بني ملال — يحمّل تصاور المحل من photos.json (photos.js) */
(function () {
  var sec = document.querySelector('.bphotos');
  if (!sec) return;
  var slug = sec.getAttribute('data-slug');
  if (!slug) return;
  var WA = 'https://wa.me/212663002764?text=' + encodeURIComponent(
    'سلام، بغيت نصيفط صورة المنيو ديال ' + (sec.getAttribute('data-name') || 'المحل') + ' فدليل بني ملال.');
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  fetch('../../photos.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data || !data[slug]) return;
      var e = data[slug], P = '../../';
      var photos = (e.photos || []).filter(function (p) { return p && p.src; });
      var body = sec.querySelector('.ph-body');
      if (photos.length && body) {
        body.innerHTML = '<div class="ph-grid">' + photos.map(function (p) {
          return '<img src="' + P + esc(p.src) + '" alt="' + esc(p.alt || '') + '" loading="lazy" decoding="async">';
        }).join('') + '</div>';
        var ct = sec.querySelector('.ph-cta span');
        if (ct) ct.textContent = 'زيد تصاور فواتساب';
      }
      if (e.menu && e.menu.src) {
        var slot = sec.querySelector('.ph-menu');
        if (slot) slot.innerHTML = '<p class="ph-menu-t">صورة المنيو</p><img class="ph-menu-img" src="' +
          P + esc(e.menu.src) + '" alt="' + esc(e.menu.alt || 'صورة المنيو') + '" loading="lazy" decoding="async">';
      }
    })
    .catch(function () {});
})();
