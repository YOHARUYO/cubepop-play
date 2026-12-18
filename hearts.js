/* A victory refunds the first move. Optional video rewards are separate credits. */
(function(root){
 'use strict';
 const key='cubepop_v2_hearts',limit=5,period=20*60*1000;
 const live=!root.__SIM;
 const rewards=root.CubePopRewards,pilot=!!rewards?.pilot,dailyLimit=3;
 let wallet={count:limit,nextAt:0},persistent=true,attempt=null,timer;
 let provider=null,pending=null,preview=null;
 let h5Show=null,releaseOffer=null,blockedStage=null;
 function today(){return new Date(Date.now()).toDateString();}
 function remaining(){return wallet.rewardDay===today()?dailyLimit-wallet.rewardCount:dailyLimit;}
 function managed(){return !preview&&(pilot||rewards?.connected);}
 function resuming(){return !!attempt&&!over&&document.body.classList.contains('mPlay');}
 function save(){
  if(!persistent)return;
  try{localStorage.setItem(key,JSON.stringify(wallet));}catch(_){persistent=false;}
 }
 function refresh(){
  const now=Date.now();
  if(persistent){
   try{
    const value=JSON.parse(localStorage.getItem(key));
    const valid=Number.isInteger(value?.count)&&value.count>=0&&value.count<=limit;
    wallet=valid?{count:value.count,nextAt:value.nextAt}:{count:pilot?0:limit,nextAt:0};
    if(valid&&Array.isArray(value.receipts))wallet.receipts=value.receipts.slice(-32);
    if(valid&&Number.isInteger(value.rewardCount)&&value.rewardCount>=0&&value.rewardCount<=dailyLimit){
     wallet.rewardDay=value.rewardDay;wallet.rewardCount=value.rewardCount;
    }
   }catch(error){
    if(error instanceof SyntaxError)wallet={count:pilot?0:limit,nextAt:0};
    else persistent=false;
   }
  }
  // Advance the original deadline, preserving partial progress across reloads.
  const {count,nextAt}=wallet;
  if(count===limit){
   if(nextAt!==0){wallet.nextAt=0;save();}
  }else if(!Number.isSafeInteger(nextAt)||nextAt<=0||nextAt>now+period){
   wallet.nextAt=now+period;save();
  }else if(nextAt<=now){
   const earned=1+Math.floor((now-nextAt)/period);
   wallet.count=Math.min(limit,count+earned);
   wallet.nextAt=wallet.count===limit?0:nextAt+earned*period;
   save();
  }
 }
 function state(){
  refresh();
  return {count:wallet.count,nextAt:wallet.nextAt,spent:!!attempt?.spent};
 }
 function enter(n,freeRetry=false){
  const free=n<=6||developerMode||freeRetry;
  refresh();
  // Refusing a restart must leave the paid, still playable board intact.
  if(!free&&!wallet.count){blockedStage=n;open();return false;}
  attempt={free,spent:false};
  paint();
  return true;
 }
 function canPlay(){
  if(!attempt||attempt.free||attempt.spent||developerAttempt)return true;
  refresh();
  if(wallet.count)return true;
  open();return false;
 }
 function spend(){
  if(!canPlay())return false;
  if(!attempt||attempt.free||attempt.spent||developerAttempt)return true;
  attempt.spent=true;
  if(wallet.count===limit)wallet.nextAt=Date.now()+period;
  wallet.count--;
  save();paint();
  return true;
 }
 function win(){
  if(!attempt?.spent){leave();return;}
  attempt=null;
  refresh();
  wallet.count=Math.min(limit,wallet.count+1);
  if(wallet.count===limit)wallet.nextAt=0;
  save();paint();
 }
 function leave(){
  attempt=null;
  refresh();paint();
 }

 const full='assets/pastel-garden/heart-full.svg',empty='assets/pastel-garden/heart-empty.svg';
 const icon='<img class="heartGem" alt="" draggable="false" src="'+full+'">';
 function paintGem(gem,filled){
  // Don't request the same artwork on each clock tick.
  const path=filled?full:empty;
  if(gem.getAttribute('src')!==path)gem.setAttribute('src',path);
  gem.classList.toggle('unfilled',!filled);
 }
 function badge(id,parent){
  const b=document.createElement('button');
  b.id=id;b.type='button';b.className='heartBadge';b.setAttribute('aria-haspopup','dialog');
  b.innerHTML=icon+'<b></b><span class="heartTime"></span>';
  b.onclick=open;parent.append(b);
  return {button:b,gem:b.querySelector('.heartGem'),count:b.querySelector('b'),time:b.querySelector('.heartTime')};
 }
 // The home artwork renderer redraws every button inside homeScr on resize.
 const badges=[badge('homeHearts',document.body),badge('mapHearts',document.querySelector('.mapHead'))];
 const dialog=document.createElement('dialog');
 dialog.id='heartDialog';dialog.setAttribute('aria-labelledby','heartTitle');
 dialog.innerHTML=`
  <header class="uiHead"><div><small id="heartKicker">PLAY HEARTS</small><h2 id="heartTitle"></h2></div><button id="closeHearts" type="button" aria-label="하트 창 닫기">×</button></header>
  <div class="heartBalance">
   <div class="heartRow" aria-hidden="true">${icon.repeat(limit)}</div>
   <div class="heartSummary"><strong id="heartAmount"></strong><span id="heartTimer" role="timer"></span></div>
  </div>
  <p id="heartDemoNote" hidden>실제 광고 없이 체험용 하트만 충전돼요.</p>
  <p id="heartAllowance" hidden></p>
  <p id="heartFeedback" role="status" aria-live="polite"></p>
  <progress id="heartProgress" max="5" value="0" aria-label="광고 체험 진행도" hidden></progress>
  <div class="heartActions">
   <button type="button" id="heartContinue">계속 플레이</button>
   <button type="button" id="heartReward" hidden>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="5" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M10 8l6 4-6 4z"/></svg>
    <span id="heartRewardLabel"></span>
   </button>
   <button type="button" id="heartCancel" hidden>취소</button>
   <button type="button" id="heartMap">정원 지도</button>
   <button type="button" id="heartBook">정원 여권</button>
  </div>`;
 document.body.append(dialog);
 const find=id=>dialog.querySelector('#'+id);
 const gems=dialog.querySelectorAll('.heartRow .heartGem');
 let restoreInert=false;
 function open(){
  if(!dialog.hasAttribute('open'))feedback('');
  refresh();paint();
  if(dialog.hasAttribute('open'))return;
  restoreInert=dialog.inert;
  dialog.inert=false;
  if(dialog.showModal)dialog.showModal();
  else{dialog.setAttribute('open','');dialog.open=true;}
  if(rewards?.connected&&!preview&&!resuming()&&!wallet.count&&remaining()>0){
   releaseOffer=rewards.prepare(show=>{h5Show=show;paint();},pauseForAd);
  }
 }
 function close(){
  cancelReward();
  releaseOffer?.();releaseOffer=null;h5Show=null;blockedStage=null;
  if(dialog.close)dialog.close();
  else{dialog.removeAttribute('open');dialog.open=false;}
  dialog.inert=restoreInert;
  if(preview){preview=null;tick();}
 }
 function navigate(where){
  close();
  // The results layer owns the previous screen's inert state and focus.
  root.CorePlay?.close?.();
  if(!document.body.classList.contains('mMap'))exitToMap();
  if(where==='book')root.Journey?.album?.();
 }
 find('closeHearts').onclick=close;
 find('heartContinue').onclick=()=>{
  const play=managed()&&!resuming()&&wallet.count>0,stage=blockedStage;
  const retry=failedStage();
  close();
  if(!play)return;
  if(retry)restartStage();
  else if(stage)startStage(stage-1);
  else root.Journey.resume();
 };
 function failedStage(){
  return over&&document.body.classList.contains('mPlay')&&document.getElementById('overlay').dataset.kind==='fail';
 }
 find('heartReward').onclick=watch;
 find('heartCancel').onclick=()=>{
  cancelReward();paint();
  find(find('heartReward').hidden?'closeHearts':'heartReward').focus();
 };
 find('heartMap').onclick=()=>navigate('map');
 find('heartBook').onclick=()=>navigate('book');
 dialog.addEventListener('cancel',event=>{event.preventDefault();close();});
 dialog.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close();}});
 dialog.addEventListener('pointerdown',event=>event.stopPropagation());
 dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();
 });

 // No provider is installed by default. The host supplies a function only
 // when an ad is available, and verifies each completion on its server.
 // show({signal}) => {status:'completed',receipt:uniqueId} | {status:'cancelled'}
 function setRewardProvider(show){
  provider=typeof show==='function'?show:null;
  tick();
 }
 function mute(){
  const sound=document.getElementById('toneOn'),wasOn=sound.checked;
  sound.checked=false;
  return ()=>{sound.checked=wasOn;};
 }
 // Reward offers are restricted to non-playing screens. Drop the native
 // modal from the top layer so it cannot trap input over an SDK iframe.
 function pauseForAd(){
  const unmute=mute();
  const screens=[...document.querySelectorAll('#homeScr,#mapScr,.app,.coreResultLayer,.heartBadge')];
  const restore=screens.map(el=>el.inert);
  screens.forEach(el=>el.inert=true);
  dialog.close?.();
  return ()=>{
   screens.forEach((el,i)=>el.inert=restore[i]);
   unmute();
   if(!dialog.hasAttribute('open'))dialog.showModal?.();
  };
 }
 function feedback(text,error=false){
  const status=find('heartFeedback');
  status.classList.toggle('failed',error);
  status.textContent=text;
 }
 function cancelReward(){
  if(!pending)return;
  const controller=pending;
  pending=null;
  controller.abort();
  feedback('시청을 중단했어요.');
 }
 function credit(receipt){
  // The provider owns durable de-duplication. Retain recent IDs alongside
  // the balance to guard against callbacks replayed on the same device.
  const record=preview||wallet;
  if(!preview){
   const seen=record.receipts||[];
   if(seen.includes(receipt))return '이미 받은 보상이에요.';
   if(managed()){
    const left=remaining();
    if(!left)return '오늘 받을 수 있는 하트를 모두 받았어요.';
    if(record.count===limit)return '하트가 이미 가득 찼어요.';
    record.rewardDay=today();record.rewardCount=dailyLimit-left+1;
   }
   record.receipts=seen.slice(-31).concat(receipt);
  }
  const added=record.count<limit;
  if(added){
   const gem=gems[record.count++];
   if(live&&!root.matchMedia?.('(prefers-reduced-motion:reduce)').matches)
    gem.animate?.([{transform:'scale(.8)'},{transform:'scale(1.15)'},{transform:'none'}],{duration:320,easing:'ease-out'});
  }
  if(record.count===limit)record.nextAt=0;
  if(!preview)save();
  return added?(preview||pilot?'체험 하트 1개를 받았어요!':'하트 1개를 받았어요!'):'하트가 이미 가득 찼어요.';
 }
 async function watch(){
  const show=preview||pilot?playDemo:managed()?h5Show:provider;
  if(!show||pending||!dialog.hasAttribute('open')||find('heartReward').hidden)return;
  refresh();
  if((preview||wallet).count>=limit||(managed()&&(wallet.count||!remaining()))){paint();return;}
  const controller=new root.AbortController();
  pending=controller;
  feedback('광고를 준비하고 있어요.');
  paint();
  find('heartCancel').focus();
  let result;
  try{result=await show({signal:controller.signal});}
  catch(_){result=null;}
  if(pending!==controller)return; // Delayed event after closing or cancelling.
  pending=null;
  refresh(); // Natural regeneration or another tab may already have filled the wallet.
  if(result?.status==='completed'&&typeof result.receipt==='string'&&result.receipt.trim()){
   feedback(credit(result.receipt));
  }else if(result?.status==='cancelled')feedback('시청을 중단했어요.');
  else feedback('광고를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.',true);
  paint();
  const fallback=find('heartContinue').hidden?'closeHearts':'heartContinue';
  find(find('heartReward').hidden?fallback:'heartReward').focus();
 }
 // Local design rehearsal only. Use a separate display balance, never a
 // simulated ad result against the real wallet.
 function openDemo(){
  if(!['localhost','127.0.0.1','[::1]'].includes(root.location?.hostname)||
    root.location.search!=='?hearts=1&rewardDemo=1'||dialog.hasAttribute('open'))return;
  preview={count:3,nextAt:Date.now()+period};
  open();
 }
 function playDemo({signal}){
  return new Promise(resolve=>{
   const bar=find('heartProgress');
   const unmute=mute(),receipt=pilot?'pilot:'+today()+':'+remaining():'preview';
   let left=bar.max||5,handle;
   signal.addEventListener('abort',()=>{
    clearTimeout(handle);unmute();resolve({status:'cancelled'});
   },{once:true});
   function step(){
    if(signal.aborted)return;
    bar.value=5-left;
    if(!left){unmute();resolve({status:'completed',receipt});return;}
    feedback('광고 체험 중 · '+left+'초 남음');
    handle=setTimeout(()=>{if(!document.hidden)left--;step();},1000);
   }
   step();
  });
 }

 function clock(nextAt){
  if(!nextAt)return '가득';
  const seconds=Math.max(0,Math.ceil((nextAt-Date.now())/1000));
  const two=n=>String(n).padStart(2,'0');
  return two(Math.floor(seconds/60))+':'+two(seconds%60);
 }
 let lastCount,lastSpent;
 function paint(){
  const {count,nextAt}=wallet;
  const time=clock(nextAt);
  // A recharge can finish while the failure sheet remains under this dialog.
  const failed=document.getElementById('failedHeartValue');
  if(failed){
   const value='하트 '+count+' / '+limit;
   if(failed.textContent!==value)failed.textContent=value;
   const retry=document.getElementById('retryLabel');
   if(retry){
    const label=count?'다시 도전':'하트 확인';
    if(retry.textContent!==label)retry.textContent=label;
    if(retry.dataset.empty!==String(!count))retry.dataset.empty=String(!count);
   }
  }
  for(const item of badges){
   paintGem(item.gem,count>0);
   item.button.dataset.empty=String(!count);
   item.button.setAttribute('aria-label',(pilot?'체험용 ':'')+'하트 '+count+'개, '+(nextAt?'다음 충전까지 '+time:'가득 찼어요')+'. 하트 창 열기');
   item.count.textContent=String(count);item.time.textContent=time;
  }
  const view=preview||wallet;
  gems.forEach((gem,i)=>paintGem(gem,i<view.count));
  find('heartKicker').textContent=pilot?'REWARD PILOT':preview?'REWARD PREVIEW':'PLAY HEARTS';
  find('heartTitle').textContent=preview||pilot?'하트 충전 체험':count?'플레이 하트':'하트 충전 중';
  find('heartAmount').textContent='하트 '+view.count+' / '+limit;
  find('heartTimer').textContent=view.nextAt?'다음 하트까지 '+clock(view.nextAt):'가득 찼어요!';
  find('heartDemoNote').hidden=!preview&&!pilot;
  if(pilot)find('heartDemoNote').textContent='실제 광고 없이 체험해요. 게임 기록은 따로 저장돼요.';
  const allowance=find('heartAllowance'),left=remaining();
  allowance.hidden=!pilot&&!h5Show;
  if(!allowance.hidden)allowance.textContent=left?'오늘 남은 충전 '+left+' / '+dailyLimit+'회':'오늘 충전 완료 · 자정에 다시 만나요!';
  find('heartProgress').hidden=!pending||(!preview&&!pilot);
  const resume=resuming(),launch=managed()&&!resume&&count>0;
  find('heartContinue').hidden=!!pending||(!resume&&!launch&&(!preview||view.count<limit));
  find('heartContinue').textContent=preview?'체험 마치기':!launch?'계속 플레이':failedStage()?'다시 도전':
   blockedStage?blockedStage+'단계 시작':pilot&&progress.unlocked===7?'7단계 시작':'이어하기';
  find('heartRewardLabel').textContent=preview||pilot?'5초 광고 체험 · 하트 +1':'광고 보고 하트 +1';
  const eligible=managed()?(!count&&left>0&&(pilot||h5Show)):(preview||provider);
  find('heartReward').hidden=!!pending||resume||view.count>=limit||!eligible;
  find('heartCancel').hidden=!pending;
  for(const id of ['heartMap','heartBook'])find(id).hidden=resume||!!pending||!!preview;
  if(lastCount!==count||lastSpent!==!!attempt?.spent){
   lastCount=count;lastSpent=!!attempt?.spent;
   root.Journey?.heartHud?.();
  }
  if(!live)return;
  clearTimeout(timer);
  const due=preview?.nextAt||nextAt;
  if(due&&!document.hidden)timer=setTimeout(tick,Math.max(50,(due-Date.now()-1)%1000+1));
 }
 function tick(){
  if(preview?.nextAt&&preview.nextAt<=Date.now()){
   preview.count=Math.min(limit,preview.count+1);
   preview.nextAt=preview.count===limit?0:Date.now()+period;
  }
  refresh();paint();
 }
 root.Hearts={enter,canPlay,spend,win,leave,state,open,openDemo,setRewardProvider};
 root.addEventListener('storage',e=>{if(e.key===(rewards?.storageKey(key)??key)||e.key===null)tick();});
 root.addEventListener('pageshow',tick);
 document.addEventListener('visibilitychange',tick);
 tick();
})(window);
