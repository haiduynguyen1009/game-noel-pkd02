// Kênh liên lạc giữa máy chủ phòng và điện thoại, qua trạm MQTT công cộng.
// Mọi tin được mã hóa AES-GCM; khóa chỉ nằm trong mã QR (sau dấu #), không gửi lên trạm.
const Room=(()=>{
 const test=/^(localhost|127\.)/.test(location.hostname)&&new URLSearchParams(location.search).get('broker');
 const HUBS=test?test.split(','):['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
 // giữ màn hình sáng khi đang mở game
 let lock=null;const sang=async()=>{if(document.visibilityState!=='visible'||lock)return;try{lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>lock=null)}catch{}};
 for(const e of['pointerdown','visibilitychange'])document.addEventListener(e,sang);sang();
 const b64=u=>btoa(String.fromCharCode(...u)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
 async function open(code,sub,pub,onmsg){
  const[room,k]=code.split('.'),key=await crypto.subtle.importKey('raw',un(k),'AES-GCM',false,['encrypt','decrypt']);
  const T=x=>`pkd02noel/${room}/${x}`;
  const make=u=>{const c=mqtt.connect(u,{clientId:'n'+b64(rnd(12)).replace(/[-_]/g,'x'),keepalive:25,reconnectPeriod:1500,connectTimeout:15000,clean:true});
   c.on('connect',()=>c.subscribe(T(sub)));c.on('error',()=>{});
   c.on('message',async(t,m)=>{const at=Date.now();try{const d=new Uint8Array(m);onmsg(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},key,d.slice(12)))),at)}catch(e){if(e.name!=='OperationError')console.error(e)}});c.tu=Date.now();return c};
  const hubs=HUBS.map(make);
  // kết nối bị kẹt (máy ngủ, đổi mạng) thì bỏ và nối mới
  const soat=max=>hubs.forEach((c,i)=>{const t=Date.now();if(c.connected){c.tu=t;return}if(t-c.tu>max){try{c.end(true)}catch{}hubs[i]=make(HUBS[i])}});
  let nhip=Date.now();setInterval(()=>{const t=Date.now();if(t-nhip>15000)hubs.forEach((c,i)=>{try{c.end(true)}catch{}hubs[i]=make(HUBS[i])});else soat(10000);nhip=t},2000);
  addEventListener('online',()=>soat(0));document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')soat(1500)});
  return{up:()=>hubs.filter(c=>c.connected).length,async send(o){const iv=rnd(12),e=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),m=new Uint8Array(12+e.length);m.set(iv);m.set(e,12);for(const c of hubs)if(c.connected)c.publish(T(pub),m)}};
 }
 const ten=s=>String(s??'').normalize('NFC').replace(/[\p{C}\s]+/gu,' ').trim().slice(0,24).trim(),same=(a,b)=>a.toLocaleLowerCase('vi')===b.toLocaleLowerCase('vi');
 return{AV:['🎅','🤶','⛄','🦌','🎄','🎁','🔔','🍪','🧦','🐧','🐻','🦊'],DA:['⭐','🎄','🔔','🎁'],ten,same,open,code:()=>b64(rnd(9))+'.'+b64(rnd(16)),b64,un,rnd};
})();
