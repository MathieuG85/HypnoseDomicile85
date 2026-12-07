/* V17 : défilement lisible, interrompu au survol, au focus et si mouvement réduit. */
document.querySelectorAll('[data-carousel]').forEach(root=>{
 const cards=[...root.querySelectorAll('[data-track] li')],controls=root.querySelector('[data-controls]'),pause=root.querySelector('[data-pause]'),counter=root.querySelector('[data-counter]');
 if(cards.length<2||!controls||!pause||!counter)return;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let i=0,t=null,paused=reduced.matches;
 const show=()=>{cards.forEach((c,j)=>c.hidden=j!==i);counter.textContent=(i+1)+' / '+cards.length;};
 const stop=()=>{clearInterval(t);t=null;};
 const start=()=>{stop();if(!paused&&!document.hidden&&!root.matches(':hover')&&!root.contains(document.activeElement))t=setInterval(()=>{i=(i+1)%cards.length;show();},6500);};
 const update=()=>{pause.textContent=paused?'Lancer le défilement':'Pause';pause.setAttribute('aria-label',paused?'Activer le défilement':'Mettre en pause le défilement');};
 const move=d=>{i=(i+d+cards.length)%cards.length;show();};
 root.querySelector('[data-prev]').onclick=()=>move(-1);root.querySelector('[data-next]').onclick=()=>move(1);
 pause.onclick=()=>{paused=!paused;update();start();};
 root.addEventListener('mouseenter',stop);root.addEventListener('mouseleave',start);
 root.addEventListener('focusin',()=>{paused=true;stop();update();});root.addEventListener('focusout',()=>setTimeout(start,0));
 document.addEventListener('visibilitychange',start);
 if(reduced.addEventListener)reduced.addEventListener('change',e=>{if(e.matches){paused=true;stop();update();}});
 controls.hidden=false;show();update();start();
});
