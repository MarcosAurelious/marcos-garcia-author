/* Marcos Aurelious Arcade: movie lighting, shared by every game that draws on a canvas. Runs on the graphics chip, on top of the finished 2D picture:
   thousands of rain drops / embers / star dust in one draw, surface relief lit by shots and explosions,
   wet-ground reflections, glow, mist and colour grading. The score and menus are drawn afterwards, so they stay crisp.
   If a device has no WebGL or can't keep up, it steps down and then switches itself off; the game looks like it did before. */
window.MovieLook = (() => {
  'use strict';
  const STOCK = {
    pollen:  { dir: [-.05, -.012], len: .007, wid: .0042, n: 200, col: [1, .92, .6], a: .7, wob: .02 },
    rain:    { dir: [-.55, 1.9], len: .085, wid: .0016, n: 1500, col: [.68, .76, 1], a: .62, wob: 0 },
    embers:  { dir: [-.09, -.17], len: .010, wid: .0042, n: 520, col: [1, .5, .16], a: 1.2, wob: .03 },
    motes:   { dir: [-.12, .01], len: .008, wid: .0045, n: 260, col: [1, .88, .72], a: .6, wob: .015 },
    space:   { dir: [-.3, 0], len: .02, wid: .0013, n: 520, col: [.72, .84, 1], a: .5, wob: 0 },
    redspace:{ dir: [-.24, .02], len: .014, wid: .0018, n: 460, col: [1, .42, .34], a: .6, wob: .008 },
    warp:    { vp: [.5, .3], speed: .3, len: .05, wid: .0015, n: 700, col: [.75, .86, 1], a: .5 },
    redwarp: { vp: [.5, .32], speed: .3, len: .045, wid: .0017, n: 650, col: [1, .5, .42], a: .55 },
    rainwarp:{ vp: [.5, .12], speed: .75, len: .09, wid: .0016, n: 1000, col: [.7, .78, 1], a: .55 },
    emberwarp:{ vp: [.5, .15], speed: .22, len: .018, wid: .004, n: 480, col: [1, .5, .16], a: 1.1 },
    pollenwarp:{ vp: [.5, .12], speed: .16, len: .006, wid: .0028, n: 200, col: [1, .9, .55], a: .5 }
    ,snow:    { dir: [-.1, .17], len: .0062, wid: .0036, n: 520, col: [.86, .93, 1], a: .8, wob: .03 }
    ,sand:    { dir: [-.55, .03], len: .022, wid: .0015, n: 620, col: [1, .78, .5], a: .42, wob: .01 }
    ,fireflies:{ dir: [-.012, -.01], len: .0085, wid: .005, n: 110, col: [.85, 1, .4], a: 1, wob: .05 }
    ,spores:  { dir: [-.03, -.02], len: .007, wid: .004, n: 240, col: [.55, 1, .7], a: .65, wob: .03 }
    ,souls:   { dir: [.01, -.07], len: .011, wid: .004, n: 260, col: [.45, .8, 1], a: .65, wob: .04 }
    ,data:    { dir: [-.05, -.09], len: .008, wid: .003, n: 340, col: [.9, .5, 1], a: .75, wob: .01 }
    ,code:    { dir: [0, .42], len: .035, wid: .0014, n: 420, col: [.3, 1, .6], a: .4, wob: 0 }
    ,mist:    { dir: [-.2, .5], len: .014, wid: .0016, n: 500, col: [.7, .9, 1], a: .35, wob: .01 }
  };

  const hex = (h) => { h = String(h || '#ffffff').replace('#', ''); if (h.length < 6) h = h.split('').map(x => x + x).join(''); const v = parseInt(h.slice(0, 6), 16); return isNaN(v) ? [1, 1, 1] : [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };

  /* cfg: { store: 'save-key', looks: { name: {...} }, dusts: {...}, calm: () => true/false } */
  function create(cfg) {
  const FORCE = /[?&]fx=force/.test(location.search), CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, isCalm = () => CALM || !!(cfg.calm && cfg.calm());
  let on = true; try { on = localStorage.getItem(cfg.store) !== '0'; } catch (e) {}
  let gl = null, cv = null, dead = false, q = 1, prog = {}, tex = {}, fbo = {}, sizeKey = '', quad, dust, t0 = performance.now(), last = 0, acc = 0, n = 0, slow = 0;
  const MAXL = 10, DUST = 2400;

  /* glow: [brightness where glow starts, strength]   wet: [ground top, ground bottom, strength] (0 = top of screen)   road: 1 = wet only down the middle
     mist: [r,g,b, amount, where it starts]   grade: [shadow tint], [highlight tint], contrast, colour, exposure   rays: [r,g,b, amount] soft shafts of light from above
     dust: see STOCK */
  const L = (o) => Object.assign({ glow: [.72, .7], wet: [0, 0, 0], road: 0, mist: [1, 1, 1, 0, .5], lo: [0, 0, 0], hi: [1, 1, 1], con: 1.06, sat: 1.05, exp: 1, relief: .7, rays: [1, .9, .7, 0], dust: null }, o);
  const DUSTS = Object.assign({}, STOCK, cfg.dusts);
  const LOOK = {}; for (const k in cfg.looks) LOOK[k] = L(cfg.looks[k]);

  const HEAD = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nvarying vec2 uv;\n';
  const VS = 'attribute vec2 p;varying vec2 uv;uniform float flip;void main(){uv=vec2(p.x,mix(p.y,1.-p.y,flip));gl_Position=vec4(p*2.-1.,0.,1.);}';
  const FS = {
    bright: HEAD + 'uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=(texture2D(s,uv+px*vec2(-1.,-1.)).rgb+texture2D(s,uv+px*vec2(1.,-1.)).rgb+texture2D(s,uv+px*vec2(-1.,1.)).rgb+texture2D(s,uv+px).rgb)*.25;' +
      'float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b));float k=smoothstep(th,1.05,hi*(.72+.36*(hi-lo)/max(hi,.01)));gl_FragColor=vec4(c*k,1.);}',
    blur: HEAD + 'uniform sampler2D s;uniform vec2 d;void main(){vec3 c=texture2D(s,uv).rgb*.227;c+=(texture2D(s,uv+d*1.385).rgb+texture2D(s,uv-d*1.385).rgb)*.316;c+=(texture2D(s,uv+d*3.231).rgb+texture2D(s,uv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',
    final: HEAD + `uniform sampler2D s,b1,b2,nz;uniform vec2 px,glow;uniform float mistY,T,asp,con,sat,ex,relief,scroll;uniform vec4 mist,rays;uniform vec3 lo,hi;
uniform vec4 lp[${MAXL}];uniform vec3 lc[${MAXL}];
float lum(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){
  vec2 u=uv;vec3 c=texture2D(s,u).rgb;
  // surface relief: treat bright paint as raised and let nearby lights rake across it
  float l0=lum(c);vec2 g=vec2(lum(texture2D(s,u+vec2(px.x,0.)).rgb)-l0,lum(texture2D(s,u+vec2(0.,px.y)).rgb)-l0)*3.;
  vec3 li=vec3(0.);
  for(int i=0;i<${MAXL};i++){vec2 d=lp[i].xy-u;d.x*=asp;float r=lp[i].z;float a=max(0.,1.-dot(d,d)/(r*r));li+=lc[i]*a*a*(.55+relief*clamp(dot(g,-normalize(d+1e-4))*2.,-.5,1.6));}
  c+=c*li*1.5+li*.05;
  if(rays.a>0.){float b=texture2D(nz,vec2((u.x*asp-u.y*.55)*.34+T*.004+scroll*.15,.37)).b;c+=rays.rgb*rays.a*smoothstep(.45,.72,b)*(1.-u.y*.85)*(.6+.4*l0);}
  // mist drifting low, lit by the same lights
  float f=texture2D(nz,vec2(u.x*.5+T*.012+scroll*.5,u.y*.8)).b*.6+texture2D(nz,vec2(u.x*1.1-T*.017+scroll*1.1,u.y*1.7+.3)).b*.4;
  float my=smoothstep(mistY,1.,u.y)*.8+.2;
  c=mix(c,mist.rgb*(.55+li*.8),clamp(mist.a*my*smoothstep(.25,.8,f)*1.5,0.,.6));
  vec3 gl=texture2D(b1,u).rgb*.75+texture2D(b2,u).rgb*.95;c=1.-(1.-min(c,1.))*(1.-min(gl*glow.y*.8,.92));
  // colour grade
  c*=ex;float y=lum(c);c=mix(vec3(y),c,sat);c=(c-.45)*con+.45;c=mix(c+lo,c*hi,smoothstep(0.,.75,y));
  vec2 v=u-.5;c*=1.-dot(v,v)*.62;
  gl_FragColor=vec4(clamp(c,0.,1.),1.);}`,
    // wet ground: mirror what is above the line, broken up by ripples. Drawn under the ships, so nothing is hidden.
    wet: HEAD + `uniform sampler2D s,b1,nz;uniform vec4 wet;uniform float T,scroll;
void main(){
  vec2 u=uv;vec3 c=texture2D(s,u).rgb;
  float k=smoothstep(wet.x,wet.x+.02,u.y)*(1.-smoothstep(wet.y-.04,wet.y,u.y)*step(wet.y,.99));
  if(wet.w>.5){float half_=mix(.05,.24,(u.y-wet.x)/(1.-wet.x));k*=1.-smoothstep(half_*.7,half_,abs(u.x-.5));}
  if(k>.001){
    float dep=u.y-wet.x;
    vec2 r=texture2D(nz,vec2(u.x*2.+scroll*2.,u.y*9.-T*.12)).rg-.5;
    vec2 m=vec2(u.x+r.x*(.006+dep*.09),wet.x-dep*2.6+r.y*.07);m.y=abs(m.y);
    vec3 rf=texture2D(s,m).rgb*.6+texture2D(b1,m).rgb*.8; // b1 = last frame's glow, so shots and explosions shine in the puddles
    float pud=smoothstep(.36,.62,texture2D(nz,vec2(u.x*.8+scroll*.8,u.y*2.2)).b);
    c=mix(c,c*.24+rf*.85+vec3(.012,.016,.03),k*wet.z*mix(.5,1.,pud));
  }
  gl_FragColor=vec4(c,1.);}`,
    dust: HEAD + 'varying float al;uniform vec3 col;void main(){vec2 d=uv*2.-1.;float a=max(0.,1.-abs(d.y))*max(0.,1.-d.x*d.x);gl_FragColor=vec4(col*a*al,1.);}'
  };
  const VDUST = 'attribute vec2 p;attribute vec4 sd;varying vec2 uv;varying float al;uniform float T,asp,len,wid,wob,speed,a,mode;uniform vec2 dir,vp;' +
    'void main(){uv=p;float z=.35+.65*sd.z;vec2 c,d;float k=1.;' +
    'if(mode<.5){c=fract(sd.xy+dir*T*z)*1.2-.1;c.x+=sin(T*(1.+sd.w)+sd.w*40.)*wob;d=normalize(dir*vec2(asp,1.));}' +
    'else{float q=fract(sd.x+T*speed*z);float an=sd.y*6.2832;d=vec2(cos(an),sin(an));float r=.04+q*q*1.25;c=vp+d*r/vec2(asp,1.);k=.25+q*1.6;al=smoothstep(0.,.2,q);}' +
    'vec2 o=d*(p.x-.5)*len*z*k+vec2(-d.y,d.x)*(p.y-.5)*wid*2.*(.6+z)*(mode<.5?1.:.5+k*.5);c+=o/vec2(asp,1.);' +
    'al=(mode<.5?1.:al)*a*z*(.55+.45*sin(T*3.*sd.w+sd.w*60.));gl_Position=vec4(c.x*2.-1.,1.-c.y*2.,0.,1.);}';

  function make(vs, fs) {
    const p = gl.createProgram();
    for (const [ty, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.bindAttribLocation(p, 1, 'sd'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    const u = {}, c = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < c; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm.replace('[0]', '')] = gl.getUniformLocation(p, nm); }
    return { p, u };
  }
  function newTex(w, h, repeat, data) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    const wr = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr);
    if (w) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data || null);
    return t;
  }
  // smooth, tileable cloud noise
  function noiseTex() {
    const N = 128, d = new Uint8Array(N * N * 4), oct = (cells) => {
      const g = Array.from({ length: cells * cells }, Math.random), s = t => t * t * (3 - 2 * t);
      return (x, y) => { const X = x / N * cells, Y = y / N * cells, i = X | 0, j = Y | 0, a = s(X - i), b = s(Y - j), G = (p, r) => g[(r % cells) * cells + p % cells];
        return (G(i, j) * (1 - a) + G(i + 1, j) * a) * (1 - b) + (G(i, j + 1) * (1 - a) + G(i + 1, j + 1) * a) * b; };
    };
    const ch = [0, 1, 2].map(k => { const o = k < 2 ? [oct(16), oct(32), oct(64)] : [oct(4), oct(8), oct(16)]; return (x, y) => o[0](x, y) * .55 + o[1](x, y) * .3 + o[2](x, y) * .15; });
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; for (let k = 0; k < 3; k++) d[i + k] = ch[k](x, y) * 255; d[i + 3] = 255; }
    return newTex(N, N, true, d);
  }
  function init() {
    cv = document.createElement('canvas');
    gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !FORCE });
    if (!gl) { dead = true; return; }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; });
    prog = { bright: make(VS, FS.bright), blur: make(VS, FS.blur), final: make(VS, FS.final), wet: make(VS, FS.wet), dust: make(VDUST, FS.dust) };
    quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const v = new Float32Array(DUST * 36); let k = 0;
    for (let i = 0; i < DUST; i++) { const s = [Math.random(), Math.random(), Math.random(), Math.random()]; for (const [x, y] of [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]]) { v[k++] = x; v[k++] = y; for (const z of s) v[k++] = z; } }
    dust = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, dust); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    tex.scene = newTex(); tex.noise = noiseTex();
  }
  function target(name, w, h) {
    if (tex[name]) { gl.deleteTexture(tex[name]); gl.deleteFramebuffer(fbo[name]); }
    tex[name] = newTex(w, h); fbo[name] = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo[name]);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex[name], 0); fbo[name].w = w; fbo[name].h = h;
  }
  const bind = (unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); };
  function pass(p, src, dst, set) {
    gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? fbo[dst] : null);
    gl.viewport(0, 0, dst ? fbo[dst].w : cv.width, dst ? fbo[dst].h : cv.height);
    bind(0, tex[src]); gl.uniform1i(p.u.s, 0); gl.uniform1f(p.u.flip, dst ? 0 : 1); set(p.u);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  // speed check: if frames keep coming slowly, use a smaller picture, then turn off
  function pace() {
    const now = performance.now(), d = now - last; last = now;
    if (FORCE || d > 250) return;
    acc += d; if (++n < 60) return;
    const avg = acc / n; acc = n = 0;
    slow = avg > 24 ? slow + 1 : 0;
    if (slow >= 2) { slow = 0; if (q > .7) q = .6; else dead = true; }
  }

  function size(C, W, H) {
    const k = Math.min(q, Math.sqrt(3.8e6 / (C.width * C.height))), w = Math.max(2, Math.round(C.width * k)), h = Math.max(2, Math.round(C.height * k)), key = w + 'x' + h;
    if (key === sizeKey) return;
    sizeKey = key; cv.width = w; cv.height = h;
    const a = Math.round(480 * W / H * .5), b = 240; target('a1', a, b); target('a2', a, b); target('c1', a >> 2, b >> 2); target('c2', a >> 2, b >> 2);
  }
  function grab(C) {
    gl.disable(gl.BLEND); bind(0, tex.scene); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, C);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.disableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }
  const ready = () => { if (!gl) init(); return !dead; };
  // call right after the background is drawn
  function ground(ctx, C, W, H, name, scroll, line) {
    const K = LOOK[name]; if (!on || dead || !K || !K.wet[2]) return;
    const wet = line == null ? K.wet : [line, 1, K.wet[2]]; if (wet[0] >= .985) return;
    try {
      if (!ready()) return;
      size(C, W, H); grab(C);
      pass(prog.wet, 'scene', null, u => {
        bind(1, tex.a1); gl.uniform1i(u.b1, 1); bind(3, tex.noise); gl.uniform1i(u.nz, 3);
        gl.uniform4f(u.wet, wet[0], wet[1], wet[2], K.road); gl.uniform1f(u.T, ((performance.now() - t0) / 1000) % 3600); gl.uniform1f(u.scroll, (scroll / W) % 100);
      });
      const y = wet[0], hh = wet[1] - y;
      ctx.save(); ctx.setTransform(C.width / W, 0, 0, C.height / H, 0, 0);
      ctx.drawImage(cv, 0, y * cv.height, cv.width, hh * cv.height, 0, y * H, W, hh * H); ctx.restore();
    } catch (err) { console.error('Movie lighting off:', err); dead = true; }
  }
  // call after the ships, before the score
  function apply(ctx, C, W, H, name, lights, scroll) {
    if (!on || dead) return;
    const K = LOOK[name]; if (!K) return;
    try {
      if (!ready()) return;
      pace(); if (dead) return;
      size(C, W, H);
      const T = ((performance.now() - t0) / 1000) % 3600, asp = W / H;
      grab(C);
      const A = fbo.a1, B = fbo.c1;
      pass(prog.bright, 'scene', 'a1', u => { gl.uniform2f(u.px, .5 / A.w, .5 / A.h); gl.uniform1f(u.th, K.glow[0]); });
      pass(prog.blur, 'a1', 'a2', u => gl.uniform2f(u.d, 1 / A.w, 0)); pass(prog.blur, 'a2', 'a1', u => gl.uniform2f(u.d, 0, 1 / A.h));
      pass(prog.blur, 'a1', 'c1', u => gl.uniform2f(u.d, 1 / A.w, 1 / A.h));
      for (let i = 0; i < 2; i++) { pass(prog.blur, 'c1', 'c2', u => gl.uniform2f(u.d, 1 / B.w, 0)); pass(prog.blur, 'c2', 'c1', u => gl.uniform2f(u.d, 0, 1 / B.h)); }
      const soft = isCalm(); if (lights.length > MAXL) lights.sort((a, b) => b.a * b.r - a.a * a.r);
      const lp = new Float32Array(MAXL * 4), lc = new Float32Array(MAXL * 3);
      lights.slice(0, MAXL).forEach((l, i) => { lp.set([l.x / W, l.y / H, l.r / H, 0], i * 4); { const c = typeof l.c === 'string' ? hex(l.c) : l.c; lc.set(c.map(v => v * l.a * (soft ? .5 : 1)), i * 3); }; });
      for (let i = lights.length; i < MAXL; i++) lp.set([-9, -9, .001, 0], i * 4);
      pass(prog.final, 'scene', null, u => {
        bind(1, tex.a1); gl.uniform1i(u.b1, 1); bind(2, tex.c1); gl.uniform1i(u.b2, 2); bind(3, tex.noise); gl.uniform1i(u.nz, 3);
        gl.uniform2f(u.px, 1.5 / W, 1.5 / H); gl.uniform2fv(u.glow, K.glow); 
        gl.uniform4f(u.mist, K.mist[0], K.mist[1], K.mist[2], K.mist[3]); gl.uniform1f(u.mistY, K.mist[4]); gl.uniform4fv(u.rays, K.rays);
        gl.uniform1f(u.T, T); gl.uniform1f(u.asp, asp); gl.uniform1f(u.con, K.con); gl.uniform1f(u.sat, K.sat); gl.uniform1f(u.ex, K.exp); gl.uniform1f(u.relief, K.relief);
        gl.uniform1f(u.scroll, (scroll / W) % 100); gl.uniform3fv(u.lo, K.lo); gl.uniform3fv(u.hi, K.hi); gl.uniform4fv(u.lp, lp); gl.uniform3fv(u.lc, lc);
      });
      const D = DUSTS[K.dust];
      if (D) {
        const p = prog.dust, u = p.u; gl.useProgram(p.p); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
        gl.bindBuffer(gl.ARRAY_BUFFER, dust); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 24, 8);
        gl.uniform1f(u.T, T); gl.uniform1f(u.asp, asp); gl.uniform1f(u.len, D.len); gl.uniform1f(u.wid, D.wid); gl.uniform1f(u.wob, D.wob || 0); gl.uniform1f(u.speed, D.speed || 0); gl.uniform1f(u.a, D.a);
        gl.uniform1f(u.mode, D.vp ? 1 : 0); gl.uniform2fv(u.dir, D.dir || [1, 0]); gl.uniform2fv(u.vp, D.vp || [.5, .5]); gl.uniform3fv(u.col, D.col);
        gl.drawArrays(gl.TRIANGLES, 0, Math.min(DUST, soft ? D.n >> 2 : D.n) * 6);
      }
      ctx.drawImage(cv, 0, 0, W, H);
    } catch (err) { console.error('Movie lighting off:', err); dead = true; }
  }
  const self = {
    ground, apply,
    get on() { return on; },
    toggle() { on = !on; if (on) { slow = acc = n = 0; if (!(gl && gl.isContextLost())) dead = false; q = 1; sizeKey = ''; } try { localStorage.setItem(cfg.store, on ? '1' : '0'); } catch (e) {} return on; },
    info: () => ({ on, dead, q, size: sizeKey }),
    /* put an on/off button into a menu: after = element to sit behind, cls = the game's own button class */
    button(after, cls, short) {
      if (!after) return null;
      const b = document.createElement('button'); b.type = 'button'; b.className = cls || ''; b.id = 'movie-btn';
      const label = () => { b.textContent = short ? '✨' : 'Movie look: ' + (on ? 'on' : 'off'); b.title = 'Movie look: ' + (on ? 'on' : 'off'); if (short) { b.setAttribute('aria-label', b.title); b.classList.toggle('movie-off', !on); } b.setAttribute('aria-pressed', String(on)); };
      b.addEventListener('click', () => { self.toggle(); label(); b.blur(); }); label(); after.insertAdjacentElement('afterend', b); return b;
    }
  };
  return self;
  }
  return { create };
})();
