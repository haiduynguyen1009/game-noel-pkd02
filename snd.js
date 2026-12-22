// Nhạc và âm thanh tự tổng hợp cho màn hình chủ phòng. Giai điệu dân ca/cổ điển: Jingle Bells (1857), Deck the Halls.
const Snd=(()=>{
 const J=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5]],
 JB=[...J,[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],...J,[67,1],[67,1],[65,1],[62,1],[60,4]],JC=[48,48,48,48,53,48,50,55,48,48,48,48,53,48,55,48],
 A=[[67,1.5],[65,.5],[64,1],[62,1],[60,1],[62,1],[64,1],[60,1],[62,.5],[64,.5],[65,.5],[62,.5],[64,1.5],[62,.5],[60,1],[59,1],[60,2]],
 DH=[...A,...A,[62,1.5],[64,.5],[65,1],[62,1],[64,1.5],[65,.5],[67,1],[62,1],[64,.5],[66,.5],[67,1],[69,.5],[71,.5],[72,1],[71,1],[69,1],[67,2],[67,1.5],[65,.5],[64,1],[62,1],[60,1],[62,1],[64,1],[60,1],[69,.5],[69,.5],[69,.5],[69,.5],[67,1.5],[65,.5],[64,1],[62,1],[60,2]];
 let x,out,bus,on=true,cur=null,curArg,timer,nz;try{on=localStorage.getItem('noel-nhac')!=='0'}catch{}
 const hz=m=>440*2**((m-69)/12);
 const tone=(m,t,d,v=.2,type='triangle')=>{const o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.value=hz(m);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d+.05)};
 const bell=(m,t,d)=>{tone(m+12,t,d*1.3,.16);tone(m+24,t,d*.6,.05,'sine')};
 const hit=(t,d,v,f,type='highpass')=>{const s=x.createBufferSource(),g=x.createGain(),q=x.createBiquadFilter();s.buffer=nz;q.type=type;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q).connect(g).connect(bus);s.start(t,Math.random()*.5);s.stop(t+d+.05)};
 const chord=(ms,t,d,v=.14)=>ms.forEach(m=>tone(m,t,d,v,'sawtooth'));
 function loop(song,bpm,bass){const b=60/bpm;let end=x.currentTime+.1;const pass=()=>{let t=end,n=0;for(const[m,l]of song){bell(m,t,l*b);t+=l*b;n+=l}
   for(let i=0;i<n;i++){hit(end+i*b,.07,.1,6500);if(i%2===0)tone(bass?bass[i/4|0]??48:[48,55][i/2%2],end+i*b,b*.9,.22)}end=t};pass();timer=setInterval(()=>{if(x.currentTime>end-1)pass()},250)}
 function start(k,arg){
  if(bus){const o=bus;o.gain.setTargetAtTime(0,x.currentTime,.06);setTimeout(()=>o.disconnect(),500)}clearInterval(timer);bus=x.createGain();bus.connect(out);const t=x.currentTime+.05;
  if(k==='lobby'||k==='final')loop(JB,k==='final'?205:180,JC);
  if(k==='wait')[0,1,2,3].forEach(i=>{tone(55+i*2,t+i*.9,.5,.25,'square');hit(t+i*.9,.15,.2,1500,'bandpass')});
  if(k==='q'){loop(DH,176);const left=(arg-Date.now())/1000;for(let i=0;i<10;i++){const at=x.currentTime+left-5+i*.5;if(at>x.currentTime)tone(i%2?79:84,at,.09,.3,'square')}}
  if(k==='reveal'){tone(36,t,1.4,.5,'sine');hit(t,.9,.25,2500);[60,64,67,72].forEach((m,i)=>bell(m,t+.12*i,.7));chord([60,64,67],t+.5,.9,.07)}
  if(k==='podium'){const roll=(a,b)=>{for(let q=a;q<b;q+=.055)hit(t+q,.06,.08+.22*(q-a)/(b-a),700,'bandpass')};const boom=(a,m)=>{hit(t+a,1.1,.4,4000);tone(36,t+a,1,.5,'sine');chord([m,m+4,m+7],t+a,1.1,.1)};roll(0,1.9);boom(2,60);roll(3.4,4.9);boom(5,62);roll(6.4,8.9);boom(9,64);[60,64,67,72,67,72,76].forEach((m,i)=>bell(m,t+9.2+i*.17,.8))}
 }
 const go=()=>{if(!on||!cur)return;if(!x){x=new(self.AudioContext||self.webkitAudioContext)();out=x.createGain();out.gain.value=.5;out.connect(x.destination);nz=x.createBuffer(1,x.sampleRate,x.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}x.resume();start(cur,curArg)};
 let woke=false;const wake=()=>{if(!woke){woke=true;go()}};
 addEventListener('DOMContentLoaded',()=>{const b=document.createElement('button');b.id='nhac';b.style.cssText='position:fixed;right:12px;top:7px;z-index:6;min-height:36px;padding:2px 14px;font-size:14px;background:#fff;opacity:.92';const lab=()=>b.textContent=on?'🔊 Tắt nhạc':'🔇 Bật nhạc';lab();document.body.append(b);
  b.onclick=()=>{on=!on;try{localStorage.setItem('noel-nhac',on?'1':'0')}catch{}lab();woke=true;if(on)go();else if(x)x.suspend()};
  addEventListener('pointerdown',e=>{if(e.target!==b)wake()});addEventListener('keydown',wake)});
 return{mode(k,arg){cur=k;curArg=arg;if(woke)go()}};
})();
