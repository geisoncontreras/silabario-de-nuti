"use strict";
// Con quién se juega. Los premios, las gorras y las letras son los mismos para los dos.
// lista:false esconde a un personaje hasta que estén sus dibujos (se hacen con herramientas/personaje.py).
// Al activarlo: poner su nombre, pasar lista a true y crear la voz de las frases de FRASES_PERSONAJE (herramientas/voz/frases.cjs).
const PERSONAJES=[
 {id:'nuti',n:'Nuti',img:'img/nuti2-',lista:true},
 // ella gana peinados en vez de gorras: [archivo, estrellas que pedía antes, color, cómo se dice, puesto en nina-caritas.webp]
 {id:'nina',n:'Nina',img:'img/nina-',lista:true,alto:480,aguda:1.24,caritas:'img/nina-caritas.webp',gana:'¡Ganaste un peinado nuevo!',premios:[
  ['tomates',0,'#8a45c8','los tomates',0],['coletas',3,'#8a45c8','las coletas',1],['mono',12,'#8a45c8','el moño grande',3],['cola',21,'#8a45c8','la cola alta',4],
  ['flores',30,'#8a45c8','la corona de flores',2],['trenzas',39,'#8a45c8','las trenzas con flores',7],['cintillo',45,'#8a45c8','el cintillo',6],['coletas2',48,'#8a45c8','las coletas largas',5]]}];
const elegibles=()=>PERSONAJES.filter(p=>p.lista);
if(!elegibles().some(p=>p.id===save.quien))delete save.quien;
const quien=()=>PERSONAJES.find(p=>p.id===save.quien)||PERSONAJES[0];
const premios=()=>quien().premios||GORRAS;
// lo que lleva puesto: Nuti su gorra (save.cap), ella su peinado (save.pelo)
const puesto=(p=quien())=>p.premios?save.pelo|0:save.cap;
if(!(save.pelo>=0&&save.pelo<8))save.pelo=0;
function ponte(i){if(quien().premios)save.pelo=i;else save.cap=i;sueltaHojas(i);cap(i)}
// los moños y las flores de ella cambian de color: [nombre, estrellas, color con que se pinta, color del texto]
const COLORES=[['morado',0,null,'#8a45c8'],['rosado',6,'#ff62a8','#d63a86'],['celeste',15,'#5cb0ff','#2c7fd0'],['amarillo',24,'#ffcd3c','#a87400'],['rojo',33,'#ee3e46','#d02a34']];
// los vestidos se ganan de a uno, con las estrellas de esta lista (mismo orden de colores)
const VESTIDOS=[9,18,27,36,42],tieneVestido=(i=0)=>!!quien().premios&&ganado('v'+i);
// Lo ganado por cada personaje (save.gan): g gorra o peinado, c color, v vestido. El número 0 de gorras, peinados y colores viene de regalo.
// Antes se ganaban con estrellas: quien ya los tenía los conserva.
if(!save.gan){save.gan={};for(const p of PERSONAJES)save.gan[p.id]=[...(p.premios||GORRAS).map((q,i)=>['g'+i,q[1]]),...(p.premios?[...COLORES.map((q,i)=>['c'+i,q[1]]),...VESTIDOS.map((e,i)=>['v'+i,e])]:[])].filter(q=>q[1]&&q[1]<=save.stars).map(q=>q[0])}
const ganado=(id,p=quien())=>id==='g0'||id==='c0'||(save.gan[p.id]||[]).includes(id);
if(!ganado('g'+save.cap,PERSONAJES[0]))save.cap=0;if(!ganado('g'+save.pelo,PERSONAJES[1]))save.pelo=0;
// lo que falta ganar lleva una cajita: viene en una sorpresa
const sorpresita=(a,b,r)=>caja(a+r*.5,b+r*.95,r*.0042,0,0);
if(!(COLORES[save.color]&&ganado('c'+save.color,PERSONAJES[1])))save.color=0;
// los trajes con `solo` son de Nuti y el vestido es de ella
const puedeUsar=id=>id==='vestido'?tieneVestido():(g=>!g||!g.solo||g.solo===quien().id)(REGALOS.find(g=>g.id===id));
// pinta moños y flores: usa una hoja en grises que trae solo esas partes. Guarda los últimos cuadros para no repetir el trabajo
const pintados=new Map(),grises={};
if(!ganado('v'+save.tela,PERSONAJES[1]))save.tela=0;
function pinta(m,a,b,w,h,p,q,pw,ph){tinta(m.src.replace('.webp','-tinte.webp'),COLORES[save.color][2],a,b,w,h,p,q,pw,ph);if(m.vestido)tinta(m.src.replace('.webp','-tela.webp'),COLORES[save.tela][2],a,b,w,h,p,q,pw,ph)}
function tinta(src,c,a,b,w,h,p,q,pw,ph){if(!c)return;let m=grises[src];if(!m){m=grises[src]=new Image();m.src=src}if(!ok(m))return;const k=src+a+','+b+c;let z=pintados.get(k);
 if(!z){if(pintados.size>=34){const v=pintados.keys().next().value;z=pintados.get(v);pintados.delete(v)}else z=document.createElement('canvas');z.width=w;z.height=h;const g=z.getContext('2d');g.drawImage(m,a,b,w,h,0,0,w,h);g.globalCompositeOperation='multiply';g.fillStyle=c;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';g.drawImage(m,a,b,w,h,0,0,w,h)}
 else pintados.delete(k);pintados.set(k,z);x.drawImage(z,p,q,pw,ph)}
let caras=null;function carita(i){if(!caras){caras=new Image();caras.src=quien().caritas}if(!ok(caras))return;const n=premios()[i][4]*150;x.drawImage(caras,n,0,150,150,-41,-43,82,82);pinta(caras,n,0,150,150,-41,-43,82,82)}
['po1','po2','po3'].forEach((n,i)=>IDX[n]=49+i);for(let i=0;i<21;i++)IDX['v'+i]=i;
const hojas={};
// hoja de movimientos de un personaje con una gorra; se cargan solo cuando hacen falta
function hojaDe(p,i){const k=p.id+i;if(!hojas[k]){const m=new Image();m.src=p.img+(p.premios||GORRAS)[i][0]+'.webp';m.alto=p.alto;hojas[k]=m}return hojas[k]}
// los disfraces de Nuti vienen en la hoja de amigos; ella los tiene en su propia hoja
const trajes=new Image();['su1','su2','su3','as1','as2','as3'].forEach((n,i)=>AM[n]=i);trajes.src='img/trajes.webp';
// hojas completas de un traje (herramientas/traje_hoja.py): los cuadros que ya están; lo que falte usa las 3 poses de TRAJES
const HOJA_TRAJE={superheroe:'j1 j2 j3 j4 j5 j6 c1 c2 c3 c4 c5 c6 t1 t2 t3 t4 t5 t6 p1 p2 p3 p4 p5 p6 k1 k2 k3 k4'};const deTraje={};
function cuadroTraje(p){const id=save.traje,l=HOJA_TRAJE[id];if(!l||quien().premios||!puedeUsar(id))return null;let h=deTraje[id];if(!h){h=deTraje[id]={i:{},m:new Image()};l.split(' ').forEach((n,i)=>h.i[n]=i);h.m.src='img/traje-'+id+'.webp'}const i=h.i[p]??h.i[(p||'t1').slice(0,2)];return i===undefined||!ok(h.m)?null:{m:h.m,i}}
function dibCuadro(q,a,b,h,o){const s=h/340;x.save();x.translate(a,b);x.rotate(o.rot||0);x.scale(s*(o.sx||1),s*(o.sy||1));x.drawImage(q.m,q.i%6*CW,Math.floor(q.i/6)*CH,CW,CH,-AX,-AY,CW,CH);x.restore()}
function hojaTrajes(id){const p=quien();if(!p.premios)return id==='superheroe'||id==='astronauta'?trajes:amigos;return sheet()}
// con vestido: una hoja por peinado, de 21 cuadros; los moños y la tela se pintan aparte. Orden de los cuadros en vestido.py
let ultVestido=null;const vestidas={};
function hojaVestido(){const n=premios()[puesto()][0];if(!vestidas[n]){const m=new Image();m.alto=480;m.vestido=1;m.src='img/nina-'+n+'-vestido.webp';vestidas[n]=m;for(const z of['-tinte','-tela']){const g=m.src.replace('.webp',z+'.webp');if(!grises[g]){grises[g]=new Image();grises[g].src=g}}}
 const m=vestidas[n];if(ok(m)&&m!==ultVestido){ultVestido=m;for(const k in vestidas)if(k!==n){for(const z of['-tinte','-tela'])delete grises[vestidas[k].src.replace('.webp',z+'.webp')];delete vestidas[k]}}return ultVestido||m}
// qué cuadro con vestido le toca a cada pose
const CON_VESTIDO={t1:0,t2:10,t3:11,t4:12,t5:13,t6:14,j1:7,j2:7,j3:8,j4:8,j5:9,j6:9,c1:7,c2:7,c3:8,c4:8,c5:9,c6:3,p1:0,p2:5,p3:0,p4:1,p5:4,p6:4,s1:1,s2:1,w7:0,w8:4,k1:4,k2:4,k3:4,k4:4,f1:15,e1:16,b1:17,f2:18,e2:19,b2:20};
const conVestido=()=>save.traje==='vestido'&&tieneVestido()&&ok(hojaVestido());
const reverencia=d=>d<.25||d>1.15?5:6;
function vestida(p,a,b,h,o){if(save.traje!=='vestido'||!tieneVestido())return false;p=p||'t1';let i=CON_VESTIDO[p]??CON_VESTIDO[p.slice(0,2)];const m=hojaVestido();if(i===undefined||!ok(m))return false;
 if(mode==='end'&&N.mode==='set'){const d=(t-N.since)%5;if(d<1.4)i=reverencia(d)}if(N.mode==='walk')b-=Math.abs(Math.sin((t-N.since)*9))*9;dibujaPose(m,'v'+i,a,b,h,o);return true}
// deja en memoria solo la hoja en uso y la que viene
function sueltaHojas(i){const q=quien().id;for(const k in hojas)if(k!==q+i&&hojas[k]!==last){delete grises[hojas[k].src.replace('.webp','-tinte.webp')];delete hojas[k]}}
// ---------- pantalla para elegir ----------
const Quien={sigue:null,tocado:null,desde:0};
function elegirQuien(sigue){limpia();mode='quien';startBank=-2000;N.x=-900;Quien.sigue=sigue;Quien.tocado=null;elegibles().forEach(p=>hojaDe(p,puesto(p)));bubble=null;say('¿Con quién quieres jugar?')}
const irQuien=()=>cambia(()=>elegirQuien(menu));
function lugarQuien(i){const n=elegibles().length,po=mode==='title',w=port?Math.min(326,(W-40)/n-16):Math.min(350,W*.32),h=port?Math.min(560,H*.42):po?384:440,g=port?20:Math.min(90,W*.06);return{x:W/2+(i-(n-1)/2)*(w+g),y:port?H*.56:po?418:H*.575,w,h}}
async function escoge(p){if(Quien.tocado)return;Quien.tocado=p.id;Quien.desde=t;save.quien=p.id;mem.set(save);const q=lugarQuien(elegibles().indexOf(p));snd('bien');burst(q.x,q.y-80,50);say('¡'+p.n+'!');await wait(1.5);const m=hojaDe(p,puesto(p));if(!ok(m))await new Promise(r=>{m.onload=m.onerror=r;setTimeout(r,4000)});const f=Quien.sigue;cambia(()=>{last=null;sueltaHojas(puesto());f()})}
const toques=PERSONAJES.map(p=>()=>escoge(p));
function dibujaQuien(){const po=mode==='title';if(!po)txt('¿Con quién quieres jugar?',W/2,port?H*.21:92,port?52:Math.min(64,W*.052),'#ffd23c','#5b2a9d',16);
 elegibles().forEach((p,i)=>{const q=lugarQuien(i),si=Quien.tocado===p.id,no=Quien.tocado&&!si,col=['#2c8cec','#e0489a'][i%2],ul=po&&!Quien.tocado&&save.quien===p.id,k=(po?back(cl(titleK*1.3-i*.25)):1)*(si?1+.05*back((t-Quien.desde)/.35):no?.94:ul?1.02+Math.sin(t*4)*.012:1+Math.sin(t*2+i*2)*.008),alto=Math.min(q.h*(po?.63:.68),q.w*.92);x.save();x.globalAlpha=no?.55:1;x.translate(q.x,q.y);x.scale(k,k);x.save();soft(20,9);rr(-q.w/2,-q.h/2,q.w,q.h,44);x.fillStyle='#fffdf0';x.fill();x.restore();x.lineWidth=si||ul?12:8;x.strokeStyle=si||ul?'#ffd23c':col;rr(-q.w/2+4,-q.h/2+4,q.w-8,q.h-8,40);x.stroke();
  const pie=q.h/2-(p.n?104:50),f=si?partyF(t-Quien.desde):null,m=hojaDe(p,puesto(p));x.fillStyle='rgba(30,60,10,.16)';x.beginPath();x.ellipse(0,pie,alto*.27,9,0,0,T);x.fill();
  if(ok(m))dibujaPose(m,f?f[0]:Math.floor(t*.5+i)%4===1?(t%.5<.25?'s1':'s2'):'t1',0,pie-(f?f[1]*34:0),alto);
  if(p.n){x.save();rr(-q.w*.36,q.h/2-86,q.w*.72,62,31);x.fillStyle=col;x.fill();x.restore();cabe(p.n,0,q.h/2-53,44,q.w*.62,'#fff')}x.restore();
  if(!Quien.tocado)hit(q.x-q.w/2,q.y-q.h/2,q.w,q.h,toques[PERSONAJES.indexOf(p)])})}
// botón del menú con la cara del personaje elegido
function botonQuien(){if(elegibles().length<2)return;const a=port?330:W-240,b=60,m=sheet();x.save();soft(12,4);x.beginPath();x.arc(a,b,36,0,T);x.fillStyle='#fff';x.fill();x.restore();if(m){x.save();x.beginPath();x.arc(a,b,33,0,T);x.clip();dibujaPose(m,'t1',a-3,b+92,130);x.restore()}x.lineWidth=5;x.strokeStyle='#e0489a';x.beginPath();x.arc(a,b,35,0,T);x.stroke();hit(a-42,18,84,84,irQuien)}

// ---------- tocador: peinado y color ----------
function tocador(){limpia();mode='tocador';startBank=-2000;N.x=-900;Toca.at=-9;say('Elige tu peinado')}
const Toca={at:-9},irTocador=()=>cambia(tocador);
function cambiaLook(f){f();mem.set(save);snd('plop',1.2);Toca.at=t;const q=lugarElla();burst(q.x,q.y-q.h*.7,18)}
const lugarElla=()=>port?{x:W/2,y:H*.47,h:Math.min(430,H*.3)}:{x:W*.23,y:H-110,h:430};
const ponePelo=premiosDe=>premiosDe.map((_,i)=>()=>cambiaLook(()=>ponte(i))),peloToques=ponePelo(PERSONAJES[1].premios),colorToques=COLORES.map((_,i)=>()=>cambiaLook(()=>save.color=i)),telaToques=COLORES.map((_,i)=>()=>{cambiaLook(()=>{save.tela=i;save.traje='vestido'});say('¡Mira mi vestido!')}),sinTela=()=>cambiaLook(()=>save.traje=null);
function vestidito(c){x.fillStyle=c;x.beginPath();x.moveTo(-15,-28);x.lineTo(-9,-28);x.lineTo(-7,-20);x.lineTo(7,-20);x.lineTo(9,-28);x.lineTo(15,-28);x.lineTo(12,-4);x.lineTo(27,24);x.quadraticCurveTo(0,33,-27,24);x.lineTo(-12,-4);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.85)';for(const [a,b] of [[-13,17],[0,8],[13,18],[0,23],[-3,-11]]){x.beginPath();x.arc(a,b,2.6,0,T);x.fill()}x.fillStyle='rgba(0,0,0,.12)';x.fillRect(-13,-6,26,3)}
function monito(c){x.fillStyle=c;for(const k of[-1,1]){x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(k*12,-24,k*32,-18);x.quadraticCurveTo(k*38,0,k*32,18);x.quadraticCurveTo(k*12,24,0,0);x.fill()}x.beginPath();x.ellipse(0,0,8,10,0,0,T);x.fill();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(-2,-3,3,4,0,0,T);x.fill()}
function dibujaTocador(){const e=lugarElla(),d=t-Toca.at,f=d<1.4?partyF(d):null,ves=save.traje==='vestido'&&tieneVestido()&&ok(hojaVestido()),m=ves?hojaVestido():sheet();x.fillStyle='rgba(30,60,10,.2)';x.beginPath();x.ellipse(e.x,e.y,e.h*.25,10,0,0,T);x.fill();
 if(m)dibujaPose(m,ves?'v'+(d<1.4?reverencia(d):d<2.4?3:sonando?CON_VESTIDO[formaBoca().slice(0,2)]??0:t%6<1.4?1:t%6<3?4:0):f?f[0]:t%6<1.2?(t%.5<.25?'s1':'s2'):'t1',e.x,e.y-(f&&!ves?f[1]*40:0),e.h);
 const cx=port?W/2:W*.68,an=port?W-40:Math.min(660,W*.58),g=an/4,r=Math.min(g*.44,port?74:66),r1=Math.min(44,an/6*.43),y0=port?Math.min(H*.56,H-r*4.4-r1*4.9):172;txt('Elige tu peinado',cx,port?H*.105:66,port?60:Math.min(52,W*.045),'#ffd23c','#5b2a9d',15);
 premios().forEach((q,i)=>{const on=ganado('g'+i),a=cx+(i%4-1.5)*g,b=y0+Math.floor(i/4)*(r*2.26);capIcon(a,b,r,i,on,puesto()===i);if(on)hit(a-r,b-r,2*r,2*r,peloToques[i])});
 const y1=y0+r*3.42+r1+14,y2=y1+r1*2.3;fichas(cx,y1,r1,an/6,save.color,monito,colorToques,true);
 fichas(cx,y2,r1,an/6,ves?save.tela:-1,vestidito,telaToques);
 if(tieneVestido()){const a=cx-2.5*an/6;redonda(a,y2,r1,true,!ves);x.save();x.translate(a,y2);x.strokeStyle='#b9a9cf';x.lineWidth=7;x.lineCap='round';x.beginPath();x.arc(0,0,17,0,T);x.moveTo(-12,12);x.lineTo(12,-12);x.stroke();x.restore();hit(a-r1,y2-r1,2*r1,2*r1,sinTela)}}
function redonda(a,b,r,on,sel){x.save();soft(8,4);x.beginPath();x.arc(a,b,r,0,T);x.fillStyle=on?'#fff':'rgba(255,255,255,.72)';x.fill();x.restore();if(sel){x.lineWidth=6;x.strokeStyle='#ffd23c';x.beginPath();x.arc(a,b,r,0,T);x.stroke()}}
function fichas(cx,y,r,g,sel,dib,toca){COLORES.forEach((c,i)=>{const v=dib===vestidito,on=ganado((v?'v':'c')+i);if(v&&!on&&i&&!ganado('v'+(i-1)))return;const a=cx+(i-(v?1.5:2))*g;redonda(a,y,r,on,sel===i);x.save();x.translate(a,y);x.scale(r/46,r/46);x.globalAlpha=on?1:.35;dib(c[2]||'#a05ad8');x.restore();if(!on)sorpresita(a,y,r);else hit(a-r,y-r,2*r,2*r,toca[i])})}
function botonTocador(){if(!quien().premios)return;const a=port?420:W-330,b=60;x.save();soft(12,4);x.beginPath();x.arc(a,b,36,0,T);x.fillStyle='#fff';x.fill();x.restore();x.save();x.translate(a,b);x.scale(.8,.8);x.rotate(Math.sin(t*3)*.06);monito(COLORES[save.color|0][2]||'#a05ad8');x.restore();hit(a-42,18,84,84,irTocador)}
