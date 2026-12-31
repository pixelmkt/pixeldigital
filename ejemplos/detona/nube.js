/* Nube real en cámara lenta (tinta filmada en agua), pintada por capas con WebGL2.
   Nube(lienzo, { base, w, h, n, latas:[url…] }) → { lista, pon(estado), pinta(t) } */
(function () {
  const V = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
  const F = `#version 300 es
precision highp float; precision highp sampler2DArray;
uniform sampler2DArray N; uniform sampler2D A,B; uniform vec2 R; uniform float T,C,K,G,Z,M,S; uniform vec4 L; uniform vec2 O; uniform vec3 c0,c1,c2; uniform vec4 P[18]; uniform vec4 Q[18]; uniform vec2 D[18]; uniform vec4 J; uniform int NP,NT;
out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float r(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec2 cap(vec2 u,float l){ float k=clamp(l,0.,Z-1.001),a=floor(k),f=k-a; vec2 s=vec2(clamp(u.x,.004,.996)*.5,u.y);
  float al=mix(texture(N,vec3(s,a)).r,texture(N,vec3(s,a+1.)).r,f), sh=mix(texture(N,vec3(s+vec2(.5,0.),a)).r,texture(N,vec3(s+vec2(.5,0.),a+1.)).r,f); return vec2(al,sh); }
vec3 tono(float s){ return s<.5 ? mix(c0,c1,smoothstep(0.,.5,s)) : mix(c1,c2,smoothstep(.5,1.,s)); }
void pluma(inout vec4 q,vec2 x,int i){ vec4 a=P[i],b=Q[i]; float l=a.y; if(l<1.) return; vec2 d=x-O; float ca=cos(a.x),sa=sin(a.x); vec2 u=vec2(d.x*ca+d.y*sa,d.x*sa-d.y*ca)/l; u.x*=a.w*1.514; u+=vec2(0.,D[i].x);
  if(u.y<-.02||u.y>1.02||abs(u.x)>.56) return;
  vec2 w=vec2(r(u*4.+vec2(b.y,T*.11)),r(u*4.+vec2(T*.09,b.y+7.)))-.5; u+=w*.055*smoothstep(0.,.35,u.y);
  if(u.y<0.||u.y>1.||abs(u.x)>.5) return; vec2 c=cap(vec2(u.x+.5,u.y),a.z); float al=c.x*smoothstep(0.,.02,u.y)*smoothstep(D[i].y-.001,D[i].y+.24*step(.01,D[i].y),u.y)*b.w*smoothstep(.5,.455,abs(u.x)+(r(u*8.+b.y)-.5)*.1); if(al<.004) return;
  float s=clamp(c.y*b.x*mix(1.1,.8,smoothstep(-1.1,1.1,(x.y-O.y)/R.y*2.))+b.z,0.,1.); q=vec4(tono(s)*al,al)+q*(1.-al); }
vec4 lata(vec2 x,int q){ vec2 u=(x-L.xy)/L.zw; if(q==1){ vec2 c=vec2(L.x+L.z*.5,L.y+L.w*J.x*.5)+J.yz*L.w,d=x-c; float a=J.w; d=vec2(d.x*cos(a)+d.y*sin(a),-d.x*sin(a)+d.y*cos(a)); u=(d+vec2(L.z*.5,L.w*J.x*.5))/L.zw; if(u.y>J.x) return vec4(0.); } else if(J.x>0.&&u.y<J.x) return vec4(0.); if(u.x<-.02||u.y<-.02||u.x>1.02||u.y>1.02) return vec4(0.); float e=(u.x-.5)*2.; float f=asin(clamp(e/S,-1.,1.))+G; float g=.5+.5*S*sin(f); vec2 v=vec2(mix(u.x,g,step(.001,abs(G))),u.y);
  if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) return vec4(0.); vec4 a=texture(A,v),b=texture(B,v); float al=mix(texture(A,u).a,texture(B,u).a,K); vec4 t=mix(a,b,K); vec3 k=t.a>.01?t.rgb/t.a:t.rgb; return vec4(k,al); }
void main(){ vec2 x=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  vec2 s=(x-vec2(L.x+L.z*.5,L.y+L.w*.985))/vec2(L.z*.74,L.z*.11); vec4 q=vec4(0.,0.,0.,exp(-dot(s,s)*1.6)*.38*M);
  for(int i=0;i<NT;i++) pluma(q,x,i);
  for(int j=0;j<2;j++){ if(j==1&&J.x<=0.) break; vec4 l=lata(x,j); if(l.a>.002){ vec2 u=(x-L.xy)/L.zw; float bo=pow(abs(u.x-.5)*2.,3.); vec3 k=l.rgb*mix(vec3(1.),c1*1.3,C*(.12+.4*bo)); k*=mix(1.,.6+.4*smoothstep(0.,.35,u.y),C); float a=l.a*M; q=vec4(k*a,a)+q*(1.-a); } }
  for(int i=NT;i<NP;i++) pluma(q,x,i);
  o=q; }`;
  window.Nube = function (cv, op) {
    const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!window.FILMA });
    if (!gl) return null;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, V)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, F)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); gl.useProgram(p);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const U = {}; for (const n of ['N', 'A', 'B', 'R', 'T', 'C', 'K', 'G', 'Z', 'M', 'S', 'L', 'O', 'c0', 'c1', 'c2', 'P', 'Q', 'D', 'J', 'NP', 'NT']) U[n] = gl.getUniformLocation(p, n);
    const tn = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tn); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.R8, op.w * 2, op.h, op.n);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, v);
    gl.uniform1i(U.N, 0); gl.uniform1i(U.A, 1); gl.uniform1i(U.B, 2); gl.uniform1f(U.Z, op.n);
    const trae = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.blob(); });
    const hay = new Set(); let vivo = true;
    const cuadro = i => trae(`${op.base}${String(i).padStart(2, '0')}.webp`).then(b => createImageBitmap(b)).then(m => { if (!vivo) return; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tn); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, op.w * 2, op.h, 1, gl.RED, gl.UNSIGNED_BYTE, m); m.close && m.close(); hay.add(i); });
    const latas = [], pide = {};
    const lata = i => pide[i] || (pide[i] = trae(op.latas[i]).then(b => createImageBitmap(b, { premultiplyAlpha: 'premultiply' })).then(m => { if (!vivo) return; const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); latas[i] = { t, r: m.width / m.height }; m.close && m.close(); }));
    const v4 = new Float32Array(72), w4 = new Float32Array(72), d2 = new Float32Array(36);
    return {
      gl, hay, latas, lata, cuadro, get vivo() { return vivo; },
      lista: () => { const o = []; for (let s = 16; s >= 1; s >>= 1) for (let i = 0; i < op.n; i += s) if (!o.includes(i)) o.push(i); return o; },
      /* e: { t, mano:[x,y], lata:[x,y,w,h], a, b, k, giro, m, c, col:[c0,c1,c2], plumas:[{ang,l,f,lado,luz,sem,mas,al}], tras } */
      pinta(e) {
        if (!vivo) return; const { width: W, height: H } = cv; gl.viewport(0, 0, W, H); gl.uniform2f(U.R, W, H); gl.uniform1f(U.T, e.t); gl.uniform1f(U.C, e.c); gl.uniform1f(U.K, e.k); gl.uniform1f(U.G, e.giro || 0); gl.uniform1f(U.M, e.m); gl.uniform1f(U.S, e.canto || .98);
        gl.uniform4f(U.L, ...e.lata); gl.uniform4f(U.J, ...(e.tapa || [0, 0, 0, 0])); gl.uniform2f(U.O, ...e.mano); ['c0', 'c1', 'c2'].forEach((n, i) => gl.uniform3f(U[n], ...e.col[i]));
        const A = latas[e.a], B = latas[e.b] || A; if (A) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, A.t); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, B.t); }
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, tn);
        e.plumas.forEach((q, i) => { v4.set([q.ang, q.l, q.f, q.lado], i * 4); w4.set([q.luz, q.sem, q.mas, q.al], i * 4); d2.set([q.des || 0, q.vela || 0], i * 2); });
        gl.uniform4fv(U.P, v4); gl.uniform4fv(U.Q, w4); gl.uniform2fv(U.D, d2); gl.uniform1i(U.NP, e.plumas.length); gl.uniform1i(U.NT, e.tras); gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      fin() { vivo = false; const x = gl.getExtension('WEBGL_lose_context'); x && x.loseContext(); }
    };
  };
})();
