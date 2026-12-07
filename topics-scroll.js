/* V17 : défilement des sujets, sans bloquer la navigation ni dupliquer les liens. */
document.querySelectorAll('[data-topic-strip]').forEach(root=>{
 const track=root.querySelector('[data-strip-track]'),controls=root.querySelector('[data-strip-controls]'),pause=root.querySelector('[data-strip-pause]');
 if(!track||!controls||!pause)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduce.matches,visible=!('IntersectionObserver' in window),timer=null;
 const stop=()=>{clearInterval(timer);timer=null;};
 const update=()=>{pause.textContent=paused?'Défiler':'Pause';pause.setAttribute('aria-label',paused?'Activer le défilement des sujets':'Mettre en pause le défilement des sujets');};
 const step=d=>{const first=track.firstElementChild;if(!first)return;const gap=parseFloat(getComputedStyle(track).columnGap)||0,amount=first.getBoundingClientRect().width+gap,max=track.scrollWidth-track.clientWidth;if(max<=1)return;let dest=track.scrollLeft+d*amount;if(d>0&&track.scrollLeft>=max-2)dest=0;else if(d<0&&track.scrollLeft<=2)dest=max;else dest=Math.max(0,Math.min(max,dest));track.scrollTo({left:dest,behavior:reduce.matches?'auto':'smooth'});};
 const start=()=>{stop();if(!paused&&visible&&!document.hidden&&!root.matches(':hover')&&!root.contains(document.activeElement))timer=setInterval(()=>step(1),6500);};
 const halt=()=>{paused=true;stop();update();};
 root.querySelector('[data-strip-prev]').onclick=()=>{halt();step(-1);};
 root.querySelector('[data-strip-next]').onclick=()=>{halt();step(1);};
 pause.onclick=()=>{paused=!paused;update();start();};
 root.addEventListener('mouseenter',stop);root.addEventListener('mouseleave',start);
 root.addEventListener('focusin',()=>{stop();if(document.activeElement!==pause)halt();});root.addEventListener('focusout',()=>setTimeout(start,0));
 track.addEventListener('pointerdown',halt,{passive:true});track.addEventListener('wheel',halt,{passive:true});
 document.addEventListener('visibilitychange',start);if(reduce.addEventListener)reduce.addEventListener('change',e=>{if(e.matches)halt();});
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting;start();},{threshold:.2}).observe(root);
 controls.hidden=false;update();start();
});
