/* The Aurelious Quest: the look of each chapter. The lighting itself is in ../movie-look.js.
   The sketchbook chapters stay on paper: warm lantern light and golden dust, no weather. */
(() => {
  'use strict';
  const paper = { glow: [.97, .22], rays: [1, .8, .42, .16], lo: [.03, .012, -.02], hi: [1.02, .985, .9], con: 1.12, sat: 1.35, exp: .97, relief: 1.2, dust: 'gold' };
  const lab = { glow: [.42, 1.5], mist: [.3, .75, .72, .26, .35], lo: [-.004, .014, .03], hi: [1.12, 1.03, .92], con: 1.16, sat: 1.2, exp: 1.06, relief: 1, dust: 'sparks' };
  const cosmos = { glow: [.42, 1.5], mist: [.42, .34, .9, .26, .35], lo: [.006, .002, .04], hi: [1.12, 1, .95], con: 1.16, sat: 1.2, exp: 1.08, relief: 1, dust: 'stardust' };
  const O = Object.assign;
  window.QuestLook = window.MovieLook.create({
    store: 'aq-movie', calm: () => { try { return JSON.parse(localStorage.getItem('aq-calm')) === true; } catch (e) { return false; } },
    dusts: {
      gold: { dir: [-.04, -.018], len: .009, wid: .005, n: 170, col: [.55, .34, .06], a: .8, wob: .025 },
      sparks: { dir: [.02, -.06], len: .007, wid: .0035, n: 260, col: [.5, 1, .9], a: .8, wob: .03 },
      stardust: { dir: [-.03, .02], len: .007, wid: .0036, n: 320, col: [.86, .8, 1], a: .75, wob: .015 }
    },
    looks: {
      theme0: paper, theme1: lab, theme2: cosmos,
      'The Sundial at Dawn': O({}, paper, { rays: [1, .7, .34, .26], hi: [1.05, .97, .84] }),
      'The Storm over the Seven Hills': O({}, cosmos, { mist: [.45, .5, .85, .32, .3], exp: .98, dust: 'rain' }),
      'The Gates of the Underworld': O({}, lab, { mist: [1, .45, .2, .24, .45], lo: [.014, .004, .02], hi: [1.16, 1, .86], dust: 'embers' }),
      'The Kingdom of Pluto': O({}, cosmos, { mist: [.35, .6, 1, .3, .4], dust: 'souls' }),
      'The Galvanic Forge': O({}, lab, { mist: [1, .6, .28, .22, .5], hi: [1.16, 1.01, .86], dust: 'embers' })
    }
  });
})();
