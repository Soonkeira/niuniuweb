(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var video=document.getElementById('xwOpeningAction');
  var skip=document.getElementById('xwOpeningSkip');
  var finished=false,closeTimer=0;
  function close(){
    if(finished)return;
    finished=true;clearTimeout(closeTimer);
    root.classList.add('is-leaving');
    window.setTimeout(function(){if(root.parentNode)root.parentNode.removeChild(root);},900);
  }
  if(video){
    video.addEventListener('ended',close,{once:true});
    video.addEventListener('error',function(){root.classList.add('xw-opening--media-missing');close();},{once:true});
    var playPromise=video.play();
    if(playPromise&&typeof playPromise.catch==='function')playPromise.catch(function(){});
    /* A safety exit prevents an unavailable media file trapping the page. */
    closeTimer=window.setTimeout(close,9000);
  }else close();
  if(skip)skip.addEventListener('click',close);
  document.addEventListener('keydown',function(event){if(event.key==='Escape')close();});
})();