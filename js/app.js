"use strict";
// Puente con la app de Android. En el navegador no existe NutiApp y nada de esto se activa.
// Dentro de la app la voz sale del sintetizador del dispositivo y los avances los guarda Android.
if(window.NutiApp){
 let activa=null,n=0;
 const voz={getVoices:()=>NutiApp.hayVoz()?[{lang:'es-US',name:'app'}]:[],
  cancel(){activa=null;NutiApp.calla()},
  speak(u){activa=u;u.id=String(++n);NutiApp.habla(u.id,u.text,u.rate||1,u.pitch||1)}};
 Object.defineProperty(window,'speechSynthesis',{value:voz,configurable:true});
 window.SpeechSynthesisUtterance=function(t){this.text=t};
 window.__voz=(id,q)=>{const u=activa;if(!u||u.id!==id)return;if(q==='inicio')u.onstart&&u.onstart();else if(q[0]==='p')u.onboundary&&u.onboundary({charIndex:+q.slice(1)});else{activa=null;u.onend&&u.onend()}};
}
// Teléfonos con un navegador interno antiguo (anterior a la versión 99) no traen roundRect
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(a,b,w,h,r){r=Math.max(0,Math.min(+(Array.isArray(r)?r[0]:r)||0,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(a+r,b);this.arcTo(a+w,b,a+w,b+h,r);this.arcTo(a+w,b+h,a,b+h,r);this.arcTo(a,b+h,a,b,r);this.arcTo(a,b,a+w,b,r);this.closePath()};
// ---------- novedades: la app baja lo nuevo sola, aquí se muestra y se aplica sin cortar un juego ----------
const Nov={q:'',p:0,app:'',juego:0,s:-99};
if(window.NutiApp&&NutiApp.version)try{const l=NutiApp.version().split('|');Nov.app=l[0];Nov.juego=+l[1];Nov.q=l[2];Nov.p=+l[3]||0}catch{}
const portada=()=>mode==='load'||mode==='title'&&!Quien.tocado;
// si llega mientras la página todavía se carga, intro() la revisa después
function novedad(q,p){const otra=Nov.q!==q;Nov.q=q;Nov.p=p;try{if(otra)Nov.s=t;if(q==='listo')aplicaNovedad()}catch{}}
// en la portada o en el menú se cambia al tiro; dentro de un juego espera a que se vuelva al menú
function aplicaNovedad(){if(Nov.q!=='listo'||!NutiApp.aplica)return false;if(portada()){Nov.q='aplicando';setTimeout(()=>portada()?NutiApp.aplica(false):(Nov.q='listo'),900);return true}
 if(mode==='menu'&&!yendo&&!irisT){Nov.q='aplicando';cambia(()=>NutiApp.aplica(true));return true}return false}
function pildora(s,a,b,k,col='#4a3a63'){x.font='600 27px F';const w=x.measureText(s).width+60;x.save();soft(10,4);rr(a-w/2,b-28,w,56,28);x.fillStyle='rgba(255,255,255,.95)';x.fill();x.restore();if(k!=null){x.save();rr(a-w/2,b-28,w,56,28);x.clip();x.fillStyle='#bfe9c8';x.fillRect(a-w/2,b-28,w*k,56);x.restore()}txt(s,a,b+2,27,col,0,0,'center',600)}
function dibujaNovedad(){if(!Nov.app||mode!=='title'&&mode!=='menu')return;const q=Nov.q,l=t-Nov.s,a=W/2,b=port?H-128:645;
 const s=q==='buscando'?'Buscando novedades…':q==='baja'?'Bajando lo nuevo: '+Nov.p+' %':q==='listo'||q==='aplicando'?'¡Listo! Mostrando lo nuevo…':q==='aldia'&&l<4?'Todo está al día':q==='sinred'&&l<5?'Sin internet, se juega igual':'';
 if(mode==='menu'){if(q==='baja')pildora(s,W/2,port?H-150:H-24,Nov.p/100);return}
 if(s)pildora(s,a,b,q==='baja'?Nov.p/100:null);const f=Nov.juego>1e9?new Date(Nov.juego*1000):null,z=n=>String(n).padStart(2,'0');txt('Versión '+Nov.app+(f?' · juego del '+z(f.getDate())+'-'+z(f.getMonth()+1)+' '+z(f.getHours())+':'+z(f.getMinutes()):''),a,H-(port?70:26),22,'#fff','rgba(40,60,110,.75)',5)}
