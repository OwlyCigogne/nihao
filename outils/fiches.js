/* Fabrique les fiches A4 à imprimer à partir des leçons de index.html.
   Lancé par fiches.sh : ce script est ajouté à la fin de la page, avec les traits dans TR.
   #3 = la leçon 3 du HSK 1, #tout = son cahier complet ; #hsk2-3 et #hsk2-tout pour le HSK 2. */
{
document.querySelectorAll("style").forEach(s=>s.remove());
document.head.insertAdjacentHTML("beforeend",`<style>
@page{size:210mm 297mm;margin:0}
:root{--r:#b92c1b;--b:#1c4f9c;--n:#173b49;--j:#ffdf86;--zh:"Noto Sans SC";--fr:Rubik,"Noto Sans",sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#fff;color:#20303a;font:400 12pt/1.4 var(--fr);-webkit-print-color-adjust:exact;print-color-adjust:exact}
[lang=zh-CN],.zi{font-family:var(--zh)}
.page{position:relative;width:210mm;height:297mm;overflow:hidden;break-after:page}.page:last-child{break-after:auto}
.gr{position:absolute;inset:0;width:210mm;height:297mm}
.hd{position:relative;background:var(--n);color:#fff;height:18mm;padding:0 14mm;display:flex;align-items:center;justify-content:space-between;gap:6mm}
.hd b{font-size:14pt;font-weight:500}.hd nav{display:flex;gap:4mm;font-size:9pt}.hd a{color:#ffdf86;text-decoration:none}
.hd.gd{height:46mm;flex-direction:column;justify-content:center;gap:2mm;text-align:center}.hd.gd small{font-size:11pt;color:#ffdf86}.hd.gd b{font-size:27pt;line-height:1.15}.hd.gd nav{font-size:11pt;margin-top:3mm;gap:6mm}
.bd{position:relative;margin:7mm 14mm 0}
.ft{position:absolute;left:14mm;right:14mm;bottom:5mm;display:flex;justify-content:space-between;font-size:8pt;color:#6b7780}
.k{padding-bottom:3.5mm;break-inside:avoid}
h2{font-size:16pt;font-weight:500;display:inline;background:linear-gradient(transparent 55%,var(--j) 55%)}
h3{font-size:12pt;font-weight:700;color:var(--r)}
.fo{border:.6mm solid var(--b);border-radius:2.5mm;background:#fff;color:var(--b);padding:2mm 4mm;font-weight:500;text-align:center;font-size:13pt}
.dec{display:flex;flex-wrap:wrap;gap:1.5mm}.dec span{display:flex;flex-direction:column;align-items:center;background:#fff;border:.3mm solid #e8bdb4;border-radius:2mm;padding:.8mm 2.5mm 1.2mm}
.dec b{font:500 20pt/1.2 var(--zh)}.dec em{font:500 11pt/1.3 "Noto Sans",sans-serif;color:var(--r)}.dec small{font-size:9.5pt;color:var(--b)}
.tr{margin-top:1mm}
.er{font-size:15pt;display:flex;flex-wrap:wrap;gap:0 8mm}.non{color:#a32a1a}.oui{color:#17673a}.ra{font-size:11pt}
.ta{display:grid;gap:2mm}.ta li{list-style:none}.ta li:before{content:"☐ ";color:var(--r)}
.mo{display:grid;grid-template-columns:30mm 36mm 1fr;align-items:baseline;border-bottom:.2mm solid #d8b9b2;padding:0 0 1.2mm;margin-bottom:1.6mm}
.mo b{font:500 18pt/1.2 var(--zh)}.mo em{font:500 12pt "Noto Sans";color:var(--r)}.mo p{grid-column:1/-1;font-size:10.5pt;color:var(--b)}
.mo p i,.py{font-style:normal;font-family:"Noto Sans",sans-serif}
.ec{display:grid;grid-template-columns:30mm 1fr;gap:4mm;height:51mm}.ec .l{text-align:center;font-size:9pt;line-height:1.3}.ec .l em{display:block;font:500 12pt/1.3 "Noto Sans";color:var(--r)}.ec .l u{text-decoration:none;color:var(--b)}
.gm{display:block;width:26mm;height:26mm;margin:0 auto;border:.4mm solid var(--r);background:#fff}
.pas{display:flex;margin-bottom:1mm;height:9mm;align-items:flex-end}.pas svg{border:.2mm solid #e0a79d;margin-left:-.2mm;background:#fff}
.cs{display:grid;grid-template-columns:repeat(9,16.4mm)}.cs svg{display:block;width:16.4mm;height:16.4mm;background:#fff}
.q{display:grid;gap:1mm}.q .z{font:500 15pt/1.4 var(--zh)}.li{border-bottom:.35mm dotted #b98;height:9mm}
.bq{border:.3mm solid var(--b);border-radius:2mm;padding:1.5mm 4mm;font:500 15pt var(--zh);display:inline-block;background:#fff;color:var(--b);word-spacing:4mm;margin-bottom:2mm}.ch{display:flex;gap:14mm;padding:1.5mm 5mm;font-weight:500}
.mp{display:grid;grid-template-columns:28mm 1fr 1fr;gap:6mm;align-items:end}.mp b{font:500 17pt/1 var(--zh)}
.co{font-size:11pt;line-height:1.5}.co b{font:500 13pt var(--zh)}
</style>`);
const GRILLE=`<svg class="gr" viewBox="0 0 210 297"><path d="${Array.from({length:42},(_,i)=>`M${i*5} 0V297`).join("")}${Array.from({length:60},(_,i)=>`M0 ${i*5}H210`).join("")}" stroke="#e6edf2" stroke-width=".15" fill="none"/></svg>`;
const zc=s=>`<span lang="zh-CN">${s}</span>`,pyTxt=p=>`<span class="py">${phPy(p).replace(/<[^>]+>/g,"")}</span>`;
const decP=p=>`<div class="dec">${analyse(p).map((m,i)=>m.ponc?"":`<span><b>${m.z}</b><em>${m.s.join("")}</em><small>${glose(m.z,p,i)}</small></span>`).join("")}</div><p class="tr">${p.fr}</p>`;
const trait=(s,c)=>`<path transform="translate(0 900) scale(1 -1)" d="${s}" fill="${c}"/>`;
const CROIX='<path d="M0 0L1024 1024M1024 0L0 1024M512 0V1024M0 512H1024" stroke="#f0c9c1" stroke-width="8" stroke-dasharray="36 30" fill="none"/>';
const boite=(x,cls="",cadre="")=>`<svg ${cls} viewBox="0 0 1024 1024">${CROIX}<svg x="62" y="62" width="900" height="900" viewBox="0 0 1024 1024">${x}</svg>${cadre}</svg>`;
const CADRE='<rect x="4" y="4" width="1016" height="1016" fill="none" stroke="#d98d80" stroke-width="10"/>';
/* un caractère : modèle numéroté, étapes, cases */
const ecrire=({z,py,fr,ex})=>{const t=TR[z];if(!t)throw Error("traits absents : "+z);
  const n=t.strokes.length,w=Math.min(9,146/n);
  const num=t.medians.map((m,i)=>`<circle cx="${m[0][0]}" cy="${900-m[0][1]}" r="50" fill="#fff" stroke="#b92c1b" stroke-width="7"/><text x="${m[0][0]}" y="${900-m[0][1]+25}" font-size="70" font-family="Rubik" font-weight="500" text-anchor="middle" fill="#b92c1b">${i+1}</text>`).join("");
  return `<div class="ec"><div class="l">${boite(t.strokes.map(s=>trait(s,"#44545e")).join("")+num,'class="gm"')}<em>${py}</em>${fr}<br>${n} trait${n>1?"s":""}${ex?`<br><u>${ex}</u>`:""}</div>
  <div><div class="pas">${t.strokes.map((_,k)=>`<svg viewBox="0 0 1024 1024" style="width:${w}mm;height:${w}mm">${t.strokes.slice(0,k+1).map((s,j)=>trait(s,j===k?"#d0341f":"#20303a")).join("")}</svg>`).join("")}</div>
  <div class="cs">${Array.from({length:18},(_,i)=>boite(i<3?t.strokes.map(s=>trait(s,i?"#dcdcdc":"#b9bfc3")).join(""):"","",CADRE)).join("")}</div></div></div>`};
/* les caractères nouveaux de chaque leçon, dans l'ordre du parcours */
const vus=new Set(),CAR=PARC.map(c=>{const l=[];for(const m of c.m){const w=BY[m];[...m].forEach((z,i)=>{if(vus.has(z))return;vus.add(z);const h=H[z],mot=m.length>1?zc(m):"";
  l.push({z,py:h?h.py:BY[z]?BY[z].py:w.num.length===m.length?accent(w.num[i]):w.py,fr:h?h.fr.split(/[,;]/)[0]:m.length>1?"dans "+mot:w.fr.replace(/\(.*?\)/g,"").split(/[,;]/)[0].trim()||GL[z]||w.fr,ex:h&&h.pa.length?h.pa.map(x=>`${zc(x)} ${nomPart(x)}`).join(" + "):""})})}return l});
const uniq=l=>l.filter((p,i)=>l.findIndex(x=>phZ(x)===phZ(p))===i);
const out=document.createElement("main");document.body.replaceChildren(out);
let noP=0;
function lecon(k){
  const c=PARC[k],no=numero(c),id=s=>`l${k+1}${s}`,SEC=[["a","Leçon"],["b","Mots"],["c","Écrire"],["d","Exercices"],["e","Corrigé"]];
  const nav=`<nav>${SEC.map(([s,n])=>`<a href="#${id(s)}">${n}</a>`).join("")}</nav>`;
  let bd,fin;
  const page=(titre,gd,anc)=>{noP++;out.insertAdjacentHTML("beforeend",`<section class="page" ${anc?`id="${anc}"`:""}>${GRILLE}<header class="hd ${gd?"gd":""}">${gd?`<small>Nihao · HSK ${c.lv} · Leçon ${no} sur ${parcDe(c.lv).length}</small>`:""}<b>${titre}</b>${nav}</header><div class="bd"></div><footer class="ft"><span>owlycigogne.github.io/nihao · ordre des traits : Make Me a Hanzi (Arphic)</span><span>${noP}</span></footer></section>`);
    bd=out.lastElementChild.querySelector(".bd");fin=out.lastElementChild.querySelector(".ft").getBoundingClientRect().top-8};
  let T="";
  const bloc=h=>{bd.insertAdjacentHTML("beforeend",`<div class="k">${h}</div>`);const e=bd.lastElementChild;if(e.getBoundingClientRect().bottom>fin&&bd.children.length>1){page(T+" (suite)");bd.append(e)}if(bd.lastElementChild.getBoundingClientRect().bottom>fin)console.error("bloc trop haut",T)};
  /* la leçon */
  T="Leçon · "+c.n;page(c.n,true,id("a"));
  bloc(`<h3>Tu vas apprendre</h3><ul class="ta">${c.pt.map(p=>`<li>${zi(p.n)}</li>`).join("")}</ul>`);
  c.pt.forEach((p,i)=>{
    const x=p.ex.map(decP);
    bloc(`<h2>${i+1}. ${zi(p.n)}</h2><p style="margin:2.5mm 0">${zi(p.id)}</p><div class="fo">${p.f.split("   ").map(y=>`<p>${zi(y)}</p>`).join("")}</div>${x.length?`<div style="margin-top:3.5mm">${x[0]}</div>`:""}`);
    if(p.ex.length>1&&p.ex.every(e=>e.t.length===1)){bd.lastElementChild.lastElementChild.outerHTML=`<div style="margin-top:3.5mm;display:flex;gap:6mm">${x.map(y=>`<div>${y}</div>`).join("")}</div>`}
    else x.slice(1).forEach(bloc);
    p.pq.forEach((t,j)=>bloc(`${j?"":"<h3>Pourquoi ?</h3>"}<p>${zi(t)}</p>`));
    p.er.forEach((e,j)=>bloc(`${j?"":"<h3>L’erreur à éviter</h3>"}<p class="er" lang="zh-CN"><span class="non">✗ <s>${phZ(e.non)}</s></span><span class="oui">✓ ${phZ(e.oui)}</span></p><p class="ra">${zi(e.r)}</p>`));
  });
  /* les mots, avec une phrase */
  const ph=uniq([...c.pt.flatMap(p=>[...p.ex,...p.toi]),...c.p]).filter(p=>p.t.filter(z=>!PONC[z]).length>1);
  T="Les mots · "+c.n;page(T,false,id("b"));bloc("<p>Lis chaque mot à voix haute, puis cache le français et recommence.</p>");
  c.m.forEach(z=>{const w=BY[z],p=ph.find(x=>x.t.includes(z));bloc(`<div class="mo"><b>${z}</b><em>${w.py}</em><span>${w.fr}</span>${p?`<p>${zc(phZ(p))} <i>${pyTxt(p)}</i> ${p.fr}</p>`:""}</div>`);bd.lastElementChild.style.paddingBottom="0"});
  /* écrire */
  T="Écrire · "+c.n;page(T,false,id("c"));
  if(CAR[k].length)CAR[k].forEach((x,i)=>{if(i&&i%5===0)page(T+" (suite)");bd.insertAdjacentHTML("beforeend",ecrire(x))});
  else bloc("<p>Tous les caractères de cette leçon ont déjà été vus.</p>");
  /* les exercices */
  const A=ph.filter((_,i)=>i%2===0).slice(0,5),pris=new Set();
  const B=ph.filter((_,i)=>i%2).map(p=>{const l=p.t.filter(z=>c.m.includes(z)),z=l.find(x=>!pris.has(x));if(!z)return null;pris.add(z);return {p,z}}).filter(Boolean).slice(0,5);
  const C=c.pt.flatMap(p=>p.er).slice(0,5),M=c.m.filter((_,i)=>i%2===0).slice(0,6),Q=c.pt.flatMap(p=>p.q);
  const lg='<div class="li"></div>',cor=[];let L=0;const titre=t=>{const l="ABCDEF"[L++];cor.push([l,[]]);return `<h2>${l}. ${t}</h2>`},rep=h=>cor[cor.length-1][1].push(h);
  T="Exercices · "+c.n;page(T,false,id("d"));
  const serie=(t,l,f,r)=>{if(!l.length)return;const h=titre(t);l.forEach((x,i)=>{bloc((i?"":h+'<div style="height:2.5mm"></div>')+f(x,i));rep(r(x))})};
  serie("Écris le pinyin et le sens",M,z=>`<div class="mp"><b>${z}</b>${lg}${lg}</div>`,z=>`${zc(z)} ${BY[z].py} : ${BY[z].fr}`);
  serie("Traduis en chinois",A,(p,i)=>`<div class="q"><span>${i+1}. ${p.fr}</span>${lg}</div>`,p=>`${zc(phZ(p))} ${pyTxt(p)}`);
  serie("Complète la phrase",B.length>1?B:[],({p,z},i)=>`${i?"":`<p class="bq">${B.map(b=>b.z).sort().join(" ")}</p>`}<div class="q"><span class="z">${i+1}. ${p.t.map(x=>x===z?" ______ ":x).join("")}</span><span>${p.fr}</span></div>`,({p,z})=>`${zc(z)} → ${zc(phZ(p))}`);
  serie("Corrige l’erreur",C,(e,i)=>`<div class="q"><span class="z">${i+1}. ${phZ(e.non)}</span>${lg}</div>`,e=>`${zc(phZ(e.oui))} ${zi(e.r)}`);
  serie("Entoure la bonne réponse",Q,(q,i)=>`<div class="q"><span>${i+1}. ${zi(q.q)}</span><p class="ch">${[...q.o].sort().map(o=>`<span>${zi(o)}</span>`).join("")}</p></div>`,q=>`${zi(q.o[0])}. ${zi(q.r)}`);
  bloc(`<h2>À toi</h2><p style="margin-top:2mm">${ph.length?"Écris trois phrases sur toi avec les mots de la leçon.":"Sans regarder, écris tous les mots de la leçon dont tu te souviens."}</p>${lg}${lg}${lg}`);
  /* le corrigé */
  T="Corrigé · "+c.n;page(T,false,id("e"));
  cor.forEach(([l,r])=>r.forEach((x,i)=>{bloc(`${i?"":`<h2>${l}</h2>`}<p class="co">${i+1}. ${x}</p>`);bd.lastElementChild.style.paddingBottom=i===r.length-1?"4mm":"0"}));
}
const [,nv,q]=location.hash.match(/^#(?:hsk(\d)-)?(.+)$/),lot=parcDe(+nv||1);
document.fonts.ready.then(async()=>{
  await Promise.all(["400 12pt Rubik","500 12pt Rubik","700 12pt Rubik",'500 12pt "Noto Sans"'].map(f=>document.fonts.load(f,"aé1ǎ")));
  try{(q==="tout"?lot:[lot[q-1]]).forEach(c=>lecon(PARC.indexOf(c)));document.title=q==="tout"?`Nihao, le cahier complet${nv?" du HSK "+nv:""}`:`Nihao${nv?" HSK "+nv:""}, leçon ${q} : ${lot[q-1].n}`}catch(e){out.innerHTML="<h1>ERREUR "+e.message+"</h1>"}
});
}
