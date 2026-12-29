'use strict';
const $=q=>document.querySelector(q);
const $$=q=>[...document.querySelectorAll(q)];
const families=['Pulse','Crystal','Crystal Motion','Crystal Mechanics','Hardware','Crystal Signature','Crystal Instruments','Water Lab','Crystal Atelier','Pulse Elements','Elemental','Worlds','TwinPort','Crystal Classic','Titanium Series','Beyond Art','Beyond Monitor','Hardware Elite','Clear Panel','Crystal Prestige','Precision','Hardware Prestige','Manufaktur','Blackline','Atelier 50','Liquid Prestige','Analog Prestige','Instrument Collection'];
const code=d=>d.code||'';
const pad=value=>String(value).padStart(2,'0');
const esc=e=>e.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const grid=$('#grid'),viewer=$('#viewer');
let collection=-1, shown=12, found=catalog, current, sequence, level='cool';
const search=$('#searchbox'),selector=$('#collection');
function selectCollection(group){collection=group;search.value='';shown=12;refresh()}
selector.onchange=()=>selectCollection(Number(selector.value));
// Put the featured collections first, then show every remaining collection.
const shortcuts=[-1,25,26,27,24,23,21,20,22,19,17,11,12,1,18];
for(const group of new Set([...shortcuts,...families.keys()])){
  const total=group<0?catalog.length:catalog.filter(d=>d.group===group).length;
  selector.add(new Option((families[group]||'All collections')+' · '+total,group));
  const button=document.createElement('button');
  button.dataset.group=group;
  button.innerHTML=(families[group]||'All')+' <span>'+total+'</span>';
  button.setAttribute('aria-pressed',String(group===collection));
  button.addEventListener('click',()=>selectCollection(group));
  $('#filters').append(button);
}
function refresh(){
  selector.value=String(collection);
  const q=search.value.trim().toLowerCase().replace(/^#/,'');
  found=catalog.filter(d=>(collection<0||d.group===collection)&&(!q||(/^\d+$/.test(q)?d.no===Number(q):code(d).toLowerCase()===q||(d.study&&q==='p'+pad(d.study))||(d.group===17&&d.code.slice(0,-1).replace(/-$/,'').toLowerCase()===q)||[d.name,families[d.group]].some(s=>s.toLowerCase().includes(q)))));
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.group)===collection)));
  grid.innerHTML=found.slice(0,shown).map(d=>`<button class="tile" data-id="${d.no}" aria-label="View ${pad(d.no)} ${esc(d.name)}"><img loading="lazy" src="screens/${d.no}-mini.webp?v=200" alt=""><span class="cardline"><small>${pad(d.no)}</small>${esc(d.name)}</span></button>`).join('');
  $('#count').textContent=found.length===catalog.length?'':found.length+' '+(found.length===1?'design':'designs');
  $('#empty').hidden=!!found.length;
  alignSide();
  $('.more').hidden=!found.length;
  $('#more').hidden=found.length<=12;
  $('#more').textContent=shown>=found.length?'Show fewer designs':'Show more designs ('+Math.min(shown,found.length)+' of '+found.length+')';
}
search.addEventListener('input',()=>{if(search.value.trim()) collection=-1;shown=12;refresh()});
$('#more').addEventListener('click',e=>{
  const expand=shown<found.length;
  const old=shown;
  shown=expand?shown+36:12;refresh();
  if(!expand)$('#designs').scrollIntoView();
  else if(e.detail===0)grid.children[old].focus();
});
$('#reset').onclick=()=>{collection=-1;search.value='';shown=12;refresh();search.focus()};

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
  syncFilm();
  const animate=!desktop.matches&&!stopped&&inView&&!document.hidden&&!$('dialog[open]');
  motion.setAttribute('aria-label',stopped?'Play animations':'Pause animations');
  motion.title=motion.getAttribute('aria-label');
  motion.querySelector('use').setAttribute('href',stopped?'#play':'#pause');
  videos.forEach(el=>{
    if(animate){el.muted=true;el.play().catch(()=>{});}
    else el.pause();
  });
}
motion.onclick=()=>{stopped=!stopped;blocked=false;sync()};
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
  dlg.addEventListener('close',()=>{sync()});
});

const previewVersion='200';
const screenUrl=(no,phase)=>'screens/'+no+'-'+phase+'.webp?v='+previewVersion;
const desktop=matchMedia('(min-width: 811px) and (min-height: 540px)');
const pane=$('#side-demo'),picture=$('#side-image'),notice=$('#side-caption');
let selected=catalog.find(d=>d.no===776), generation=0;
// One active design video, shared by the dock, the detail view and the large view.
const clip=document.createElement('video');
clip.className='film';
clip.playsInline=clip.muted=clip.defaultMuted=clip.loop=true;
clip.setAttribute('aria-hidden','true');
clip.preload='none';
const controlButtons=$$('[data-motion]');
let dockVisible=false;
let sourceKey='',pending=0,blocked=false;
function syncFilm(){
 const detail=viewer.open, light=$('#lightbox').open;
 const target=light&&detail?$('#zoom-film'):detail&&!light?$('#viewer-film'):!light&&desktop.matches&&dockVisible?$('#side-zoom'):null;
 const playable=!!target&&!document.hidden;
 const key=selected.no+'-cycle';
 if(sourceKey!==key){
   ++pending;clip.pause();clip.classList.remove('ready');
   clip.removeAttribute('src');clip.load();sourceKey=key;blocked=false;
   startAt=holdStarts[mode]??0;lastIndex=-1;lastPhase='';setSample(startAt);
 }
 for(const b of controlButtons){
   const paused=stopped||blocked;
   b.setAttribute('aria-label',paused?'Play preview':'Pause preview');
   b.title=b.getAttribute('aria-label');b.querySelector('use').setAttribute('href',paused?'#play':'#pause');
   if(b.querySelector('span'))b.querySelector('span').textContent=paused?'Play':'Pause';
 }
 if(!playable){clip.pause();return}
 if(clip.parentElement!==target)target.appendChild(clip);
 if(stopped||blocked){clip.pause();return}
 if(!clip.hasAttribute('src')){
  clip.poster=screenUrl(selected.no,level);
  clip.src='films/'+key+'.mp4?v='+previewVersion;
 }
 if(clip.paused){
   const turn=++pending;
   clip.play().then(()=>{if(turn===pending&&key===sourceKey)clip.classList.add('ready')}).catch(e=>{
    if(turn!==pending||e.name==='AbortError')return;
    blocked=true;syncFilm();
   });
 }
}
clip.addEventListener('playing',()=>{if(!stopped&&!clip.seeking)clip.classList.add('ready')});
clip.addEventListener('error',()=>{
 if(!clip.hasAttribute('src'))return;
 clip.classList.remove('ready');blocked=true;notice.textContent='Still preview · Simulated readings';syncFilm();
});
for(const b of controlButtons)b.onclick=()=>{stopped=!(stopped||blocked);if(blocked&&clip.error){sourceKey=''}blocked=false;sync()};
new IntersectionObserver(([entry])=>{dockVisible=entry.isIntersecting;syncFilm()},{threshold:0.01}).observe($('#side-demo'));
desktop.addEventListener('change',sync);

// Each design has one continuous film: steady cool, heat, steady hot, cool down.
const samples=[["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","812 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","815 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.82 GHz","64 W","1.08 V","817 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.82 GHz","64 W","1.08 V","819 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.82 GHz","64 W","1.08 V","819 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.82 GHz","64 W","1.08 V","819 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.82 GHz","64 W","1.08 V","817 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.82 GHz","64 W","1.08 V","816 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","815 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","814 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","814 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","814 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","815 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","815 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","814 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","812 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","810 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","808 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","805 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","804 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","803 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","804 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","805 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","808 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","810 RPM","49 \u00B0C","25 %","20.6 / 93.7 GB"],["54 \u00B0C","32 %","4.83 GHz","65 W","1.08 V","826 RPM","49 \u00B0C","26 %","21.3 / 93.7 GB"],["56 \u00B0C","34 %","4.84 GHz","67 W","1.09 V","868 RPM","51 \u00B0C","28 %","23.3 / 93.7 GB"],["58 \u00B0C","38 %","4.86 GHz","71 W","1.10 V","930 RPM","53 \u00B0C","32 %","26.5 / 93.7 GB"],["60 \u00B0C","42 %","4.89 GHz","76 W","1.11 V","1010 RPM","56 \u00B0C","36 %","30.6 / 93.7 GB"],["63 \u00B0C","47 %","4.92 GHz","81 W","1.13 V","1104 RPM","59 \u00B0C","41 %","35.4 / 93.7 GB"],["67 \u00B0C","52 %","4.96 GHz","87 W","1.15 V","1209 RPM","62 \u00B0C","47 %","40.8 / 93.7 GB"],["70 \u00B0C","58 %","5.00 GHz","94 W","1.17 V","1322 RPM","66 \u00B0C","53 %","46.6 / 93.7 GB"],["74 \u00B0C","64 %","5.04 GHz","101 W","1.19 V","1439 RPM","70 \u00B0C","60 %","52.6 / 93.7 GB"],["78 \u00B0C","71 %","5.08 GHz","108 W","1.20 V","1556 RPM","74 \u00B0C","66 %","58.5 / 93.7 GB"],["81 \u00B0C","77 %","5.12 GHz","115 W","1.22 V","1671 RPM","78 \u00B0C","73 %","64.3 / 93.7 GB"],["85 \u00B0C","83 %","5.16 GHz","121 W","1.24 V","1777 RPM","81 \u00B0C","79 %","69.7 / 93.7 GB"],["88 \u00B0C","88 %","5.19 GHz","126 W","1.26 V","1872 RPM","84 \u00B0C","85 %","74.5 / 93.7 GB"],["90 \u00B0C","92 %","5.22 GHz","131 W","1.27 V","1952 RPM","87 \u00B0C","89 %","78.6 / 93.7 GB"],["92 \u00B0C","95 %","5.24 GHz","135 W","1.28 V","2012 RPM","89 \u00B0C","93 %","81.8 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","137 W","1.29 V","2049 RPM","91 \u00B0C","96 %","83.8 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2060 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2057 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","96 %","5.26 GHz","138 W","1.29 V","2055 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","96 %","5.26 GHz","138 W","1.29 V","2053 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","96 %","5.26 GHz","138 W","1.29 V","2053 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","96 %","5.26 GHz","138 W","1.29 V","2053 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","96 %","5.26 GHz","138 W","1.29 V","2055 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","96 %","5.26 GHz","138 W","1.29 V","2056 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2057 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2058 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2058 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2058 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2057 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2057 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2058 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2060 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2062 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2064 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2067 RPM","91 \u00B0C","96 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2068 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2069 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2068 RPM","91 \u00B0C","97 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2067 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","98 %","5.26 GHz","138 W","1.29 V","2064 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["94 \u00B0C","97 %","5.26 GHz","138 W","1.29 V","2062 RPM","91 \u00B0C","98 %","84.5 / 93.7 GB"],["93 \u00B0C","96 %","5.25 GHz","137 W","1.29 V","2041 RPM","90 \u00B0C","97 %","83.6 / 93.7 GB"],["92 \u00B0C","93 %","5.24 GHz","134 W","1.28 V","1989 RPM","89 \u00B0C","94 %","81.0 / 93.7 GB"],["89 \u00B0C","89 %","5.21 GHz","129 W","1.27 V","1910 RPM","86 \u00B0C","89 %","77.0 / 93.7 GB"],["86 \u00B0C","83 %","5.17 GHz","123 W","1.25 V","1810 RPM","83 \u00B0C","83 %","71.8 / 93.7 GB"],["82 \u00B0C","77 %","5.13 GHz","116 W","1.23 V","1694 RPM","79 \u00B0C","76 %","65.9 / 93.7 GB"],["78 \u00B0C","71 %","5.09 GHz","109 W","1.21 V","1567 RPM","74 \u00B0C","68 %","59.3 / 93.7 GB"],["74 \u00B0C","64 %","5.04 GHz","101 W","1.19 V","1434 RPM","70 \u00B0C","60 %","52.6 / 93.7 GB"],["70 \u00B0C","57 %","4.99 GHz","93 W","1.16 V","1300 RPM","66 \u00B0C","52 %","45.8 / 93.7 GB"],["66 \u00B0C","50 %","4.95 GHz","86 W","1.14 V","1172 RPM","61 \u00B0C","44 %","39.2 / 93.7 GB"],["62 \u00B0C","43 %","4.91 GHz","79 W","1.12 V","1054 RPM","57 \u00B0C","38 %","33.3 / 93.7 GB"],["59 \u00B0C","38 %","4.87 GHz","73 W","1.10 V","953 RPM","54 \u00B0C","32 %","28.1 / 93.7 GB"],["56 \u00B0C","33 %","4.84 GHz","68 W","1.09 V","874 RPM","51 \u00B0C","27 %","24.1 / 93.7 GB"],["55 \u00B0C","31 %","4.83 GHz","65 W","1.08 V","823 RPM","50 \u00B0C","24 %","21.5 / 93.7 GB"],["54 \u00B0C","30 %","4.82 GHz","64 W","1.08 V","807 RPM","49 \u00B0C","23 %","20.6 / 93.7 GB"],["54 \u00B0C","31 %","4.82 GHz","64 W","1.08 V","809 RPM","49 \u00B0C","24 %","20.6 / 93.7 GB"]];
const displays=['temp','load','clock','power','volt','fan','gpu','pct','ram'].map(id=>document.getElementById('board-'+id));
const macro=document.querySelector('.macro');
let mode='auto',lastIndex=-1,lastPhase='',startAt=null;
const holdStarts={cool:0,hot:5};
const phaseAt=t=>t<3?'Cold':t<5?'Heating':t<8?'Hot':'Cooling';
function setSample(t){
 const frame=Math.round(t*24)%240, index=Math.floor(frame/3);
 if(index===lastIndex)return;
 lastIndex=index;
 const phase=phaseAt(frame/24);
 if(lastPhase!==phase){
   lastPhase=phase;
   notice.textContent=phase+' · Simulated readings';
   pane.dataset.phase=phase.toLowerCase();
 }
 const row=samples[index];
 const heat=Math.max(0,Math.min(1,(parseInt(row[0])-55)/38));
 macro.style.setProperty('--heat',heat);
 macro.classList.toggle('hot',parseInt(row[0])>=90);
 displays.forEach((el,i)=>{if(el.textContent!==row[i])el.textContent=row[i]});
}
function seekPhase(t){
 startAt=t;
 setSample(t);
 if(clip.readyState>=1&&clip.hasAttribute('src')){
   clip.currentTime=t;
   startAt=null;
 }
}
function updateFrame(t){
 if(!clip.hasAttribute('src')||clip.seeking||clip.readyState<2||startAt!==null)return;
 if(mode!=='auto'&&!stopped&&!clip.paused){
   // Reuse the stable part of the same clip while the user holds a temperature.
   if(mode==='cool'&&t>=3&&t<8){seekPhase(0);return}
   if(mode==='hot'&&(t>=8||t<3)){seekPhase(5);return}
 }
 setSample(t);
}
clip.addEventListener('loadedmetadata',()=>{if(startAt!==null)seekPhase(startAt)});
clip.addEventListener('seeked',()=>{
 if(!clip.seeking&&clip.readyState>=2){
   updateFrame(clip.currentTime);
   if(!stopped)clip.classList.add('ready');
 }
});
if(clip.requestVideoFrameCallback){
 const follow=(_,frame)=>{
   clip.requestVideoFrameCallback(follow);
   if(Math.abs(frame.mediaTime-clip.currentTime)<.25)updateFrame(frame.mediaTime);
 };
 clip.requestVideoFrameCallback(follow);
}else{
 clip.addEventListener('timeupdate',()=>updateFrame(clip.currentTime));
}
function changeLoad(next){
 if(mode===next)return;
 const t=startAt??clip.currentTime;
 mode=next;
 level=next==='hot'?'hot':'cool';
 const instant=stopped||blocked||clip.readyState<2||reduce.matches;
 let at=holdStarts[next]??0;
 if(!instant&&next!=='auto'){
   if(next==='hot')at=t<3?3:t<8?t:3+2*Math.max(0,(9.75-t)/1.75);
   else at=t<3||t>=8?t:t>=5?8:8+1.75*(5-t)/2;
 }
 if(instant)clip.classList.remove('ready');
 if(Math.abs(at-t)>.001||instant)seekPhase(at);
 renderSide();
}
const bar=document.getElementById('side-demo');
function pinBar(){
 bar.classList.toggle('pinned',bar.getBoundingClientRect().top<=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav'))+1);
}
window.addEventListener('scroll',pinBar,{passive:true});
window.addEventListener('resize',pinBar);
pinBar();

function displayName(d){
 return pad(d.no)+' · '+families[d.group]+(code(d)?' · '+code(d):'');
}
function selectedCard(){
 for(const el of $$('.tile')){
  const active=+el.dataset.id===selected.no;
  el.setAttribute('aria-pressed',String(active));
  if(active)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
 }
}
function renderSide(){
 const d=selected;
 const serial=++generation;
 const phase=level==='cool'?'Cold':'Hot';
 $('#side-name').textContent=d.name;
 $('#side-num').textContent=pad(d.no);
 $('#side-group').textContent=families[d.group];
 $('#side-demo').dataset.mode=level;
 for(const b of $$('#side-mode button')) b.setAttribute('aria-pressed',String(b.dataset.key===mode));
 const src=screenUrl(d.no,level);
 picture.alt=d.name+' · '+phase+' · simulated readings';
 if(picture.getAttribute('src')!==src){
  picture.src=src;
  if(!reduce.matches)picture.animate([{opacity:.68},{opacity:1}],{duration:145});
 }
 pane.querySelectorAll('[data-step]').forEach(el=>el.disabled=found.length<2);
 selectedCard();
 const preload=new Image();
 preload.src=screenUrl(d.no,level==='cool'?'hot':'cool');
 preload.decode().catch(()=>{if(serial===generation)notice.textContent='Preview unavailable'});
 if(viewer.open)updateDesign();
 syncFilm();
}
function updateDesign(){
 const d=selected;
 $('#family').textContent=displayName(d);
 $('#look-title').textContent=d.name;
 $('#look').alt=d.name+' with '+(level==='cool'?'cold':'hot')+' sample readings';
 $('#look').src=screenUrl(d.no,level);
 $('#loads').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===mode)));
 $('.change').hidden=sequence.length<2;
}
function openFull(){
 updateDesign();
 show(viewer);
}
function choose(d){
 if(selected!==d){mode='auto';level='cool'}
 selected=d;
 current=sequence.indexOf(d);
 renderSide();
}
function navigate(step){
 if(!sequence.length)return;
 const idx=sequence.indexOf(selected);
 choose(sequence[(idx+step+sequence.length)%sequence.length]);
}
function alignSide(){
 sequence=found;
 pane.hidden=false;
 if(!found.length){renderSide();return}
 choose(found.includes(selected)?selected:found[0]);
}
function temp(k){changeLoad(k)}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-id]');if(!b)return;
 const item=catalog.find(d=>d.no===+b.dataset.id);
 if(!item)return;
 if(!b.classList.contains('tile')){
  collection=-1;search.value='';shown=12;mode='auto';level='cool';selected=item;refresh();
 }
 sequence=found;
 choose(item);
 if(!desktop.matches)openFull();
 else if(!b.classList.contains('tile'))$('#designs').scrollIntoView({behavior:'instant'});
});
$('#prev').onclick=()=>navigate(-1);$('#next').onclick=()=>navigate(1);
for(const b of $$('#side-demo [data-step]'))b.onclick=()=>navigate(+b.dataset.step);
$('#side-zoom').onclick=openFull;
for(const area of [pane,viewer])area.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigate(e.key==='ArrowLeft'?-1:1)}
});
toggles('#loads',temp);
toggles('#side-mode',temp);
refresh();

const copy={
  profiles:'Export your settings, profiles and favourites to a JSON file. Import restores a 2.0.0 backup after confirmation. Pulse saves a copy of the current settings first.',
  sensors:$('#studio-text').textContent,
  designs:'Search across collections by name or number. Hover to see a design move, select the heart to save it or use Load test to simulate high temperatures.',
  cooling:'Turn on Other fans to see additional fan speeds. SYS 1, SYS 2 and Pump have separate controls. Carbon Mist shows them inside the case, above the CPU.',
  water:'Choose Original or one of nine coolant colours. Turn on Network pulses to see traffic in the download and upload indicators on Sapphire Socket.',
  appearance:'Glass scale is on by default. Turn it off for clear glass. Choose Black Titanium, Chrome or Black Diamond and adjust the readings.',
  layout:'Set the vertical width from 300 to 740 pixels. New profiles start at 460 pixels. Choose a monitor and dock Pulse to any edge.'
};
toggles('#settings',(k,b)=>{
  $('#studio-text').textContent=copy[k];
  const img=$('#studio .enlarge img');img.src='art/settings-'+k+'.png?v=200';img.alt='Pulse Design Studio, '+b.textContent;
});
toggles('#edges',k=>{
  const img=$('.monitor img');img.src='art/'+k+'.webp?v=200';img.alt='Classic Tank on the '+k+' edge of the monitor';
});
function enlarge(img){
  $('#lightbox').classList.toggle('animated',img.id==='look');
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
