/* One short, bounded phrase per clear. Uses Journey's gesture-unlocked context. */
(function(root){
  'use strict';
  function phrase(cue){
    if(!cue)return [];
    const notes=[],{kind,chain}=cue;
    const note=(type,start,end,at,life,peak)=>notes.push({type,start,end,at,life,peak});
    const pitch=[0,523.25,659.25,783.99,1046.5,1318.51][chain];
    if(kind==='pop'){
      // Plucked ceramic tick. Leave room for the setting's existing move note.
      note('sine',pitch*.56,pitch*1.02,.048,.083,.043);
    }else{
      const heavy=kind==='A'||kind==='COMBO';
      note('sine',heavy?186:264,heavy?57:98,.018,heavy?.19:.125,heavy?.091:.062);
      if(kind==='H'||kind==='V'){
        const ascending=kind==='V';
        note('triangle',ascending?340:860,ascending?1080:246,.031,.145,.031);
        note('noise',1100,4200,.035,.115,.032);
      }else if(kind==='W'){
        [659,988,1318].forEach((f,i)=>note('sine',f*1.03,f,.05+i*.048,.144,.032));
      }else{
        note('noise',3100,420,.033,.16,.053);
        note('triangle',528,114,.064,.12,.037);
        if(kind==='COMBO')note('sine',1046,988,.118,.14,.031);
      }
    }
    if(chain>1){
      note('sine',pitch*1.025,pitch,.069,.166,.048);
      if(chain>=3)note('sine',pitch*1.5,pitch*1.5,.119,.127,.025);
    }
    return notes;
  }
  if(typeof module==='object'){module.exports={phrase};return;}
  if(root.__SIM)return;
  const toggle=document.getElementById('toneOn'),voices=new Set();
  let ctx,noise;
  function stop(){
    for(const source of voices){try{source.stop();}catch(_){}}
    voices.clear();
  }
  function connect(context){
    if(context===ctx)return;
    stop();ctx=context;noise=null;
  }
  function hiss(){
    if(noise)return noise;
    noise=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.18),ctx.sampleRate);
    const samples=noise.getChannelData(0);
    let seed=331;
    for(let i=0;i<samples.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      samples[i]=seed/2147483648-1;
    }
    return noise;
  }
  function play(event){
    if(!toggle.checked||document.hidden||ctx?.state!=='running')return;
    const notes=phrase(root.CubePopEffectsPlan.cue(event));
    if(!notes.length)return;
    try{
      const now=ctx.currentTime;
      for(const n of notes){
        if(voices.size>=10)break;
        const at=now+n.at,end=at+n.life,gain=ctx.createGain();
        let source,tone;
        if(n.type==='noise'){
          source=ctx.createBufferSource();source.buffer=hiss();
          tone=ctx.createBiquadFilter();tone.type='lowpass';source.connect(tone);
        }else{
          source=tone=ctx.createOscillator();tone.type=n.type;
        }
        tone.frequency.setValueAtTime(n.start,at);tone.frequency.exponentialRampToValueAtTime(n.end,end);
        gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(n.peak,at+.006);
        gain.gain.exponentialRampToValueAtTime(.0001,end);
        tone.connect(gain);gain.connect(ctx.destination);
        source.onended=()=>voices.delete(source);
        voices.add(source);source.start(at);source.stop(end+.005);
      }
    }catch(_){stop();} // Audio device loss must never interrupt a turn.
  }
  toggle.addEventListener('change',()=>{if(!toggle.checked)stop();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  root.CubePopImpactAudio={connect,play,stop};
})(typeof window==='object'?window:globalThis);
