// Catálogo de ejemplo. Para cargar el inventario real, reemplaza estas filas.
// para: h hombre, m mujer, n niñas y niños · parte: top, capa, bottom, vestido, zapatos, extra
// id, nombre, para, parte, tipo (dibujo), color, nombre del color, precio en colones, estilos, material, opciones de dibujo
const FILAS = [
['h01','Camiseta básica blanca','h','top','tee','#f4f4f1','blanco',8900,'casual urbano deportivo playa','Algodón peinado'],
['h02','Camiseta de rayas','h','top','tee','#f2f0ea','crudo y azul marino',10900,'casual playa','Algodón',{pat:'rayas',c2:'#22335c'}],
['h03','Camiseta oversize negra','h','top','tee','#26262a','negro',12900,'urbano deportivo','Algodón grueso',{e:4}],
['h04','Polo azul marino','h','top','polo','#243763','azul marino',15900,'casual oficina','Piqué de algodón'],
['h05','Camisa Oxford celeste','h','top','camisa','#a9c8ea','celeste',21900,'oficina elegante casual','Algodón Oxford'],
['h06','Camisa de lino arena','h','top','camisa','#dccbab','arena',23900,'casual playa elegante','Lino y algodón'],
['h07','Camisa de cuadros','h','top','camisa','#a8383b','rojo y negro',19900,'casual urbano','Franela',{pat:'cuadros',c2:'#231a1c'}],
['h08','Hoodie gris jaspe','h','capa','hoodie','#a5a8ad','gris',24900,'urbano deportivo casual','Felpa de algodón'],
['h09','Chaqueta de mezclilla','h','capa','chaqueta','#5479a8','azul mezclilla',34900,'casual urbano','Mezclilla',{pat:'denim'}],
['h10','Blazer azul noche','h','capa','blazer','#232c45','azul noche',49900,'oficina elegante','Mezcla de lana'],
['h11','Jeans rectos índigo','h','bottom','pantalon','#2f4a78','índigo',24900,'casual urbano','Mezclilla',{pat:'denim',fit:'recto',jean:1}],
['h12','Chinos color arena','h','bottom','pantalon','#c7ad82','arena',22900,'casual oficina elegante','Gabardina de algodón',{fit:'slim'}],
['h13','Pantalón de vestir gris','h','bottom','pantalon','#5a5e68','gris oscuro',27900,'oficina elegante','Mezcla de lana',{fit:'slim',raya:1}],
['h14','Joggers negros','h','bottom','jogger','#2a2b30','negro',17900,'deportivo urbano','Felpa'],
['h15','Short de lino oliva','h','bottom','short','#7c7f56','oliva',14900,'playa casual','Lino y algodón'],
['h16','Tenis blancos','h','zapatos','tenis','#f3f3f0','blanco',29900,'casual urbano deportivo','Cuero sintético',{c2:'#9aa7b8'}],
['h17','Mocasines café','h','zapatos','mocasin','#6f4326','café',34900,'oficina elegante','Cuero'],
['h18','Botas tipo Chelsea','h','zapatos','bota','#3a2a22','café oscuro',42900,'casual urbano elegante','Cuero'],
['h19','Sandalias de tiras','h','zapatos','sandalia','#8a5a36','café',16900,'playa','Cuero sintético'],
['h20','Faja de cuero café','h','extra','faja','#6f4326','café',9900,'oficina elegante casual','Cuero'],
['h21','Gorra azul marino','h','extra','gorra','#243763','azul marino',8900,'urbano deportivo playa casual','Algodón'],
['m01','Camiseta blanca entallada','m','top','tee','#f6f5f2','blanco',8900,'casual urbano oficina playa','Algodón y elastano',{fit:1}],
['m02','Blusa satinada vino','m','top','blusa','#7b2237','vino',19900,'elegante oficina','Satín'],
['m03','Camisa blanca amplia','m','top','camisa','#f5f5f3','blanco',21900,'oficina elegante casual','Popelina de algodón',{e:3}],
['m04','Suéter de punto rosado','m','top','sueter','#e8a3b0','rosado',22900,'casual oficina','Punto de algodón'],
['m05','Camiseta de rayas','m','top','tee','#f5f2ec','crudo y rojo',10900,'casual playa','Algodón',{pat:'rayas',c2:'#c0303a'}],
['m06','Top deportivo coral','m','top','tank','#ee6a55','coral',13900,'deportivo playa','Tejido técnico'],
['m07','Cárdigan crudo','m','capa','cardigan','#e9dfcb','crudo',26900,'casual oficina','Punto grueso'],
['m08','Chaqueta de mezclilla corta','m','capa','chaqueta','#7d9fc6','celeste mezclilla',32900,'casual urbano','Mezclilla',{pat:'denim',corta:1}],
['m09','Blazer negro','m','capa','blazer','#26252a','negro',46900,'oficina elegante','Crepé'],
['m10','Jeans de pierna ancha','m','bottom','pantalon','#6288b8','azul claro',26900,'casual urbano','Mezclilla',{pat:'denim',fit:'ancho',jean:1}],
['m11','Pantalón de vestir negro','m','bottom','pantalon','#29282d','negro',24900,'oficina elegante','Crepé',{fit:'recto',raya:1}],
['m12','Falda midi plisada','m','bottom','falda','#b98a52','camel',23900,'oficina elegante casual','Poliéster reciclado',{largo:'midi',plis:1}],
['m13','Leggings negros','m','bottom','leggings','#25262b','negro',15900,'deportivo','Tejido técnico'],
['m14','Short de lino blanco','m','bottom','short','#f1ede3','blanco',14900,'playa casual','Lino y algodón'],
['m15','Vestido midi de flores','m','vestido','vestido','#2f5d8c','azul con flores',32900,'casual playa elegante','Viscosa',{pat:'flores',c2:'#f4c9cf'}],
['m16','Vestido negro recto','m','vestido','vestido','#242329','negro',36900,'elegante oficina','Crepé',{recto:1}],
['m17','Tenis blancos con rosado','m','zapatos','tenis','#f5f4f2','blanco',28900,'casual urbano deportivo','Cuero sintético',{c2:'#e58a9c'}],
['m18','Mocasines negros','m','zapatos','mocasin','#26232a','negro',32900,'oficina elegante','Cuero'],
['m19','Botines camel','m','zapatos','bota','#a06a3a','camel',38900,'casual urbano elegante','Gamuza'],
['m20','Sandalias doradas','m','zapatos','sandalia','#c59b46','dorado',18900,'playa elegante casual','Cuero sintético'],
['m21','Bolso cruzado vino','m','extra','bolso','#7b2237','vino',19900,'casual oficina elegante urbano','Cuero sintético'],
['n01','Camiseta de rayas','n','top','tee','#fff4d6','amarillo y azul',6900,'casual playa','Algodón',{pat:'rayas',c2:'#2f6fc0'}],
['n02','Camiseta roja','n','top','tee','#d8423c','rojo',5900,'casual deportivo','Algodón'],
['n03','Polo celeste','n','top','polo','#8fc0ea','celeste',8900,'casual elegante','Piqué de algodón'],
['n04','Camisa de cuadros','n','top','camisa','#4f7fb8','azul y blanco',10900,'casual elegante','Algodón',{pat:'cuadros',c2:'#ffffff'}],
['n05','Hoodie mostaza','n','capa','hoodie','#e0a52e','mostaza',14900,'casual urbano deportivo','Felpa de algodón'],
['n06','Chaqueta de mezclilla','n','capa','chaqueta','#6a8fbd','azul mezclilla',18900,'casual urbano','Mezclilla',{pat:'denim'}],
['n07','Jeans con elástico','n','bottom','pantalon','#35558a','índigo',12900,'casual urbano elegante','Mezclilla',{pat:'denim',fit:'recto',jean:1}],
['n08','Joggers grises','n','bottom','jogger','#8f949c','gris',9900,'deportivo casual urbano','Felpa'],
['n09','Short azul marino','n','bottom','short','#2b3f6b','azul marino',8900,'casual playa deportivo elegante','Gabardina'],
['n10','Falda de mezclilla','n','bottom','falda','#5c83b6','azul mezclilla',10900,'casual urbano','Mezclilla',{pat:'denim'}],
['n11','Vestido de flores','n','vestido','vestido','#f0b43c','amarillo con flores',14900,'casual elegante playa','Algodón',{pat:'flores',c2:'#ffffff'}],
['n12','Tenis rojos','n','zapatos','tenis','#d2423d','rojo',16900,'casual deportivo urbano','Lona',{c2:'#ffffff'}],
['n13','Tenis blancos','n','zapatos','tenis','#f4f4f2','blanco',16900,'casual elegante deportivo','Cuero sintético',{c2:'#6fa3d8'}],
['n14','Sandalias azules','n','zapatos','sandalia','#2f6fc0','azul',9900,'playa casual','Goma'],
['n15','Gorra verde','n','extra','gorra','#3f8a5b','verde',5900,'casual playa deportivo urbano','Algodón'],
];
const TALLAS = {h:['S','M','L','XL','XXL'], m:['XS','S','M','L','XL'], n:['4','6','8','10','12','14'],
  zh:[39,40,41,42,43,44,45].map(String), zm:[35,36,37,38,39,40,41].map(String), zn:[27,28,29,30,31,32,33,34,35,36].map(String)};
const LETRA = {top:'A',capa:'B',bottom:'C',vestido:'D',zapatos:'E',extra:'F'};
const CAT = FILAS.map((f,i)=>{
  const [id,nombre,para,parte,tipo,color,cn,precio,est,mat,o={}]=f;
  const tallas = parte==='extra'?['Única']:TALLAS[(parte==='zapatos'?'z':'')+para];
  const stock={}; tallas.forEach((t,j)=>stock[t]=[3,4,2,5,0,3,4,1,3,2,4][(i*7+j*3)%11]); // existencias de ejemplo
  if(parte==='extra') stock['Única']=6;
  return {id,nombre,para,parte,tipo,color,cn,precio,est:est.split(' '),mat,o,tallas,stock,lugar:`Pasillo ${{h:1,m:2,n:3}[para]}, percha ${LETRA[parte]}${i%9+1}`};
});
const PID = Object.fromEntries(CAT.map(p=>[p.id,p]));
const PARTES = {top:'Camisetas y camisas',capa:'Chaquetas y abrigos',bottom:'Pantalones y faldas',vestido:'Vestidos',zapatos:'Zapatos',extra:'Accesorios'};
const ESTILOS = {casual:'Casual',oficina:'Oficina',elegante:'Elegante',urbano:'Urbano',deportivo:'Deportivo',playa:'Playa'};
