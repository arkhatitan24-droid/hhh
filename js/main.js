(() => {
"use strict";
const $ = s => document.querySelector(s);
const scenes = [...document.querySelectorAll(".scene")];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let active = "awakening", started = false, heartStage = 0;
function show(id){ scenes.forEach(s=>s.classList.toggle("active",s.id===id)); active=id; }
function typeText(el,text,speed=38){return new Promise(resolve=>{let i=0;el.textContent="";const tick=()=>{el.textContent=text.slice(0,i++);if(i<=text.length)setTimeout(tick,reduced?1:speed);else resolve();};tick();});}
function waitForRead(element, minimum=1800){
  return new Promise(resolve=>{
    let done=false;
    const finish=()=>{if(done)return;done=true;cleanup();resolve();};
    const cleanup=()=>{element.removeEventListener("click",finish);element.removeEventListener("keydown",key);element.style.cursor="";element.removeAttribute("title");};
    const key=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();finish();}};
    element.style.cursor="pointer";
    element.title="Sentuh bagian bacaan setelah selesai membaca untuk melanjutkan";
    setTimeout(()=>{element.addEventListener("click",finish,{once:true});element.addEventListener("keydown",key);},minimum);
  });
}
function canvasParticles(){
 const canvas=$("#particles"),ctx=canvas.getContext("2d");let w,h,dpr,items=[],raf=0;
 function resize(){dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);}
 resize();addEventListener("resize",resize);
 function add(x,y,n=1,up=false){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=up?1.2+Math.random()*3:Math.random()*1.2;items.push({x,y,vx:Math.cos(a)*sp,vy:up?-Math.random()*3.7-1:Math.sin(a)*sp-0.2,life:60+Math.random()*65,max:125,size:1+Math.random()*2.4,hue:Math.random()<.6?326:275,glow:Math.random()*12});}}
 let last=0;
 function draw(t){const dt=Math.min((t-last)/16.67||1,2);last=t;ctx.clearRect(0,0,w,h);
  if(Math.random()<.22)items.push({x:Math.random()*w,y:h+5,vx:(Math.random()-.5)*.35,vy:-.25-Math.random()*.55,life:180,max:180,size:.7+Math.random()*1.4,hue:Math.random()<.5?320:275,glow:7});
  items=items.filter(p=>p.life>0);
  for(const p of items){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.002*dt;p.life-=dt;const a=Math.max(0,p.life/p.max);ctx.beginPath();ctx.fillStyle=`hsla(${p.hue},75%,85%,${a*.7})`;ctx.shadowBlur=p.glow;ctx.shadowColor=`hsla(${p.hue},80%,75%,.8)`;ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}
  ctx.shadowBlur=0;raf=requestAnimationFrame(draw);
 }
 raf=requestAnimationFrame(draw);
 return {add,stop(){cancelAnimationFrame(raf)}};
}
const particles=canvasParticles();

async function awakening(){
 show("awakening");await sleep(reduced?50:2500);
 const x=innerWidth/2,y=innerHeight*.53;
 for(let wave=0;wave<5;wave++){particles.add(x+(Math.random()-.5)*80,y+80,18,true);await sleep(reduced?10:450);}
 await sleep(reduced?100:900);
 for(let i=0;i<9;i++){particles.add(x,y,32,true);await sleep(reduced?5:120);}
 const heart=$("#burstHeart");heart.classList.add("show");await sleep(reduced?300:3500);
}
function flowerSVG(type,color){
 const g=document.createElementNS("http://www.w3.org/2000/svg","g");
 const count=type==="lily"?6:type==="tulip"?5:type==="baby"?5:10;
 const rx=type==="rose"?15:type==="peony"?22:type==="baby"?4:17;
 const ry=type==="rose"?21:type==="peony"?23:type==="baby"?5:24;
 for(let i=0;i<count;i++){
  const p=document.createElementNS(g.namespaceURI,"ellipse");
  p.setAttribute("cx","0");p.setAttribute("cy",String(-ry*.58));p.setAttribute("rx",String(rx*(.75+Math.random()*.35)));p.setAttribute("ry",String(ry));
  p.setAttribute("fill",color);p.setAttribute("stroke","#fff4fa");p.setAttribute("stroke-opacity",".28");p.setAttribute("stroke-width","1");
  p.setAttribute("transform",`rotate(${i*360/count})`);g.appendChild(p);
 }
 const center=document.createElementNS(g.namespaceURI,"circle");center.setAttribute("r",type==="baby"?2.5:7);center.setAttribute("fill",type==="baby"?"#f8e6b9":"#e8c78a");g.appendChild(center);
 return g;
}
async function bouquet(){
 show("bouquet");const svg=$("#bouquetSvg"),stems=$("#stems"),leaves=$("#leaves"),blooms=$("#blooms"),wrapper=$("#wrapper");
 const NS="http://www.w3.org/2000/svg",colors=["url(#petalPink)","url(#petalWhite)","url(#petalLav)"];
 wrapper.style.transition="opacity 2s ease";wrapper.style.opacity=1;await sleep(reduced?20:1700);
 const flowers=Array.from({length:60},(_,i)=>({x:300+(Math.random()-.5)*290,y:290+Math.random()*190,top:100+Math.random()*230,type:["rose","peony","tulip","lily","sakura","baby"][i%6],color:colors[i%3],scale:.55+Math.random()*.55,delay:i*65}));
 flowers.sort((a,b)=>b.y-a.y);
 for(let i=0;i<flowers.length;i++){
  const f=flowers[i],path=document.createElementNS(NS,"path");
  const sx=300+(f.x-300)*.25,sy=590;
  path.setAttribute("d",`M ${sx} ${sy} Q ${(sx+f.x)/2+18} ${(sy+f.top)/2} ${f.x} ${f.top+15}`);
  path.setAttribute("fill","none");path.setAttribute("stroke","url(#stemGrad)");path.setAttribute("stroke-width",String(2+f.scale*1.3));path.setAttribute("stroke-linecap","round");
  path.style.strokeDasharray="650";path.style.strokeDashoffset="650";path.style.transition=`stroke-dashoffset ${reduced?.01:1.1+Math.random()*.8}s ease ${reduced?0:f.delay/1000}s`;stems.appendChild(path);
  const leaf=document.createElementNS(NS,"path");leaf.setAttribute("d",`M ${f.x-5} ${f.top+120} q -35 -35 -42 -5 q 18 28 42 5 M ${f.x+5} ${f.top+155} q 35 -35 42 -5 q -18 28 -42 5`);leaf.setAttribute("fill","url(#leafGrad)");leaf.setAttribute("opacity",".85");leaves.appendChild(leaf);
  const bloom=flowerSVG(f.type,f.color);bloom.setAttribute("transform",`translate(${f.x} ${f.top}) scale(.02)`);bloom.style.transformBox="fill-box";bloom.style.transformOrigin="center";bloom.style.transition=`transform ${reduced?.01:1.15}s cubic-bezier(.2,.8,.2,1) ${reduced?0:f.delay/1000+.5}s`;blooms.appendChild(bloom);
  requestAnimationFrame(()=>{path.style.strokeDashoffset="0";bloom.setAttribute("transform",`translate(${f.x} ${f.top}) scale(${f.scale})`);});
 }
 await sleep(reduced?100:6500);$("#bouquetCaption").classList.add("show");await sleep(reduced?100:2600);
}
async function words(){
 show("words");const target=$("#storyLines");target.innerHTML="";
 const paragraphs=[
 "aku memang nggak selalu pinter nyamoaiin sesuatu lewat kata kata.",
 "tapi aku senang bisa kenal kamu. hal hal sederhana kadang terasa lebih berarti, dan tanpa sadar, kamu jadi seseorang yang sering muncul di pikiranku.",
 "aku ngdakk mau membuat semuanya terdengar berlebihan. aku cuma ingin jujur tentang apa yang aku rasakan aja sihh..."
 ];
 for(const line of paragraphs){const p=document.createElement("p");target.appendChild(p);await typeText(p,line,34);p.classList.add("visible");await sleep(500);await waitForRead(p,1800);}
 await sleep(1300);
}
async function letter(){
 show("letter");await sleep(reduced?20:900);$("#letter").classList.add("open");
 const paragraphs=[
 "aku suka sama kamu, aku sayang sama kamu, dan aku juga cinta sama kamu.",
 "tapi bukan berarti perasaanku selalu indah yaa hehee. ada kalanya aku marah, kesal, kecewa, bahkan mungkin benci.",
 "aneh, ya? Rasanya seperti gado gado, banyak rasa yang bercampur jadi satu. ada manis, pedas, asin, dan sedikit pahit. tapi justru semuanya saling melengkapi dan membuatnya punya rasa tersendiri.",
 "begitu juga perasaanku. ndak selalu sempurna, dan gakk selalu mudah dijelaskan, tapi semuanya nyata.",
 "aku gak tau bagaimana akhirnya nanti bakal gimana. aku cuma ingin kamu tahu satu hal: aku punya perasaan yang lebih dari sekadar suka sama kamu."
 ];
 const box=$("#letterText");box.innerHTML="";
 for(const line of paragraphs){const p=document.createElement("p");box.appendChild(p);await typeText(p,line,20);await sleep(180);}
 const ask=$("#letter .ask");ask.style.opacity=0;await sleep(400);ask.style.transition="opacity 1.5s";ask.style.opacity=1;
 const paper=$("#letterPaper");await waitForRead(paper,3500);
 await sleep(800);
}
const loveWords=["I LOVE YOU","AKU CINTA KAMU","愛してる","사랑해","JE T'AIME","TE AMO","TI AMO","ICH LIEBE DICH","EU TE AMO","我爱你","أحبك","Я ТЕБЯ ЛЮБЛЮ","ฉันรักคุณ","ฉันรักเธอ","אני אוהב אותך","मैं तुमसे प्यार करता हूँ","KALA KITAK","TRESNA KOWE","VOLIM TE","MAHAL KITA","NAKU PENDI"];
function drawWordHeart(){
 const c=$("#wordHeart"),ctx=c.getContext("2d"),w=c.width,h=c.height;ctx.clearRect(0,0,w,h);
 const words=[];for(let i=0;i<loveWords.length;i++){const t=i/loveWords.length*Math.PI*2;const x=16*Math.pow(Math.sin(t),3),y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);words.push({x:w/2+x*17,y:h/2-y*17,text:loveWords[i],i});}
 words.forEach((p,i)=>{ctx.save();ctx.translate(p.x,p.y);ctx.rotate((i%3-1)*.08);ctx.textAlign="center";ctx.font=`${i%4===0?"600 ":""}${i%3===0?18:13}px "DM Sans",sans-serif`;ctx.fillStyle=["#fff0f7","#f4b6d0","#dcc8f0"][i%3];ctx.shadowColor="#e99acb";ctx.shadowBlur=12;ctx.fillText(p.text,0,0);ctx.restore();});
}
async function heart(){
 show("heartScene");drawWordHeart();const zone=$("#heartInteraction");
 $("#heartPrompt").textContent="sentuh hatinya ♡";$("#heartNote").textContent="some feelings are bigger than words.";heartStage=0;
 const handler=async()=>{if(heartStage===0){heartStage=1;$("#heartPrompt").textContent="one feeling, in many languages";$("#heartNote").textContent="";particles.add(innerWidth/2,innerHeight/2,100,true);const c=$("#wordHeart");c.style.animation="heartPulse 1.5s ease-in-out infinite";await sleep(1800);$("#heartPrompt").textContent="sentuh sekali lagi untuk melanjutkan ♡";}else if(heartStage===1){heartStage=2;zone.removeEventListener("click",handler);zone.removeEventListener("keydown",keyHandler);await ending();}};
 const keyHandler=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();handler();}};
 zone.addEventListener("click",handler);zone.addEventListener("keydown",keyHandler);
}
async function ending(){
 show("ending");for(let i=0;i<8;i++){particles.add(innerWidth/2,innerHeight*.5,20,true);await sleep(180);}
 $("#replay").focus({preventScroll:true});
}
async function run(){
 if(started)return;started=true;
 await awakening();await bouquet();await words();await letter();await heart();
}
$("#replay").addEventListener("click",()=>{started=false;heartStage=0;$("#burstHeart").classList.remove("show");$("#bouquetCaption").classList.remove("show");$("#letter").classList.remove("open");$("#stems").innerHTML="";$("#leaves").innerHTML="";$("#blooms").innerHTML="";$("#wrapper").style.opacity=0;$("#heartInteraction").replaceWith($("#heartInteraction").cloneNode(true));location.reload();});
run();
})();