"use strict";
// Regalos sorpresa. Se ganan por avanzar y nunca se pierden.
// En la primera letra vienen al pasar 1 y 5 juegos; en las demás, al pasar 3 y 5.
const marcas=k=>k===ORDEN[0]?[1,5]:[3,5];
const REGALOS=[
 {id:'pelota',s:['pe','lo','ta'],pide:'Toca la pelota'},
 {id:'pinguino',w:'pingüino',s:['pin','güi','no'],pide:'Toca al pingüino'},
 {id:'poncho',s:['pon','cho'],pide:'¡Mira mi poncho!',traje:1},
 {id:'pirata',solo:'nuti',s:['pi','ra','ta'],get pide(){return'¡Soy '+quien().n+' pirata!'},traje:1},
 {id:'superheroe',w:'superhéroe',s:['su','per','hé','ro','e'],pide:'¡Soy un superhéroe!',traje:1,solo:'nuti'},
 {id:'astronauta',s:['as','tro','nau','ta'],pide:'¡Soy un astronauta!',traje:1,solo:'nuti'},
 {id:'volantin',w:'volantín',s:['vo','lan','tín'],pide:'Toca el volantín',jug:0},
 {id:'trompo',s:['trom','po'],pide:'Toca el trompo',jug:1},
 {id:'tren',s:['tren'],pide:'Toca el tren',jug:2},
 {id:'guitarra',s:['gui','ta','rra'],pide:'Toca la guitarra',jug:3},
 {id:'tambor',s:['tam','bor'],pide:'Toca el tambor',jug:4},
 {id:'cohete',s:['co','he','te'],pide:'Toca el cohete',jug:5}];
const juguetes=new Image();juguetes.src='img/juguetes.webp';
function dibJuguete(i,a,b,s,rot=0,sx=1,sy=1){if(!ok(juguetes))return;x.save();x.translate(a,b);x.rotate(rot);x.scale(s*sx,s*sy);x.drawImage(juguetes,i*330,0,330,330,-165,-315,330,330);x.restore()}
// orden en que salen las sorpresas de cada uno: g gorra o peinado, c color, v vestido. Lo nuevo se agrega al final.
const COLA={nuti:['pelota','pinguino','superheroe','volantin','g1','tren','poncho','trompo','g2','astronauta','cohete','g3','guitarra','pirata','tambor','g4'],
 nina:['pelota','pinguino','v0','volantin','g1','tren','c1','poncho','trompo','v1','g2','cohete','c2','v2','guitarra','g3','c3','tambor','v3','g4','c4','v4','g5','g6','g7']};
const DICE={g:()=>quien().gana||'¡Ganaste una gorra nueva!',c:()=>'¡Ganaste un color nuevo!',v:()=>'¡Ganaste un vestido nuevo!'};
const TRAJES={poncho:['po1','po2','po3'],pirata:['pt1','pt2','pt3'],superheroe:['su1','su2','su3'],astronauta:['as1','as2','as3']};if(save.traje&&save.traje!=='vestido'&&!save.regalos?.includes(save.traje))save.traje=null;
if(!Array.isArray(save.regalos))save.regalos=[];
// cuántas sorpresas se abrieron ya en cada letra; lo jugado antes de este orden no se repite
const juntadas=k=>marcas(k).filter(n=>juegosDe(k)>=n).length;
if(!save.cajas){save.cajas={};for(const k of ORDEN)if(juegosDe(k))save.cajas[k]=juntadas(k)}
const tiene=id=>save.regalos.includes(id),palabraDe=g=>g.w||g.id;
const loTiene=(id,p)=>/^[gcv]\d$/.test(id)?ganado(id,p):tiene(id),faltaDar=(p,f=()=>true)=>COLA[p.id].find(id=>!loTiene(id,p)&&f(id));
// ¿es un regalo de uno solo? Los juguetes, el pingüino y el poncho son de los dos
const propio=id=>/^[gcv]\d$/.test(id)||!!REGALOS.find(g=>g.id===id).solo;
const tocaRegalo=()=>{if(juntadas(save.letra)<=(save.cajas[save.letra]||0))return null;const id=faltaDar(quien());if(!id)return{id:'estrellas',e:1,pide:'¡Muchas estrellas para ti!'};return REGALOS.find(g=>g.id===id)||{id,t:id[0],i:+id[1],get pide(){return DICE[this.t]()}}};
// los dos personajes avanzan parejo: lo que gana uno también le abre su sorpresa al otro
function guardaRegalo(g){save.cajas[save.letra]=(save.cajas[save.letra]||0)+1;for(const p of PERSONAJES){if(g.e||p!==quien()&&!propio(g.id))continue;const id=p===quien()?g.id:faltaDar(p,propio);if(!id)continue;if(/^[gcv]\d$/.test(id)){const l=save.gan[p.id]=save.gan[p.id]||[];if(!l.includes(id))l.push(id)}else save.regalos.includes(id)||save.regalos.push(id)}if(g.e)save.stars+=10;mem.set(save)}
async function estrena(g){if(g.t==='g'){const m=hojaDe(quien(),g.i);await new Promise(r=>{if(ok(m))r();else{m.onload=m.onerror=r;setTimeout(r,4000)}});ponte(g.i);if(!quien().premios)save.traje=null}else if(g.t==='c')save.color=g.i;else{save.tela=g.i;save.traje='vestido';hojaVestido()}mem.set(save)}
// el premio sale de la caja y vuela hasta el personaje
function dibPremio(g,a,b,k){x.save();x.translate(a,b);x.scale(k,k);x.beginPath();x.arc(0,0,64,0,T);x.fillStyle='#fff';soft(14,6);x.fill();x.shadowColor='transparent';if(g.t==='g')capIcon(0,0,58,g.i,true,false);else if(g.t==='c'){x.scale(1.3,1.3);monito(COLORES[g.i][2])}else{x.scale(1.5,1.5);vestidito(COLORES[g.i][2]||'#a05ad8')}x.restore()}
// ---------- dibujos ----------
function dibPelota(a,b,r,rot){if(!ok(amigos))return;const i=AM.bola,s=r/150;x.save();x.translate(a,b);x.rotate(rot);x.scale(s,s);x.drawImage(amigos,i%6*CW,Math.floor(i/6)*CH,CW,CH,-CW/2,-CH/2,CW,CH);x.restore()}
// (a,b) son los pies; h la altura; baila: false quieto, true bailando
function dibPinguino(a,b,h,baila){const q=t*3.4,f=q%1,i=Math.floor(q)%6,sal=baila?Math.sin(f*Math.PI)*h*(i===4?.3:.1):0;x.fillStyle='rgba(30,60,10,.22)';x.beginPath();x.ellipse(a,b,h*.26,h*.04,0,0,T);x.fill();const n=baila?['pg4','pg5','pg4','pg5','pg3','pg2'][i]:t%5<.9?'pg2':'pg1',br=baila?1-.06*Math.cos(f*T):1+Math.sin(t*2.6)*.01;amigo(n,a,b-sal,h,{sy:br,sx:2-br,rot:baila?0:Math.sin(t*1.7)*.015})}
function caja(a,b,s,ab,tiem){// ab: 0 cerrada, 1 abierta
 x.save();x.translate(a,b);x.scale(s,s);x.rotate(tiem);x.save();soft(16,8);x.fillStyle='#8a45c8';rr(-85,-130,170,130,14);x.fill();x.restore();x.fillStyle='#ffd23c';x.fillRect(-16,-130,32,130);x.fillStyle='rgba(255,255,255,.14)';rr(-85,-130,60,130,14);x.fill();x.save();x.translate(ab*150,-130-ab*210);x.rotate(ab*2.2);x.globalAlpha=1-cl((ab-.6)/.4);x.fillStyle='#a864e0';rr(-97,-38,194,44,12);x.fill();x.fillStyle='#ffd23c';x.fillRect(-16,-38,32,44);for(const k of[-1,1]){x.beginPath();x.ellipse(k*28,-56,30,17,k*-.45,0,T);x.lineWidth=12;x.strokeStyle='#ffd23c';x.stroke()}x.restore();x.restore()}
function tarjetaPalabra(g,cx,y,k){if(k<=0)return;const z=port?76:80;x.font=`700 ${z}px F`;const ws=g.s.map(s=>x.measureText(s).width),w=ws.reduce((a,b)=>a+b,0)+90;x.save();x.translate(cx,y);x.scale(k,k);x.save();soft(16,7);rr(-w/2,-62,w,124,40);x.fillStyle='#fff';x.fill();x.restore();let p=-w/2+45;g.s.forEach((s,i)=>{const on=Regalo.sil===i;txt(s,p,on?-3:3,z,on?'#e0489a':i%2?'#2c6fd6':'#7a35c9',0,0,'left');p+=ws[i]});x.restore()}
// ---------- escena ----------
const DURA=[5,4.5,4.6,3,2.6,4.2];
const Regalo={sinHud:true,
 prepara(){this.inv=0;this.tr=0;this.nq=-1;this.queda=SALA;startBank=W+60-base().x-135;this.b=null;this.pin=null;this.j=null;this.notas=0;this.sil=-1;this.kp=0;const b=base();N.x=port?170:W*.24;N.y=b.y-10;this.piso=b.y-10},
 place(){this.piso=base().y-10;startBank=W+60-base().x-135;N.x=port?170:W*.24;N.y=this.piso},
 // abre una sorpresa nueva
 async abre(g){this.prepara();this.g=g;this.fase='caja';this.ab=0;this.caida=0;const c=this.cx();N.pose='t1';snd('salto',.8);await tw(.55,k=>this.caida=k*k);snd('paso',.7,1);burst(c,this.piso,10);N.mode='set';N.pose='p5';globoTexto('¡Una sorpresa! Toca el regalo','','¡Una sorpresa! Toca el regalo');accept=true},
 // sala de juegos con todo lo ganado
 sala(){this.prepara();this.queda=save.sala??SALA;this.g=null;this.fase='juego';accept=true;if(tiene('pelota'))this.suelta(port?470:W*.66,this.piso-330,0);if(tiene('pinguino'))this.pin={x:port?560:W*.78,b:-9};const l=this.repisa();if(l.length)this.saca(l[l.length-1].i);globoTexto('¡A jugar!','','¡A jugar!');wait(2.4).then(()=>bubble=null)},
 cx(){return port?W*.64:W*.6},
 // juguetes ganados: arriba, se toca uno y sale a jugar
 repisa(){const l=REGALOS.filter(g=>g.jug!=null&&tiene(g.id));return l.map((g,n)=>({g,i:g.jug,x:W/2+(n-(l.length-1)/2)*(port?106:92),y:port?172:60}))},
 lugarJ(){return port?385:W*.52},
 saca(i){this.j={i,x:this.lugarJ(),s:-9,nac:t}},
 // cada juguete se mueve a su manera
 juega(){const j=this.j,q=j.i;if(t-j.s<DURA[q])return;j.s=t;j.n=-1;N.mode='party';N.since=t;snd(q===5||q===0?'salto':q===4?'paso':'plop',q===5?.6:.9);wait(1.42).then(()=>{if(N.mode==='party'&&t-N.since>1.4)N.mode='idle'})},
 dibujaJ(){const j=this.j,q=j.i,l=t-j.s,D=DURA[q],on=l<D,k=on?l/D:0,s=(port?.62:.66)*back(cl((t-j.nac)/.4)),y=this.piso-(j.sube||0);let a=j.x,b=y,rot=0,sx=1,sy=1,i=q;const sombra=(u,r)=>{x.fillStyle=`rgba(30,60,10,${.24*u})`;x.beginPath();x.ellipse(a,this.piso+2,r,9,0,0,T);x.fill()},paso=Math.floor(l*(q===4?5:4)),nuevo=on&&paso!==j.n;if(nuevo)j.n=paso;const nota=()=>parts.push({k:'n',s:t,x:a+(Math.random()-.5)*130,y:y-190,d:1.1});
  if(q===0){const e=on?Math.sin(Math.min(1,k*4)*T/4)*(k>.8?1-io((k-.8)/.2):1):0;b=y-e*(port?300:210);a+=Math.sin(l*2.1)*70*e;rot=(on?Math.sin(l*2.1+1)*.16:Math.sin(t*1.5)*.03);sombra(1-e*.7,70);if(e>.02){x.beginPath();x.moveTo(N.x+45,N.y-120);x.quadraticCurveTo(L(N.x,a,.5),b+30,a-10*s,b-190*s);x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.95)';x.stroke()}}
  else if(q===1){sombra(1,55);if(on){i=6;sx=.86+.14*Math.cos(l*38);rot=Math.sin(l*7)*(.05+.22*Math.max(0,k-.7)/.3);a+=Math.sin(l*1.9)*110}}
  else if(q===2){if(on){const R=W+420,u=io(k)*R;a=j.x-u;if(a<-210)a+=R;b=y-Math.abs(Math.sin(l*14))*4;if(nuevo&&a>0&&a<W){parts.push({k:'h',s:t,x:a-75,y:y-190*s-20,d:.9});if(paso%2)snd('paso',1.5,.4)}}sombra(1,105)}
  else if(q===3){rot=on?Math.sin(l*16)*.05:0;sombra(1,75);if(nuevo){snd('toque',[1,1.26,1.5,2,1.5,1.26][paso%6],.8);nota()}}
  else if(q===4){sombra(1,85);if(on){const g=l*5%1;sy=1-.1*(1-g);sx=1+.06*(1-g)}if(nuevo){snd('paso',paso%4===3?1.3:.8,1);nota()}}
  else{const e=k<.22?0:k<.6?Math.pow((k-.22)/.38,2):k<.62?1:1-back(cl((k-.62)/.38));b=y-Math.max(0,e)*(this.piso+260);if(on&&k<.22)a+=Math.sin(l*70)*4;sombra(1-cl(e*2),50);if(on&&(k<.6||k<.95)){const f=(60+Math.sin(l*50)*16)*s*1.4;x.beginPath();x.moveTo(a-26*s,b-26*s);x.quadraticCurveTo(a-30*s,b+f*.4,a,b+f);x.quadraticCurveTo(a+30*s,b+f*.4,a+26*s,b-26*s);x.fillStyle='#ff9a2e';x.fill();x.beginPath();x.moveTo(a-13*s,b-26*s);x.quadraticCurveTo(a-14*s,b+f*.2,a,b+f*.6);x.quadraticCurveTo(a+14*s,b+f*.2,a+13*s,b-26*s);x.fillStyle='#ffe36b';x.fill()}if(nuevo&&k<.3)parts.push({k:'h',s:t,x:a+(Math.random()-.5)*90,y:this.piso-10,d:1})}
  j.ax=a;j.ay=b;dibJuguete(i,a,b,s,rot,sx,sy)},
 suelta(a,b,v){this.b={x:a,y:b,vx:v,vy:-200,r:port?58:62,rot:0,tq:0}},
 async destapa(){accept=false;bubble=null;const g=this.g,c=this.cx();this.fase='abre';snd('toque');await tw(.45,k=>this.tb=Math.sin(k*T*3)*.09);this.tb=0;guardaRegalo(g);snd('fiesta');burst(c,this.piso-150,70);tw(.7,k=>this.ab=k);N.mode='party';N.since=t;
  if(g.t||g.e){await this.premia(g,c);return}
  if(g.id==='pelota')this.suelta(c,this.piso-190,30),this.b.vy=-820;else if(g.traje){N.mode='set';N.pose='c6';flash=t;save.traje=g.id;mem.set(save);N.mode='party';N.since=t;tw(.7,k=>N.y=this.piso-Math.sin(k*Math.PI)*120)}else if(g.jug!=null){this.saca(g.jug);this.j.x=c;tw(.7,k=>this.j&&(this.j.sube=Math.sin(k*Math.PI)*230))}else{this.pin={x:c,b:t,sube:0};tw(.7,k=>this.pin.sube=Math.sin(k*Math.PI)*240)}
  await wait(.75);tw(.4,k=>this.cajaK=1-k);tw(.4,k=>this.kp=back(k));await wait(.45);N.mode='idle';for(let i=0;i<g.s.length;i++){this.sil=i;say(g.s[i],null);snd('toque',1+i*.1,.5);await voice(.6)}this.sil=-1;say('¡'+palabraDe(g)+'!');await voice(1.1);this.fase='juego';accept=true;globoTexto(g.pide,'',g.pide);this.fin=true;if(g.traje){N.mode='party';N.since=t;wait(2.8).then(()=>N.mode='idle')}},
 async premia(g,c){if(g.e){for(let i=0;i<3;i++){lluvia=t;burst(c,this.piso-200,60);snd('bien',1+i*.12);await wait(.6)}}
  else{const y=this.piso-170;await tw(.6,k=>this.sale={x:c,y:y-back(k)*130,k:back(k)});await wait(.5);await tw(.55,k=>{const e=io(k);this.sale={x:L(c,N.x,e),y:L(y-130,N.y-190,e)-Math.sin(k*Math.PI)*90,k:1-e*.55}});await estrena(g);this.sale=null;flash=t;snd('bien',1.1);burst(N.x,N.y-200,50)}
  N.mode='party';N.since=t;tw(.4,k=>this.cajaK=1-k);globoTexto(g.pide,'',g.pide);await voice(1.5);this.fase='juego';this.usado=true;accept=true;this.fin=true;await wait(1.4);bubble=null;N.mode='idle'},
 repite(){if(this.g&&this.fase==='caja')say('¡Una sorpresa! Toca el regalo');else if(this.g&&!this.usado)say(this.g.pide)},
 baja(a,b){if(this.fase==='caja'){if(Math.abs(a-this.cx())<150&&b>this.piso-240&&b<this.piso+40)this.destapa();return}
  const o=this.b;if(o&&Math.hypot(a-o.x,b-o.y)<o.r+45){this.usado=true;bubble=null;o.vy=-1000-Math.random()*200;o.vx=cl((o.x-a)*9,-420,420)+(Math.random()-.5)*160;snd('plop',.8);snd('salto',1.1,.4);return}
  const j=this.j;if(j&&Math.abs(a-(j.ax??j.x))<115&&b>(j.ay??this.piso)-230&&b<(j.ay??this.piso)+25){this.usado=true;bubble=null;this.juega();return}
  if(!this.g){const u=this.repisa().find(u=>cerca(a,b,u,48));if(u){this.saca(u.i);snd('plop',1.2);say('¡'+palabraDe(u.g)+'!');bubble=null;wait(.5).then(()=>this.j&&this.j.i===u.i&&this.juega());return}}
  const p=this.pin;if(p&&Math.abs(a-p.x)<95&&b>this.piso-240&&b<this.piso+30){this.usado=true;bubble=null;p.b=t;N.mode='party';N.since=t;snd('bien');burst(p.x,this.piso-210,16);wait(2.86).then(()=>{if(N.mode==='party'&&t-N.since>2.8)N.mode='idle'});return}
  if(!this.g){const u=this.ropero().find(u=>cerca(a,b,u,50));if(u){save.traje=u.id;mem.set(save);snd('plop',1.2);if(u.id)say('¡'+palabraDe(REGALOS.find(g=>g.id===u.id))+'!');N.mode='party';N.since=t;wait(1.4).then(()=>N.mode='idle');return}}
  if(Math.abs(a-N.x)<90&&b>N.y-290&&b<N.y+10&&N.mode==='idle'){this.usado=true;N.mode='party';N.since=t;snd('bien',1.1);wait(.72).then(()=>N.mode='idle')}},
 // ropero: gorra de siempre, poncho y pirata
 ropero(){const l=REGALOS.filter(g=>g.traje&&tiene(g.id)&&puedeUsar(g.id));if(!l.length)return[];return[{id:null},...l].map((g,i,m)=>({id:g.id,x:W/2+(i-(m.length-1)/2)*124,y:port?H*.80:H-62}))},
 fisica(){const o=this.b,d=Math.min(.033,t-(this.ta||t));this.ta=t;if(!o||!d)return;o.vy+=1700*d;o.x+=o.vx*d;o.y+=o.vy*d;o.rot+=o.vx*d/o.r;const f=this.piso-o.r;if(o.y>f){o.y=f;if(o.vy>120){if(o.vy>260)snd('paso',.6,cl(o.vy/1100,.2,1));o.ap=t;o.vy*=-.72}else o.vy=0;o.vx*=.93}if(o.x<o.r){o.x=o.r;o.vx=Math.abs(o.vx)*.85}if(o.x>W-o.r){o.x=W-o.r;o.vx=-Math.abs(o.vx)*.85}
  // Nuti cabecea la pelota cuando le llega
  if(this.fase==='juego'&&t-o.tq>.9&&Math.abs(o.x-N.x)<o.r+62&&o.y>N.y-330){o.tq=t;const m=N.x<W/2?1:-1;o.vx=m*(260+Math.random()*160);o.vy=-880;snd('plop',1.1);if(N.mode!=='party'){N.mode='party';N.since=t;wait(.72).then(()=>N.mode='idle')}}
  // si queda quieta mucho rato, Nuti la va a buscar con la mirada: un saltito
  if(this.fase==='juego'&&!o.vy&&Math.abs(o.vx)<12&&t-idle>6){idle=t;o.vy=-520;o.vx=(N.x-o.x)*.35}},
 dibuja(){this.fisica();const c=this.cx();if(this.g&&this.fase!=='juego'&&(this.cajaK??1)>0){x.save();x.globalAlpha=this.cajaK??1;if(this.ab>0){const q=x.createRadialGradient(c,this.piso-140,0,c,this.piso-140,330);q.addColorStop(0,`rgba(255,240,150,${.85*this.ab})`);q.addColorStop(1,'rgba(255,240,150,0)');x.fillStyle=q;x.beginPath();x.arc(c,this.piso-140,330,0,T);x.fill()}caja(c,L(-200,this.piso,this.caida),1.05+Math.sin(t*4)*.015,this.ab,(this.tb||0)+(this.fase==='caja'&&t%2.2<.4?Math.sin(t*30)*.03:0));x.restore()}
  if(this.sale&&this.sale.k>0)dibPremio(this.g,this.sale.x,this.sale.y,this.sale.k);
  if(this.pin){const p=this.pin,b=t-p.b<2.8;dibPinguino(p.x,this.piso-(p.sube||0),port?215:225,b);if(b&&Math.floor(t*3)!==this.nn){this.nn=Math.floor(t*3);parts.push({k:'n',s:t,x:p.x+(Math.random()-.5)*150,y:this.piso-230,d:1.2})}}
  if(this.b){const o=this.b,al=cl((this.piso-o.y)/600);x.fillStyle=`rgba(30,60,10,${.28*(1-al)})`;x.beginPath();x.ellipse(o.x,this.piso+2,o.r*(1-al*.5),9*(1-al*.5),0,0,T);x.fill();const ap=t-(o.ap||-9)<.1?.88:1;x.save();x.translate(o.x,this.piso);x.scale(2-ap,ap);x.translate(-o.x,-this.piso);dibPelota(o.x,o.y,o.r,o.rot);x.restore()}
  if(this.j)this.dibujaJ();if(!this.g)this.repisa().forEach(u=>{redonda(u.x,u.y,40,true,this.j&&this.j.i===u.i);dibJuguete(u.i,u.x,u.y+31,.205)});
  if(!this.g)this.ropero().forEach(u=>{const on=(save.traje&&puedeUsar(save.traje)?save.traje:null)===u.id;x.save();soft(10,5);x.beginPath();x.arc(u.x,u.y,52,0,T);x.fillStyle='#fff';x.fill();x.restore();x.save();x.beginPath();x.arc(u.x,u.y,47,0,T);x.clip();if(u.id)amigo(TRAJES[u.id][0],u.x,u.y+66,122,{},hojaTrajes(u.id));else spr('t1',u.x,u.y+66,122,{still:true});x.restore();x.lineWidth=7;x.strokeStyle=on?'#ffd23c':'#e6ddf2';x.beginPath();x.arc(u.x,u.y,50,0,T);x.stroke()});
  if(this.g&&this.g.s)tarjetaPalabra(this.g,port?W/2:W*.62,port?225:120,this.kp);
  if(this.fase==='juego')this.dibujaReloj()}};
// ---------- un minuto de juguetes: después invita al juego que sigue, y al pasar cualquier juego (también uno repetido) se vuelve a abrir ----------
const SALA=60,salaAbierta=()=>(save.sala??SALA)>=8;let faltaSala=-9;
Object.assign(Regalo,{
 // el reloj corre solo mientras se puede jugar
 reloj(){const d=Math.min(.1,t-(this.tr||t));this.tr=t;if(this.fase!=='juego'||!accept||this.inv)return;this.queda-=d;if(!this.g){const n=Math.ceil(Math.max(0,this.queda)/5);save.sala=Math.max(0,this.queda);if(n!==this.nq){this.nq=n;mem.set(save)}}
  if(this.queda<=0&&!(this.b&&this.b.y<this.piso-this.b.r-220))this.invita()},
 async invita(){this.inv=t;accept=false;bubble=null;const g=this.g;if(!g){save.sala=0;mem.set(save)}snd('bien');N.mode='party';N.since=t;say('¡Vamos a otro juego!');await voice(2.2);if(g){salirRegalo();return}const i=recomendado();cambia(()=>{ultimo=i;juegos()[i].ir()})},
 dibujaReloj(){this.reloj();const k=cl(this.queda/SALA),a=W-265,b=62,u=this.queda<10&&!this.inv?1+Math.sin(t*6)*.06:1;x.save();x.translate(a,b);x.scale(u,u);x.save();soft(10,4);x.beginPath();x.arc(0,0,31,0,T);x.fillStyle='#fff';x.fill();x.restore();if(k>0){x.beginPath();x.moveTo(0,0);x.arc(0,0,24,-T/4,-T/4+T*k);x.closePath();x.fillStyle=k<.17?'#ff9a2e':'#58c26e';x.fill()}x.lineWidth=4;x.strokeStyle='#d9cfe8';x.beginPath();x.arc(0,0,27,0,T);x.stroke();x.restore();
  if(this.inv){const j=juegos()[recomendado()],z=back(cl((t-this.inv)/.4));if(z>0)cartaJuego(j,W/2,port?H*.36:H*.36,z*(1+Math.sin(t*5)*.03))}}});
function redondel(j,a,b,r){x.beginPath();x.arc(a,b,r,0,T);x.fillStyle='#fffaf0';x.fill();x.beginPath();x.arc(a,b,r-8,0,T);x.fillStyle=j.c;x.fill();x.save();x.beginPath();x.arc(a,b,r-8,0,T);x.clip();icono(j.id,a,b,r);x.restore()}
function cartaJuego(j,a,b,k){x.save();x.translate(a,b);x.scale(k,k);x.save();soft(20,8);x.beginPath();x.arc(0,0,118,0,T);x.fillStyle='#ffd23c';x.fill();x.restore();redondel(j,0,0,108);x.restore()}
// en el menú, si ya se usó el minuto: primero un juego (dibujo) y después la caja
function pideSala(){if(salaAbierta()){irSala();return}if(irisT||yendo)return;faltaSala=t;negado={i:-1,s:t+1.4};snd('plop',.9);say('¡Primero un juego, y después los juguetes!')}
function dibujaFaltaSala(){const l=t-faltaSala;if(l>4.2)return;const k=Math.min(back(cl(l/.35)),1-cl((l-3.9)/.3)),a=W/2,b=port?H*.24:H*.3;if(k<=0)return;const uno=l<1.3;x.save();x.translate(a,b);x.scale(k,k);x.save();soft(20,8);rr(-190,-88,380,176,44);x.fillStyle='#fffdf0';x.fill();x.restore();x.save();x.translate(-102,0);const p=uno?1.08:1;x.scale(p,p);redondel(juegos()[recomendado()],0,0,66);x.restore();x.beginPath();x.moveTo(-14,-20);x.lineTo(20,0);x.lineTo(-14,20);x.closePath();x.fillStyle='#35b45a';x.fill();caja(104,58,(uno?.6:.68),0,uno?0:Math.sin(t*8)*.06);x.restore()}
function abreRegalo(g){limpia();mode='mini';mini=Regalo;Regalo.fin=Regalo.usado=false;Regalo.sale=null;Regalo.cajaK=1;Regalo.abre(g)}
function salaRegalos(){limpia();mode='mini';mini=Regalo;Regalo.fin=true;Regalo.usado=true;Regalo.sala()}
// después del regalo se vuelve a la pantalla de premio
function trasRegalo(){if(!Regalo.g){menu();return}if(porDecidir){decidir();return}limpia();const b=base();mode='end';endBank={x:0,stand:0};startBank=-2000;place();N.y=b.y-10;got=3;N.mode='set';N.pose='c6';panelK=1;N.since=t}
const salirRegalo=()=>cambia(trasRegalo),irSala=()=>cambia(salaRegalos);
// el pingüino acompaña a Nuti en el mapa y en los juegos
function acompana(){if(!tiene('pinguino')||mode==='mini'&&mini===Regalo)return;if(mode==='menu'){const e=est(menuEn);if(!N.air)dibPinguino(cl(N.x+(N.x>W*.8?-72:72),45,W-45),e.y-e.r+30,92,N.mode==='party');return}
 if(port&&mode==='mini'&&mini.pose)return;if(!['voc','sil','mini','play','jump'].includes(mode)||startBank<-250)return;const b=base();dibPinguino((port?54:b.x-142)+startBank,b.y-14,port?112:138,N.pose==='p6'||N.mode==='party')}
