(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var video=document.getElementById('xwOpeningAction');
  var skip=document.getElementById('xwOpeningSkip');
  var play=document.getElementById('xwOpeningPlay');
  var finished=false,fadeTimer=0,watchdog=0,lastTime=0,lastProgressAt=Date.now();

  function close(){
    if(finished)return;
    finished=true;
    clearTimeout(fadeTimer);
    clearInterval(watchdog);
    root.classList.add('is-leaving');
    if(video){video.pause();video.removeAttribute('src');}
    fadeTimer=window.setTimeout(function(){
      if(root.parentNode)root.parentNode.removeChild(root);
    },950);
  }
  function showManualPlay(){
    if(play)play.hidden=false;
  }
  function startPlayback(){
    if(!video||finished)return;
    if(play)play.hidden=true;
    var result=video.play();
    if(result&&typeof result.then==='function'){
      result.then(function(){if(play)play.hidden=true;}).catch(showManualPlay);
    }
  }

  if(skip)skip.addEventListener('click',close);
  if(play)play.addEventListener('click',startPlayback);
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape'&&!finished)close();
    if((event.key==='Enter'||event.key===' ')&&play&&!play.hidden){event.preventDefault();startPlayback();}
  });

  if(!video){close();return;}
  video.addEventListener('ended',close,{once:true});
  video.addEventListener('error',function(){close();},{once:true});
  video.addEventListener('playing',function(){
    lastTime=video.currentTime||0;
    lastProgressAt=Date.now();
    if(play)play.hidden=true;
  });
  video.addEventListener('timeupdate',function(){
    var now=video.currentTime||0;
    if(now>lastTime+.05){lastTime=now;lastProgressAt=Date.now();}
  });
  video.addEventListener('stalled',function(){lastProgressAt=Date.now();});
  video.addEventListener('waiting',function(){lastProgressAt=Date.now();});

  /* Only recover from a genuinely frozen playback; never cut off a normal long signature. */
  watchdog=window.setInterval(function(){
    if(finished||video.paused||video.ended)return;
    if(Date.now()-lastProgressAt>45000){
      video.pause();
      showManualPlay();
    }
  },5000);
  startPlayback();
})();