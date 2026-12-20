(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var skip=document.getElementById('xwOpeningSkip');
  var svg=root.querySelector('.xw-opening-sign');
  var pen=root.querySelector('.xw-opening-pen');
  var wrap=root.querySelector('.xw-opening-sign-wrap');
  var paths=svg?Array.prototype.slice.call(svg.querySelectorAll('.xw-sign-stroke')):[];
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done=false,raf=0,start=0,revealTimer=0,closeTimer=0;
  var introDuration=6500;
  var lengths=paths.map(function(path){return path.getTotalLength();});
  var totalLength=lengths.reduce(function(sum,n){return sum+n;},0);
  var gap=95, usable=introDuration-gap*(paths.length-1);
  var durations=lengths.map(function(n){return usable*n/totalLength;});
  var begins=[],cursor=320,animationEnd=0;
  durations.forEach(function(duration){begins.push(cursor);cursor+=duration+gap;});
  animationEnd=cursor-gap;
  function close(){
    if(done)return;
    done=true;
    if(raf)cancelAnimationFrame(raf);
    clearTimeout(revealTimer);clearTimeout(closeTimer);
    root.classList.add('is-leaving');
    window.setTimeout(function(){if(root.parentNode)root.parentNode.removeChild(root);},1000);
  }
  function placePen(path,length){
    if(!pen||!path||!wrap)return;
    var p=path.getPointAtLength(length),matrix=path.getScreenCTM();
    if(!matrix)return;
    var point=svg.createSVGPoint();point.x=p.x;point.y=p.y;
    var screen=point.matrixTransform(matrix),rect=wrap.getBoundingClientRect();
    pen.style.left=(screen.x-rect.left)+'px';
    pen.style.top=(screen.y-rect.top)+'px';
    pen.style.opacity='1';
  }
  function frame(now){
    if(!start)start=now;
    var elapsed=now-start,active=-1,activeProgress=0;
    paths.forEach(function(path,index){
      var length=lengths[index],duration=durations[index],begin=begins[index];
      var progress=Math.max(0,Math.min(1,(elapsed-begin)/duration));
      path.style.strokeDasharray=length+' '+length;
      path.style.strokeDashoffset=(length*(1-progress)).toFixed(2);
      if(elapsed>=begin&&elapsed<=begin+duration){active=index;activeProgress=progress;}
    });
    if(active>=0)placePen(paths[active],lengths[active]*activeProgress);
    else if(pen)pen.style.opacity='0';
    if(elapsed<animationEnd+100){raf=requestAnimationFrame(frame);}
    else{
      paths.forEach(function(path){path.style.strokeDashoffset='0';});
      if(pen)pen.style.opacity='0';
      root.classList.add('is-signed');
      revealTimer=window.setTimeout(function(){root.classList.add('is-reveal');},280);
      closeTimer=window.setTimeout(close,2300);
    }
  }
  paths.forEach(function(path){path.style.strokeDasharray='1 1';path.style.strokeDashoffset='1';});
  if(reduced){
    paths.forEach(function(path){path.style.strokeDasharray='none';path.style.strokeDashoffset='0';});
    if(pen)pen.hidden=true;
    root.classList.add('is-signed','is-reveal');
    window.setTimeout(close,900);
  }else{
    raf=requestAnimationFrame(frame);
  }
  if(skip)skip.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
})();