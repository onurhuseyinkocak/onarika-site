(()=>{const g=document.getElementById('kill');if(!g)return;const ol=g.querySelector('ol');
for(const li of ol.children){const s=li.firstElementChild,b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed','false');b.innerHTML='<i>'+s.innerHTML+'</i>';s.replaceWith(b)}
const all=[...ol.querySelectorAll('button')],out=g.querySelector('output'),v=g.querySelector('.bk-verdict'),list=v.querySelector('ul');
function draw(){const k=all.filter(b=>b.getAttribute('aria-pressed')==='true'),done=k.length===3;g.classList.toggle('done',done);v.hidden=!done;
all.forEach(b=>b.setAttribute('aria-disabled',String(done&&b.getAttribute('aria-pressed')!=='true')));
out.textContent=done?'47 crossed out. 3 left.':k.length?'Circle '+(3-k.length)+' more.':'Circle three you’d actually try.';
list.replaceChildren(...k.map(b=>{const li=document.createElement('li');li.textContent=b.textContent;return li}))}
ol.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')==='true';
if(!on&&g.classList.contains('done'))return;b.setAttribute('aria-pressed',String(!on));draw();if(g.classList.contains('done')){v.tabIndex=-1;v.focus({preventScroll:true});v.scrollIntoView({block:'nearest',behavior:'smooth'})}});
g.querySelector('[data-pick]').addEventListener('click',()=>{all.forEach(b=>b.setAttribute('aria-pressed','false'));[...all].sort(()=>Math.random()-.5).slice(0,3).forEach(b=>b.setAttribute('aria-pressed','true'));draw();v.tabIndex=-1;v.focus({preventScroll:true});v.scrollIntoView({block:'nearest',behavior:'smooth'})});
g.querySelector('[data-reset]').addEventListener('click',()=>{all.forEach(b=>b.setAttribute('aria-pressed','false'));draw()});
g.querySelector('.bk-status').hidden=false;draw()})();
