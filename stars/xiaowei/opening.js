(function(){
  'use strict';
  var root=document.getElementById('xwOpening');
  if(!root)return;
  var action=document.getElementById('xwOpeningAction');
  var cat=document.getElementById('xwOpeningCat');
  var skip=document.getElementById('xwOpeningSkip');
  var play=document.getElementById('xwOpeningPlay');
  var canvas=document.getElementById('xwSignatureCanvas');
  var ctx=canvas&&canvas.getContext?canvas.getContext('2d'):null;
  var finished=false,watchdog=0,lastProgressAt=Date.now(),lastTime=0,phase='signature',raf=0;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var paths=[
    // 小：竖钩、左点、右点
    [[.405,.43],[.405,.47],[.401,.51],[.393,.55],[.386,.575]],
    [[.374,.49],[.369,.515],[.364,.54]],
    [[.428,.485],[.439,.512],[.451,.54]],
    // 唯：亻
    [[.493,.445],[.48,.48],[.468,.515],[.461,.55]],
    [[.487,.49],[.484,.525],[.482,.56],[.48,.585]],
    // 唯：隹，撇、竖与横画
    [[.535,.415],[.521,.455],[.507,.49]],
    [[.52,.47],[.52,.575]],
    [[.535,.455],[.588,.45]],
    [[.526,.49],[.589,.485]],
    [[.524,.525],[.592,.52]],
    [[.524,.56],[.594,.555]],
    [[.51,.59],[.603,.582]]
  ];
  var lengths=[],totalLength=0;
  function dist(a,b){return Math.hypot(b[0]-a[0],b[1]-a[1]);}
  paths.forEach(function(p){var l=0;for(var i=1;i<p.length;i++)l+=dist(p[i-1],p[i]);lengths.push(l);totalLength+=l;});
  function resizeCanvas(){
    if(!canvas||!ctx)return;
    var dpr=Math.min(window.devicePixelRatio||1,2),w=root.clientWidth,h=root.clientHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=w+'px';canvas.style.height=h+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    drawSignature(action&&action.currentTime||0);
  }
  function pointAt(points,w,h,limit){
    var used=0;
    for(var i=1;i<points.length;i++){
      var a=points[i-1],b=points[i],seg=dist(a,b);
      if(used+seg>=limit){var t=(limit-used)/Math.max(seg,1e-6);return [(a[0]+(b[0]-a[0])*t)*w,(a[1]+(b[1]-a[1])*t)*h];}
      used+=seg;
    }
    var q=points[points.length-1];return [q[0]*w,q[1]*h];
  }
  function drawSignature(time){
    if(!ctx||!canvas)return;
    var w=root.clientWidth,h=root.clientHeight;
    ctx.clearRect(0,0,w,h);
    if(time<1.8||time>5.35||phase!=='signature')return;
    var p=Math.max(0,Math.min(1,(time-1.8)/3.25));
    var target=p*totalLength,used=0,last=null;
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    paths.forEach(function(points,index){
      var local=Math.max(0,Math.min(lengths[index],target-used));used+=lengths[index];
      if(local<=0)return;
      var start=points[0],head=pointAt(points,w,h,local);
      ctx.beginPath();ctx.moveTo(start[0]*w,start[1]*h);
      var remain=local,walk=0;
      for(var j=1;j<points.length;j++){
        var seg=dist(points[j-1],points[j]);
        if(walk+seg<=remain){ctx.lineTo(points[j][0]*w,points[j][1]*h);walk+=seg;}
        else{var t=(remain-walk)/Math.max(seg,1e-6);ctx.lineTo((points[j-1][0]+(points[j][0]-points[j-1][0])*t)*w,(points[j-1][1]+(points[j][1]-points[j-1][1])*t)*h);break;}
      }
      ctx.strokeStyle='rgba(255,130,190,.92)';ctx.lineWidth=Math.max(3,w/430);
      ctx.shadowColor='rgba(255,76,164,.95)';ctx.shadowBlur=18;ctx.stroke();
      ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,239,247,.94)';ctx.lineWidth=Math.max(1.25,w/1050);ctx.stroke();
      if(local<lengths[index])last=head;
      else if(index===paths.length-1)last=head;
    });
    if(last){
      ctx.beginPath();ctx.arc(last[0],last[1],Math.max(3,w/300),0,Math.PI*2);
      ctx.fillStyle='#fff4fa';ctx.shadowColor='#ff65b1';ctx.shadowBlur=22;ctx.fill();
    }
    ctx.restore();
  }
  function clearWatchdog(){if(watchdog){clearInterval(watchdog);watchdog=0;}}
  function close(){
    if(finished)return;
    finished=true;clearWatchdog();if(raf)cancelAnimationFrame(raf);
    root.classList.add('is-leaving');
    [action,cat].forEach(function(v){if(v)v.pause();});
    window.setTimeout(function(){if(root.parentNode)root.parentNode.removeChild(root);},950);
  }
  function showManualPlay(){if(play)play.hidden=false;}
  function playCurrent(){
    var current=phase==='signature'?action:cat;
    if(!current||finished)return;
    if(play)play.hidden=true;
    var promise=current.play();
    if(promise&&typeof promise.then==='function')promise.then(function(){if(play)play.hidden=true;}).catch(showManualPlay);
  }
  function beginCat(){
    if(finished||phase!=='signature')return;
    phase='cat';if(ctx&&canvas)ctx.clearRect(0,0,canvas.width,canvas.height);
    if(action)action.pause();
    root.classList.add('xw-opening--cat');
    if(!cat){close();return;}
    cat.currentTime=0;playCurrent();
  }
  function frame(){
    if(finished)return;
    if(phase==='signature'&&action&&!reduced)drawSignature(action.currentTime||0);
    raf=requestAnimationFrame(frame);
  }
  if(skip)skip.addEventListener('click',close);
  if(play)play.addEventListener('click',playCurrent);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!finished)close();});
  if(!action){close();return;}
  action.addEventListener('ended',beginCat,{once:true});
  action.addEventListener('error',function(){showManualPlay();},{once:true});
  if(cat){cat.addEventListener('ended',close,{once:true});cat.addEventListener('error',close,{once:true});}
  [action,cat].forEach(function(v){if(!v)return;
    v.addEventListener('playing',function(){lastTime=v.currentTime||0;lastProgressAt=Date.now();if(play)play.hidden=true;});
    v.addEventListener('timeupdate',function(){var t=v.currentTime||0;if(t>lastTime+.04){lastTime=t;lastProgressAt=Date.now();}});
  });
  window.addEventListener('resize',resizeCanvas,{passive:true});
  if(reduced){close();return;}
  resizeCanvas();raf=requestAnimationFrame(frame);
  watchdog=setInterval(function(){
    var current=phase==='signature'?action:cat;
    if(finished||!current||current.paused||current.ended)return;
    if(Date.now()-lastProgressAt>45000){current.pause();showManualPlay();}
  },5000);
  playCurrent();
})();