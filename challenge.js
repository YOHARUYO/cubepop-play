/* Static, reusable challenge illustrations. Only the engine can grant a stamp. */
(function(root){
 'use strict';
 const tile=(x,y,s,ink,glyph='')=>'<g transform="translate('+x+' '+y+') scale('+s/28+')">'+
  '<rect y="2.5" width="28" height="27" rx="6" fill="'+ink+'"/><rect y="2.5" width="28" height="27" rx="6" fill="#18284b" opacity=".38"/>'+
  '<rect width="28" height="26" rx="6" fill="'+ink+'"/><path d="M2 12V6Q2 2 6 2H22" stroke="#fff" stroke-linecap="round" stroke-width="2.3" opacity=".52" fill="none"/>'+glyph+'</g>';
 function goal(ci,x,y,s){
  const shape=stageColors[ci],symbol=root.CubePopSymbols;
  const glyph=symbol.svg(shape).replace('<svg ','<svg width="31" height="31" x="-1.5" y="-2" color="'+colInk(ci)+'" ');
  return tile(x,y,s,colHex(ci),glyph);
 }
 const arrow='<path d="M3 13 11 5v5h6V5l8 8-8 8v-5h-6v5Z" fill="#fff9da" stroke="#8a3924" stroke-width="1.4" stroke-linejoin="round"/>';
 const burst='<path d="m14 2 3 6 7-3-3 7 5 4-7 1v6l-6-4-6 4 1-7-6-3 7-3-2-6 6 4Z" stroke="#8d3632" fill="#ffe978" stroke-linejoin="round" stroke-width="1.5"/>';
 function bomb(x,y,s,dir){
  const symbol=dir==='H'?arrow:dir==='V'?'<g transform="rotate(90 14 13)">'+arrow+'</g>':burst;
  return tile(x,y,s,dir==='V'?'#fc9951':dir==='H'?'#ffbc4a':'#f9656b',symbol);
 }
 // Use the same illustrations as the goal row and the same directions as the board.
 const pictures={
  ice:'assets/gimmicks/integrated/ui/goal-ice.png',
  vine:'assets/gimmicks/goal-vine-v8.png',
  key:'assets/gimmicks/integrated/ui/guide-key.png',
  door:'assets/gimmicks/integrated/goal-door.png',
  star:'assets/gimmicks/integrated/ui/goal-star.png'
 };
 const plus='<path d="M27 17h8m-4-4v8" stroke="#395370" stroke-width="2.8" stroke-linecap="round"/>';
 const chevron='<path d="m29 12 5 5-5 5" fill="none" stroke="#395370" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>';
 // A neutral bomb silhouette means any bomb. The red crate specifically means a cross-match bomb.
 const anyBomb='<path d="M12 11V7Q13 2 19 5" fill="none" stroke="#674935" stroke-width="2.4"/>'+
  '<path d="M8 6H16V12H8Z" fill="#bf8253"/><circle cx="12" cy="18" r="10" fill="#273e60"/>'+
  '<circle cx="11" cy="16.5" r="8" fill="#465f8a"/><path d="M6 15Q7 12 10 12" fill="none" stroke="#d1e6ff" stroke-width="2" stroke-linecap="round"/>'+
  '<path d="M21 0 23 3 27 4 24 6 25 10 21 8 18 10 18 6 16 4 20 3Z" fill="#ffcd35" stroke="#c77012"/>';
 function gardenArt(n,{icon,target}){
  const stamp=(kind,x=15,size=32,index=0)=>{
   if(kind==='bomb')return `<g transform="translate(${x} ${(35-size)/2}) scale(${size/28})">${anyBomb}</g>`;
   let src=pictures[kind];
   if(kind==='rotor'){
    const direction=root.CubePopStages.get(n).rotors[index].direction;
    src='assets/gimmicks/integrated/rotor/'+direction+'-idle.svg';
   }
   return `<image href="${src}" x="${x}" y="${(35-size)/2}" width="${size}" height="${size}"/>`;
  };
  const pair=(a,b,connector=plus)=>stamp(a,0,25)+connector+stamp(b,37,25,a===b?1:0);
  switch(icon){
   case 'ice':case 'vine':case 'star':
    if(target===2)return stamp(icon,2,28)+stamp(icon,32,28);
    if(target===3)return [1,21,41].map(x=>stamp(icon,x,20)).join('');
    return stamp(icon);
   case 'thick':return stamp('ice',1,29)+stamp('ice',32,29);
   case 'key':return target===1?stamp('key',14,34):pair('key','door',chevron);
   case 'keyClear':case 'starClear':case 'rotorClear':{
    const cubes=['#37a6dc','#ff786e','#ffbf41','#0ec6a0'].map((ink,i)=>tile(35+14*(i%2),3+14*Math.floor(i/2),12,ink)).join('');
    return stamp(icon.slice(0,-5),0,25)+plus+cubes;
   }
   case 'vineCombo':return stamp('vine',0,26)+plus+
    '<g transform="rotate(-42 49 17)" stroke="#2384a6" fill="none" stroke-width="3.8" stroke-linecap="round"><path d="M46 11H40a6 6 0 0 0 0 12h6m6-12h6a6 6 0 0 1 0 12h-6M43 17h12"/></g>';
   case 'icePair':case 'vinePair':return pair(icon.slice(0,-4),icon.slice(0,-4),chevron);
   case 'rotor':return pair('rotor','rotor');
   case 'iceColor':return stamp('ice',0,24)+plus+goal(goals[0].ci,38,3,17)+goal(goals[1].ci,45,15,17);
   case 'blastThaw':return pair('bomb','ice',chevron)+'<path d="m48 10 5 5-5 4 5 5" stroke="#194b70" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
   case 'iceBomb':case 'vineBomb':case 'starBomb':return pair('bomb',icon.slice(0,-4),chevron);
   case 'rotorMake':return stamp('rotor',3,34)+stamp('bomb',29,30);
   case 'iceMake':case 'vineMake':case 'keyMake':case 'starMake':return pair(icon.slice(0,-4),'bomb');
   case 'iceStreak':case 'vineStreak':case 'starStreak':{
    const kind=icon.slice(0,-6);
    if(target===2)return pair(kind,kind,chevron);
    const join='<path d="m18 14 3 3-3 3m23-6 3 3-3 3" stroke="#395370" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    return stamp(kind,0,16)+stamp(kind,23,16)+stamp(kind,46,16)+join;
   }
  }
 }
 function art(n,detail){
  if(n>=21)return gardenArt(n,detail);
  const ci=goals[0].ci;
  switch(n){
   case 7:return [0,1,2,3].map(i=>goal(ci,1+i*15,9,14)).join('');
   case 8:return bomb(0,6,21,'H')+'<path d="M34 6 27 28" stroke="#957648" stroke-width="2" stroke-linecap="round"/>'+bomb(40,6,21,'V');
   case 9:return '<path fill="none" stroke="#2384a6" stroke-width="5" d="M26 11H15a6 6 0 0 0 0 12h11m9-12h10a6 6 0 0 1 0 12H35M19 17h22" stroke-linecap="round"/>';
   case 10:return goal(ci,1,6,21)+plus+goal(goals[1].ci,40,6,21);
   case 16:return goals.map(({ci},i)=>goal(ci,1+i*21,7,19)).join('');
   case 11:case 18:{
    const cols=n===11?3:4;
    return Array.from({length:cols*2},(_,i)=>goal(goals[Math.floor(i/cols)%goals.length].ci,30-cols*7+14*(i%cols),3+15*Math.floor(i/cols),13)).join('');
   }
   case 12:return bomb(17,3,26,'H');
   case 15:return [0,1,2,3].map(i=>goal(ci,17,i*9,7)).join('')+
    '<path fill="#286a85" d="M35 1 43 9H38V26H43L35 34 27 26H32V9H27Z"/>';
   case 13:return [[1,0],[0,1],[1,1],[2,1],[1,2]].map(([x,y])=>goal(ci,1+10*x,1+11*y,9.5)).join('')+
    '<path d="m33 14 3 3-3 3" fill="none" stroke="#705538" stroke-width="2" stroke-linecap="round"/>'+bomb(39,6,21,'A');
   case 14:return bomb(3,5,23,'H')+bomb(33,5,23,'A');
   case 17:return bomb(0,6,21,'H')+plus+bomb(40,6,21,'A');
   case 19:return '<defs><linearGradient id="spectrum" x2=".8" y2=".9"><stop stop-color="#ee5474"/><stop offset=".27" stop-color="#ffa628"/><stop offset=".43" stop-color="#ffe267"/><stop offset=".6" stop-color="#1ed89e"/><stop offset=".81" stop-color="#2ca7ff"/><stop offset="1" stop-color="#ae68ed"/></linearGradient></defs>'+tile(17,3,26,'url(#spectrum)','<path d="M14 2Q16 12 26 13Q16 14 14 24Q12 14 2 13Q12 12 14 2" fill="white"/>');
   case 20:return bomb(0,7,19,'H')+bomb(21,7,19,'V')+bomb(42,7,19,'A');
  }
 }
 const slot=document.createElement('div');
 slot.className='challengeGoal';
 slot.innerHTML='<span class="challengeTitle">챌린지</span><svg class="challengeArt" viewBox="0 0 62 35" aria-hidden="true"></svg><span class="challengeTask"></span><span class="challengeState"></span>';
 const icon=slot.querySelector('.challengeArt'),task=slot.querySelector('.challengeTask'),status=slot.querySelector('.challengeState');
 let model='';
 function render(host,n,text,complete,bombs,detail){
  // A stage can render its HUD before the initial game state has been attached.
  if(n>=21&&!detail)detail=root.GardenChallenges.catalog[n];
  const key=[n,text,detail?.icon,detail?.target,goals.map(g=>g.ci),stageColors,vividOn].join('/');
  if(model!==key){
   icon.innerHTML=art(n,detail);task.textContent=text;model=key;
  }
  if(slot.parentNode!==host)host.replaceChildren(slot);
  const expired=!complete&&!!detail?.expired;
  slot.classList.toggle('complete',complete);
  slot.classList.toggle('expired',expired);
  // A best single turn cannot be topped up on the next move.
  const cumulative=root.GardenChallenges.catalog[n]?.mode!=='best';
  const progress=cumulative&&detail?.target>1?(detail.current||0)+'/'+detail.target:
   n===14||n===17||n===20?bombs+'/'+(n===20?3:2):'';
  const label=complete?'완료':expired?'종료':progress;
  if(status.textContent!==label){
   if(complete)status.innerHTML='<img src="assets/pastel-garden/icons/check.svg" alt="">완료';
   else status.textContent=label;
  }
 }
 root.Challenge={render};
})(window);
