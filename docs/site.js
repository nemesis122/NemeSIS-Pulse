'use strict';
const $=q=>document.querySelector(q);
const $$=q=>[...document.querySelectorAll(q)];
const families=['Pulse','Crystal','Crystal Motion','Crystal Mechanics','Hardware','Crystal Signature','Crystal Instruments','Water Lab','Crystal Atelier','Pulse Elements','Elemental','Kinetic','Worlds','TwinPort','Crystal Classic','Titanium Series','Beyond Art','Beyond Monitor','Hardware Elite','Clear Panel'];
const code=d=>d.code||(d.group===13?'T'+pad(d.no-305):d.group===14?'CC'+pad(d.no-511):'');
const pad=value=>String(value).padStart(2,'0');
const esc=e=>e.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const grid=$('#grid'),viewer=$('#viewer'),demo=$('#demo'),movie=$('#movie');
let collection=-1, shown=12, found=catalog, current, sequence, level='cool';
const search=$('#searchbox');
for(const group of [-1,...families.keys()]){
  const button=document.createElement('button');
  button.dataset.group=group;
  button.innerHTML=(families[group]||'All')+' <span>'+(group<0?catalog.length:catalog.filter(d=>d.group===group).length)+'</span>';
  button.setAttribute('aria-pressed',String(group===collection));
  button.addEventListener('click',()=>{collection=group;shown=12;refresh()});
  $('#filters').append(button);
}
function refresh(){
  const q=search.value.trim().toLowerCase().replace(/^#/,'');
  found=catalog.filter(d=>(collection<0||d.group===collection)&&(!q||(/^\d+$/.test(q)?d.no===Number(q):code(d).toLowerCase()===q||(d.group===18&&d.code.slice(0,-1).replace(/-$/,'').toLowerCase()===q)||[d.name,families[d.group]].some(s=>s.toLowerCase().includes(q)))));
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.group)===collection)));
  grid.innerHTML=found.slice(0,shown).map(d=>`<button class="tile" data-id="${d.no}" aria-label="View ${pad(d.no)} ${esc(d.name)}"><img loading="lazy" src="gallery/${d.no}.webp?v=160" alt=""><span class="cardline"><small>${pad(d.no)}</small>${esc(d.name)}</span><span class="iconbutton"><svg><use href="#max"/></svg></span></button>`).join('');
  $('#count').textContent=Math.min(shown,found.length)+' of '+found.length+' '+(found.length===1?'design':'designs');
  $('#empty').hidden=!!found.length;
  $('.more').hidden=!found.length;
  $('#more').hidden=found.length<=12;
  $('#more').textContent=shown>=found.length?'Show fewer designs':'Show more designs';
}
search.addEventListener('input',()=>{if(search.value.trim()) collection=-1;shown=12;refresh()});
$('#more').addEventListener('click',e=>{
  const expand=shown<found.length;
  const old=shown;
  shown=expand?shown+12:12;refresh();
  if(!expand)$('#designs').scrollIntoView();
  else if(e.detail===0)grid.children[old].focus();
});
$('#reset').onclick=()=>{collection=-1;search.value='';shown=12;refresh();search.focus()};
refresh();

const toggles=(id,handler)=>{
  const buttons=$$(id+' button');
  for(const b of buttons)b.addEventListener('click',()=>{
    buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    handler(b.dataset.key,b);
  });
};
const motion=$('#motion'), videos=$$('.panel video');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let stopped=reduce.matches, inView=true;
function sync(){
  const animate=!stopped&&inView&&!document.hidden&&!$('dialog[open]');
  motion.setAttribute('aria-label',stopped?'Play animations':'Pause animations');
  motion.title=motion.getAttribute('aria-label');
  motion.querySelector('use').setAttribute('href',stopped?'#play':'#pause');
  videos.forEach(el=>{
    if(animate){el.muted=true;el.play().catch(()=>{});}
    else el.pause();
  });
}
motion.onclick=()=>{stopped=!stopped;sync()};
reduce.addEventListener('change',()=>{stopped=reduce.matches;sync()});
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()}).observe($('.hero'));
function show(dlg){dlg.showModal();dlg.scrollTop=0;sync()}
$$('dialog').forEach(dlg=>{
  dlg.querySelector('.x').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg)return;
    const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
  });
  dlg.addEventListener('close',()=>{if(dlg===movie)demo.pause();sync()});
});
$('#watch').onclick=()=>{show(movie);demo.currentTime=0;demo.play().catch(()=>{})};
const screenUrl=(no,phase)=>`screens/${no}-${phase}.webp?v=160`;
function updateDesign(){
  const d=sequence[current];
  $('#family').textContent=pad(d.no)+'  /  '+families[d.group]+(code(d)?'  /  '+code(d):'');
  $('#look-title').textContent=d.name;
  $('#look').alt=d.name+' with '+({cool:'normal',warm:'busy',hot:'peak'})[level]+' sample readings';
  $('#look').src=screenUrl(d.no,level);
  $('#loads').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===level)));
  $('.change').hidden=sequence.length<2;
  for(const phase of ['cool','warm','hot'])if(phase!==level)(new Image()).src=screenUrl(d.no,phase);
}
function navigate(step){
  current=(current+step+sequence.length)%sequence.length;
  updateDesign();
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-id]');if(!b)return;
  sequence=b.classList.contains('tile')?found:catalog;
  current=sequence.findIndex(d=>d.no===Number(b.dataset.id));level='cool';
  updateDesign();show(viewer);
});
$('#prev').onclick=()=>navigate(-1);$('#next').onclick=()=>navigate(1);
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigate(e.key==='ArrowLeft'?-1:1)}
});
toggles('#loads',k=>{level=k;updateDesign()});
const copy={
  designs:$('#studio-text').textContent,
  sensors:'Choose your devices and fan sensors. In Clear Panel, assign the available motherboard and fan readings or hide channels you do not need.',
  water:'Choose Original or one of nine coolant colours. Try the Signature effect on Forest Falls with Crystal Ultra, realistic water and the inlet enabled.',
  appearance:'Glass scale is on by default. Turn it off for clear glass. Choose Black Titanium, Chrome or Black Diamond and adjust the readings.',
  layout:'Set the vertical width from 300 to 740 pixels. New profiles start at 560 pixels. Choose a monitor and dock Pulse to any edge.'
};
toggles('#settings',(k,b)=>{
  $('#studio-text').textContent=copy[k];
  const img=$('#studio .enlarge img');img.src='art/settings-'+k+'.png?v=160';img.alt='Pulse Design Studio, '+b.textContent;
});
toggles('#edges',k=>{
  const img=$('.monitor img');img.src='art/'+k+'.webp';img.alt='Classic Tank on the '+k+' edge of the monitor';
});
function enlarge(img){
  $('#zoom').alt=img.alt;$('#zoom').src=img.src;show($('#lightbox'));
}
$$('.enlarge').forEach(b=>b.onclick=()=>enlarge(b.querySelector('img')));
$('#look').onclick=()=>enlarge($('#look'));
$('#look').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enlarge($('#look'))}};
const menu=$('#menu'), nav=$('#nav');
function menuOpen(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.querySelector('use').setAttribute('href',open?'#close':'#lines');
}
menu.onclick=()=>menuOpen(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menuOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuOpen(false);menu.focus()}});
const links=$$('nav a');
function active(){
 const link=links.filter(a=>$(a.hash).getBoundingClientRect().top<=window.innerHeight*.34).at(-1);
 const last=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-8;
 for(const a of links)a.classList.toggle('active',a===(last?links.at(-1):link));
}
window.addEventListener('scroll',active,{passive:true});active();
