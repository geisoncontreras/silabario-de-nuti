"use strict";
// Voz provisoria de niña: es la misma grabación de Nuti, más aguda, suave y apenas más lenta (LENTA) para que se entienda bien. No hay que descargar nada más.
// Cuando existan sus audios propios, basta con quitar `aguda` del personaje y cargar los suyos.
// estira: alarga d (muestras) k veces sin cambiar el tono (trozos que se traslapan donde mejor calzan). Después se toca k veces más rápido.
function estira(d,k,sr){const n=Math.round(sr*.032)&~1,h=n>>1,bus=Math.round(sr*.007),m=Math.round(d.length*k),o=new Float32Array(m+n),v=new Float32Array(n);for(let i=0;i<n;i++)v[i]=.5-.5*Math.cos(2*Math.PI*i/n);
 const D=i=>i>=0&&i<d.length?d[i]:0;let q=0;for(let p=-h;p<m;p+=h){let a=Math.round((p+h)/k)-h;if(p>-h){let mj=-1e9,ma=a;const e=q+h;for(let s=-bus;s<=bus;s+=2){let c=0,w=1e-6;for(let i=0;i<h;i+=3){const u=D(e+i),z=D(a+s+i);c+=u*z;w+=z*z}c/=Math.sqrt(w);if(c>mj){mj=c;ma=a+s}}for(let s=-1;s<=1;s+=2){let c=0,w=1e-6;for(let i=0;i<h;i+=3){const u=D(e+i),z=D(ma+s+i);c+=u*z;w+=z*z}c/=Math.sqrt(w);if(c>mj){mj=c;ma+=s;break}}a=ma}
  q=a;for(let i=0;i<n;i++){const j=p+i;if(j>=0&&j<o.length)o[j]+=D(a+i)*v[i]}}return o.subarray(0,m)}
// deja lista una frase (g = [pista, inicio, duración]) para tocarla con start()
const agudas=new Map(),LENTA=1.06;
function vozAguda(b,g,k){const id=g.join()+k;let z=agudas.get(id);if(!z){const r=b.sampleRate,d=b.getChannelData(0).subarray(Math.floor(g[1]*r),Math.floor((g[1]+g[2])*r)),e=estira(d,k*LENTA,r);z=ac.createBuffer(1,e.length,r);z.getChannelData(0).set(e);if(agudas.size>30)agudas.delete(agudas.keys().next().value);agudas.set(id,z)}
 const s=ac.createBufferSource(),a=ac.createBiquadFilter(),c=ac.createBiquadFilter();s.buffer=z;s.playbackRate.value=k;a.type='peaking';a.frequency.value=3600;a.Q.value=1;a.gain.value=-3;c.type='lowshelf';c.frequency.value=300;c.gain.value=-2;s.connect(a);a.connect(c);c.connect(ac.destination);return s}
if(typeof module!=='undefined')module.exports={estira};
