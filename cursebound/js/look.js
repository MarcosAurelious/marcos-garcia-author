/* Cursebound: the look of each arena, in arena order. The lighting itself is in ../../movie-look.js. The painted arenas are untouched. */
(() => {
  'use strict';
  const night = { glow: [.46, 1.35], wet: [.79, 1, .8], mist: [.42, .5, .72, .2, .5], lo: [-.004, .008, .035], hi: [1.08, 1, .94], con: 1.16, sat: 1.12, exp: 1.12, relief: 1 };
  const O = Object.assign;
  window.CurseLook = window.MovieLook.create({
    store: 'cursebound-movie',
    looks: {
      stage0: O({}, night, { dust: 'rain' }),                                                                             // Blackwood Forest
      stage1: O({}, night, { mist: [.55, .62, .62, .26, .45], wet: [.79, 1, .45], dust: 'spores' }),                       // Starved Woods
      stage2: O({}, night, { mist: [1, .66, .36, .22, .4], wet: [0, 1, 0], lo: [.014, .004, .02], hi: [1.12, 1, .86], dust: 'sand' }),   // Forgotten Desert
      stage3: O({}, night, { mist: [.62, .8, 1, .26, .45], wet: [.79, 1, .95], hi: [1.02, 1.02, 1.02], dust: 'snow' }),    // Frozen Crown
      stage4: O({}, night, { mist: [.62, .35, 1, .28, .45], lo: [.008, 0, .045], dust: 'souls' }),                         // Shattered Veil
      stage5: O({}, night, { mist: [1, .25, .2, .26, .45], lo: [.018, 0, .02], hi: [1.14, .97, .9], dust: 'embers' })      // Crimson Valley
    }
  });
})();
