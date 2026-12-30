"use strict";
// Regalos sorpresa. Se ganan por avanzar y nunca se pierden.
// desde: cuántos juegos distintos hay que haber terminado.
const REGALOS=[
 {id:'pelota',s:['pe','lo','ta'],desde:1,pide:'Toca la pelota'},
 {id:'pinguino',w:'pingüino',s:['pin','güi','no'],desde:3,pide:'Toca al pingüino'},
 {id:'poncho',s:['pon','cho'],desde:5,pide:'¡Mira mi poncho!',traje:1},
 {id:'pirata',s:['pi','ra','ta'],desde:7,get pide(){return'¡Soy '+quien().n+' pirata!'},traje:1}];
const TRAJES={poncho:['po1','po2','po3'],pirata:['pt1','pt2','pt3']};if(save.traje&&save.traje!=='vestido'&&!save.regalos?.includes(save.traje))save.traje=null;
if(!Array.isArray(save.regalos))save.regalos=[];
const tiene=id=>save.regalos.includes(id),palabraDe=g=>g.w||g.id;
const tocaRegalo=()=>{const n=ORDEN.reduce((s,k)=>s+Object.keys(save.letras[k]).length,0);return REGALOS.find(g=>!tiene(g.id)&&n>=g.desde&&puedeUsar(g.id))};
// ---------- dibujos ----------
function dibPelota(a,b,r,rot){if(!ok(amigos))return;const i=AM.bola,s=r/150;x.save();x.translate(a,b);x.rotate(rot);x.scale(s,s);x.drawImage(amigos,i%6*CW,Math.floor(i/6)*CH,CW,CH,-CW/2,-CH/2,CW,CH);x.restore()}
// (a,b) son los pies; h la altura; baila: false quieto, true bailando
function dibPinguino(a,b,h,baila){const q=t*3.4,f=q%1,i=Math.floor(q)%6,sal=baila?Math.sin(f*Math.PI)*h*(i===4?.3:.1):0;x.fillStyle='rgba(30,60,10,.22)';x.beginPath();x.ellipse(a,b,h*.26,h*.04,0,0,T);x.fill();const n=baila?['pg4','pg5','pg4','pg5','pg3','pg2'][i]:t%5<.9?'pg2':'pg1',br=baila?1-.06*Math.cos(f*T):1+Math.sin(t*2.6)*.01;amigo(n,a,b-sal,h,{sy:br,sx:2-br,rot:baila?0:Math.sin(t*1.7)*.015})}
function caja(a,b,s,ab,tiem){// ab: 0 cerrada, 1 abierta
 x.save();x.translate(a,b);x.scale(s,s);x.rotate(tiem);x.save();soft(16,8);x.fillStyle='#8a45c8';rr(-85,-130,170,130,14);x.fill();x.restore();x.fillStyle='#ffd23c';x.fillRect(-16,-130,32,130);x.fillStyle='rgba(255,255,255,.14)';rr(-85,-130,60,130,14);x.fill();x.save();x.translate(ab*150,-130-ab*210);x.rotate(ab*2.2);x.globalAlpha=1-cl((ab-.6)/.4);x.fillStyle='#a864e0';rr(-97,-38,194,44,12);x.fill();x.fillStyle='#ffd23c';x.fillRect(-16,-38,32,44);for(const k of[-1,1]){x.beginPath();x.ellipse(k*28,-56,30,17,k*-.45,0,T);x.lineWidth=12;x.strokeStyle='#ffd23c';x.stroke()}x.restore();x.restore()}
function tarjetaPalabra(g,cx,y,k){if(k<=0)return;const z=port?76:80;x.font=`700 ${z}px F`;const ws=g.s.map(s=>x.measureText(s).width),w=ws.reduce((a,b)=>a+b,0)+90;x.save();x.translate(cx,y);x.scale(k,k);x.save();soft(16,7);rr(-w/2,-62,w,124,40);x.fillStyle='#fff';x.fill();x.restore();let p=-w/2+45;g.s.forEach((s,i)=>{const on=Regalo.sil===i;txt(s,p,on?-3:3,z,on?'#e0489a':i%2?'#2c6fd6':'#7a35c9',0,0,'left');p+=ws[i]});x.restore()}
// ---------- escena ----------
const Regalo={sinHud:true,
 prepara(){startBank=W+60-base().x-135;this.b=null;this.pin=null;this.notas=0;this.sil=-1;this.kp=0;const b=base();N.x=port?170:W*.24;N.y=b.y-10;this.piso=b.y-10},
 place(){this.piso=base().y-10;startBank=W+60-base().x-135;N.x=port?170:W*.24;N.y=this.piso},
 // abre una sorpresa nueva
 async abre(g){this.prepara();this.g=g;this.fase='caja';this.ab=0;this.caida=0;const c=this.cx();N.pose='t1';snd('salto',.8);await tw(.55,k=>this.caida=k*k);snd('paso',.7,1);burst(c,this.piso,10);N.mode='set';N.pose='p5';globoTexto('¡Una sorpresa! Toca el regalo','','¡Una sorpresa! Toca el regalo');accept=true},
 // sala de juegos con todo lo ganado
 sala(){this.prepara();this.g=null;this.fase='juego';accept=true;if(tiene('pelota'))this.suelta(W*.6,this.piso-330,-60);if(tiene('pinguino'))this.pin={x:port?560:W*.78,b:-9};globoTexto('¡A jugar!','','¡A jugar!');wait(2.4).then(()=>bubble=null)},
 cx(){return port?W*.64:W*.6},
 suelta(a,b,v){this.b={x:a,y:b,vx:v,vy:-200,r:port?58:62,rot:0,tq:0}},
 async destapa(){accept=false;bubble=null;const g=this.g,c=this.cx();this.fase='abre';snd('toque');await tw(.45,k=>this.tb=Math.sin(k*T*3)*.09);this.tb=0;save.regalos.includes(g.id)||save.regalos.push(g.id);mem.set(save);snd('fiesta');burst(c,this.piso-150,70);tw(.7,k=>this.ab=k);N.mode='party';N.since=t;
  if(g.id==='pelota')this.suelta(c,this.piso-190,30),this.b.vy=-820;else if(g.traje){N.mode='set';N.pose='c6';flash=t;save.traje=g.id;mem.set(save);N.mode='party';N.since=t;tw(.7,k=>N.y=this.piso-Math.sin(k*Math.PI)*120)}else{this.pin={x:c,b:t,sube:0};tw(.7,k=>this.pin.sube=Math.sin(k*Math.PI)*240)}
  await wait(.75);tw(.4,k=>this.cajaK=1-k);tw(.4,k=>this.kp=back(k));await wait(.45);N.mode='idle';for(let i=0;i<g.s.length;i++){this.sil=i;say(g.s[i],null);snd('toque',1+i*.1,.5);await voice(.6)}this.sil=-1;say('¡'+palabraDe(g)+'!');await voice(1.1);this.fase='juego';accept=true;globoTexto(g.pide,'',g.pide);this.fin=true;if(g.traje){N.mode='party';N.since=t;wait(2.8).then(()=>N.mode='idle')}},
 repite(){if(this.g&&this.fase==='caja')say('¡Una sorpresa! Toca el regalo');else if(this.g&&!this.usado)say(this.g.pide)},
 baja(a,b){if(this.fase==='caja'){if(Math.abs(a-this.cx())<150&&b>this.piso-240&&b<this.piso+40)this.destapa();return}
  const o=this.b;if(o&&Math.hypot(a-o.x,b-o.y)<o.r+45){this.usado=true;bubble=null;o.vy=-1000-Math.random()*200;o.vx=cl((o.x-a)*9,-420,420)+(Math.random()-.5)*160;snd('plop',.8);snd('salto',1.1,.4);return}
  const p=this.pin;if(p&&Math.abs(a-p.x)<95&&b>this.piso-240&&b<this.piso+30){this.usado=true;bubble=null;p.b=t;N.mode='party';N.since=t;snd('bien');burst(p.x,this.piso-210,16);wait(2.86).then(()=>{if(N.mode==='party'&&t-N.since>2.8)N.mode='idle'});return}
  if(!this.g){const u=this.ropero().find(u=>cerca(a,b,u,50));if(u){save.traje=u.id;mem.set(save);snd('plop',1.2);if(u.id)say('¡'+u.id+'!');N.mode='party';N.since=t;wait(1.4).then(()=>N.mode='idle');return}}
  if(Math.abs(a-N.x)<90&&b>N.y-290&&b<N.y+10&&N.mode==='idle'){this.usado=true;N.mode='party';N.since=t;snd('bien',1.1);wait(.72).then(()=>N.mode='idle')}},
 // ropero: gorra de siempre, poncho y pirata
 ropero(){const l=REGALOS.filter(g=>g.traje&&tiene(g.id)&&puedeUsar(g.id));if(!l.length)return[];return[{id:null},...l].map((g,i,m)=>({id:g.id,x:W/2+(i-(m.length-1)/2)*124,y:port?H*.80:H-62}))},
 fisica(){const o=this.b,d=Math.min(.033,t-(this.ta||t));this.ta=t;if(!o||!d)return;o.vy+=1700*d;o.x+=o.vx*d;o.y+=o.vy*d;o.rot+=o.vx*d/o.r;const f=this.piso-o.r;if(o.y>f){o.y=f;if(o.vy>120){if(o.vy>260)snd('paso',.6,cl(o.vy/1100,.2,1));o.ap=t;o.vy*=-.72}else o.vy=0;o.vx*=.93}if(o.x<o.r){o.x=o.r;o.vx=Math.abs(o.vx)*.85}if(o.x>W-o.r){o.x=W-o.r;o.vx=-Math.abs(o.vx)*.85}
  // Nuti cabecea la pelota cuando le llega
  if(this.fase==='juego'&&t-o.tq>.9&&Math.abs(o.x-N.x)<o.r+62&&o.y>N.y-330){o.tq=t;const m=N.x<W/2?1:-1;o.vx=m*(260+Math.random()*160);o.vy=-880;snd('plop',1.1);if(N.mode!=='party'){N.mode='party';N.since=t;wait(.72).then(()=>N.mode='idle')}}
  // si queda quieta mucho rato, Nuti la va a buscar con la mirada: un saltito
  if(this.fase==='juego'&&!o.vy&&Math.abs(o.vx)<12&&t-idle>6){idle=t;o.vy=-520;o.vx=(N.x-o.x)*.35}},
 dibuja(){this.fisica();const c=this.cx();if(this.g&&this.fase!=='juego'&&(this.cajaK??1)>0){x.save();x.globalAlpha=this.cajaK??1;if(this.ab>0){const q=x.createRadialGradient(c,this.piso-140,0,c,this.piso-140,330);q.addColorStop(0,`rgba(255,240,150,${.85*this.ab})`);q.addColorStop(1,'rgba(255,240,150,0)');x.fillStyle=q;x.beginPath();x.arc(c,this.piso-140,330,0,T);x.fill()}caja(c,L(-200,this.piso,this.caida),1.05+Math.sin(t*4)*.015,this.ab,(this.tb||0)+(this.fase==='caja'&&t%2.2<.4?Math.sin(t*30)*.03:0));x.restore()}
  if(this.pin){const p=this.pin,b=t-p.b<2.8;dibPinguino(p.x,this.piso-(p.sube||0),port?215:225,b);if(b&&Math.floor(t*3)!==this.nn){this.nn=Math.floor(t*3);parts.push({k:'n',s:t,x:p.x+(Math.random()-.5)*150,y:this.piso-230,d:1.2})}}
  if(this.b){const o=this.b,al=cl((this.piso-o.y)/600);x.fillStyle=`rgba(30,60,10,${.28*(1-al)})`;x.beginPath();x.ellipse(o.x,this.piso+2,o.r*(1-al*.5),9*(1-al*.5),0,0,T);x.fill();const ap=t-(o.ap||-9)<.1?.88:1;x.save();x.translate(o.x,this.piso);x.scale(2-ap,ap);x.translate(-o.x,-this.piso);dibPelota(o.x,o.y,o.r,o.rot);x.restore()}
  if(!this.g)this.ropero().forEach(u=>{const on=(save.traje&&puedeUsar(save.traje)?save.traje:null)===u.id;x.save();soft(10,5);x.beginPath();x.arc(u.x,u.y,52,0,T);x.fillStyle='#fff';x.fill();x.restore();x.save();x.beginPath();x.arc(u.x,u.y,47,0,T);x.clip();if(u.id)amigo(TRAJES[u.id][0],u.x,u.y+66,122,{},hojaTrajes(u.id));else spr('t1',u.x,u.y+66,122,{still:true});x.restore();x.lineWidth=7;x.strokeStyle=on?'#ffd23c':'#e6ddf2';x.beginPath();x.arc(u.x,u.y,50,0,T);x.stroke()});
  if(this.g)tarjetaPalabra(this.g,port?W/2:W*.62,port?225:120,this.kp)}};
function abreRegalo(g){limpia();mode='mini';mini=Regalo;Regalo.fin=Regalo.usado=false;Regalo.cajaK=1;Regalo.abre(g)}
function salaRegalos(){limpia();mode='mini';mini=Regalo;Regalo.fin=true;Regalo.usado=true;Regalo.sala()}
// después del regalo se vuelve a la pantalla de premio
function trasRegalo(){if(!Regalo.g){menu();return}limpia();const b=base();mode='end';endBank={x:0,stand:0};startBank=-2000;place();N.y=b.y-10;got=3;newCap=nuevoColor=nuevoVestido=-1;N.mode='set';N.pose='c6';panelK=1;N.since=t}
const salirRegalo=()=>cambia(trasRegalo),irSala=()=>cambia(salaRegalos);
// el pingüino acompaña a Nuti en el mapa y en los juegos
function acompana(){if(!tiene('pinguino')||mode==='mini'&&mini===Regalo)return;if(mode==='menu'){const e=est(menuEn);if(!N.air)dibPinguino(cl(N.x+(N.x>W*.8?-72:72),45,W-45),e.y-e.r+30,92,N.mode==='party');return}
 if(port&&mode==='mini'&&mini.pose)return;if(!['voc','sil','mini','play','jump'].includes(mode)||startBank<-250)return;const b=base();dibPinguino((port?54:b.x-142)+startBank,b.y-14,port?112:138,N.pose==='p6'||N.mode==='party')}
