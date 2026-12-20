(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var action=document.getElementById('xwOpeningAction');
  var cat=document.getElementById('xwOpeningCat');
  var skip=document.getElementById('xwOpeningSkip');
  var play=document.getElementById('xwOpeningPlay');
  var finished=false,watchdog=0,lastProgressAt=Date.now(),lastTime=0,phase='signature';

  function clearWatchdog(){if(watchdog){clearInterval(watchdog);watchdog=0;}}
  function close(){
    if(finished)return;
    finished=true;clearWatchdog();
    root.classList.add('is-leaving');
    [action,cat].forEach(function(v){if(v){v.pause();}});
    window.setTimeout(function(){if(root.parentNode)root.parentNode.removeChild(root);},1000);
  }
  function showManualPlay(){if(play)play.hidden=false;}
  function playCurrent(){
    var current=phase==='signature'?action:cat;
    if(!current||finished)return;
    if(play)play.hidden=true;
    var p=current.play();
    if(p&&typeof p.then==='function')p.then(function(){if(play)play.hidden=true;}).catch(showManualPlay);
  }
  function beginCat(){
    if(finished||phase!=='signature')return;
    phase='cat';
    if(action)action.pause();
    root.classList.add('xw-opening--cat');
    if(!cat){close();return;}
    cat.currentTime=0;
    playCurrent();
  }
  if(skip)skip.addEventListener('click',close);
  if(play)play.addEventListener('click',playCurrent);
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&!finished)close();
    if((e.key==='Enter'||e.key===' ')&&play&&!play.hidden){e.preventDefault();playCurrent();}
  });
  if(!action){close();return;}
  action.addEventListener('ended',beginCat,{once:true});
  action.addEventListener('error',function(){showManualPlay();},{once:true});
  cat&&cat.addEventListener('ended',close,{once:true});
  cat&&cat.addEventListener('error',close,{once:true});
  [action,cat].forEach(function(v){if(!v)return;
    v.addEventListener('playing',function(){lastTime=v.currentTime||0;lastProgressAt=Date.now();if(play)play.hidden=true;});
    v.addEventListener('timeupdate',function(){var t=v.currentTime||0;if(t>lastTime+.04){lastTime=t;lastProgressAt=Date.now();}});
    v.addEventListener('waiting',function(){lastProgressAt=Date.now();});
  });
  watchdog=setInterval(function(){
    var current=phase==='signature'?action:cat;
    if(finished||!current||current.paused||current.ended)return;
    if(Date.now()-lastProgressAt>45000){current.pause();showManualPlay();}
  },5000);
  playCurrent();
})();
