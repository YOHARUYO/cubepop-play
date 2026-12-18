// The passport reads existing campaign progress. Only Journey.record grants a stamp.
(function(root){
 'use strict';
 const $=id=>document.getElementById(id),dialog=$('album'),holder=$('stampSheets');
 const book=$('gardenBook');
 const gardens=[
  ['사암','sandstone'],['산토리니','coast'],['알프스','alps'],['왕실','royal'],['별빛','astral']
 ].map(([name,theme],i)=>{
  const start=i===0?7:i*10+1,end=(i+1)*10;
  return {name:name+' 정원',banner:'assets/home-map/map-banner-'+theme+'.webp',
   stages:Array.from({length:end-start+1},(_,j)=>start+j)};
 });
 const all=gardens.flatMap(g=>g.stages);
 const earned=n=>!!progress.stamps?.[n];
 const art=n=>root.StampArt.svg(n);
 const nameOf=n=>root.StampArt.name(n);
 let missions,page=0,selected;
 const selection=new Map();
 const globe='<svg aria-hidden="true" viewBox="0 0 30 34" width="26" height="30" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="2" width="24" height="30" rx="4" fill="#21496a" stroke="#173551"/><path d="M7 3v28" stroke="#123955"/><circle cx="17" cy="15" r="7"/><ellipse cx="17" cy="15" rx="3.1" ry="7"/><path d="M10 15h14M13 26h8" stroke-linecap="round"/></svg>';
 book.innerHTML=globe+'<span>여권</span>';
 const home=document.createElement('button');home.id='homePassport';home.type='button';
 home.innerHTML=globe+'<span>여권</span>';document.body.append(home);
 for(const b of [book,home]){
  b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','정원 여권 열기');
  b.onclick=()=>root.Journey.album();
 }
 function tab(cards){
  $('stampsTab').setAttribute('aria-pressed',String(!cards));$('cardsTab').setAttribute('aria-pressed',String(cards));
  if(cards){
   const count=$('postcards').querySelectorAll('[data-earned=true]').length;
   $('cardCollection').querySelector('p').textContent=count===gardens.length?'정원 엽서를 모두 모았어요!':
    count?'정원 엽서 '+gardens.length+'장 중 '+count+'장을 모았어요.':'한 정원을 완주하면 엽서가 열려요.';
  }
  $('gardenJournal').hidden=cards;$('cardCollection').hidden=!cards;
  $('cardCollection').scrollTop=0;dialog.scrollTop=0;
 }
 $('stampsTab').onclick=()=>tab(false);$('cardsTab').onclick=()=>tab(true);
 $('closeBook').onclick=()=>dialog.close();
 dialog.addEventListener('pointerdown',e=>e.stopPropagation());
 dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 });
 function visit(n){
  if(!isStageUnlocked(n))return;
  dialog.close();
  if($('overlay').classList.contains('show')){
   $('overlay').classList.remove('show');root.CorePlay?.close?.();
   goMap();
  }
  startStage(n-1);
 }
 // The binding, navigation controls and action button stay in place when a page turns.
 const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>';
 holder.innerHTML='<section id="passportLeaf" class="passportLeaf" aria-labelledby="stampGarden">'+
   '<div class="passportView"><h3 id="stampGarden"></h3><span id="stampRange"></span><strong id="stampCount"></strong></div>'+
   '<div class="stampRow"></div></section>'+
  '<nav class="passportPager" aria-label="정원별 도장 넘기기">'+
   '<button type="button" id="passportPrev" aria-controls="passportLeaf">'+arrow+'</button>'+
   '<div role="status" aria-atomic="true"><span id="passportPage" aria-hidden="true"></span><span id="passportAnnouncement"></span><span class="pageDots" aria-hidden="true">'+
    gardens.map(()=>'<i></i>').join('')+'</span></div>'+
   '<button type="button" id="passportNext" aria-controls="passportLeaf">'+arrow+'</button></nav>';
 const leaf=holder.querySelector('.passportLeaf'),row=holder.querySelector('.stampRow');
 const prev=$('passportPrev'),next=$('passportNext'),journal=$('gardenJournal'),detail=$('stampDetail');
 detail.innerHTML='<div class="stampInfo"><strong></strong><span></span></div><button type="button"></button><small></small>';
 const action=detail.querySelector('button');
 action.onclick=()=>visit(selected);
 function select(n){
  selected=n;selection.set(page,n);
  for(const b of row.children)b.setAttribute('aria-pressed',String(+b.dataset.stamp===n));
  const done=earned(n),can=isStageUnlocked(n);
  detail.dataset.state=done?'earned':can?'open':'locked';
  detail.querySelector('strong').textContent=n+'단계 · '+nameOf(n);
  detail.querySelector('span').textContent=missions[n][0];
  action.textContent=can?(done?'다시 하기':'도전하기'):'잠김';
  action.setAttribute('aria-label',n+'단계 '+action.textContent);
  action.disabled=!can;
  detail.querySelector('small').textContent=!can?(n-1)+'단계를 완료하면 열려요.':
   developerMode?'개발자 모드에서는 도장이 저장되지 않아요.':
   done?'여권에 찍은 도장은 계속 남아요.':'챌린지를 달성하고 스테이지를 클리어하세요.';
 }
 function stampButton(n,highlight){
  const b=document.createElement('button');b.type='button';b.dataset.stamp=n;
  const done=earned(n),unlocked=isStageUnlocked(n),name=nameOf(n);
  b.className='stampSlot'+(done?' earned':'')+(unlocked?'':' locked')+(highlight===n&&done?' fresh':'');
  b.style.setProperty('--tilt',[-9,8,-5,11,4,-8,6][n%7]+'deg');
  b.setAttribute('aria-label',n+'단계 '+name+', '+missions[n][0]+', '+(done?'획득':unlocked?'미획득':'잠김'));
  b.setAttribute('aria-controls','stampDetail');
  b.innerHTML='<span class="passportMark">'+art(n)+'</span><span class="sealIndex">'+n+'</span>';
  if(page===0){
   const label=document.createElement('span');label.className='sealName';label.textContent=name;
   b.append(label);
  }
  b.onclick=()=>select(n);
  return b;
 }
 function draw(index,highlight){
  const garden=gardens[index],list=garden.stages,got=list.filter(earned).length;
  page=index;holder.dataset.page=index+1;
  const banner=leaf.querySelector('.passportView');
  banner.style.backgroundImage='url("'+garden.banner+'")';
  $('stampGarden').textContent=garden.name;
  $('stampRange').textContent=list[0]+'~'+list.at(-1)+'단계';
  $('stampCount').textContent='도장 '+got+' / '+list.length;
  $('stampCount').classList.toggle('complete',got===list.length);
  row.replaceChildren(...list.map(n=>stampButton(n,highlight)));
  prev.disabled=page===0;next.disabled=page===gardens.length-1;
  prev.setAttribute('aria-label',prev.disabled?'이전 정원 없음':'이전 정원 · '+gardens[page-1].name);
  next.setAttribute('aria-label',next.disabled?'다음 정원 없음':'다음 정원 · '+gardens[page+1].name);
  $('passportPage').textContent=(index+1)+' / '+gardens.length;
  $('passportAnnouncement').textContent=garden.name+' · '+gardens.length+'쪽 중 '+(page+1)+'쪽, 도장 '+list.length+'개 중 '+got+'개 획득';
  holder.querySelectorAll('.pageDots i').forEach((dot,i)=>dot.classList.toggle('active',i===page));
  select(highlight||selection.get(index)||list.find(n=>isStageUnlocked(n)&&!earned(n))||list.find(n=>!earned(n))||list[0]);
 }
 function turn(index){
  if(!gardens[index]||index===page)return;
  const focus=document.activeElement,direction=index-page;
  draw(index);
  if(focus?.classList.contains('stampSlot')||focus?.disabled)row.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  if(leaf.animate&&root.matchMedia('(prefers-reduced-motion: no-preference)').matches){
   leaf.animate([{transform:'translateX('+Math.sign(direction)*14+'px)',opacity:.45},{transform:'translateX(0)',opacity:1}],
    {duration:180,easing:'ease-out'});
  }
 }
 prev.onclick=()=>turn(page-1);
 next.onclick=()=>turn(page+1);
 dialog.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.stopPropagation();return;}
  if(journal.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
  const index={ArrowLeft:page-1,ArrowRight:page+1,Home:0,End:gardens.length-1}[e.key];
  if(!Number.isInteger(index))return;
  e.preventDefault();e.stopPropagation();turn(index);
 });
 let swipe=null,swiped=false;
 leaf.addEventListener('pointerdown',e=>{
  swiped=false;
  swipe=e.isPrimary!==false&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
 });
 leaf.addEventListener('pointercancel',()=>{swipe=null;});
 leaf.addEventListener('pointerup',e=>{
  if(!swipe||e.pointerId!==swipe.id)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
  swipe=null;
  if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.5)return;
  swiped=true;turn(page+(dx<0?1:-1));
 });
 leaf.addEventListener('click',e=>{
  if(swiped&&e.detail){e.preventDefault();e.stopPropagation();}
 },true);
 function open(defs,highlight){
  missions=defs;selection.clear();swipe=null;swiped=false;
  $('passportTotal').textContent='도장 '+all.filter(earned).length+' / '+all.length;
  const target=all.includes(highlight)?highlight:null;
  draw(Math.floor(((target||progress.unlocked)-1)/10),target);
  tab(false);dialog.inert=false;
  if(!dialog.hasAttribute('open'))dialog.showModal();
  dialog.scrollTop=0;journal.scrollTop=0;
 }
 function showReward(area,n,fresh){
  const b=document.createElement('button');b.type='button';
  b.className='earnedSeal'+(fresh?' fresh':'')+(earned(n)?' collected':'');
  const text=fresh?'새 도장 획득!':earned(n)?'내 여행 도장':'다음 챌린지';
  b.innerHTML='<span class="passportMark">'+art(n)+'</span><span><b>'+text+'</b><small></small></span><em>여권 ›</em>';
  b.querySelector('small').textContent=earned(n)?nameOf(n):missions[n][0];
  b.onclick=()=>root.Journey.album(n);
  area.append(b);
 }
 root.Passport={open,visit,result:(defs,area,n,fresh)=>{missions=defs;showReward(area,n,fresh);}};
})(window);
