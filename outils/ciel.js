/*CIEL : le décor (lune, montagnes, une pagode, deux lanternes). Source : outils/ciel.js */
const CIEL=(()=>{
  const pag=(x,y,n,s,c)=>{let o="";for(let i=0;i<n;i++){const w=34-i*4.5,yy=-i*30;o+=`<path d="M${-w} ${yy}v-20H${w}v20z"/><path d="M${-w-18} ${yy-14}Q${-w-2} ${yy-18} ${-w+6} ${yy-32}H${w-6}Q${w+2} ${yy-18} ${w+18} ${yy-14}z"/><path d="M-5 ${yy-1}v-8a5 5 0 0 1 10 0v8z" fill="#ffc53d" opacity=".95"/>`}return `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}">${o}<path d="M-3 ${-n*30}h6l-3-26z"/></g>`};
  const lam=(x,y,s,d)=>`<g class="lam" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})"><circle cy="4" r="34" fill="#ffc53d" opacity=".16"/><path d="M-13-18Q0-25 13-18L10 18H-10z" fill="#ff8a3c"/><path d="M-10 6L10 6 10 18H-10z" fill="#ffd75e"/></g></g>`;
  return `<defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f3a4a"/><stop offset=".36" stop-color="#54395f"/><stop offset=".66" stop-color="#d9493f"/><stop offset=".88" stop-color="#ffad4d"/></linearGradient></defs><rect x="-1200" y="-1200" width="3600" height="1201" fill="#0f3a4a"/><rect x="-1200" width="3600" height="800" fill="url(#cg)"/>
 <g fill="#fff"><circle cx="420" cy="90" r="3" opacity=".5"/><circle cx="640" cy="170" r="2.500" opacity=".4"/><circle cx="180" cy="130" r="3" opacity=".4"/><circle cx="1080" cy="110" r="3" opacity=".4"/></g>
 <circle cx="880" cy="262" r="76" fill="#ffe6a8"/><g fill="#f0c878"><circle cx="856" cy="238" r="14"/><circle cx="906" cy="284" r="20"/><circle cx="914" cy="226" r="8"/></g>
 <path fill="#b8404c" d="M-1200 800V600H0Q120 430 260 560 360 440 500 590 640 520 740 570 900 400 1040 560 1130 500 1200 560H2400V800z"/>
 ${pag(178,704,5,1,"#4a2340")}
 <path fill="#4a2340" d="M-1200 800V690H0Q160 650 330 694T640 704 900 690 1200 700H2400V800z"/>
 ${lam(400,330,1,0)}${lam(1040,330,.8,-6)}`;
})();
/*FIN CIEL*/
