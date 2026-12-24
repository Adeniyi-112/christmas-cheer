(()=> {
const $=id=>document.getElementById(id),stage=$('runner-stage'),player=$('runner-player'),objects=$('dash-objects'),overlay=$('dash-overlay');
const bestKey='cc-dash-best';let best=Number(localStorage.getItem(bestKey)||0),playerX=50,score=0,presents=0,lives=3,running=false,tick=null,clock=null,elapsed=0,speed=760,objectId=0,dragging=false;
$('best').textContent=best;
const setX=x=>{playerX=Math.max(8,Math.min(92,x));player.style.left=playerX+'%';player.classList.remove('bump')};
const update=()=>{$('distance').textContent=String(score).padStart(4,'0');$('presents').textContent=presents;$('lives').textContent='♥ '.repeat(lives).trim()||'—'};
function move(dir){if(running)setX(playerX+dir*8)}
$('dash-left').addEventListener('click',()=>move(-1));$('dash-right').addEventListener('click',()=>move(1));
document.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','a','A','d','D'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'?-1:1)}});
function positionFromEvent(e){const r=stage.getBoundingClientRect();setX(((e.clientX-r.left)/r.width)*100)}
stage.addEventListener('pointerdown',e=>{if(!running||e.target.closest('.dash-overlay'))return;dragging=true;stage.setPointerCapture?.(e.pointerId);positionFromEvent(e)});
stage.addEventListener('pointermove',e=>{if(dragging&&running)positionFromEvent(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(type=>stage.addEventListener(type,()=>dragging=false));
function spawn(){if(!running)return;const x=10+Math.random()*80,gift=Math.random()<.36,el=document.createElement('div');el.className='dash-object '+(gift?'dash-gift':'dash-hazard');el.dataset.x=x;el.textContent=gift?['🎁','⭐','🔔'][Math.floor(Math.random()*3)]:['☃️','🪵','🪨'][Math.floor(Math.random()*3)];el.style.left=x+'%';el.style.animationDuration=(speed/1000*3.8)+'s';objects.append(el);
const travel=setInterval(()=>{if(!running){clearInterval(travel);return}const y=el.getBoundingClientRect().top-stage.getBoundingClientRect().top;if(y>stage.clientHeight-145){clearInterval(travel);if(Math.abs(Number(el.dataset.x)-playerX)<11){if(gift){presents++;score+=30;$('dash-status').textContent='PRESENT COLLECTED! +30'}else{lives--;player.classList.add('bump');$('dash-status').textContent='OOPS! DODGE THE OBSTACLES';if(lives<=0){el.remove();update();endRun();return}}}else if(!gift){score+=10}update();el.remove()}},35)}
function step(){if(!running)return;elapsed++;score+=2;speed=Math.max(390,760-elapsed*7);if(elapsed%2===0)spawn();update();if(elapsed>=60)endRun()}
function start(){clearInterval(tick);clearInterval(clock);objects.innerHTML='';playerX=50;score=0;presents=0;lives=3;elapsed=0;speed=760;running=true;dragging=false;setX(50);update();overlay.classList.add('hidden');$('dash-status').textContent='RUNNING — DRAG TO MOVE!';spawn();tick=setInterval(step,500);clock=setInterval(()=>{if(running){score+=3;update()}},1000)}
function endRun(){if(!running)return;running=false;clearInterval(tick);clearInterval(clock);if(score>best){best=score;localStorage.setItem(bestKey,String(best));$('best').textContent=best}overlay.innerHTML='<div class="dash-intro-icon">🏁</div><p class="eyebrow">RUN COMPLETE</p><h2>'+(lives===0?'The snow got you!':'Amazing run!')+'</h2><p>You travelled <strong>'+score+'</strong> points and collected <strong>'+presents+'</strong> presents.</p><div class="dash-result"><span>FINAL SCORE</span><strong>'+score+'</strong></div><button class="btn btn-gold" id="dash-retry">RUN AGAIN</button>';overlay.classList.remove('hidden');$('dash-status').textContent='RUN FINISHED';$('dash-retry').addEventListener('click',start)}
$('dash-start').addEventListener('click',start);
})();