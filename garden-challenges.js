/* Challenges read the resolver's completed player actions, never the bonus finale.
   A run is disposable. Only the regular win path commits a stamp to the passport. */
(function(root){
 'use strict';
 const rules=typeof module==='object'&&module.exports?require('./gimmick-rules.js'):root.CubePopGimmicks;
 const goal=(text,icon,target,mode,field,limit=0)=>Object.freeze({text,icon,target,mode,field,limit});
 const catalog=Object.freeze({
  21:goal('첫 수에 얼음 녹이기','ice',1,'total','ice',1),
  22:goal('연속 2수로 얼음 3칸','icePair',3,'pair','ice'),
  23:goal('폭탄으로 얼음 녹이기','iceBomb',1,'total','blastIce'),
  24:goal('얼음 녹이며 폭탄 만들기','iceMake',1,'best','iceMake'),
  25:goal('세 수 연속 얼음 녹이기','iceStreak',3,'streak','ice'),
  26:goal('한 수에 얼음 3칸 녹이기','ice',3,'best','ice'),
  27:goal('한 수에 얼음과 목표색 3개','iceColor',3,'best','iceColor'),
  28:goal('3수 내 두 겹 얼음 2칸','thick',2,'total','thawed',3),
  29:goal('폭탄으로 얼음 완전 해동','blastThaw',1,'best','blastThaw'),
  30:goal('14수 내 얼음 모두 녹이기','ice',13,'total','ice',14),
  31:goal('4수 내 덩굴 모두 풀기','vine',3,'total','vine',4),
  32:goal('세 수 연속 덩굴 풀기','vineStreak',3,'streak','vine'),
  33:goal('폭탄으로 덩굴 풀기','vineBomb',1,'total','blastVine'),
  34:goal('문 열며 한 번에 4개','keyClear',4,'best','keyClear'),
  35:goal('덩굴 풀며 2연쇄 만들기','vineCombo',1,'best','vineCombo'),
  36:goal('2수 내 문 2개 열기','key',2,'total','key',2),
  37:goal('덩굴 풀며 폭탄 만들기','vineMake',1,'best','vineMake'),
  38:goal('연속 2수로 덩굴 4칸','vinePair',4,'pair','vine'),
  39:goal('열쇠 얻으며 폭탄 만들기','keyMake',1,'best','keyMake'),
  40:goal('6수 내 문 3개 열기','key',3,'total','key',6),
  41:goal('별 켜며 한 번에 4개','starClear',4,'best','starClear'),
  42:goal('3수 내 모든 별 켜기','star',5,'total','star',3),
  43:goal('회전판 굴려 한 번에 4개','rotorClear',4,'best','rotorClear'),
  44:goal('2수 내 별 5개 켜기','star',5,'total','star',2),
  45:goal('폭탄으로 별 켜기','starBomb',1,'total','blastStar'),
  46:goal('세 수 연속 별 켜기','starStreak',3,'streak','star'),
  47:goal('회전판 두 곳 직접 굴리기','rotor',2,'unique','rotor'),
  48:goal('별 켜며 폭탄 만들기','starMake',1,'best','starMake'),
  49:goal('회전판 위에 폭탄 만들기','rotorMake',1,'total','rotorMake'),
  50:goal('10수 내 모든 별 켜기','star',10,'total','star',10)
 });
 const adjacent=(a,b)=>Math.abs(a%6-b%6)+Math.abs(Math.floor(a/6)-Math.floor(b/6))===1;
 function create(initial){
  const {stage}=initial,task=catalog[stage];
  if(!task)return null;
  const {icon,mode,field,limit}=task;
  // Final challenges track actual authored totals, including thick ice layers.
  const target=stage===30?initial.cells.reduce((sum,e)=>sum+(e?.ice||0),0):stage===31?initial.vines.length:
   (stage===42||stage===50)?initial.stars.length:task.target;
  const thick=new Set(initial.cells.filter(e=>e?.ice>1).map(e=>e.id));
  const dark=new Set(initial.stars.filter(t=>!t.lit).map(t=>t.k));
  const rotors=new Set(initial.rotors.map(r=>rules.key(r.r,r.c))),turned=new Set();
  const colors=new Set(initial.goals.map(g=>g.ci));
  let current=0,last=initial.action,expired=false,complete=false,previous=0;
  const detail=()=>({icon,current,target,expired,complete});
  function unavailable(state){
   if(limit>0&&last>=limit)return true;
   const needed=mode==='pair'?target-previous:mode==='best'?target:target-current;
   if(field==='keyMake'||field==='keyClear')return state.locks.every(g=>g.open);
   if(field==='starClear')return !dark.size;
   if(['star','starMake','blastStar'].includes(field))return dark.size<needed;
   if(['vine','vineMake','vineCombo','blastVine'].includes(field))return state.vines.length<needed;
   // A mixed task counts target-colour cubes, but only one ice hit is needed.
   if(['iceColor','iceMake','blastThaw','blastIce'].includes(field))return !state.cells.some(e=>e?.ice);
   if(field==='ice')return state.cells.reduce((sum,e)=>sum+(e?.ice||0),0)<needed;
   return false;
  }
  function advance(events){
   const end=events.at(-1);
   if(expired||complete||end?.type!=='settled'||end.state.finale||end.state.stage!==stage||end.action!==last+1)return false;
   last=end.action;
   let ice=0,blastIce=0,blastThaw=0,thawed=0,vine=0,blastVine=0,star=0,blastStar=0,goalColors=0,spawned=0;
   let cleared=0,rotorClear=0,rotorMake=0,combo=false;
   const turn=events[0].type==='roll'?events[0].turns[0].k:null;
   let manual=rotors.has(turn);
   if(manual)turned.add(turn);
   for(const event of events){
    // Automatic rotation may help overall goals but cannot earn the manual-roll award.
    if(event.type==='auto')manual=false;
    if(event.type==='spawn'){
     spawned+=event.fresh.length;
     // The bomb must be born on a pad. Falling onto one later does not count.
     rotorMake+=event.fresh.filter(e=>rotors.has(e.k)).length;
    }
    if(event.type!=='clear')continue;
    cleared+=event.consumed.length;
    if(manual)rotorClear+=event.consumed.length;
    if(event.mult>=2)combo=true;
    const hit=new Set(event.bursts.flatMap(b=>b.targets));
    for(const damage of event.damages){
     ice++;
     if(hit.has(damage.id)){
      blastIce++;
      if(!damage.layers)blastThaw++;
     }
     if(!damage.layers&&thick.has(damage.id))thawed++;
    }
    for(const k of event.released){
     vine++;
     if(hit.has(event.state.cells[k]?.id)||event.consumed.some(e=>hit.has(e.id)&&adjacent(k,e.k)))blastVine++;
    }
    for(const e of event.consumed){
     if(colors.has(rules.color(e)))goalColors++;
     if(!dark.delete(e.k))continue;
     star++;
     if(hit.has(e.id))blastStar++;
    }
   }
   const key=end.state.locks.filter(g=>g.collectedAction===last).length;
   const amount={ice,blastIce,blastThaw,thawed,vine,blastVine,key,star,blastStar,rotorClear,rotorMake,
    iceColor:ice?goalColors:0,iceMake:ice&&spawned,vineMake:vine&&spawned,
    keyMake:key&&spawned,starMake:star&&spawned,rotor:turned.size,
    keyClear:key&&cleared,starClear:star&&cleared,vineCombo:combo?vine:0}[field];
   if(mode==='best')current=Math.max(current,amount);
   if(mode==='total')current+=amount;
   if(mode==='streak')current=amount?current+1:0;
   if(mode==='unique')current=amount;
   if(mode==='pair'){
    // One rolling two-move window. A miss breaks the window, not the whole run.
    current=amount?previous+amount:0;
    previous=amount;
   }
   complete=current>=target;
   current=Math.min(current,target);
   expired=!complete&&unavailable(end.state);
   return complete;
  }
  return {advance,detail};
 }
 const api=Object.freeze({catalog,create});
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.GardenChallenges=api;
})(typeof window==='object'?window:globalThis);
