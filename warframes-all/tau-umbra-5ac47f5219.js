/* Standalone Excalibur Umbra card and detail view.
 * Load after gallery markup and before tau-frame-categories-ui.js. */
(function () {
  'use strict';
  if (window.__TAU_UMBRA_INSTALLED__) return;
  window.__TAU_UMBRA_INSTALLED__ = true;

  var KEY = 'excalibur-umbra';
  var NAME = 'Excalibur Umbra';
  var IMAGE = 'https://content.warframe.com/PublicExport/Lotus/Interface/Icons/StoreIcons/Cosmetics/WarframeSkins/ExcaliburUmbra.png!00_HGjat70AxEIKAeY1OSsnRw';
  var WIKI = 'https://wiki.warframe.com/w/Excalibur/Umbra';
  var QUEST = 'https://wiki.warframe.com/w/The_Sacrifice';
  var EXPORT = 'https://content.warframe.com/PublicExport/Manifest/ExportWarframes_en.json!00_AIDVHigS64IrZQVY2GdWfg';
  var EXTRA_ID = 'tau-umbra-details';
  var ABILITIES = [
    ['Slash Dash', 'Slash and dash through enemies alongside a radial specter. The powerful Exalted Blade’s slashes inflict Slash Status.'],
    ['Radial Howl', 'Let out a ferocious howl that stuns nearby enemies and causes Sentients to shed any built-up resistances.'],
    ['Radial Javelin', 'Radial javelins impale nearby enemies, inflicting Slash Status.'],
    ['Exalted Blade', 'Summon a sword of pure light and immense power.']
  ];

  function node(tag, className, text) {
    var result = document.createElement(tag);
    if (className) result.className = className;
    if (text != null) result.textContent = text;
    return result;
  }
  function addStyles() {
    if (document.getElementById('tau-umbra-style')) return;
    var style = node('style');
    style.id = 'tau-umbra-style';
    style.textContent = [
      '.tau-umbra-details{margin:18px 0;padding:14px 16px;border:1px solid #786340;border-radius:6px;background:#101920;color:#f5f2ed}',
      '.tau-umbra-details h3{margin:0 0 7px;color:#e1c9a6;font-size:18px}',
      '.tau-umbra-details p{margin:6px 0;color:#d7dfdc;font-size:14px;line-height:1.5}',
      '.tau-umbra-details a{color:#f1dfc1;text-decoration:underline;text-underline-offset:3px}',
      '.tau-umbra-sources{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:10px}',
      '@media(max-width:560px){.tau-umbra-details{padding:12px}.tau-umbra-sources{display:grid;gap:8px}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }
  function makeCard() {
    var card = node('button', 'wf-card');
    card.type = 'button';
    card.dataset.frame = KEY;
    card.setAttribute('aria-label', 'Explore Excalibur Umbra guide');
    var art = node('span', 'wf-art');
    var image = node('img');
    image.src = IMAGE;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    var fallback = node('span', 'wf-art-fallback', 'Official frame icon unavailable');
    fallback.hidden = true;
    image.addEventListener('error', function () { image.hidden = true; fallback.hidden = false; });
    art.appendChild(image);
    art.appendChild(fallback);
    card.appendChild(art);
    card.appendChild(node('span', 'wf-image-label', 'Official frame icon'));
    card.appendChild(node('strong', '', NAME));
    card.appendChild(node('span', 'wf-hint', 'Explore guide →'));
    return card;
  }
  function addExtra(modal) {
    var old = modal.querySelector('#' + EXTRA_ID);
    if (old) old.remove();
    var section = node('section', 'tau-umbra-details');
    section.id = EXTRA_ID;
    section.setAttribute('aria-label', 'Excalibur Umbra passive, acquisition and sources');
    section.appendChild(node('h3', '', 'Passive: Sentient combat'));
    section.appendChild(node('p', '', 'Umbra fights independently when not under Transference control. While wielding a sword, attacks are 10% faster and deal 10% more damage.'));
    section.appendChild(node('h3', '', 'Acquisition'));
    var acquisition = node('p');
    acquisition.appendChild(document.createTextNode('Excalibur Umbra is obtained by completing '));
    var quest = node('a', '', 'The Sacrifice');
    quest.href = QUEST;
    quest.target = '_blank';
    quest.rel = 'noopener noreferrer';
    acquisition.appendChild(quest);
    acquisition.appendChild(document.createTextNode('.'));
    section.appendChild(acquisition);
    var links = node('div', 'tau-umbra-sources');
    [[WIKI, 'WARFRAME Wiki: Excalibur Umbra ↗'], [EXPORT, 'Official Warframe Public Export ↗']].forEach(function (item) {
      var link = node('a', '', item[1]);
      link.href = item[0];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.appendChild(link);
    });
    section.appendChild(links);
    section.appendChild(node('p', '', 'Ability details and artwork are from the official Public Export; passive and quest information are linked to the WARFRAME Wiki.'));
    var columns = modal.querySelector('.wf-detail-columns');
    if (columns && columns.parentNode) columns.parentNode.insertBefore(section, columns.nextSibling);
    else modal.appendChild(section);
  }
  function openDetails(card) {
    var dialog = document.querySelector('.wf-dialog');
    var modal = dialog && dialog.querySelector('.wf-modal');
    var title = document.getElementById('wf-dialog-title');
    var role = document.getElementById('wf-detail-role');
    var description = document.getElementById('wf-detail-description');
    var image = document.getElementById('wf-detail-image');
    var fallback = document.getElementById('wf-detail-fallback');
    var abilities = document.getElementById('wf-abilities');
    var tutorial = document.getElementById('wf-tutorial');
    if (!dialog || !modal || !title || !description || !image || !abilities || !tutorial) return;

    title.textContent = NAME;
    if (role) role.textContent = 'Sentient swordsman · Damage';
    description.textContent = 'From the shadow of the long night emerges a new Excalibur.';
    image.src = IMAGE;
    image.alt = NAME + ' official artwork';
    image.hidden = false;
    if (fallback) fallback.hidden = true;
    abilities.replaceChildren();
    ABILITIES.forEach(function (ability) {
      var row = node('div', 'wf-ability');
      row.appendChild(node('strong', '', ability[0]));
      row.appendChild(node('span', '', ability[1]));
      abilities.appendChild(row);
    });
    tutorial.replaceChildren();
    [
      'Use Slash Dash to close distance and cut through a line of enemies.',
      'Radial Howl stuns nearby foes and removes built-up Sentient resistances.',
      'Radial Javelin impales nearby enemies; Exalted Blade summons Umbra’s signature sword.'
    ].forEach(function (tip) { tutorial.appendChild(node('li', '', tip)); });
    addExtra(modal);
    if (!dialog.open) dialog.showModal();
  }
  function init() {
    var grid = document.querySelector('.wf-grid');
    if (!grid) return;
    var existing = grid.querySelector('.wf-card[data-frame="' + KEY + '"]');
    if (existing) return;
    var card = makeCard();
    var next = Array.prototype.find.call(grid.querySelectorAll('.wf-card'), function (other) {
      var label = other.querySelector('strong');
      return label && label.textContent.trim().localeCompare(NAME, 'en', { sensitivity: 'base' }) > 0;
    });
    grid.insertBefore(card, next || null);
    card.addEventListener('click', function () { openDetails(card); });

    // The original gallery search captured its card list before this addon ran.
    // Keep the new card searchable and correct the original no-results message.
    var search = document.getElementById('wf-search');
    var noResults = document.getElementById('wf-no-results');
    if (search) search.addEventListener('input', function () {
      var query = search.value.trim().toLocaleLowerCase();
      card.hidden = Boolean(query && NAME.toLocaleLowerCase().indexOf(query) === -1);
      if (noResults) {
        var anyNameMatch = Array.prototype.some.call(grid.querySelectorAll('.wf-card'), function (item) {
          var label = item.querySelector('strong');
          return !query || Boolean(label && label.textContent.trim().toLocaleLowerCase().indexOf(query) !== -1);
        });
        noResults.hidden = anyNameMatch;
      }
    });

    var dialog = document.querySelector('.wf-dialog');
    if (dialog) dialog.addEventListener('close', function () {
      var extra = dialog.querySelector('#' + EXTRA_ID);
      if (extra) extra.remove();
    });
    addStyles();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
