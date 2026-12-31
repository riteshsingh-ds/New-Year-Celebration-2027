import confetti from 'canvas-confetti';
export const ME='Ritesh Kumar Singh';
export const RELS={Friend:'Friend of the Year','Best Friend':'Best Friend of the Year',Brother:'Best Brother',Sister:'Best Sister',Family:'Treasured Family',Colleague:'Star Colleague',Partner:'Favourite Person',Other:'Special Person'};
const clip=(v,n)=>typeof v==='string'?v.slice(0,n):'';
export const clean=d=>({s:clip(d.s,40).trim()||ME,m:clip(d.m,180).trim(),w:clip(d.w,15).replace(/\D/g,''),g:clip(d.g,30).trim()});
export const encode=d=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(clean(d))))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
export function decode(t){try{const b=atob(t.replace(/-/g,'+').replace(/_/g,'/'));const d=JSON.parse(new TextDecoder().decode(Uint8Array.from(b,c=>c.charCodeAt(0))));return d&&typeof d.s==='string'?clean(d):null}catch{return null}}
export function fireworks(){for(let i=0;i<6;i++)setTimeout(()=>confetti({particleCount:80,spread:360,startVelocity:28,origin:{x:.15+Math.random()*.7,y:.15+Math.random()*.4},colors:['#f6c453','#a875ff','#ffffff'],disableForReducedMotion:true}),i*350)}
export function chime(){const a=new AudioContext();[523,659,784,1047].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.16;o.frequency.value=f;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.8);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.8)});setTimeout(()=>a.close(),2000)}
const pick=a=>a[Math.floor(Math.random()*a.length)];
export const predict=()=>({p:pick(['Your code will run on the first try. Once. Frame it.','You will say “5 more minutes” about 900 times.','A group trip plan will finally leave the group chat.','Someone will return your charger. Probably.','You will learn something new and tell everyone about it.']),c:pick(['Gold','Purple','Sky blue','Emerald','Coral']),n:1+Math.floor(Math.random()*99),wish:pick(['May 2027 bring you calm days and big wins.','May your efforts quietly pay off.','May you always have good people around you.'])});
export async function draw(cv,d,friend,rel){
 await document.fonts.ready;cv.width=1400;cv.height=990;const x=cv.getContext('2d');
 const bg=x.createRadialGradient(700,450,50,700,450,900);bg.addColorStop(0,'#241a45');bg.addColorStop(1,'#07060f');x.fillStyle=bg;x.fillRect(0,0,1400,990);
 const au=x.createLinearGradient(0,0,1400,990);['#8a6420','#ffe6a3','#b8862f','#fff0c0','#8a6420'].forEach((c,i)=>au.addColorStop(i/4,c));
 x.strokeStyle=au;x.lineWidth=14;x.strokeRect(30,30,1340,930);x.lineWidth=2;x.strokeRect(55,55,1290,880);
 for(const[a,b]of[[55,55],[1345,55],[55,935],[1345,935]]){x.save();x.translate(a,b);x.rotate(Math.PI/4);x.fillStyle=au;x.fillRect(-22,-22,44,44);x.restore()}
 x.textAlign='center';
 const t=(s,y,size,f='Mukta',c='#f3ecff')=>{x.fillStyle=c;do{x.font=`700 ${size}px "${f}", serif`;size-=2}while(x.measureText(s).width>1150&&size>18);x.fillText(s,700,y)};
 const H='Cinzel Decorative',friendly=rel==='Friend'||rel==='Best Friend';
 t(friendly?'Certificate of Awesome Friendship':'Certificate of Appreciation',160,54,H,au);
 t(`${RELS[rel]} 2027`,230,36);t('Proudly presented to',305,28,'Mukta','#bcb0da');
 t(friend,410,90,H,au);t(`${rel==='Other'?'Special person':rel} of ${d.s}`,470,32);
 const lines=[''];x.font='400 32px Mukta';
 for(const ch of (d.m||'Wishing you a year full of joy, health and success.').split(/\s+/)){const n=(lines.at(-1)+' '+ch).trim();if(x.measureText(n).width>1000&&lines.at(-1))lines.push(ch);else lines[lines.length-1]=n}
 lines.slice(0,4).forEach((l,i)=>t(l,550+i*46,32));
 t('Happy New Year 2027',775,48,H,au);t(`With love, ${d.s}`,840,30);if(d.g)t(d.g,890,34,'cursive',au);
 x.beginPath();x.arc(1200,810,75,0,7);x.fillStyle=au;x.fill();x.fillStyle='#1b1230';x.font='700 34px Mukta';x.fillText('2027',1200,822);
}
