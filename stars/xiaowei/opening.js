(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var video=document.getElementById('xwOpeningAction');
  var skip=document.getElementById('xwOpeningSkip');
  var finished=false,portraitTimer=0,closeTimer=0;
  function close(){
    if(finished)return;
    finished=true;
    clearTimeout(portraitTimer);clearTimeout(closeTimer);
    root.classList.add('is-leaving');
    window.setTimeout(function(){if(root.parentNode)root.parentNode.removeChild(root);},950);
  }
  function revealPortrait(){
    if(finished||root.classList.contains('is-reveal'))return;
    root.classList.add('is-reveal');
    closeTimer=window.setTimeout(close,2600);
  }
  if(video){
    video.addEventListener('ended',revealPortrait,{once:true});
    video.addEventListener('error',function(){
      /* Missing media must not trap visitors on a black intro screen. */
      root.classList.add('xw-opening--media-missing');
      revealPortrait();
    },{once:true});
    var playPromise=video.play();
    if(playPromise&&typeof playPromise.catch==='function'){
      playPromise.catch(function(){
        /* Autoplay can be blocked; the skip control remains available. */
      });
    }
  }else{
    revealPortrait();
  }
  if(skip)skip.addEventListener('click',close);
  document.addEventListener('keydown',function(event){if(event.key==='Escape')close();});
  window.addEventListener('pageshow',function(){if(video&&video.ended)revealPortrait();});
})();