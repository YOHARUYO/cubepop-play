/* Additional stage results. The game supplies all values, including garden completion. */
(function(root){
 'use strict';
 const cube=`<svg class="rsIcon" aria-hidden="true" viewBox="0 0 40 40">
  <defs>
   <linearGradient id="rsCubeFace" x2="0.28" y2="1">
    <stop stop-color="#93f4ff"/><stop offset=".32" stop-color="#37c9fd"/><stop offset="1" stop-color="#168bd7"/>
   </linearGradient>
   <linearGradient id="rsCubeSide" x2=".4" y2="1">
    <stop stop-color="#21abf4"/><stop offset="1" stop-color="#1157aa"/>
   </linearGradient>
  </defs>
  <path fill="#125ba9" d="M5 12q0-3 3-4L24 4q3-.6 5 1l6 5q2 2 2 5v15q0 3-3 4L16 38q-3 .6-5-1l-5-5q-2-2-2-5z"/>
  <path fill="url(#rsCubeSide)" d="M4 13q0-3 3-3l25-1 4 4v16q0 3-3 4L16 37q-3 .6-5-1l-5-5q-2-2-2-5z"/>
  <path fill="#74dcff" d="M6 9q1-1 3-1l15-4q3-.6 5 1l6 5-23 5z"/>
  <path fill="url(#rsCubeFace)" stroke="#53cbfc" stroke-width="1.2" d="M12 18q0-3 3-4l18-4q3-.7 3 3v15q0 3-3 4l-18 4q-3 .6-3-3z"/>
  <path d="M14 20q0-4 3-4.5l12-3M7 10l16-4" fill="none" stroke="#e3fcff" stroke-width="1.7" stroke-linecap="round"/>
  <path fill="#1166b6" d="M24 16.5l6 5.5-6 8-6-5z"/>
 </svg>`;
 const cup=`<svg class="rsIcon" aria-hidden="true" viewBox="0 0 40 40">
  <defs>
   <linearGradient id="rsCup" x1="0" y1="0" x2="1" y2=".26">
    <stop stop-color="#eca020"/><stop offset=".2" stop-color="#fff9bb"/><stop offset=".45" stop-color="#ffdd63"/><stop offset=".8" stop-color="#ffbd27"/><stop offset="1" stop-color="#da7710"/>
   </linearGradient>
  </defs>
  <path d="M11 9H4q0 12 11 12M29 9h7q0 12-11 12" fill="none" stroke="#d97a09" stroke-width="4" stroke-linejoin="round"/>
  <path d="M11 8H4q0 11 11 12M29 8h7q0 11-11 12" fill="none" stroke="#ffda52" stroke-width="2.6" stroke-linejoin="round"/>
  <path fill="url(#rsCup)" stroke="#d98c13" stroke-width="1.1" d="M10 5h20v6q0 11-8 14v2q0 3 5 4v2H13v-2q5-1 5-4v-2q-8-3-8-14z"/>
  <rect x="8.5" y="3" width="23" height="4" rx="2" fill="url(#rsCup)" stroke="#e29919"/>
  <path d="M11 4h14M13 9q0 8 3 10" fill="none" stroke="#fffcdc" stroke-width="1.8" stroke-linecap="round"/>
  <rect x="10" y="31" width="20" height="7" rx="2" fill="#264668"/>
  <rect x="11" y="31" width="18" height="4" rx="1.6" fill="#4777a6"/>
  <rect x="16" y="32" width="8" height="3" rx="1" fill="#ffe98c"/>
 </svg>`;
 const picture=name=>'<img class="rsIcon" alt="" src="assets/pastel-garden/'+name+'">';
 function notice(area,label,detail){
  const note=document.createElement('p'),title=document.createElement('strong'),text=document.createElement('span');
  note.className='resultNotice';title.textContent=label;text.textContent=detail;
  note.append(title,text);area.append(note);
 }
 function render(area,{n,used,best,record,stars,complete,developer,challenge,totalStars}){
  if(developer)return notice(area,'개발자 플레이',used+'수 사용 · 기록 미저장');
  if(n<=6)return notice(area,n===6?'연습 완료':'연습 '+n+' / 6',n===6?'이제 직접 길을 찾아보세요':'다음 연습도 도전해 보세요');
  const list=document.createElement('dl');
  list.className='resultStats';list.setAttribute('aria-label','플레이 기록과 보상');
  function add(type,icon,name,value,description){
   const item=document.createElement('div'),label=document.createElement('dt'),amount=document.createElement('dd');
   item.dataset.stat=type;
   label.innerHTML=icon;label.append(document.createTextNode(name));
   label.setAttribute('aria-label',description);
   amount.textContent=value;
   item.append(label,amount);list.append(item);
   return item;
  }
  add('used',cube,'사용한 수',used+'수','이번 판에 사용한 수');
  const personal=add('best',cup,'최소 기록',best+'수','이 스테이지를 클리어한 최소 사용 수');
  if(record){
   const ribbon=document.createElement('span');ribbon.className='rsRibbon';ribbon.textContent='신기록!';
   personal.querySelector('dt').append(ribbon);
   personal.querySelector('dt').setAttribute('aria-label','최소 사용 수 신기록');
  }
  add('heart',picture('heart-full.svg'),'하트 회복','+1개','클리어로 회복한 하트');
  if(complete){
   list.classList.add('rsGarden');
   add('stars',picture('score-star-earned.png'),'정원 별',stars+' / 30','이 정원에서 모은 별');
  }
  area.append(list);
  if(n===50&&complete&&Number.isFinite(totalStars)){
   notice(area,'전체 별 '+totalStars+' / 150',challenge?(totalStars===150?'남은 도장 ':'다음 도전 ')+challenge+'단계':'도장 44개 완성!');
  }
 }
 // Use the same symbols as the active HUD and group every outstanding
 // objective before the tip. The end screen never changes the run's ledger.
 function failure({n,remaining,extra,hearts,tip}){
  const $=id=>document.getElementById(id),overlay=$('overlay');
  overlay.dataset.kind='fail';
  $('ovStars').textContent='STAGE '+n;
  $('ovTitle').textContent='횟수를 다 썼어요';
  const sub=$('ovSub');
  sub.innerHTML='<div class="failSummary"><span>남은 목표</span></div><div class="cpRemaining" role="list" aria-label="남은 목표"></div><div class="retryTip"></div>';
  if(hearts!=null){
   const counter=document.createElement('span');counter.className='failedHeart';
   counter.innerHTML=picture('heart-full.svg')+'<span id="failedHeartValue">하트 '+hearts+' / 5</span>';
   sub.querySelector('.failSummary').append(counter);
  }
  const list=sub.querySelector('.cpRemaining');
  const shapes=['원','삼각형','사각형','별','마름모','하트'];
  const special={ice:['얼음','층'],vine:['덩굴','칸'],door:['문','개'],star:['별자리','개']};
  function card(icon,label,value,hex){
   const item=document.createElement('div');item.className='cpRemainingItem';
   item.setAttribute('role','listitem');item.setAttribute('aria-label',label+' '+value+' 남음');
   item.innerHTML='<span class="failSymbol" aria-hidden="true">'+icon+'</span><span class="failName">'+label+'</span><b>'+value+'</b>';
   if(hex)item.querySelector('.failSymbol').style.color=hex;
   list.append(item);
  }
  for(const {shape,remaining:count,hex} of remaining){
   const icon=root.CubePopSymbols.svg(shape).replace('-.5 -.5 1 1','-.26 -.26 .52 .52');
   card(icon,shapes[shape],count+'개',hex);
  }
  for(const {type,left} of extra){
   const [label,unit]=special[type];
   card(root.GimmickArt.icon(type),label,left+unit);
  }
  const hint=sub.querySelector('.retryTip');
  hint.innerHTML=($('guideMove').querySelector('.hintLamp')?.outerHTML||'')+'<span></span>';
  hint.querySelector('span').textContent=tip;
  $('ovBtns').innerHTML='<button type="button" class="primary" onclick="restartStage()"><span id="retryLabel" data-empty="'+(hearts===0)+'">'+(hearts===0?'하트 확인':'다시 도전')+'</span></button><button type="button" onclick="exitToMap()">지도로</button>';
 }
 root.ResultStats={render,failure};
})(window);
