/* Ultra Girl: Cyberspace Run: the look of each sector. The lighting itself is in ../movie-look.js. */
(() => {
  'use strict';
  const neon = (mist, lo, dust) => ({ glow: [.72, .62], wet: [0, 1, .75], mist: mist.concat([.2, .4]), lo, hi: [1.08, 1, 1.02], con: 1.14, sat: 1.12, exp: 1.02, relief: .8, dust });
  window.UltraLook = window.MovieLook.create({
    store: 'ug-movie',
    dusts: { cyan: { dir: [-.06, -.07], len: .008, wid: .003, n: 320, col: [.4, .85, 1], a: .75, wob: .01 }, gold: { dir: [-.05, -.06], len: .008, wid: .003, n: 280, col: [1, .8, .4], a: .7, wob: .01 } },
    looks: { z0: neon([.75, .35, 1], [.012, 0, .04], 'data'), z1: neon([.3, .7, 1], [0, .008, .045], 'cyan'), z2: neon([1, .6, .3], [0, .012, .026], 'embers'), z3: neon([.4, .55, 1], [.002, .006, .04], 'gold'), z4: neon([.25, 1, .55], [0, .016, .012], 'code') }
  });
})();
