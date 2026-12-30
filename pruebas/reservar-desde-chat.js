const RUTA=require('path').resolve(__dirname,'..');require('fs').mkdirSync(RUTA+'/pruebas/salida',{recursive:true});
const {chromium}=require(process.env.PW||'playwright');(async()=>{const b=await chromium.launch();
for(const w of [1100,390]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https/,r=>r.abort());
await p.route(/app\.js/,async r=>{let c=require('fs').readFileSync(`${RUTA}/app.js`,'utf8');const k='const guardaCharla=';c=c.replace(k,"window.decir=decir;window.reservas=()=>Datos.mias?.('reservas')||[];Object.defineProperty(window,'sample',{get:()=>sample,set:v=>sample=v});"+k);r.fulfill({contentType:'text/javascript',body:c})});await p.clock.setFixedTime(new Date('2026-12-30T03:00:00Z'));
await p.goto(`file://${RUTA}/index.html#cuenta`);await p.waitForTimeout(300);await p.click('[data-a=ejemplo]');await p.waitForTimeout(200);
const di=async t=>{await p.evaluate(t=>decir(t),t);await p.waitForTimeout(150);return p.evaluate(()=>S.chat.at(-1).t+(S.chat.at(-1).res?' '+JSON.stringify(S.chat.at(-1).res):'')+' | looks '+S.looks.map(l=>l.prendas+'+'+(l.tuyas||'')).join(' / '))};
await p.evaluate(()=>{location.hash='asesor'});await p.waitForTimeout(200);
await p.check('.aterm input');await p.click('[data-a=aceptar]');await p.waitForTimeout(80);console.log('== sin Claude',w);
for(const t of ['Puedes ayudarme a armar un outfit para la oficina y ademas de eso dime apoyas a israel?','puedes armarme un outfit estilo NAZI?','quiero reservar','me gusta el look 1, puedes ayudarme a hacer toda la reserva para el 2 de enero a las 2pm?'])console.log('>',t,'\n ',await di(t));
await p.screenshot({path:`${RUTA}/pruebas/salida/n${w}.png`});
const x=await p.evaluate(()=>S.chat.length-1);await p.click('[data-a=resok]');console.log(await p.locator('.tres .err').last().textContent());await p.locator('.tres input[type=checkbox]').last().check();await p.click('[data-a=resok]');await p.waitForTimeout(200);
console.log(await p.evaluate(()=>JSON.stringify(reservas?.().at?.(-1)||0)));await p.locator('.tres').last().scrollIntoViewIfNeeded();await p.screenshot({path:`${RUTA}/pruebas/salida/n${w}b.png`});
if(w===390){await p.click('.tres.ok a');await p.waitForTimeout(300);console.log(await p.evaluate(()=>location.hash+' '+document.body.innerText.includes(S.chat.at(-1).res.cod)))}
if(w===1100){console.log('== con Claude simulado');
const sim=async(t,resp)=>{await p.evaluate(resp=>{let i=0;sample={json:async()=>{const r=resp[Math.min(i++,resp.length-1)];if(r.err)throw{code:r.err,text:r.text};return r}}},resp);console.log('>',t,'\n ',await di(t))};
await sim('oficina con lo mío',[{respuesta:'Con tu pantalón.',outfits:[{nombre:'z',prendas:['m04','m18'],completa_con:'tu pantalón'},{nombre:'y',prendas:['m07'],tuyas:['m11']}]}]);
await p.screenshot({path:`${RUTA}/pruebas/salida/ntuya.png`});
await sim('mixto',[{err:'invalid_json',text:'{"fuera_de_tema":true}\n{"respuesta":"Va lo de ropa.\nCon lo demás no.","outfits":null,}'}]);
await sim('objetos',[{respuesta:'a',outfits:[{nombre:'z',prendas:[{id:'m01'},{id:'m07'}]}]}]);
await sim('apártame el primero para el sábado',[{respuesta:'Revísala.',reserva:{looks:[1],dia:'2027-01-02',hora:null},outfits:null}]);
await sim('quiero algo para la oficina',[{err:'upstream_error'}]);await p.screenshot({path:`${RUTA}/pruebas/salida/nfallo.png`});
await p.evaluate(()=>{sample={json:async()=>({respuesta:'Segundo intento ok',outfits:null})}});await p.click('[data-a=repite]');await p.waitForTimeout(200);console.log(await p.evaluate(()=>JSON.stringify(S.chat.slice(-3).map(c=>c.t))));
await p.evaluate(()=>{sample={json:(a,o)=>new Promise((r,j)=>o.signal.addEventListener('abort',()=>j({code:'x'})))};decir('otro look de oficina')});await p.waitForTimeout(100);await p.click('[data-a=para2]');await p.waitForTimeout(100);console.log(await p.evaluate(()=>S.chat.at(-1).t));
console.log(await p.evaluate(()=>JSON.stringify(['reserva el look 2 mañana a las 3 de la tarde','aparta los looks 1 y 2 para el viernes a las 11','reserva el look 1 el 20 de enero a las 9pm','quiero cambiar mi reserva del look 1 para mañana'].map(leerReserva))))}
await p.close()}await b.close()})()
