/* Roman Arena: the look of each stage. The lighting itself is in ../movie-look.js. */
(() => {
  'use strict';
  const fire = { glow: [.55, 1.25], wet: [0, 1, .34], mist: [1, .5, .25, .2, .5], lo: [.012, .004, .026], hi: [1.12, .99, .86], con: 1.16, sat: 1.1, exp: 1.04, relief: 1, dust: 'embers' };
  const cold = { glow: [.5, 1.3], wet: [0, 1, .6], mist: [.4, .62, 1, .24, .45], lo: [-.004, .01, .04], hi: [1.06, 1.01, .96], con: 1.16, sat: 1.12, exp: 1.06, relief: 1, dust: 'motes' };
  const O = Object.assign;
  window.ArenaLook = window.MovieLook.create({
    store: 'af-movie', calm: () => { try { return JSON.parse(localStorage.getItem('af-calm')) === true; } catch (e) { return false; } },
    looks: {
      battlefield: fire, forge: O({}, fire, { glow: [.48, 1.5] }), colosseum: O({}, fire, { rays: [1, .72, .38, .14], dust: 'motes', wet: [0, 1, .22] }),
      hades: O({}, fire, { mist: [1, .3, .16, .3, .4], wet: [0, 1, .6], dust: 'embers' }), underworld: O({}, fire, { dust: 'embers', wet: [0, 1, .5] }), gate: O({}, fire, { wet: [0, 1, .55] }),
      pluto: O({}, cold, { dust: 'souls' }), sea: O({}, cold, { wet: [0, 1, .85], dust: 'mist' }),
      gorgon: O({}, cold, { mist: [.4, 1, .55, .26, .45], lo: [-.004, .018, .012], hi: [1.02, 1.05, .92], dust: 'spores' }),
      diana: O({}, cold, { mist: [.5, .8, .9, .24, .4], rays: [.7, .85, 1, .12], dust: 'fireflies' }), chiron: O({}, cold, { dust: 'space' }),
      labyrinth: O({}, fire, { dust: 'motes', mist: [.9, .65, .4, .24, .4] }), pantheon: O({}, fire, { rays: [1, .85, .55, .2], dust: 'motes', wet: [0, 1, .5] }),
      planets: O({}, cold, { dust: 'space' }), eternity: O({}, cold, { dust: 'space' }), tesla: O({}, cold, { dust: 'motes', glow: [.45, 1.6] }), orbs: O({}, cold, { dust: 'motes', glow: [.45, 1.6] }),
      lab: cold, chamber: cold, sketch: { glow: [.85, .5], rays: [1, .8, .45, .12], hi: [1.06, 1, .88], con: 1.1, sat: 1.2, dust: 'pollen' }, other: fire
    }
  });
})();
