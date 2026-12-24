
// Christmas Arcade Club extras: player card, daily missions and achievements.
document.addEventListener('DOMContentLoaded', () => {
  const $ = id => document.getElementById(id);
  if (!$('achievement-grid')) return;
  const BEST_KEY='christmasCheerArcadeBest';
  const PROFILE_KEY='christmasCheerArcadeProfile';
  const DAILY_KEY='christmasCheerDaily';
  const STREAK_KEY='christmasCheerStreak';
  const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch(_){return fallback}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch(_){}};
  const bests=()=>read(BEST_KEY,{});
  let profile=read(PROFILE_KEY,{name:''});
  $('arcade-player-name').value=profile.name||'';
  const greet=()=>{$('player-greeting').textContent=profile.name?'Welcome back, '+profile.name+'!':'Welcome to the Christmas Arcade!';};
  greet();
  $('save-player-name').addEventListener('click',()=>{
    profile.name=$('arcade-player-name').value.trim().slice(0,18);
    write(PROFILE_KEY,profile);greet();$('player-status').textContent=profile.name?'Player name saved on this device.':'Your player name was cleared.';
  });
  $('arcade-player-name').addEventListener('keydown',e=>{if(e.key==='Enter')$('save-player-name').click();});

  const missions=[
    {id:'catch',title:'Gift Collector',desc:'Catch at least 8 gifts in Gift Catcher.',target:8,unit:'gifts',value:b=>Number(b.catch||0)},
    {id:'dash',title:'Reindeer Rocket',desc:'Reach 25 taps in Reindeer Dash.',target:25,unit:'taps',value:b=>Number(b.dash||0)},
    {id:'trivia',title:'Christmas Brainbox',desc:'Get at least 3 answers right in Trivia.',target:3,unit:'correct answers',value:b=>Number(b.trivia||0)},
    {id:'snow',title:'Star Finder',desc:'Find at least 5 stars in Snowflake Hunt.',target:5,unit:'stars',value:b=>Number(b.snow||0)},
    {id:'memory',title:'Sharp Memory',desc:'Match every pair in 18 moves or fewer.',target:18,unit:'moves or fewer',value:b=>b.memory===undefined?0:Number(b.memory),complete:b=>b.memory!==undefined&&Number(b.memory)<=18}
  ];
  const dayNumber=Math.floor(new Date(today()+'T00:00:00').getTime()/86400000);
  const mission=missions[((dayNumber%missions.length)+missions.length)%missions.length];
  const daily=read(DAILY_KEY,{});
  $('daily-title').textContent=mission.title;
  $('daily-description').textContent=mission.desc;
  const updateMission=()=>{
    const b=bests(),raw=mission.value(b);
    const complete=mission.complete?mission.complete(b):raw>=mission.target;
    const progress=mission.id==='memory'?(complete?18:Math.min(raw,18)):Math.min(raw,mission.target);
    $('daily-progress').style.width=(complete?100:Math.min(100,progress/mission.target*100))+'%';
    $('daily-progress-label').textContent=mission.id==='memory'?(complete?'Completed':'Best: '+(b.memory===undefined?'—':b.memory)+' moves'):(Math.min(raw,mission.target)+' / '+mission.target+' '+mission.unit);
    let state=read(DAILY_KEY,{});
    if(complete && state.date!==today()){
      state={date:today(),claimed:true,bonus:50};
      write(DAILY_KEY,state);
    }
    const bonus=state.date===today()&&state.claimed?Number(state.bonus)||50:0;
    const total=Object.values(b).reduce((sum,value)=>sum+(Number(value)||0),0)+bonus;
    if($('arcade-total'))$('arcade-total').textContent=total;
    $('daily-status').textContent=complete?'Mission complete! +'+bonus+' bonus points earned. 🎉':'Keep playing to complete today’s mission.';
  };
  const streak=read(STREAK_KEY,{});
  let count=Number(streak.count)||0;
  if(streak.last!==today()){count=streak.last===yesterday()?count+1:1;write(STREAK_KEY,{last:today(),count});}
  $('arcade-streak').textContent=count;
  updateMission();

  const achievements=[
    {id:'first',icon:'🎮',name:'First Play',desc:'Record a score in any game.',test:b=>Object.keys(b).length>0},
    {id:'collector',icon:'🎁',name:'Gift Collector',desc:'Catch 10 or more gifts.',test:b=>Number(b.catch||0)>=10},
    {id:'quick',icon:'⚡',name:'Quick Hooves',desc:'Reach 30 Reindeer Dash taps.',test:b=>Number(b.dash||0)>=30},
    {id:'genius',icon:'🧠',name:'Festive Genius',desc:'Score 5/5 in Christmas Trivia.',test:b=>Number(b.trivia||0)>=5},
    {id:'stargazer',icon:'🌟',name:'Stargazer',desc:'Find all 10 stars in one hunt.',test:b=>Number(b.snow||0)>=10},
    {id:'memory',icon:'🏆',name:'Memory Master',desc:'Complete Memory Match in 12 moves.',test:b=>b.memory!==undefined&&Number(b.memory)<=12}
  ];
  const renderAchievements=()=>{
    const b=bests();let unlocked=0;
    $('achievement-grid').innerHTML=achievements.map(a=>{
      const ok=!!a.test(b);if(ok)unlocked++;
      return '<div class="achievement '+(ok?'unlocked':'locked')+'"><span class="achievement-icon">'+a.icon+'</span><div><strong>'+a.name+'</strong><small>'+(ok?'Unlocked · ': 'Locked · ')+a.desc+'</small></div></div>';
    }).join('');
    $('achievement-count').textContent=unlocked+' / '+achievements.length+' unlocked';
  };
  renderAchievements();
  // Refresh after games update their saved records, without requiring a page reload.
  window.addEventListener('storage',()=>{updateMission();renderAchievements();});
  setInterval(()=>{updateMission();renderAchievements();},1500);
});
