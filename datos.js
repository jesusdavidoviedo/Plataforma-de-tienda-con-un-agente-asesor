// Datos de clientes: cuentas, compras, reservas y conversaciones, más las reglas que se alimentan de ellos
// (descuentos y recomendaciones). Con base de datos viven en el espacio privado de quien usa el prototipo;
// sin ella, en este navegador.
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dia=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const masDias=n=>{const d=new Date();d.setDate(d.getDate()+n);return d};
const deDia=s=>{const [a,m,d]=String(s).slice(0,10).split('-').map(Number);return new Date(a,m-1,d)};
const verDia=s=>new Intl.DateTimeFormat('es-CR',{weekday:'long',day:'numeric',month:'long'}).format(deDia(s));
const verFecha=s=>new Intl.DateTimeFormat('es-CR',{day:'numeric',month:'long',year:'numeric'}).format(deDia(s));
let S;
const HORAS=['10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];
const DIAS=()=>[1,2,3,4,5,6].map(i=>dia(masDias(i))); // días en que se puede reservar
const Datos={modo:'cargando',cuentas:[],compras:[],reservas:[],charlas:[],ajustes:[],alCambiar(){},alFallar(){}};
{
const LIS=['cuentas','compras','reservas','charlas','ajustes'],LK='vestidor-datos-1',cola={},pend={},cl=x=>JSON.parse(JSON.stringify(x));let db=null,base='';
const local=()=>{try{localStorage.setItem(LK,JSON.stringify(Object.fromEntries(LIS.map(k=>[k,Datos[k]]))))}catch{}};
const enCola=(k,id,f)=>{const q=k+'/'+id;pend[q]=(pend[q]||0)+1;return cola[q]=(cola[q]||Promise.resolve()).then(f).catch(()=>Datos.alFallar()).finally(()=>{pend[q]--})};
Datos.pon=(k,d)=>{d=cl(d);const i=Datos[k].findIndex(x=>x.id===d.id);if(i<0)Datos[k].push(d);else Datos[k][i]=d;
  if(!db)return local();const {id,...c}=d;return enCola(k,id,()=>db.collection(base+k).doc(id).set(c))};
Datos.quita=(k,id)=>{Datos[k]=Datos[k].filter(x=>x.id!==id);if(!db)return local();return enCola(k,id,()=>db.collection(base+k).doc(id).delete())};
Datos.iniciar=()=>Datos.listo=(async()=>{
  const c=window.claude;let user=null,d=null;
  if(c?.use)[d,user]=await Promise.all(['db','user'].map(n=>c.use(n).catch(()=>null)));
  const id=user?await user.id():null;
  if(!d||!id){try{const g=JSON.parse(localStorage.getItem(LK));if(g)LIS.forEach(k=>{if(Array.isArray(g[k]))Datos[k]=g[k]})}catch{}Datos.modo='local';return Datos.alCambiar()}
  db=d;base='data/users/'+id+'/lists/';
  await Promise.all(LIS.map(k=>new Promise(ok=>{
    const t=setTimeout(()=>{Datos.modo='lento';Datos.alCambiar();ok()},10000);
    db.collection(base+k).onSnapshot(s=>{
      const quedan=Datos[k].filter(x=>pend[k+'/'+x.id]);
      Datos[k]=[...s.docs.filter(x=>!pend[k+'/'+x.id]).map(x=>({...cl(x.data()),id:x.id})),...quedan];
      if(!s.metadata.fromCache){clearTimeout(t);ok();if(Datos.modo==='lento')Datos.modo='db'}Datos.alCambiar()},
    ()=>{clearTimeout(t);Datos.modo='caida';ok();Datos.alCambiar()});
  })));
  if(Datos.modo==='cargando')Datos.modo='db';Datos.alCambiar();
})();
}
// ---------- cédula: 9 dígitos (física) o DIMEX de 11 o 12
const soloNum=s=>String(s||'').replace(/\D/g,''),cedOk=c=>/^[1-9]\d{8}$/.test(c)||/^[1-9]\d{10,11}$/.test(c);
const verCed=c=>c.length===9?`${c[0]}-${c.slice(1,5)}-${c.slice(5)}`:c,cedCorta=c=>c?'terminada en '+c.slice(-4):'';
const CED_EJ='999999999';
// ---------- términos: se aceptan una vez por cuenta para el asesor, y en cada reserva o envío
const TERM='2026-12-29b',acepto=()=>S.cta?cuenta()?.term?.v===TERM:S.term===TERM;
// ---------- conjuntos: cada prenda recuerda de qué looks viene
const marca=l=>({k:l.nombre+'|'+l.prendas.join(),n:l.nombre,tu:l.tuyas||[]});
const enLook=(i,m)=>{i.lk=[...(i.lk||[]).filter(x=>x.k!==m.k),m]};
function conjuntos(items){const M=new Map(),sueltas=[];for(const i of items){if(!i.lk?.length)sueltas.push(i);for(const l of i.lk||[]){if(!M.has(l.k))M.set(l.k,{n:l.n,tu:l.tu||[],items:[]});M.get(l.k).items.push(i)}}return{L:[...M.values()],sueltas}}
const FRANJAS=['9:00 a 12:00','13:00 a 17:00'],DIASENV=()=>[2,3,4,5,6,7].map(i=>dia(masDias(i)));
function agenda(cta=S.cta||''){ // citas y envíos por venir, el más cercano primero
  const h=dia(new Date()),de=x=>(x.cta||'')===cta;
  return[...Datos.reservas.filter(r=>de(r)&&r.estado<3&&r.dia>=h).map(r=>({t:'cita',dia:r.dia,hora:r.hora,x:r})),...Datos.compras.filter(p=>de(p)&&p.canal==='envio'&&!p.ej&&(!p.entrega||p.entrega.dia>=h)).map(p=>({t:'envio',dia:p.entrega?.dia||'',hora:p.entrega?.hora||'',x:p}))].sort((a,b)=>(a.dia||'9').localeCompare(b.dia||'9')||a.hora.localeCompare(b.hora))}
const verCita=a=>a.t==='cita'?`Cita en el local: ${verDia(a.dia)} a las ${a.hora}`:a.dia?`Envío a tu casa: ${verDia(a.dia)}, de ${a.hora}`:'Envío a tu casa: fecha por confirmar';
const cuenta=()=>S.cta&&Datos.cuentas.find(c=>c.id===S.cta)||null;
const mias=k=>Datos[k].filter(x=>(x.cta||'')===(S.cta||''));
const historial=()=>mias('compras').sort((a,b)=>b.fecha.localeCompare(a.fecha));
const yaTiene=()=>new Set(S.cta?historial().flatMap(c=>c.items.map(i=>i.id)):[]);

const devolvio=()=>new Set(S.cta?historial().flatMap(c=>c.devueltas||[]):[]);

// ---------- descuentos (los porcentajes son una propuesta)
const NIVELES=[[3,10],[2,8],[1,5]]; // años como cliente, descuento
const APELLIDOS=['Rodríguez','Vargas','Jiménez','Mora','Rojas','González','Sánchez','Hernández','Ramírez','Castro','López','Araya'];
const llano=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const promo=()=>{const a=Datos.ajustes.find(x=>x.id==='promo');if(a&&a.apellido)return a; // si el local no fija uno, rota cada semana
  const h=new Date(),lunes=new Date(h.getFullYear(),h.getMonth(),h.getDate()-(h.getDay()+6)%7);return{apellido:APELLIDOS[Math.floor(Math.round(lunes/864e5)/7)%APELLIDOS.length],pct:10,auto:1}};
const anios=c=>{const a=deDia(c.desde),h=new Date();let n=h.getFullYear()-a.getFullYear();if(h<new Date(h.getFullYear(),a.getMonth(),a.getDate()))n--;return Math.max(0,n)};
function beneficio(c=cuenta()){ // el mejor que aplique; no se suman
  if(!c)return null;const o=[],n=anios(c),niv=NIVELES.find(([a])=>n>=a),p=promo();
  if(niv)o.push({pct:niv[1],motivo:`${n} ${n===1?'año':'años'} como cliente`});
  if(p.pct>0&&llano(c.apellido).split(/\s+/).includes(llano(p.apellido)))o.push({pct:p.pct,motivo:`apellido de la semana, ${p.apellido}`});
  return o.sort((a,b)=>b.pct-a.pct)[0]||null;
}
const rebaja=(sub,d)=>d?Math.round(sub*d.pct/100/5)*5:0;

// ---------- recomendaciones: puntúa lo disponible en su talla según compras, devoluciones, fotos y perfil
const BUSCA={tee:/camiseta|t-?shirt/,tank:/tirantes|top deport|tank/,polo:/\bpolo/,camisa:/camisa\b/,blusa:/blusa/,sueter:/sueter|jersey|punto/,hoodie:/hoodie|sudadera|capucha/,chaqueta:/chaqueta|cazadora/,cardigan:/cardigan/,blazer:/blazer|saco\b/,pantalon:/pantalon|jean|chino/,jogger:/jogger|buzo/,leggings:/legging/,short:/short|bermuda/,falda:/falda/,vestido:/vestido/,tenis:/tenis|zapatilla|sneaker/,mocasin:/mocasin/,bota:/\bbot(a|in)/,sandalia:/sandalia/,faja:/faja|cinturon/,gorra:/gorra/,bolso:/bolso|cartera/};
function senales(){const F=S.cta?Fotos.deCuenta().filter(f=>f.lectura&&f.lectura.hay_ropa&&f.usar!==false):[];return{C:S.cta?historial():[],F}}
function recomendar(perfil,n=8){
  const {C,F}=senales(),c=cuenta(),no=new Set(c?.noInteresa||[]),ya=yaTiene(),de=devolvio(),W={[perfil.est||'casual']:1.5},dev={},comp=[...ya].map(i=>PID[i]).filter(Boolean);
  const viejo=f=>(new Date()-deDia(f))/864e5>240?.6:1;
  for(const x of C){for(const i of x.items)for(const e of PID[i.id]?.est||[])W[e]=(W[e]||0)+viejo(x.fecha);for(const i of x.devueltas||[]){const p=PID[i];if(p){dev[p.tipo]=(dev[p.tipo]||0)+1}}}
  for(const f of F)if(f.lectura.estilo)W[f.lectura.estilo]=(W[f.lectura.estilo]||0)+1.5;
  const mx=Math.max(...Object.values(W)),prom=comp.length?comp.reduce((s,p)=>s+p.precio,0)/comp.length:null,prendasF=F.flatMap(f=>f.lectura.prendas),colF=llano(F.flatMap(f=>f.lectura.colores).join(' '));
  const L=CAT.filter(p=>sirve(perfil,p)&&!ya.has(p.id)&&!de.has(p.id)&&!no.has(p.id)).map(p=>{
    const r=[],e=[...p.est].sort((a,b)=>(W[b]||0)-(W[a]||0))[0],pe=p.est.reduce((s,x)=>s+(W[x]||0),0)/p.est.length/mx*2+(W[e]||0)/mx*2;
    r.push([pe,C.length&&W[e]>1.5?`Sigues eligiendo ropa de estilo ${ESTILOS[e].toLowerCase()}`:`Va con tu estilo ${ESTILOS[e].toLowerCase()}`]);
    const pf=prendasF.find(t=>BUSCA[p.tipo]?.test(llano(t)));if(pf)r.push([4.2,`Se parece a algo de tu inspiración: ${pf}`]);
    const pc=llano(p.cn).split(' ')[0];if(colF.includes(pc))r.push([pf?1.6:1.2,`Tiene un color de tus fotos: ${p.cn}`]);
    const par=comp.filter(q=>q.para===p.para&&q.parte!==p.parte&&q.parte!=='extra'&&!(q.o.pat==='denim'&&p.o.pat==='denim')&&q.est.some(x=>p.est.includes(x))).sort((a,b)=>b.est.filter(x=>p.est.includes(x)).length-a.est.filter(x=>p.est.includes(x)).length||azar(a.id+p.id)-azar(b.id+p.id))[0];
    if(par)r.push([3.1+(comp.some(q=>q.parte===p.parte)?0:.9),`Combina con lo que ya compraste: ${par.nombre.toLowerCase()}`]);
    if(prom)r.push([Math.max(0,1-Math.abs(p.precio-prom)/prom)*.7,'']);
    return{id:p.id,p,pts:r.reduce((s,x)=>s+x[0],0)-(dev[p.tipo]||0)*2+azar(p.id)*.3,razones:r.filter(x=>x[1]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])};
  }).sort((a,b)=>b.pts-a.pts);
  const o=[],q={},v={};for(const x of L){if((q[x.p.parte]=(q[x.p.parte]||0)+1)<=Math.ceil(n/4)+1){x.razon=x.razones.find(t=>(v[t]||0)<2)||x.razones[0];v[x.razon]=(v[x.razon]||0)+1;o.push(x)}if(o.length>=n)break}
  return o;
}
const firmaRec=()=>{const {C,F}=senales();return [quien(S.perfil),S.perfil.est,C.map(c=>c.id).sort().join(),F.map(f=>f.id).sort().join()].join('|')};

// ---------- lo que el asesor recuerda de la persona
function contexto(){const c=cuenta();if(!c)return '';const {C,F}=senales(),b=beneficio(c),n=i=>PID[i]?`${PID[i].nombre} (${i})`:i;
  const prev=Datos.charlas.filter(x=>x.cta===c.id&&x.id!==S.ses).sort((a,b)=>b.fecha.localeCompare(a.fecha))[0];
  return `\n\nCLIENTE CON CUENTA\nNombre: ${c.nombre}. Cliente desde ${c.desde}.${b?` Hoy tiene ${b.pct}% de descuento por ${b.motivo} (se aplica solo en la bolsa; los precios del catálogo no lo incluyen).`:''}
Compras anteriores: ${C.length?C.slice(0,12).map(x=>`${x.fecha}: ${x.items.map(i=>n(i.id)).join(', ')||'nada'}${x.devueltas?.length?`; se probó y devolvió ${x.devueltas.map(n).join(', ')}`:''}`).join(' | '):'ninguna todavía'}
Citas y envíos por venir: ${agenda().map(a=>`${verCita(a)} (${a.x.cod}): ${a.x.items.map(i=>PID[i.id].nombre).join(', ')}`).join(' | ')||'ninguno'}
Recuerdos: ${(c.memoria||[]).join(' | ')||'ninguno todavía'}
Inspiración de otras visitas: ${F.filter(f=>f.ses!==S.ses).slice(0,8).map(f=>f.lectura.resumen+(f.nota?` (le gusta: ${f.nota})`:'')).join(' | ')||'ninguna'}
Final de la charla anterior: ${prev?prev.msgs.filter(m=>!m.f).slice(-6).map(m=>(m.r==='u'?'Cliente: ':'Asesor: ')+m.t.slice(0,300)).join(' / '):'no hay'}`}
function bienvenida(c){const C=Datos.compras.filter(x=>x.cta===c.id).sort((a,b)=>b.fecha.localeCompare(a.fecha)),b=beneficio(c),u=C.find(x=>x.items.length),v=c.visitas||1;
  const hola=v<2?`¡Te damos la bienvenida a Vestidor, ${c.nombre}!`:[`¡Hola de nuevo, ${c.nombre}!`,`¡Qué gusto verte otra vez, ${c.nombre}!`,`¡Hola, ${c.nombre}! Aquí seguimos.`][v%3];
  return `${hola}${u?` La última vez te llevaste ${u.items.slice(0,2).map(i=>PID[i.id].nombre.toLowerCase()).join(' y ')}.`:' Desde hoy guardo lo que te gusta y lo que compras para recomendarte mejor.'}${agenda(c.id).length?` Tienes pendiente: ${verCita(agenda(c.id)[0]).replace(/^./,x=>x.toLowerCase())}.`:''}${b?` Hoy tienes ${b.pct}% de descuento por ${b.motivo}.`:''}\n\n${u?'¿Buscamos algo que combine con eso, o empezamos con una idea nueva?':'Cuéntame qué buscas, para qué ocasión y cuánto quieres gastar.'}`}
