"use strict";
// Tocar todo hasta acertar no conviene: tras un error las opciones cambian de lugar y lo que costó vuelve más adelante.
// Acertar a la primera da una estrella dorada; cada tres seguidas, Nuti celebra. Nunca se quita nada.
const PISTA=9; // segundos sin tocar antes de que brille la respuesta; con esa ayuda no hay estrella dorada
let limpio=true,fallo=false,racha=0,oroHoy=0,oros=[],lluvia=-9,porFestejar=null;
if(!(save.oro>0))save.oro=0;
function empiezaOro(){oroHoy=0;limpio=true;fallo=false}
function falla(){limpio=false;fallo=true;racha=0}
// se llama al resolver cada pregunta; deja todo listo para la siguiente
function acierta(a,b){if(limpio){oroHoy++;racha++;save.oro++;mem.set(save);oros.push({s:t,x:cl(a,90,W-90),y:Math.max(b,190)});wait(.35).then(()=>snd('bien',1.5,.4));
  porFestejar=save.oro===1?['¡Estrella dorada!','¡Estrella dorada! ¡Acertaste a la primera!']:racha%3===0?['¡'+racha+' seguidas a la primera!','¡Qué buen oído!']:null}
 limpio=true;fallo=false}
async function festejo(){const f=porFestejar;porFestejar=null;if(!f)return;bubble={a:f[0],s:'',z:'',at:t};say(f[1]);lluvia=t;snd('fiesta',1.15,.6);burst(N.x,N.y-320,40);N.mode='party';N.since=t;await wait(1.42);N.mode='idle';await voice(.4);bubble=null}
// las opciones se esconden y salen en otro lugar; lee da el lugar de cada una y pone lo cambia
async function baraja(l,lee,pone,fin){await tw(.2,q=>l.forEach(o=>o.k=1-q));const v=l.map(lee);let m,n=0;do m=mix(v.map((_,i)=>i));while(v.length>2&&++n<20&&m.every((j,i)=>j===i));l.forEach((o,i)=>pone(o,v[m[i]]));if(fin)fin();snd('plop',1.15);await tw(.32,q=>l.forEach(o=>o.k=back(q)))}
// ---------- dibujo ----------
// estrella dorada: con cara y rayos, para no confundirla con las de cada juego
function estrellaOro(a,b,r,rayos){x.save();x.translate(a,b);if(rayos){x.save();x.rotate(t*.9);x.fillStyle='rgba(255,236,130,.55)';for(let i=0;i<10;i++){x.rotate(T/10);x.beginPath();x.moveTo(-r*.13,-r*.9);x.lineTo(r*.13,-r*.9);x.lineTo(0,-r*1.75);x.fill()}x.restore()}
 star(0,0,r,0,'#ffb400','#fff');star(0,-r*.02,r*.74,0,'#ffe27a','#ffcf3f');x.fillStyle='#6b3f00';for(const d of[-1,1]){x.beginPath();x.ellipse(d*r*.17,-r*.08,r*.06,r*.1,0,0,T);x.fill()}x.strokeStyle='#6b3f00';x.lineWidth=r*.07;x.lineCap='round';x.beginPath();x.arc(0,r*.06,r*.17,.35,Math.PI-.35);x.stroke();x.restore()}
function fichaOro(a,b,n){x.save();soft(12,4);rr(a,b,122,72,36);x.fillStyle='rgba(255,255,255,.93)';x.fill();x.restore();estrellaOro(a+42,b+38,25);txt(String(n),a+(n>99?90:86),b+39,n>99?30:38,'#a86400')}
function dibujaOro(){const a=W-240-134,juego=['play','jump','voc'].includes(mode)||mode==='mini'&&!mini.sinHud;oros=oros.filter(o=>t-o.s<1.25);if(juego&&oroHoy)fichaOro(a,24,oroHoy-oros.length);
 if(juego)for(const o of oros){const l=t-o.s,k=back(l/.35),e=io(cl((l-.7)/.55));estrellaOro(L(o.x,a+42,e),L(o.y,62,e),L(64*k,25,e),l<.75)}
 if(!calm&&t-lluvia<2.4)for(let i=0;i<16;i++){const l=t-lluvia-R(i+40)*.7;if(l<0)continue;const r=14+R(i+9)*16;x.save();x.globalAlpha=1-cl((t-lluvia-1.9)/.5);x.translate(R(i+2)*W,-40+l*(H*.42+R(i+5)*H*.2));x.rotate(Math.sin(l*3+i)*.5);estrellaOro(0,0,r);x.restore()}}
// en la pantalla final: cuántas salieron a la primera
function oroFinal(cx){if(!oroHoy)return;const s='¡'+oroHoy+' a la primera!',y=port?382:344;x.font='700 34px F';const w=x.measureText(s).width+110;x.save();soft();rr(cx-w/2,y-34,w,68,34);x.fillStyle='#fff6cf';x.fill();x.restore();estrellaOro(cx-w/2+42,y,25);txt(s,cx+28,y+2,34,'#a86400')}
