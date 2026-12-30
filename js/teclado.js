"use strict";
// Mouse y teclado (PC, tablet con teclado, Chromebook): flechas o Tab mueven el foco, Enter elige, Esc vuelve al mapa.
let foco=null,conTeclas=false,trazando=0;
function objetivos(){const o=[];if(irisT)return o;
 for(const h of hits)o.push({k:'h'+Math.round(h[0])+','+Math.round(h[1]),x:h[0]+h[2]/2,y:h[1]+h[3]/2,r:Math.min(h[2],h[3])/2,w:h[2]/2,h:h[3]/2,hud:h[1]<20,f:()=>{snd('toque');h[4]()}});
 if(mode==='menu')for(const q of o)if(q.h>q.w+20){q.y+=10+q.w-q.h;q.h=q.w}
 if(!accept)return o;
 const toca=(k,x,y,r)=>o.push({k,x,y,r,w:r,h:r,f:()=>{idle=t;mini.baja(x,y);if(mini.sube)mini.sube(x,y)}});
 if(mode==='voc'||mode==='sil')voc.forEach(v=>{if(v.k>.9)o.push({k:v,x:v.x,y:v.y,r:78,w:78,h:78,f:()=>eligeV(v)})});
 else if(mode==='play')stones.forEach(s=>{if(s.k>.9)o.push({k:s,x:s.x,y:s.y+8,r:80,w:118,h:64,f:()=>elige(s)})});
 else if(mode==='mini'){
  if(mini===Palabra)mini.f.forEach(f=>{if(f.en==null&&!f.vuela)toca(f,f.x,f.y,70)});
  else if(mini===Frase){const l=mini.lay();mini.f.forEach(f=>{if(f.en==null&&!f.vuela){const p=l.t[f.i];o.push({k:f,x:p.x,y:p.y,r:l.h/2,w:p.w/2,h:l.h/2,f:()=>{idle=t;mini.baja(p.x,p.y)}})}})}
  else if(mini===Pesca)mini.p.forEach(f=>{if(!f.ido&&f.x>base().x+190&&f.x<W-20)toca(f,f.x,f.y,72)});
  else if(mini===Canasta)mini.o.forEach(q=>{if(!q.ido&&q.k>.9)toca(q,q.x,q.y,92)});
  else if(mini===Descubre){const l=mini.lay();for(let q=0;q<5;q++)toca('b'+q,l.b(q).x,l.b(q).y,l.z/2);halladas().forEach(w=>{const p=mini.casilla(hallar().indexOf(w));toca('w'+w,p.x,p.y,40)})}
  else if(mini===Encuentra)mini.o.forEach((q,i)=>{const p=mini.pos();if(q.k>.9)o.push({k:q,x:p.x,y:p.y(i),r:p.h/2,w:p.w/2,h:p.h/2,f:()=>{idle=t;mini.baja(p.x,p.y(i))}})});
  else if(mini===Sopa){const g=mini.pos();mini.c.forEach((q,i)=>toca('c'+i,g.x+(i%5)*g.z,g.y+Math.floor(i/5)*g.z,g.z*.42))}
  else if(mini===Regalo){if(mini.fase==='caja')toca('caja',mini.cx(),mini.piso-90,110);if(mini.b)toca('bola',mini.b.x,mini.b.y,mini.b.r);if(mini.j)toca('jug',mini.j.ax??mini.j.x,(mini.j.ay??mini.piso)-90,90);if(!mini.g)mini.repisa().forEach(u=>toca('q'+u.i,u.x,u.y,40));if(mini.pin)toca('pin',mini.pin.x,mini.piso-100,100);if(!mini.g)mini.ropero().forEach(u=>toca('r'+u.id,u.x,u.y,50))}
 }return o}
const enfocado=o=>foco&&o.find(q=>q.k===foco.k);
function primero(o){const l=o.filter(q=>!q.hud);return(l.length?l:o).sort((a,b)=>a.x+a.y*.4-b.x-b.y*.4)[0]}
function mueveFoco(dx,dy){const o=objetivos();if(!o.length)return;let a=enfocado(o);
 if(!a||!conTeclas)a=a||(mode==='menu'?o.reduce((m,q)=>Math.hypot(q.x-N.x,q.y-N.y-70)<Math.hypot(m.x-N.x,m.y-N.y-70)?q:m):primero(o));
 else{let b=null,m=1e9;for(const q of o){if(q.k===a.k)continue;const u=(q.x-a.x)*dx+(q.y-a.y)*dy,v=Math.abs((q.x-a.x)*dy)+Math.abs((q.y-a.y)*dx);if(u<12)continue;const d=u+v*2;if(d<m){m=d;b=q}}if(b)a=b}
 foco=a;conTeclas=true;idle=t}
function siguienteFoco(s){const o=objetivos();if(!o.length)return;const i=conTeclas&&foco?o.findIndex(q=>q.k===foco.k):-1;foco=i<0?primero(o):o[(i+s+o.length)%o.length];conTeclas=true;idle=t}
function dibujaFoco(){if(!conTeclas||irisT)return;const o=objetivos();let a=enfocado(o);
 if(!a&&foco&&accept&&!escribiendo()&&o.some(q=>!q.hud)){foco=o.filter(q=>!q.hud).reduce((m,q)=>Math.hypot(q.x-foco.x,q.y-foco.y)<Math.hypot(m.x-foco.x,m.y-foco.y)?q:m);a=foco}
 if(!a)return;foco=a;const p=12+Math.sin(t*5)*3,redondo=Math.abs(a.w-a.h)<6;x.save();x.beginPath();if(redondo)x.arc(a.x,a.y,a.r+p,0,T);else rr(a.x-a.w-p,a.y-a.h-p,2*(a.w+p),2*(a.h+p),a.h*.6+p);x.lineWidth=13;x.strokeStyle='#5b2a9d';x.stroke();x.lineWidth=6;x.strokeStyle='#ffe36b';x.stroke();x.restore()}
const escribiendo=()=>mode==='mini'&&mini===Escribe;
// Escribe la P con teclas: al mantener una flecha o Enter, el lápiz avanza por el trazo
function trazaTeclas(d){if(!trazando||!escribiendo()||!accept)return;const s=mini.l[mini.j];if(!s)return;const c=mini.centro();mini.acum=(mini.acum||0)+d*s.length/1.9;const n=Math.floor(mini.acum);if(n<1)return;mini.acum-=n;const p=s[Math.min(s.length-1,mini.i+n)],j=mini.j;idle=t;mini.on=true;const viejo=mini.i;mini.mueve(c.x+p[0]*c.s,c.y+p[1]*c.s);if(mini.j===j&&mini.i===viejo)mini.i=Math.min(s.length-3,viejo+1);if(mini.j!==j)trazando=0}
// Volver: tecla Esc y botón atrás de Android. Devuelve false cuando ya no queda dónde volver.
function atras(){if(irisT)return true;if(mode==='load'||mode==='title'||mode==='intro'||mode==='menu'||mode==='quien'&&Quien.sigue!==menu)return false;cambia(menu);return true}
window.atras=atras;
const FLECHA={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;const f=FLECHA[e.key];
 if(escribiendo()&&(f||e.key==='Enter')&&!(e.key==='Enter'&&conTeclas&&foco&&enfocado(objetivos()))){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){audio();trazando=1}return}
 if(f){e.preventDefault();e.stopImmediatePropagation();if(mode!=='title'&&mode!=='intro'){audio();mueveFoco(...f)}return}
 if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();siguienteFoco(e.shiftKey?-1:1);return}
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)atras();return}
 if(e.key==='Enter'&&conTeclas){const a=enfocado(objetivos());if(a){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat){audio();a.f()}return}if(mode==='mini'||mode==='play'||mode==='voc'||mode==='sil')e.stopImmediatePropagation()}
},true);
addEventListener('keyup',e=>{if(FLECHA[e.key]||e.key==='Enter'){trazando=0;if(escribiendo())mini.on=false}},true);
addEventListener('blur',()=>{trazando=0});
c.addEventListener('pointerdown',()=>{conTeclas=false},true);
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const a=e.clientX*W/innerWidth,b=e.clientY*H/innerHeight;let m='default';
 if(mode==='mini'&&mini===Palabra&&mini.sol)m='grabbing';else if(escribiendo()&&accept)m=objetivos().some(q=>Math.abs(a-q.x)<q.w&&Math.abs(b-q.y)<q.h)?'pointer':'crosshair';else if(objetivos().some(q=>Math.abs(a-q.x)<=q.w&&Math.abs(b-q.y)<=q.h))m=mode==='mini'&&mini===Palabra&&b>120?'grab':'pointer';
 if(c.style.cursor!==m)c.style.cursor=m});
