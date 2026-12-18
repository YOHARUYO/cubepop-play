/* One suggestion from the currently visible board. No simulation, RNG or refill lookahead. */
(function(root){
 'use strict';
 const R=typeof module==='object'&&module.exports?require('./gimmick-rules'):root.CubePopGimmicks;
 const lines=[];
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  lines.push([0,1,2].map(t=>i*6+j+t),[0,1,2].map(t=>(j+t)*6+i));
 }
 const distance=(k,p)=>Math.abs(k%6-p%6)+Math.abs(Math.floor(k/6)-Math.floor(p/6));
 function suggest(s){
  if(!s.moves)return null;
  const top=s.cells.map(e=>e?R.color(e):-1);
  const wanted=new Set(s.goals.filter(g=>g.got<g.need).map(g=>g.ci));
  const benefit=s.cells.map((e,k)=>!e?0:(e.ice?9:0)+
   s.vines.filter(v=>distance(v,k)===1).length*6+
   (s.stars.some(t=>!t.lit&&t.k===k)?9:0)+
   (s.locks.some(l=>!l.open&&l.carrierCubeId===e.id)?14:0));
  const ready=s.finish&&R.finisher(s);
  const finalPair=R.remaining(s).reduce((sum,g)=>sum+g.left,0)<=2;
  let best=null;
  function offer(action,cells,steps,ci){
   const gain=cells.reduce((sum,k)=>sum+benefit[k]+1+
    (wanted.has(ci??top[k])&&!s.cells[k].ice?3:0),0);
   // Prefer the authored first match when the pass has two playable wings.
   // Only promote an option the normal visible-board search already found.
   const setup=!s.action&&s.stage>=29&&s.stage<=31&&steps===1&&
    action.k===R.key(...s.intro.target)&&action.dir===s.intro.direction&&
    s.intro.match.every(p=>cells.includes(R.key(...p)));
   const direct=finalPair&&steps===1&&cells.some(k=>benefit[k]||(!s.cells[k].ice&&wanted.has(ci??top[k])));
   const marked=action.type==='bomb'&&action.k===ready?.k;
   const value=(gain+(cells.length>=4?3:0))/steps+(setup?100:0)+(marked?200:direct?60:0);
   if(!best||best.value<value)best={action,cells,steps,value,ci};
  }
  // The rule model allows a colour from a frozen neighbour, but the touch
  // adapter rejects that cell. Only suggest a choice the player can tap.
  const actions=R.actions(s).filter(a=>a.color==null||s.cells.some((e,k)=>
   e&&distance(k,a.k)===1&&R.canRotate(s,k)&&top[k]===a.color));
  for(const a of actions){
   if(a.type!=='bomb')continue;
   const b=s.cells[a.k].bomb;
   const cells=s.cells.flatMap((e,k)=>e&&(b==='H'?Math.floor(k/6)===Math.floor(a.k/6):
    b==='V'?k%6===a.k%6:b==='W'?k===a.k||a.partner!=null||top[k]===a.color:
    Math.abs(k%6-a.k%6)<=1&&Math.abs(Math.floor(k/6)-Math.floor(a.k/6))<=1)?[k]:[]);
   offer(a,cells,1);
  }
  for(const line of lines){
   if(line.some(k=>!s.cells[k]||!R.canMatch(s,k)))continue;
   for(let ci=0;ci<6;ci++){
    const need=line.filter(k=>top[k]!==ci);
    if(!need.length||need.length>2||need.some(k=>!R.canRotate(s,k)))continue;
    const turns=need.map(k=>Array.from('NSEW').find(d=>s.cells[k].o[R.dirs[d]]===ci));
    const steps=need.length+turns.filter(d=>!d).length;
    if(steps>2||steps>s.moves)continue;
    const k=need[0],dir=turns[0]||'N';
    let cells=line;
    if(steps===1)cells=[...new Set(lines.filter(xs=>xs.includes(k)&&xs.every(i=>i===k||top[i]===ci&&R.canMatch(s,i))).flat())];
    offer({type:'roll',k,dir},cells,steps,ci);
   }
  }
  return best||(!actions.length?null:{action:actions[0],cells:[],steps:0,value:0});
 }
 // Continue only when one legal roll still completes the original line.
 // A cascade, falling bomb, or automatic rotation may have changed the plan.
 function follow(s,plan){
  if(!s.moves||plan.steps!==2||plan.cells.some(k=>!s.cells[k]||!R.canMatch(s,k)))return null;
  const rest=plan.cells.filter(k=>R.color(s.cells[k])!==plan.ci);
  if(rest.length!==1||!R.canRotate(s,rest[0]))return null;
  const k=rest[0],dir=Array.from('NSEW').find(d=>s.cells[k].o[R.dirs[d]]===plan.ci);
  return dir?{...plan,steps:1,second:true,action:{type:'roll',k,dir}}:null;
 }
 if(typeof module==='object'&&module.exports)module.exports={suggest,follow};else root.MoveGuide={suggest,follow};
})(typeof window==='object'?window:globalThis);
