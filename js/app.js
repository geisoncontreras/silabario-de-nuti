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
