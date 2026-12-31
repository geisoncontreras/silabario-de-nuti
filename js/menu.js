"use strict";
// Escenas compartidas: transición, introducción, menú y premio final.
const JUEGOS=[
 {id:'aprende',n:'Vocales y sílabas',c:'#ef5b5b',ir:()=>repaso()},
 {id:'rio',n:'Cruza el río',c:'#2c8cec',ir:()=>rio()},
 {id:'palabra',n:'Arma la palabra',c:'#7a35c9',ir:()=>jugar(Palabra)},
 {id:'descubre',n:'Descubre palabras',c:'#e0489a',ir:()=>jugar(Descubre)},
 {id:'pesca',n:'Pesca sílabas',c:'#1aa6a6',ir:()=>jugar(Pesca)},
 {id:'escribe',get n(){return'Escribe la '+LT.M},c:'#f0891f',ir:()=>jugar(Escribe)},
 {id:'canasta',get n(){return LT.la?'La canasta':'La canasta de la '+LT.M},c:'#3ab046',ir:()=>jugar(Canasta)},
 {id:'encuentra',n:'Encuentra',c:'#d9534f',ir:()=>jugar(Encuentra)},
 {id:'sopa',n:'Sopa de letras',c:'#3f7fd9',ir:()=>jugar(Sopa)}];
let irisT=null,saludado=false,ultimo=-1;
// deja el escenario en blanco antes de cada escena
function limpia(){run++;jobs=[];oros=[];porFestejar=null;lluvia=-9;voc=[];letra=null;tarjeta=-9;cartaDe=null;accept=false;bubble=null;stones=[];under=prev=null;endBank=null;startBank=0;parts=[];fly=[];panelK=0;titleK=0;got=0;talkUntil=0;mini=null;
 N.h=0;N.air=false;N.rot=0;N.sx=N.sy=1;N.mode='idle';N.pose='t1';const b=base();N.x=b.x;N.y=b.y-10}
function cambia(f){if(irisT)return;irisT={s:t,f,hecho:false};snd('plop',.7)}
function iris(){if(!irisT)return;const l=t-irisT.s;let k=1-cl(l/.32);if(l>=.32){if(!irisT.hecho){irisT.hecho=true;irisT.s=t-.32;try{syn&&syn.cancel()}catch{}hab++;busy=sonando=false;irisT.f()}k=cl((l-.4)/.35);if(l>.75){irisT=null;return}}const M=Math.hypot(W,H)/2+10;x.beginPath();x.rect(0,0,W,H);x.arc(W/2,H/2,M*io(k),0,T,true);x.fillStyle='#5b2a9d';x.fill()}
function homeBtn(){x.save();soft(12,4);x.beginPath();x.arc(150,60,36,0,T);x.fillStyle='rgba(255,255,255,.93)';x.fill();x.restore();x.fillStyle='#4a3a63';x.beginPath();x.moveTo(150,40);x.lineTo(171,59);x.lineTo(165,59);x.lineTo(165,77);x.lineTo(155,77);x.lineTo(155,65);x.lineTo(145,65);x.lineTo(145,77);x.lineTo(135,77);x.lineTo(135,59);x.lineTo(129,59);x.closePath();x.fill();hit(108,18,84,84,()=>cambia(menu))}
// ---------- introducción ----------
async function hola(){if(saludado){cambia(menu);return}saludado=true;limpia();mode='hola';N.pose='t1';await show(['t1w7','w7','w7w8','w8','w8c1'],.05);N.mode='set';N.pose='s2';tw(1.9,k=>N.rot=Math.sin(k*T*2.5)*.05).then(()=>N.rot=0);bubble={a:'¡Hola! Soy '+quien().n,s:'',z:'',at:t};say('¡Hola! Soy '+quien().n+'.');burst(N.x,N.y-320,30);snd('bien');await voice(1.95);await show(['c1','w8c1','w8','w7','t1w7'],.06);N.mode='idle';
 tarjeta=t;snd('plop',.8);bubble={a:'Hoy aprenderemos '+seEscribe(LT),s:'',z:'',at:t};say('Hoy aprenderemos '+seLlama(LT)+'.');N.mode='idle';await voice(2.3);tarjeta=-9;if(juegos().some(j=>save.hechos[j.id])){bubble={a:'¿A qué jugamos?',s:'',z:'',at:t};say('¿A qué jugamos?');N.mode='set';N.pose='p5';await voice(1.5)}cambia(empieza)}
// ---------- menú ----------
let menuEn=0,yendo=false;
const recomendado=()=>{const i=juegos().findIndex(j=>!save.hechos[j.id]);return i<0?(ultimo+1)%juegos().length:i};
// los juegos de cada letra se abren en orden: se puede entrar al primero que falta y a todos los ya jugados
function libre(i){return!!save.hechos[juegos()[i].id]||i===recomendado()||juegos().every(j=>save.hechos[j.id])}
// si en esta letra todavía no se juega nada, se entra directo a las vocales
const empieza=()=>{if(juegos().some(j=>save.hechos[j.id]))menu();else{ultimo=0;juegos()[0].ir()}};
let negado=null;
function primeroEste(i){negado={i,s:t};snd('plop',.7);say('¡Primero juega este!')}
function est(i){if(port){const f=Math.floor(i/3),c=f%2?2-i%3:i%3;return{x:130+c*230,y:H*(.315+f*.2)+(c===1?H*.028:0),r:H<1200?70:80}}return{x:L(W*.07,W*.93,i/(juegos().length-1)),y:i%2?H*.67:H*.422,r:Math.min(78,W*.053)}}
function ponMenu(){const e=est(menuEn);N.x=e.x;N.y=e.y-e.r+14;N.h=port?H<1200?130:165:160}
async function menu(){if(Nov.q==='listo'&&NutiApp.aplica){Nov.q='aplicando';limpia();mode='load';NutiApp.aplica(true);return}limpia();mode='menu';yendo=false;const mio=run;menuEn=ultimo<0?0:ultimo;ponMenu();const r=recomendado();if(r!==menuEn){await wait(.8);if(yendo||run!==mio)return;const e=est(r);menuEn=r;await hop(()=>[est(r).x,est(r).y-est(r).r+14],0,130);squash();snd('paso');N.mode='idle'}}
async function irA(i){if(yendo||irisT)return;if(!libre(i)){primeroEste(i);return}yendo=true;audio();run++;jobs=[];N.air=false;N.rot=0;N.sx=N.sy=1;const jg=juegos()[i];say(jg.n);const e=est(i);if(menuEn!==i||Math.abs(N.x-e.x)>4){menuEn=i;await hop(e.x,e.y-e.r+14,130);squash()}N.mode='set';N.pose='p6';snd('bien');await voice(.45);ultimo=i;cambia(jg.ir)}
function icono(id,a,b,r){x.save();x.translate(a,b);x.scale(r/84,r/84);
 if(id==='aprende'){txt('a e i',0,-20,46,'#fff','rgba(60,35,95,.6)',9);cabe(SILABAS[0],0,30,58,92,'#ffe36b','rgba(60,35,95,.7)',10)}
 else if(id==='rio'){x.scale(.52,.52);stone({x:0,y:0,k:1,s:SILABAS[1]})}
 else if(id==='palabra'){ficha(SILABAS[0],-31,2,60,-.08,'#ffb52e');ficha(SILABAS[0],33,0,60,.08,'#ff6fa5')}
 else if(id==='descubre'){ficha(SILABAS[1],-30,16,58,-.1,'#2c8cec');ficha(SILABAS[1],32,16,58,.1,'#f2a516');star(0,-38,17,Math.sin(t*2)*.2)}
 else if(id==='pesca')pez(0,0,.62,distrae()[2],'#ffb52e',0,1)
 else if(id==='escribe'){cabe(LT.M,-8,6,110,100,'#fff','rgba(110,55,5,.55)',9);lapiz(30,22,.62)}
 else if(id==='encuentra'){[-1,0,1].forEach(k=>{rr(-44,k*32-13,88,26,9);x.fillStyle=k?'rgba(255,255,255,.55)':'#fff';x.fill()});txt(LT.parecidas[0][0],0,1,26,'#4a3a63')}
 else if(id==='sopa'){const l=LT.sopa[0];for(let q=0;q<9;q++){const a=(q%3-1)*31,b=(Math.floor(q/3)-1)*31;rr(a-14,b-14,28,28,7);x.fillStyle=q>2&&q<6?'#ffe36b':'rgba(255,255,255,.85)';x.fill();txt(q>2&&q<6?l[q-3]:'moenst'[q>5?q-3:q],a,b+1,23,'#4a3a63')}}
 else canasta(0,26,.66,LT.con.slice(0,4).filter((_,i)=>i%3===0).map(q=>q[1]));
 x.restore()}
function dibujaMenu(){// senderos
 x.save();x.lineCap='round';x.setLineDash([2,26]);x.lineWidth=13;x.strokeStyle='rgba(255,250,220,.95)';x.beginPath();juegos().forEach((j,i)=>{const e=est(i);i?x.lineTo(e.x,e.y+8):x.moveTo(e.x,e.y+8)});x.stroke();x.restore();
 const rec=recomendado();juegos().forEach((j,i)=>{const e=est(i),lib=libre(i),no=negado&&t-negado.s<1.6,pul=i===rec?1+Math.sin(t*(no?11:4))*(no?.08:.035):1,p=press&&press[4]===j.ir?.94:1,r=e.r*pul*p;x.save();if(!lib&&no&&negado.i===i&&t-negado.s<.4)x.translate(Math.sin((t-negado.s)*40)*6,0);x.save();soft(16,8);x.beginPath();x.arc(e.x,e.y,r,0,T);x.fillStyle='#fffaf0';x.fill();x.restore();x.beginPath();x.arc(e.x,e.y,r-9,0,T);x.fillStyle=j.c;x.fill();x.save();x.beginPath();x.arc(e.x,e.y,r-9,0,T);x.clip();x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.ellipse(e.x-r*.2,e.y-r*.62,r*.95,r*.55,-.2,0,T);x.fill();icono(j.id,e.x,e.y,r);x.restore();if(!lib){x.beginPath();x.arc(e.x,e.y,r-9,0,T);x.fillStyle='rgba(95,105,130,.72)';x.fill();candado(e.x,e.y,r*.36)}x.restore();
  if(i===rec){x.lineWidth=7;x.strokeStyle='#ffd23c';x.beginPath();x.arc(e.x,e.y,r+2,0,T);x.stroke()}
  });juegos().forEach((j,i)=>{const e=est(i),z=port?23:Math.min(26,W/50);x.font=`700 ${z}px F`;const w=x.measureText(j.n).width+34;const lx=cl(e.x,w/2+8,W-w/2-8);x.save();soft(8,3);rr(lx-w/2,e.y+e.r+8,w,44,22);x.fillStyle='#fff';x.fill();x.restore();txt(j.n,lx,e.y+e.r+31,z,libre(i)?'#4a3a63':'#9a93a8');
  if(save.hechos[j.id])for(let s=0;s<3;s++)star(e.x-34+s*34,e.y+e.r+70,12,0);
  hit(e.x-e.r,e.y-e.r-10,2*e.r,2*e.r+66,()=>irA(i))});
 nuti()}
const vaNuevaMenu=()=>{if(irisT||yendo)return;yendo=true;run++;jobs=[];const k=save.nueva;snd('bien');say(mayus(seLlama(LETRAS[k])));cambia(()=>entraLetra(k))};
function hudMenu(){const a=W-190;x.save();soft(12,4);rr(a,24,162,72,36);x.fillStyle='rgba(255,255,255,.93)';x.fill();x.restore();star(a+42,61,22,0);txt(String(save.stars),a+100,63,42,'#4a3a63');if(save.oro)fichaOro(port?a-134:W-150,port?24:108,save.oro);
 const lista=letraLista()||!!save.nueva,u=lista?1+Math.sin(t*5)*.07:1;x.save();x.translate(150,60);x.scale(u,u);ficha(etiqueta(LT),0,0,76,0,'#2c6fd6');if(lista){x.lineWidth=6;x.strokeStyle='#ffd23c';rr(-41,-37,82,74,18);x.stroke()}x.restore();hit(108,18,84,84,irLetras);
 if(save.regalos.length){x.save();soft(12,4);x.beginPath();x.arc(240,60,36,0,T);x.fillStyle='rgba(255,255,255,.93)';x.fill();x.restore();caja(240,80,.27,0,salaAbierta()?Math.sin(t*3)*.05:0);if(!salaAbierta())candado(264,84,13);hit(198,18,84,84,pideSala)}
 if(save.nueva){// letra nueva esperando: se toca y se va a ella
  const y=port?178:80,q=1+Math.sin(t*4)*.05,z=port?112:92,f=vaNuevaMenu;ficha(etiqueta(LETRAS[save.nueva]),W/2,y,z*q,Math.sin(t*3)*.05,'#35b45a');x.lineWidth=7;x.strokeStyle='#ffd23c';x.beginPath();x.arc(W/2,y,z*q*.72,0,T);x.stroke();for(const s of[-1,1])star(W/2+s*z*.95,y+Math.sin(t*4+s)*6,16,Math.sin(t*2)*.2);hit(W/2-z*.8,y-z*.8,z*1.6,z*1.6,f)}
 else txt('¿A qué jugamos?',W/2,port?160:66,port?68:Math.min(60,W*.05),'#ffd23c','#5b2a9d',16);caps(W/2,H-(port?80:56),port?48:38);botonQuien();botonTocador();dibujaFaltaSala()}
// ---------- premio ----------
function premio(id){limpia();const b=base();mode='end';endBank={x:0,stand:0};startBank=-2000;place();N.y=b.y-10;festeja(id)}
async function festeja(id){mode='end';got=3;place();N.mode='party';N.since=t;snd('fiesta');burst(N.x,N.y-330,90);ultimo=juegos().findIndex(j=>j.id===id);save.hechos[id]=1;save.sala=SALA;const abre=abreLetra();save.stars+=3;mem.set(save);
 say('¡Muy bien! ¡Lo logramos!');await voice(1.45);
 if(abre){porDecidir=abre;cartaDe=LETRAS[abre];tarjeta=t;flash=t;snd('fiesta');burst(port?W*.66:W*.30,H*.6,50);say(seAbre(cartaDe,seLlama(cartaDe)));await voice(2.35);cartaDe=null}
 const rg=tocaRegalo();if(rg){await voice(abre?.2:.5);cambia(()=>abreRegalo(rg));return}
 if(porDecidir){await voice(.2);cambia(decidir);return}
 if(under)tw(.5,k=>under.k=1-io(k));tw(.5,k=>panelK=k);await wait(2.1);N.mode='set';N.pose='c6'}
// camino con dibujos, para quien todavía no lee: juegos hechos, dónde vienen las sorpresas y qué letra se abre al final
function camino(cx,y){const h=juegosDe(save.letra),sg=ORDEN[ORDEN.indexOf(save.letra)+1],corto=h<ABRE&&sg,n=corto?ABRE:juegos().length,g=corto?66:46,w=n*g+(corto?96:34),x0=cx-w/2+17+g/2;x.save();soft();rr(cx-w/2,y-36,w,72,36);x.fillStyle='#fff';x.fill();x.restore();
 for(let i=0;i<n;i++){const a=x0+i*g,si=i<h,re=marcas(save.letra).includes(i+1)&&!si;if(re)caja(a,y+24,.25,0,Math.sin(t*3+i)*.06);else star(a,y,corto?20:16,0,...(si?[]:['#e6e0ef','#c9bfda']))}
 if(corto){const a=cx+w/2-52;ficha(etiqueta(LETRAS[sg]),a,y,64,0,'#8f9bb0');candado(a+28,y-22,10)}}
// ---------- letra nueva: ir a ella o seguir en esta ----------
let porDecidir=null;const Decide={desde:0,k:null,cual:0,visto:0};
function decidir(){const k=porDecidir;porDecidir=null;limpia();mode='decide';startBank=-2000;N.x=-900;Decide.k=k;Decide.desde=t;preguntaDecide()}
async function preguntaDecide(){run++;jobs=[];Decide.cual=1;say('¿Vamos a '+seLlama(LETRAS[Decide.k])+'?');await voice(2.1);Decide.cual=2;say('¿O seguimos con '+seLlama(LT)+'?');await voice(2.3);Decide.cual=0;await wait(9);if(mode==='decide')preguntaDecide()}
const vaNueva=()=>{snd('bien');cambia(()=>entraLetra(Decide.k||save.nueva))},sigueAqui=()=>{snd('bien');cambia(menu)},repiteDecide=()=>preguntaDecide();
function entraLetra(k){ponLetra(k);if(save.nueva===k)delete save.nueva;mem.set(save);ultimo=-1;empieza()}
function dibujaDecide(){const m=sheet(),q=port?{w:Math.min(330,W*.46),h:Math.min(560,H*.46),y:H*.56}:{w:Math.min(380,W*.36),h:470,y:H*.58};
 [[LETRAS[Decide.k],'#35b45a',vaNueva],[LT,'#7a35c9',sigueAqui]].forEach(([l,col,f],i)=>{const a=W/2+(i?1:-1)*(q.w/2+(port?10:32)),on=Decide.cual===i+1,k=(on?1.05+Math.sin(t*7)*.02:1)*(press&&press[4]===f?.95:1);x.save();x.translate(a,q.y);x.scale(k,k);x.save();soft(20,9);rr(-q.w/2,-q.h/2,q.w,q.h,44);x.fillStyle='#fffdf0';x.fill();x.restore();x.lineWidth=on?15:9;x.strokeStyle=on?'#ffd23c':col;rr(-q.w/2+4,-q.h/2+4,q.w-8,q.h-8,40);x.stroke();
  const z=q.w*.46,yz=-q.h/2+z*.62;ficha(etiqueta(l),0,yz,z,i?0:Math.sin(t*3)*.05,i?'#2c6fd6':'#35b45a');
  if(!i){for(let s=0;s<3;s++)star((s-1)*z*.62,yz-(s===1?z*.55:z*.3),15+Math.sin(t*4+s)*3,Math.sin(t*2+s)*.2);const d=(t*.8)%1.42,p=partyF(d);if(ok(m))dibujaPose(m,p[0],0,q.h/2-86-p[1]*26,q.h*.42)}
  else{const js=juegos(),ls=[...js.filter(j=>!save.hechos[j.id]),...js.filter(j=>save.hechos[j.id])].slice(0,4),r=Math.min(q.w*.17,q.h*.105);ls.forEach((j,n)=>{const u=(n%2-.5)*r*2.25,v0=yz+z*.44,v1=q.h/2-80,v=(v0+v1)/2+(Math.floor(n/2)-.5)*r*2.2;x.save();soft(8,4);x.beginPath();x.arc(u,v,r,0,T);x.fillStyle='#fffaf0';x.fill();x.restore();x.beginPath();x.arc(u,v,r*.88,0,T);x.fillStyle=j.c;x.fill();x.save();x.beginPath();x.arc(u,v,r*.88,0,T);x.clip();icono(j.id,u,v,r);x.restore()})}
  x.save();x.translate(0,q.h/2-44);rr(-66,-30,132,60,30);x.fillStyle=col;x.fill();x.fillStyle='#fff';x.beginPath();if(i){x.moveTo(-12,-17);x.lineTo(18,0);x.lineTo(-12,17)}else{x.moveTo(-32,-7);x.lineTo(6,-7);x.lineTo(6,-20);x.lineTo(34,0);x.lineTo(6,20);x.lineTo(6,7);x.lineTo(-32,7)}x.closePath();x.fill();x.restore();x.restore();hit(a-q.w/2,q.y-q.h/2,q.w,q.h,f)});
 const b=q.y-q.h/2-74;x.save();soft(10,4);x.beginPath();x.arc(W/2,b,42,0,T);x.fillStyle='#7a35c9';x.fill();x.restore();x.fillStyle='#fff';x.beginPath();x.moveTo(W/2-20,b-9);x.lineTo(W/2-10,b-9);x.lineTo(W/2+3,b-20);x.lineTo(W/2+3,b+20);x.lineTo(W/2-10,b+9);x.lineTo(W/2-20,b+9);x.closePath();x.fill();x.strokeStyle='#fff';x.lineWidth=5;x.lineCap='round';for(const r of[12,21]){x.beginPath();x.arc(W/2+5,b,r,-.8,.8);x.stroke()}hit(W/2-46,b-46,92,92,repiteDecide)}
// abre la letra que sigue cuando la última abierta junta los juegos que pide ABRE distintos
function abreLetra(){const i=ORDEN.indexOf(save.abierta);if(i>=ORDEN.length-1||juegosDe(save.abierta)<ABRE)return null;save.nueva=save.abierta=ORDEN[i+1];return save.nueva}
// terminada la letra, el botón lleva a elegir otra
const siguiente=()=>{if(letraLista()&&save.nueva){entraLetra(save.nueva);return}if(letraLista()&&ORDEN.some(k=>k!==save.letra&&abierta(k)&&!letraLista(k))){elegirLetra();return}ultimo=(ultimo+1)%juegos().length;if(!libre(ultimo))ultimo=recomendado();juegos()[ultimo].ir()},otra=()=>juegos()[ultimo].ir();
const bSig=()=>cambia(siguiente),bOtra=()=>cambia(otra),bMenu=()=>cambia(menu);
function botonesFin(cx){const y=port?H*.80:H-255;button('Siguiente',cx,y,350,104,bSig);button('Otra vez',cx-122,y+116,220,78,bOtra,'#7a35c9',38);button('Menú',cx+122,y+116,200,78,bMenu,'#f0891f',38)}
// ---------- elegir la letra ----------
const letraLista=(k=save.letra)=>juegos(k).every(j=>save.letras[k][j.id]);
const irLetras=()=>cambia(elegirLetra);
// las letras van en páginas de 12, para que las fichas sigan grandes
const PAG=12,paginas=()=>Math.ceil(ORDEN.length/PAG);let pagina=0;
const paginaDe=k=>Math.floor(ORDEN.indexOf(k)/PAG),antesPag=()=>{pagina--;snd('plop')},masPag=()=>{pagina++;snd('plop')};
function flecha(a,b,d,f,on){x.save();x.globalAlpha=on?1:.3;x.translate(a,b);x.scale(d,1);x.save();soft(12,5);x.beginPath();x.arc(0,0,44,0,T);x.fillStyle='#7a35c9';x.fill();x.restore();x.lineWidth=6;x.strokeStyle='#fff';x.beginPath();x.arc(0,0,41,0,T);x.stroke();x.beginPath();x.moveTo(-10,-19);x.lineTo(12,0);x.lineTo(-10,19);x.lineWidth=10;x.lineCap=x.lineJoin='round';x.stroke();x.restore();if(on)hit(a-50,b-50,100,100,f)}
function elegirLetra(){limpia();pagina=paginaDe(save.nueva||(letraLista()?save.abierta:save.letra));mode='letras';bubble={a:'Elige una letra',s:'',z:'',at:t};say('Elige una letra');N.mode='set';N.pose='p5'}
function lugarLetra(i){const p0=Math.floor(i/PAG)*PAG,n=Math.min(PAG,ORDEN.length-p0),j=i-p0,c=port?4:6,f=PAG/c,x0=port?14:base().x+200,an=(port?W-14:W-30)-x0,y0=port?H*.605:128,al=port?H*.31:H-250,z=Math.min(230,an/c-26,al/f-(port?16:34));return{x:x0+an/2+(j%c-(c-1)/2)*Math.min(an/c,z+60),y:y0+al*(Math.floor(j/c)+.5)/f,z}}
function pieLetras(){const cx=port?W/2:(base().x+200+W-30)/2,y=H-62,n=paginas();if(n<2)return;flecha(cx-150,y,-1,antesPag,pagina>0);flecha(cx+150,y,1,masPag,pagina<n-1);for(let i=0;i<n;i++){x.beginPath();x.arc(cx+(i-(n-1)/2)*38,y,i===pagina?12:8,0,T);x.fillStyle=i===pagina?'#ffd23c':'#fff';x.fill();x.lineWidth=3;x.strokeStyle='#5b2a9d';x.stroke()}}
const cerrada={};
// letra todavía cerrada: Nuti dice cuánto falta, sin castigo
function faltan(k){cerrada[k]=t;const n=ABRE-juegosDe(save.abierta),l=LETRAS[save.abierta],q=n===1?'Falta 1 juego ':'Faltan '+n+' juegos ';snd('plop',.7);bubble={a:q+deLaM(l),s:'',z:'',at:t,falta:true};say((n===1?'Falta un juego':'Faltan '+['dos','tres','cuatro','cinco'][n-2]+' juegos')+' '+deLa(l))}
function candado(a,b,r){x.save();x.translate(a,b);x.beginPath();x.arc(0,-r*.35,r*.42,Math.PI,0);x.lineWidth=r*.26;x.strokeStyle='#fff';x.stroke();rr(-r*.72,-r*.35,r*1.44,r*1.2,r*.28);x.fillStyle='#ffd23c';x.fill();x.beginPath();x.arc(0,r*.2,r*.2,0,T);x.fillStyle='#5b2a9d';x.fill();x.restore()}
function dibujaLetras(){pieLetras();ORDEN.forEach((k,i)=>{if(Math.floor(i/PAG)!==pagina)return;const l=LETRAS[k],nj=juegos(k).length,p=lugarLetra(i),h=juegosDe(k),lib=abierta(k),nv=save.nueva===k,sq=nv?1+Math.sin(t*5)*.05:1,cual=()=>cambia(()=>entraLetra(k));x.save();x.translate(p.x,p.y+(lib?Math.sin(t*1.6+i)*4:0));if(!lib){if(t-(cerrada[k]||-9)<.4)x.rotate(Math.sin((t-cerrada[k])*30)*.04);ficha('',0,0,p.z,0,'#8f9bb0');cabe(etiqueta(l),0,-p.z*.06,p.z*.5,p.z*.84,'rgba(255,255,255,.55)');candado(p.z*.43,-p.z*.40,p.z*.14);if(ORDEN[i-1]===save.abierta)for(let s=0,m=ABRE;s<m;s++)star((s-(m-1)/2)*p.z*.17,p.z*.29,p.z*.075,0,...(s<juegosDe(save.abierta)?[]:['rgba(255,255,255,.35)','rgba(60,50,90,.35)']));x.restore();hit(p.x-p.z/2,p.y-p.z*.44,p.z,p.z*.88,()=>faltan(k));return}x.scale(sq,sq);ficha('',0,0,p.z,0,COLV[i%5]);cabe(etiqueta(l),0,-p.z*.06,p.z*.5,p.z*.84,'#fff','rgba(40,20,70,.45)',p.z*.05);for(let s=0;s<nj;s++){x.beginPath();x.arc((s-(nj-1)/2)*p.z*.092,p.z*.31,p.z*.034,0,T);x.fillStyle=s<h?'#ffe36b':'rgba(255,255,255,.4)';x.fill()}if(k===save.letra){x.lineWidth=8;x.strokeStyle='#ffd23c';rr(-p.z/2-6,-p.z*.44-6,p.z+12,p.z*.88+12,p.z*.2+6);x.stroke()}x.restore();hit(p.x-p.z/2,p.y-p.z*.44,p.z,p.z*.88,()=>{say(mayus(seLlama(l)));cual()})})}
