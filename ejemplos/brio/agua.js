/* agua.js: la portada entera en un solo lienzo WebGL2. Capas: color y nombre, chorro de atrás, fruta de atrás, lata, chorro de adelante, fruta de adelante.
   El sabor nuevo sale de la lata y se come al anterior: color, nombre, chorro y fruta cambian con la misma mancha.
   Agua(lienzo, { base, n, parte }) → { cuadro(i), foto(clave, url), texto(clave, lienzo2d), pinta(escena), fin() } */
(function () {
  const V = `#version 300 es
in vec2 p; void main(){ gl_Position=vec4(p,0.,1.); }`;
  const COMUN = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray N; uniform vec2 R,O; uniform float Q,se,PA; uniform vec4 Wa,Wb; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float ru(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec2 gira(vec2 d,float a){ float c=cos(a),s=sin(a); return vec2(d.x*c+d.y*s,-d.x*s+d.y*c); }
float lee(vec2 u,float f){ if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) return 0.; return pow(texture(N,vec3(u,f)).r,1.613); }
/* chorro: cuadro, ancho en puntos, giro, lado */
float agua(vec2 x,vec4 w){ if(w.y<1.) return 0.; vec2 d=gira(x-O,w.z); d.x*=w.w; float f=floor(w.x),k=w.x-f; vec2 e=vec2(d.x,d.y*1.7778)/w.y; if(k<.004) return lee(vec2(.5,.485)+e,f);
  float g=f<PA?.035:-.03; return mix(lee(vec2(.5,.485)+e/(1.+k*g),f),lee(vec2(.5,.485)+e*(1.+(1.-k)*g),f+1.),smoothstep(.25,.75,k)); }
/* cerca de un texto el agua se apaga */
uniform vec4 Z1,Z2; uniform vec2 Le;
float caja(vec2 x,vec4 z){ vec2 d=abs(x-z.xy-z.zw*.5)-z.zw*.5; return 1.-smoothstep(0.,1.,length(max(d,0.))/(R.y*(Le.x<12.?.07:.13))); }
float calla(vec2 x){ return 1.-(Le.x<12.?.95:.88)*max(caja(x,Z1),caja(x,Z2)); }
/* cuánto se metió el sabor nuevo en este punto: positivo = ya es del nuevo */
float mancha(vec2 x){ if(Q<=0.) return -999.; vec2 v=x-O; float r=length(v); vec2 a=v/max(r,1.); float n=ru(a*1.7+se)*.62+ru(a*4.3+se*3.1)*.26+ru(a*9.+se*7.)*.12; float d=Q*(.62+.76*n)-r; d+=(ru(x/(R.y*.085)+se)-.5)*R.y*.07*smoothstep(0.,R.y*.2,Q);
  float g=(ru(x/(R.y*.047)+se*5.)-.735)*R.y*.22-max(0.,r-Q*1.32)*.25-max(0.,Q*.4-r)*.1; return max(d,g); }
`;
  const FONDO = COMUN + `
uniform sampler2D Ta,Tb; uniform vec4 Ca,Cb; uniform vec3 a0,a1,a2,b0,b1,b2; uniform vec4 L; uniform float M;
vec3 capa(vec2 x,vec4 w,vec3 c0,vec3 c1,vec3 c2,sampler2D t,vec4 c,float sale){
  float r=length((x-O)/vec2(R.y*1.02,R.y*.92)); vec3 k=mix(c1,c0,smoothstep(0.,1.,pow(clamp(r,0.,1.),1.15)));
  float ca=calla(x),zo=(1.-ca)/(Le.x<12.?.95:.88); float a=agua(x,w)*ca; float px=R.y/861.; vec2 g=vec2(agua(x+vec2(3.*px,0.),w)-a,agua(x+vec2(0.,3.*px),w)-a);
  vec2 y=x+g*Le.x*px; vec2 u=(y-c.xy)/c.zw; float le=u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.?texture(t,u).a*sale:0.; k*=1.-.2*zo; k=mix(k,vec3(1.),le);
  /* sombra suave de la lata sobre su propio fondo */
  vec2 s=(x-vec2(O.x+L.z*.04,O.y+L.w*.05))/vec2(L.z*.86,L.w*.6); k*=1.-.34*exp(-dot(s,s)*2.2)*M;
  float al=clamp(pow(a,.62)*1.12,0.,1.); vec3 col=mix(c2,vec3(1.),smoothstep(.2,.62,a)); k*=1.-.16*smoothstep(.02,.16,a)*(1.-smoothstep(.16,.5,a)); k=mix(k,col,al); return mix(k,vec3(1.),le*Le.y); }
void main(){ vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y); float d=mancha(x),px=R.y/861.; float m=smoothstep(-1.2*px,1.2*px,d); vec3 k;
  if(m<1.) k=capa(x,Wa,a0,a1,a2,Ta,Ca,1.); if(m>0.){ vec3 q=capa(x,Wb,b0,b1,b2,Tb,Cb,1.); k=m<1.?mix(k,q,m):q; }
  if(Q>0.){ vec2 n=vec2(dFdx(d),-dFdy(d)); n/=max(length(n),.001); float l=dot(n,normalize(vec2(.6,.8)));
    float b=smoothstep(0.,2.*px,d)*(1.-smoothstep(2.*px,17.*px,d)); k+=b*pow(max(l,0.),2.5)*.62; k*=1.-b*max(-l,0.)*.34; float so=smoothstep(-26.*px,0.,d)*(1.-m); k*=1.-so*.2; }
  k+=(h(x)-.5)/255.; o=vec4(k,1.); }`;
  const DELANTE = COMUN + `
uniform vec3 a2,b2; uniform vec4 L; uniform float M;
void main(){ vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y); float m=smoothstep(-1.,1.,mancha(x)); vec4 w=m>.5?Wb:Wa; float a=agua(x,w)*calla(x); if(a<.004) discard; vec2 e=(x-O)/L.w;
  a*=mix(smoothstep(.1,.34,e.y+.12*abs(e.x)),1.,smoothstep(.62,1.,abs(e.x)))*M; vec3 c2=m>.5?b2:a2; float al=clamp(pow(a,.62)*1.12,0.,1.); vec3 c=mix(c2,vec3(1.),smoothstep(.2,.62,a)); o=vec4(c*al,al); }`;
  const LATA = COMUN + `
uniform sampler2D A,B; uniform vec4 L; uniform vec3 a1,b1; uniform float G,Va,K,An,Es;
vec4 cara(sampler2D t,vec2 u,float g,float lo){ float e=(u.x-.5)*2.; float f=asin(clamp(e*.985,-1.,1.))+g; float c=cos(f); float z=.5+.5*sin(f); vec4 k=textureLod(t,vec2(z,u.y),lo); vec4 b=textureLod(t,vec2(.5+.36*sin(f),u.y),4.6); float q=smoothstep(.12,-.16,c); return mix(k/max(k.a,.02),b/max(b.a,.02),q); }
void main(){ vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y); vec2 d=gira(x-O,An)/L.zw; vec2 u=d+.5; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) discard;
  float al=mix(texture(A,u).a,texture(B,u).a,K); if(al<.003) discard; vec3 k;
  if(abs(G)<.002&&Va<.002){ vec4 t=K<.5?texture(A,u):texture(B,u); k=t.rgb/max(t.a,.02); }
  else { k=vec3(0.); float lo=max(0.,log2(float(textureSize(A,0).x)/L.z))+max(0.,log2(1.+Va*26.)),j=h(x)-.5; for(int i=0;i<11;i++){ float g=G+Va*(float(i)+j-5.)/5.; vec3 q=vec3(0.); if(K<.999) q+=cara(A,u,g,lo).rgb*(1.-K); if(K>.001) q+=cara(B,u,g,lo).rgb*K; k+=q; } k/=11.; float e=(u.x-.5)*2.; float gi=smoothstep(0.,.5,Va); k*=mix(1.,.72+.5*exp(-pow((e+.42)/.2,2.))+.28*exp(-pow((e-.56)/.12,2.))-.42*pow(abs(e),4.),gi); }
  float m=smoothstep(-40.,40.,mancha(vec2(O.x+(u.x-.5)*L.z*2.6,x.y))); vec3 luz=mix(a1,b1,Q>0.?m:0.); float e=abs(u.x-.5)*2.; k=mix(k,k*(.55+.9*luz)+luz*.1,.5*pow(e,5.)); k*=mix(1.,.84,smoothstep(.72,1.,u.y)); o=vec4(k*al,al)*Es; }`;
  const FRUTA = COMUN + `
uniform sampler2D A; uniform vec4 E; uniform vec3 a1; uniform float An,Bo,La,Al,Br;
void main(){ vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y); vec2 d=gira(x-E.xy,An)/E.zw; vec2 u=d+.5; float mg=Bo*2.2/min(E.z,E.w); if(u.x<-mg||u.y<-mg||u.x>1.+mg||u.y>1.+mg) discard;
  float m=smoothstep(-1.,1.,mancha(x)); m=La>.5?m:1.-m; if(m<.003) discard; vec4 t;
  if(Bo<.7) t=texture(A,u); else { t=vec4(0.); float w=0.; for(int i=0;i<16;i++){ float f=float(i)+.5,r=sqrt(f/16.)*Bo*1.7,a=f*2.39996; vec2 q=u+gira(vec2(cos(a),sin(a))*r,0.)/E.zw; if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.) t+=textureLod(A,q,max(0.,log2(Bo*.62*float(textureSize(A,0).x)/E.z))); w+=1.; } t/=w; }
  t*=Al*m; t.rgb*=mix(vec3(1.),.62+.7*a1,.34)*Br; o=t; }`;
  window.Agua = function (cv, op) {
    const gl = cv.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FILMA }); if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const vs = sh(gl.VERTEX_SHADER, V), prog = f => { const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u }; };
    const P = { fondo: prog(FONDO), delante: prog(DELANTE), lata: prog(LATA), fruta: prog(FRUTA) };
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const tn = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tn); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.R8, op.w, op.h, op.n);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v);
    let vivo = true; const hay = new Set(), fotos = {}, pide = {}, textos = {};
    const trae = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.blob(); });
    const cuadro = i => trae(`${op.base}${String(i).padStart(2, '0')}.webp`).then(x => createImageBitmap(x)).then(m => { if (!vivo) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tn); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, op.w, op.h, 1, gl.RED, gl.UNSIGNED_BYTE, m); m.close && m.close(); hay.add(i); });
    const sube = (t, m, mip) => { gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m); if (mip) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
    const foto = (k, u) => pide[k] || (pide[k] = trae(u).then(x => createImageBitmap(x, { premultiplyAlpha: 'premultiply' })).then(m => { if (!vivo) return; const t = gl.createTexture(); sube(t, m, true); fotos[k] = { t, r: m.width / m.height }; m.close && m.close(); }).catch(e => { delete pide[k]; throw e; }));
    const texto = (k, c) => { if (!vivo) return; const t = textos[k]?.t || gl.createTexture(); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); sube(t, c, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); textos[k] = { t }; };
    const pon = (q, e) => { gl.useProgram(q.p); const u = q.u, W = cv.width, H = cv.height; gl.uniform1i(u.N, 0); gl.uniform2f(u.R, W, H); gl.uniform2f(u.O, ...e.o); gl.uniform1f(u.Q, e.q); gl.uniform1f(u.se, e.se); gl.uniform1f(u.PA, op.parte); gl.uniform4f(u.Wa, ...e.wa); gl.uniform4f(u.Wb, ...e.wb); return u; };
    const tex = (u, i, t) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, i); };
    const tri = () => gl.drawArrays(gl.TRIANGLES, 0, 3);
    const recorte = (x, y, w, h) => { const W = cv.width, H = cv.height, x0 = Math.max(0, Math.floor(x)), y0 = Math.max(0, Math.floor(H - y - h)), x1 = Math.min(W, Math.ceil(x + w)), y1 = Math.min(H, Math.ceil(H - y)); if (x1 <= x0 || y1 <= y0) return false; gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, y0, x1 - x0, y1 - y0); return true; };
    const fruta = (e, l) => { for (const f of l) { const t = fotos[f.k]; if (!t || f.al < .01) continue; const w = f.t * Math.sqrt(t.r), h = f.t / Math.sqrt(t.r), m = Math.hypot(w, h) / 2 + f.bo * 3; if (!recorte(f.x - m, f.y - m, m * 2, m * 2)) continue; const u = pon(P.fruta, e); tex(u.A, 1, t.t); gl.uniform4f(u.E, f.x, f.y, w * (f.lado || 1), h); gl.uniform3f(u.a1, ...f.luz); gl.uniform1f(u.An, f.an); gl.uniform1f(u.Bo, f.bo); gl.uniform1f(u.La, f.nuevo ? 1 : 0); gl.uniform1f(u.Al, f.al); gl.uniform1f(u.Br, f.br || 1); tri(); } gl.disable(gl.SCISSOR_TEST); };
    return {
      gl, hay, fotos, textos, cuadro, foto, texto, get vivo() { return vivo; },
      lista: () => { const o = []; for (let s = 8; s >= 1; s >>= 1) for (let i = 0; i < op.n; i += s) if (!o.includes(i)) o.push(i); return o; },
      /* e: { o:[x,y], q, se, wa, wb, fa, fb (chorro de adelante), ta, tb (nombres), ca, cb (cajas de los nombres), pa:[c0,c1,c2], pb, lata:[w,h], an, g, va, k, a, b, es, atras:[fruta], delante:[fruta] } */
      pinta(e) {
        const zonas = (u, e) => { gl.uniform2f(u.Le, ...e.le); gl.uniform4f(u.Z1, ...e.z1); gl.uniform4f(u.Z2, ...e.z2); };
        if (!vivo) return; const A = fotos[e.a], B = fotos[e.b] || A, ta = textos[e.ta], tb = textos[e.tb] || ta; if (!A || !ta) return false; gl.viewport(0, 0, cv.width, cv.height); gl.disable(gl.SCISSOR_TEST); gl.disable(gl.BLEND);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tn);
        let u = pon(P.fondo, e); tex(u.Ta, 1, ta.t); tex(u.Tb, 2, tb.t); gl.uniform4f(u.Ca, ...e.ca); gl.uniform4f(u.Cb, ...e.cb); zonas(u, e); ['0', '1', '2'].forEach((n, i) => { gl.uniform3f(u['a' + n], ...e.pa[i]); gl.uniform3f(u['b' + n], ...e.pb[i]); }); gl.uniform4f(u.L, 0, 0, ...e.lata); gl.uniform1f(u.M, e.es); tri();
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); fruta(e, e.atras);
        const m = Math.hypot(...e.lata) / 2; if (recorte(e.o[0] - m, e.o[1] - m, m * 2, m * 2)) { u = pon(P.lata, e); tex(u.A, 1, A.t); tex(u.B, 2, B.t); gl.uniform4f(u.L, 0, 0, ...e.lata); gl.uniform3f(u.a1, ...e.pa[1]); gl.uniform3f(u.b1, ...e.pb[1]); gl.uniform1f(u.G, e.g); gl.uniform1f(u.Va, e.va); gl.uniform1f(u.K, e.k); gl.uniform1f(u.An, e.an); gl.uniform1f(u.Es, e.es); tri(); } gl.disable(gl.SCISSOR_TEST);
        u = pon(P.delante, { ...e, wa: e.fa, wb: e.fb }); zonas(u, e); gl.uniform3f(u.a2, ...e.pa[2]); gl.uniform3f(u.b2, ...e.pb[2]); gl.uniform4f(u.L, 0, 0, ...e.lata); gl.uniform1f(u.M, 1); tri(); fruta(e, e.delante); return true;
      },
      fin() { vivo = false; const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
    };
  };
})();
