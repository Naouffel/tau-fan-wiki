/* Visitor-facing countdown to the site owner's chosen date; not an official release announcement. */
(function(){
  'use strict';
  var target = Date.parse('2026-12-09T17:57:00+01:00');
  var timerId;
  function start(){
    var inner = document.querySelector('.homepage .hero-inner');
    if(!inner || document.getElementById('tau-release-countdown')) return;
    var style=document.createElement('style');
    style.textContent='#tau-release-countdown{margin-top:18px;display:inline-block;max-width:100%;padding:10px 14px 9px;border:1px solid rgba(207,174,112,.5);border-radius:4px;background:rgba(9,14,19,.83);color:#f2e5c8;box-shadow:0 4px 18px rgba(0,0,0,.18)}#tau-release-countdown .tau-cd-label{font:700 10px/1.2 system-ui,sans-serif;letter-spacing:.16em;color:#d6b979;text-transform:uppercase}#tau-release-countdown .tau-cd-units{display:flex;align-items:baseline;gap:10px;margin-top:5px;white-space:nowrap}#tau-release-countdown .tau-cd-unit{display:flex;align-items:baseline;gap:3px}#tau-release-countdown .tau-cd-num{font:700 23px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#fff5df}#tau-release-countdown .tau-cd-name{font:600 9px/1 system-ui,sans-serif;letter-spacing:.05em;color:#c9b990;text-transform:uppercase}#tau-release-countdown .tau-cd-date{margin-top:5px;font:400 10px/1.2 system-ui,sans-serif;color:#c9d2d2}#tau-release-countdown .tau-cd-done{font:700 15px/1.2 system-ui,sans-serif;letter-spacing:.06em;color:#fff5df}@media(max-width:380px){#tau-release-countdown{padding:9px 11px}#tau-release-countdown .tau-cd-units{gap:7px}#tau-release-countdown .tau-cd-num{font-size:20px}}';
    document.head.appendChild(style);
    var box=document.createElement('div');box.id='tau-release-countdown';box.setAttribute('role','timer');box.setAttribute('aria-label','Countdown to December 9, 2026 at 5:57 PM Central European Time');
    box.innerHTML='<div class="tau-cd-label">Tau release countdown</div><div class="tau-cd-units" aria-hidden="true"><span class="tau-cd-unit"><span class="tau-cd-num" data-unit="days">00</span><span class="tau-cd-name">Days</span></span><span class="tau-cd-unit"><span class="tau-cd-num" data-unit="hours">00</span><span class="tau-cd-name">Hrs</span></span><span class="tau-cd-unit"><span class="tau-cd-num" data-unit="minutes">00</span><span class="tau-cd-name">Min</span></span><span class="tau-cd-unit"><span class="tau-cd-num" data-unit="seconds">00</span><span class="tau-cd-name">Sec</span></span></div><div class="tau-cd-date">9 December 2026 · 17:57 CET</div>';
    var note=inner.querySelector('.hero-note');if(note) note.insertAdjacentElement('afterend',box);else inner.appendChild(box);
    var units=box.querySelector('.tau-cd-units');
    function tick(){
      var seconds=Math.max(0,Math.ceil((target-Date.now())/1000));
      if(!seconds){units.innerHTML='<span class="tau-cd-done">COUNTDOWN COMPLETE</span>';units.removeAttribute('aria-hidden');box.setAttribute('aria-label','Countdown complete');clearInterval(timerId);return;}
      var values={days:Math.floor(seconds/86400),hours:Math.floor(seconds/3600)%24,minutes:Math.floor(seconds/60)%60,seconds:seconds%60};
      Object.keys(values).forEach(function(k){units.querySelector('[data-unit="'+k+'"]').textContent=String(values[k]).padStart(2,'0');});
    }
    tick(); if(Date.now()<target) timerId=setInterval(tick,1000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
