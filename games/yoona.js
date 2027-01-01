// yoona 字標：兩個 o 是兩扇窗，窗裡放遊戲畫面。<button data-yoona> 會變成可以轉的字標
{
  const base=document.currentScript.src.replace(/yoona\.js.*$/,'img/'),pics=['mayor-1','purr-2','landlord-1','star-2','landlord-2','mayor-2','purr-1','spell-2','star-1','mayor-1'],still=matchMedia('(prefers-reduced-motion: reduce)').matches,RR=[62,50];
  let id=0;
  document.querySelectorAll('[data-yoona]').forEach(el=>{
    const u='yo'+id++,cx=[240.0,408.0],n=pics.length,laps=3;
    const reel=i=>{const R=RR[i],H=R*2;return`<clipPath id="${u}${i}"><rect x="${cx[i]-R-1}" y="${-76-R}" width="${H+2}" height="${H+2}" rx="${i?0:R+1}"/></clipPath><g clip-path="url(#${u}${i})"><g class="reel">${Array.from({length:n*laps},(_,k)=>`<image href="${base}t-${pics[k%n]}.jpg" x="${cx[i]-R-1}" y="${-76-R+k*(H+4)}" width="${H+2}" height="${H+2}" preserveAspectRatio="xMidYMid slice"/>`).join('')}</g></g>`};
    el.innerHTML=`<svg viewBox="0 -156 789 214" aria-hidden="true">${reel(0)}${reel(1)}<g fill="currentColor"><path d="M27.7 57.4 64.7 -25.5 71.1 -36.1 111.4 -142.8H149L63.6 57.4ZM59.4 -1.4 1.4 -142.8H39.8L88.2 -14.6Z"/><path fill-rule="evenodd" d="M163.96 -151h152a0 0 0 0 1 0 0v152a0 0 0 0 1 0 0h-152a0 0 0 0 1 0 0v-152a0 0 0 0 1 0 0zM177.96 -75a62 62 0 1 0 124 0a62 62 0 1 0 -124 0zM329.96000000000004 -75a78 78 0 1 0 156 0a78 78 0 1 0 -156 0zM357.96000000000004 -125h100a0 0 0 0 1 0 0v100a0 0 0 0 1 0 0h-100a0 0 0 0 1 0 0v-100a0 0 0 0 1 0 0z"/><path transform="translate(482.2 0)" d="M18.8 0V-142.8H53.2V-109.2H54V0ZM119 0V-90.2Q119 -103.3 112.3 -110Q105.6 -116.8 92.7 -116.8Q81.5 -116.8 72.7 -111.7Q63.8 -106.7 58.9 -97.7Q54 -88.8 54 -77L50.4 -111.2Q57.7 -126.8 71.7 -136.2Q85.7 -145.6 105.3 -145.6Q128.5 -145.6 141.5 -132.4Q154.6 -119.3 154.6 -97.4V0ZM270.8 0Q269.4 -5.6 268.7 -12.3Q268 -19 268 -28.6H266.8V-96.3Q266.8 -107.5 260.5 -113.3Q254.2 -119 241.4 -119Q228.8 -119 221.3 -114.4Q213.9 -109.8 212.2 -101.1H178.4Q180.6 -121 197.4 -133.3Q214.2 -145.6 242.5 -145.6Q271.9 -145.6 287 -132.3Q302.1 -119 302.1 -93.2V-28.6Q302.1 -21.8 303.1 -14.8Q304.1 -7.8 306 0ZM221.2 2.8Q199.6 2.8 186.9 -8Q174.2 -18.8 174.2 -37Q174.2 -56.6 188.4 -68Q202.7 -79.5 228.8 -83.4L273.3 -90.2V-67.8L234.6 -61.9Q222 -59.9 215.7 -54.9Q209.4 -49.8 209.4 -40.9Q209.4 -32.8 215.3 -28.4Q221.2 -24.1 231.6 -24.1Q246.7 -24.1 256.8 -31.6Q266.8 -39.2 266.8 -50.1L270.8 -28.6Q265.2 -13.2 252.4 -5.2Q239.7 2.8 221.2 2.8Z"/></g></svg>`;
    const reels=[...el.querySelectorAll('.reel')],at=[1,2];
    const put=(r,k,ms)=>{r.style.transition=ms?`transform ${ms}ms cubic-bezier(.15,.75,.2,1)`:'none';r.style.transform=`translateY(${-k*r.H}px)`};
    reels.forEach((r,i)=>{r.H=RR[i]*2+4;put(r,at[i],0)});
    el.addEventListener('click',()=>reels.forEach((r,i)=>{
      let k;do k=Math.floor(Math.random()*n);while(k===at[i]%n);
      put(r,at[i]%n,0);r.getBoundingClientRect();
      at[i]=k+n*(laps-1);put(r,at[i],still?0:1100+i*400);
    }));
  });
}
