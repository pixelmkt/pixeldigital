/* x-remolino.js: la taza vista de arriba, pintada en WebGL. Fotos reales de seis cafes, una cuchara que los remueve y los rayos del cartel.
   No guarda estado: con el mismo avance sale siempre el mismo cuadro, asi el scroll va y vuelve sin saltos */
window.REMOLINO = (() => {
'use strict';
const VS = '#version 300 es\nin vec2 q;void main(){gl_Position=vec4(q,0.,1.);}';
const FS = `#version 300 es
precision highp float;
uniform vec2 uR,uC,uPl;uniform float uL,uF,uT,uG,uE,uDr,uGi,uRm,uDp,uAp;
uniform vec3 a1,a2,a3,b1,b2,b3;uniform vec4 uS;uniform vec2 uH;uniform vec3 iA,iB;
uniform sampler2D tA,tB,tT,tS,tX,tY,tZ;out vec4 o;
const vec3 NE=vec3(.024,.016,.031);const float PI=3.14159265;
float h2(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return no(p)*.55+no(p*2.13+7.1)*.29+no(p*4.31+3.7)*.16;}
vec2 gi(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,-s*p.x+c*p.y);}
vec3 lee(sampler2D s,vec2 p,float a,float b){vec3 c=vec3(0.);float W=0.;for(int i=0;i<9;i++){float k=(float(i)-4.)*.25,w=1.-abs(k)*.55;c+=w*texture(s,gi(p,a+k*b)*.5+.5).rgb;W+=w;}return c/W;}
vec3 rayos(float r,float an,vec3 c1,vec3 c2,float g){float N=26.,t=an/(2.*PI)*N+g,f=abs(fract(t)-.5)*2.,aa=max(N/(PI*max(r,1.))*1.1*uDp,.002),b=clamp((f-.5)/aa+.5,0.,1.);return mix(NE,mix(c1,c2,clamp(r/uRm*1.12,0.,1.)),b);}
vec4 sp(vec2 q,float l){vec2 u=vec2(q.x,q.y*uH.y+.5);vec2 k=step(vec2(-.045,-.35),u)*step(u,vec2(1.045,1.35));u=vec2(u.x*uH.x+(1.-uH.x)*.5,u.y*.62+.19);return textureLod(tS,u,l)*k.x*k.y;}
void main(){
 vec2 P=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),d=P-uC;float r=length(d),an=atan(d.y,d.x);
 // el cartel: el color nuevo sale de la taza como una onda
 float ri=uL*.42,fr=mix(ri*.8,uRm*1.06,uF*uF*(3.-2.*uF)),px=uDp;
 float gr=no(P/uDp*.55)*.5+no(P/uDp*1.7)*.5;
 vec3 cA=rayos(r,an,a1,a2,uG),cB=rayos(r,an,b1,b2,uG+.0),c=cA;
 if(uF>.001){float x=r-fr-(no(vec2(an*7.,2.))-.5)*30.*uDp;c=mix(b3,c,smoothstep(17.*px,18.5*px,x));c=mix(NE,c,smoothstep(7.*px,8.5*px,x));c=mix(cB,c,smoothstep(-1.*px,1.*px,x));}
 c*=.955+.09*gr;
 // el plato: filo negro y contorno de color, corrido, como en la serigrafia
 vec3 k3=mix(a3,b3,smoothstep(.12,.3,uF));vec2 dp=P-uPl;float rp=uL*.4433,e1=length(dp)-rp,e2=length(dp-vec2(9.,15.)*px)-rp;
 c=mix(c,k3,1.-smoothstep(21.*px,22.5*px,min(e1,e2)));c=mix(c,NE,1.-smoothstep(11.*px,12.5*px,e1));
 vec2 u=d/uL+vec2(.5077,.5011);vec4 t=vec4(0.);if(abs(u.x-.5)<.5&&abs(u.y-.5)<.5)t=texture(tT,u,-.6);
 vec3 tin=mix(a1,b1,smoothstep(.1,.5,uF));vec2 p=d/uL/vec2(.2298,.2361);float ra=length(p);
 vec3 lo=t.a>.001?t.rgb/t.a:vec3(0.);lo=mix(lo,lo*(.35+tin*.9),.13);
 // letras alrededor del plato
 vec2 w=dp/rp*.5+.5;float ap=fract(an/(2.*PI)+.25),bar=smoothstep(-.02,.02,uF*1.5-.28-ap);
 if(e1<0.&&ra>1.){vec2 wr=gi(dp,uS.w)/rp*.5+.5;float la=mix(texture(tX,wr).a,texture(tY,wr).a,bar);lo=mix(lo,mix(iA,iB,bar)*(.62+.5*lo),la*.93);}
 // el cafe
 vec2 de=vec2(cos(uS.z),sin(uS.z));
 if(ra<1.02){
  float an2=atan(p.y,p.x),s=1.-smoothstep(0.,1.05,ra),W=.42+.58*s,TH=8.2,E=uE;
  float al=TH*uF*W+uGi*(.4+s),be=-TH*(1.-uF)*W+uGi*(.4+s),bl=.05*E+.62*E*(.35+.65*s);
  // la ola que deja la cuchara
  vec2 en=uS.xy+de*.62;float de2=length(p-en),on=sin(de2*26.-uT*5.2)*exp(-de2*3.4)*.055*(.5+E);vec2 pp=p+normalize(p-en+1e-4)*on*.35;
  vec3 A=lee(tA,pp,al,bl),B=lee(tB,pp,be,bl);
  vec2 qm=gi(p,al*.92);float ca=.62*fb(qm*2.7+3.3)+.38*smoothstep(0.,.62,abs(ra-.42)),m=uDr>.5?0.:smoothstep(ca-.075,ca+.075,uF*1.34-.17);
  vec3 L=mix(A,B,m);
  // vetas y hoyo del remolino
  vec2 qs=gi(p,al*1.35);float ve=no(vec2(ra*21.,atan(qs.y,qs.x)*2.2+ra*7.))-.5;L*=1.+ve*.34*E*smoothstep(.05,.3,ra);
  vec2 n=p*(-3.4*E)*exp(-ra*ra*5.5)+normalize(p-en+1e-4)*cos(de2*26.-uT*5.2)*exp(-de2*3.2)*.42*(.45+E);
  float lu=dot(n,normalize(vec2(-.55,-.8)));L*=1.+lu*.42;L+=max(lu-.30,0.)*vec3(.95,.86,.74)*.62;L*=1.-.42*E*exp(-ra*ra*16.);
  // el nivel baja y queda la borra
  float so=1.-.46*pow(clamp((ra-.70)/.30,0.,1.),1.5)*clamp(.62-p.x*.35-p.y*.45,0.,1.);
  if(uDr>.5){float ni=1.03-1.12*uF*uF*(3.-2.*uF)+(fb(vec2(cos(an2),sin(an2))*1.5+uF*vec2(3.1,2.3)+4.)-.5)*.30*uE+.015*sin(an2*3.+uF*9.);vec3 Q=texture(tB,p*.5+.5).rgb;
   float bo=smoothstep(ni-.012,ni+.012,ra);vec3 hu=Q*(1.-.42*(1.-smoothstep(ni,ni+.17,ra)));vec3 L2=lee(tA,p/max(ni,.12)*.96,al,bl)*(1.+lu*.4);L2*=1.-.5*smoothstep(ni-.16,ni,ra);L=mix(L2,hu,bo);so=mix(so,1.,bo*.75);}
  float at=smoothstep(1.006,.994,ra);lo=mix(lo,L*so,at);
 }
 // la cuchara y su sombra
 vec2 q=gi(p-uS.xy,uS.z)/2.9,qs=gi(p-uS.xy-vec2(.055,.11),uS.z)/2.9;float hu=uAp,de3=ra<1.?1.:0.;
 float ss=sp(qs,4.4).a;lo*=1.-.52*ss*smoothstep(.12*hu,.30*hu+.001,qs.x+.001);
 c=mix(c,lo,t.a);
 vec4 S=sp(q,0.);float ou=sp(q,4.2).a,ou2=sp(gi(p-uS.xy-vec2(.022,.04),uS.z)/2.9,4.6).a,fu=1.-smoothstep(-2.*px,2.*px,e1);
 c=mix(c,k3,smoothstep(.13,.24,max(ou,ou2)*(1.-fu)));c=mix(c,NE,smoothstep(.34,.46,ou)*(1.-fu));
 float vi=mix(1.,smoothstep(.165,.245,q.x+(no(p*9.+uT*.6)-.5)*.02),hu*de3);if(S.a>.001){vec3 me=S.rgb/S.a;me=mix(me,me*(.45+tin*.75),.20);c=mix(c,me,S.a*vi);}
 if(hu>.5&&de3>.5){float a0=exp(-pow((q.x-.215)*46.,2.))*smoothstep(.055,.0,abs(q.y));c+=a0*vec3(.32,.25,.18)*S.a;}
 o=vec4(c,1.);}`;
const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const LD = 1500;
const carga = u => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = no; i.src = u; });

/* letras alrededor del plato: se pintan una vez en un lienzo y giran con la cuchara */
function anillo(txt, N = 900) {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), R = N / 2 * .845, tam = N * .062; g.font = `400 ${tam}px Spicy, "Cooper Black", serif`; g.fillStyle = '#000'; g.textBaseline = 'middle'; g.textAlign = 'center';
  const una = txt + '  ', an = [...una].map(l => g.measureText(l).width * 1.05), su = an.reduce((a, b) => a + b, 0), ve = Math.max(1, Math.floor(2 * Math.PI * R / su)), es = 2 * Math.PI * R / (su * ve); let a = -Math.PI / 2;
  for (let v = 0; v < ve; v++) [...una].forEach((l, i) => { const p = an[i] * es / R; a += p / 2; g.save(); g.translate(N / 2 + Math.cos(a) * R, N / 2 + Math.sin(a) * R); g.rotate(a + Math.PI / 2); g.fillText(l, 0, 0); g.restore(); a += p / 2; });
  return c;
}
/* cafe negro: el de la portada */
function negro(N = 512) {
  const c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), h = N / 2, d = g.createRadialGradient(h, h, 0, h, h, h); [[0, '#160a05'], [.55, '#1b0c06'], [.84, '#2b1409'], [.94, '#5a2c12'], [.985, '#a8662f'], [1, '#c98a4c']].forEach(([k, v]) => d.addColorStop(k, v)); g.fillStyle = d; g.fillRect(0, 0, N, N);
  const l = g.createRadialGradient(h * .62, h * .5, 0, h * .62, h * .5, h * .8); l.addColorStop(0, 'rgba(255,214,170,.20)'); l.addColorStop(1, 'rgba(255,214,170,0)'); g.fillStyle = l; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 90; i++) { const a = i * 2.399, r = h * (.90 + .07 * Math.sin(i * 7.3) * Math.sin(i * 1.7)), t = 1.6 + 2.6 * Math.abs(Math.sin(i * 3.1)); g.beginPath(); g.arc(h + Math.cos(a) * r, h + Math.sin(a) * r, t, 0, 7); g.fillStyle = 'rgba(214,150,92,.42)'; g.fill(); g.strokeStyle = 'rgba(70,30,10,.6)'; g.lineWidth = .8; g.stroke(); }
  return c;
}

/* pasos: [{ foto|null, c:[centro, borde, contorno], anillo, tinta }] */
function crea(cv, pasos, { listo, falla } = {}) {
  let gl; try { gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); } catch { /* sin GPU */ }
  if (!gl) { falla?.(); return null; }
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
  let pr; try { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); } catch (e) { console.warn('remolino', e.message); falla?.(); return null; }
  gl.useProgram(pr); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const q = gl.getAttribLocation(pr, 'q'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
  const U = {}, u = n => U[n] ??= gl.getUniformLocation(pr, n); ['tA', 'tB', 'tT', 'tS', 'tX', 'tY', 'tZ'].forEach((n, i) => gl.uniform1i(u(n), i));
  const an = gl.getExtension('EXT_texture_filter_anisotropic');
  const tex = (im, pm) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!pm); if (im) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(pm ? [0, 0, 0, 0] : [44, 20, 9, 255])); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (an && im) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
  const nada = tex(null, 1), cafe0 = tex(null), fo = pasos.map(() => cafe0), le = pasos.map(() => nada); let tT = nada, tS = nada, lista = 0, viva = 1, H = [.93, 5.2], enc = 0;
  fo[0] = tex(negro());
  const pon = (n, t) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); };
  /* primero lo que se ve al llegar; lo demas, despues */
  const chico = innerWidth < 760;
  const pesos = Promise.all([carga(chico ? 'img/plato-m.webp' : 'img/plato.webp'), carga('img/cuchara.webp'), document.fonts?.load?.('40px Spicy').catch(() => {})]).then(([t, s]) => {
    if (!viva) return; tT = tex(t, 1);
    // la cuchara lleva aire alrededor para poder sacarle sombra y filo
    const an = s.naturalWidth, al = s.naturalHeight, c = document.createElement('canvas'); c.width = Math.round(an / .86); c.height = Math.round(al / .62); c.getContext('2d').drawImage(s, (c.width - an) / 2, (c.height - al) / 2); tS = tex(c, 1); H = [.86, an / al];
    pasos.forEach((p, i) => { if (p.anillo) le[i] = tex(anillo(p.anillo, chico ? 640 : 900), 1); }); lista = 1; listo?.();
  });
  pesos.catch(() => { viva && falla?.(); });
  const pide = i => { const p = pasos[i]; if (!p?.foto || p.va) return p?.va; return p.va = carga(p.foto).then(im => { if (viva) { fo[i] = tex(im); enc = 1; } }).catch(() => { p.va = 0; }); };
  pesos.then(async () => { await pide(1); for (let i = 2; i < pasos.length && viva; i++) await pide(i); }).catch(() => {});
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!viva) return; viva = 0; falla?.(); });
  const v3 = (n, h) => gl.uniform3fv(u(n), h), C = pasos.map(p => p.c.map(hx)), TI = pasos.map(p => hx(p.tinta || '#000000'));
  let dp = 1;
  return {
    get lista() { return lista; }, get viva() { return viva; }, pide, get cambio() { const e = enc; enc = 0; return e; },
    mide(w, h) { const m = Math.min(devicePixelRatio || 1, w < 760 ? 2 : 1.5), t = Math.min(m, Math.sqrt(2.6e6 / (w * h)));
      dp = Math.max(.6, t); const W = Math.round(w * dp), Hh = Math.round(h * dp); if (cv.width !== W || cv.height !== Hh) { cv.width = W; cv.height = Hh; } },
    /* e: { i, f, t, g, cx, cy, lado, cu:[x,y,ang], ani, hun, gi } en pixeles de pantalla */
    pinta(e) {
      if (!viva || !lista) return false; const { i, f } = e, j = Math.min(pasos.length - 1, i + 1), W = cv.width, Hh = cv.height, cx = e.cx * dp, cy = e.cy * dp, L = e.lado * dp; gl.viewport(0, 0, W, Hh);
      gl.uniform2f(u('uR'), W, Hh); gl.uniform2f(u('uC'), cx, cy); gl.uniform1f(u('uL'), L); gl.uniform2f(u('uPl'), cx + (683.14 - 710.8) / 1400 * L, cy + (704.6 - 701.4) / 1400 * L); gl.uniform1f(u('uF'), f); gl.uniform1f(u('uT'), e.t); gl.uniform1f(u('uG'), e.g); gl.uniform1f(u('uE'), e.E); gl.uniform1f(u('uDr'), pasos[j].seca && f > 0 ? 1 : 0); gl.uniform1f(u('uGi'), e.gi || 0); gl.uniform1f(u('uDp'), dp); gl.uniform1f(u('uAp'), e.hun ?? 1);
      gl.uniform1f(u('uRm'), Math.hypot(Math.max(cx, W - cx), Math.max(cy, Hh - cy))); v3('a1', C[i][0]); v3('a2', C[i][1]); v3('a3', C[i][2]); v3('b1', C[j][0]); v3('b2', C[j][1]); v3('b3', C[j][2]); v3('iA', TI[i]); v3('iB', TI[j]); gl.uniform4f(u('uS'), e.cu[0], e.cu[1], e.cu[2], e.ani || 0); gl.uniform2f(u('uH'), H[0], H[1]);
      pon(0, fo[i]); pon(1, fo[j]); pon(2, tT); pon(3, tS); pon(4, le[i]); pon(5, le[j]); pon(6, nada); gl.drawArrays(gl.TRIANGLES, 0, 3); return true;
    },
    cierra() { viva = 0; gl.getExtension('WEBGL_lose_context')?.loseContext(); }
  };
}
return { crea };
})();
