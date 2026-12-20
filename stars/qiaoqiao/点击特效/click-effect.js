// 鼠标点击 Q 版粉色小老虎特效
(function () {
  const SRC = '/stars/qiaoqiao/点击特效/tiger.png';

  // 预加载图片，避免第一次点击时才开始下载
  const preload = new Image();
  preload.src = SRC;

  const style = document.createElement('style');
  style.textContent = `
    .tiger-spark{
      position:fixed;
      width:52px;height:52px;
      pointer-events:none;
      z-index:9999;
      user-select:none;
      animation:tiger-pop .85s cubic-bezier(.2,.8,.3,1) forwards;
    }
    .tiger-spark img{
      width:100%;height:100%;
      display:block;
      filter:drop-shadow(0 3px 6px rgba(255,105,180,.35));
    }
    @keyframes tiger-pop{
      0%   { transform:translate(-50%,-50%) scale(.2) rotate(-18deg); opacity:0; }
      25%  { transform:translate(-50%,-50%) scale(1.15) rotate(8deg);  opacity:1; }
      70%  { transform:translate(var(--tx),var(--ty)) scale(1) rotate(var(--rot)); opacity:1; }
      100% { transform:translate(var(--ty2),var(--ty3)) scale(.35) rotate(var(--rot)); opacity:0; }
    }
  `;
  document.head.appendChild(style);

  document.addEventListener('click', function (e) {
    // 每次点击冒 2 只小老虎，左右错开飘走
    const count = 2;
    for (let i = 0; i < count; i++) {
      const wrap = document.createElement('div');
      wrap.className = 'tiger-spark';
      wrap.style.left = e.clientX + 'px';
      wrap.style.top = e.clientY + 'px';

      const dir = i === 0 ? -1 : 1;
      const dx = dir * (30 + Math.random() * 25);
      const dy = -(50 + Math.random() * 40);
      wrap.style.setProperty('--tx', `calc(-50% + ${dx}px)`);
      wrap.style.setProperty('--ty2', `calc(-50% + ${dx * 1.5}px)`);
      wrap.style.setProperty('--ty3', `calc(-50% + ${dy * 1.8}px)`);
      wrap.style.setProperty('--rot', (dir * 15) + 'deg');

      const img = document.createElement('img');
      img.src = SRC;
      img.alt = '';
      wrap.appendChild(img);

      document.body.appendChild(wrap);
      setTimeout(() => wrap.remove(), 900);
    }
  });
})();
