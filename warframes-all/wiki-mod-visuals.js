/* Warframe mod visual enhancement for the #wiki-unified-assistant section.
 * Standalone: load after wiki-helper.js (or after wh-boot.js in the page wrapper).
 * Does not change assistant logic, weapon UI, or claim that a particular video is vetted.
 */
(function (window, document) {
  'use strict';
  if (!window || !document || document.getElementById('wiki-mod-visuals-style')) return;

  var style = document.createElement('style');
  style.id = 'wiki-mod-visuals-style';
  style.textContent = [
    '#wiki-unified-assistant .wh-mod-image{width:112px;height:112px;max-width:none;flex:none;object-fit:contain;border-radius:6px;box-shadow:0 0 0 1px rgba(212,189,152,.34),0 5px 18px rgba(0,0,0,.22);transition:transform .24s ease,box-shadow .24s ease;animation:wh-mod-arrive .38s ease both}',
    '#wiki-unified-assistant .wh-mod-image:hover{transform:scale(1.045);box-shadow:0 0 0 1px rgba(234,215,184,.75),0 8px 24px rgba(212,189,152,.17)}',
    '#wiki-unified-assistant .wh-build-mod-placeholder{width:96px;height:96px;flex:none}',
    '#wiki-unified-assistant .wh-photo-row{align-items:center;flex-wrap:wrap}',
    '#wiki-unified-assistant .wh-build-mod{animation:wh-mod-arrive .34s ease both}',
    '#wiki-unified-assistant .wh-video-search{display:inline-flex;align-items:center;justify-content:center;min-height:38px;margin:8px 6px 0 0;padding:8px 11px;border:1px solid #75664f;border-radius:3px;background:rgba(212,189,152,.08);color:#ead3b4;font:600 12px/1.3 var(--font-body,system-ui);text-decoration:none;text-underline-offset:3px;transition:background .2s ease,border-color .2s ease,transform .2s ease}',
    '#wiki-unified-assistant .wh-video-search:hover,#wiki-unified-assistant .wh-video-search:focus-visible{background:rgba(212,189,152,.18);border-color:#d4bd98;transform:translateY(-1px);outline:none}',
    '#wiki-unified-assistant .wh-build-mod-info .wh-video-search{display:flex;width:max-content;max-width:100%}',
    '#wiki-unified-assistant .wb2-img{width:112px;height:112px;max-width:none;flex:none;object-fit:contain;animation:wh-mod-arrive .38s ease both}',
    '#wiki-unified-assistant .wb2-modrow{align-items:center;flex-wrap:wrap}',
    '#wiki-unified-assistant .wb2-card{animation:wh-mod-arrive .4s ease both;transition:border-color .2s ease,transform .2s ease}',
    '#wiki-unified-assistant .wb2-card:hover{border-color:#d4bd98;transform:translateY(-2px)}',
    '@media(max-width:520px){#wiki-unified-assistant .wb2-img{width:104px;height:104px}}',
    '@media(prefers-reduced-motion:reduce){#wiki-unified-assistant .wb2-img,#wiki-unified-assistant .wb2-card{animation:none!important;transition:none!important;transform:none!important}}',
    '@keyframes wh-mod-arrive{from{opacity:.45;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}',
    '@media(max-width:520px){#wiki-unified-assistant .wh-mod-image{width:104px;height:104px}#wiki-unified-assistant .wh-build-mod-placeholder{width:88px;height:88px}#wiki-unified-assistant .wh-build-mod-row{gap:12px}#wiki-unified-assistant .wh-video-search{min-height:42px;font-size:12px}}',
    '@media(prefers-reduced-motion:reduce){#wiki-unified-assistant .wh-mod-image,#wiki-unified-assistant .wh-build-mod{animation:none!important;transition:none!important}#wiki-unified-assistant .wh-video-search{transition:none!important}#wiki-unified-assistant .wh-video-search:hover{transform:none}}'
  ].join('\n');
  document.head.appendChild(style);

  function cleanName(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().replace(/\s+(?:mod icon|mod image)$/i, '');
  }
  function videoLink(name) {
    name = cleanName(name);
    if (!name) return null;
    var a = document.createElement('a');
    a.className = 'wh-video-search';
    a.textContent = 'Find how-to-get videos';
    a.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent('Warframe how to get ' + name);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', 'Find how-to-get videos for ' + name + ' on YouTube');
    a.title = 'YouTube search results for Warframe how to get ' + name + '; individual videos are not verified by this guide.';
    return a;
  }
  function addVideoLink(parent, name) {
    if (!parent || parent.querySelector('.wh-video-search')) return;
    var link = videoLink(name);
    if (link) parent.appendChild(link);
  }
  function enhance(answer) {
    if (!answer || !answer.isConnected) return;
    answer.querySelectorAll('.wb2-card').forEach(function (item) {
      var title = item.querySelector('.wb2-modrow strong');
      addVideoLink(item, title && title.textContent);
    });
    answer.querySelectorAll('.wh-build-mod').forEach(function (item) {
      var info = item.querySelector('.wh-build-mod-info');
      var title = info && info.querySelector('strong');
      addVideoLink(info, title && title.textContent);
    });
    answer.querySelectorAll('.wh-photo-row').forEach(function (row) {
      var img = row.querySelector('.wh-mod-image');
      var info = row.querySelector(':scope > div');
      var name = img && img.alt;
      if (!name) {
        var heading = answer.querySelector('h4');
        name = heading && heading.textContent;
      }
      addVideoLink(info || row, name);
    });
  }
  function start() {
    var root = document.getElementById('wiki-unified-assistant');
    if (!root || root.__wikiModVisualsObserver) return;
    var observer = new MutationObserver(function () { enhance(root); });
    observer.observe(root, { childList: true, subtree: true });
    root.__wikiModVisualsObserver = observer;
    enhance(root);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})(window, document);
