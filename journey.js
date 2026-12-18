/* Player-facing garden journey. All moves are still owned by the two game engines. */
(function(root){
 'use strict';
 const R=root.CubePopGimmicks,light=$('guideMove'),fast=$('fastEnd'),sound=$('toneOn');
 const gardens=['사암','산토리니','알프스','왕실','별빛'];
 const words={N:'위로',S:'아래로',E:'오른쪽으로',W:'왼쪽으로'};
 const names=['빨간 원','노란 삼각형','초록 사각형','하늘색 별','보라 마름모','주황 하트'];
 const line=document.createElement('div'),practice=document.createElement('div');
 const challengeSlot=document.createElement('div'),challengeGuide=document.createElement('div');
 challengeSlot.className='challengeSlot';challengeGuide.className='challengeGuide';
 line.id='journeyStatus';line.setAttribute('role','status');line.hidden=true;
 document.querySelector('.goalsCard').append(line);
 practice.id='practiceGoal';practice.hidden=true;$('goals').parentNode.append(practice);
 let hint=null,rush=false,lastMoves=null,lastIce=null,stuck=0,ctx;
 for(const input of [fast,sound]){
  const key='cubepop_journey_'+input.id;
  try{input.checked=localStorage.getItem(key)==='1';}catch(_){}
  input.addEventListener('change',()=>{
   try{localStorage.setItem(key,input.checked?'1':'0');}catch(_){}
   if(input===sound&&sound.checked){unlockAudio();chime([523,659]);}
  });
 }
 function unlockAudio(){
  if(!sound.checked||!root.AudioContext)return;
  try{ctx??=new root.AudioContext();root.CubePopImpactAudio?.connect(ctx);if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch(_){}
 }
 document.addEventListener('pointerdown',unlockAudio,{passive:true,capture:true});
 document.addEventListener('pointerdown',()=>{
  if(root.BonusFinale?.active())root.BonusFinale.skip();
 },{passive:true,capture:true});
 function chime(notes){
  if(!sound.checked||!ctx||ctx.state!=='running')return;
  notes.forEach((freq,i)=>{
   const at=ctx.currentTime+.085*i,osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.frequency.value=freq;osc.type='sine';osc.connect(gain);gain.connect(ctx.destination);
   gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(.055,at+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,at+.24);osc.start(at);osc.stop(at+.25);
  });
 }
 // Optional stamps reward different ways to play, never gate a level.
 // Only real clears before bonus time count. Save on victory, not during play.
 const missions={
  7:['한 번에 4개 이상 맞추기',p=>p.matched>=4],
  8:['줄 폭탄 만들기',p=>p.line],
  9:['3연쇄 만들기',p=>p.combo>=3],
  10:['목표색 2종 함께 지우기',p=>p.colors>=2],
  11:['한 번에 목표색 6개 지우기',p=>p.targetCount>=6],
  12:['가로 폭탄 만들기',p=>p.types.includes('H')],
  13:['두 줄 교차해 주변 폭탄 만들기',p=>p.types.includes('A')],
  14:['5수 내 폭탄 2개 만들기',p=>p.bombs>=2&&cfgMoves-movesLeft<=5],
  15:['세로로 네 칸 이상 잇기',p=>p.vertical],
  16:['목표색 3종 함께 지우기',p=>p.colors>=3],
  17:['폭탄 총 2개 터뜨리기',p=>p.detonated>=2],
  18:['한 번에 8개 지우기',p=>p.size>=8],
  19:['다섯 칸 이어 무지개 만들기',p=>p.types.includes('W')],
  20:['폭탄 3개 만들기',p=>p.bombs>=3]
 };
 const late=root.GardenChallenges;
 for(const [n,task] of Object.entries(late.catalog))missions[n]=[task.text];
 let stamp=false,bombs=0,detonated=0;
 function checkStamp(event){
  const mission=missions[stageNo+1];
  if(!mission?.[1]||stamp||over||scoreLedger.phase!=='play')return;
  if(mission[1](event)){stamp=true;chime([659,880]);}
 }
 function combined(){
  // Two pieces are consumed even if the combination emits one blast or no rays.
  if(stageNo===16)checkStamp({detonated:2});
 }
 function track(cleared,spawns,mult,matched=0,runs=[]){
  const mission=missions[stageNo+1];if(!mission?.[1]||stamp||over)return;
  const types=Array.from(spawns.values(),s=>s.type);
  bombs+=types.length;
  const top=cleared.map(matchColor),targets=top.filter(ci=>goals.some(g=>g.ci===ci));
  detonated+=cleared.filter(e=>e.bomb).length;
  // A piece transformed into a special still belongs to the match.
  checkStamp({size:cleared.length,matched,combo:mult,
    types,bombs,detonated,colors:new Set(targets).size,targetCount:targets.length,
    vertical:runs.some(r=>r.dir==='V'&&r.len>=4),
    line:types.some(t=>t==='H'||t==='V')});
 }
 const regions=['sandstone','coast','alps','royal','astral'];
 const memories=['처음 세 칸을 이은 날','파도처럼 이어진 연쇄','얼음 속에 숨은 길','덩굴 너머의 열쇠','내 손으로 밝힌 별자리'];
 function album(highlight){
  const holder=$('postcards');holder.replaceChildren();
  gardens.forEach((name,i)=>{
   const group=range(i*10+1,10),count=group.filter(cleared).length,done=count===10;
   const tasks=group.filter(k=>missions[k]);
   const nextStage=group.find(k=>!cleared(k))||tasks.find(k=>!progress.stamps?.[k])||group.find(k=>progress.stars[k]<3)||group[0];
   const b=document.createElement('button');b.type='button';b.disabled=!isStageUnlocked(nextStage);
   b.dataset.earned=String(done);
   const art=document.createElement('img');art.src='assets/home-map/map-banner-'+regions[i]+'.webp';art.alt='';
   const title=document.createElement('strong'),detail=document.createElement('small'),action=document.createElement('span');
   title.textContent=name+' 정원  ·  ★ '+total(group)+'/30';
   detail.textContent=done?memories[i]:count+' / 10단계 완료';
   if(tasks.length)detail.textContent+='  ·  도장 '+tasks.filter(k=>progress.stamps?.[k]).length+'/'+tasks.length;
   action.textContent=b.disabled?'잠김':nextStage+'단계 ›';
   b.append(art,title,detail,action);
   b.onclick=()=>root.Passport.visit(nextStage);
   holder.append(b);
  });
  root.Passport.open(missions,highlight);
 }
 const range=(start,count)=>Array.from({length:count},(_,i)=>start+i);
 const total=nums=>nums.reduce((a,k)=>a+(progress.stars[k]||0),0);
 const cleared=k=>Object.hasOwn(progress.stars,k);
 function next(){
  const available=range(1,progress.unlocked);
  return available.find(k=>!cleared(k))||available.find(k=>progress.stars[k]<3)||
   available.find(k=>missions[k]&&!progress.stamps?.[k])||0;
 }
 function home(){
  const n=next(),label=$('resumeLabel');
  label.textContent=n===1&&!cleared(1)?'게임 시작':!n?'정원 둘러보기':
   (!cleared(n)?'이어하기':progress.stars[n]<3?'별 다시 도전':'챌린지')+'  ·  '+n+'단계';
  if(cleared(1))document.querySelector('#homeScr .homeSub').textContent=
   '정원 여행   ·   '+range(1,50).filter(cleared).length+' / 50   ·   ★ '+total(range(1,50));
 }
 function resume(){const n=next();if(n&&isStageUnlocked(n))startStage(n-1);else goMap();}
 function board(){
  if(root.GimmickPlay.active())return root.GimmickPlay.displayState();
  return {stage:stageNo+1,goals,moves:movesLeft,terrain:Array(36).fill('floor'),stars:[],locks:[],vines:[],
   cells:grid.flat().map((e,k)=>({id:e.id,k,bomb:e.btype,ci:e.ci,o:e.bomb?null:Object.fromEntries(SLOTS.map(p=>[p,colIdx(e,p)]))}))};
 }
 let pending=null,changedAt=null;
 // TutorialUI owns the mask, hand and card. A hint never becomes a lesson:
 // only the existing game engine may spend a move or award points.
 function guide(){
  if(!hint)return null;
  const a=hint.action,roll=a.type==='roll',wild=a.partner!=null||a.color!=null;
  const name=names[stageColors[hint.ci]];
  const label=wild?'무지개 1 / 2':hint.second?'완성 2 / 2':hint.steps===2?'준비 1 / 2':'힌트';
  if(armedWild&&wild){
   const target=a.partner!=null?grid.flat()[a.partner]:
    [...pickableCells].map(p=>entityAt(p)).find(e=>e&&!e.ice&&!e.vined&&matchColor(e)===a.color);
   if(!target)return null;
   return {label:'무지개 2 / 2',cost:'선택 시 1수',phase:'pick',targets:[target],title:a.partner!=null?'폭탄 합치기':'색 고르기',
    text:a.partner!=null?'빛나는 폭탄을 눌러 두 효과를 합쳐요.':'빛나는 이웃을 눌러 '+names[stageColors[a.color]]+' 큐브를 한꺼번에 지워요.'};
  }
  const cells=grid.flat();
  const targets=(roll?[...new Set([a.k,...hint.cells])]:[a.k]).map(k=>cells[k]).filter(Boolean);
  const ready=!roll&&R.finisher(root.GimmickPlay.displayState()||{});
  if(ready&&ready.k===a.k)return {label,cost:'터뜨리면 1수',phase:'tap',targets,title:'마무리 폭탄 터뜨리기',
    text:'빛나는 폭탄을 눌러 '+(ready.bomb==='H'?'가로':'세로')+' 한 줄로 남은 목표를 맞혀요.'};
  if(!roll)return {label,cost:wild?'선택 전 무료':'터뜨리면 1수',phase:'tap',targets,title:wild?'무지개 큐브 선택':'폭탄 터뜨리기',
    text:wild?'무지개 큐브를 누르면 다음에 고를 이웃을 알려 드려요.':'손끝이 가리키는 폭탄을 한 번 눌러요.'};
  const s=root.GimmickPlay.displayState();
  if(s&&!s.action&&s.stage>=29&&s.stage<=31&&s.version.includes('-journey3')&&a.k===s.intro.target[0]*6+s.intro.target[1]&&a.dir===s.intro.direction){
   const [title,text]=({
    29:['폭탄이 닿을 자리','오른쪽으로 굴려 두 겹 얼음을 얇게 만들어요. 다음에는 그 위의 세로줄을 노려 보세요.'],
    30:['십자로 주변 폭탄 만들기','위로 굴려 삼각형을 가로와 세로로 이어요. 교차점에 폭탄이 생겨요.'],
    31:['첫 덩굴 풀기','위로 굴려 덩굴 아래의 동그라미를 이어요. 남은 둘은 맨 윗줄을 노려 보세요.']
   })[s.stage];
   const five=hint.cells.filter(k=>k%6===a.k%6).length>=5||hint.cells.filter(k=>Math.floor(k/6)===Math.floor(a.k/6)).length>=5;
   if(five)return {label,cost:'이번 회전 1수',phase:'roll',targets,dir:a.dir,title:'무지개 큐브 만들기',text:words[a.dir]+' 굴려 같은 문양 다섯 개를 이어요.'};
   return {label,cost:'이번 회전 1수',phase:'roll',targets,dir:a.dir,title,text};
  }
  const ice=targets.some(e=>e.ice),star=s?.stars.some(t=>!t.lit&&hint.cells.includes(t.k));
  const key=s?.locks.some(l=>!l.open&&targets.some(e=>e.logicId===l.carrierCubeId));
  const title=hint.steps===2?'먼저 한 면 준비하기':ice?'얼음 한 겹 녹이기':key?'열쇠로 문 열기':star?'별자리 밝히기':hint.second?'이제 줄 완성하기':'같은 윗면 잇기';
  const subject=name+(stageColors[hint.ci]>=4?'가':'이');
  const text=hint.steps===2?'먼저 '+words[a.dir]+' 굴려요. 판이 멈추면 같은 줄을 완성할 수 있는지 확인해요.':
   name?'손끝의 큐브를 '+words[a.dir]+' 굴리면 '+subject+' 한 줄로 이어져요.':'손끝의 큐브를 '+words[a.dir]+' 굴려 새 윗면을 살펴보세요.';
  return {label,cost:'이번 회전 1수',phase:'roll',targets,dir:a.dir,title,text};
 }
 function clearCue(){
  if(!hint)return;
  hint=null;
  light.setAttribute('aria-pressed','false');light.setAttribute('aria-label','힌트 보기');light.title='힌트 보기';root.CorePlay?.paintButtons?.();
  root.TutorialUI.sync();
 }
 function closeHint(){
  if(!hint)return;
  cancelBoardPointers();clearCue();
  if(armedWild)unarmWild();
  status();
 }
 let mark=null,markedKey=null;
 function markFinisher(e){
  const marker=e?e.k+e.bomb:null;
  if(markedKey===marker)return;
  markedKey=marker;
  if(!e){mark?.remove();return;}
  if(!mark){
   mark=document.createElementNS('http://www.w3.org/2000/svg','svg');
   mark.setAttribute('viewBox','0 0 1536 1536');mark.id='finishMark';mark.setAttribute('aria-hidden','true');
  }
  const f=root.CubePopFrame.topFace((e.k%6)*72,Math.floor(e.k/6)*72);
  const transform='translate('+(f.x+f.w/2)+' '+(f.y+f.h/2)+') scale('+f.w/200+' '+f.h/200+') rotate('+(e.bomb==='H'?0:90)+')';
  mark.innerHTML='<g transform="'+transform+'" stroke-linejoin="round">'+
   '<rect x="-100" y="-100" width="200" height="200" rx="28" fill="none" stroke="#183960" stroke-width="18"/>'+
   '<rect x="-100" y="-100" width="200" height="200" rx="28" fill="none" stroke="#ffd144" stroke-width="10"/>'+
   '<rect class="gleam" x="-96" y="-96" width="192" height="192" rx="26" fill="none" stroke="#fffadd" stroke-width="7"/>'+
   '<path fill="#ffe358" stroke="#173658" stroke-width="8" d="M-133 0l34-32v64z M133 0l-34-32v64z"/></g>';
  $('board').append(mark);
 }
 function reset(){markFinisher(null);stamp=false;bombs=detonated=0;pending=null;changedAt=null;clearCue();rush=false;lastMoves=lastIce=null;stuck=0;line.hidden=true;}
 function showHint(plan){
  if(!plan)return;
  root.GimmickPlay.closeHelp();cancelBoardPointers();root.CubePopAnnouncements?.dismiss?.();
  hint=plan;changedAt=null;
  light.setAttribute('aria-pressed','true');light.setAttribute('aria-label','힌트 숨기기');light.title='힌트 숨기기';root.CorePlay?.paintButtons?.();
  status();root.TutorialUI.sync();
 }
 function toggle(){
  if(busy||over||lessonState)return;
  if(hint){closeHint();return;}
  if(!armedWild)showHint(root.MoveGuide.suggest(board()));
 }
 function allow(cube,kind,dir){
  if(!hint)return true;
  const tip=guide();
  if(busy||over)return false;
  if(!tip){closeHint();return false;}
  if(tip.targets[0]!==cube||kind!=='touch'&&(kind!==tip.phase||dir!==tip.dir)){
   root.TutorialUI.retryHint(tip);return false;
  }
  if(kind==='touch')return true;
  if(kind==='tap'&&cube.btype==='W')return true;
  if(hint.steps===2)pending=hint;
  clearCue();status();return true;
 }
 const life=document.createElement('div');life.id='stageHearts';life.hidden=true;
 life.innerHTML='<img src="assets/pastel-garden/heart-full.svg" alt="" width="18" height="18"><strong></strong><small></small>';
 document.querySelector('.scorePanel').append(life);
 function heartHud(){
  const state=root.Hearts?.state();
  life.hidden=stageNo<6||developerAttempt||!state;
  if(life.hidden)return;
  const text=state.spent?'클리어 시 +1':over?'보유 하트':'첫 수에 1개 사용';
  const src='assets/pastel-garden/heart-'+(state.count?'full':'empty')+'.svg',icon=life.querySelector('img');
  if(icon.getAttribute('src')!==src)icon.setAttribute('src',src);
  life.querySelector('strong').textContent=state.count+'/5';
  life.querySelector('small').textContent=text;
  life.setAttribute('aria-label','하트 '+state.count+'개, '+text);
 }
 function status(){
  // Keep the third HUD row in the document through both the finale and result.
  line.hidden=!!lessonState;
  if(line.hidden){markFinisher(null);return;}
  const task=missions[stageNo+1];
  line.classList.toggle('missionLine',!!task);
  const saved=!!progress.stamps?.[stageNo+1];
  line.classList.toggle('hintActive',!!hint);
  const s=root.GimmickPlay.displayState(),best=progress.best?.[stageNo+1];
  const detail=root.GimmickPlay.challenge();
  const garden=!!(detail&&task&&s?.stage===stageNo+1);
  line.classList.toggle('gardenChallenge',garden);
  if(garden){
   if(!stamp&&detail.complete&&!saved)chime([659,880]);
   stamp=detail.complete;
   if(challengeSlot.parentNode!==line)line.replaceChildren(challengeSlot,challengeGuide);
   root.Challenge.render(challengeSlot,stageNo+1,task[0],saved||stamp,bombs,detail);
  }
  const guideLine=garden?challengeGuide:line;
  const remaining=garden?R.remaining(s).reduce((sum,g)=>sum+g.left,0):null;
  const finalPair=garden&&s.finish&&!over&&!hint&&!armedWild&&s.status==='playing'&&remaining>0&&remaining<=2;
  const bomb=finalPair&&R.finisher(s);
  markFinisher(!busy&&bomb);
  const charging=finalPair&&!s.finish.used&&changedAt!==movesLeft;
  if(bomb||charging)challengeGuide.dataset.finish=bomb?'ready':'charging';
  else challengeGuide.removeAttribute('data-finish');
  let message;
  if(remaining===0)message='모든 목표 달성!';
  else if(bomb)message='마무리 폭탄 · 빛나는 '+(bomb.bomb==='H'?'가로':'세로')+' 폭탄을 눌러요';
  else if(charging)message='마무리 폭탄 '+s.finish.charge+' / '+s.finish.need+'  ·  큐브를 지운 턴마다 충전';
  else if(hint)message='안내와 다른 조작은 횟수를 쓰지 않아요';
  else if(changedAt===movesLeft)message='판이 바뀌었어요 · 전구로 새 힌트 보기';
  else if(!busy&&stuck>=3&&lastIce>0)message='얼음이 줄에 들어가야 녹아요  ·  전구로 힌트 보기';
  else if(task&&!garden){
   const used=cfgMoves-movesLeft;
   const timed=stageNo===13?{expired:used>5||used===5&&(!busy||over)}:null;
   root.Challenge.render(line,stageNo+1,task[0],saved||stamp,stageNo===16?detonated:bombs,timed);
   return;
  }
  else if(s?.rating&&s.action<s.rating.efficientActions)message='★ 3개 보너스 · '+(s.rating.efficientActions-s.action)+'수 안에 클리어';
  else message=(best?'최소 '+best+'수  ·  ':'')+'★ 3개 기준  '+cfgPar.toLocaleString('ko-KR')+'점';
  if(guideLine.textContent!==message)guideLine.textContent=message;
 }
 function syncPick(){
  light.hidden=!!lessonState;light.disabled=busy||over||!!armedWild&&!hint;
  const type=lessonState?.definition.type;
  practice.hidden=!type;practice.parentNode.classList.toggle('hasPractice',!!type);
  if(type)practice.textContent=({H:'가로 폭탄',V:'세로 폭탄',A:'주변 폭탄',W:'무지개 큐브'})[type]+
   (lessonState.complete?' 사용 완료  ✓':lessonState.phase==='pick'?'  ·  이웃 색 선택':lessonState.phase==='tap'?'  ·  눌러서 사용':'  ·  만들고 사용하기');
  status();
 }
 function hud(){
  heartHud();
  if(lastMoves!==movesLeft||over){
   if(lastMoves!=null&&lastMoves>movesLeft&&!over)chime([392]);
   lastMoves=movesLeft;clearCue();
  }
  if(!busy&&root.GimmickPlay.active()){
   const s=root.GimmickPlay.displayState(),ice=s.cells.reduce((n,e)=>n+(e?.ice||0),0);
   if(lastIce!==ice){stuck=0;lastIce=ice;}
   else if(s.action!==hud.action)stuck++;
   hud.action=s.action;
  }
  if(pending&&!busy){
   const plan=pending;pending=null;
   if(!over&&!goalsDone()&&movesLeft>0){
    const second=root.MoveGuide.follow(board(),plan);
    if(second)showHint(second);
    else changedAt=movesLeft;
   }
  }
  syncPick();
 }
 function record(n,used){
  const old=progress.best?.[n];
  const done=n<21?stamp:root.GimmickPlay.challenge()?.complete&&root.GimmickPlay.displayState()?.status==='won';
  const earned=!!done&&n===stageNo+1&&!developerAttempt&&!progress.stamps?.[n];
  if(earned){progress.stamps??={};progress.stamps[n]=true;}
  progress.best??={};progress.best[n]=Math.min(old??used,used);
  return {old,earned};
 }
 function result(n,used,{old,earned}={}){
  chime([523,659,784,1047]);
  const area=document.querySelector('#ovSub .scScore');if(!area)return;
  const group=n%10===0?range(n-9,10):[];
  const complete=!developerAttempt&&group.length>0&&group.every(cleared);
  const finale=complete&&n===50&&range(1,50).every(cleared);
  if(!developerAttempt&&missions[n])root.Passport.result(missions,area,n,earned);
  if(complete){
   $('ovTitle').textContent=finale?'다섯 정원 완주!':gardens[n/10-1]+' 정원 완주!';
   const card=document.createElement('div');card.className='postcardWin';
   card.style.backgroundImage='url("assets/home-map/map-banner-'+regions[n/10-1]+'.webp")';
   const text=document.createElement('span');text.textContent='엽서  ·  '+memories[n/10-1];
   card.append(text);area.append(card);
  }
  root.ResultStats.render(area,{
   n,used,best:progress.best?.[n],record:old!=null&&used<old,stars:total(group),complete,
   developer:developerAttempt,challenge:finale?next():0,totalStars:finale?total(range(1,50)):undefined
  });
 }
 function advice(){
  const s=root.GimmickPlay.displayState();
  if(s?.cells.some(e=>e?.ice))return '얼음을 포함해 같은 윗면을 이어요. 막히면 전구를 눌러 보세요.';
  if(s?.locks.some(g=>!g.open))return '열쇠가 달린 큐브를 먼저 지워 문을 여세요.';
  if(s?.vines.length)return '덩굴 사이의 큐브를 지우면 양쪽이 함께 풀려요.';
  if(s?.stars.some(t=>!t.lit))return '별 테두리 위의 큐브를 폭탄으로 지워도 별이 켜져요.';
  const remaining=goals.filter(g=>g.got<g.need);
  if(remaining.length===1)return '남은 모양 두 개 옆으로 같은 면을 굴려 보세요.';
  return '같은 모양 4개를 이으면 줄 폭탄이 생겨요.';
 }
 light.addEventListener('click',toggle);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hint)closeHint();});
 root.Journey={album,heartHud,combined,syncPick,guide,allow,closeHint,clearCue,record,track,home,resume,reset,hud,result,advice,quick:()=>rush||fast.checked||!!lessonState,speedUp:()=>{rush=true;}};
 home();
})(window);
