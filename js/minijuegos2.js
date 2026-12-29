"use strict";
// Dos retos del video de la R: encontrar la palabra correcta y la sopa de letras.
// ---------- encuentra la palabra ----------
const Encuentra={o:[],
 empieza(){this.r=0;this.l=mix(LT.parecidas);this.fk=0;this.ronda()},
 pos(){if(port)return{fig:{x:535,y:H*.535,r:112},x:W/2,y:i=>H*.72+i*Math.min(142,H*.093),w:440,h:Math.min(120,H*.08)};const b=base(),x0=b.x+190,an=W-x0-30;return{fig:{x:x0+an*.24,y:H-345,r:Math.min(140,an*.2)},x:x0+an*.71,y:i=>H-490+i*146,w:Math.min(400,an*.52),h:122}},
 async ronda(){const[w,m]=this.l[this.r];this.w=w;this.ya=0;this.o=mix([w,...m]).map(s=>({s,k:0}));tw(.4,k=>this.fk=back(k));this.o.forEach((q,i)=>wait(.15+i*.12).then(()=>{snd('plop',.85+i*.12);tw(.35,k=>q.k=back(k))}));this.pide();await wait(.7);accept=true},
 pide(){globoTexto('¿Cuál dice ',this.w+'?','¿Cuál dice '+this.w+'?');showSyl=false},
 repite(){showSyl=true;say('¿Cuál dice '+this.w+'?')},
 async baja(a,b){const p=this.pos(),i=this.o.findIndex((q,i)=>Math.abs(a-p.x)<p.w/2&&Math.abs(b-p.y(i))<p.h/2);if(i<0)return;const q=this.o[i];accept=false;q.tap=t;
  if(q.s!==this.w){q.bad=t;q.no=1;snd('casi');gesto('p3',1.1);bubble={a:'Esa dice ',s:q.s,z:'',at:t};showSyl=true;say('Esa dice '+q.s);await voice(1.3);globoTexto('¡Casi! Escucha otra vez','','¡Casi! Escucha otra vez.');await voice(1.4);this.pide();showSyl=true;accept=true;return}
  this.ya=t;snd('bien');bubble={a:'¡',s:this.w,z:'!',at:t};showSyl=true;say('¡'+this.w+'!');gesto('p6',1.5);burst(p.x,p.y(i),34);estrella(p.x+p.w/2-20,p.y(i));await voice(1.7);this.r++;
  if(this.r<this.l.length){await tw(.25,k=>{this.fk=1-k;this.o.forEach(q=>q.k=1-k)});this.ronda()}else{globoTexto('¡Muy bien!','','¡Muy bien!');terminaCon('encuentra')}},
 dibuja(){const p=this.pos();if(this.fk>0)figura(this.w,p.fig.x,p.fig.y+Math.sin(t*2)*4,p.fig.r*this.fk);
  this.o.forEach((q,i)=>{if(q.k<=0)return;const si=this.ya&&q.s===this.w,ayuda=accept&&q.s===this.w&&t-idle>8?1+Math.sin(t*5)*.035:1;x.save();x.translate(p.x+agita(q),p.y(i));x.scale(q.k*ayuda,q.k*ayuda);x.globalAlpha=q.no||this.ya&&!si?.55:1;x.save();soft(12,6);rr(-p.w/2,-p.h/2,p.w,p.h,30);x.fillStyle=si?'#ffe36b':'#fffdf0';x.fill();x.restore();x.lineWidth=7;x.strokeStyle=si?'#f2a516':COLF[i];rr(-p.w/2+4,-p.h/2+4,p.w-8,p.h-8,27);x.stroke();txt(q.s,0,2,p.h*.62,'#3b2f5c');x.restore()})}};
// ---------- sopa de letras ----------
const Sopa={c:[],N:5,
 empieza(){this.w=LT.sopa.map(w=>({w,k:0}));this.arma();this.sel=null;this.fin1=null;this.k=0;tw(.5,k=>this.k=back(k));globoTexto('Busca palabras','','Busca las palabras escondidas');wait(.8).then(()=>accept=true)},
 // coloca las palabras en filas o columnas y rellena con consonantes, para que no se formen otras palabras
 arma(){const n=this.N;for(let v=0;v<400;v++){const c=Array(n*n).fill('');let bien=true;for(const o of this.w){const op=[];for(const d of[1,n])for(let i=0;i<n*n;i++){const f=Math.floor(i/n),col=i%n;if((d===1?col:f)+o.w.length>n)continue;const l=[...o.w].map((_,q)=>i+q*d);if(l.every((z,q)=>!c[z]||c[z]===o.w[q])&&!l.every(z=>c[z]))op.push(l)}if(!op.length){bien=false;break}o.l=mix(op)[0];o.l.forEach((z,q)=>c[z]=o.w[q])}
   if(!bien)continue;this.c=c.map(q=>q||mix([...'bdfglmnstv'])[0]);const li=[];for(let i=0;i<n;i++)li.push(this.c.slice(i*n,i*n+n).join(''),this.c.filter((_,z)=>z%n===i).join(''));if(this.w.every(o=>li.reduce((s,l)=>s+l.split(o.w).length-1,0)===1))return}},
 pos(){const n=this.N;if(port){const z=Math.min(104,H*.068);return{z,x:W/2-z*2,y:H*.985-z*4.6,lx:i=>390+i*125,ly:()=>H*.55,r:54}}const z=Math.min(104,(W-base().x-430)/n);const x0=W-40-z*4.5,m=H/2+(W<1250?85:45);return{z,x:x0,y:m-z*2,lx:()=>x0-z*.5-92,ly:i=>m+(i-1)*(W<1250?150:158),r:62}},
 repite(){say('Busca palabras')},
 celda(a,b){const p=this.pos(),q=Math.round((a-p.x)/p.z),f=Math.round((b-p.y)/p.z);return q<0||f<0||q>=this.N||f>=this.N?-1:f*this.N+q},
 linea(a,b){const n=this.N,fa=Math.floor(a/n),fb=Math.floor(b/n),ca=a%n,cb=b%n,o=[];if(fa===fb)for(let i=Math.min(ca,cb);i<=Math.max(ca,cb);i++)o.push(fa*n+i);else if(ca===cb)for(let i=Math.min(fa,fb);i<=Math.max(fa,fb);i++)o.push(i*n+ca);return o},
 // sirve arrastrar por encima de la palabra, o tocar la primera letra y después la última
 baja(a,b){const p=this.pos(),j=this.w.findIndex((_,i)=>cerca(a,b,{x:p.lx(i),y:p.ly(i)},p.r));if(j>=0){snd('toque');globoTexto('',this.w[j].w,this.w[j].w);showSyl=true;return}
  const i=this.celda(a,b);if(i<0)return;if(this.sel!=null&&this.sel!==i&&this.linea(this.sel,i).length>1){this.hasta=i;this.arr=true;return}this.sel=i;this.hasta=i;this.arr=true;snd('toque',1.1)},
 mueve(a,b){if(!this.arr||this.sel==null)return;const i=this.celda(a,b);if(i>=0&&i!==this.hasta&&this.linea(this.sel,i).length){this.hasta=i;snd('paso',1.6,.35)}},
 sube(){if(!this.arr)return;this.arr=false;if(this.sel==null||this.hasta===this.sel)return;const l=this.linea(this.sel,this.hasta),s=l.map(i=>this.c[i]).join(''),o=this.w.find(o=>!o.si&&o.w===s);this.sel=null;if(o)this.halla(o);else{this.mal={l,t};snd('casi',1.1,.7)}},
 async halla(o){o.si=t;accept=false;const p=this.pos(),i=this.w.indexOf(o),m=o.l[Math.floor(o.l.length/2)];snd('bien');burst(p.x+(m%this.N)*p.z,p.y+Math.floor(m/this.N)*p.z,30);bubble={a:'¡',s:o.w,z:'!',at:t};showSyl=true;say('¡'+o.w+'!');gesto('p6',1.3);estrella(p.lx(i),p.ly(i));await voice(1.5);if(this.w.every(o=>o.si)){globoTexto('¡Muy bien!','','¡Muy bien!');terminaCon('sopa');return}accept=true;idle=t},
 cinta(l,c,p,g){const q=i=>[p.x+(i%this.N)*p.z,p.y+Math.floor(i/this.N)*p.z];x.lineCap='round';x.lineWidth=p.z*(g||.74);x.strokeStyle=c;x.beginPath();x.moveTo(...q(l[0]));const f=q(l[l.length-1]);x.lineTo(f[0]+.01,f[1]);x.stroke()},
 dibuja(){const p=this.pos(),n=this.N,k=this.k;if(k<=0)return;x.save();const cx=p.x+p.z*2,cy=p.y+p.z*2;x.translate(cx,cy);x.scale(k,k);x.translate(-cx,-cy);x.save();soft(16,8);rr(p.x-p.z*.62,p.y-p.z*.62,p.z*5.24,p.z*5.24,34);x.fillStyle='#fffdf0';x.fill();x.restore();x.lineWidth=7;x.strokeStyle='#7ac74f';rr(p.x-p.z*.62+3,p.y-p.z*.62+3,p.z*5.24-6,p.z*5.24-6,31);x.stroke();
  const CO=['#ffc9c4','#bfe0ff','#ffe39a'];this.w.forEach((o,i)=>{if(o.si)this.cinta(o.l,CO[i],p,.74*back((t-o.si)/.35))});if(this.mal&&t-this.mal.t<.5){x.globalAlpha=k*(1-(t-this.mal.t)/.5);this.cinta(this.mal.l,'#ddd6e6',p);x.globalAlpha=1}
  if(this.sel!=null)this.cinta(this.linea(this.sel,this.hasta).length?this.linea(this.sel,this.hasta):[this.sel],'#d9c2f5',p);
  const pista=accept&&this.sel==null&&t-idle>8?this.w.find(o=>!o.si):null;this.c.forEach((q,i)=>{const s=pista&&pista.l[0]===i?1+Math.sin(t*5)*.18:1;txt(q,p.x+(i%n)*p.z,p.y+Math.floor(i/n)*p.z+2,p.z*.6*s,pista&&pista.l[0]===i?'#7a35c9':'#3b2f5c')});x.restore();
  this.w.forEach((o,i)=>{const a=p.lx(i),b=p.ly(i);figura(o.w,a,b,p.r*k);if(k<.9)return;x.font='700 30px F';const w=x.measureText(o.w).width+28;x.save();soft(6,2);rr(a-w/2,b+p.r-14,w,40,20);x.fillStyle=o.si?'#ffe36b':'#fff';x.fill();x.restore();txt(o.w,a,b+p.r+7,30,'#4a3a63')})}};
// ---------- arma la frase: última ronda de "Arma la palabra" ----------
const Frase={f:[],
 empieza(){const q=LT.frase;this.q=q;this.n=0;this.lee=-1;this.fin=0;this.fk=0;let o;do o=mix([...q.w,...(q.mas||[])]);while(q.w.every((s,i)=>o[i]===s));this.f=o.map((s,i)=>({s,i,k:0,c:COLF[i%4]}));tw(.4,k=>this.fk=back(k));this.f.forEach((f,i)=>wait(.1+i*.12).then(()=>{snd('plop',.85+i*.12);tw(.35,k=>f.k=back(k))}));this.pide();wait(.7).then(()=>accept=true)},
 pide(){globoTexto('Arma la frase','','Arma la frase: '+this.q.t)},
 repite(){say('Arma la frase: '+this.q.t)},
 // t: fichas abajo, por su orden de salida; s: casillas de la frase
 lay(){const b=base(),i=port?24:b.x+190,an=(port?W-24:W-24)-i,y=port?H*.765:H-268,ty=port?H*.895:H-112,g=14;let z=port?56:60;const mide=l=>{x.font=`700 ${z}px F`;return l.map(s=>x.measureText(s).width+z*.75)};const suma=l=>l.reduce((a,b)=>a+b,0)+g*(l.length-1);const lt=this.f.map(f=>f.s),ls=this.q.w;const m=Math.max(suma(mide(lt)),suma(mide(ls))+30);if(m>an)z=Math.floor(z*an/m);const fila=(l,y)=>{const w=mide(l);let a=i+an/2-suma(w)/2;return w.map(w=>{const p={x:a+w/2,y,w};a+=w+g;return p})};return{z,h:z*1.75,t:fila(lt,ty),s:fila(ls,y),fig:port?{x:535,y:H*.535,r:112}:{x:i+an*.66,y:H-468,r:112}}},
 async baja(a,b){const l=this.lay(),f=this.f.find(f=>{const p=l.t[f.i];return f.en==null&&!f.vuela&&Math.abs(a-p.x)<p.w/2+6&&Math.abs(b-p.y)<l.h/2+8});if(!f)return;accept=false;
  if(f.s!==this.q.w[this.n]){f.bad=t;snd('casi');gesto('p3',1);bubble={a:'Esa dice ',s:f.s,z:'',at:t};showSyl=true;say('Esa dice '+f.s);await voice(1.1);globoTexto('¡Casi! Escucha otra vez','','¡Casi! Escucha otra vez.');await voice(1.2);this.pide();accept=true;return}
  const n=this.n++;f.en=n;f.vuela=true;say(f.s);snd('toque');await tw(.32,k=>f.m=io(k));f.vuela=false;snd('plop',1.2);burst(l.s[n].x,l.s[n].y,10);if(this.n<this.q.w.length){accept=true;idle=t;return}this.completa()},
 async completa(){bubble=null;await voice(.5);for(let i=0;i<this.q.w.length;i++){this.lee=i;say(this.q.w[i]);await voice(.5)}this.lee=-1;this.fin=t;snd('bien');bubble={a:'',s:this.q.t,z:'',at:t};showSyl=true;say(this.q.t);gesto('p6',1.8);const s=this.lay().s;burst((s[0].x+s[s.length-1].x)/2,s[0].y,44);await voice(2.2);globoTexto('¡Muy bien!','','¡Muy bien!');terminaCon('palabra')},
 dibuja(){const l=this.lay(),k=this.fk;if(k>0)figura(this.q.dib,l.fig.x,l.fig.y+Math.sin(t*2)*4,l.fig.r*k);
  if(k>.9)l.s.forEach((p,i)=>{rr(p.x-p.w/2,p.y-l.h/2,p.w,l.h,24);x.fillStyle='rgba(255,255,255,.8)';x.fill();x.setLineDash([13,10]);x.lineWidth=5;x.strokeStyle=i===this.n?'#7a35c9':'#b9a8d6';x.stroke();x.setLineDash([])});
  this.f.forEach(f=>{if(f.k<=0)return;const a=l.t[f.i],e=f.en!=null?l.s[f.en]:a,m=f.en!=null?f.m||0:0,on=f.en!=null&&(this.lee===f.en||this.fin),ay=accept&&f.en==null&&f.s===this.q.w[this.n]&&t-idle>7?1+Math.sin(t*5)*.05:1,q=f.k*ay*(on?1.06:1);x.save();x.translate(L(a.x,e.x,m)+agita(f),L(a.y,e.y,m)-Math.sin(m*Math.PI)*40);x.scale(q,q);x.save();soft(10,5);rr(-a.w/2,-l.h/2,a.w,l.h,24);x.fillStyle=on?'#7a35c9':f.c;x.fill();x.restore();rr(-a.w/2+5,-l.h/2+5,a.w-10,l.h*.42,18);x.fillStyle='rgba(255,255,255,.2)';x.fill();txt(f.s,0,3,l.z,'#fff','rgba(40,20,70,.45)',6);x.restore()})}};
