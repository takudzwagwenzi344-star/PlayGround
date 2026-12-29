const canvas=document.getElementById('canvas'),ctx=canvas.getContext('2d');
let W,H,dpr,keys={},started=false,won=false,last=0;
const player={x:120,y:300,r:17,dir:0,anim:0};
let stars=[],rescues=[],goal={x:0,y:0};
function resize(){dpr=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);makeLevel()}addEventListener('resize',resize);
function rnd(a,b){return a+Math.random()*(b-a)}
function makeLevel(){stars=[];rescues=[];player.x=70;player.y=H*.58;
 let pts=[[.22,.38],[.37,.22],[.54,.35],[.68,.18],[.79,.42],[.18,.72],[.43,.72],[.66,.68],[.84,.75]];
 pts.slice(0,8).forEach(p=>stars.push({x:p[0]*W,y:p[1]*H,r:12,taken:false}));
 [[.31,.56],[.58,.56],[.78,.62]].forEach(p=>rescues.push({x:p[0]*W,y:p[1]*H,taken:false,kind:'kit',phase:Math.random()*6}));
 goal={x:W-58,y:78}
}
function reset(){makeLevel();won=false;document.getElementById('win').classList.add('hidden');started=true;document.getElementById('stars').textContent='0';document.getElementById('rescues').textContent='0'}
document.getElementById('play').onclick=()=>{document.getElementById('start').classList.add('hidden');reset()};document.getElementById('again').onclick=reset;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(['arrowup','arrowdown','arrowleft','arrowright',' ','w','a','s','d'].includes(e.key.toLowerCase()))e.prevent.prevent?e.preventDefault():e.preventDefault()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-dir]').forEach(b=>{const d=b.dataset.dir;const on=e=>{e.preventDefault();keys[d]=true};const off=e=>{e.preventDefault();keys[d]=false};b.addPointerCapture&&b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off)});
document.getElementById('action').addEventListener('pointerdown',e=>{e.preventDefault();keys.action=true});document.getElementById('action').addEventListener('pointerup',()=>keys.action=false);
function roundRect(x,y,w,h,r,c){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=c;ctx.fill()}
function draw(){ctx.clearRect(0,0,W,H);
 // sky and sea
 ctx.fillStyle='#77d6fa';ctx.fillRect(0,0,W,H);ctx.fillStyle='#1cb1db';ctx.fillRect(0,H*.48,W,H*.52);
 // distant islands
 ctx.fillStyle='#8ed66b';ctx.beginPath();ctx.moveTo(0,H*.38);ctx.quadraticCurveTo(W*.12,H*.25,W*.25,H*.38);ctx.quadraticCurveTo(W*.38,H*.48,W*.5,H*.38);ctx.quadraticCurveTo(W*.64,H*.25,W*.8,H*.38);ctx.quadraticCurveTo(W*.94,H*.27,W,H*.35);ctx.lineTo(W,H*.48);ctx.lineTo(0,H*.48);ctx.fill();
 // road/boardwalk
 ctx.fillStyle='#f2dfaa';ctx.fillRect(0,H*.51,W,H*.49);ctx.strokeStyle='#fff';ctx.setLineDash([20,18]);ctx.beginPath();ctx.moveTo(0,H*.51);ctx.lineTo(W,H*.51);ctx.stroke();ctx.setLineDash([]);
 // beach waves
 ctx.strokeStyle='#b9efff';ctx.lineWidth=5;for(let y=H*.72;y<H;y+=55){ctx.beginPath();for(let x=-30;x<W+30;x+=40){ctx.moveTo(x,y);ctx.quadraticCurveTo(x+20,y-8,x+40,y)}ctx.stroke()}
 // trees and lighthouse
 for(let i=0;i<5;i++){let x=30+i*(W>700?W*.18:W*.21),y=H*.43;ctx.fillStyle='#725438';ctx.fillRect(x-5,y-48,10,50);ctx.fillStyle=i%2?'#38a84a':'#50bc57';ctx.beginPath();ctx.arc(x,y-52,28,0,7);ctx.fill()}
 ctx.fillStyle='#f2f2e8';ctx.fillRect(goal.x-24,goal.y,48,65);ctx.fillStyle='#ef4a50';ctx.fillRect(goal.x-24,goal.y,48,19);ctx.fillStyle='#ef4a50';ctx.beginPath();ctx.moveTo(goal.x-27,goal.y);ctx.lineTo(goal.x+27,goal.y);ctx.lineTo(goal.x,goal.y-26);ctx.fill();ctx.fillStyle='#ffe36b';ctx.fillRect(goal.x-5,goal.y+23,10,18);
 stars.forEach(s=>{if(!s.taken){ctx.save();ctx.translate(s.x,s.y);ctx.rotate(performance.now()/900);ctx.fillStyle='#ffd33d';ctx.strokeStyle='#f29b23';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<10;i++){let a=i*Math.PI/5-Math.PI/2,r=i%2?5:12;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}});
 rescues.forEach(r=>{if(!r.taken){r.phase+=.01;ctx.save();ctx.translate(r.x,r.y+Math.sin(r.phase)*3);ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(0,14,20,7,0,0,7);ctx.fill();ctx.fillStyle='#db9666';ctx.beginPath();ctx.arc(0,0,15,0,7);ctx.fill();ctx.fillStyle='#ef4a50';ctx.beginPath();ctx.arc(-8,-9,7,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-4,-10,3,0,7);ctx.fill();ctx.restore()}})
}
function drawPup(){ctx.save();ctx.translate(player.x,player.y);ctx.rotate(player.dir*.12);ctx.fillStyle='#47a9df';ctx.beginPath();ctx.ellipse(0,10,21,14,0,0,7);ctx.fill();ctx.fillStyle='#f4ad67';ctx.beginPath();ctx.arc(0,-5,17,0,7);ctx.fill();ctx.fillStyle='#47a9df';ctx.beginPath();ctx.moveTo(-12,-12);ctx.lineTo(-17,-27);ctx.lineTo(-3,-17);ctx.moveTo(12,-12);ctx.lineTo(17,-27);ctx.lineTo(3,-17);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-7,7,0,7);ctx.fill();ctx.fillStyle='#263b66';ctx.beginPath();ctx.arc(-6,-7,2,0,7);ctx.arc(6,-7,2,0,7);ctx.fill();ctx.restore()}
function update(dt){if(!started||won)return;let vx=(keys.right||keys.d?1:0)-(keys.left||keys.a?1:0),vy=(keys.down||keys.s?1:0)-(keys.up||keys.w?1:0);let len=Math.hypot(vx,vy)||1;player.x+=vx/len*220*dt;player.y+=vy/len*220*dt;if(vx)player.dir=vx;player.x=Math.max(22,Math.min(W-22,player.x));player.y=Math.max(H*.45,Math.min(H-28,player.y));
 stars.forEach(s=>{if(!s.taken&&Math.hypot(player.x-s.x,player.y-s.y)<28){s.taken=true;document.getElementById('stars').textContent=stars.filter(x=>x.taken).length}});
 rescues.forEach(r=>{if(!r.taken&&Math.hypot(player.x-r.x,player.y-r.y)<35&&(keys.action||keys[' '])){r.taken=true;document.getElementById('rescues').textContent=rescues.filter(x=>x.taken).length}});
 if(Math.hypot(player.x-goal.x,player.y-(goal.y+35))<40&&stars.every(s=>s.taken)&&rescues.every(r=>r.taken)){won=true;started=false;document.getElementById('win').classList.remove('hidden')}
}
function loop(t){let dt=Math.min(.033,(t-last)/1000||0);last=t;draw();update(dt);drawPup();requestAnimationFrame(loop)}resize();requestAnimationFrame(loop);