/* Compact consent copy and lightweight motion for the unified Warframe assistant.
 * Load after wiki-unified.js and wiki-real-search.js. No network or consent behavior changes. */
(function (window, document) {
  'use strict';
  if (!window || !document || window.__tauAssistantPolishStarted) return;
  window.__tauAssistantPolishStarted = true;

  var BOX_ID = 'wiki-unified-assistant';
  var STYLE_ID = 'wua-polish-style';
  var AI_ID = 'wua-ai-consent';
  var LIVE_ID = 'wua-live-search-consent';

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function addStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = el('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#wiki-unified-assistant.wua-polished{scroll-margin-top:12px}',
      '#wiki-unified-assistant.wua-polished .wua-disclosure,#wiki-unified-assistant.wua-polished .wua-live-disclosure{padding:10px 12px;font-size:12px;line-height:1.45}',
      '#wiki-unified-assistant.wua-polished .wua-consent-summary{margin:0 0 7px;color:#f2e3cc}',
      '#wiki-unified-assistant.wua-polished details>summary{display:inline-flex;align-items:center;gap:7px;min-height:32px;color:#ead1a9;font-weight:700;cursor:pointer;touch-action:manipulation}',
      '#wiki-unified-assistant.wua-polished details>summary:hover{text-decoration:underline}',
      '#wiki-unified-assistant.wua-polished details[open]>summary{margin-bottom:7px}',
      '#wiki-unified-assistant.wua-polished .wua-full-disclosure{color:#e5ded2}',
      '#wiki-unified-assistant.wua-polished .wua-check,#wiki-unified-assistant.wua-polished .wua-live-consent{transition:border-color .18s ease,background-color .18s ease}',
      '#wiki-unified-assistant.wua-polished .wua-check:focus-within,#wiki-unified-assistant.wua-polished .wua-live-consent:focus-within{border-color:#d4bd98}',
      '#wiki-unified-assistant.wua-polished button{transition:transform .16s ease,background-color .16s ease,border-color .16s ease}',
      '#wiki-unified-assistant.wua-polished button:hover{transform:translateY(-1px)}',
      '#wiki-unified-assistant.wua-polished button:active{transform:translateY(0)}',
      '#wiki-unified-assistant.wua-polished button:focus-visible,#wiki-unified-assistant.wua-polished input:focus-visible,#wiki-unified-assistant.wua-polished select:focus-visible,#wiki-unified-assistant.wua-polished a:focus-visible,#wiki-unified-assistant.wua-polished summary:focus-visible{outline:2px solid #f0d7ac;outline-offset:3px}',
      '#wiki-unified-assistant.wua-polished .wua-panel{animation:wua-polish-in .3s ease both}',
      '#wiki-unified-assistant.wua-polished .wua-live-search-results[aria-busy="true"]{animation:wua-polish-pulse 1.2s ease-in-out infinite alternate}',
      '@keyframes wua-polish-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}',
      '@keyframes wua-polish-pulse{from{opacity:.72}to{opacity:1}}',
      '@media(max-width:520px){#wiki-unified-assistant.wua-polished .wua-check,#wiki-unified-assistant.wua-polished .wua-live-consent{padding:10px;gap:9px}#wiki-unified-assistant.wua-polished details>summary{min-height:40px}}',
      '@media(prefers-reduced-motion:reduce){#wiki-unified-assistant.wua-polished *,#wiki-unified-assistant.wua-polished *::before,#wiki-unified-assistant.wua-polished *::after{animation:none!important;scroll-behavior:auto!important;transition:none!important}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function compactDisclosure(box, config) {
    var input = document.getElementById(config.inputId);
    var disclosure = box.querySelector(config.selector);
    if (!input || !disclosure || disclosure.getAttribute('data-wua-compact') === 'true') return;

    var summary = el('p', 'wua-consent-summary', config.summary);
    var details = el('details');
    var summaryLabel = el('summary', '', 'More about this request');
    var fullCopy = el('div', 'wua-full-disclosure');
    // Keep the original, complete notice (including its policy link) available verbatim.
    while (disclosure.firstChild) fullCopy.appendChild(disclosure.firstChild);
    details.appendChild(summaryLabel);
    details.appendChild(fullCopy);
    disclosure.appendChild(summary);
    disclosure.appendChild(details);
    disclosure.setAttribute('data-wua-compact', 'true');
    disclosure.id = config.disclosureId;

    var label = document.querySelector('label[for="' + config.inputId + '"]');
    if (label) label.textContent = config.label;
    input.setAttribute('aria-describedby', config.disclosureId + (label && label.id ? ' ' + label.id : ''));
  }

  function mount() {
    var box = document.getElementById(BOX_ID);
    if (!box) return false;
    addStyle();
    box.classList.add('wua-polished');
    compactDisclosure(box, {
      inputId: AI_ID,
      disclosureId: 'wua-ai-compact-disclosure',
      selector: '.wua-disclosure',
      summary: 'Optional AI: approving this question sends it, the selected/detected frame, local guide details and up to 12 matching live-mod snippets to Pollinations Classic. The service may process or retain requests. Do not include personal or sensitive information.',
      label: 'Use Pollinations AI for this question (one-time).'
    });
    compactDisclosure(box, {
      inputId: LIVE_ID,
      disclosureId: 'wua-live-search-disclosure',
      selector: '.wua-live-disclosure',
      summary: 'Optional live search: approving this question sends it and the selected/detected frame to the archived Warframe Wiki (Fandom) and Gaming Stack Exchange. Providers may receive your IP address. Results are not sent to AI; Reddit is contacted only if you open its link. Do not include personal or sensitive information.',
      label: 'Search those public sources for this question (one-time; not AI).'
    });
    return true;
  }

  function start() {
    if (mount()) return;
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
    if (window.MutationObserver && document.documentElement) {
      var observer = new window.MutationObserver(function () { mount(); });
      observer.observe(document.documentElement, { childList: true, subtree: true });
      window.setTimeout(function () { observer.disconnect(); }, 20000);
    }
  }
  start();
})(typeof window !== 'undefined' ? window : null, typeof document !== 'undefined' ? document : null);
