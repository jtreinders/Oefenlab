(function(global){
'use strict';
const hz=m=>440*2**((m-69)/12);
const tick=.246, phrase=[
 [36,1,1.8],[43,3.5,.9],[36,5,1.5],[46,7,1],
 [41,9,1.8],[48,11.5,.9],[38,13,1.2],[43,15,.9],
 [72,0,.7],[75,2,.7],[79,3,.8],[82,5,1.2],[79,7,.6],
 [77,8,.7],[80,10,.7],[84,11,1.2],[86,13,.6],[82,14,.8],[79,15,.6]
];
class ArcadeAudio{
 constructor(make=()=>new (global.AudioContext||global.webkitAudioContext)()){
  this.make=make;this.ctx=null;this.fx=false;this.music=false;this.volume=.7;this.theme=0;this.timer=0;this.next=0;this.hidden=false;
 }
 ready(){
  try{
   if(!this.ctx){
    this.ctx=this.make();const c=this.ctx;
    this.limiter=c.createDynamicsCompressor();this.limiter.threshold.value=-16;this.limiter.knee.value=16;this.limiter.ratio.value=5;this.limiter.attack.value=.003;this.limiter.release.value=.12;this.limiter.connect(c.destination);
    this.master=c.createGain();this.master.gain.value=this.volume*.66;this.master.connect(this.limiter);
    this.sfx=c.createGain();this.sfx.connect(this.master);this.bed=c.createGain();this.bed.connect(this.master);
    this.grain=c.createBuffer(1,Math.floor(c.sampleRate*.45),c.sampleRate);
    const v=this.grain.getChannelData(0);let r=212789;for(let i=0;i<v.length;i++){r=(Math.imul(r,1664525)+1013904223)|0;v[i]=r/2147483648;}
   }
   if(this.ctx.state==='suspended'||this.ctx.state==='interrupted')this.ctx.resume()?.catch(()=>{});
  }catch{return false;}
  return !!this.ctx;
 }
 sync(unlock=false){
  if(unlock&&(this.fx||this.music)&&!this.ready())return;
  if(!this.ctx)return;
  const now=this.ctx.currentTime;
  for(const [gain,to] of [[this.master?.gain,this.hidden?0:this.volume*.66],[this.sfx?.gain,this.fx?1:0],[this.bed?.gain,this.music?1:0]]){
   if(gain){gain.cancelScheduledValues(now);gain.setTargetAtTime(to,now,.018);}
  }
  if(!this.music||this.hidden){if(this.timer)clearInterval(this.timer);this.timer=0;this.next=0;return;}
  if(!this.timer){this.next=now+.06;this.pump();this.timer=setInterval(()=>this.pump(),120);}
 }
 tone(f,at,life,amp,type='triangle',end=f,bus=this.sfx){
  const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;
  o.frequency.setValueAtTime(f,at);if(end!==f)o.frequency.exponentialRampToValueAtTime(end,at+life*.86);
  g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(amp,at+Math.min(.019,life*.22));g.gain.exponentialRampToValueAtTime(.0001,at+life);
  o.connect(g);g.connect(bus);o.onended=()=>{o.disconnect();g.disconnect()};o.start(at);o.stop(at+life+.015);
 }
 noise(at,life,amp,f,end=f,mode='bandpass'){
  const c=this.ctx,n=c.createBufferSource(),g=c.createGain(),filter=c.createBiquadFilter();n.buffer=this.grain;filter.type=mode;filter.frequency.setValueAtTime(f,at);filter.frequency.exponentialRampToValueAtTime(end,at+life*.88);filter.Q.value=1.2;g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(amp,at+.013);g.gain.exponentialRampToValueAtTime(.0001,at+life);
  n.connect(filter);filter.connect(g);g.connect(this.sfx);n.onended=()=>{n.disconnect();filter.disconnect();g.disconnect()};n.start(at);n.stop(at+life+.014);
 }
 pump(){
  if(!this.music||this.hidden||!this.ctx||this.ctx.state!=='running')return;
  const now=this.ctx.currentTime;
  if(this.next<now-.2){this.next=now+.06;this.step=0;}
  this.step||=0;
  while(this.next<now+.48){
   for(const [note,beat,d] of phrase)if(Math.floor(beat)===this.step){
    const t=this.next+(beat%1)*tick,m=note+[0,3,-2][this.theme],bass=note<65;
    this.tone(hz(m),t,d*tick,bass?.029:.018,bass?'sine':'triangle',hz(m),this.bed);
   }
   this.step=(this.step+1)%16;this.next+=tick;
  }
 }
 play(action,{chain=1,power='',size=3}={}){
  if(!this.fx||this.hidden||!this.ready())return;
  const t=this.ctx.currentTime+.008, lift=Math.min(5,Math.max(1,chain)-1)*2, home=[62,65,60][this.theme], f=m=>hz(home+m);
  const arpeggio=(notes,spacing,amp=.057,life=.16)=>notes.forEach((v,i)=>{this.tone(f(v),t+i*spacing,life,amp,'triangle');this.tone(f(v+12),t+i*spacing,life*.7,amp*.27,'sine');});
  switch(action){
   case 'toggle':arpeggio([0,7,12],.052,.048);break;
   case 'select':this.tone(f(12),t,.084,.047,'sine',f(14));break;
   case 'swap':this.noise(t,.13,.07,1700,420);this.tone(470,t,.11,.07,'sine',810);break;
   case 'miss':this.tone(245,t,.17,.086,'triangle',145);this.noise(t,.075,.025,500,280);break;
   case 'match':
    arpeggio([lift,lift+4,lift+7,...(chain>=2?[lift+12]:[])],chain>=3?.041:.047,.057+Math.min(size,10)*.003);
    this.noise(t,.118,.049,3300,1400);
    if(chain>=3)this.tone(hz(home-24+lift),t,.24,.14,'sine',hz(home-27+lift));
    break;
   case 'charge': arpeggio([7,12,16,19],.04,.082);this.noise(t,.20,.045,700,3900);break;
   case 'power':
    if(power==='row'||power==='col'){this.noise(t,.27,.15,3900,600);this.tone(280,t,.21,.163,'triangle',84);arpeggio([12,19,24],.045,.079);}
    else if(power==='burst'){this.tone(140,t,.31,.23,'sine',43);this.noise(t,.28,.18,1650,180,'lowpass');arpeggio([7,12],.067,.06);}
    else{this.tone(122,t,.33,.18,'triangle',55);this.noise(t,.36,.15,800,5400);arpeggio([0,4,7,12,16,19,24],.041,.079,.24);}
    break;
   case 'goal':this.noise(t,.39,.098,900,1650);arpeggio([0,7,12,16,19],.053,.085,.20);break;
   case 'win':arpeggio([0,4,7,12,7,12,16,19],.077,.084,.27);this.tone(f(-24),t,.48,.12,'sine',f(-24));break;
   case 'out':arpeggio([7,3,-2],.092,.047,.22);break;
  }
 }
}
if(typeof module!=='undefined'&&module.exports)module.exports={ArcadeAudio};else global.ArcadeAudio=ArcadeAudio;
})(globalThis);
