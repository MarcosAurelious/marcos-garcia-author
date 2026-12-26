/* Critical Thinking for a Stoic Mind: a living night sky behind the war table. Lighting is in ../movie-look.js.
   This game is made of page elements, so the movie look lives in the backdrop and the text stays perfectly sharp. */
(() => {
  'use strict';
  const sky = document.querySelector('.sky'); if (!sky) return;
  const look = window.MovieLook.create({
    store: 'ct-movie',
    dusts: { drift: { dir: [-.012, -.016], len: .006, wid: .0032, n: 260, col: [1, .84, .5], a: .6, wob: .02 } },
    looks: { sky: { glow: [.4, 1.5], mist: [.34, .44, .95, .34, .1], lo: [.004, .004, .03], hi: [1.08, 1, .92], con: 1.1, sat: 1.15, exp: 1, relief: 0, dust: 'drift' } }
  });
  const cv = document.createElement('canvas'); cv.id = 'sky-fx'; cv.setAttribute('aria-hidden', 'true'); sky.after(cv);
  const ctx = cv.getContext('2d', { alpha: false }), base = document.createElement('canvas'); let W = 0, H = 540;
  function paint() {
    W = Math.max(300, Math.round(H * innerWidth / Math.max(1, innerHeight))); cv.width = base.width = W; cv.height = base.height = H;
    const g = base.getContext('2d'); g.fillStyle = '#05070d'; g.fillRect(0, 0, W, H);
    for (const [x, y, r, c] of [[.12, .1, .75, '58,92,190'], [.92, .85, .7, '140,66,180'], [.6, .3, .45, '28,96,110'], [.3, .95, .5, '120,84,24']]) {
      const n = g.createRadialGradient(x * W, y * H, 0, x * W, y * H, r * H); n.addColorStop(0, `rgba(${c},.42)`); n.addColorStop(1, `rgba(${c},0)`); g.fillStyle = n; g.fillRect(0, 0, W, H);
    }
    for (let i = 0; i < 260; i++) { const s = Math.random() ** 3 * 1.7 + .4; g.globalAlpha = .35 + Math.random() * .65; g.fillStyle = Math.random() < .25 ? '#ffe2a0' : '#eaf0ff'; g.beginPath(); g.arc(Math.random() * W, Math.random() * H, s, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  let last = 0;
  function tick(t) {
    requestAnimationFrame(tick);
    const show = look.on && !look.info().dead; if (cv.hidden === show) cv.hidden = !show;
    if (!show || t - last < 30) return; last = t;   // 30 pictures a second is plenty for a slow sky
    ctx.drawImage(base, 0, 0);
    look.apply(ctx, cv, W, H, 'sky', [{ x: W * (.5 + .4 * Math.sin(t / 9000)), y: H * (.4 + .3 * Math.cos(t / 11000)), r: 330, a: .5, c: '#6f8cff' }], t / 160);
  }
  paint(); addEventListener('resize', paint); requestAnimationFrame(tick);
  look.button(document.getElementById('start'), 'btn');
})();
