document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('.year').forEach(el=>el.textContent=new Date().getFullYear());const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');if(toggle&&nav)toggle.addEventListener('click',()=>nav.classList.toggle('open'));
const d=document.getElementById('days');if(d){function tick(){const now=new Date(),year=now.getFullYear();let target=new Date(year,11,25);if(now>target)target=new Date(year+1,11,25);let diff=Math.max(0,target-now);const units={days:86400000,hours:3600000,minutes:60000,seconds:1000};Object.entries(units).forEach(([id,size])=>{const el=document.getElementById(id);if(el){el.textContent=String(Math.floor(diff/size));diff%=size}})}tick();setInterval(tick,1000)}
const message=document.getElementById('wish-message'),name=document.getElementById('wish-name');
document.querySelectorAll('[data-wish]').forEach(btn=>btn.addEventListener('click',()=>{if(message)message.value=btn.dataset.wish}));
const preview=document.getElementById('preview-text'),to=document.getElementById('preview-to'),status=document.getElementById('wish-status');
let createdWishUrl='';
window.createChristmasWish=()=>{const text=message?.value.trim()||'',who=name?.value.trim()||'';if(!text){if(status)status.textContent='Please write a message first, or choose one of the message styles.';message?.focus();return}if(preview)preview.textContent=text;if(to)to.textContent=who?'To '+who+' — with warm wishes':'With warm wishes';const url=new URL('read.html',window.location.href);url.searchParams.set('to',who);url.searchParams.set('message',text);url.searchParams.set('from','Christmas Cheer');createdWishUrl=url.toString();if(status)status.textContent='Your Christmas letter is ready! Tap “Share this wish” to send its special envelope link.';document.getElementById('wish-preview')?.scrollIntoView({behavior:'smooth',block:'center'})};
const make=document.getElementById('make-wish');if(make)make.addEventListener('click',window.createChristmasWish);
const share=document.getElementById('share-wish');if(share)share.addEventListener('click',async()=>{if(!createdWishUrl){window.createChristmasWish();if(!createdWishUrl)return}try{if(navigator.share){await navigator.share({title:'A Christmas letter for you',text:'Someone has sent you a special Christmas letter. Open the envelope to read it!',url:createdWishUrl});if(status)status.textContent='Your Christmas letter link is ready to share.'}else if(navigator.clipboard){await navigator.clipboard.writeText(createdWishUrl);if(status)status.textContent='Special envelope link copied! Paste it into WhatsApp or any chat.'}else{window.prompt('Copy your Christmas letter link:',createdWishUrl)}}catch(e){if(e.name!=='AbortError'&&status)status.textContent='Your link is ready: '+createdWishUrl}});
const params=new URLSearchParams(window.location.search),letterMessage=document.getElementById('letter-message'),letterTo=document.getElementById('letter-to');
if(letterMessage){letterMessage.textContent=params.get('message')||'May your Christmas be filled with love, peace and joy.';const who=params.get('to');letterTo.textContent=who?'Dear '+who+',':'A Christmas wish for you';}
const envelope=document.getElementById('christmas-envelope'),openBtn=document.getElementById('open-letter'),letter=document.getElementById('letter-paper');
function openChristmasLetter(){if(!envelope||envelope.classList.contains('opened'))return;envelope.classList.add('opened');openBtn?.setAttribute('aria-expanded','true');setTimeout(()=>letter?.classList.add('revealed'),650)}
if(openBtn)openBtn.addEventListener('click',openChristmasLetter);if(envelope)envelope.addEventListener('click',e=>{if(e.target.closest('button'))return;openChristmasLetter()});
const form=document.getElementById('contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const n=document.getElementById('contact-name').value,email=document.getElementById('contact-email').value,msg=document.getElementById('contact-message').value;document.getElementById('contact-status').textContent='Opening your email app…';location.href='mailto:?subject='+encodeURIComponent('Message from '+n+' | Christmas Cheer')+'&body='+encodeURIComponent('From: '+n+' ('+email+')\n\n'+msg)});
const questions=[{q:'Which plant is traditionally associated with a Christmas kiss?',a:['Holly','Mistletoe','Ivy'],c:1,e:'Mistletoe is a traditional Christmas decoration.'},{q:'Which reindeer is famous for a glowing red nose?',a:['Dasher','Comet','Rudolph'],c:2,e:'Rudolph is known for his bright red nose.'},{q:'What date is Christmas Day celebrated?',a:['December 25','December 24','January 1'],c:0,e:'Christmas Day is celebrated on December 25 by many Christians.'},{q:'What is often placed at the very top of a Christmas tree?',a:['A bell','A star','A candle'],c:1,e:'A star is a popular tree-top decoration.'},{q:'What do people traditionally hang by the fireplace?',a:['A hat','A stocking','A ribbon'],c:1,e:'Stockings are hung as part of a Christmas tradition.'}];let qi=0,score=0,answered=false;const qEl=document.getElementById('quiz-question'),opts=document.getElementById('quiz-options'),feedback=document.getElementById('quiz-feedback'),next=document.getElementById('next-question');function render(){if(!qEl)return;answered=false;const q=questions[qi];qEl.textContent=q.q;opts.innerHTML=q.a.map((a,i)=>'<button type="button" data-answer="'+i+'">'+a+'</button>').join('');document.getElementById('quiz-progress').textContent='QUESTION '+(qi+1)+' OF '+questions.length;document.getElementById('quiz-bar-fill').style.width=((qi+1)/questions.length*100)+'%';feedback.textContent='';next.disabled=true;next.textContent=qi===questions.length-1?'See my score →':'Next question →';opts.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(answered)return;answered=true;const choice=Number(b.dataset.answer);if(choice===q.c){score++;b.classList.add('correct');feedback.textContent='Correct! '+q.e}else{b.classList.add('wrong');opts.querySelector('[data-answer="'+q.c+'"]').classList.add('correct');feedback.textContent='Not quite. '+q.e}opts.querySelectorAll('button').forEach(x=>x.disabled=true);next.disabled=false}))}if(next){render();next.addEventListener('click',()=>{if(qi<questions.length-1){qi++;render()}else{qEl.textContent='You scored '+score+' out of '+questions.length+'!';opts.innerHTML='<p class="muted">Thanks for playing. Keep spreading Christmas cheer!</p>';feedback.textContent='Happy holidays!';next.textContent='Play again ↻';next.disabled=false;next.onclick=()=>{qi=0;score=0;next.onclick=null;render()}}})}
});

// Installable Christmas Cheer app (PWA)
let christmasInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  christmasInstallPrompt = event;
  const btn = document.getElementById("install-christmas-app");
  if (btn) btn.textContent = "Install";
});
window.addEventListener("appinstalled", () => {
  const banner = document.getElementById("christmas-install-banner");
  if (banner) banner.remove();
  christmasInstallPrompt = null;
});
document.addEventListener("DOMContentLoaded", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(error => console.warn("App support could not start:", error));
  }
  if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone) return;
  if (sessionStorage.getItem("christmasInstallDismissed") === "yes") return;
  const banner = document.createElement("aside");
  banner.className = "install-app";
  banner.id = "christmas-install-banner";
  banner.innerHTML = '<img class="install-app-icon" src="/icons/christmas-icon.svg" alt=""><div class="install-app-copy"><strong>Get Christmas Cheer</strong><span>Install it on your phone for app-style access.</span></div><button type="button" id="install-christmas-app">Install</button><button type="button" class="install-close" id="close-christmas-install" aria-label="Close">×</button>';
  document.body.appendChild(banner);
  document.getElementById("install-christmas-app").addEventListener("click", async () => {
    if (christmasInstallPrompt) {
      christmasInstallPrompt.prompt();
      await christmasInstallPrompt.userChoice;
      christmasInstallPrompt = null;
    } else {
      alert("To install Christmas Cheer: open your browser menu (⋮), then choose 'Install app' or 'Add to Home screen'.");
    }
  });
  document.getElementById("close-christmas-install").addEventListener("click", () => {
    banner.remove();
    sessionStorage.setItem("christmasInstallDismissed", "yes");
  });
});


// Christmas Cheer Arcade games
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  const bestKey = 'christmasCheerArcadeBest';
  let bests = {};
  try { bests = JSON.parse(localStorage.getItem(bestKey) || '{}') || {}; } catch (_) { bests = {}; }
  const saveBest = (game, score, lowerIsBetter = false) => {
    const old = bests[game];
    if (old === undefined || (lowerIsBetter ? score < old : score > old)) {
      bests[game] = score;
      try { localStorage.setItem(bestKey, JSON.stringify(bests)); } catch (_) {}
    }
    updateBests();
  };
  const updateBests = () => {
    ['catch','memory','trivia','dash','snow'].forEach(k => {
      const el = $(k + '-best');
      if (el) el.textContent = bests[k] === undefined ? (k === 'memory' ? '—' : '0') : bests[k];
    });
    const total = Object.values(bests).reduce((a,b) => a + (Number(b) || 0), 0);
    if ($('arcade-total')) $('arcade-total').textContent = total;
  };
  updateBests();

  document.querySelectorAll('.game-tile').forEach(tile => tile.addEventListener('click', () => {
    document.querySelectorAll('.game-tile').forEach(t => t.classList.toggle('selected', t === tile));
    document.querySelectorAll('.arcade-game').forEach(g => g.classList.toggle('active', g.id === 'game-' + tile.dataset.game));
  }));

  // Gift Catcher
  let catchTimer = null, catchSpawn = null, catchLeft = 25, catchScore = 0;
  const giftField = $('catch-field');
  const endCatch = () => {
    clearInterval(catchTimer); clearInterval(catchSpawn);
    giftField.querySelectorAll('.falling-gift').forEach(n => n.remove());
    $('catch-note').hidden = false;
    $('catch-note').innerHTML = 'Time is up! You caught ' + catchScore + ' gifts.<br><button class="btn btn-gold" id="catch-start">Play again</button>';
    $('catch-start').addEventListener('click', startCatch);
    saveBest('catch', catchScore);
  };
  const startCatch = () => {
    catchScore = 0; catchLeft = 25; $('catch-score').textContent = '0'; $('catch-time').textContent = '25';
    $('catch-note').hidden = true; giftField.querySelectorAll('.falling-gift').forEach(n => n.remove());
    const spawn = () => {
      const gift = document.createElement('button'); gift.className = 'falling-gift'; gift.type = 'button';
      gift.textContent = ['🎁','🧸','🔔','🍬','🎄'][Math.floor(Math.random()*5)];
      gift.style.left = Math.max(2, Math.random()*88) + '%';
      gift.addEventListener('click', () => { if (!gift.isConnected) return; catchScore++; $('catch-score').textContent = catchScore; gift.remove(); });
      gift.addEventListener('animationend', () => gift.remove()); giftField.appendChild(gift);
    };
    spawn(); catchSpawn = setInterval(spawn, 650);
    catchTimer = setInterval(() => { catchLeft--; $('catch-time').textContent = catchLeft; if (catchLeft <= 0) endCatch(); }, 1000);
  };
  $('catch-start')?.addEventListener('click', startCatch);

  // Memory Match
  const symbols = ['🎁','🔔','🦌','⭐','🍭','🧦']; let cards = [], first = null, lock = false, moves = 0, pairs = 0;
  const renderMemory = () => {
    const board = $('memory-board'); board.innerHTML = '';
    cards.forEach((c,i) => {
      const b = document.createElement('button'); b.className = 'memory-card' + (c.open ? ' flipped' : '') + (c.matched ? ' matched' : '');
      b.type='button'; b.textContent = (c.open || c.matched) ? c.symbol : '✦'; b.setAttribute('aria-label', (c.open || c.matched) ? c.symbol : 'Hidden card');
      b.disabled = c.matched || lock;
      b.addEventListener('click', () => flipCard(i)); board.appendChild(b);
    });
    $('memory-moves').textContent = moves; $('memory-pairs').textContent = pairs;
  };
  const newMemory = () => {
    cards = [...symbols,...symbols].sort(() => Math.random()-.5).map(symbol => ({symbol,open:false,matched:false}));
    first = null; lock = false; moves = 0; pairs = 0; $('memory-message').textContent = 'Find the matching pairs.'; renderMemory();
  };
  const flipCard = i => {
    if (lock || cards[i].open || cards[i].matched) return;
    cards[i].open = true; renderMemory();
    if (first === null) { first = i; return; }
    moves++; const a = first; first = null;
    if (cards[a].symbol === cards[i].symbol) {
      cards[a].matched = cards[i].matched = true; pairs++;
      $('memory-message').textContent = pairs === 6 ? 'Perfect match! You found every pair in ' + moves + ' moves.' : 'A match! Keep going.';
      if (pairs === 6) saveBest('memory', moves, true);
      renderMemory();
    } else {
      lock = true; setTimeout(() => { cards[a].open = false; cards[i].open = false; lock = false; renderMemory(); }, 750);
    }
  };
  $('memory-reset')?.addEventListener('click', newMemory); newMemory();

  // Trivia
  const questions = [
    {q:'Which plant is traditionally associated with a Christmas kiss?',a:['Holly','Mistletoe','Ivy'],c:1,e:'Mistletoe is a traditional Christmas decoration.'},
    {q:'Which reindeer is famous for a glowing red nose?',a:['Dasher','Comet','Rudolph'],c:2,e:'Rudolph is known for his bright red nose.'},
    {q:'What date is Christmas Day celebrated?',a:['December 25','December 24','January 1'],c:0,e:'Christmas Day is celebrated on December 25 by many Christians.'},
    {q:'What is often placed at the top of a Christmas tree?',a:['A bell','A star','A stocking'],c:1,e:'A star is a popular tree-top decoration.'},
    {q:'What do people traditionally hang by the fireplace?',a:['A hat','A stocking','A ribbon'],c:1,e:'Stockings are part of a popular Christmas tradition.'}
  ];
  let qi=0, triviaScore=0, triviaDone=false;
  const renderTrivia = () => {
    const q=questions[qi]; triviaDone=false; $('quiz-question').textContent=q.q; $('quiz-score').textContent=triviaScore;
    $('quiz-progress').textContent='QUESTION '+(qi+1)+' OF '+questions.length;
    $('quiz-bar-fill').style.width=((qi+1)/questions.length*100)+'%'; $('quiz-feedback').textContent='';
    $('next-question').disabled=true; $('next-question').textContent=qi===4?'Finish quiz':'Next question →';
    $('quiz-options').innerHTML='';
    q.a.forEach((answer,i)=>{const b=document.createElement('button');b.type='button';b.textContent=answer;b.addEventListener('click',()=>{
      if(triviaDone)return; triviaDone=true; const right=i===q.c; if(right)triviaScore++;
      b.classList.add(right?'correct':'wrong'); if(!right)$('quiz-options').children[q.c].classList.add('correct');
      $('quiz-feedback').textContent=(right?'Correct! ':'Not quite. ')+q.e;
      [...$('quiz-options').children].forEach(x=>x.disabled=true); $('quiz-score').textContent=triviaScore; $('next-question').disabled=false;
    }); $('quiz-options').appendChild(b);});
  };
  const resetTrivia = () => {qi=0;triviaScore=0;renderTrivia();};
  $('next-question')?.addEventListener('click',()=>{if(qi<4){qi++;renderTrivia();}else{$('quiz-question').textContent='You scored '+triviaScore+' out of 5!';$('quiz-options').innerHTML='';$('quiz-feedback').textContent='Happy holidays!';$('next-question').textContent='Play again ↻';$('next-question').disabled=false;$('next-question').onclick=()=>{$('next-question').onclick=null;resetTrivia();};saveBest('trivia',triviaScore);}});
  renderTrivia();

  // Reindeer Dash
  let dashCount=0, dashTime=10, dashClock=null, dashActive=false;
  const resetDash = () => {dashCount=0;dashTime=10;dashActive=false;$('dash-score').textContent='0';$('dash-time').textContent='10';$('dash-runner').style.left='10px';$('dash-message').textContent='Ready, steady, dash!';$('dash-tap').textContent='START DASH';};
  $('dash-tap')?.addEventListener('click',()=>{
    if(!dashActive && dashTime===10 && dashCount===0){
      dashActive=true;$('dash-message').textContent='Go, go, go!';$('dash-tap').textContent='TAP TO DASH';
      dashClock=setInterval(()=>{dashTime--;$('dash-time').textContent=dashTime;if(dashTime<=0){clearInterval(dashClock);dashActive=false;$('dash-message').textContent='Finish! You made '+dashCount+' taps. Try to beat your best.';$('dash-tap').textContent='TRY AGAIN';saveBest('dash',dashCount);}},1000);return;
    }
    if(!dashActive){resetDash();return;}
    dashCount++;$('dash-score').textContent=dashCount;$('dash-runner').style.left=Math.min(78,10+dashCount*2.2)+'%';
  });
  resetDash();

  // Snowflake Hunt
  let snowTimer=null,snowLeft=20,snowFound=0;
  const snowField=$('snow-field');
  const finishSnow=won=>{
    clearInterval(snowTimer);snowField.querySelectorAll('.snow-target').forEach(x=>x.disabled=true);
    $('snow-note').hidden=false;$('snow-note').innerHTML=(won?'You found all 10 stars!':'Time is up! You found '+snowFound+' stars.')+'<br><button class="btn btn-gold" id="snow-start">Play again</button>';
    $('snow-start').addEventListener('click',startSnow);saveBest('snow',snowFound);
  };
  const startSnow=()=>{
    snowFound=0;snowLeft=20;$('snow-score').textContent='0';$('snow-time').textContent='20';$('snow-note').hidden=true;
    snowField.querySelectorAll('.snow-target').forEach(x=>x.remove());
    for(let i=0;i<22;i++){
      const b=document.createElement('button');b.type='button';b.className='snow-target'+(i%3===0?' star':'');b.textContent=i%3===0?'★':'❄';
      b.style.left=(2+Math.random()*88)+'%';b.style.top=(4+Math.random()*78)+'%';
      b.addEventListener('click',()=>{if(b.disabled)return;b.disabled=true;b.classList.add('found');if(b.classList.contains('star')){snowFound++;$('snow-score').textContent=snowFound;if(snowFound>=10)finishSnow(true);}else{$('snow-score').textContent=snowFound;}});snowField.appendChild(b);
    }
    snowTimer=setInterval(()=>{snowLeft--;$('snow-time').textContent=snowLeft;if(snowLeft<=0)finishSnow(false);},1000);
  };
  $('snow-start')?.addEventListener('click',startSnow);

  // Tree Designer
  let selectedOrnament='🔴', ornamentCount=0;
  document.querySelectorAll('[data-ornament]').forEach(b=>b.addEventListener('click',()=>{selectedOrnament=b.dataset.ornament;document.querySelectorAll('[data-ornament]').forEach(x=>x.classList.toggle('selected',x===b));}));
  $('decor-tree')?.addEventListener('click',e=>{
    if(e.target.closest('.tree-ornament') || e.target.classList.contains('decor-trunk'))return;
    const tree=$('decor-tree').getBoundingClientRect();const x=e.clientX-tree.left,y=e.clientY-tree.top;
    if(y<48 || y>tree.height-10)return;
    const o=document.createElement('span');o.className='tree-ornament';o.textContent=selectedOrnament;o.style.left=(x/tree.width*100)+'%';o.style.top=(y/tree.height*100)+'%';$('tree-ornaments').appendChild(o);
    ornamentCount++;$('tree-count').textContent=ornamentCount;$('tree-message').textContent='Lovely! Your tree has '+ornamentCount+' decorations.';
  });
  $('tree-clear')?.addEventListener('click',()=>{$('tree-ornaments').innerHTML='';ornamentCount=0;$('tree-count').textContent='0';$('tree-message').textContent='A fresh tree, ready for decorating.';});

  $('share-score')?.addEventListener('click',async()=>{
    const total=Object.values(bests).reduce((a,b)=>a+(Number(b)||0),0);
    const msg='My Christmas Cheer Arcade best-score total is '+total+' points! 🎄 Come play: '+location.origin+location.pathname;
    try{if(navigator.share)await navigator.share({title:'My Christmas Cheer score',text:msg});else if(navigator.clipboard){await navigator.clipboard.writeText(msg);$('share-status').textContent='Score copied. Share it with your friends!';}else{$('share-status').textContent=msg;}}catch(e){if(e.name!=='AbortError')$('share-status').textContent='Could not open sharing. Your score: '+total;}
  });
});
