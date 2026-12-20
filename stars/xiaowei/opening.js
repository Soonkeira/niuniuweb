(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var skip=document.getElementById('xwOpeningSkip');
  var svg=root.querySelector('.xw-opening-sign');
  var pen=root.querySelector('.xw-opening-pen');
  var paths=svg?Array.prototype.slice.call(svg.querySelectorAll('.xw-sign-stroke')):[];
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done=false, raf=0, start=0;
  var totalDuration=5900, gap=180;
  function close(){
    if(done)return;
    done=true;
    if(raf)cancelAnimationFrame(raf);
    root.classList.add('is-leaving');
    window.setTimeout(function(){if(root.parentNode)root.parentNode.removeChild(root);},950);
  }
  function placePen(path,length){
    if(!pen||!path)return;
    var p=path.getPointAtLength(length);
    var matrix=path.getScreenCTM();
    if(!matrix)return;
    var point=svg.createSVGPoint();point.x=p.x;point.y=p.y;
    var screen=point.matrixTransform(matrix);
    var wrap=root.querySelector('.xw-opening-sign-wrap');
    var rect=wrap.getBoundingClientRect();
    pen.style.left=(screen.x-rect.left)+'px';
    pen.style.top=(screen.y-rect.top)+'px';
    pen.style.opacity='1';
  }
  function frame(now){
    if(!start)start=now;
    var elapsed=now-start;
    var cursor=0, active=null, activeLength=0, complete=true;
    paths.forEach(function(path,index){
      var length=path.getTotalLength();
      var duration=index===0?1900:3500;
      var begin=index===0?350:350+1900+gap;
      var progress=Math.max(0,Math.min(1,(elapsed-begin)/duration));
      path.style.strokeDasharray=length+' '+length;
      path.style.strokeDashoffset=(length*(1-progress)).toString();
      if(progress<1)complete=false;
      if(elapsed>=begin&&elapsed<=begin+duration){active=path;activeLength=length*progress;}
    });
    if(active)placePen(active,activeLength);
    else if(elapsed<350&&pen)pen.style.opacity='0';
    else if(pen)pen.style.opacity='0';
    if(elapsed<totalDuration){raf=requestAnimationFrame(frame);}
    else{
      paths.forEach(function(path){path.style.strokeDashoffset='0';});
      if(pen)pen.style.opacity='0';
      root.classList.add('is-signed');
    }
  }
  paths.forEach(function(path){path.style.strokeDasharray='1 1';path.style.strokeDashoffset='1';});
  if(reduced){
    paths.forEach(function(path){path.style.strokeDasharray='none';path.style.strokeDashoffset='0';});
    if(pen)pen.hidden=true;
    window.setTimeout(close,1200);
  }else{
    raf=requestAnimationFrame(frame);
    window.setTimeout(close,8200);
  }
  if(skip)skip.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();