/* Loaded before game state. No SDK, ad request or network access by default. */
(function(root){
 'use strict';
 const pilot=root.location?.search==='?hearts=1&rewardPilot=1'&&
  ['127.0.0.1','localhost','[::1]'].includes(root.location.hostname)&&
  document.documentElement.getAttribute('data-build')==='player';
 const storageKey=key=>pilot?'cubepop_reward_pilot:'+key:key;
 if(pilot){
  // The whole game (including progress, settings and stamps) shares this
  // namespace in this tab only. Never fall back to a normal player wallet.
  let disk;
  try{disk=globalThis.localStorage;}catch(_){}
  const fallback=new Map();
  const isolated={
   getItem(key){
    if(fallback.has(key))return fallback.get(key);
    try{return disk?.getItem(storageKey(key))??null;}catch(_){return null;}
   },
   setItem(key,value){
    try{if(disk){disk.setItem(storageKey(key),String(value));fallback.delete(key);return;}}catch(_){}
    fallback.set(key,String(value));
   }
  };
  Object.defineProperty(globalThis,'localStorage',{value:isolated,configurable:true});
  if(!isolated.getItem('cubepop_v2_prog'))
   isolated.setItem('cubepop_v2_prog',JSON.stringify({unlocked:7,stars:{1:3,2:3,3:3,4:3,5:3,6:3}}));
  document.body.classList.add('rewardPilot');
 }

 // Optional H5 Games integration. The host must supply its own server-side
 // eligibility/fulfilment check. SDK callback data alone is not a receipt.
 let connection=null;
 function connectH5(options){
  if(pilot||root.location?.search==='?hearts=1&rewardDemo=1')return false;
  if(typeof options?.adBreak!=='function'||typeof options.verify!=='function')
   throw new TypeError('adBreak and verify are required');
  connection=options;
  return true;
 }
 function prepare(offer,pause){
  const {adBreak,verify}=connection;
  let started=false,ended=false,viewed=false,dismissed=false,resume,resolve,signal;
  function restore(){
   if(resume){const run=resume;resume=null;run();}
  }
  function finish(info){
   if(ended)return;
   ended=true;
   restore();
   offer(null);
   if(!started)return;
   signal.removeEventListener('abort',cancel);
   if(signal.aborted||dismissed||info?.breakStatus==='dismissed'){
    resolve({status:'cancelled'});
   }else if(!viewed||info?.breakStatus!=='viewed'){
    resolve(null);
   }else{
    Promise.resolve().then(()=>verify({placementInfo:info,signal})).then(result=>{
     resolve(signal.aborted?null:{status:'completed',receipt:result?.receipt});
    }).catch(()=>resolve(null));
   }
  }
  function cancel(){finish({breakStatus:'dismissed'});}
  try{
   adBreak({
    type:'reward',name:'empty-hearts',
    beforeReward(showAdFn){
     if(ended||started||typeof showAdFn!=='function')return;
     // This function is invoked synchronously from the player's click only.
     offer(options=>new Promise(done=>{
      if(ended||started||options.signal.aborted){done(null);return;}
      started=true;resolve=done;signal=options.signal;
      signal.addEventListener('abort',cancel,{once:true});
      try{showAdFn();}catch(_){finish();}
     }));
    },
    beforeAd(){if(started&&!ended&&!resume)resume=pause();},
    adViewed(){if(started&&!ended)viewed=true;},
    adDismissed(){dismissed=true;},
    afterAd:restore,
    adBreakDone:finish
   });
  }catch(_){finish();}
  return cancel;
 }
 root.CubePopRewards={pilot,storageKey,connectH5,get connected(){return !!connection;},prepare};
})(window);
