// Hoạt ảnh Noel: tuyết, pháo giấy, xe tuần lộc, dây đèn. FX.party(số mảnh, số giây)
const FX=(()=>{
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,css=document.createElement('style');
 css.textContent=`
main{position:relative;z-index:1}
#fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}
#tu{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
#den{position:fixed;inset:0 0 auto;height:34px;display:flex;justify-content:space-around;pointer-events:none;z-index:4;border-top:3px solid #0a4a30}
#den i{width:11px;height:17px;border-radius:45% 45% 50% 50%;margin-top:3px;background:var(--c);box-shadow:0 0 12px 2px var(--c);animation:den 1.1s steps(1) infinite}#den i:nth-child(2n){animation-delay:-.55s}
@keyframes den{50%{opacity:.3;box-shadow:none}}
#xe{position:fixed;left:0;top:44px;width:clamp(210px,27vw,400px);pointer-events:none;z-index:3;animation:bay 17s linear infinite}
#xe svg{display:block;width:100%;animation:nhun 1.3s ease-in-out infinite alternate}
body[data-p=q] #xe,body[data-p=reveal] #xe,body[data-p=podium] #xe{display:none}
@keyframes bay{from{transform:translate(-110%,40px)}35%{transform:translate(25vw,0)}65%,to{transform:translate(105vw,20px)}}
@keyframes nhun{from{transform:translateY(-7px) rotate(-3deg)}to{transform:translateY(7px) rotate(2deg)}}
.chan{transform-box:fill-box;transform-origin:50% 0;animation:chay .35s ease-in-out infinite alternate}.chan.b2{animation-direction:alternate-reverse}
@keyframes chay{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
#tree{transform-origin:50% 94%;animation:lac 2.2s ease-in-out infinite alternate}@keyframes lac{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}
#tree .on,#tree .hot{transform-box:fill-box;transform-origin:center;animation:chop .9s ease-in-out infinite alternate}#tree .hot{animation-delay:-.9s}
@keyframes chop{from{transform:scale(.82);opacity:.75}to{transform:scale(1.18)}}
.sao{transform-box:fill-box;transform-origin:center;animation:sao 1.6s ease-in-out infinite alternate}@keyframes sao{from{transform:scale(.9) rotate(-10deg)}to{transform:scale(1.2) rotate(10deg)}}
.qua{transform-box:fill-box;transform-origin:50% 100%;animation:nay .7s ease-in-out infinite alternate}.qua+.qua{animation-delay:-.7s}@keyframes nay{from{transform:scaleY(.9)}to{transform:translateY(-9px) scaleY(1.06)}}
.card{animation:hien .4s cubic-bezier(.2,1.5,.5,1)}@keyframes hien{from{transform:scale(.94)}}
.chips button:last-child{animation:hien .5s cubic-bezier(.2,2.4,.5,1)}
.big{animation:bum .7s cubic-bezier(.2,1.9,.4,1)}@keyframes bum{from{transform:scale(.2) rotate(-12deg)}}
.money{animation:bum .9s .25s cubic-bezier(.2,1.9,.4,1) backwards}
.cot{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;height:104px;align-items:end;margin:10px 0 2px}.cot div{display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-weight:800;font-size:20px}.cot i{display:block;border-radius:10px 10px 0 0;min-height:6px;transform-origin:bottom;animation:moc .8s cubic-bezier(.2,1.5,.5,1) backwards}@keyframes moc{from{transform:scaleY(0)}}
.buc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:end;max-width:860px;width:100%;margin:0 auto;text-align:center}.buc>div{animation:len .7s cubic-bezier(.2,1.5,.5,1) backwards}@keyframes len{from{opacity:0;transform:translateY(60vh)}}
.buc .mat{font-size:clamp(52px,9vw,104px);line-height:1.1;animation:nhay .5s ease-in-out infinite alternate}.buc h3{margin:4px 0 10px;font-size:clamp(17px,2.3vw,28px);line-height:1.15;overflow-wrap:anywhere}.buc .be{border-radius:18px 18px 0 0;color:#2b1014;padding:14px 8px;font-weight:800;font-size:clamp(15px,1.9vw,22px);line-height:1.25}.buc .be b{display:block;font-size:clamp(40px,6vw,72px);line-height:1}
.lua{display:inline-block;background:#ffe3c2;color:#8a3b00;border-radius:99px;padding:2px 12px;font-weight:700}
.len,.xuong{font-style:normal;font-weight:700;font-size:.85em;color:#0f6b45;white-space:nowrap}.xuong{color:#b00020}
.bxh li{animation:vao .35s ease-out backwards}
.fin li{animation:vao .5s cubic-bezier(.2,1.4,.5,1) backwards}@keyframes vao{from{opacity:0;transform:translateX(-60px)}}
.bar i.low{animation:den .5s steps(1) infinite}
#tuyet{display:block;width:190px;margin:0 auto;transform-origin:50% 100%;animation:nhay .55s ease-in-out infinite alternate}@keyframes nhay{from{transform:rotate(-7deg) translateY(0)}to{transform:rotate(7deg) translateY(-12px)}}
#tuyet .tay{transform-box:fill-box;transform-origin:0 100%;animation:vay .4s ease-in-out infinite alternate}#tuyet .t2{transform-origin:100% 100%}@keyframes vay{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important}#xe{display:none}}`;
 document.head.append(css);
 const deer=(x,n)=>`<g transform="translate(${x} 0)"><g stroke="#c08048" stroke-width="5" stroke-linecap="round"><path class="chan" d="M14 66v22"/><path class="chan b2" d="M22 66v22"/><path class="chan" d="M46 66v22"/><path class="chan b2" d="M54 66v22"/></g><ellipse cx="34" cy="58" rx="28" ry="14" fill="#d79a62"/><path d="M48 56L62 30l13 5-11 27z" fill="#d79a62"/><ellipse cx="74" cy="32" rx="14" ry="9" fill="#d79a62"/><path d="M66 25l-6-18M63 16l-9-4M70 24l2-18M71 14l9-5" stroke="#a8703c" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="75" cy="29" r="2" fill="#2b1014"/><circle cx="87" cy="33" r="${n?6:3.5}" fill="${n?'#ff3b3b':'#3a2110'}"/><path d="M52 47l14 9" stroke="#ffc93c" stroke-width="5"/><path d="M7 54q-6-3-5-9 7 1 8 6z" fill="#fff"/></g>`;
 const sleigh=`<svg viewBox="0 0 420 130" aria-hidden="true"><path d="M118 74Q180 86 240 56M240 60Q300 74 350 54" stroke="#ffc93c" stroke-width="3" fill="none"/><path d="M36 48q22-24 40 0l6 26H30z" fill="#8a5a2b"/><path d="M42 40l10-12 12 10z" fill="#ffc93c"/><rect x="30" y="34" width="17" height="17" fill="#12804f"/><circle cx="92" cy="26" r="13" fill="#ffd9b8"/><path d="M70 74q0-36 22-36t24 36z" fill="#e0243f"/><path d="M80 28q12 26 25 0 3 24-12 24t-13-24z" fill="#fff"/><path d="M79 22Q84 0 104 8l-18 1q14 2 19 13z" fill="#e0243f"/><rect x="77" y="19" width="30" height="7" rx="3.5" fill="#fff"/><circle cx="79" cy="9" r="5" fill="#fff"/><circle cx="97" cy="27" r="1.8" fill="#2b1014"/><path d="M106 52l22 14" stroke="#e0243f" stroke-width="10" stroke-linecap="round"/><path d="M14 58q8 14 26 12h84q12 0 14-14 8 40-28 42H46Q18 98 14 58z" fill="#fff"/><path d="M18 64q8 12 24 11h80q9 0 13-7-2 25-26 26H48Q22 92 18 64z" fill="#0f6b45"/><path d="M50 98v12M106 98v12M24 112h104q14 0 14-12" stroke="#ffc93c" stroke-width="5" fill="none" stroke-linecap="round"/>${deer(196,0)}${deer(312,1)}</svg>`;
 const snowman=`<svg id="tuyet" viewBox="0 0 200 190" role="img" aria-label="Người tuyết đang nhảy"><path class="tay" d="M136 104l38-32M160 84l4-16M162 82l16 0" stroke="#6b3a1e" stroke-width="5" stroke-linecap="round" fill="none"/><path class="tay t2" d="M64 104L26 72M40 84l-4-16M38 82H22" stroke="#6b3a1e" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="100" cy="138" r="46" fill="#fff" stroke="#e3ccd0" stroke-width="3"/><circle cx="100" cy="72" r="33" fill="#fff" stroke="#e3ccd0" stroke-width="3"/><path d="M70 92q30 16 60 0l3 11q-33 17-66 0z" fill="#e0243f"/><path d="M116 100l15 32 13-6-15-32z" fill="#b8152f"/><path d="M70 46q30-14 60 0l-4-6q-3-30-26-30T74 40z" fill="#12804f"/><rect x="66" y="40" width="68" height="11" rx="5.5" fill="#fff" stroke="#e3ccd0" stroke-width="2"/><circle cx="100" cy="9" r="8" fill="#ffc93c"/><circle cx="88" cy="66" r="4" fill="#2b1014"/><circle cx="112" cy="66" r="4" fill="#2b1014"/><path d="M99 72l26 6-26 5z" fill="#ff8a1f"/><path d="M86 84q13 10 25 3" stroke="#2b1014" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="126" r="4.5" fill="#a80f26"/><circle cx="100" cy="146" r="4.5" fill="#a80f26"/></svg>`;
 let party=()=>{};
 addEventListener('DOMContentLoaded',()=>{
  const C=['#ffc93c','#ff5a5f','#3ddc84','#5ecbff','#ff8ad8'];
  document.body.insertAdjacentHTML('afterbegin',`<div id="den" aria-hidden="true">${Array.from({length:Math.max(10,Math.min(34,innerWidth/38|0))},(_,i)=>`<i style="--c:${C[i%5]}"></i>`).join('')}</div><div id="xe">${sleigh}</div>`);
  if(calm)return;
  const mk=i=>{const c=document.createElement('canvas');c.id=i;document.body.append(c);return c},c=mk('fx'),c0=mk('tu'),g=c.getContext('2d'),g0=c0.getContext('2d'),R=Math.random;let W,H,last=performance.now(),bits=[],rain=0;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;for(const x of[c,c0]){x.width=W*d;x.height=H*d;x.getContext('2d').setTransform(d,0,0,d,0,0)}};size();addEventListener('resize',size);
  const snow=Array.from({length:W<700?45:110},()=>({x:R(),y:R(),r:1.5+R()*3.5,v:25+R()*55,p:R()*7}));
  const bit=(x,y,vx,vy)=>bits.push({x,y,vx,vy,a:R()*7,s:R()*10-5,w:6+R()*7,c:C[R()*5|0],t:0});
  party=(n=90,sec=0)=>{for(let i=0;i<n;i++){const L=i%2;bit(L?W:0,H*.75,(L?-1:1)*(120+R()*W*.75),-(350+R()*H*.9))}rain=Math.max(rain,sec)};
  (function step(now){const dt=Math.min(.05,(now-last)/1000);last=now;g.clearRect(0,0,W,H);g0.clearRect(0,0,W,H);
   g0.fillStyle='rgba(255,255,255,.8)';g0.beginPath();for(const s of snow){s.y+=s.v*dt/H;if(s.y>1.02){s.y=-.02;s.x=R()}const x=s.x*W+Math.sin(now/900+s.p)*16,y=s.y*H;g0.moveTo(x+s.r,y);g0.arc(x,y,s.r,0,7)}g0.fill();
   if(rain>0){rain-=dt;if(bits.length<260&&R()<.7)for(let i=0;i<3;i++)bit(R()*W,-12,R()*80-40,60+R()*90)}
   bits=bits.filter(b=>b.y<H+30&&b.t<9);for(const b of bits){b.t+=dt;b.vy=Math.min(b.vy+620*dt,210);b.vx*=1-.9*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.s*dt;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.scale(1,Math.cos(b.a*2));g.fillStyle=b.c;g.fillRect(-b.w/2,-b.w/3,b.w,b.w*.66);g.restore()}
   requestAnimationFrame(step)})(last);
 });
 return{party:(...a)=>party(...a),snowman};
})();
