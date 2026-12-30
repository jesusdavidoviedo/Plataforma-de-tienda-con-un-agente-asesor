// Ejecuta todas las pruebas y falla si alguna termina mal o la página lanza un error.
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');let mal=0;
fs.mkdirSync(path.join(__dirname,'salida'),{recursive:true});fs.copyFileSync(path.join(__dirname,'recursos/ins.jpg'),path.join(__dirname,'salida/ins.jpg'));
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.js')&&f!=='todas.js')){
  const r=spawnSync(process.execPath,[path.join(__dirname,f)],{encoding:'utf8',timeout:120000}),t=(r.stdout||'')+(r.stderr||''),ok=r.status===0&&!/^ERR |^DESBORDE/m.test(t);
  fs.writeFileSync(path.join(__dirname,'salida',f.replace('.js','.log')),t);console.log(ok?'bien ':'FALLA',f);if(!ok)mal++;
}
process.exit(mal?1:0);
