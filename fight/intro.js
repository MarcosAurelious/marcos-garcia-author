/* Roman Arena: the trailer plays as the intro; skip with the button, Enter, Space or Esc */
(function(){ var el=document.getElementById('intro'), v=document.getElementById('intro-v'); var done=false;
  function end(){ if(done) return; done=true; try{v.pause();}catch(e){} el.className='out'; setTimeout(function(){ el.remove(); },500); window.removeEventListener('keydown',key); }
  function key(e){ if(e.key==='Escape'||e.key==='Enter'||e.key===' '){ e.preventDefault(); end(); } }
  document.getElementById('intro-skip').onclick=end; v.onended=end; v.onerror=end; window.addEventListener('keydown',key);
  document.getElementById('intro-snd').onclick=function(){ v.muted=!v.muted; if(!v.muted){ v.volume=1; v.play().catch(function(){}); } this.textContent=v.muted?'🔊 Sound on':'🔇 Sound off'; };
  var p=v.play(); if(p&&p.catch) p.catch(function(){ /* autoplay blocked: the poster shows; tapping Sound starts it */ });
})();
