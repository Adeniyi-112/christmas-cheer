(()=> {
const $=id=>document.getElementById(id);
const stage=$('runner-stage'),player=$('runner-player'),objects=$('dash-objects'),overlay=$('dash-overlay');
const bestKey='cc-dash-best';let best=Number(localStorage.getItem(bestKey)||0),lane=1,score=0,presents=0,lives=3,running=false,tick=null,clock=null,elapsed=0,speed=760,objectId=0;
$('best').textContent=best;
const lanes=[0,1,2];
const setLane=n=>{lane=Math.max(0,Math.min(2,n));player.style.left=(16+lane*34)+'%';player.classList.remove('bump');};
const update=()=>{$('distance').textContent=String(score).padStart(4,'0');$('presents').textContent=presents;$('lives').textContent='♥ '.repeat(lives).trim()||'—';};
function move(dir){if(!running)return;setLane(lane+dir);}
$('dash-left').addEventListener('click',()=>move(-1));$('dash-right').addEventListener('click',()=>move(1));
document.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='a'||e.key==='A'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'||e.key==='d'||e.key==='D'){e.preventDefault();move(1)}});
let touchX=null;stage.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX},{passive:true});stage.addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;if(Math.abs(dx)>24)move(dx>0?1:-1);touchX=null},{passive:true});
function spawn(){if(!running)return;const lanePick=lanes[Math.floor(Math.random()*3)],gift=Math.random()<.36;const el=document.createElement('div');el.className='dash-object '+(gift?'dash-gift':'dash-hazard');el.dataset.lane=lanePick;el.dataset.id=++objectId;el.textContent=gift?['🎁','⭐','🔔'][Math.floor(Math.random()*3)]:['☃️','🪵','🪨'][Math.floor(Math.random()*3)];el.style.left=(16+lanePick*34)+'%';el.style.animationDuration=(speed/1000*3.8)+'s';objects.append(el);
const travel=setInterval(()=>{if(!running){clearInterval(travel);return}const y=el.getBoundingClientRect().top-stage.getBoundingClientRect().top;if(y>stage.clientHeight-145){clearInterval(travel);if(Number(el.dataset.lane)===lane){if(gift){presents++;score+=30;el.classList.add('collected');$('dash-status').textContent='PRESENT COLLECTED! +30'}else{lives--;player.classList.add('bump');$('dash-status').textContent='OOPS! WATCH THE TRACK';if(lives<=0){el.remove();update();endRun();return}}update()}else if(!gift){score+=10;update()}el.remove()}},45);}
function step(){if(!running)return;elapsed++;score+=2;speed=Math.max(390,760-elapsed*7);if(elapsed%2===0)spawn();update();if(elapsed>=45)endRun();}
function start(){clearInterval(tick);clearInterval(clock);objects.innerHTML='';lane=1;score=0;presents=0;lives=3;elapsed=0;speed=760;running=true;setLane(1);update();overlay.classList.add('hidden');$('dash-status').textContent='RUNNING — KEEP MOVING!';spawn();tick=setInterval(step,500);clock=setInterval(()=>{if(!running)return;score+=3;update()},1000);}
function endRun(){if(!running)return;running=false;clearInterval(tick);clearInterval(clock);if(score>best){best=score;localStorage.setItem(bestKey,String(best));$('best').textContent=best;}overlay.innerHTML='<div class="dash-intro-icon">🏁</div><p class="eyebrow">RUN COMPLETE</p><h2>'+(lives===0?'The snow got you!':'Amazing run!')+'</h2><p>You travelled <strong>'+score+'</strong> points and collected <strong>'+presents+'</strong> presents.</p><div class="dash-result"><span>FINAL SCORE</span><strong>'+score+'</strong></div><button class="btn btn-gold" id="dash-retry">RUN AGAIN</button>';overlay.classList.remove('hidden');$('dash-status').textContent='RUN FINISHED';$('dash-retry').addEventListener('click',start);}
$('dash-start').addEventListener('click',start);
})();
