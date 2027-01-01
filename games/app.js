{
  const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 吊牌：一次看一款
  const games=[...document.querySelectorAll('.g')],tabs=[...document.querySelectorAll('#tabs button')];
  let cur=0;
  function show(i,scroll){
    cur=(i+games.length)%games.length;
    games.forEach((g,k)=>g.hidden=k!==cur);
    tabs.forEach((t,k)=>t.setAttribute('aria-pressed',k===cur));
    if(scroll)$('games').scrollIntoView({behavior:still?'auto':'smooth'});
  }
  tabs.forEach((t,k)=>t.addEventListener('click',()=>show(k)));
  $('prev').addEventListener('click',()=>show(cur-1));
  $('next').addEventListener('click',()=>show(cur+1));
  show(0);

  // 手機左右滑換下一款
  let x0=null,y0=0;
  $('stage').addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  $('stage').addEventListener('touchend',e=>{
    if(x0===null)return;
    const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)show(cur+(dx<0?1:-1));
  },{passive:true});

  // 圓環：框跟著轉，畫面保持正的
  const ring=$('ring'),tiles=[...ring.querySelectorAll('.tile')],step=360/tiles.length;
  let a=0,hover=false,seen=true,spin=null,last=0,win=-1;
  function place(){
    tiles.forEach((t,k)=>{
      const d=a+k*step;
      t.style.transform=`rotate(${d}deg) translateY(calc(var(--r) * -1)) scale(${k===win?1.2:1})`;
      t.firstElementChild.style.transform=`rotate(${-d}deg) scale(1.42)`;
    });
  }
  function frame(now){
    const dt=Math.min(now-last,50);last=now;
    if(spin){
      const p=Math.min((now-spin.t)/spin.ms,1);
      a=spin.from+(spin.to-spin.from)*(1-(1-p)**4);
      if(p===1){const k=spin.k;spin=null;land(k)}
      place();
    }else if(!hover&&seen&&win<0&&!still){a+=dt*.006;place()}
    requestAnimationFrame(frame);
  }
  function land(k){
    win=k;place();
    const g=+tiles[k].dataset.g,l=document.createElement('a');
    l.href=games[g].dataset.url;l.target='_blank';l.rel='noopener';
    l.textContent='玩'+games[g].querySelector('h3').firstChild.textContent;
    $('got').replaceChildren(l);show(g);
  }
  $('pick').addEventListener('click',()=>{
    if(spin)return;
    const was=win<0?-1:+tiles[win].dataset.g;let k;
    do k=Math.floor(Math.random()*tiles.length);while(+tiles[k].dataset.g===was);
    win=-1;$('got').textContent='挑選中';
    const target=-k*step;let to=target+Math.ceil((a-target)/360)*360+720;
    if(still){a=target;land(k);return}
    spin={from:a,to,k,t:performance.now(),ms:2200};
  });
  tiles.forEach(t=>t.addEventListener('click',()=>show(+t.dataset.g,true)));
  ring.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});
  ring.addEventListener('pointerleave',()=>hover=false);
  new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(ring);
  place();requestAnimationFrame(frame);

  // OTHERME 卡片跟著滑鼠傾斜
  const mk=$('making'),card=mk.querySelector('h2 img');
  if(!still)mk.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const b=mk.getBoundingClientRect();
    card.style.setProperty('--y',((e.clientX-b.left)/b.width-.5)*36+'deg');
    card.style.setProperty('--x',(.5-(e.clientY-b.top)/b.height)*26+'deg');
  });
  mk.addEventListener('pointerleave',()=>{card.style.removeProperty('--x');card.style.removeProperty('--y')});
}
