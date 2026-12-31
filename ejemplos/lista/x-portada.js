// Portada: el scroll la viste. Cuando estira los brazos, saca las letras de la pantalla. Es un video real, recortado cuadro por cuadro
(() => {
  const D = window.LISTA_D, N = D.a.length, U = 200, FI = Math.min(N - 1, 210), W0 = 1920, H0 = 1012, C = 883, lim = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, sua = t => (t = lim(t), t * t * (3 - 2 * t)), mez = (a, b, t) => a + (b - a) * t, nn = i => String(i).padStart(3, '0');
  window.PORTADA = {
    html: X => { const p = X.P.chompa; return `<section class="po" aria-label="Portada"><div class="po-s"><h1 class="sr">Lista. Looks armados: te vistes y sales.</h1>
<div class="po-w" aria-hidden="true"><p class="po-a"><span><i>Ya estoy</i><i>Cinco</i></span></p><p class="po-b"><span><i>saliendo.</i><i>minutitos.</i></span></p><p class="po-l"><span>Lista.</span></p></div>
<img class="po-p" src="a/000.webp" alt="Mujer poniéndose una chompa verde menta de cuello alto" fetchpriority="high"><canvas aria-hidden="true"></canvas>
<div class="po-t"><p>Looks armados. Te vistes y sales.</p><div><button class="b" data-po-ve>Ver los looks</button><a class="en" href="#/c/todo">Ver toda la ropa</a></div></div>
<div class="po-c" inert><div class="po-h"><h2><a href="#/p/chompa/u">${p.n}</a></h2><p class="pr">${X.sol(p.precio)}</p></div><p class="po-g">Punto grueso y cuello alto. Es ancha: si estás entre dos tallas, lleva la menor.</p><div class="ta" role="radiogroup" aria-label="Talla">${p.tallas.map(t => `<button role="radio" aria-checked="false" data-po-t="${t}">${t}</button>`).join('')}</div><button class="b" data-po-ag><span>Agregar a la bolsa</span></button></div>
<p class="po-ej">Tienda y datos de ejemplo</p></div></section>`; },
    vive(v, X) {
      const sec = v.querySelector('.po'), $ = s => sec.querySelector(s), esc = $('.po-s'), cv = $('canvas'), ctx = cv.getContext('2d'), pri = $('.po-p'), A = $('.po-a'), B = $('.po-b'), L = $('.po-l'), Ls = $('.po-l span'), tx = $('.po-t'), ca = $('.po-c'), red = navigator.connection || {};
      const chico = matchMedia('(max-width: 899px)').matches || red.saveData || /2g|3g/.test(red.effectiveType || '') || (navigator.deviceMemory || 8) < 4, DIR = chico ? 'b/' : 'a/';
      let W = 0, H = 0, mov = 0, PX = 17, FIN = 900, s0 = 1, s1 = 1, cx0 = 0, cx1 = 0, y0 = 0, y1 = 0, dpr = 1, cur = 0, meta = 0, h = 0, yy = -1, sucio = 1, dentro = true, viva = true, fase = 0, dir = 1, ult = -1, pa = {}, pb = {}, pl = {}, RR = {}, LL = {}, RL = {};
      if (chico) pri.src = 'b/000.webp';
      /* carga: primero uno de cada ocho, luego el bucle del inicio y después lo que esté más cerca de donde va el scroll */
      const blob = [], bmp = new Map(), dec = new Set(), falla = {}, cola = []; const pon = i => { if (!cola.includes(i)) cola.push(i); };
      pon(0); for (let i = 8; i <= FI; i += 8) pon(i); pon(U); pon(FI); for (let i = 1; i <= 26; i++) pon(i); let fijos = cola.length; for (let i = 0; i <= FI; i++) pon(i);
      const sig = () => { if (fijos > 0) { fijos--; return cola.shift(); } let k = 0, m = 1e9; cola.forEach((i, j) => { const d = i >= cur ? i - cur : (cur - i) * 1.6; if (d < m) { m = d; k = j; } }); return cola.splice(k, 1)[0]; };
      const baja = async () => { while (viva && cola.length) { const i = sig(); try { const r = await fetch(DIR + nn(i) + '.webp'); if (!r.ok) throw 0; blob[i] = await r.blob(); sucio = 1; } catch { falla[i] = (falla[i] || 0) + 1; if (falla[i] < 3) { await new Promise(z => setTimeout(z, 500)); cola.push(i); } } } };
      const abre = i => { if (i < 0 || i > FI || !blob[i] || bmp.has(i) || dec.has(i) || dec.size > 5) return; dec.add(i); createImageBitmap(blob[i]).then(b => { dec.delete(i); if (!viva) return b.close(); bmp.set(i, b); sucio = 1; }).catch(() => { dec.delete(i); }); };
      const ventana = i => { const n = chico ? 8 : 12; abre(i); for (let d = 1; d <= n; d++) { abre(i + d); abre(i - d); } if (dec.size < 2) for (let d = n; d <= FI; d++) { if (blob[i + d] && !cercano(i + d, 6)) { abre(i + d); break; } } for (const [k, b] of bmp) if (Math.abs(k - i) > n + 6 && k % 8 && k > 26) { b.close(); bmp.delete(k); } };
      const cercano = (i, t = N) => { for (let d = 0; d <= t; d++) { if (bmp.has(i - d)) return i - d + .0001; if (bmp.has(i + d)) return i + d + .0001; } return 0; };
      /* medidas */
      const ancho = e => { const i = e.querySelectorAll('i'); return Math.max(...[...(i.length ? i : [e.querySelector('span')])].map(x => x.getBoundingClientRect().width)); };
      const mide = () => {
        W = esc.clientWidth; H = esc.clientHeight; mov = W < 900 && H > W * .9; sec.classList.toggle('mov', !!mov); dpr = Math.min(devicePixelRatio || 1, W < 900 ? 2 : 1.5); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); PX = mov ? 14 : 17; FIN = mov ? 620 : 900;
        sec.style.height = `calc(100svh + ${Math.round(U * PX + FIN)}px)`; const cab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cab')) || 64, mar = parseFloat(getComputedStyle(tx).left) || 20;
        [A, B, L].forEach(e => { e.style.cssText = 'font-size:100px'; }); const wa = [...A.querySelectorAll('i')].map(x => x.getBoundingClientRect().width / 100), wb = [...B.querySelectorAll('i')].map(x => x.getBoundingClientRect().width / 100), wl = Ls.getBoundingClientRect().width / 100;
        if (mov) {
          const hf = H * 1.004; s0 = hf / H0; y0 = H * .142; cx0 = W * .5 + (C - .45 * W0) * s0; const hoja = ca.offsetHeight || 190; s1 = Math.max(H - hoja - 100, 300) / H0; y1 = (W < 600 ? 200 : 152) - 31 * s1; cx1 = W * (W < 600 ? .56 : .7);
          const fs = Math.min(W * .19, (W - 40) / Math.max(...wa, ...wb), H * .11), t = cab + 22; pa = { x: 20, y: t, fs }; pb = { x: 20, y: t + fs * 1.02, fs }; const fl = Math.min((W - 24) / wl, H * .24); pl = { x: W < 600 ? (W - wl * fl) / 2 : 24, y: 74, fs: fl, w: wl * fl };
        } else {
          const hf = Math.min(Math.max(H, W * .59), H / .76); s0 = hf / H0; y0 = 0; cx0 = W / 2 + (C - W0 / 2) * s0; s1 = Math.min(s0, (H - 34) / H0); y1 = H - H0 * s1; cx1 = W * .335;
          const fx = W / 2 - W0 * s0 / 2, t = cab + H * .095, fila = y => lim(Math.floor(y / (H0 * s0) * 25), 0, 24); let fs = W * .092; const b0 = fila(t + fs * .52), S = D.s[0], ld = fx + S[b0 * 2] / 1000 * W0 * s0, ri = fx + S[b0 * 2 + 1] / 1000 * W0 * s0; fs = Math.min(fs, (ld - mar) / Math.max(...wa), (W - mar - ri) / Math.max(...wb));
          pa = { x: ld + fs * .03 - Math.max(...wa) * fs, y: t, fs, r: ld + fs * .03 }; pb = { x: ri - fs * .03, y: t, fs }; const fl = Math.min(W * .57 / wl, H * .53); pl = { x: Math.max(W * .4, W - mar - wl * fl), y: H * .5 - fl * .83 - (H < 480 ? 18 : 0), fs: fl, w: wl * fl };
          /* hasta dónde llegan sus manos, a la altura de las letras */
          const f0 = fila(t + fs * .2), f1 = fila(t + fs * .85), px = m => fx + m / 1000 * W0 * s0, ext = (f, j) => { const l = []; for (let b = f0; b <= f1; b++) { const n = D.s[f][b * 2 + j]; if (n >= 0) l.push(n); } return l.length ? (j ? Math.max(...l) : Math.min(...l)) : null; };
          RR = {}; LL = {}; let m = null; for (let f = 100; f <= 112; f++) { const e = ext(f, 1); m = e === null ? m : m === null ? e : Math.max(m, e); RR[f] = m === null ? pb.x : px(m); } m = null; for (let f = 122; f <= 136; f++) { const e = ext(f, 0); m = e === null ? m : m === null ? e : Math.min(m, e); LL[f] = m === null ? pa.r : px(m); }
        }
        RL = {}; { const ma = f => { const s = D.s[Math.min(200, f)]; let m = 0; for (let b = 0; b < 25; b++) m = Math.max(m, s[b * 2 + 1]); return m; }; let m = 0; for (let f = 186; f <= 197; f++) { m = Math.max(m, ma(f)); RL[f] = m; } const a = RL[186], b = RL[197]; for (let f = 186; f <= 197; f++) RL[f] = (RL[f] - a) / Math.max(1, b - a); }
        A.style.cssText = `font-size:${pa.fs}px;left:${pa.x}px;top:${pa.y}px;width:${Math.max(...wa) * pa.fs + 2}px;text-align:${mov ? 'left' : 'right'}`; B.style.cssText = `font-size:${pb.fs}px;left:${pb.x}px;top:${pb.y}px;width:${Math.max(...wb) * pb.fs + 2}px`; L.style.cssText = `font-size:${pl.fs}px;left:${pl.x}px;top:${pl.y}px`;
        const [x, y, w, hh] = D.a[0], fx = cx0 - C * s0; Object.assign(pri.style, { left: fx + x * s0 + 'px', top: y0 + y * s0 + 'px', width: w * s0 + 'px', height: hh * s0 + 'px' }); yy = -1; ult = -1; sucio = 1;
      };
      const en = (o, f, a, b) => { f = lim(f, a, b); const i = Math.floor(f), j = Math.min(b, i + 1); return mez(o[i], o[j], f - i); };
      const letras = () => {
        const g = mov ? sua((cur - 38) / 7) : sua((cur - 40) / 12), g2 = mov ? sua((cur - 45) / 7) : g; sec.style.setProperty('--g', g.toFixed(4)); sec.style.setProperty('--g2', g2.toFixed(4)); sec.classList.toggle('gira', g > 0 && g2 < 1); sec.classList.toggle('g1', g2 >= 1); let xa = 0, xb = 0;
        if (mov) { xb = sua((cur - 103) / 9) * W * 1.05; xa = -sua((cur - 126) / 10) * W * 1.05; }
        else { if (cur > 100) { const r = en(RR, cur, 100, 112), k = Math.max(0, RR[100] - pb.x); xb = Math.max(0, r - k - pb.x, cur >= 109 ? mez(0, W - pb.x + 30, sua((cur - 109) / 4)) : 0); } if (cur > 122) { const l = en(LL, cur, 122, 136), k = Math.max(0, pa.r - LL[122]); xa = Math.min(0, l + k - pa.r, cur >= 130 ? -mez(0, pa.r + 30, sua((cur - 130) / 7)) : 0); } }
        A.style.transform = `translate3d(${xa.toFixed(1)}px,0,0)`; B.style.transform = `translate3d(${xb.toFixed(1)}px,0,0)`; A.style.visibility = cur > 140 ? 'hidden' : ''; B.style.visibility = cur > 116 ? 'hidden' : '';
        const r = cur < 186 ? 0 : cur >= 197 ? 1 : en(RL, cur, 186, 197); L.style.visibility = r > 0 ? 'visible' : 'hidden'; L.style.clipPath = r >= 1 ? '' : `inset(-10% ${(100 - r * 100).toFixed(2)}% -10% -5%)`;
      };
      const pinta = () => {
        const i = Math.round(cur), q = sua(h * FIN / (FIN * .68)), s = mez(s0, s1, q), cx = mez(cx0, cx1, q), oy = mez(y0, y1, q), ox = cx - C * s; ventana(i); const k = Math.floor(cercano(i)); if (!bmp.has(k)) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); const pone = n => { const [x, y, w, hh] = D.a[n]; ctx.drawImage(bmp.get(n), ox + x * s, oy + y * s, w * s, hh * s); }; pone(k);
        if (ult < 0) { cv.style.opacity = 1; pri.style.opacity = 0; } ult = k;
      };
      const textos = y => { const o = 1 - lim(y / 240); tx.style.opacity = o.toFixed(3); tx.style.transform = `translate3d(0,${(lim(y / 240) * (mov ? 90 : 26)).toFixed(1)}px,0)`; if (tx.inert !== o < .3) tx.inert = o < .3; tx.style.visibility = o > .01 ? '' : 'hidden'; const c = mov ? sua(h / .68) : sua((h - .4) / .28); ca.style.opacity = mov ? 1 : c.toFixed(3); ca.style.transform = `translate3d(0,${((1 - c) * (mov ? 110 : 12)).toFixed(2)}${mov ? '%' : 'px'},0)`; ca.style.visibility = c > .01 ? 'visible' : 'hidden'; if (ca.inert !== c < .6) ca.inert = c < .6; };
      const leer = () => lim(-sec.getBoundingClientRect().top, 0, U * PX + FIN);
      let talla = X.P.chompa.sel || '', baj = 0;
      X.oye(sec, 'click', e => {
        const t = e.target.closest('[data-po-t]'); if (t) { talla = t.dataset.poT; sec.querySelectorAll('[data-po-t]').forEach(b => { b.setAttribute('aria-checked', b === t); b.setAttribute('aria-pressed', b === t); }); ca.classList.remove('falta'); return; }
        if (e.target.closest('[data-po-ve]')) { const d = v.querySelector('.lo'); if (d) { const y = d.getBoundingClientRect().top + scrollY; X.lenis ? X.lenis.scrollTo(y, { duration: 3.4, easing: x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2 }) : scrollTo({ top: y, behavior: 'smooth' }); } return; }
        if (e.target.closest('[data-po-ag]')) { if (!talla) { ca.classList.remove('falta'); void ca.offsetWidth; ca.classList.add('falta'); X.avisa?.('Elige tu talla'); return; } const s = s1, ox = cx1 - C * s, [x, y, w] = D.a[FI], r = esc.getBoundingClientRect(); X.agrega('chompa', 'u', talla, 1, { getBoundingClientRect: () => new DOMRect(r.left + ox + (x + w * .18) * s, r.top + y1 + (y + 170) * s, w * .64 * s, 520 * s) }); }
      });
      if (talla) sec.querySelector(`[data-po-t="${talla}"]`)?.click();
      X.oye(window, 'resize', () => { if (esc.clientWidth !== W || Math.abs(esc.clientHeight - H) > 90) mide(); }); X.aLaVista(sec, d => { dentro = d; }, '120px'); mide(); document.fonts?.ready.then(() => viva && mide()); for (let k = 0; k < 8; k++) baja();
      X.cuadro((t, dt) => {
        if (!dentro) return; dt = Math.min(dt || .016, .05); const y = leer();
        if (y !== yy) { yy = y; h = lim((y - U * PX) / FIN); meta = Math.min(U, y / PX) + (FI - U) * lim(h / .72); textos(y); sucio = 1; }
        const an = cur; if (y < 3 && baj <= 26 && blob[26] && Math.abs(cur - fase) < 1.5) { for (; blob[baj] && baj <= 26;) baj++; if (baj > 26) { fase += dt * 12 * dir; if (fase > 26) { fase = 26; dir = -1; } if (fase < 0) { fase = 0; dir = 1; } cur = fase; } } else if (y < 3 && baj > 26) { fase += dt * 12 * dir; if (fase > 26) { fase = 26; dir = -1; } if (fase < 0) { fase = 0; dir = 1; } cur += (fase - cur) * (1 - Math.exp(-dt * 9)); } else { fase = lim(cur, 0, 26); const d = meta - cur; cur = Math.abs(d) < .02 ? meta : cur + d * (1 - Math.exp(-dt * 16)); }
        if (cur !== an || sucio) { const f = sucio || Math.round(cur) !== Math.round(an); sucio = 0; letras(); if (f) pinta(); }
      });
      X.alSalir(() => { viva = false; for (const b of bmp.values()) b.close(); bmp.clear(); });
      window.VISTE = { ve: n => scrollTo(0, sec.getBoundingClientRect().top + scrollY + n * PX), fin: n => scrollTo(0, sec.getBoundingClientRect().top + scrollY + U * PX + n * FIN), get cur() { return cur; }, get h() { return h; }, get listos() { return blob.filter(Boolean).length; }, get dibujo() { return ult; } };
    }
  };
})();
