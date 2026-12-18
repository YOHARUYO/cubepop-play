// Dialog and top-bar controls use the same sliced PNGs as the home and play buttons.
(function(root){
 'use strict';
 if(root.__SIM)return;
 // Restoring dialog focus must not draw a second rim after pointer/touch input.
 const keyboard=on=>document.documentElement.toggleAttribute('data-keyboard',on);
 document.addEventListener('keydown',e=>{if(!e.altKey&&!e.metaKey&&!e.ctrlKey)keyboard(true);},true);
 document.addEventListener('pointerdown',()=>keyboard(false),{capture:true,passive:true});
 const controls='.launch .cta,#homeHearts,#mapHearts,#gardenBook,#homePassport,#heartDialog button,#closeBook,#stampDetail button,#passportPrev,#passportNext,#setModal .close,#setModal .tutorialReplay,.pager button';
 const sizes=new WeakMap();
 const exact='.launch .cta.main,button#heartReward,button#heartContinue,#stampDetail button:enabled';
 function paint(b){
  const w=b.offsetWidth,h=b.offsetHeight;
  if(!b.isConnected||w<32||h<24)return;
  const square=b.matches('#closeBook,#closeHearts,#passportPrev,#passportNext,#setModal .close,.pager button'),gold=b.matches(exact);
  const key=[w,h,square,gold,root.devicePixelRatio].join('/');
  if(sizes.get(b)===key)return;
  sizes.set(b,key);
  // A CSS layer keeps the source label and nested timer accessible and replaceable.
  root.HomeMapSurfaces.raster(w,h,square,gold)?.then(src=>{
   if(!b.isConnected||sizes.get(b)!==key)return;
   b.style.setProperty('--button-art','url("'+src+'")');
   b.dataset.skin=(square?'node-':'button-')+(gold?'gold':'ivory');
  }).catch(()=>sizes.delete(b)); // Preserve the original CSS fallback on image load failure.
 }
 const observer=new ResizeObserver(entries=>entries.forEach(entry=>paint(entry.target)));
 function watch(b){observer.observe(b);paint(b);}
 document.querySelectorAll(controls).forEach(watch);
 // Some controls (the garden rules in settings) are created on first entry to a later stage.
 const additions=new MutationObserver(entries=>{
  for(const change of entries){
   if(change.type==='attributes'){
    if(change.target.matches(controls))paint(change.target);
    continue;
   }
   for(const node of change.addedNodes){
    if(node.nodeType!==1)continue;
    if(node.matches(controls))watch(node);
    node.querySelectorAll(controls).forEach(watch);
   }
  }
 });
 for(const panel of document.querySelectorAll('#album,#setModal')){
  additions.observe(panel,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
 }
 root.addEventListener('resize',()=>document.querySelectorAll(controls).forEach(paint),{passive:true});
})(window);
