const RUTA=require('path').resolve(__dirname,'..');require('fs').mkdirSync(RUTA+'/pruebas/salida',{recursive:true});
const {chromium}=require(process.env.PW||'playwright');const fs=require('fs');(async()=>{
const b=await chromium.launch();const c=await b.newContext({viewport:{width:1280,height:860}});const p=await c.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));
await c.route(/^https/,r=>r.request().url().includes('qrcode')?r.fulfill({contentType:'text/javascript',body:fs.readFileSync(`${RUTA}/node_modules/qrcode-generator/qrcode.js`)}):r.abort());
const U=`file://${RUTA}/index.html`;const s=n=>p.screenshot({path:`${RUTA}/pruebas/salida/${n}.png`});
const over=async n=>{const w=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(w>0)console.log('OVERFLOW',n,w)};
await p.goto(U);await s('1');
await p.click('nav a[href="#asesor"]');await s('2');
await p.check('.aterm input');await p.click('[data-a=aceptar]');await p.waitForTimeout(80);await p.fill('#c-t','Soy mujer, mido 1,63, peso 58 kg, presupuesto 90 mil, para la oficina');await p.click('#env');await p.waitForTimeout(200);await p.click('[data-v=avatar]');await s('3');
console.log(await p.textContent('.msgs p:last-child'));
for(const t of ['Más barato','Es para mi hija, mide 128 cm','tengo ₡20.000','hombre 1.85 95 kg elegante con 200 mil sin chaqueta']){await p.fill('#c-t',t);await p.click('#env');await p.waitForTimeout(100);console.log(t,'=>',await p.textContent('.msgs p:last-child'))}
await s('4');await p.click('[data-a=cambiar]');await p.click('[data-a=pon]');
await p.click('[data-a=todos]');await p.click('nav a[href="#bolsa"]');
await p.check('#r-ok');await p.click('[data-a=reservar]');console.log(await p.textContent('#err'));
await p.fill('#r-nom','Ana <b>P</b>');await p.click('[data-a=hora] >> nth=3');await s('5');await p.click('[data-a=reservar]');await p.waitForSelector('.ticket');await s('6');
const cod=await p.textContent('.qr b');await p.click('nav a[href="#local"]');await p.fill('#l-cod',cod.toLowerCase());await p.keyboard.press('Enter');
let n=await p.locator('[data-c=listo]').count();for(let i=0;i<n;i++)await p.click('#k-'+i);await s('7');
await p.click('[data-a=locker]:not([disabled]) >> nth=4');await p.click('[data-a=entregar]');
for(let i=0;i<n;i++)await p.click(`[data-a=dec][data-x="${i}"][data-v=${i%2?'no':'si'}]`);await s('8');await p.click('[data-a=cerrarv]');
await p.click('nav a[href="#reserva"]');console.log((await p.textContent('.ticket .d')).slice(0,300));
await p.reload();console.log('persist',await p.locator('.ticket').count());
await p.setViewportSize({width:375,height:800});
for(const h of ['tienda','asesor','bolsa','reserva','local']){await p.goto(U+'#'+h);await p.waitForTimeout(80);await over(h);await p.screenshot({path:`${RUTA}/pruebas/salida/m-${h}.png`,fullPage:h!=='tienda'})}
// Claude simulado: primera respuesta con errores, segunda correcta
const p2=await c.newPage();p2.on('pageerror',e=>console.log('ERR2',e.message));await p2.addInitScript(()=>{let n=0;window.claude={use:async k=>k!=='sample'?null:Object.assign(()=>{}, {json:async q=>{window.Q=q;n++;return n===1?{respuesta:'x',perfil:{para:'m',H:165,W:60,pres:80000},outfits:[{nombre:'Malo',prendas:['zz','h01']}]}:{respuesta:'Aquí va <img src=x>',regla:'r',perfil:{},outfits:[{nombre:'Bueno',estilo:'Oficina',por_que:'p',prendas:['m01','m11','m18'],completa_con:'reloj'}]}}})}});
await p2.goto(U+'#asesor');await p2.waitForTimeout(100);await p2.fill('#c-t','hola');await p2.click('#env');await p2.waitForTimeout(300);
console.log('CLAUDE',await p2.textContent('#modo'),await p2.textContent('.msgs p:last-child'),await p2.locator('.look h3').allTextContents(),(await p2.evaluate(()=>Q)).slice(-420));
await p2.emulateMedia({colorScheme:'dark'});await p2.setViewportSize({width:720,height:900});await p2.screenshot({path:`${RUTA}/pruebas/salida/9.png`});
await b.close()})()
