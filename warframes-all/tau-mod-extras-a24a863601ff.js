(function () {
  'use strict';
  var videos = {
    'blind rage': ['Im3TkgGHugk', 'How to get Blind Rage in Warframe'],
    'primed flow': ['s-kZPNn1z5c', 'All Primed Mods of Warframe: Showcase & How to get Them'],
    'primed continuity': ['s-kZPNn1z5c', 'All Primed Mods of Warframe: Showcase & How to get Them'],
    'equilibrium': ['KsGXOh0YRfc', 'Warframe energy and Equilibrium guide'],
    'overextended': ['JgQKewSkGeM', 'How to get Overextended in Warframe']
  };
  var style = document.createElement('style');
  style.textContent = '.tau-quick-get{margin:8px 0;color:#f5f2ed;font-size:14px;line-height:1.5}.tau-quick-video{margin:8px 0;color:#f1dfc1}.tau-quick-video summary{cursor:pointer;min-height:44px;padding:10px;border:1px solid #d4bd98;border-radius:4px}.tau-quick-video iframe{display:block;width:100%;aspect-ratio:16/9;border:0;margin:8px 0}';
  document.head.appendChild(style);
  function key(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
  function clean(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; var cut=s.slice(0,n).replace(/\s+\S*$/, '');return (cut || s.slice(0,n))+'…'; }
  function vendor(s) { return /\b(?:new loka|perrin sequence|steel meridian|red veil|arbiters of hexis|cephalon suda|cephalon simaris|kahl[’']?s garrison|necraloid|conclave)\b/i.test(s); }
  function enhance() {
    var catalog = window.TAU_MOD_CATALOG && window.TAU_MOD_CATALOG.mods;
    if (!Array.isArray(catalog)) return;
    var byName = Object.create(null);
    catalog.forEach(function(m) { [m.name].concat(m.buildNames || []).forEach(function(n){ byName[key(n)]=m; }); });
    document.querySelectorAll('.tau-build-mod-item:not([data-tau-extras])').forEach(function(item) {
      var label=item.querySelector('.tau-build-mod-name'); if(!label)return;
      var name=label.textContent.replace(/\s+[—–-]\s+Rank\s+\d+\s*$/, '').trim(), m=byName[key(name)]; if(!m)return;
      item.setAttribute('data-tau-extras','1');
      var rows=(m.drops || []).filter(function(x){return x && x.location;});
      var comparable=rows.filter(function(x){return !vendor(x.location) && typeof x.chance==='number' && x.chance>=0 && x.chance<=100;});
      var sentence='';
      if(comparable.length){comparable.sort(function(a,b){return b.chance-a.chance;});sentence=clean(comparable[0].location,120)+'. Highest listed chance: '+comparable[0].chance+'%. Not necessarily the fastest method.';}
      else if(rows.length) sentence=clean(rows.slice(0,2).map(function(x){return x.location;}).join('; '),140)+'. Best method depends on your progress.';
      else if(m.wikiAcquisition) sentence=clean(m.wikiAcquisition,190);
      else if(m.enemyDropTables && m.enemyDropTables.length) sentence=clean(m.enemyDropTables[0].enemyName,100)+' can drop this mod. See full details.';
      if(sentence){var p=document.createElement('p');p.className='tau-quick-get';var strong=document.createElement('strong');strong.textContent='How to get it: ';p.append(strong,document.createTextNode(sentence));var d=item.querySelector('.tau-mod-acquisition');item.insertBefore(p,d || null);}
      var v=videos[key(name)];
      if(v){var details=document.createElement('details');details.className='tau-quick-video';var summary=document.createElement('summary');summary.textContent='Watch video about '+name;details.appendChild(summary);details.addEventListener('toggle',function(){if(!details.open || details.querySelector('iframe'))return;var iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+v[0];iframe.title=v[1];iframe.loading='lazy';iframe.allowFullscreen=true;iframe.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');details.appendChild(iframe);var a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+v[0];a.textContent='Open video on YouTube ↗';a.target='_blank';a.rel='noopener noreferrer';details.appendChild(a);});item.appendChild(details);}
    });
  }
  var pending=false;new MutationObserver(function(){if(!pending){pending=true;requestAnimationFrame(function(){pending=false;enhance();});}}).observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('tau:build-slider-data-ready',enhance);enhance();
})();
