// Dibujo de prendas y avatar. Todo sale del mismo cuerpo paramétrico (en cm),
// así la foto del catálogo y la prenda puesta en el avatar son la misma prenda.
const cl=(v,a,b)=>Math.min(b,Math.max(a,v)), R=n=>Math.round(n*10)/10;
function medidas(p){ // completa lo que falte con una estimación
  const H=p.H||({h:174,m:162,n:122}[p.g]), W=p.W||({h:72,m:60,n:24}[p.g]), B=cl(W/(H/100)**2,12,45);
  const e = p.g==='h'?{pecho:52+1.9*B,cintura:22+2.6*B,cadera:58+1.6*B}
    : p.g==='m'?{pecho:52+1.7*B,cintura:20+2.3*B,cadera:62+1.6*B}
    : {pecho:H*.3+B*1.5,cintura:H*.2+B*1.9,cadera:H*.32+B*1.5};
  return {g:p.g,H,W,B,pecho:p.pecho||Math.round(e.pecho),cintura:p.cintura||Math.round(e.cintura),cadera:p.cadera||Math.round(e.cadera)};
}
function cuerpo(p){
  const m=medidas(p),{g,H,B}=m,n=g==='n',r=n?cl(4.9+(H-95)/70*1.9,4.7,6.8):7.3;
  const hh=H/r, sh=hh*(n?1.2:1.3), cr=H*(n?.57:.53), t=cr-sh, f=cl(Math.sqrt(B/(n?16:22)),.85,1.45);
  const ch=m.pecho/5.4, wa=m.cintura/5.6, hi=m.cadera/5.7, sw=ch*(g==='h'?1.16:g==='m'?1.04:1.08);
  const aw=H*(g==='h'?.027:.023)*f, L=H*.32, a=[sw-aw*.7,sh+aw*1.1], el=[a[0]+L*.5*.23,a[1]+L*.5*.97], wr=[el[0]+L*.5*.17,el[1]+L*.5*.985];
  return {...m,hh,sh,cr,wy:sh+t*.55,hy:sh+t*.86,ay:sh+t*.25,kn:cr+(H-cr)*.48,an:H*.955,ch,wa,hi,sw,aw,a,el,wr,lx:hi*.52,f,nw:hh*.27};
}
function limb(P,w){
  const [a,b,c]=P,nm=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],l=Math.hypot(x,y)||1;return[y/l,-x/l]};
  const n1=nm(a,b),n3=nm(b,c),n2=[(n1[0]+n3[0])/2,(n1[1]+n3[1])/2],o=(p,n,k)=>R(p[0]+n[0]*k)+' '+R(p[1]+n[1]*k);
  return `M${o(a,n1,w[0])}Q${o(b,n2,w[1])} ${o(c,n3,w[2])}L${o(c,n3,-w[2])}Q${o(b,n2,-w[1])} ${o(a,n1,-w[0])}Z`;
}
const esp=s=>`<g transform="scale(-1 1)">${s}</g>`, dos=s=>s+esp(s);
const osc=(h,k=.72)=>{const n=parseInt(h.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(k>1?v+(255-v)*(k-1):v*k).toString(16).padStart(2,'0')).join('')};
const claro=h=>{const n=parseInt(h.slice(1),16);return (n>>16)*.3+(n>>8&255)*.59+(n&255)*.11>150};
const lin=(d,c,w=.6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
function tela(p,d,sombra=1){ // forma con color, estampado, sombra y borde
  const c=osc(p.color,claro(p.color)?.68:.55);
  return `<path d="${d}" fill="${p.color}"/>`+(p.o.pat?`<path d="${d}" fill="url(#pt-${p.id})"/>`:'')+(sombra?`<path d="${d}" fill="url(#somb)"/>`:'')+lin(d,c,.45);
}
function defs(){
  return `<linearGradient id="somb" x1="0" x2="1" y1="0" y2=".12"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#1a0510" stop-opacity="0"/><stop offset="1" stop-color="#1a0510" stop-opacity=".22"/></linearGradient>`+
  CAT.filter(p=>p.o.pat).map(p=>{const c=p.o.c2,k=(w,h,s,x='')=>`<pattern id="pt-${p.id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" ${x}>${s}</pattern>`;
    return {rayas:()=>k(6,p.para==='n'?5:6.4,`<rect y="1" width="6" height="${p.para==='n'?2:2.1}" fill="${c}"/>`),
      cuadros:()=>k(9,9,`<path d="M0 2h9M2 0v9" stroke="${c}" stroke-width="2.6" opacity=".5"/><path d="M0 6.4h9M6.4 0v9" stroke="${c}" stroke-width=".7" opacity=".6"/>`),
      denim:()=>k(1.6,1.6,`<path d="M0 0v1.6" stroke="#fff" stroke-width=".45" opacity=".2"/>`,'patternTransform="rotate(32)"'),
      flores:()=>k(13,13,[[3,3],[9.5,9.5]].map(([x,y])=>`<g fill="${c}"><circle cx="${x-1.2}" cy="${y}" r="1.15"/><circle cx="${x+1.2}" cy="${y}" r="1.15"/><circle cx="${x}" cy="${y-1.2}" r="1.15"/><circle cx="${x}" cy="${y+1.2}" r="1.15"/></g><circle cx="${x}" cy="${y}" r=".8" fill="#e58a3c"/>`).join(''))}[p.o.pat]()}).join('');
}
// --- prendas de arriba
function torso(b,{e=1.5,hem,nw=b.nw+1,nd=4,fit=0,x0=null}){
  const ny=b.sh-b.hh*.07,s=b.sw+e*.35,c=b.ch+e,h=b.hi+e*(fit?.5:1),w=fit?b.wa+e+.8:Math.max(b.wa+e,(c+h)/2*.97);
  const L=x=>`${R(x*nw)} ${R(ny)}`;
  if(x0!==null) return `M${R(-nw)} ${R(ny)}L${R(-s)} ${R(b.sh+2.2)}L${R(-c)} ${R(b.ay)}Q${R(-w)} ${R(b.wy)} ${R(-h)} ${R(hem)}L${R(-x0)} ${R(hem)}L${R(-x0*.8)} ${R(b.ay+6)}Z`;
  return `M${L(-1)}L${R(-s)} ${R(b.sh+2.2)}L${R(-c)} ${R(b.ay)}Q${R(-w)} ${R(b.wy)} ${R(-h)} ${R(hem)}Q0 ${R(hem+1.6)} ${R(h)} ${R(hem)}Q${R(w)} ${R(b.wy)} ${R(c)} ${R(b.ay)}L${R(s)} ${R(b.sh+2.2)}L${L(1)}Q0 ${R(ny+nd*2)} ${L(-1)}Z`;
}
function manga(b,p,largo,e){
  const m=largo<1?[b.a[0]+(b.el[0]-b.a[0])*largo*.9,b.a[1]+(b.el[1]-b.a[1])*largo*.9]:b.el, z=largo<1?[b.a[0]+(b.el[0]-b.a[0])*largo*1.75,b.a[1]+(b.el[1]-b.a[1])*largo*1.75]:[b.wr[0],b.wr[1]-1];
  const s=[b.a[0]-1,b.a[1]-.4],w=b.aw;
  return tela(p,limb([s,m,z],largo<1?[w+e,w+e+.4,w+e+.6]:[w+e,w+e*.8,w*.72+e*.7]));
}
function puno(b,p,e,c){const y=b.wr[1]-1,x=b.wr[0],w=b.aw*.72+e*.7;return `<path d="${limb([[x-.75,y-4],[x-.4,y-2],[x,y]],[w,w,w])}" fill="${c}"/>`}
const cuello=(b,nd,c,w=1.6,k=1)=>{const ny=b.sh-b.hh*.07,n=b.nw+k;return lin(`M${R(-n)} ${R(ny)}Q0 ${R(ny+nd*2)} ${R(n)} ${R(ny)}`,c,w)};
const solapas=(b,p,h=6)=>{const ny=b.sh-b.hh*.07,n=b.nw+1,d=`M${R(-n)} ${R(ny-1.4)}L${R(-n-1.6)} ${R(ny+h)}L${R(-n*.35)} ${R(ny+h+1)}L0 ${R(ny+4.6)}Z`;return dos(`<path d="${d}" fill="${p.color}"/>`+(p.o.pat?`<path d="${d}" fill="url(#pt-${p.id})"/>`:'')+lin(d,osc(p.color,.6),.5))};
const DIB={
  tee(b,p){const e=p.o.fit?.8:p.o.e||1.8,hem=b.hy+(p.o.fit?1:4);return dos(manga(b,p,.48,e))+tela(p,torso(b,{e,hem,nd:4,fit:p.o.fit}))+cuello(b,4,osc(p.color,.84))},
  tank(b,p){const n=b.nw+3,s=b.sw*.68,c=b.ch+.6,y=b.sh;return tela(p,`M${R(-n)} ${R(y)}L${R(-s)} ${R(y+1)}Q${R(-s+1)} ${R(b.ay-3)} ${R(-c)} ${R(b.ay+2)}Q${R(-b.wa-1)} ${R(b.wy)} ${R(-b.hi*.96)} ${R(b.hy-6)}L${R(b.hi*.96)} ${R(b.hy-6)}Q${R(b.wa+1)} ${R(b.wy)} ${R(c)} ${R(b.ay+2)}Q${R(s-1)} ${R(b.ay-3)} ${R(s)} ${R(y+1)}L${R(n)} ${R(y)}Q0 ${R(y+17)} ${R(-n)} ${R(y)}Z`)},
  polo(b,p){const c=osc(p.color,.6);return dos(manga(b,p,.48,1.6))+tela(p,torso(b,{hem:b.hy+3,nd:3}))+lin(`M0 ${b.sh+2}V${R(b.ay+4)}M-1.8 ${R(b.ay+4)}H1.8V${b.sh+2}`,c,.5)+`<g fill="#fff"><circle cx=".9" cy="${R(b.ay-3)}" r=".6"/><circle cx=".9" cy="${R(b.ay+1)}" r=".6"/></g>`+solapas(b,p,5)},
  camisa(b,p){const e=p.o.e||1.6,c=osc(p.color,.66),hem=b.hy+5,y0=b.sh+4;let bt='';for(let y=b.ay-1;y<hem-3;y+=7)bt+=`<circle cy="${R(y)}" r=".65" fill="${claro(p.color)?'#fff':'#f3e9dc'}" stroke="${c}" stroke-width=".25"/>`;
    return dos(manga(b,p,1,e)+puno(b,p,e,osc(p.color,.88)))+tela(p,torso(b,{e,hem,nd:3}))+lin(`M-1.6 ${R(y0)}V${R(hem+1)}M1.6 ${R(y0)}V${R(hem+1)}`,c,.35)+bt+lin(`M${R(b.ch*.32)} ${R(b.ay)}h${R(b.ch*.4)}v6l-${R(b.ch*.2)} 1.6l-${R(b.ch*.2)} -1.6Z`,c,.45)+solapas(b,p)},
  blusa(b,p){const c=osc(p.color,.6);return dos(manga(b,p,1,2.6)+puno(b,p,2,osc(p.color,.85)))+tela(p,torso(b,{e:1.4,hem:b.hy+2,nd:7,fit:1}))+lin(`M0 ${R(b.sh+8)}V${R(b.hy)}`,c,.4)+lin(`M-2 ${R(b.sh+7)}q-5 5 -3 13M2 ${R(b.sh+7)}q5 6 2 15`,c,1.6)},
  sueter(b,p){const e=2.6,c=osc(p.color,.82),hem=b.hy+2;let k='';for(let x=-b.hi;x<b.hi;x+=2.4)k+=`M${R(x)} ${R(hem-4)}v4.4`;return dos(manga(b,p,1,e)+puno(b,p,e,c))+tela(p,torso(b,{e,hem,nd:4}))+lin(k,c,.7)+lin([-.5,0,.5].map(f=>`M${R(f*b.ch*1.3)} ${R(b.ay)}V${R(hem-7)}`).join(''),c,1.1,'stroke-dasharray="1.6 1.4"')+cuello(b,4,c,2.4)},
  hoodie(b,p,solo){const e=3,c=osc(p.color,.78),hem=b.hy+4,n=b.nw,y=b.sh;
    return (solo?`<path d="M${R(-n-4)} ${R(y+1)}Q${R(-n-4)} ${R(y-15)} 0 ${R(y-15)}Q${R(n+4)} ${R(y-15)} ${R(n+4)} ${R(y+1)}Z" fill="${c}"/><path d="M${R(-n)} ${R(y+2)}Q${R(-n)} ${R(y-11)} 0 ${R(y-11)}Q${R(n)} ${R(y-11)} ${R(n)} ${R(y+2)}Z" fill="${osc(p.color,.5)}"/>`:`<path d="M${R(-n-5)} ${R(y+3)}Q${R(-n-6)} ${R(y-7)} ${R(-n+1)} ${R(y-6)}L${R(n-1)} ${R(y-6)}Q${R(n+6)} ${R(y-7)} ${R(n+5)} ${R(y+3)}Z" fill="${c}"/>`)
    +dos(manga(b,p,1,e)+puno(b,p,e,c))+tela(p,torso(b,{e,hem,nd:5}))+cuello(b,5,c,2.6)+`<path d="M${R(-b.hi*.55)} ${R(hem-5)}L${R(-b.hi*.42)} ${R(b.wy+3)}H${R(b.hi*.42)}L${R(b.hi*.55)} ${R(hem-5)}Z" fill="${osc(p.color,.92)}" stroke="${c}" stroke-width=".5"/>`+lin(`M-3 ${R(y+3)}v11M3 ${R(y+3)}v9`,claro(p.color)?'#fff':'#ddd',.9)+lin(`M${R(-b.hi-e+1)} ${R(hem-2.4)}H${R(b.hi+e-1)}`,c,.5)},
  chaqueta(b,p,solo){const e=3.2,hem=p.o.corta?b.wy+7:b.hy+1,c=osc(p.color,.62),x=solo?2.4:b.ch*.42,co='#e2b469';
    return (solo?`<path d="${torso(b,{e:2,hem:hem-1,nd:2})}" fill="${osc(p.color,.42)}"/>`:'')+dos(manga(b,p,1,e)+puno(b,p,e,osc(p.color,.85)))+[1,-1].map(s=>`<g transform="scale(${s} 1)">${tela(p,torso(b,{e,hem,x0:x}),s>0?0:1)}${lin(`M${R(-b.ch-1)} ${R(b.ay)}H${R(-x*.85)}M${R(-b.hi-1.6)} ${R(hem-3.4)}H${R(-x)}`,co,.45,'stroke-dasharray="1.2 .8"')}${lin(`M${R(-b.ch*.86)} ${R(b.ay+1)}h${R(b.ch*.36)}v5l-${R(b.ch*.18)} 2l-${R(b.ch*.18)} -2Z`,c,.5)}<circle cx="${R(-x-1.6)}" cy="${R(b.ay+4)}" r=".8" fill="${co}"/><circle cx="${R(-x-1.6)}" cy="${R(hem-6)}" r=".8" fill="${co}"/><path d="M${R(-b.nw-1)} ${R(b.sh-3)}L${R(-b.nw-4.4)} ${R(b.sh+4)}L${R(-x*.8-.5)} ${R(b.sh+8.5)}Z" fill="${osc(p.color,.88)}" stroke="${c}" stroke-width=".45"/></g>`).join('')},
  cardigan(b,p,solo){const e=3.4,hem=b.hy+7,c=osc(p.color,.8),x=solo?2:b.ch*.36;
    return (solo?`<path d="${torso(b,{e:2,hem:hem-1,nd:2})}" fill="${osc(p.color,.6)}"/>`:'')+dos(manga(b,p,1,e)+puno(b,p,e,c))+[1,-1].map(s=>`<g transform="scale(${s} 1)">${tela(p,torso(b,{e,hem,x0:x}),s>0?0:1)}${lin(`M${R(-b.nw-1)} ${R(b.sh-3)}L${R(-x*.8-.6)} ${R(b.ay+6)}L${R(-x-.8)} ${R(hem)}`,c,2.6)}${lin(`M${R(-b.ch*.8)} ${R(b.ay+4)}V${R(hem-5)}M${R(-b.ch*.55-1)} ${R(b.ay+4)}V${R(hem-5)}`,c,.8,'stroke-dasharray="1.6 1.4"')}</g>`).join('')},
  blazer(b,p,solo){const e=2.4,hem=b.hy+7,c=osc(p.color,claro(p.color)?.6:1.28),x=solo?1:b.ch*.24;
    return (solo?`<path d="${torso(b,{e:1.6,hem:hem-1,nd:2})}" fill="${osc(p.color,1.45)}"/>`:'')+dos(manga(b,p,1,e))+[1,-1].map(s=>`<g transform="scale(${s} 1)">${tela(p,torso(b,{e,hem,x0:x,fit:1}),s>0?0:1)}<path d="M${R(-b.nw-1)} ${R(b.sh-3)}L${R(-b.nw-5)} ${R(b.sh+7)}L${R(-b.nw-1.4)} ${R(b.sh+8)}L${R(-b.nw-4)} ${R(b.sh+11)}L${R(-x-.4)} ${R(b.wy-1)}L${R(-x*.8)} ${R(b.ay+5)}Z" fill="${osc(p.color,1.1)}" stroke="${c}" stroke-width=".45"/>${lin(`M${R(-b.hi*.86)} ${R(b.wy+9)}h${R(b.hi*.45)}v2.2h-${R(b.hi*.45)}Z`,c,.45)}</g>`).join('')+`<circle cx="${R(x+1.4)}" cy="${R(b.wy+2)}" r="1" fill="${c}"/>`},
  // --- prendas de abajo
  pantalon(b,p){const k={slim:.034,recto:.043,ancho:.062}[p.o.fit||'recto']*b.H*(b.f*.4+.6),hem=b.H-(p.o.fit==='ancho'?1.5:4),e=p.o.fit==='ancho'?1.6:.8,y=b.wy+(b.hy-b.wy)*.12,w=b.wa*.72+b.hi*.28+.6,h=b.hi+e,lx=b.lx+(p.o.fit==='ancho'?1:0),c=osc(p.color,.62);
    const d=`M${R(-w)} ${R(y)}Q${R(-h)} ${R(b.hy-6)} ${R(-h)} ${R(b.hy+3)}Q${R(-h)} ${R(b.kn-8)} ${R(-lx-k)} ${R(hem)}L${R(-lx+k)} ${R(hem)}Q${R(-1.8)} ${R(b.kn)} 0 ${R(b.cr+3)}Q${R(1.8)} ${R(b.kn)} ${R(lx-k)} ${R(hem)}L${R(lx+k)} ${R(hem)}Q${R(h)} ${R(b.kn-8)} ${R(h)} ${R(b.hy+3)}Q${R(h)} ${R(b.hy-6)} ${R(w)} ${R(y)}Z`;
    const co=p.o.jean?'#e2b469':c;
    return tela(p,d)+lin(`M${R(-w-.6)} ${R(y+3.6)}H${R(w+.6)}`,c,.5)+lin(`M0 ${R(y+3.6)}V${R(b.cr+2)}M2.4 ${R(y+3.6)}V${R(b.cr-7)}Q2.2 ${R(b.cr-3)} 0 ${R(b.cr-3)}`,co,.45)+dos(lin(`M${R(-w*.5)} ${R(y+3.6)}Q${R(-w*.55)} ${R(y+10)} ${R(-h+.6)} ${R(y+11)}`,co,.5)+(p.o.raya?lin(`M${R(-lx)} ${R(b.hy+6)}V${R(hem)}`,osc(p.color,1.25),.5):'')+(p.o.jean?lin(`M${R(-lx-k+.4)} ${R(hem-2)}H${R(-lx+k-.4)}`,co,.4):''))+`<circle cy="${R(y+1.9)}" r=".9" fill="${co}"/>`},
  jogger(b,p){const c=osc(p.color,claro(p.color)?.7:1.35),k=b.H*.03*b.f,hem=b.an-1;return DIB.pantalon(b,{...p,o:{fit:'slim'}})+dos(`<path d="M${R(-b.lx-k-1)} ${R(hem-3)}h${R(2*k+2)}v5h${R(-2*k-2)}Z" fill="${osc(p.color,.8)}"/>`)+lin(`M-1.4 ${R(b.wy+5)}v8M1.4 ${R(b.wy+5)}v6.5`,c,.8)},
  leggings(b,p){return DIB.pantalon(b,{...p,o:{fit:'slim'}})},
  short(b,p){const y=b.wy+(b.hy-b.wy)*.12,w=b.wa*.72+b.hi*.28+.6,h=b.hi+1.6,hem=b.kn-(b.kn-b.cr)*.28,c=osc(p.color,.66);
    return tela(p,`M${R(-w)} ${R(y)}Q${R(-h)} ${R(b.hy-6)} ${R(-h)} ${R(b.hy+2)}L${R(-h-1.2)} ${R(hem)}L-1.2 ${R(hem+1)}L0 ${R(b.cr+3)}L1.2 ${R(hem+1)}L${R(h+1.2)} ${R(hem)}L${R(h)} ${R(b.hy+2)}Q${R(h)} ${R(b.hy-6)} ${R(w)} ${R(y)}Z`)+lin(`M${R(-w-.6)} ${R(y+3.6)}H${R(w+.6)}M0 ${R(y+3.6)}V${R(b.cr+2)}M${R(-h-1)} ${R(hem-2.4)}L-1 ${R(hem-1.4)}M${R(h+1)} ${R(hem-2.4)}L1 ${R(hem-1.4)}`,c,.45)+dos(lin(`M${R(-w*.5)} ${R(y+3.6)}Q${R(-w*.6)} ${R(y+10)} ${R(-h+.6)} ${R(y+11)}`,c,.5))+lin(`M-1.4 ${R(y+4)}v7M1.4 ${R(y+4)}v6`,claro(p.color)?c:'#eee',.7)},
  falda(b,p){const m=p.o.largo==='midi',y=b.wy+(b.hy-b.wy)*.05,w=b.wa*.8+b.hi*.2+.6,hem=m?b.kn+(b.an-b.kn)*.45:b.kn-(b.kn-b.cr)*.35,h=b.hi*(m?1.4:1.22),c=osc(p.color,.7);let pl='';if(p.o.plis)for(let i=-4;i<5;i++)pl+=`M${R(w*i/4.6)} ${R(y+4)}L${R(h*i/4.6)} ${R(hem+1)}`;
    return tela(p,`M${R(-w)} ${R(y)}Q${R(-b.hi-1)} ${R(b.hy-4)} ${R(-h)} ${R(hem)}Q0 ${R(hem+4)} ${R(h)} ${R(hem)}Q${R(b.hi+1)} ${R(b.hy-4)} ${R(w)} ${R(y)}Z`)+lin(`M${R(-w-.4)} ${R(y+3.6)}H${R(w+.4)}`+pl,c,.5)+(m?'':lin(`M0 ${R(y+3.6)}V${R(hem+1.6)}`,'#e2b469',.5)+`<circle cy="${R(y+1.8)}" r=".9" fill="#e2b469"/>`)},
  vestido(b,p){const re=p.o.recto,hem=b.g==='n'?b.kn:b.kn+(re?2:(b.an-b.kn)*.4),h=b.hi*(re?1.1:1.55),c=b.ch+1,w=b.wa+1.2,ny=b.sh-b.hh*.05,n=b.nw+2.6,k=osc(p.color,claro(p.color)?.7:1.3);
    return dos(manga(b,p,.4,1.4))+tela(p,`M${R(-n)} ${R(ny)}L${R(-b.sw)} ${R(b.sh+2.2)}L${R(-c)} ${R(b.ay)}Q${R(-w)} ${R(b.wy-6)} ${R(-w)} ${R(b.wy)}Q${R(re?-b.hi-3:-b.hi)} ${R(b.hy-4)} ${R(-h)} ${R(hem)}Q0 ${R(hem+4)} ${R(h)} ${R(hem)}Q${R(re?b.hi+3:b.hi)} ${R(b.hy-4)} ${R(w)} ${R(b.wy)}Q${R(w)} ${R(b.wy-6)} ${R(c)} ${R(b.ay)}L${R(b.sw)} ${R(b.sh+2.2)}L${R(n)} ${R(ny)}Q0 ${R(ny+(re?9:14))} ${R(-n)} ${R(ny)}Z`)+lin(`M${R(-w)} ${R(b.wy)}Q0 ${R(b.wy+2)} ${R(w)} ${R(b.wy)}`,k,.8)+(re?'':lin([-.5,0,.5].map(f=>`M${R(f*w)} ${R(b.wy+4)}Q${R(f*b.hi*1.2)} ${R(b.kn-12)} ${R(f*h*1.1)} ${R(hem)}`).join(''),osc(p.color,.75),.5))},
};
const PIE={ // zapatos de lado, 100x60
  tenis:p=>`<path d="M12 45C9 32 11 20 15 13C20 20 30 19 36 12C44 26 58 29 74 32C87 35 92 39 92 46Z" fill="${p.color}" stroke="${osc(p.color,.68)}"/><path d="M12 45C9 32 11 20 15 13C17 16 20 17 22 17.5C20 26 22 38 26 46Z" fill="${p.o.c2}"/><path d="M46 45C48 37 52 32 58 28.6C64 30.4 69 31.3 72 31.8C64 34 58 39 56 46Z" fill="${p.o.c2}" opacity=".75"/><path d="M39 17l-6 5M43 21.5l-7 5.4M48 25l-7 6" stroke="${osc(p.color,.62)}" stroke-width="2.2" stroke-linecap="round"/><rect x="9" y="44" width="85" height="9" rx="4.5" fill="#fbfbf8" stroke="#b9b6b0"/><path d="M14 49H90" stroke="#cfccc6" stroke-width="1"/>`,
  bota:p=>`<path d="M15 47C14 30 16 16 15 2H42C41 16 43 23 52 27C70 31 91 31 91 47Z" fill="${p.color}" stroke="${osc(p.color,.6)}"/><path d="M24 5L30 25L37 5Z" fill="${osc(p.color,.62)}"/><path d="M15 47C15 41 16 38 22 37C30 37 34 41 35 47Z" fill="${osc(p.color,.85)}"/><path d="M13 46H92V51H40L38 55H14Z" fill="#241a16"/>`,
  mocasin:p=>`<path d="M10 47C8 36 10 27 14 23C22 32 36 31 46 25C62 26 92 32 92 47Z" fill="${p.color}" stroke="${osc(p.color,.6)}"/><path d="M40 28C46 33 48 40 47 46L59 46C61 38 58 31 53 26Z" fill="${osc(p.color,.76)}"/><path d="M45 36H57" stroke="${osc(p.color,1.4)}" stroke-width="2"/><path d="M62 29C70 36 82 38 91 41" fill="none" stroke="${osc(p.color,.6)}"/><path d="M9 46H93V50H36L35 54H10Z" fill="#241a16"/>`,
  sandalia:p=>`<path d="M8 46C28 41 50 47 92 46V51C60 55 30 50 8 53Z" fill="#b98a5c" stroke="#7a5534"/><path d="M58 47C60 32 72 28 82 46L74 47C70 38 67 38 65 47Z" fill="${p.color}" stroke="${osc(p.color,.65)}"/><path d="M36 46C38 32 50 28 58 46L51 47C47 38 44 38 42 47Z" fill="${p.color}" stroke="${osc(p.color,.65)}"/><path d="M12 46C12 32 18 26 22 26C30 28 38 32 43 38" fill="none" stroke="${p.color}" stroke-width="4"/>`};
const EXT={
  faja:p=>`<path d="M50 6C84 6 94 24 90 38C84 58 24 60 12 40C4 22 20 6 50 6ZM50 14C28 14 16 24 21 36C30 50 74 48 81 35C84 22 72 14 50 14Z" fill="${p.color}" stroke="${osc(p.color,.6)}" fill-rule="evenodd"/><path d="M40 44h20v13H40Z" fill="none" stroke="#c9a24b" stroke-width="3.4"/><path d="M50 50.500h12" stroke="#c9a24b" stroke-width="2.4"/><path d="M66 48h1M72 46.500h1M77 44h1" stroke="${osc(p.color,.4)}" stroke-width="2" stroke-linecap="round"/>`,
  gorra:p=>`<path d="M16 38C14 14 34 6 48 6C66 6 76 18 76 38Z" fill="${p.color}" stroke="${osc(p.color,.6)}"/><path d="M60 38C76 32 94 36 97 45C82 46 70 46 54 42Z" fill="${osc(p.color,.78)}" stroke="${osc(p.color,.55)}"/><path d="M48 6C36 14 34 28 35 38M48 6C58 14 60 26 60 38" fill="none" stroke="${osc(p.color,.62)}"/><path d="M16 38C36 43 58 43 76 38" fill="none" stroke="${osc(p.color,.62)}" stroke-width="2"/><circle cx="48" cy="6" r="2.4" fill="${osc(p.color,.7)}"/>`,
  bolso:p=>`<path d="M22 28C24 -6 76 -6 78 28" fill="none" stroke="${osc(p.color,.7)}" stroke-width="3"/><rect x="16" y="24" width="68" height="34" rx="7" fill="${p.color}" stroke="${osc(p.color,.6)}"/><path d="M16 30Q16 24 23 24H77Q84 24 84 30C84 42 66 45 50 45C34 45 16 42 16 30Z" fill="${osc(p.color,1.12)}" stroke="${osc(p.color,.6)}"/><rect x="45" y="40" width="10" height="8" rx="2" fill="#d5ac54"/>`};
const STD={h:cuerpo({g:'h'}),m:cuerpo({g:'m'}),n:cuerpo({g:'n'})};
const memo={};
function foto(p){ // la prenda sola
  if(memo[p.id]) return memo[p.id];
  const b=STD[p.para]; let vb,s;
  if(PIE[p.tipo]){vb='0 0 108 66';const z=PIE[p.tipo](p);s=`<g transform="translate(9 -1) scale(.94)" opacity=".999">${z}<path d="M0 0" /></g><g transform="translate(0 7)">${z}</g>`}
  else if(EXT[p.tipo]){vb='0 0 100 62';s=EXT[p.tipo](p)}
  else{ s=DIB[p.tipo](b,p,1); const largo=['camisa','blusa','sueter','hoodie','chaqueta','cardigan','blazer'].includes(p.tipo);
    let x=b.wr[0]+b.aw+3,y0=b.sh-(p.tipo==='hoodie'?17:6),y1=Math.max(b.hy+10,largo?b.wr[1]+3:0);
    if(p.parte==='bottom'){y0=b.wy-2;x=b.hi*(p.o.largo==='midi'?1.4:1.25)+3;y1={short:b.kn-4,falda:p.o.largo?b.kn+(b.an-b.kn)*.5+3:b.kn}[p.tipo]||b.H}
    else if(p.parte==='vestido'){x=b.hi*1.55+5;y1=b.kn+(p.para==='n'?4:(b.an-b.kn)*.45+3)}
    else if(!largo)x=b.sw+b.aw*2+6;
    vb=`${R(-x)} ${R(y0)} ${R(2*x)} ${R(y1-y0)}` }
  return memo[p.id]=`<svg viewBox="${vb}" role="img" aria-label="${p.nombre}, ${p.cn}">${s}</svg>`;
}
const PIEL=['#f6d3bd','#e6b48f','#c98d62','#9a623f','#64402b'], PELO={negro:'#221a1c',cafe:'#5b3824',rubio:'#d3a354',rojizo:'#a34a26',gris:'#a5a3a5'};
const PEINADOS={corto:'Corto',largo:'Largo',rizado:'Rizado',mono:'Recogido',rapado:'Rapado'};
function figura(perfil,ids){ // solo el <g>, centrado en x=0, pies en y=H
  const b=cuerpo(perfil),q={}; ids.map(i=>PID[i]).filter(Boolean).forEach(p=>q[p.parte]=q[p.parte]||p);
  const extras=ids.map(i=>PID[i]).filter(p=>p&&p.parte==='extra'),ex=t=>extras.find(p=>p.tipo===t);
  const sk=PIEL[perfil.piel??1],s2=osc(sk,.86),pe=PELO[perfil.pelo||'negro'],pi=perfil.peinado||(perfil.g==='m'?'largo':'corto'),{hh}=b;
  const cy=hh*.52,rx=hh*.355,ry=hh*.46,base={id:'b',color:'#d9dbe0',o:{}};
  const tuck=ex('faja')||(q.bottom&&q.bottom.tipo==='falda');
  let o='';
  o+=`<ellipse cx="4" cy="${R(b.H+1)}" rx="${R(b.hi*1.5)}" ry="3" fill="#1a0510" opacity=".2"/>`;
  if(pi==='largo')o+=`<path d="M${R(-rx*1.2)} ${R(cy)}Q${R(-rx*1.5)} ${R(b.sh+hh*.3)} ${R(-rx*1.15)} ${R(b.sh+hh*.5)}H${R(rx*1.15)}Q${R(rx*1.5)} ${R(b.sh+hh*.3)} ${R(rx*1.2)} ${R(cy)}Z" fill="${osc(pe,.85)}"/>`;
  if(pi==='mono')o+=`<circle cy="${R(-hh*.07)}" r="${R(hh*.19)}" fill="${pe}"/>`;
  o+=dos(`<path d="${limb([[b.lx,b.hy],[b.lx,b.kn],[b.lx,b.an+2]],[b.hi*.48,b.H*.036*b.f,b.H*.019*b.f])}" fill="${sk}"/>`);
  o+=dos(`<path d="${limb([b.a,b.el,b.wr],[b.aw,b.aw*.86,b.aw*.6])}" fill="${sk}"/><ellipse cx="${R(b.wr[0]+.6)}" cy="${R(b.wr[1]+b.aw*.85)}" rx="${R(b.aw*.68)}" ry="${R(b.aw*1.25)}" fill="${sk}"/>`);
  o+=`<path d="M${R(-b.nw*.82)} ${R(hh*.7)}V${R(b.sh+2)}Q0 ${R(b.sh+9)} ${R(b.nw*.82)} ${R(b.sh+2)}V${R(hh*.7)}Z" fill="${s2}"/><path d="M${R(-b.nw-1)} ${R(b.sh-1)}L${R(-b.sw*.8)} ${R(b.sh+3)}L${R(-b.ch*.8)} ${R(b.ay+4)}H${R(b.ch*.8)}L${R(b.sw*.8)} ${R(b.sh+3)}L${R(b.nw+1)} ${R(b.sh-1)}Z" fill="${sk}"/>`;
  // zapatos de frente
  const z=q.zapatos,fw=b.H*(b.g==='n'?.034:.029),y=b.an;
  if(z){const c=z.color,d=osc(c,.65),sole=z.tipo==='tenis'?'#fbfbf8':'#241a16',alto=z.tipo==='bota'?9:z.tipo==='tenis'?3:0;
    o+=dos(z.tipo==='sandalia'?`<path d="M${R(b.lx-fw)} ${R(b.H-2)}Q${R(b.lx-fw)} ${R(y)} ${R(b.lx)} ${R(y)}Q${R(b.lx+fw+1.6)} ${R(y)} ${R(b.lx+fw+1.6)} ${R(b.H-2)}Z" fill="${sk}"/><path d="M${R(b.lx-fw)} ${R(b.H-3)}Q${R(b.lx)} ${R(b.H-8)} ${R(b.lx+fw+1.6)} ${R(b.H-3)}" fill="none" stroke="${c}" stroke-width="2.4"/><rect x="${R(b.lx-fw-.6)}" y="${R(b.H-2)}" width="${R(2*fw+2.8)}" height="2.600" rx="1.300" fill="#8a6038"/>`
     :`<path d="M${R(b.lx-fw*.8)} ${R(y-alto)}H${R(b.lx+fw*.8)}L${R(b.lx+fw+1)} ${R(y+2)}Q${R(b.lx+fw+3)} ${R(b.H-1)} ${R(b.lx+fw+2)} ${R(b.H)}H${R(b.lx-fw-.4)}Q${R(b.lx-fw-.8)} ${R(b.H-3)} ${R(b.lx-fw*.8)} ${R(y)}Z" fill="${c}" stroke="${d}" stroke-width=".5"/><rect x="${R(b.lx-fw-1)}" y="${R(b.H-1.6)}" width="${R(2*fw+4)}" height="2.800" rx="1.400" fill="${sole}" stroke="#9b979a" stroke-width=".3"/>`+(z.tipo==='tenis'?lin(`M${R(b.lx-2)} ${R(y)}h4.600M${R(b.lx-2)} ${R(y+2.4)}h4.800`,z.o.c2,1):z.tipo==='mocasin'?lin(`M${R(b.lx-fw*.7)} ${R(y+2.6)}h${R(fw*1.6)}`,d,1.3):''))}
  else o+=dos(`<path d="M${R(b.lx-fw*.8)} ${R(y)}H${R(b.lx+fw*.7)}Q${R(b.lx+fw+2)} ${R(b.H)} ${R(b.lx+fw)} ${R(b.H)}H${R(b.lx-fw)}Z" fill="#eceef1"/>`);
  if(q.vestido)o+=DIB.vestido(b,q.vestido);
  else{const ba=()=>q.bottom?DIB[q.bottom.tipo](b,q.bottom):DIB.short(b,base), ar=()=>q.top?DIB[q.top.tipo](b,q.capa&&q.top.o.e?{...q.top,o:{...q.top.o,e:1.4}}:q.top):DIB.tee(b,base);
    if(!q.top||q.top.tipo==='tank')o+=ba()+ar(); else o+=tuck?ar()+ba():ba()+ar();
    if(ex('faja')&&q.bottom){const f=ex('faja'),yy=b.wy+(b.hy-b.wy)*.12,w=b.wa*.72+b.hi*.28+.9;o+=`<rect x="${R(-w)}" y="${R(yy)}" width="${R(2*w)}" height="3.800" fill="${f.color}"/><rect x="-2.200" y="${R(yy-.3)}" width="4.400" height="4.400" fill="none" stroke="#d5ac54" stroke-width="1"/>`}}
  if(q.capa)o+=DIB[q.capa.tipo](b,q.capa);
  if(ex('bolso')){const c=ex('bolso').color;o+=lin(`M${R(-b.nw-3)} ${R(b.sh)}L${R(b.hi+2)} ${R(b.hy-2)}`,osc(c,.7),1.3)+`<rect x="${R(b.hi-5)}" y="${R(b.hy-4)}" width="17" height="12" rx="3" fill="${c}" stroke="${osc(c,.6)}" stroke-width=".5"/><path d="M${R(b.hi-5)} ${R(b.hy)}q8.500 7 17 0" fill="none" stroke="${osc(c,.6)}" stroke-width=".6"/><rect x="${R(b.hi+2.3)}" y="${R(b.hy+2)}" width="2.600" height="2.600" rx=".6" fill="#d5ac54"/>`}
  // cabeza
  o+=dos(`<ellipse cx="${R(rx)}" cy="${R(cy+hh*.03)}" rx="${R(hh*.055)}" ry="${R(hh*.085)}" fill="${s2}"/>`)+`<path d="M${R(-rx)} ${R(cy-ry*.25)}Q${R(-rx)} ${R(cy-ry)} 0 ${R(cy-ry)}Q${R(rx)} ${R(cy-ry)} ${R(rx)} ${R(cy-ry*.25)}Q${R(rx)} ${R(cy+ry*.98)} 0 ${R(cy+ry)}Q${R(-rx)} ${R(cy+ry*.98)} ${R(-rx)} ${R(cy-ry*.25)}Z" fill="${sk}"/>`;
  const ey=cy+hh*.03,ec='#2a1a1c';
  o+=dos(`<ellipse cx="${R(rx*.42)}" cy="${R(ey)}" rx="${R(hh*.028)}" ry="${R(hh*.036)}" fill="${ec}"/>`+lin(`M${R(rx*.24)} ${R(ey-hh*.085)}Q${R(rx*.44)} ${R(ey-hh*.115)} ${R(rx*.64)} ${R(ey-hh*.075)}`,osc(pe,.8),hh*.022)+`<ellipse cx="${R(rx*.6)}" cy="${R(ey+hh*.13)}" rx="${R(hh*.05)}" ry="${R(hh*.03)}" fill="#d9574f" opacity=".22"/>`)+lin(`M${R(-hh*.015)} ${R(ey+hh*.02)}q${R(hh*.05)} ${R(hh*.08)} ${R(-hh*.01)} ${R(hh*.09)}`,osc(sk,.7),hh*.014)+lin(`M${R(-hh*.085)} ${R(cy+hh*.235)}Q0 ${R(cy+hh*.31)} ${R(hh*.085)} ${R(cy+hh*.235)}`,'#8f3036',hh*.024);
  const T=cy-ry,U=hh*.07,S=rx*1.1;
  const casco=(l,fl)=>`<path d="M${R(-S)} ${R(cy+l)}Q${R(-S*1.12)} ${R(T-U)} 0 ${R(T-U)}Q${R(S*1.12)} ${R(T-U)} ${R(S)} ${R(cy+l)}Q${R(rx*.9)} ${R(cy-hh*.14)} ${R(rx*fl)} ${R(cy-hh*.21)}Q${R(-rx*.4)} ${R(cy-hh*.15)} ${R(-rx*.86)} ${R(cy-hh*.1)}Z" fill="${pe}"/>`;
  if(pi==='corto'||pi==='mono')o+=casco(-hh*.02,.55);
  if(pi==='largo')o+=casco(hh*.02,.2)+dos(`<path d="M${R(rx*.94)} ${R(cy-hh*.12)}Q${R(rx*1.4)} ${R(cy+hh*.2)} ${R(rx*1.22)} ${R(b.sh+hh*.38)}Q${R(rx*.95)} ${R(b.sh+hh*.1)} ${R(rx*.9)} ${R(cy+hh*.12)}Z" fill="${pe}"/>`);
  if(pi==='rapado')o+=`<path d="M${R(-rx)} ${R(cy-hh*.1)}Q${R(-rx)} ${R(T-.4)} 0 ${R(T-.4)}Q${R(rx)} ${R(T-.4)} ${R(rx)} ${R(cy-hh*.1)}Q0 ${R(cy-hh*.36)} ${R(-rx)} ${R(cy-hh*.1)}Z" fill="${pe}" opacity=".6"/>`;
  if(pi==='rizado'){const c=[];for(let i=0;i<=10;i++){const t=Math.PI*(1.06-i*.112);c.push(`<circle cx="${R(Math.cos(t)*rx*1.06)}" cy="${R(cy-hh*.1-Math.sin(t)*ry*.86)}" r="${R(hh*.125)}"/>`)}for(let i=-2;i<=2;i++)c.push(`<circle cx="${R(i*rx*.36)}" cy="${R(T+hh*.09)}" r="${R(hh*.11)}"/>`);o+=`<g fill="${pe}">${c.join('')}</g>`}
  if(ex('gorra')){const c=ex('gorra').color;o+=`<path d="M${R(-rx*1.14)} ${R(cy-hh*.13)}Q${R(-rx*1.16)} ${R(T-hh*.13)} 0 ${R(T-hh*.13)}Q${R(rx*1.16)} ${R(T-hh*.13)} ${R(rx*1.14)} ${R(cy-hh*.13)}Z" fill="${c}"/><path d="M${R(-rx*1.05)} ${R(cy-hh*.15)}Q0 ${R(cy-hh*.3)} ${R(rx*1.05)} ${R(cy-hh*.15)}Q0 ${R(cy+hh*.02)} ${R(-rx*1.05)} ${R(cy-hh*.15)}Z" fill="${osc(c,.72)}"/>`}
  return {s:o,b};
}
function avatar(perfil,ids){const {s,b}=figura(perfil,ids),w=Math.max(b.wr[0]+b.aw*2+4,b.hi*1.6),t=b.hh*.18;
  return `<svg viewBox="${R(-w)} ${R(-t)} ${R(2*w)} ${R(b.H+t+5)}" role="img" aria-label="Avatar con el outfit puesto">${s}</svg>`}
