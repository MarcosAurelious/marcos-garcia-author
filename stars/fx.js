/* Legio Stellaris: the look of each stage. The lighting itself is in ../movie-look.js. */
window.LegioFX = window.MovieLook.create({
  store: 'legio_fx',
  looks: {
    title:       { glow: [.8, .4], dust: 'pollen', hi: [1.05, 1, .9] },
    latiumSide:  { glow: [.86, .4], mist: [1, .92, .7, .16, .42], lo: [0, .012, .03], hi: [1.05, 1.0, .9], dust: 'pollen' },
    latiumFwd:   { glow: [.88, .4], mist: [1, .9, .68, .14, .05], lo: [0, .01, .02], hi: [1.04, 1, .92], dust: 'pollenwarp' },
    romeSide:    { glow: [.5, 1.5], wet: [.755, .905, 1], mist: [.62, .42, .72, .4, .45], lo: [-.015, .012, .06], hi: [1.14, .97, .9], con: 1.28, exp: .84, dust: 'rain' },
    romeFwd:     { glow: [.45, 1.6], wet: [.6, 1, .95], road: 1, mist: [.6, .42, .7, .32, .1], lo: [-.012, .012, .055], hi: [1.16, .99, .92], con: 1.24, exp: .98, dust: 'rainwarp' },
    academySide: { glow: [.7, .8], mist: [.7, .86, 1, .14, .55], lo: [0, .015, .035], hi: [1.05, 1, .93], dust: 'motes' },
    academyFwd:  { glow: [.5, 1.4], wet: [.5, 1, .85], road: 1, mist: [.45, .65, 1, .28, .1], lo: [-.01, .014, .05], hi: [1.12, 1, .9], con: 1.18, exp: .92, dust: 'rainwarp' },
    capitalSide: { glow: [.6, 1.25], mist: [1, .55, .32, .2, .45], lo: [.015, .008, .035], hi: [1.08, .98, .88], con: 1.18, exp: .92, dust: 'embers' },
    capitalFwd:  { glow: [.48, 1.4], mist: [1, .55, .34, .18, .1], lo: [.012, .008, .035], hi: [1.1, .98, .88], con: 1.18, exp: 1, dust: 'emberwarp' },
    skiesSide:   { glow: [.88, .4], mist: [1, .84, .8, .24, .5], lo: [.01, .008, .035], hi: [1.03, .98, .93], relief: .5, dust: 'motes' },
    skiesFwd:    { glow: [.74, .8], mist: [1, .8, .55, .2, .3], lo: [.012, .008, .03], hi: [1.06, 1, .9], relief: .5, dust: 'pollenwarp' },
    earthSide:   { glow: [.58, 1.3], mist: [.45, .6, 1, .14, .7], lo: [0, .008, .03], hi: [1.02, 1, .97], con: 1.1, dust: 'space' },
    earthFwd:    { glow: [.68, 1], mist: [.4, .65, 1, .1, .4], lo: [0, .01, .03], con: 1.08, dust: 'warp' },
    starsSide:   { glow: [.58, 1.3], wet: [.86, 1, .7], mist: [.62, .4, 1, .18, .55], lo: [.008, .004, .035], hi: [1.03, .98, 1.02], con: 1.08, dust: 'space' },
    starsFwd:    { glow: [.5, 1.4], mist: [.6, .35, 1, .16, .1], lo: [.01, 0, .035], hi: [1.04, .98, 1.02], con: 1.08, exp: 1.05, dust: 'warp' },
    motherSide:  { glow: [.5, 1.5], wet: [.86, 1, .8], mist: [1, .25, .22, .2, .55], lo: [.012, .002, .03], hi: [1.06, .97, .95], con: 1.1, dust: 'redspace' },
    motherFwd:   { glow: [.55, 1.3], mist: [1, .25, .2, .16, .2], lo: [.012, .002, .028], hi: [1.06, .97, .94], con: 1.1, dust: 'redwarp' }
  }
});
