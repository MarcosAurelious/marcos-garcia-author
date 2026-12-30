/* Aurelious Fighters — a one-on-one arena fighter by Marcos Garcia. Sprites shared with The Aurelious Quest. */
(() => {
  'use strict';
  const $ = (q) => document.querySelector(q);
  const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage off */ } } };
  const img = (src) => { const i = new Image(); i.src = src; return i; };
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let calm = store.get('af-calm'); if (calm === null) calm = reduceMotion;

  const ATLAS = {"warrior":{"idle":[[0,0,38,56,20,56],[40,0,42,56,21,56],[84,0,39,55,20,55]],"walk":[[125,0,38,50,19,50],[165,0,35,48,18,48],[202,0,37,48,17,48],[241,0,55,48,27,48]],"run":[[298,0,40,49,20,49],[340,0,41,48,20,48],[383,0,39,50,18,50],[424,0,37,48,17,48]],"jump":[[463,0,45,56,22,56],[510,0,38,55,18,55],[550,0,32,51,14,51],[584,0,35,49,17,49]],"attack":[[621,0,42,63,19,63],[665,0,37,64,13,64],[704,0,47,52,26,52],[753,0,46,47,17,47]],"hurt":[[801,0,37,64,18,64],[840,0,33,52,16,52],[875,0,35,51,17,51]],"die":[[912,0,42,46,22,46],[956,0,57,32,28,32],[0,66,52,29,26,29]]},"archer":{"idle":[[54,66,46,52,21,52],[102,66,38,51,15,51],[142,66,40,51,16,51]],"walk":[[184,66,43,48,19,48],[229,66,32,48,13,48],[263,66,35,50,16,50]],"run":[[300,66,46,48,20,48],[348,66,38,48,16,48],[388,66,41,48,20,48]],"jump":[[431,66,45,53,20,53],[478,66,38,49,14,49],[518,66,29,52,13,52]],"attack":[[549,66,48,50,16,50],[599,66,37,53,13,53],[638,66,44,51,14,51]],"hurt":[[684,66,48,51,21,51],[734,66,41,48,16,48],[777,66,35,52,12,52]],"die":[[814,66,48,38,26,38],[864,66,44,24,22,24],[910,66,40,27,19,27]]},"knight":{"idle":[[952,66,34,54,16,54],[988,66,34,53,15,53],[0,122,31,53,14,53]],"walk":[[33,122,34,49,15,49],[69,122,32,49,15,49],[103,122,36,48,18,48]],"run":[[141,122,39,50,17,50],[182,122,37,49,18,49],[221,122,35,50,16,50]],"jump":[[258,122,32,52,14,52],[292,122,34,50,17,50],[328,122,28,50,11,50]],"attack":[[358,122,42,64,20,64],[402,122,20,56,12,56],[424,122,36,59,12,59],[462,122,44,57,27,57]],"hurt":[[508,122,32,50,15,50],[542,122,34,48,16,48],[578,122,48,48,18,48]],"die":[[628,122,38,41,18,41],[668,122,42,29,19,29],[712,122,43,26,19,26]]},"commander":{"idle":[[757,122,72,104,37,104],[831,122,72,105,35,105],[905,122,67,100,36,100]],"walk":[[0,229,62,93,30,93],[64,229,68,93,32,93],[134,229,66,93,33,93]],"run":[[202,229,79,93,39,93],[283,229,79,91,36,91],[364,229,81,93,40,93]],"jump":[[447,229,74,100,29,100],[523,229,85,98,36,98],[610,229,70,100,34,100]],"attack":[[682,229,84,113,44,113],[768,229,86,115,37,115],[856,229,115,118,62,118]],"hurt":[[0,349,82,109,45,109],[84,349,70,88,34,88],[156,349,67,103,31,103]],"die":[[225,349,85,86,44,86],[312,349,85,79,40,79],[399,349,84,53,40,53]]},"priestess":{"idle":[[485,349,59,60,24,60],[546,349,49,59,24,59]],"walk":[[597,349,56,55,23,55],[655,349,50,54,24,54]],"run":[[707,349,54,56,25,56],[763,349,52,54,24,54]],"jump":[[817,349,55,62,24,62],[874,349,56,59,25,59]],"attack":[[932,349,40,69,23,69],[0,460,58,71,24,71]],"hurt":[[60,460,55,58,27,58],[117,460,73,61,38,61]],"die":[[192,460,67,43,32,43],[261,460,67,56,34,56]]},"companion":{"idle":[[330,460,21,30,10,30],[353,460,22,30,11,30],[377,460,22,32,11,32]],"walk":[[401,460,20,31,9,31],[423,460,20,28,10,28],[445,460,20,30,10,30],[467,460,19,29,9,29]],"run":[[488,460,29,33,11,33],[519,460,23,32,12,32],[544,460,22,32,11,32]],"jump":[[568,460,23,32,10,32],[593,460,24,35,11,35],[619,460,22,31,10,31]],"attack":[[643,460,35,37,23,37],[680,460,29,34,15,34],[711,460,32,40,18,40]],"hurt":[[745,460,27,33,14,33],[774,460,28,32,14,32],[804,460,27,33,14,33]],"die":[[833,460,22,31,9,31]]},"fx":{"slash":[[857,460,35,48,17,24]],"heal":[[894,460,73,70,36,35]],"swirl":[[0,533,79,40,39,20]],"comet":[[81,533,63,26,31,13]],"sun":[[146,533,28,34,14,17]],"star":[[176,533,27,28,13,14]],"dust":[[205,533,27,28,13,14]]},"eagle":{"fly":[[234,533,41,41,18,20],[277,533,38,39,16,19]],"dive":[[317,533,32,44,14,22],[351,533,42,44,20,22],[395,533,48,49,25,24],[445,533,43,53,21,26]],"glide":[[490,533,53,34,25,17],[545,533,41,29,20,14],[588,533,47,31,23,15]],"hurt":[[637,533,33,27,15,13],[672,533,38,34,22,17]],"die":[[712,533,46,33,20,16],[760,533,47,25,19,12]]},"coil":{"idle":[[809,533,58,91,29,91],[869,533,61,90,32,90],[932,533,63,95,30,95]],"beam":[[0,630,59,93,29,93],[61,630,57,91,28,91],[120,630,233,90,27,90]],"arc":[[355,630,64,99,34,99],[421,630,64,99,32,99],[487,630,108,99,41,99]],"hurt":[[597,630,57,98,28,98],[656,630,56,91,28,91],[714,630,46,96,25,96]],"die":[[762,630,59,90,30,90],[823,630,85,104,37,104]]},"boss":{"idle":[[0,0,122,110,63,110],[124,0,104,106,54,106],[230,0,125,108,65,108],[357,0,116,107,58,107]],"walk":[[475,0,110,96,58,96],[587,0,65,96,30,96],[654,0,74,96,35,96],[730,0,74,96,31,96]],"run":[[806,0,95,96,48,96],[903,0,75,96,31,96],[0,112,99,96,44,96]],"slam":[[101,112,178,95,51,95]],"blast":[[281,112,264,98,43,98]],"summon":[[547,112,187,98,52,98]],"thunder":[[736,112,191,108,59,108]],"shield":[[0,222,154,108,42,108]],"hurt":[[156,222,122,110,56,110]],"die":[[280,222,144,112,46,112]]},"bfx":{"spear":[[426,222,80,48,40,24]],"orb":[[508,222,33,35,16,17]],"drone":[[543,222,33,27,16,13]],"bolt":[[578,222,60,103,30,51]],"ring":[[640,222,121,107,60,53]],"burst":[[763,222,72,66,36,33]],"smoke":[[837,222,71,68,35,34]]}};
  const EATLAS = {"minotaur":{"idle":[[0,0,57,70,29,70],[59,0,53,69,25,69]],"move":[[114,0,69,65,37,65],[185,0,85,67,50,67]],"gore":[[272,0,84,56,59,56],[358,0,107,64,81,64]],"slam":[[467,0,182,68,131,68]]},"medusa":{"idle":[[651,0,40,66,24,66],[693,0,40,66,24,66]],"move":[[735,0,40,64,24,64],[777,0,42,64,28,64],[821,0,37,64,24,64]],"gaze":[[860,0,84,67,26,67]],"serp":[[946,0,37,61,24,61]]},"chiron":{"idle":[[0,72,52,70,20,70],[54,72,59,69,26,69]],"move":[[115,72,43,70,22,70],[160,72,69,69,31,69],[231,72,49,68,19,68]],"shoot":[[282,72,60,66,22,66]]},"chariot":{"idle":[[344,72,123,66,68,33]],"move":[[469,72,143,74,79,37]],"beam":[[614,72,95,55,52,27]]},"leviathan":{"idle":[[711,72,166,92,83,92]],"emerge":[[0,166,186,116,93,116]],"tent":[[188,166,241,102,121,102]],"cannon":[[431,166,219,99,109,99]]},"colossus":{"idle":[[652,166,106,100,50,100],[760,166,103,100,54,100],[865,166,118,100,47,100]],"slam":[[0,284,114,108,60,108],[116,284,97,108,56,108],[215,284,174,108,64,108]],"throw":[[391,284,86,91,48,91],[479,284,200,98,158,98]]},"techno":{"idle":[[681,284,75,64,42,64],[758,284,60,64,24,64],[820,284,63,64,20,64]],"gaze":[[885,284,46,65,16,65],[0,394,96,68,18,68]],"sum":[[98,394,39,57,18,57],[139,394,115,60,56,60],[256,394,54,57,24,57]]},"engine":{"idle":[[312,394,117,104,64,104],[431,394,119,101,54,101],[552,394,112,97,60,97]],"charge":[[666,394,139,99,78,99],[807,394,124,112,70,112],[0,508,119,121,58,121]],"sweep":[[121,508,126,96,74,96],[249,508,163,112,104,112],[414,508,101,94,50,94]]},"pegasus":{"idle":[[517,508,87,52,44,26],[606,508,61,60,48,30],[669,508,53,56,44,28]],"dive":[[724,508,72,62,44,31],[798,508,68,75,54,37],[868,508,80,76,66,38]],"sonic":[[0,631,77,60,52,30],[79,631,46,61,50,30]]},"helios":{"idle":[[127,631,63,54,31,27],[192,631,76,62,38,31],[270,631,50,60,25,30]],"orbs":[[322,631,71,60,36,30],[395,631,86,69,43,34],[483,631,51,61,26,30]],"laser":[[536,631,40,47,20,23],[578,631,71,63,36,31],[651,631,100,70,50,35]]},"efx":{"serpent":[[753,631,38,17,19,8]],"star":[[793,631,89,16,44,8]],"flare":[[884,631,51,43,25,21]],"rock":[[937,631,38,32,19,16]],"ring":[[0,703,58,38,29,19]],"sunorb":[[60,703,70,32,35,16]],"water":[[132,703,98,41,49,20]],"beam":[[232,703,87,28,43,14]]}};
  const XATLAS = {"cerberus":{"recover":[[0,0,164,128,67,128]],"special":[[1566,0,219,110,87,110]],"attack":[[1245,242,202,98,127,98]],"idle":[[655,345,134,96,67,96]],"walk":[[1473,345,171,95,81,95]],"wind":[[0,539,144,83,79,83]]},"blackknight":{"wind":[[166,0,87,123,48,123]],"special":[[819,0,148,114,48,114]],"attack":[[967,130,128,104,46,104]],"idle":[[1906,242,68,96,34,96]],"recover":[[1936,345,78,94,30,94]],"walk":[[1074,443,87,89,44,89]]},"stormtaur":{"wind":[[255,0,113,119,80,119]],"special":[[370,0,202,116,102,116]],"attack":[[0,242,187,101,88,101]],"recover":[[1084,242,159,98,76,98]],"idle":[[0,345,125,96,62,96]],"walk":[[943,443,129,91,72,91]]},"spider":{"special":[[574,0,243,116,154,116]],"wind":[[1124,0,166,113,84,113]],"recover":[[1381,0,183,110,102,110]],"walk":[[595,242,178,99,86,99]],"idle":[[485,345,168,96,84,96]],"attack":[[424,443,215,93,94,93]]},"king":{"special":[[969,0,153,113,109,113]],"wind":[[881,130,84,105,45,105]],"idle":[[1772,242,66,96,33,96]],"recover":[[1840,242,64,96,33,96]],"walk":[[1850,345,84,94,45,94]],"attack":[[1733,443,115,85,49,85]]},"templar":{"attack":[[1292,0,87,112,41,112]],"idle":[[1703,242,67,96,33,96]],"recover":[[1160,345,75,95,35,95]],"walk":[[771,443,89,91,51,91]],"wind":[[862,443,79,91,41,91]],"special":[[1295,443,138,88,51,88]]},"pluto":{"wind":[[1787,0,121,110,61,110]],"special":[[0,130,188,110,95,110]],"recover":[[775,242,127,99,59,99]],"idle":[[791,345,94,96,47,96]],"walk":[[1646,345,112,95,59,95]],"attack":[[270,539,178,80,61,80]]},"harpy":{"wind":[[190,130,105,109,58,109]],"attack":[[1097,130,138,104,72,104]],"special":[[1626,130,198,103,98,103]],"recover":[[1449,242,128,97,60,97]],"idle":[[366,345,117,96,58,96]],"walk":[[1357,345,114,95,60,95]]},"strider":{"special":[[297,130,184,108,103,108]],"recover":[[1826,130,103,103,51,103]],"wind":[[189,242,114,101,55,101]],"attack":[[305,242,176,101,55,101]],"walk":[[1579,242,122,97,69,97]],"idle":[[962,345,90,96,45,96]]},"titan":{"attack":[[483,130,162,107,102,107]],"wind":[[647,130,118,106,90,106]],"special":[[1424,130,200,103,86,103]],"idle":[[251,345,113,96,56,96]],"walk":[[304,443,118,93,62,93]],"recover":[[1163,443,130,89,72,89]]},"charon":{"wind":[[767,130,112,106,53,106]],"special":[[1237,130,185,104,99,104]],"idle":[[1054,345,104,96,51,96]],"walk":[[1435,443,125,87,59,87]],"recover":[[146,539,122,82,63,82]],"attack":[[450,539,186,78,63,78]]},"anubis":{"wind":[[483,242,110,100,67,100]],"idle":[[127,345,122,96,61,96]],"walk":[[1237,345,118,95,57,95]],"recover":[[0,443,130,94,71,94]],"attack":[[1562,443,169,86,85,86]],"special":[[638,539,191,77,105,77]]},"galvanic":{"special":[[904,242,178,99,86,99]],"idle":[[887,345,73,96,36,96]],"recover":[[1760,345,88,95,44,95]],"attack":[[132,443,170,94,54,94]],"walk":[[641,443,128,92,56,92]],"wind":[[1850,443,100,85,48,85]]}};
  const MATLAS = {"n2":{"idle":[[241,0,92,125,48,125],[1188,0,110,117,66,116]],"walk":[[1033,146,116,109,74,109],[1692,0,107,115,66,112]],"run":[[1033,146,116,109,74,109],[1692,0,107,115,66,112]],"jump":[[0,0,118,144,76,120]],"attack":[[241,0,92,125,48,125],[561,146,178,110,70,109],[561,146,178,110,70,109],[561,146,178,110,70,109]],"special":[[561,146,178,110,70,109]],"hurt":[[1188,0,110,117,66,116]]},"n5":{"idle":[[609,0,96,124,52,124],[950,0,118,120,68,120]],"walk":[[443,146,116,113,70,113],[111,146,110,115,61,112]],"run":[[443,146,116,113,70,113],[111,146,110,115,61,112]],"jump":[[120,0,119,143,78,119]],"attack":[[609,0,96,124,52,124],[1518,0,172,116,66,116],[1518,0,172,116,66,116],[1518,0,172,116,66,116]],"special":[[1518,0,172,116,66,116]],"hurt":[[950,0,118,120,68,120]]},"n4":{"idle":[[335,0,91,125,48,125],[0,146,109,115,66,115]],"walk":[[1331,146,121,109,80,108],[331,146,110,113,68,112]],"run":[[1331,146,121,109,80,108],[331,146,110,113,68,112]],"jump":[[823,0,125,121,82,121]],"attack":[[335,0,91,125,48,125],[1454,146,180,107,68,107],[1454,146,180,107,68,107],[1454,146,180,107,68,107]],"special":[[1454,146,180,107,68,107]],"hurt":[[0,146,109,115,66,115]]},"n1":{"idle":[[428,0,85,124,46,124],[1300,0,106,116,68,116]],"walk":[[741,146,115,109,74,109],[223,146,106,113,64,112]],"run":[[741,146,115,109,74,109],[223,146,106,113,64,112]],"jump":[[707,0,114,121,74,121]],"attack":[[428,0,85,124,46,124],[858,146,173,109,68,109],[858,146,173,109,68,109],[858,146,173,109,68,109]],"special":[[858,146,173,109,68,109]],"hurt":[[1300,0,106,116,68,116]]},"n3":{"idle":[[515,0,92,124,47,124],[1408,0,108,116,63,115]],"walk":[[1801,0,119,115,73,108],[1922,0,111,115,62,113]],"run":[[1801,0,119,115,73,108],[1922,0,111,115,62,113]],"jump":[[1070,0,116,119,75,118]],"attack":[[515,0,92,124,47,124],[1151,146,178,109,69,108],[1151,146,178,109,69,108],[1151,146,178,109,69,108]],"special":[[1151,146,178,109,69,108]],"hurt":[[1408,0,108,116,63,115]]}};
  const SFX = (() => {
    let ac = null, on = store.get('af-sound') !== false;
    const ensure = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } } if (ac && ac.state === 'suspended') ac.resume(); };
    function tone(f1, f2, dur, type = 'square', vol = 0.08, when = 0) {
      if (!on || !ac) return;
      const t0 = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f1, t0); o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t0 + dur);
      g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    }
    function noise(dur, vol = 0.06, hp = 1200) {
      if (!on || !ac) return;
      const n = ac.createBufferSource(), b = ac.createBuffer(1, Math.floor(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const g = ac.createGain(); g.gain.value = vol;
      n.buffer = b; n.connect(f).connect(g).connect(ac.destination); n.start();
    }
    return {
      tone, noise, ensure, get ac() { return ac; }, get on() { return on; }, toggle() { on = !on; store.set('af-sound', on); return on; },
      jump: () => tone(300, 620, 0.14, 'square', 0.05), coin: () => { tone(880, 880, 0.06, 'square', 0.05); tone(1320, 1320, 0.12, 'square', 0.05, 0.06); },
      slash: () => noise(0.12, 0.08, 2500), hit: () => tone(220, 90, 0.15, 'sawtooth', 0.07), stomp: () => tone(500, 120, 0.12, 'square', 0.07),
      hurt: () => tone(330, 110, 0.35, 'sawtooth', 0.08), bump: () => tone(140, 90, 0.08, 'square', 0.06), zap: () => noise(0.18, 0.04, 4000),
      scroll: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.12, 'triangle', 0.07, i * 0.08)),
      power: () => [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, f * 1.01, 0.1, 'square', 0.05, i * 0.06)),
      win: () => [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.16, 'triangle', 0.08, i * 0.13)),
      boss: () => tone(90, 60, 0.6, 'sawtooth', 0.09),
    };
  })();
  const MUSIC = (() => {
    let on = store.get('af-music') !== false, ac = null, master = null, crunch = null, gtrL = null, gtrR = null, leadBus = null, noise = null, timer = null, track = null, name = '', step = 0, nextT = 0, running = false;
    const NOTE = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
    const hz = (s) => { const m = /^([A-G][#b]?)(\d)$/.exec(s); return 440 * Math.pow(2, (NOTE[m[1]] + (+m[2] + 1) * 12 - 69) / 12); };
    const seq = (str) => { const t = str.trim().split(/\s+/), out = new Array(t.length).fill(null); t.forEach((x, i) => { if (x === '-' || x === '.') return; let d = 1; while (t[i + d] === '-') d++; out[i] = { f: hz(x), d }; }); return out; };
    const ch = (s) => s.split(' ').map(hz);
    const T = {
      // Chapter I: a heroic charge in D minor (i, VI, III, VII)
      ch1: { bpm: 136, wave: 'square', leadVol: 0.065, harm: 0.03, bass: 'octave', pad: 0.03, arp: 2, arpWave: 'triangle', arpVol: 0.03,
        kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('D3 F3 A3'), ch('Bb2 D3 F3'), ch('F3 A3 C4'), ch('C3 E3 G3')],
        lead: [seq('D5 - D5 - A4 - D5 - F5 - E5 - D5 - C5 - Bb4 - D5 - F5 - Bb5 - A5 - - - F5 - - - F5 - A5 - C6 - A5 - G5 - F5 - E5 - C5 - E5 - G5 - - - F5 - E5 - C5 - - - - -'),
               seq('A5 - - - G5 - F5 - G5 - A5 - - - D5 - F5 - - - E5 - D5 - E5 - F5 - - - Bb4 - C5 - F5 - A5 - C6 - Bb5 - A5 - G5 - F5 - G5 - - - A5 - - - C6 - - - A5 - G5 -')] },
      // Chapter II: the laboratory, an electric dance in E Phrygian dominant
      ch2: { bpm: 140, wave: 'square', leadVol: 0.055, harm: 0.025, bass: 'octave', arp: 1, arpWave: 'square', arpVol: 0.026,
        kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('E3 G#3 B3'), ch('F3 A3 C4'), ch('E3 G#3 B3'), ch('D3 F3 A3')],
        lead: [seq('E5 - E5 - G#5 - B5 - A5 - G#5 - F5 - E5 - F5 - A5 - C6 - A5 - G#5 - - - E5 - - - E5 - G#5 - B5 - E6 - D6 - C6 - B5 - A5 - F5 - E5 - D5 - F5 - E5 - - - - - - -'),
               seq('B5 - - - A5 - G#5 - A5 - B5 - - - E5 - C6 - - - B5 - A5 - B5 - C6 - - - F5 - G#5 - B5 - E6 - B5 - G#5 - B5 - E6 - F6 - E6 - D6 - C6 - B5 - A5 - G#5 - F5 - E5 -')] },
      // Chapter III: the cosmos, soaring and bright in A minor (i, VI, III, VII)
      ch3: { bpm: 128, wave: 'triangle', leadVol: 0.085, harm: 0.035, bass: 'octave', pad: 0.04, arp: 1, arpWave: 'sine', arpVol: 0.03,
        kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('A2 C3 E3'), ch('F2 A2 C3'), ch('C3 E3 G3'), ch('G2 B2 D3')],
        lead: [seq('E5 - A5 - C6 - B5 - A5 - - - E5 - G5 - F5 - - - E5 - C5 - A4 - C5 - - - - - G5 - C6 - E6 - D6 - C6 - - - G5 - E5 - D5 - G5 - B5 - A5 - G5 - - - - - - -'),
               seq('A5 - - - C6 - - - B5 - A5 - G5 - E5 - F5 - A5 - C6 - A5 - F5 - - - C5 - - - E5 - G5 - C6 - G5 - E6 - - - D6 - C6 - B5 - - - D6 - - - G5 - A5 - B5 - D6 -')] },
      // Chapter VI: storm over the hills, driving G minor
      ch4: { bpm: 144, wave: 'square', leadVol: 0.06, harm: 0.028, bass: 'octave', pad: 0.025, arp: 2, arpWave: 'triangle', arpVol: 0.03,
        kick: [0, 4, 8, 10, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('G2 Bb2 D3'), ch('Eb3 G3 Bb3'), ch('Bb2 D3 F3'), ch('F3 A3 C4')],
        lead: [seq('G5 - Bb5 - D6 - Bb5 - G5 - - - D5 - G5 - Eb5 - G5 - Bb5 - G5 - Eb5 - - - Bb4 - Eb5 - D5 - F5 - Bb5 - A5 - G5 - F5 - D5 - F5 - C5 - F5 - A5 - C6 - A5 - - - - - - -'),
               seq('D6 - - - C6 - Bb5 - A5 - G5 - - - D5 - Eb6 - - - D6 - C6 - Bb5 - G5 - - - Eb5 - F5 - Bb5 - D6 - F6 - D6 - Bb5 - F5 - D5 - F5 - A5 - C6 - F6 - E6 - C6 - A5 - F5 -')] },
      // Chapter VII: the Underworld gate, dark and pounding E minor
      ch5: { bpm: 132, wave: 'sawtooth', leadVol: 0.05, harm: 0.03, bass: 'gallop', pad: 0.035, arp: 2, arpWave: 'square', arpVol: 0.022,
        kick: [0, 4, 6, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('E3 G3 B3'), ch('C3 E3 G3'), ch('D3 F#3 A3'), ch('B2 D#3 F#3')],
        lead: [seq('E5 - - - B4 - E5 - G5 - F#5 - E5 - D#5 - E5 - G5 - C6 - B5 - A5 - G5 - E5 - - - D5 - F#5 - A5 - D6 - C6 - A5 - F#5 - A5 - B4 - D#5 - F#5 - B5 - A5 - F#5 - D#5 - B4 -'),
               seq('B5 - - - A5 - G5 - F#5 - G5 - A5 - B5 - C6 - - - B5 - A5 - G5 - E5 - G5 - C6 - D6 - - - C6 - B5 - A5 - F#5 - D5 - F#5 - D#6 - - - B5 - - - F#5 - - - D#5 - - -')] },
      // Chapter VIII: the Kingdom of Pluto, haunting B minor with a big pad
      ch6: { bpm: 126, wave: 'triangle', leadVol: 0.085, harm: 0.03, bass: 'octave', pad: 0.045, arp: 1, arpWave: 'sine', arpVol: 0.03,
        kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('B2 D3 F#3'), ch('G2 B2 D3'), ch('D3 F#3 A3'), ch('A2 C#3 E3')],
        lead: [seq('F#5 - B5 - D6 - C#6 - B5 - - - F#5 - - - G5 - B5 - D6 - B5 - G5 - - - D5 - - - A5 - F#5 - D5 - F#5 - A5 - D6 - F#6 - D6 - E6 - C#6 - A5 - E5 - A5 - C#6 - E6 - - -'),
               seq('D6 - - - C#6 - B5 - C#6 - D6 - F#6 - - - G6 - - - F#6 - E6 - D6 - B5 - G5 - - - F#6 - - - E6 - D6 - A5 - F#5 - A5 - D6 - E6 - - - C#6 - A5 - E5 - - - A5 - - -')] },
      // Chapter IX: the Galvanic Forge, fast hammering F# minor
      ch7: { bpm: 150, wave: 'square', leadVol: 0.055, harm: 0.026, bass: 'gallop', arp: 1, arpWave: 'square', arpVol: 0.024,
        kick: [0, 4, 8, 12, 14], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: true, fill: true,
        chords: [ch('F#3 A3 C#4'), ch('D3 F#3 A3'), ch('E3 G#3 B3'), ch('C#3 F3 G#3')],
        lead: [seq('F#5 F#5 - F#5 A5 - C#6 - F#5 F#5 - F#5 E5 - C#5 - D5 D5 - D5 F#5 - A5 - D6 - C#6 - A5 - F#5 - E5 E5 - E5 G#5 - B5 - E6 - D6 - B5 - G#5 - C#5 - F5 - G#5 - C#6 - B5 - G#5 - F5 - C#5 -'),
               seq('C#6 - - - B5 - A5 - G#5 - A5 - B5 - C#6 - D6 - - - C#6 - B5 - A5 - F#5 - A5 - D6 - E6 - - - D6 - C#6 - B5 - G#5 - B5 - E6 - F6 - - - C#6 - - - G#5 - - - F5 - - -')] },
      // Chapter X: the Edge of Eternity, a heroic finale in D major
      ch8: { bpm: 138, wave: 'square', leadVol: 0.06, harm: 0.03, bass: 'octave', pad: 0.04, arp: 2, arpWave: 'triangle', arpVol: 0.03,
        kick: [0, 4, 8, 12], snare: [4, 12], hat: [2, 6, 10, 14], tick: true, fill: true,
        chords: [ch('D3 F#3 A3'), ch('A2 C#3 E3'), ch('B2 D3 F#3'), ch('G2 B2 D3')],
        lead: [seq('D5 - F#5 - A5 - D6 - - - A5 - F#5 - A5 - C#6 - - - A5 - E5 - A5 - C#6 - E6 - - - D6 - - - B5 - F#5 - B5 - D6 - F#6 - - - G6 - F#6 - E6 - D6 - B5 - D6 - E6 - - -'),
               seq('F#6 - - - E6 - D6 - E6 - F#6 - A6 - - - E6 - - - C#6 - A5 - C#6 - E6 - A6 - - - F#6 - - - D6 - B5 - D6 - F#6 - B6 - - - G6 - - - F#6 - E6 - D6 - E6 - F#6 - G6 -')] },
      // The knights' gauntlet: a galloping A minor battle theme
      knights: { bpm: 172, wave: 'sawtooth', leadVol: 0.045, harm: 0.022, bass: 'gallop', pad: 0.02, arp: 2, arpWave: 'square', arpVol: 0.022,
        kick: [0, 3, 4, 8, 11, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: true, fill: true,
        chords: [ch('A2 C3 E3'), ch('F2 A2 C3'), ch('G2 B2 D3'), ch('E3 G#3 B3')],
        lead: [seq('A5 - C6 - E6 - C6 - A5 - E5 - A5 - B5 - C6 - A5 - F5 - A5 - C6 - - - D6 - - - B5 - G5 - D5 - G5 - B5 - D6 - G6 - - - G#5 - E5 - B4 - E5 - G#5 - B5 - E6 - - -'),
               seq('E6 - - - D6 - C6 - B5 - - - A5 - - - F6 - - - E6 - D6 - C6 - - - A5 - - - G6 - - - F6 - E6 - D6 - - - B5 - - - G#6 - - - E6 - - - B5 - - - G#5 - - -')] },
      // Riot: the punk track from the music-video teaser (E, E, A, G power chords at 168 BPM), now the boss-battle theme
      riot: { bpm: 168, wave: 'square', leadVol: 0, harm: 0, bass: 'octave', pad: 0, arp: 0, power: 0.05, dist: true, chug: 'o.o.o.o.o.o.o.o.', crash: true,
        kick: [0, 4, 8, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('E2 B2 E3'), ch('E2 B2 E3'), ch('A2 E3 A3'), ch('G2 D3 G3')],
        lead: [seq('- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -')] },
      // Legion Riot: fast E punk, distorted power chords and a shout-along hook
      legion: { bpm: 180, wave: 'square', leadVol: 0.05, harm: 0.02, bass: 'octave', pad: 0, arp: 0, power: 0.045, dist: true, chug: 'o.o.o.o.o.o.o.o.', crash: true,
        kick: [0, 4, 8, 10, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('E2 B2 E3'), ch('C3 G3 C4'), ch('G2 D3 G3'), ch('D3 A3 D4')],
        lead: [seq('E5 - - - E5 - G5 - - - E5 - D5 - B4 - C5 - - - C5 - E5 - - - G5 - E5 - C5 - D5 - - - B4 - D5 - G5 - - - F#5 - G5 - A5 - - - - - F#5 - D5 - - - - - - -'),
               seq('B5 - B5 - B5 - A5 - G5 - - - E5 - - - G5 - G5 - G5 - E5 - C5 - - - E5 - - - D6 - - - B5 - G5 - D5 - G5 - B5 - D6 - C6 - - - B5 - - - A5 - - - F#5 - - -')] },
      // Colosseum Crash: A punk, the crowd's chant on top
      arena: { bpm: 176, wave: 'square', leadVol: 0.05, harm: 0.02, bass: 'octave', pad: 0, arp: 0, power: 0.045, dist: true, chug: 'O...o.o.O...o.o.', crash: true,
        kick: [0, 3, 8, 11], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('A2 E3 A3'), ch('F2 C3 F3'), ch('C3 G3 C4'), ch('G2 D3 G3')],
        lead: [seq('A5 - A5 - C6 - A5 - E5 - - - A5 - C6 - C6 - - - A5 - F5 - - - A5 - C6 - A5 - G5 - - - E5 - G5 - C6 - - - E6 - D6 - D6 - - - B5 - - - G5 - - - - - - -'),
               seq('E6 - - - E6 - D6 - C6 - - - A5 - - - F6 - - - E6 - C6 - A5 - - - F5 - - - E6 - D6 - C6 - G5 - E6 - D6 - C6 - G5 - B5 - - - D6 - - - G6 - - - - - - -')] },
      // Gladiator Stomp: heavy D minor rock with a swinging kick
      stomp: { bpm: 150, wave: 'sawtooth', leadVol: 0.045, harm: 0.02, bass: 'octave', pad: 0, arp: 0, power: 0.05, dist: true, chug: 'O...x.x.O.x.x.x.', crash: true,
        kick: [0, 3, 8, 11], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('D2 A2 D3'), ch('Bb2 F3 Bb3'), ch('C3 G3 C4'), ch('A2 E3 A3')],
        lead: [seq('D5 - - - F5 - - - A5 - G5 - F5 - E5 - D5 - - - - - - - Bb4 - D5 - F5 - - - E5 - - - G5 - - - C6 - Bb5 - G5 - E5 - C#5 - - - E5 - - - A5 - - - - - - -'),
               seq('A5 - - - A5 - G5 - F5 - - - D5 - F5 - Bb5 - - - A5 - F5 - D5 - - - - - - - C6 - - - Bb5 - G5 - E5 - G5 - C6 - E6 - E6 - - - C#6 - - - A5 - - - E5 - - -')] },
      // Hellfire Thrash: the Hades finale, E minor at full gallop
      hellfire: { bpm: 192, wave: 'sawtooth', leadVol: 0.042, harm: 0.02, bass: 'gallop', pad: 0, arp: 0, power: 0.045, dist: true, chug: 'xxxxO.xxxxxxO.xx', crash: true,
        kick: [0, 3, 4, 8, 11, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('E2 B2 E3'), ch('G2 D3 G3'), ch('A2 E3 A3'), ch('B2 F#3 B3')],
        lead: [seq('E5 - G5 - B5 - E6 - D6 - B5 - G5 - B5 - D6 - - - B5 - G5 - D5 - G5 - B5 - D6 - E6 - - - C#6 - A5 - E5 - A5 - C#6 - E6 - D#6 - - - B5 - - - F#5 - - - D#5 - - -'),
               seq('B5 - - - - - G5 - E5 - - - - - - - G5 - - - B5 - - - D6 - - - G6 - - - A5 - - - C#6 - - - E6 - - - A6 - - - F#6 - - - D#6 - - - B5 - - - F#5 - - -')] },
      // Gods of the Machine: mid-tempo hard-rock anthem in G (the select-screen theme)
      machine: { bpm: 140, wave: 'sawtooth', leadVol: 0.045, harm: 0.02, bass: 'octave', pad: 0, arp: 0, power: 0.045, dist: true, chug: 'O.....x.O...x.x.', crash: true,
        kick: [0, 8, 10], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('G2 D3 G3'), ch('D3 A3 D4'), ch('E2 B2 E3'), ch('C3 G3 C4')],
        lead: [seq('G5 - - - B5 - D6 - - - B5 - G5 - - - F#5 - - - A5 - D6 - - - A5 - F#5 - - - E5 - - - G5 - B5 - - - E6 - D6 - B5 - C6 - - - - - B5 - A5 - - - G5 - - -'),
               seq('D6 - D6 - D6 - B5 - G5 - - - D6 - - - D6 - D6 - E6 - F#6 - A6 - - - F#6 - - - G6 - - - F#6 - E6 - B5 - - - E6 - - - E6 - - - D6 - C6 - B5 - - - G5 - - -')] },
      // Sack of Rome: 200 BPM d-beat punk in A
      sack: { bpm: 200, wave: 'square', leadVol: 0.048, harm: 0.02, bass: 'octave', pad: 0, arp: 0, power: 0.045, dist: true, chug: 'o.o.o.o.o.o.o.o.', crash: true,
        kick: [0, 3, 8, 11], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: false, fill: true,
        chords: [ch('A2 E3 A3'), ch('F#2 C#3 F#3'), ch('D3 A3 D4'), ch('E2 B2 E3')],
        lead: [seq('A5 - - - C#6 - E6 - - - C#6 - A5 - E5 - F#5 - - - A5 - C#6 - - - A5 - F#5 - C#5 - D5 - F#5 - A5 - D6 - F#6 - - - E6 - D6 - E6 - - - - - - - B5 - G#5 - E5 - - -'),
               seq('E6 - E6 - E6 - - - C#6 - - - A5 - - - C#6 - C#6 - C#6 - - - A5 - - - F#5 - - - A5 - - - D6 - - - F#6 - - - A6 - - - G#6 - - - E6 - - - B5 - - - G#5 - - -')] },
      // Bosses: fast and furious C minor
      boss: { bpm: 166, wave: 'sawtooth', leadVol: 0.045, harm: 0.022, bass: 'gallop', pad: 0, arp: 2, arpWave: 'square', arpVol: 0.022,
        kick: [0, 3, 4, 8, 11, 12], snare: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], tick: true, fill: true,
        chords: [ch('C3 Eb3 G3'), ch('Ab2 C3 Eb3'), ch('Bb2 D3 F3'), ch('G2 B2 D3')],
        lead: [seq('C5 - Eb5 - G5 - Eb5 - C5 - G4 - C5 - D5 - Eb5 - C5 - Ab4 - C5 - Eb5 - - - F5 - G5 - F5 - D5 - Bb4 - D5 - F5 - - - Eb5 - D5 - D5 - B4 - G4 - B4 - D5 - - - - - - -'),
               seq('G5 - - - F5 - Eb5 - D5 - - - C5 - - - Ab5 - - - G5 - F5 - Eb5 - - - C5 - - - Bb5 - - - Ab5 - G5 - F5 - - - D5 - - - B5 - - - G5 - - - D5 - - - B4 - - -')] },
    };
    Object.values(T).forEach((t) => t.lead.forEach((l) => { if (l.length !== 64) console.warn('music pattern length', l.length); }));
    function init() {
      if (ac) return true; ac = SFX.ac; if (!ac) return false;
      master = ac.createGain(); master.gain.value = 0;
      const glue = ac.createDynamicsCompressor(); glue.threshold.value = -16; glue.knee.value = 8; glue.ratio.value = 4; glue.attack.value = 0.004; glue.release.value = 0.16;   // band glue, like a rock mix bus
      const make = ac.createGain(); make.gain.value = 0.8; master.connect(glue).connect(make).connect(ac.destination);
      // guitar crunch: power chords run through a soft-clip waveshaper, then a cabinet-style lowpass
      const amp = (drive, tone, level, pan) => {   // one guitar rig: soft-clip amp, mid-scooped cabinet, panned
        const sh = ac.createWaveShaper(), cv = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = i / 1023.5 - 1; cv[i] = Math.tanh(x * drive) * 0.62; } sh.curve = cv; sh.oversample = '4x';
        const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 70;
        const mid = ac.createBiquadFilter(); mid.type = 'peaking'; mid.frequency.value = 700; mid.Q.value = 0.8; mid.gain.value = -4;
        const pres = ac.createBiquadFilter(); pres.type = 'peaking'; pres.frequency.value = 2400; pres.Q.value = 1; pres.gain.value = 3;
        const cab = ac.createBiquadFilter(); cab.type = 'lowpass'; cab.frequency.value = tone; cab.Q.value = 0.9;
        const g = ac.createGain(); g.gain.value = level; let out = sh.connect(hp).connect(mid).connect(pres).connect(cab).connect(g);
        if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; out = out.connect(p); } out.connect(master); return sh; };
      crunch = amp(6, 3200, 0.55, 0); gtrL = amp(9, 3600, 0.55, -0.7); gtrR = amp(9, 3400, 0.55, 0.7); leadBus = amp(14, 4200, 0.34, 0.08);
      noise = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      return true;
    }
    function env(g, t, a, peak, hold, rel) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); }
    function voice(f, t, dur, wave, vol, cutoff, a = 0.01, rel = 0.08, dest = master) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = wave; o.frequency.setValueAtTime(f, t);
      let out = o; if (cutoff) { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff; o.connect(lp); out = lp; }
      out.connect(g); g.connect(dest); env(g, t, a, vol, Math.max(0.01, dur - a), rel); o.start(t); o.stop(t + dur + rel + 0.05);
    }
    function lead(f, t, dur, vol) {   // distorted lead guitar: saw through the lead amp, vibrato that blooms on long notes
      const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f * 0.985, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.03);
      lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(dur > 0.25 ? f * 0.012 : 0, t + Math.min(dur, 0.35)); lfo.connect(lg).connect(o.frequency);
      o.connect(g); g.connect(leadBus); env(g, t, 0.006, vol, Math.max(0.01, dur - 0.006), 0.09); o.start(t); o.stop(t + dur + 0.15); lfo.start(t); lfo.stop(t + dur + 0.15);
    }
    function strum(root, t, dur, vol, muted) {   // a power chord on two double-tracked guitars; palm mutes are short and dark
      [[gtrL, 1], [gtrR, 1.0045]].forEach(([bus, dt], k) => [1, 1.5, 2].forEach((r, j) => voice(root * r * dt, t + k * 0.004 + j * 0.003, dur, 'sawtooth', vol * (j === 2 ? 0.7 : 1), muted ? 650 : 0, 0.002, muted ? 0.03 : 0.07, bus)));
    }
    function drum(kind, t, v = 1) {
      if (kind === 't') { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(v, t); o.frequency.exponentialRampToValueAtTime(v * 0.55, t + 0.18); g.gain.setValueAtTime(0.4, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22); o.connect(g).connect(master); o.start(t); o.stop(t + 0.24); return; }
      if (kind === 'k') { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12); g.gain.setValueAtTime(0.55, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g).connect(master); o.start(t); o.stop(t + 0.18); return; }
      const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = noise;
      const P = { s: [1500, 0.12, 0.17, 'highpass'], h: [8000, 0.03, 0.035, 'highpass'], o: [6500, 0.09, 0.05, 'highpass'], c: [5000, 0.28, 0.07, 'highpass'] }[kind];
      f.type = P[3]; f.frequency.value = P[0]; g.gain.setValueAtTime(P[2] * v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + P[1]);
      n.connect(f).connect(g).connect(master); n.start(t); n.stop(t + P[1] + 0.02);
      if (kind === 's') { const o = ac.createOscillator(), g2 = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.06); g2.gain.setValueAtTime(0.08 * v, t); g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); o.connect(g2).connect(master); o.start(t); o.stop(t + 0.1); }
    }
    function schedule(s, t) {
      const tr = track, sd = 60 / tr.bpm / 4, len = tr.lead[0].length, i = s % len, sec = Math.floor(s / len) % tr.lead.length, bar = Math.floor(i / 16), b = i % 16, c = tr.chords[bar % tr.chords.length];
      const n = tr.lead[sec][i];
      if (n && tr.dist && tr.leadVol) lead(n.f, t, n.d * sd * 0.92, tr.leadVol * 1.5);
      else if (n) { const cut = tr.wave === 'sawtooth' ? 2600 : tr.wave === 'square' ? 3400 : 0; voice(n.f, t, n.d * sd * 0.9, tr.wave, tr.leadVol, cut, 0.008, 0.1); if (tr.harm) voice(n.f / 2, t, n.d * sd * 0.9, 'square', tr.harm, 1600, 0.008, 0.1); }
      const root = c[0] / 2;
      if (tr.chug) { const pc = tr.chug[b]; if (pc !== '.') { let d = 1; while (b + d < 16 && tr.chug[b + d] === '.') d++; strum(c[0], t, pc === 'O' ? sd * d * 0.95 : pc === 'o' ? sd * Math.min(d, 2) * 0.8 : sd * 0.55, tr.power * (pc === 'x' ? 1.5 : 1.25), pc === 'x'); } }
      else if (tr.power && b % 2 === 0) { if (tr.dist) [1, 1.5, 2, 1.006, 0.996].forEach((r) => voice(c[0] * r, t, sd * 1.8, 'sawtooth', tr.power * 2.2, 0, 0.003, 0.04, crunch)); else [1, 1.5, 2, 1.004].forEach((r) => voice(c[0] * r, t, sd * 1.9, 'square', tr.power, 2200, 0.004, 0.05)); }
      if (tr.bass === 'octave' && b % 2 === 0) voice((b / 2) % 2 ? root * 2 : root, t, sd * 0.85, 'sawtooth', 0.085, 900, 0.005, 0.05);
      if (tr.bass === 'gallop' && (b % 4 !== 1)) voice(b % 4 === 0 ? root : root * 2, t, sd * 0.8, 'sawtooth', 0.085, 1000, 0.004, 0.04);
      if (tr.pad && b === 0) c.forEach((f) => { voice(f * 2, t, sd * 15, 'sawtooth', tr.pad / 2, 1300, 0.08, 0.4); voice(f * 2 * 1.007, t, sd * 15, 'sawtooth', tr.pad / 2, 1300, 0.08, 0.4); });
      if (tr.arp && b % tr.arp === 0) { const k = (b / tr.arp) % 4, tones = [c[0], c[1], c[2], c[1]]; voice(tones[k] * 4, t, sd * tr.arp * 0.55, tr.arpWave, tr.arpVol, 0, 0.004, 0.12); }
      const filling = tr.fill && bar % 4 === 3 && sec === tr.lead.length - 1 && b >= 12;
      if (tr.kick.includes(b)) drum('k', t);
      if (filling && tr.dist) drum('t', t, [210, 170, 135, 105][b - 12]);
      else if (filling) drum('s', t, 0.55 + (b - 12) * 0.15);
      else if (tr.snare.includes(b)) drum('s', t);
      if (tr.hat.includes(b)) drum('o', t);
      if (tr.tick) drum('h', t, b % 2 ? 0.5 : 0.8);
      if ((bar === 0 && b === 0 && sec === 0) || (tr.crash && b === 0 && bar % 4 === 0)) drum('c', t);
    }
    // Marcos's own recordings: decoded once, looped sample-accurately (the loop points sit on the downbeat; a one-beat crossfade is baked into the file)
    const SONGS = {
      acta: { src: 'music/acta-non-verba.mp3?v=2', loopStart: 31.37, loopEnd: 95.3738, vol: 1.0 },   // Acta Non Verba (instrumental): intro plays once, then 0:31-1:35 loops
      ego: { src: 'music/ego-death.mp3?v=2', loopStart: 16.625, loopEnd: 66.2807, vol: 1.0 },           // Ego Death (instrumental): 0:16-1:06 loops
    };
    const songBuf = {}; let songSrc = null, songGain = null, songPos = 0, songAt = 0, songName = '';
    function songLoad(n) { const S = SONGS[n]; if (!songBuf[n]) songBuf[n] = fetch(S.src).then((r) => r.arrayBuffer()).then((ab) => new Promise((res, rej) => ac.decodeAudioData(ab, res, rej))).catch(() => { delete songBuf[n]; return null; }); return songBuf[n]; }
    function songWhere() { const S = SONGS[songName]; let p = songPos + (ac.currentTime - songAt); if (S && p > S.loopEnd) p = S.loopStart + (p - S.loopStart) % (S.loopEnd - S.loopStart); return p; }
    function songHalt(keep) { if (songSrc) { if (keep) songPos = songWhere(); const s0 = songSrc; songGain.gain.cancelScheduledValues(ac.currentTime); songGain.gain.setTargetAtTime(0, ac.currentTime, 0.06); setTimeout(() => { try { s0.stop(); } catch { /* already stopped */ } }, 300); songSrc = null; } if (!keep) songPos = 0; }
    function songStart() {
      if (!on || !init()) return; const n = name, S = SONGS[n]; if (!S) return;
      if (!songGain) { songGain = ac.createGain(); songGain.gain.value = 0; songGain.connect(ac.destination); }
      songLoad(n).then((buf) => {
        if (!buf || name !== n || !on || songSrc || paused) return;
        const src = ac.createBufferSource(); src.buffer = buf; src.loop = true; src.loopStart = S.loopStart; src.loopEnd = S.loopEnd; src.connect(songGain);
        const t = ac.currentTime + 0.05; src.start(t, songPos); songAt = t; songName = n; songSrc = src;
        songGain.gain.cancelScheduledValues(ac.currentTime); songGain.gain.setValueAtTime(0.0001, ac.currentTime); songGain.gain.setTargetAtTime(S.vol, t, 0.08);
      });
    }
    let paused = false;
    function tick() { if (!running || !track) return; while (nextT < ac.currentTime + 0.15) { schedule(step, nextT); nextT += 60 / track.bpm / 4; step++; } }
    function start() { if (!on || !track || !init()) return; running = true; clearInterval(timer); nextT = Math.max(nextT, ac.currentTime + 0.05); timer = setInterval(tick, 25);
      master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(['boss', 'knights', 'riot', 'legion', 'arena', 'stomp', 'hellfire', 'machine', 'sack'].includes(name) ? 0.36 : 0.32, ac.currentTime, 0.25); }
    function halt(fade = 0.15) { running = false; clearInterval(timer); if (master) { master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(0, ac.currentTime, fade); } }
    return {
      get on() { return on; },
      play(n) {
        paused = false;
        if (SONGS[n]) { if (name === n && songSrc) return; halt(0.2); songHalt(false); name = n; track = null; songStart(); return; }
        if (name === n && running) return; songHalt(false); name = n; track = T[n]; step = 0; if (ac) nextT = ac.currentTime + 0.3; start();
      },
      pause() { paused = true; halt(0.08); if (ac) songHalt(true); },
      resume() { paused = false; if (SONGS[name]) songStart(); else if (track) { if (ac) nextT = ac.currentTime + 0.1; start(); } },
      stop() { halt(0.4); if (ac) songHalt(false); name = ''; },
      toggle() { on = !on; store.set('af-music', on); if (on) this.resume(); else { halt(0.1); if (ac) songHalt(true); } return on; },
    };
  })();


  /* ================= fighter sounds: every legend sounds different ================= */
  const VOICE = {
    marcus: { hit: () => { SFX.noise(0.08, 0.07, 3500); SFX.tone(900, 400, 0.08, 'square', 0.04); }, sp: () => { SFX.tone(300, 1400, 0.3, 'sawtooth', 0.05); SFX.noise(0.35, 0.05, 2500); } },
    mars: { hit: () => { SFX.tone(1400, 1300, 0.12, 'square', 0.05); SFX.noise(0.06, 0.06, 4000); }, sp: () => { SFX.noise(0.3, 0.08, 900); SFX.tone(200, 90, 0.3, 'sawtooth', 0.07); } },
    colossus: { hit: () => { SFX.noise(0.25, 0.09, 200); SFX.tone(110, 45, 0.3, 'sawtooth', 0.08); }, sp: () => { SFX.noise(0.7, 0.12, 120); SFX.tone(80, 30, 0.8, 'sawtooth', 0.1); SFX.noise(0.12, 0.08, 5000); } },
    medusa: { hit: () => SFX.noise(0.22, 0.07, 6000), sp: () => { SFX.noise(0.5, 0.06, 7000); SFX.tone(600, 300, 0.5, 'triangle', 0.05); SFX.tone(640, 280, 0.5, 'triangle', 0.04); } },
    minotaur: { hit: () => SFX.tone(140, 60, 0.22, 'sawtooth', 0.09), sp: () => { SFX.tone(160, 50, 0.5, 'sawtooth', 0.1); SFX.noise(0.5, 0.08, 150); } },
    vulcan: { hit: () => { SFX.tone(1250, 1200, 0.25, 'triangle', 0.08); SFX.tone(1870, 1850, 0.2, 'triangle', 0.05); }, sp: () => { SFX.noise(0.6, 0.11, 100); SFX.tone(70, 35, 0.6, 'sawtooth', 0.1); } },
    chiron: { hit: () => SFX.tone(700, 260, 0.12, 'triangle', 0.08), sp: () => [880, 1100, 1320, 1760].forEach((f, i) => SFX.tone(f, f, 0.12, 'triangle', 0.06, i * 0.06)) },
    diana: { hit: () => { SFX.tone(820, 300, 0.1, 'triangle', 0.08); SFX.noise(0.05, 0.05, 5000); }, sp: () => { SFX.tone(400, 2200, 0.18, 'sine', 0.07); SFX.noise(0.2, 0.05, 6000); } },
    cerberus: { hit: () => { SFX.tone(95, 70, 0.25, 'sawtooth', 0.09); SFX.noise(0.18, 0.06, 300); }, sp: () => { SFX.tone(120, 60, 0.7, 'sawtooth', 0.11); SFX.tone(180, 90, 0.7, 'sawtooth', 0.07); SFX.noise(0.6, 0.08, 400); } },
    pegasus: { hit: () => SFX.tone(900, 1400, 0.1, 'square', 0.05), sp: () => { SFX.tone(700, 1500, 0.15, 'square', 0.05); SFX.tone(1500, 600, 0.25, 'square', 0.05, 0.15); SFX.noise(0.4, 0.05, 1500); } },
    helios: { hit: () => SFX.tone(1200, 1700, 0.12, 'sine', 0.07), sp: () => { SFX.tone(200, 1200, 0.5, 'sawtooth', 0.07); SFX.tone(1600, 1600, 0.4, 'sine', 0.04); } },
    neptune: { hit: () => SFX.noise(0.18, 0.09, 600), sp: () => { SFX.noise(0.9, 0.12, 300); SFX.tone(90, 60, 0.8, 'sine', 0.08); } },
    hades: { hit: () => SFX.tone(320, 140, 0.25, 'sine', 0.09), sp: () => { SFX.tone(60, 30, 0.9, 'sawtooth', 0.11); [220, 207, 196].forEach((f, i) => SFX.tone(f, f * 0.7, 0.5, 'sine', 0.05, i * 0.12)); } },
  };
  /* ---- fighter voices: a small formant synthesizer (a glottal buzz shaped by vowel resonances), so every legend yells in their own voice ---- */
  const VOWEL = { a: [730, 1090, 2440], o: [570, 840, 2410], e: [530, 1840, 2480], i: [300, 2200, 3000], u: [330, 870, 2240] };
  // f0: pitch · fs: formant size (lower = bigger body) · rasp: growl · hiss/ring/echo: character colour · kind: how the lines are voiced
  const VOX = {
    marcus: { f0: 128, fs: 1, rasp: 0.15 }, mars: { f0: 98, fs: 0.9, rasp: 0.45 }, colossus: { f0: 72, fs: 0.78, rasp: 0.3, ring: 0.5 }, medusa: { f0: 235, fs: 1.18, rasp: 0.1, hiss: 0.6 },
    minotaur: { f0: 70, fs: 0.8, rasp: 0.85, kind: 'beast' }, vulcan: { f0: 88, fs: 0.86, rasp: 0.55 }, chiron: { f0: 142, fs: 1, rasp: 0.12 }, diana: { f0: 265, fs: 1.2, rasp: 0.05 },
    cerberus: { f0: 190, fs: 0.95, rasp: 0.7, kind: 'hound' }, pegasus: { f0: 520, fs: 1.45, rasp: 0.1, kind: 'horse' }, helios: { f0: 180, fs: 1.05, rasp: 0, kind: 'machine', ring: 0.8 },
    neptune: { f0: 82, fs: 0.82, rasp: 0.6, hiss: 0.8, kind: 'beast' }, hades: { f0: 66, fs: 0.76, rasp: 0.5, echo: 0.45 },
  };
  const LINES = {   // [vowel, seconds, pitch start, pitch peak, pitch end, loudness] per syllable: short, rising, chopped off hard, like a kiai
    atk: [['a', 0.13, 1.2, 1.45, 1.35, 1.1]],                                             // "HAH!"
    jab: [['u', 0.065, 1.25, 1.35, 1.3, 0.7]],                                            // "HUP"
    sp: [['i', 0.055, 1.3, 1.4, 1.4, 0.85], ['a', 0.2, 1.4, 1.7, 1.5, 1.2]],              // "HI-YAH!"
    sup: [['o', 0.07, 1.15, 1.25, 1.25, 0.9], ['a', 0.42, 1.35, 1.8, 1.6, 1.3]],          // "RAAAH!" climbing
    hurt: [['u', 0.075, 1.3, 1.35, 1.15, 0.8]],                                           // a clipped "UGH"
    ko: [['a', 0.38, 1.7, 1.75, 1.25, 1.2]],                                              // a short, defiant cry
    win: [['a', 0.1, 1.35, 1.45, 1.45, 1], ['a', 0.1, 1.45, 1.55, 1.55, 1.05], ['a', 0.3, 1.55, 1.8, 1.7, 1.25]],   // "HA! HA! HAAH!"
  };
  const vLast = {};
  function speak(ch, line) {
    const ac = SFX.ac, V = VOX[ch.id]; if (!SFX.on || !ac || !V || !LINES[line]) return false;
    const now = ac.currentTime; if ((line === 'atk' || line === 'jab' || line === 'hurt') && vLast[ch.id] > now - 0.22) return true; vLast[ch.id] = now;
    const out = ac.createGain(); out.gain.value = 1.4; out.connect(ac.destination);
    if (V.echo) { const d = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); d.delayTime.value = 0.16; fb.gain.value = V.echo * 0.6; wet.gain.value = V.echo; out.connect(d); d.connect(fb).connect(d); d.connect(wet).connect(ac.destination); }
    let t = now + 0.005, kind = V.kind || 'human', syl = LINES[line];
    if (kind === 'hound' && (line === 'atk' || line === 'sp' || line === 'sup' || line === 'win')) syl = [0, 1, 2].map(() => ['a', 0.11, 1.3, 1.4, 0.8, 0.9]);   // three heads, three barks
    if (kind === 'horse' && line !== 'jab') syl = [['i', line === 'hurt' ? 0.25 : 0.55, 1.0, 1.5, 0.75, 0.9]];   // a whinny
    if (kind === 'beast' && line !== 'jab') syl = syl.map(([v, d, a, b, c, l]) => ['o', d * 1.15, a * 0.95, b, c * 0.95, l]);   // roars
    const breath = (at, dur, vol) => { const n = ac.createBufferSource(), b = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), dd = b.getChannelData(0); for (let i = 0; i < dd.length; i++) dd[i] = Math.random() * 2 - 1;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800 * V.fs; bp.Q.value = 0.8; const g = ac.createGain(); g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      n.buffer = b; n.connect(bp).connect(g).connect(out); n.start(at); n.stop(at + dur + 0.02); };
    if (line === 'atk' || line === 'sp' || line === 'sup' || line === 'win') { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(V.f0 * 0.9, t); o.frequency.exponentialRampToValueAtTime(V.f0 * 0.5, t + 0.08); g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(g).connect(out); o.start(t); o.stop(t + 0.12); }
    if (kind === 'human' && line !== 'hurt' && line !== 'jab') { breath(t, 0.05, 0.07); t += 0.03; }
    syl.forEach(([vow, dur, p0, p1, p2, loud]) => {
      const f0 = V.f0 * (0.97 + Math.random() * 0.06), src = ac.createOscillator(); src.type = kind === 'machine' ? 'square' : 'sawtooth';
      src.frequency.setValueAtTime(f0 * p0, t); src.frequency.linearRampToValueAtTime(f0 * p1, t + dur * 0.3); src.frequency.exponentialRampToValueAtTime(f0 * p2, t + dur);
      const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = kind === 'horse' ? 9 : 5.5; vg.gain.value = f0 * (kind === 'horse' ? 0.07 : kind === 'human' ? 0 : 0.01); vib.connect(vg).connect(src.frequency);
      const amp = ac.createGain(); amp.gain.setValueAtTime(0.0001, t); amp.gain.linearRampToValueAtTime(0.13 * loud, t + 0.008); amp.gain.setValueAtTime(0.12 * loud, t + dur * 0.7); amp.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.03);
      let node = src; if (!speak.drive) { speak.drive = ac.createWaveShaper(); const cv = new Float32Array(512); for (let i = 0; i < 512; i++) { const x = i / 255.5 - 1; cv[i] = Math.tanh(x * 3.2); } speak.drive.curve = cv; }
      const dr = ac.createWaveShaper(); dr.curve = speak.drive.curve; src.connect(dr); node = dr;
      if (V.rasp) { const lfo = ac.createOscillator(), lg = ac.createGain(), rg = ac.createGain(); lfo.type = 'square'; lfo.frequency.value = 28 + Math.random() * 14; lg.gain.value = V.rasp * 0.5; rg.gain.value = 1 - V.rasp * 0.5; lfo.connect(lg).connect(rg.gain); dr.connect(rg); node = rg; lfo.start(t); lfo.stop(t + dur + 0.05); }
      const F = VOWEL[vow].map((x) => x * V.fs); [1, 0.6, 0.35].forEach((lv, k) => { const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = F[k]; bp.Q.value = 6 + k * 3; const g = ac.createGain(); g.gain.value = lv * 3.2; node.connect(bp).connect(g).connect(amp); });
      if (V.ring) { const r = ac.createOscillator(), rg = ac.createGain(); r.type = 'sine'; r.frequency.value = kind === 'machine' ? 1240 : 420; rg.gain.setValueAtTime(0.05 * V.ring * loud, t); rg.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.25); r.connect(rg).connect(out); r.start(t); r.stop(t + dur + 0.3); }
      if (V.hiss) breath(t, dur + 0.1, 0.06 * V.hiss * loud);
      if (kind === 'beast' || kind === 'hound') breath(t, dur, 0.04 * loud);
      amp.connect(out); src.start(t); src.stop(t + dur + 0.05); vib.start(t); vib.stop(t + dur + 0.05); t += dur + (kind === 'hound' ? 0.05 : 0.03);
    });
    return true;
  }

  /* ---- impact sound design: bat-on-heavy-bag thuds, ringing metal, lasers, spell-casting; all synthesized, no files ---- */
  const FX = (() => {
    let bus = null, verb = null, nb = null;
    const A = () => SFX.ac;
    function init() {
      const ac = A(); if (!ac) return false; if (bus) return true;
      bus = ac.createDynamicsCompressor(); bus.threshold.value = -14; bus.ratio.value = 5; bus.attack.value = 0.002; bus.release.value = 0.12;
      const trim = ac.createGain(); trim.gain.value = 0.55; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.08; bus.connect(trim).connect(lim).connect(ac.destination);
      const len = ac.sampleRate * 1.6; nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      verb = ac.createConvolver(); const ir = ac.createBuffer(2, len, ac.sampleRate); for (let c = 0; c < 2; c++) { const x = ir.getChannelData(c); for (let i = 0; i < len; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); } verb.buffer = ir;
      const vg = A().createGain(); vg.gain.value = 0.5; verb.connect(vg).connect(bus); return true;
    }
    const ok = () => SFX.on && A() && init();
    function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
    function osc(type, f1, f2, t, dur, vol, wet = 0, a = 0.002, pan = 0) {
      const ac = A(), o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t); if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
      env(g, t, a, vol, dur); o.connect(g); let n = g; if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); n = p; }
      n.connect(bus); if (wet) { const w = ac.createGain(); w.gain.value = wet; n.connect(w).connect(verb); } o.start(t); o.stop(t + a + dur + 0.05); return o;
    }
    function noise(t, dur, vol, type, f1, f2 = f1, q = 0.8, wet = 0, a = 0.001) {
      const ac = A(), n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = nb; n.loop = true;
      f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f1, t); if (f2 !== f1) f.frequency.exponentialRampToValueAtTime(f2, t + dur);
      env(g, t, a, vol, dur); n.connect(f).connect(g).connect(bus); if (wet) { const w = ac.createGain(); w.gain.value = wet; g.connect(w).connect(verb); } n.start(t, Math.random() * 0.5); n.stop(t + a + dur + 0.05);
    }
    const now = () => A().currentTime + 0.003;
    return {
      // a bat on a heavy bag: a deep body thump, the leather slap, and a short dull smack
      thud(heavy) { if (!ok()) return; const t = now(), k = heavy ? 1.35 : 1;
        osc('sine', 150 * (heavy ? 0.8 : 1), 42, t, 0.22 * k, 0.75 * k);
        osc('triangle', 95, 55, t, 0.12 * k, 0.35);
        noise(t, 0.05, 0.55 * k, 'bandpass', 2600, 1500, 0.9);
        noise(t, 0.16 * k, 0.6 * k, 'lowpass', 900, 220, 0.7);
        if (heavy) noise(t + 0.01, 0.35, 0.18, 'lowpass', 400, 120, 0.5, 0.25); },
      // steel on steel: inharmonic ringing partials over a bright scrape
      clang(big) { if (!ok()) return; const t = now(), base = 520 + Math.random() * 140, k = big ? 1.2 : 0.85;
        [1, 2.31, 3.17, 4.53, 5.96].forEach((r, i) => osc('sine', base * r, base * r * 0.995, t, (0.55 - i * 0.07) * k, 0.22 / (1 + i * 0.5), 0.35, 0.001, (i % 2 ? 0.25 : -0.25)));
        noise(t, 0.09, 0.7, 'highpass', 3500, 3500, 0.7, 0.2); noise(t, 0.04, 0.6, 'bandpass', 1800, 1800, 2); },
      // a shield block: a dull clank, then a little ring
      block() { if (!ok()) return; const t = now(); noise(t, 0.06, 0.45, 'bandpass', 1200, 900, 1.5); osc('sine', 880, 870, t, 0.25, 0.16, 0.25); osc('sine', 1320, 1310, t, 0.18, 0.1, 0.25); osc('sine', 120, 60, t, 0.08, 0.4); },
      // the swing whoosh before a hit
      whoosh(heavy) { if (!ok()) return; const t = now(); noise(t, heavy ? 0.22 : 0.13, heavy ? 0.9 : 0.6, 'bandpass', 600, 2800, 1.6, 0, 0.04); },
      // a sci-fi laser: a falling FM zap with a bright tail
      laser(big) { if (!ok()) return; const ac = A(), t = now(), dur = big ? 0.5 : 0.3;
        const o = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain(); o.type = 'sawtooth'; m.type = 'square';
        o.frequency.setValueAtTime(big ? 2200 : 1800, t); o.frequency.exponentialRampToValueAtTime(big ? 140 : 220, t + dur); m.frequency.setValueAtTime(big ? 90 : 60, t); mg.gain.value = big ? 600 : 300;
        m.connect(mg).connect(o.frequency); const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5000; env(g, t, 0.004, big ? 0.45 : 0.34, dur);
        o.connect(lp).connect(g).connect(bus); const w = ac.createGain(); w.gain.value = 0.3; g.connect(w).connect(verb); o.start(t); m.start(t); o.stop(t + dur + 0.05); m.stop(t + dur + 0.05);
        osc('sine', 3200, 900, t, 0.08, 0.12); if (big) noise(t, 0.4, 0.15, 'bandpass', 4000, 800, 3, 0.3); },
      // electric crackle for lightning
      zap() { if (!ok()) return; const t = now(); for (let i = 0; i < 6; i++) noise(t + i * 0.03 + Math.random() * 0.02, 0.03, 0.3, 'highpass', 2500 + Math.random() * 3000, 2500, 0.7, 0.15); osc('square', 90, 60, t, 0.2, 0.1); },
      // a spell: a breath of air rising into a shimmering chord of bells
      spell(big, root = 440) { if (!ok()) return; const t = now(), k = big ? 1.5 : 1;
        noise(t, 0.45 * k, 0.45, 'bandpass', 300, 5000, 4, 0.5, 0.15);
        [1, 1.25, 1.5, 2, 2.5, 3].forEach((r, i) => { osc('sine', root * r, root * r * 1.003, t + 0.12 + i * 0.05 * k, 0.6 * k, 0.15, 0.8, 0.02, i % 2 ? 0.4 : -0.4); osc('triangle', root * r * 2.01, root * r * 2.01, t + 0.12 + i * 0.05 * k, 0.3 * k, 0.05, 0.8); });
        if (big) osc('sine', root / 2, root / 2, t, 1.2, 0.12, 0.6, 0.3); },
      // fire and fury: a rumbling roar
      fire(big) { if (!ok()) return; const t = now(); noise(t, big ? 0.9 : 0.5, 0.9, 'lowpass', 300, 1800, 0.6, 0.3, 0.05); noise(t + 0.05, big ? 0.7 : 0.4, 0.4, 'bandpass', 2500, 900, 1, 0.2, 0.05); osc('sawtooth', 70, 45, t, big ? 0.8 : 0.4, 0.12); },
      // water: a crashing wash
      wave(big) { if (!ok()) return; const t = now(); noise(t, big ? 1.1 : 0.7, 0.75, 'bandpass', 400, 1500, 0.5, 0.4, 0.15); noise(t + 0.2, 0.6, 0.35, 'highpass', 3000, 6000, 0.5, 0.3, 0.1); },
      // a lightning strike: a split-second white crack, a buzzing sizzle, a few branching snaps
      lightning(big) { if (!ok()) return; const t = now(), k = big ? 1.3 : 1;
        noise(t, 0.05, 1.1 * k, 'highpass', 1200, 1200, 0.5, 0.4);
        noise(t, 0.12 * k, 0.6 * k, 'bandpass', 5000, 2000, 1.2, 0.35);
        for (let i = 0; i < (big ? 7 : 4); i++) noise(t + 0.03 + i * 0.022 + Math.random() * 0.015, 0.02, 0.45, 'highpass', 3000 + Math.random() * 4000, 3000, 0.7, 0.3);
        const ac = A(), o = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 120; m.type = 'square'; m.frequency.value = 37; mg.gain.value = 90; m.connect(mg).connect(o.frequency);
        env(g, t, 0.002, 0.18 * k, 0.35 * k); const hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 400; o.connect(hp).connect(g).connect(bus); o.start(t); m.start(t); o.stop(t + 0.45 * k); m.stop(t + 0.45 * k); },
      // thunder: a sharp clap, then a deep roll that rumbles unevenly and fades, delayed like the real thing
      thunder(big, delay = 0.12) { if (!ok()) return; const ac = A(), t = now() + delay, dur = big ? 2.4 : 1.5;
        noise(t, 0.18, 0.9, 'lowpass', 2400, 600, 0.6, 0.5);
        const n = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain(), am = ac.createGain(); n.buffer = nb; n.loop = true; lp.type = 'lowpass'; lp.Q.value = 0.7;
        lp.frequency.setValueAtTime(700, t); lp.frequency.exponentialRampToValueAtTime(90, t + dur);
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(big ? 1.4 : 1.0, t + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        am.gain.setValueAtTime(1, t); let x = t + 0.1; while (x < t + dur) { am.gain.linearRampToValueAtTime(0.35 + Math.random() * 0.9, x); x += 0.08 + Math.random() * 0.18; }   // the uneven rolls
        n.connect(lp).connect(am).connect(g).connect(bus); const w = ac.createGain(); w.gain.value = 0.6; g.connect(w).connect(verb); n.start(t, Math.random() * 0.4); n.stop(t + dur + 0.05);
        osc('sine', 55, 32, t, dur * 0.7, big ? 0.5 : 0.35, 0.3, 0.05); },
      // the knockout: a huge body slam with a metal crash tail
      ko() { if (!ok()) return; const t = now(); osc('sine', 120, 30, t, 0.6, 0.9); noise(t, 0.4, 0.6, 'lowpass', 1200, 150, 0.7, 0.4); this.clang(true); },
    };
  })();
  // each legend's sound palette: what their strikes and specials sound like
  const STYLE = {
    marcus: { hit: 'blade', sp: 'zap' }, mars: { hit: 'blade', sp: 'clang' }, colossus: { hit: 'thud', sp: 'zap' }, medusa: { hit: 'thud', sp: 'spell', root: 370 },
    minotaur: { hit: 'thud', sp: 'fire' }, vulcan: { hit: 'hammer', sp: 'fire' }, chiron: { hit: 'thud', sp: 'spell', root: 523 }, diana: { hit: 'thud', sp: 'spell', root: 587 },
    cerberus: { hit: 'thud', sp: 'fire' }, pegasus: { hit: 'thud', sp: 'laser' }, helios: { hit: 'tech', sp: 'laser' }, neptune: { hit: 'thud', sp: 'wave' }, hades: { hit: 'blade', sp: 'spell', root: 220 },
  };
  function strikeSound(f, heavy) {   // what a landed hit sounds like
    const S = STYLE[f.ch.id] || { hit: 'thud' }, punch = f.move === 'light' || f.move === 'heavy';
    FX.thud(heavy);
    if ((S.hit === 'blade' && punch) || S.hit === 'hammer') FX.clang(heavy || S.hit === 'hammer');
    else if (S.hit === 'tech') FX.laser(false);
  }
  const STORM = ['marcus', 'colossus', 'helios', 'pegasus', 'mars', 'hades'];   // legends who call the storm on every special
  function castSound(f, big) {   // the special or super going off: every special cracks lightning, every super rolls thunder
    const S = STYLE[f.ch.id] || { sp: 'laser' };
    FX.lightning(big); if (big || STORM.includes(f.ch.id)) FX.thunder(big, big ? 0.15 : 0.22);
    if (S.sp === 'spell') FX.spell(big, S.root); else if (S.sp === 'laser') FX.laser(big); else if (S.sp === 'zap') { FX.zap(); FX.laser(big); }
    else if (S.sp === 'fire') FX.fire(big); else if (S.sp === 'wave') FX.wave(big); else if (S.sp === 'clang') { FX.whoosh(true); FX.clang(true); }
  }
  const voice = (f, k) => { const v = VOICE[f.ch.id]; if (v) v[k](); else (k === 'hit' ? SFX.hit() : SFX.zap()); };

  /* ================= art ================= */
  const Q = '../quest/img/';
  const SPR = img(Q + 'sprites.webp'), BOSSIMG = img(Q + 'boss.webp'), ENEMYIMG = img(Q + 'enemies.webp'), ELITEIMG = img(Q + 'elites.webp'), MARCUSIMG = img(Q + 'marcus.webp');
  const LATLAS = {};
  const PATLAS = {};
  const NATIVE = {"colossus":1,"medusa":1,"minotaur":1,"pegasus":1,"helios":1,"mars":-1,"neptune":1,"vulcan":1,"chiron":-1,"diana":1,"cerberus":1,"hades":1};   // which way each portrait faces in the art
  const FATLAS = {"f_mars":{"idle":[[1689,673,136,200,70,200],[1827,673,127,200,64,200]],"walk":[[741,1079,114,199,60,199],[1689,673,136,200,70,200],[1562,1079,114,198,62,198],[1689,673,136,200,70,200]],"jump":[[1562,1079,114,198,62,198]],"light":[[0,2062,161,187,72,187]],"heavy":[[753,2251,199,180,92,180]],"lkick":[[0,1676,164,192,66,192]],"hkick":[[166,1676,194,192,62,192]],"hurt":[[1337,2062,172,184,72,184]],"ko":[[1337,2062,172,184,72,184],[782,2768,239,64,119,64]],"special":[[1385,0,197,220,96,220]],"victory":[[857,1079,147,199,70,199]]},"f_colossus":{"idle":[[0,877,137,200,88,200],[139,877,129,200,80,200]],"walk":[[1811,1079,161,197,92,197],[0,877,137,200,88,200],[326,1281,140,196,92,196],[0,877,137,200,88,200]],"jump":[[326,1281,140,196,92,196]],"light":[[1755,1870,196,188,100,188]],"heavy":[[1734,2062,220,182,94,182]],"lkick":[[656,1480,146,193,92,193]],"hkick":[[1357,1870,227,189,90,189]],"hurt":[[614,2062,182,186,114,186]],"ko":[[614,2062,182,186,114,186],[1023,2768,223,63,111,63]],"special":[[1349,243,224,211,114,211]],"victory":[[1575,243,161,210,102,210]]},"f_medusa":{"idle":[[270,877,125,200,61,200],[1006,1079,139,199,61,199]],"walk":[[1793,1281,121,194,61,194],[270,877,125,200,61,200],[1248,1281,131,195,69,195],[270,877,125,200,61,200]],"jump":[[1248,1281,131,195,69,195]],"light":[[1546,2251,163,178,71,178]],"heavy":[[1183,2435,209,168,83,168]],"lkick":[[798,2062,123,185,55,185]],"hkick":[[923,2062,205,185,57,185]],"hurt":[[1656,2435,138,162,83,162]],"ko":[[1656,2435,138,162,83,162],[1507,2768,211,59,105,59]],"special":[[211,243,183,215,85,215]],"victory":[[1739,1676,135,190,69,190]]},"f_minotaur":{"idle":[[397,877,158,200,75,200],[929,461,146,205,75,205]],"walk":[[0,1281,137,197,63,197],[397,877,158,200,75,200],[468,1281,136,196,59,196],[397,877,158,200,75,200]],"jump":[[468,1281,136,196,59,196]],"light":[[1511,2062,221,183,91,183]],"heavy":[[163,2062,241,187,113,187]],"lkick":[[606,1281,134,196,71,196]],"hkick":[[742,1281,233,196,77,196]],"hurt":[[804,1480,177,193,85,193]],"ko":[[804,1480,177,193,85,193],[533,2768,247,69,123,69]],"special":[[437,461,244,208,117,208]],"victory":[[1738,243,186,210,103,210]]},"f_vulcan":{"idle":[[557,877,155,200,74,200],[933,673,153,201,74,201]],"walk":[[1774,461,154,202,70,202],[557,877,155,200,74,200],[1147,1079,167,199,80,199],[557,877,155,200,74,200]],"jump":[[1147,1079,167,199,80,199]],"light":[[954,2251,219,180,86,180]],"heavy":[[0,1870,243,190,136,190]],"lkick":[[362,1676,196,192,78,192]],"hkick":[[560,1676,238,192,80,192]],"hurt":[[0,1480,174,194,86,194]],"ko":[[0,1480,174,194,86,194],[1411,2614,250,85,125,85]],"special":[[1088,673,231,201,120,201]],"victory":[[484,0,202,235,90,235]]},"f_chiron":{"idle":[[714,877,162,200,81,200],[878,877,167,200,85,200]],"walk":[[800,1676,176,192,93,192],[714,877,162,200,81,200],[1563,1676,174,191,97,191],[714,877,162,200,81,200]],"jump":[[1563,1676,174,191,97,191]],"light":[[978,1676,189,192,101,192]],"heavy":[[176,1480,237,194,85,194]],"lkick":[[0,461,199,210,61,210]],"hkick":[[683,461,244,208,61,208]],"hurt":[[1047,877,171,200,75,200]],"ko":[[1047,877,171,200,75,200],[1663,2614,254,79,127,79]],"special":[[1584,0,238,220,103,220]],"victory":[[956,0,190,225,89,225]]},"f_diana":{"idle":[[1220,877,131,200,69,200],[1321,673,130,201,69,201]],"walk":[[1678,1079,131,198,71,198],[1220,877,131,200,69,200],[1169,1676,137,192,75,192],[1220,877,131,200,69,200]],"jump":[[1169,1676,137,192,75,192]],"light":[[1586,1870,167,189,83,189]],"heavy":[[1711,2251,235,177,119,177]],"lkick":[[1381,1281,184,195,53,195]],"hkick":[[1567,1281,224,195,55,195]],"hurt":[[1175,2251,165,180,77,180]],"ko":[[1175,2251,165,180,77,180],[1248,2768,257,63,128,63]],"special":[[1148,0,235,224,81,224]],"victory":[[1824,0,150,216,71,216]]},"f_cerberus":{"idle":[[1353,877,244,200,122,200],[1316,1079,244,199,122,199]],"walk":[[0,2251,239,182,124,182],[1353,877,244,200,122,200],[510,2251,241,181,130,181],[1353,877,244,200,122,200]],"jump":[[510,2251,241,181,130,181]],"light":[[417,2435,248,175,126,175]],"heavy":[[241,2251,267,182,120,181]],"lkick":[[415,1480,239,194,124,194]],"hkick":[[245,1870,255,190,116,190]],"hurt":[[396,243,217,215,112,215]],"ko":[[396,243,217,215,112,215],[689,2614,268,136,134,136]],"special":[[0,0,239,241,122,241]],"victory":[[241,0,241,239,132,238]]},"f_hades":{"idle":[[1599,877,168,200,78,200],[1769,877,167,200,78,200]],"walk":[[502,1870,182,190,94,190],[1599,877,168,200,78,200],[983,1480,188,193,98,193],[1599,877,168,200,78,200]],"jump":[[983,1480,188,193,98,193]],"light":[[255,2614,216,146,68,146]],"heavy":[[473,2614,214,140,64,140]],"lkick":[[1077,461,199,203,58,203]],"hkick":[[1130,243,217,213,66,213]],"hurt":[[1796,2435,214,161,64,161]],"ko":[[1796,2435,214,161,64,161],[959,2614,212,123,106,123]],"special":[[0,673,211,202,92,202]],"victory":[[213,673,212,202,104,202]]},"f_pegasus":{"idle":[[0,1079,190,200,95,200],[1173,1480,194,193,99,193]],"walk":[[1369,1480,199,193,97,193],[0,1079,190,200,95,200],[1570,1480,197,193,97,193],[0,1079,190,200,95,200]],"jump":[[1570,1480,197,193,97,193]],"light":[[1453,673,234,201,93,201]],"heavy":[[427,673,284,202,107,202]],"lkick":[[1278,461,223,203,83,203]],"hkick":[[1503,461,269,203,95,203]],"hurt":[[406,2062,206,187,121,187]],"ko":[[406,2062,206,187,121,187],[257,2768,274,72,137,72]],"special":[[840,243,288,214,85,214]],"victory":[[0,243,209,216,105,216]]},"f_helios":{"idle":[[192,1079,180,200,90,200],[374,1079,183,200,94,200]],"walk":[[1769,1480,162,193,92,193],[192,1079,180,200,90,200],[686,1870,155,190,88,190],[192,1079,180,200,90,200]],"jump":[[686,1870,155,190,88,190]],"light":[[1308,1676,253,192,88,192]],"heavy":[[843,1870,272,190,90,190]],"lkick":[[1117,1870,238,190,94,190]],"hkick":[[977,1281,269,196,104,196]],"hurt":[[0,2435,204,177,120,177]],"ko":[[0,2435,204,177,120,177],[1173,2614,236,96,118,96]],"special":[[688,0,266,232,134,232]],"victory":[[713,673,218,202,114,202]]},"f_neptune":{"idle":[[559,1079,180,200,90,200],[139,1281,185,197,96,197]],"walk":[[1342,2251,202,180,106,180],[559,1079,180,200,90,200],[0,2614,253,152,114,152],[559,1079,180,200,90,200]],"jump":[[0,2614,253,152,114,152]],"light":[[206,2435,209,177,80,177]],"heavy":[[930,2435,251,170,90,170]],"lkick":[[667,2435,261,174,80,174]],"hkick":[[1394,2435,260,168,60,168]],"hurt":[[1130,2062,205,185,104,185]],"ko":[[1130,2062,205,185,104,185],[0,2768,255,75,127,75]],"special":[[615,243,223,215,122,215]],"victory":[[201,461,234,210,122,210]]}};
  const FIGHTIMG = img('fighters.webp');
  // Hades' hand-painted 4 x 4 attack atlas (each source cell 192 x 176).
  // The visible character stays foot-anchored during the full attack cycle.
  // Hades: 66 hand-painted poses (v2: stance/walk/trident slam, jump, punch, trident punch, kicks), all scaled to one height. Each frame is [x, y, w, h, anchorX, anchorY] with the anchor
  // at the bottom of his boots, so every pose stands on the arena floor; effects may spill below it.
  let HADESIMG_ = null; const hadesImg = () => HADESIMG_ || (HADESIMG_ = img('hades-sprites-v2.webp?v=3'));   // loaded only when Hades is drawn or picked
  const HADES_FRAMES = [[0,0,229,265,155,265],[440,0,225,263,151,263],[880,0,237,262,148,262],[1320,0,259,258,145,258],[1760,0,277,263,158,263],[2200,0,321,265,139,265],[2640,0,309,262,140,262],[3080,0,305,257,151,257],[0,360,254,259,140,259],[440,360,236,298,126,298],[880,360,272,291,150,291],[1320,360,295,277,141,277],[1760,360,250,246,129,246],[2200,360,241,236,127,236],[2640,360,274,302,122,302],[3080,360,246,240,149,240],[0,720,239,252,157,252],[440,720,228,263,150,263],[880,720,293,266,177,266],[1320,720,295,277,184,277],[1760,720,318,286,200,281],[2200,720,296,273,183,268],[2640,720,305,244,190,238],[3080,720,320,269,207,264],[0,1080,322,296,210,296],[440,1080,305,263,182,263],[880,1080,203,265,125,263],[1320,1080,200,265,125,263],[1760,1080,194,262,123,261],[2200,1080,182,262,122,261],[2640,1080,209,262,124,260],[3080,1080,226,261,114,260],[0,1440,229,260,99,259],[440,1440,224,259,85,259],[880,1440,228,262,80,261],[1320,1440,229,263,95,261],[1760,1440,229,263,101,262],[2200,1440,230,264,108,262],[2640,1440,173,264,103,262],[3080,1440,181,265,112,263],[0,1800,196,265,118,263],[440,1800,202,265,125,263],[880,1800,245,264,152,263],[1320,1800,239,264,138,263],[1760,1800,213,264,135,262],[2200,1800,228,263,137,262],[2640,1800,336,263,144,262],[3080,1800,354,263,128,262],[0,2160,294,263,132,262],[440,2160,247,263,146,262],[880,2160,218,266,131,264],[1320,2160,210,263,122,261],[1760,2160,214,263,125,261],[2200,2160,218,259,123,258],[2640,2160,236,258,110,256],[3080,2160,234,258,115,257],[0,2520,227,263,126,261],[440,2520,220,264,132,262],[880,2520,236,268,161,265],[1320,2520,247,263,163,260],[1760,2520,263,262,173,260],[2200,2520,275,261,168,259],[2640,2520,363,258,174,256],[3080,2520,371,257,181,255],[0,2880,325,258,176,256],[440,2880,245,264,168,261],[880,2880,288,228,147,228],[1320,2880,291,229,136,228],[1760,2880,331,277,145,276],[2200,2880,376,283,163,282],[2640,2880,402,286,174,284],[3080,2880,427,280,159,279],[0,3240,421,266,163,265],[440,3240,316,264,167,263]];
  const HADES_KEYS = {"idle":[0,17,16,17],"walk":[1,2,1,0],"jump":[21,23],"light":[50,51,52,53,54,55,56,57],"heavy":[58,59,60,61,62,63,64,65],"lkick":[26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41],"hkick":[42,43,44,45,46,47,48,49],"special":[66,67,68,69,70,71,72,73],"hurt":[2,2],"victory":[9,10,11,13]};
  const HADES_ATLAS = {hades16:{}};
  for (const [move,frames] of Object.entries(HADES_KEYS)) HADES_ATLAS.hades16[move] = frames.map((n) => HADES_FRAMES[n]);

  const AATLAS = {"a_mars":{"light":[[176,430,188,192,109,192],[176,229,219,198,111,198],[0,625,241,177,119,177],[770,430,224,180,111,180]],"heavy":[[755,229,176,193,107,193],[0,430,174,193,105,193],[366,430,199,190,117,190],[567,430,201,190,129,190]],"lkick":[[461,0,154,200,85,200],[803,0,162,199,93,199],[0,229,174,199,105,199],[617,0,184,200,107,200]],"hkick":[[583,229,170,197,101,197],[247,0,212,203,109,203],[0,0,245,227,125,227],[397,229,184,198,111,198]],"idle":[[461,0,154,200,85,200],[583,229,170,197,101,197]],"walk":[[803,0,162,199,93,199],[0,229,174,199,105,199],[617,0,184,200,107,200],[0,229,174,199,105,199]],"jump":[[0,430,174,193,105,193]],"hurt":[[755,229,176,193,107,193]],"special":[[247,0,212,203,109,203],[0,0,245,227,125,227]],"victory":[[0,0,245,227,125,227]]},"a_marcus":{"light":[[838,427,185,201,102,201],[408,427,184,202,100,202],[594,427,242,202,120,202],[684,632,184,199,96,199]],"heavy":[[0,427,193,203,108,203],[485,218,209,204,128,204],[618,1036,258,185,82,185],[0,1036,192,196,104,196]],"lkick":[[173,632,167,200,88,200],[342,632,161,200,72,200],[195,427,211,203,78,203],[696,218,158,204,80,204]],"hkick":[[593,0,187,209,92,209],[228,0,177,212,84,212],[0,218,265,207,92,207],[407,0,184,211,98,211]],"idle":[[505,632,177,200,96,200],[0,835,165,199,92,199],[510,835,168,197,100,197],[431,1036,185,194,108,194]],"walk":[[680,835,164,197,94,197],[167,835,168,198,102,198],[337,835,171,198,96,198],[0,632,171,201,94,201]],"jump":[[167,835,168,198,102,198],[0,632,171,201,94,201]],"hurt":[[0,1234,191,179,94,179]],"ko":[[193,1234,187,159,96,159],[382,1234,217,121,108,121],[601,1234,227,80,113,80]],"special":[[267,218,216,207,106,207],[194,1036,235,196,150,196]],"victory":[[0,0,226,216,96,216]]},"a_colossus":{"light":[[0,410,172,196,106,196],[597,410,173,191,106,191],[0,608,209,187,102,187],[772,410,169,189,98,189]],"heavy":[[165,208,186,199,120,199],[788,0,200,201,128,201],[174,410,241,194,112,194],[417,410,178,193,106,193]],"lkick":[[0,208,163,200,96,200],[353,208,161,199,100,199],[516,208,199,199,86,199],[717,208,149,198,86,198]],"hkick":[[176,0,179,204,100,204],[0,0,174,206,114,206],[357,0,251,204,92,204],[610,0,176,204,106,204]]},"a_medusa":{"light":[[785,420,169,199,98,199],[0,624,186,198,102,198],[188,624,222,198,88,198],[619,420,164,200,90,200]],"heavy":[[0,214,189,204,98,204],[162,420,217,201,98,201],[191,214,246,204,100,204],[439,214,180,204,94,204]],"lkick":[[848,214,156,203,90,203],[621,214,225,204,92,204],[381,420,236,201,98,201],[0,420,160,202,96,202]],"hkick":[[240,0,193,209,90,209],[0,0,238,212,92,212],[615,0,246,207,86,207],[435,0,178,209,108,209]]},"a_minotaur":{"light":[[668,213,161,196,81,196],[831,213,185,196,85,196],[0,416,203,196,83,196],[428,416,160,195,81,195]],"heavy":[[0,614,184,192,87,192],[205,416,221,196,91,196],[590,416,252,193,91,193],[507,213,159,199,79,199]],"lkick":[[149,213,149,200,73,200],[742,0,146,201,73,201],[300,213,205,200,67,200],[0,213,147,201,75,201]],"hkick":[[426,0,150,207,77,207],[256,0,168,208,97,208],[0,0,254,211,75,211],[578,0,162,204,83,204]]},"a_vulcan":{"light":[[715,433,168,198,79,198],[327,433,179,199,85,199],[0,635,220,198,83,198],[222,635,168,198,79,198]],"heavy":[[0,220,203,211,93,211],[608,0,221,212,97,212],[723,220,257,202,99,202],[380,220,184,203,91,203]],"lkick":[[0,433,164,200,77,200],[566,220,155,203,75,203],[508,433,205,199,77,199],[166,433,159,200,71,200]],"hkick":[[435,0,171,214,83,214],[0,0,174,218,83,218],[176,0,257,218,77,218],[205,220,173,210,81,210]]},"a_chiron":{"light":[[547,220,163,200,86,200],[0,430,167,198,90,198],[670,430,234,197,94,197],[169,430,158,198,86,198]],"heavy":[[367,220,178,205,98,205],[265,0,199,210,102,210],[466,0,259,209,108,209],[329,430,175,198,96,198]],"lkick":[[506,430,162,198,92,198],[0,630,160,197,68,197],[162,630,229,196,74,196],[712,220,148,199,88,199]],"hkick":[[0,220,178,208,96,208],[180,220,185,208,72,208],[0,0,263,218,72,218],[727,0,162,209,88,209]]},"a_diana":{"light":[[177,216,152,200,77,200],[483,216,164,199,91,199],[649,216,216,199,87,199],[331,216,150,200,77,200]],"heavy":[[699,0,163,201,87,201],[0,216,175,201,103,201],[0,419,250,197,113,197],[854,419,161,193,87,193]],"lkick":[[252,419,136,195,77,195],[390,419,131,195,69,195],[523,419,202,195,75,195],[727,419,125,194,69,194]],"hkick":[[247,0,152,204,85,204],[401,0,155,204,73,204],[0,0,245,214,79,214],[558,0,139,204,81,204]]},"a_cerberus":{"light":[[574,0,248,200,111,200],[469,427,249,191,113,191],[284,815,243,181,111,181],[724,225,234,194,111,194]],"heavy":[[720,427,228,191,111,191],[0,622,225,191,111,191],[227,622,309,191,111,191],[538,622,244,191,111,191]],"lkick":[[486,225,236,195,111,195],[232,427,235,192,107,192],[0,815,282,191,109,191],[0,427,230,193,111,193]],"hkick":[[0,225,239,200,111,200],[308,0,264,201,109,201],[0,0,306,223,181,223],[241,225,243,197,107,197]]},"a_pegasus":{"light":[[213,438,212,200,111,200],[419,231,206,203,115,203],[0,641,251,196,113,196],[627,231,205,201,105,201]],"heavy":[[427,438,211,199,111,199],[486,0,221,212,117,212],[709,0,310,212,115,212],[0,438,211,201,111,201]],"lkick":[[726,641,210,186,109,186],[640,438,212,198,111,198],[253,641,254,196,125,196],[509,641,215,191,111,191]],"hkick":[[0,231,210,205,109,205],[286,0,198,215,115,215],[0,0,284,229,143,229],[212,231,205,205,105,205]]},"a_helios":{"light":[[461,410,166,200,84,188],[629,410,198,200,94,187],[0,614,218,200,86,187],[220,614,174,200,84,187]],"heavy":[[0,0,208,203,110,190],[210,0,218,203,110,190],[179,205,240,202,102,189],[421,205,171,202,84,189]],"lkick":[[594,205,160,202,84,189],[430,0,187,203,84,189],[619,0,217,203,86,197],[838,0,155,203,82,190]],"hkick":[[756,205,172,202,88,188],[0,410,223,202,110,186],[225,410,234,202,94,197],[0,205,177,203,84,189]]},"a_neptune":{"light":[[681,621,222,200,110,200],[232,621,222,202,110,202],[456,621,223,202,110,202],[0,621,230,203,110,203]],"heavy":[[746,208,229,204,112,204],[742,0,234,205,112,205],[0,415,250,204,106,204],[252,415,260,204,102,204]],"lkick":[[0,0,231,206,102,206],[514,415,247,204,104,204],[233,0,248,206,114,206],[483,0,257,206,106,206]],"hkick":[[0,208,244,205,114,205],[763,415,244,204,124,204],[246,208,246,205,120,205],[494,208,250,205,126,205]]},"a_hades":{"light":[[201,0,204,204,116,204],[467,409,206,196,106,196],[675,409,230,195,108,195],[430,610,201,182,110,182]],"heavy":[[0,0,199,205,118,205],[643,0,193,201,110,201],[210,207,227,199,114,199],[407,0,234,204,106,204]],"lkick":[[0,610,216,187,92,187],[218,610,210,182,96,182],[218,610,210,182,96,182],[633,610,197,169,108,169]],"hkick":[[439,207,210,199,116,199],[651,207,210,199,114,199],[0,409,227,199,136,199],[229,409,236,199,156,199]]}};   // 4-phase attack frames: wind-up, wind-up, strike, return
  const ATKIMG = {}; const atkImg = (set) => ATKIMG[set] || (ATKIMG[set] = img('atk/' + set.slice(2) + '.webp'));   // one small file per fighter, loaded on demand
  // QA safety gate: v49 generated poses caused scale changes and clipped animation.
  // Preserve them on disk for repair, but prefer trusted original frames during combat.
  const ENABLE_GENERATED_GAMEPLAY = false;
  const GENERATED = window.__ARENA_GENERATED_ATLAS || {};
  const GENERATED_IMAGES = {};
  const generatedImg = (set) => GENERATED_IMAGES[set] || (GENERATED_IMAGES[set] = img('generated/' + set.slice(2) + '.webp'));
  // Mars-only hand-illustrated HP (shield punch) and HK (karate side kick).
  // The other movement sprites and special attacks retain their stable sources.
  const MARS_ATTACK_ATLAS = {};
  const MARS_ATTACK_IMAGES = {};
  for(const action of ['heavy','hkick']){
    const set='mars-atk-'+action;
    MARS_ATTACK_ATLAS[set]={frames:Array.from({length:8},(_,i)=>[320*i,0,320,320,160,305])};
    MARS_ATTACK_IMAGES[set]=img('attacks/mars_'+action+'.png');
  }
  // Hand-painted extra sheets (walk, jump, specials...). Stored at 1.5x the 200px standard and drawn at 1/1.5 so they stay sharp; each loads only when its fighter fights.
  const XSETS = { 'aeternus-x3': 'attacks/aeternus_x3.webp?v=11', 'mars-x3': 'attacks/mars_x3.webp?v=3', 'marcus-x3': 'attacks/marcus_x3.webp?v=4', 'marcus-x': 'attacks/marcus_extra.webp?v=1', 'mars-x': 'attacks/mars_extra.webp?v=1', 'mars-x2': 'attacks/mars_attacks.webp?v=1', 'marcus-x2': 'attacks/marcus_power.webp?v=1', 'colossus-x': 'attacks/colossus_extra.webp?v=4', 'medusa-x': 'attacks/medusa_extra.webp?v=4', 'chiron-x': 'attacks/chiron_extra.webp?v=3', 'helios-x': 'attacks/helios_extra.webp?v=3', 'minotaur-x': 'attacks/minotaur_extra.webp?v=3', 'vulcan-x': 'attacks/vulcan_extra.webp?v=3', 'diana-x': 'attacks/diana_extra.webp?v=5', 'cerberus-x': 'attacks/cerberus_extra.webp?v=6', 'pegasus-x': 'attacks/pegasus_extra.webp?v=6', 'neptune-x': 'attacks/neptune_extra.webp?v=4', 'hades-x': 'attacks/hades_extra.webp?v=5' };
  const XATL = { 'marcus-x': {"walk":[[0,626,261,298,128,298],[0,320,255,304,131,305],[1699,0,272,305,146,305],[585,0,257,314,133,315],[1136,0,291,311,136,311],[1429,0,268,306,131,306],[1356,320,277,299,145,299],[257,320,264,302,137,302]],"jump":[[1203,626,268,287,124,287],[286,926,275,279,123,279],[844,0,290,312,125,312],[289,0,294,316,126,316],[554,626,292,295,123,295],[0,0,287,318,126,318],[563,926,290,273,136,273],[523,320,281,302,126,302]],"charge":[[1635,320,275,299,141,299],[855,926,301,271,147,271],[1296,1214,287,252,141,253],[1585,1214,327,248,155,248],[318,1214,328,256,144,258],[648,1214,329,256,146,258],[1455,926,344,264,154,266],[1473,626,355,287,155,287],[848,626,353,290,153,290],[979,1214,315,255,146,259],[0,1214,316,263,152,265],[1158,926,295,269,144,274],[0,926,284,286,137,289],[263,626,289,298,142,299],[1084,320,270,300,134,300],[806,320,276,301,142,301]]},
    'mars-x': {"power":[[0,921,263,297,155,297],[306,317,350,301,187,296],[1443,0,364,302,197,296],[1047,0,394,306,210,300],[0,0,447,315,227,303],[1218,317,372,300,196,300],[603,620,350,299,185,299],[1205,620,294,298,180,297]],"hurt":[[449,0,306,311,178,310],[0,317,304,301,179,301],[896,1220,299,289,176,289],[0,2083,347,255,194,255],[349,2083,343,230,185,230],[694,2083,384,183,213,183],[1080,2083,430,145,225,145],[1512,2083,453,112,232,113]],"jump":[[1604,1802,287,260,147,260],[264,1220,297,290,172,290],[1501,1220,290,288,152,288],[886,317,330,300,188,299],[219,620,382,299,179,299],[265,921,320,296,184,296],[1292,1802,310,264,183,263],[757,0,288,310,170,310]],"walk":[[1809,0,197,301,118,298],[658,317,226,300,145,298],[955,620,248,298,165,299],[587,921,327,293,194,298],[1501,620,279,297,186,297],[1782,620,250,297,153,297],[1592,317,248,299,151,297],[0,620,217,299,124,297]],"throw":[[0,1802,244,279,142,278],[966,1802,324,268,220,267],[246,1802,377,279,252,279],[625,1802,339,274,271,275],[1592,1513,323,282,193,286],[1197,1220,302,289,70,289],[1440,921,261,291,114,291],[916,921,237,292,144,292]],"catch":[[367,1513,313,285,175,284],[1283,1513,307,284,190,284],[682,1513,599,285,355,285],[0,1513,365,287,177,286],[563,1220,331,290,161,290],[1155,921,283,292,166,292],[1703,921,277,291,163,291],[0,1220,262,291,159,291]],"proj":[[0,2340,249,81,179,40]]} };
  XATL['mars-x2'] = {"special":[[983,1782,278,240,154,246],[1263,1782,283,240,158,246],[341,1782,319,265,166,259],[0,0,325,325,173,318],[327,0,347,320,172,320],[1553,1506,342,270,169,269],[662,1782,319,247,163,247],[1548,1782,278,239,155,247]],"lkick":[[1326,627,247,291,138,291],[1205,0,237,300,141,300],[1444,0,295,298,159,298],[676,0,225,301,155,301],[692,923,239,290,139,289],[933,923,337,290,172,289],[1272,923,233,290,151,289],[417,1215,254,288,148,287]],"hkick":[[1575,627,300,291,182,293],[444,627,293,294,196,294],[903,0,300,301,177,300],[1202,327,457,295,209,294],[392,327,439,297,193,297],[0,327,390,298,180,298],[833,327,367,297,187,296],[1661,327,303,295,189,296]],"heavy":[[1507,923,297,289,190,289],[0,1506,342,274,179,274],[0,1215,415,289,168,289],[268,923,422,290,178,290],[0,627,442,294,203,294],[1100,1506,451,273,194,272],[964,1215,352,282,174,280],[1008,627,316,292,188,293]],"light":[[739,627,267,292,150,292],[1597,1215,277,277,180,277],[673,1215,289,285,192,285],[0,1782,339,266,191,266],[344,1506,369,273,173,272],[715,1506,383,273,152,272],[1318,1215,277,281,119,280],[0,923,266,290,145,289]]};
  // which painted frames play in each part of an attack: [startup], [hit window], [recovery]
  const XATK = { light: [[1, 3], [4, 5], [6, 7]], heavy: [[1, 2], [3, 4, 5], [6, 7]], lkick: [[1], [2, 5], [6, 7]], hkick: [[1, 2], [3, 4], [5, 6, 7]], special: [[0, 1, 2, 3], [4, 5], [6, 7]] };
  XATL['marcus-x2'] = {"power":[[1557,327,275,300,147,301],[550,635,274,298,150,300],[656,327,289,304,155,300],[319,327,335,305,158,300],[947,327,298,303,146,301],[1247,327,308,303,150,301],[0,327,317,306,155,303],[1686,0,338,312,159,309],[1021,0,329,317,152,308],[689,0,330,321,154,311],[350,0,337,323,154,311],[0,0,348,325,160,312],[1352,0,332,317,150,308],[826,635,311,298,153,297],[0,635,273,300,145,299],[275,635,273,299,146,298]]};
  XATL['colossus-x'] = {"slam":[[0,1673,290,301,179,300],[288,1052,312,309,176,307],[0,383,329,339,186,331],[1013,0,400,355,217,332],[1269,1976,382,295,201,273],[597,383,276,332,164,323],[397,0,291,368,174,348],[331,383,264,334,169,350],[1257,2863,280,278,153,332],[1415,0,309,341,188,331],[690,0,321,363,174,327],[0,0,395,381,214,335],[1311,724,361,315,188,304],[350,2572,299,289,158,286],[348,1368,286,302,174,298],[0,1052,286,314,168,308]],"kick3":[[1581,1368,280,301,165,300],[564,1673,291,300,179,299],[309,2276,297,293,184,292],[0,2572,348,289,184,291],[1244,2572,326,284,172,283],[651,2572,287,286,171,284],[966,2863,289,281,186,281],[1254,383,289,327,190,327],[1022,724,287,316,175,314],[363,3149,310,274,191,274],[675,3149,366,270,216,259],[1043,3149,344,269,190,259],[857,1673,319,300,173,300],[1653,1976,296,294,177,296],[294,1976,342,297,215,297],[875,383,377,331,213,331]],"power":[[1762,1673,261,298,154,298],[608,2276,276,293,159,293],[886,2276,274,293,151,293],[636,1368,304,302,158,302],[602,1052,313,309,169,299],[695,724,325,317,166,316],[348,724,345,323,174,322],[1545,383,357,326,179,326],[0,724,346,326,177,326],[1674,724,317,315,162,312],[917,1052,303,304,158,300],[1178,1673,296,299,158,287],[1585,1052,291,303,154,292],[1162,2276,275,293,161,293],[992,1976,275,296,163,295],[942,1368,274,302,165,302]],"zap":[[292,1673,270,301,161,301],[0,2276,307,294,165,294],[1439,2276,292,291,162,291],[0,1976,292,298,162,298],[0,1368,346,303,162,303],[1222,1052,361,304,170,304],[1218,1368,361,302,165,302],[638,1976,352,297,157,297],[1572,2572,361,284,139,284],[329,2863,361,283,135,283],[0,3149,361,276,135,276],[1539,2863,361,277,121,277],[0,2863,327,284,153,284],[940,2572,302,286,165,286],[692,2863,272,282,154,282],[1476,1673,284,299,167,299]],"slamReach":[[111,179],[136,176],[143,186],[182,217],[182,201],[112,164],[117,174],[95,169],[127,153],[121,188],[147,174],[181,214],[173,188],[141,158],[112,174],[119,168]],"kick3Reach":[[115,165],[112,179],[113,184],[163,184],[154,172],[116,171],[103,186],[99,190],[112,175],[119,191],[149,216],[154,190],[146,173],[119,177],[127,215],[163,213]]};
  XATL['medusa-x'] = {"power":[[1178,1265,249,300,137,300],[1060,1568,264,299,146,299],[823,1869,267,295,147,295],[924,2169,272,290,147,290],[1198,2169,269,290,147,290],[273,1869,271,297,151,297],[597,338,273,309,153,309],[1591,0,301,314,163,314],[872,338,290,309,151,309],[303,338,292,310,142,310],[0,338,301,313,155,313],[964,0,319,329,161,328],[1285,0,304,325,156,323],[648,0,314,332,162,331],[327,0,319,334,161,334],[0,0,325,336,163,334]],"snakes":[[1092,1869,273,294,152,294],[1367,1869,276,294,154,294],[1675,1568,296,298,158,298],[1429,1265,325,300,162,300],[1195,3304,440,255,146,255],[0,3564,452,255,126,255],[811,3564,452,249,112,249],[0,3304,446,258,111,258],[497,3821,255,242,138,242],[754,3821,258,242,134,242],[1014,3821,248,242,132,242],[0,3821,231,246,115,246],[1020,653,439,304,166,304],[0,653,452,306,161,306],[1164,338,452,308,143,308],[454,653,246,306,134,306]],"kick3":[[889,961,275,301,151,301],[336,2169,269,291,154,294],[359,2464,320,283,176,285],[0,1568,323,299,150,300],[870,1265,306,300,136,299],[325,1568,360,299,160,299],[702,653,316,305,160,306],[687,1568,371,299,182,300],[1461,653,384,302,165,302],[1166,961,315,301,155,302],[1326,1568,347,298,177,301],[1618,338,386,306,189,309],[1483,961,401,301,186,300],[0,961,321,302,152,301],[0,1265,274,301,148,301],[276,1265,270,301,143,300]],"sdash":[[1756,1265,279,300,155,300],[438,3031,242,266,160,266],[233,3821,262,245,166,246],[1265,3564,320,247,174,247],[454,3564,355,255,171,251],[1264,3821,403,240,198,239],[1587,3564,419,247,199,246],[1130,3031,464,262,216,262],[448,3304,444,258,186,256],[682,3031,446,266,190,263],[0,2752,441,277,194,274],[0,3031,436,271,203,268],[989,2464,391,282,162,285],[0,2169,334,293,159,293],[1645,1869,285,294,155,293],[323,961,279,302,163,301]],"jump":[[0,1869,271,298,137,298],[1596,3031,287,260,120,260],[0,2464,357,286,125,285],[1469,2169,330,287,165,294],[1382,2464,306,280,153,290],[1669,3821,323,220,161,260],[681,2464,306,283,153,292],[607,2169,315,291,158,295],[443,2752,325,275,163,287],[770,2752,303,275,152,287],[548,1265,320,301,160,300],[1075,2752,312,275,177,275],[894,3304,299,256,158,256],[1389,2752,294,274,156,274],[546,1869,275,296,153,294],[604,961,283,302,152,302]],"proj":[[0,4069,212,206,106,103]],"spawn":[229,155],"sdashReach":[[124,155],[83,160],[96,166],[145,174],[184,171],[205,198],[220,199],[248,216],[259,186],[255,190],[247,194],[233,203],[228,162],[176,159],[130,155],[116,163]],"kick3Reach":[[124,151],[116,154],[144,176],[173,150],[170,136],[200,160],[156,160],[189,182],[219,165],[160,155],[170,177],[197,189],[215,186],[168,152],[127,148],[128,143]]};
  const XFLIP = { 'medusa-x': true, 'aeternus-x3': true };   // sheets whose jump already paints its own somersault
  XATL['chiron-x'] = {"power":[[934,1375,246,300,133,300],[1152,1059,254,306,142,306],[1408,1059,270,305,143,305],[0,1375,305,302,151,302],[1531,727,316,315,141,315],[448,727,331,325,165,323],[1323,381,339,331,184,325],[341,381,367,336,165,327],[1116,0,373,352,186,329],[747,0,367,353,154,331],[0,0,379,379,173,336],[381,0,364,358,178,336],[0,381,339,344,169,336],[867,1059,283,311,143,310],[307,1375,250,301,137,301],[1182,1375,248,300,135,300]],"stampede":[[1680,1059,287,303,159,298],[0,1059,406,314,221,306],[0,727,446,330,252,319],[1491,0,497,344,249,332],[548,2272,463,279,230,271],[1533,2555,505,268,271,262],[0,2555,525,273,289,268],[527,2555,597,273,305,268],[0,2272,546,281,252,271],[1013,2272,560,279,278,270],[0,1679,563,298,292,287],[710,381,611,332,308,317],[1329,1679,551,295,252,295],[408,1059,457,313,230,313],[781,727,433,319,243,317],[1216,727,313,319,170,317]],"gallop":[[1432,1375,268,300,147,300],[0,2830,396,259,213,253],[416,1979,364,290,247,290],[0,1979,414,291,258,291],[1174,2830,409,255,233,255],[1585,2830,364,251,206,251],[777,2830,395,256,221,256],[398,2830,377,258,217,258],[1126,2555,405,273,217,273],[1575,2272,353,276,167,276],[782,1979,376,283,190,283],[923,1679,404,296,229,296],[1160,1979,399,282,211,282],[565,1679,356,297,222,297],[559,1375,373,301,217,301],[1702,1375,262,299,138,297]],"stampedeReach":[[129,159],[186,221],[194,252],[248,249],[233,230],[233,271],[237,289],[292,305],[294,252],[283,278],[271,292],[303,308],[298,252],[227,230],[190,243],[143,170]]};
  XATL['helios-x'] = {"cannon":[[274,1420,249,302,126,302],[525,1420,281,301,147,301],[1701,1091,303,310,161,310],[0,0,323,393,165,355],[850,1725,262,299,130,299],[1114,1725,287,299,111,299],[1059,746,319,339,86,303],[808,1420,291,301,148,301]],"boom3":[[0,1725,257,300,128,300],[259,1725,271,300,140,300],[532,1725,316,300,162,300],[1692,746,335,331,168,308],[325,0,333,363,164,340],[1380,746,310,332,164,332],[357,746,335,342,171,337],[366,1091,329,319,164,335]],"power":[[1101,1420,271,301,134,301],[1374,1420,279,301,142,306],[1655,1420,341,301,165,304],[694,746,363,341,179,306],[0,746,355,343,170,304],[1044,1091,373,317,183,308],[0,1091,364,327,191,310],[919,395,412,348,209,320],[1123,0,461,349,242,312],[1333,395,440,347,219,316],[660,0,461,352,236,310],[0,395,467,349,236,312],[469,395,448,349,226,328],[697,1091,345,319,187,302],[1419,1091,280,315,138,302],[0,1420,272,303,136,302]],"muzzle":[98,90],"boom3Reach":[[129,128],[130,140],[155,162],[168,168],[168,164],[147,164],[164,171],[166,164]]};
  XATL['minotaur-x'] = {"power":[[0,1266,236,301,107,300],[1396,960,259,302,131,302],[473,1870,254,296,117,295],[1494,1266,287,299,140,298],[0,1569,278,299,142,298],[280,1569,299,299,154,298],[238,1266,312,301,158,301],[1414,0,324,313,174,313],[395,0,348,328,180,327],[745,0,377,328,178,327],[0,0,393,343,187,337],[1124,0,288,327,140,327]],"roar":[[838,1266,280,300,125,300],[974,1569,315,297,146,297],[1120,1266,372,300,187,299],[482,653,392,305,200,304],[581,1569,391,299,200,299],[1291,1569,371,297,191,297],[0,345,400,306,187,306],[876,653,429,305,162,305],[402,345,447,306,168,306],[851,345,455,306,156,306],[1308,345,455,306,168,306],[963,960,431,304,171,304],[1307,653,415,305,175,305],[1010,1870,316,291,158,291],[1328,1870,282,291,130,291],[729,1870,279,295,129,295]],"whirl":[[552,1266,284,300,140,300],[396,2457,316,264,165,264],[1485,2457,349,235,178,235],[1096,2457,387,250,182,250],[714,2457,380,259,186,259],[0,2457,394,265,183,265],[0,2168,446,287,209,286],[448,2168,446,286,214,286],[0,960,478,304,236,239],[480,960,481,304,239,240],[0,653,480,305,240,240],[0,1870,471,296,239,231],[896,2168,484,281,233,280],[0,2724,478,234,237,235],[1382,2168,332,272,151,271],[1657,960,327,301,153,301]],"whirlReach":[[144,140],[151,165],[171,178],[205,182],[195,186],[211,183],[237,209],[232,214],[242,236],[242,239],[240,240],[232,239],[250,233],[241,237],[182,151],[174,153]]};
  XATL['vulcan-x'] = {"power":[[0,966,244,301,114,300],[1726,654,259,303,122,302],[601,1269,274,296,122,296],[251,2151,274,277,117,277],[476,1570,276,288,118,288],[877,1269,294,296,139,296],[0,1269,306,299,146,299],[246,966,317,301,154,298],[1043,330,320,313,185,310],[727,330,314,320,181,318],[1318,0,320,323,174,320],[993,0,323,324,165,321],[0,0,332,328,184,318],[334,0,329,328,172,318],[665,0,326,328,162,324],[1640,0,284,323,143,323]],"lava":[[565,966,264,300,122,306],[1428,966,371,299,225,301],[380,330,345,321,188,319],[0,330,378,322,197,319],[919,654,383,307,195,303],[0,2704,429,253,198,252],[1334,2431,463,263,204,261],[0,1570,474,293,213,292],[996,2151,422,273,208,270],[414,2431,436,269,224,269],[1420,2151,469,273,219,273],[852,2431,480,268,215,268],[527,2151,467,276,209,279],[1441,1865,443,281,174,281],[0,2431,412,271,143,272],[0,2151,249,278,107,276]],"throw":[[831,966,259,300,134,300],[1092,966,334,300,143,300],[0,654,466,310,198,310],[1365,330,418,311,249,311],[1304,654,420,306,171,306],[1054,1570,425,284,141,284],[1481,1570,267,284,87,284],[1750,1570,264,284,88,284],[754,1570,298,285,113,285],[0,1865,493,284,109,284],[495,1865,507,284,121,284],[1004,1865,435,284,132,284],[468,654,449,308,222,308],[1173,1269,318,296,144,296],[308,1269,291,299,150,299],[1493,1269,282,296,135,295]],"proj":[[431,2704,448,132,385,67]],"spawn":[280,196],"lavaReach":[[142,122],[146,225],[157,188],[182,197],[188,195],[232,198],[259,204],[261,213],[214,208],[212,224],[250,219],[265,215],[258,209],[269,174],[269,143],[142,107]]};
  XATL['diana-x'] = {"eagle":[[1548,2088,210,301,109,299],[1386,1444,342,319,191,318],[818,382,355,359,200,357],[0,0,402,380,202,375],[404,0,420,379,198,374],[1308,0,447,368,205,368],[0,1098,470,344,230,344],[797,1098,496,342,240,346],[355,2985,468,282,218,283],[1409,2697,461,284,235,284],[824,2088,480,303,250,297],[1478,2395,481,297,241,295],[396,746,416,348,196,348],[814,746,421,348,213,348],[531,3269,280,266,195,266],[1351,2985,203,281,177,280]],"kick3":[[0,2395,210,300,112,300],[1079,2985,270,281,194,282],[0,3549,342,228,227,229],[782,3549,402,206,193,209],[813,3269,235,265,122,265],[418,2697,323,285,147,286],[0,2985,353,282,168,284],[743,2697,402,285,200,288],[0,2697,416,286,178,263],[1025,1777,289,307,215,285],[1050,3269,419,247,253,273],[344,3549,436,228,232,277],[195,3269,334,271,170,274],[808,1444,350,326,198,329],[333,382,483,360,211,360],[826,0,480,378,260,378]],"volley":[[1760,2088,196,301,101,300],[1147,2697,260,285,132,284],[1316,1777,292,307,98,306],[1730,1444,302,315,138,314],[472,1098,323,343,135,343],[1629,746,329,345,116,345],[0,1444,360,331,115,331],[1306,2088,240,303,70,303],[361,1777,308,308,132,307],[0,382,331,362,170,362],[212,2395,255,300,127,300],[1160,1444,224,324,105,323]],"power":[[469,2395,210,300,107,300],[681,2395,289,300,149,299],[972,2395,291,300,150,299],[488,2088,334,304,167,299],[1610,1777,342,307,178,296],[671,1777,352,308,182,297],[0,1777,359,309,182,295],[1643,1098,396,334,209,315],[1175,382,379,351,183,338],[1237,746,390,348,191,335],[1556,382,387,350,209,335],[0,746,394,350,185,338],[1295,1098,346,339,153,338],[362,1444,444,330,146,330],[0,2088,486,305,146,304],[1556,2985,461,281,139,280]],"slide":[[1265,2395,211,300,105,300],[825,2985,252,282,136,282],[1724,3269,261,242,140,242],[1452,3549,340,196,195,196],[401,3973,347,171,198,171],[1195,3973,376,158,217,158],[1573,3973,414,154,229,154],[750,3973,443,171,251,165],[1252,3779,422,180,241,175],[0,3779,416,192,224,192],[832,3779,418,188,231,188],[418,3779,412,190,229,190],[0,3973,399,175,216,173],[1186,3549,264,202,135,201],[1471,3269,251,246,134,245],[0,3269,193,278,96,278]],"proj":[[0,4150,164,84,123,42]],"spawn":[293,212],"eagleReach":[[101,109],[151,191],[154,200],[200,202],[222,198],[243,205],[240,230],[256,240],[250,218],[226,235],[230,250],[240,241],[220,196],[209,213],[85,195],[26,177]],"kick3Reach":[[97,112],[76,194],[115,227],[209,193],[112,122],[177,147],[185,168],[202,200],[238,178],[74,215],[166,253],[204,232],[164,170],[152,198],[272,211],[220,260]]};
  XATL['cerberus-x'] = {"breath":[[1279,1862,409,300,197,300],[0,2466,409,299,194,299],[908,946,413,304,199,303],[1323,946,417,304,202,304],[0,1253,446,304,202,304],[922,1253,444,303,201,303],[448,1253,472,304,198,304],[0,321,526,314,199,314],[0,4516,377,275,173,275],[1364,4233,362,277,169,277],[1008,4233,354,279,171,279],[919,3945,356,281,173,279],[1335,321,391,308,191,308],[528,321,385,310,199,310],[418,0,407,318,207,318],[0,0,416,319,207,318]],"power":[[0,1559,388,301,191,300],[920,2767,395,294,196,291],[879,2466,400,298,200,296],[411,2466,466,299,228,298],[0,3945,434,286,209,285],[1256,3360,449,290,216,288],[972,3065,450,292,223,290],[390,1559,492,301,241,288],[1368,1253,442,302,213,279],[974,637,451,306,216,281],[827,0,455,316,222,266],[1284,0,485,316,233,295],[0,2164,442,300,215,280],[0,3360,418,291,207,289],[420,3360,418,291,209,290],[0,3653,409,290,201,289]],"bark":[[0,1862,411,300,209,299],[413,1862,417,300,214,299],[832,1862,445,300,234,300],[0,637,489,307,242,301],[0,2767,466,296,214,291],[1424,3065,465,291,225,291],[468,2767,450,295,233,295],[476,3065,494,292,242,292],[379,4516,474,268,225,267],[855,4516,498,268,233,267],[1355,4516,494,265,236,264],[489,4233,517,280,244,280],[1427,637,482,305,221,305],[491,637,481,307,214,307],[0,946,410,305,210,305],[915,321,418,308,224,308]],"pounce":[[884,1559,385,301,187,300],[840,3360,414,291,201,291],[1317,2767,434,293,217,293],[0,3065,474,293,230,291],[436,3945,481,284,281,255],[1277,3945,487,281,279,255],[0,4233,487,281,271,264],[412,946,494,305,218,268],[1271,1559,503,301,234,295],[411,3653,500,289,216,285],[913,3653,500,288,226,288],[1415,3653,482,287,228,287],[1281,2466,481,297,240,296],[444,2164,409,300,204,300],[855,2164,400,300,192,300],[1257,2164,398,300,192,300]],"proj":[[1851,4516,153,146,96,73]],"spawn":[266,118],"barkReach":[[202,209],[202,214],[210,234],[246,242],[252,214],[240,225],[217,233],[252,242],[249,225],[265,233],[258,236],[273,244],[261,221],[267,214],[200,210],[194,224]]};
  XATL['pegasus-x'] = {"gust":[[317,1508,305,301,167,301],[1086,1161,346,318,181,304],[668,412,364,377,187,362],[1507,0,490,389,227,365],[369,794,375,363,153,351],[0,794,367,365,139,356],[0,0,297,410,148,402],[806,0,305,397,144,395]],"proj":[[299,0,167,410,83,402]],"power":[[624,1508,313,301,169,301],[1434,1161,301,305,159,305],[0,1508,315,305,193,304],[391,1161,329,338,179,325],[1034,412,334,372,171,354],[0,412,329,380,179,367],[468,0,336,409,187,363],[331,412,335,379,183,362]],"bolt":[[939,1508,308,301,180,300],[1550,794,347,345,193,344],[1370,412,383,371,206,370],[1113,0,392,397,208,394],[1191,794,357,352,156,351],[0,1161,389,345,148,344],[746,794,443,357,146,356],[722,1161,362,337,189,337]],"wspear":[[1249,1508,311,300,170,300],[717,1815,331,285,239,285],[0,2114,340,278,251,278],[1510,1815,452,282,268,282],[323,1815,392,290,167,283],[1050,1815,458,285,217,277],[1562,1508,405,299,169,289],[0,1815,321,297,143,297]],"spawn":[207,0],"muzzle":[294,189],"wspearReach":[[141,170],[93,239],[89,251],[184,268],[225,167],[241,217],[236,169],[178,143]]};
  XATL['neptune-x'] = {"power":[[1318,1600,356,301,138,301],[1275,1294,381,303,155,303],[1614,977,403,304,168,304],[0,1294,418,304,177,304],[385,977,438,312,181,310],[440,657,436,317,177,316],[0,657,438,318,176,317],[1431,330,460,321,181,319],[956,0,468,326,188,326],[0,330,476,325,182,325],[1426,0,476,326,184,326],[0,0,476,328,177,328],[478,0,476,328,191,328],[478,330,476,325,204,325],[878,657,476,317,202,316],[956,330,473,323,210,322]],"lunge":[[0,2208,372,300,144,300],[1642,2208,387,295,187,296],[1495,2807,454,264,210,266],[1539,3104,458,250,200,252],[481,3370,441,242,173,262],[368,4074,478,205,215,225],[840,3851,488,212,218,232],[1427,3616,500,223,211,254],[0,3370,479,244,182,295],[0,3104,478,264,179,306],[366,3851,472,215,178,215],[924,3370,454,238,173,238],[0,2510,446,295,168,295],[0,1905,414,301,163,301],[1356,657,395,315,146,315],[0,977,383,315,143,315]],"breath":[[416,1905,385,301,144,301],[803,1905,392,301,143,301],[825,977,393,306,138,306],[1220,977,392,306,138,306],[420,1294,409,304,134,304],[1197,1905,402,301,118,301],[374,2208,452,300,115,300],[448,2510,457,295,110,295],[828,2208,464,296,102,296],[907,2510,464,295,87,295],[1373,2510,464,295,79,295],[0,2807,464,295,79,295],[0,1600,467,303,87,301],[469,1600,453,303,92,303],[831,1294,442,304,103,303],[924,1600,392,303,117,303]],"viper":[[1601,1905,347,300,172,300],[807,2807,349,279,179,279],[480,3104,351,260,182,260],[0,3616,351,233,186,233],[718,3616,360,227,185,227],[1330,3851,362,208,186,209],[0,4074,366,205,186,217],[1380,3370,370,236,189,238],[833,3104,370,257,188,257],[353,3616,363,228,187,248],[0,3851,364,221,186,240],[1080,3616,345,225,183,244],[1205,3104,332,254,172,255],[1158,2807,335,272,174,272],[466,2807,339,287,174,288],[1294,2208,346,295,174,295]],"muzzle":[372,166],"viperReach":[[176,172],[170,179],[169,182],[165,186],[174,185],[176,186],[179,186],[181,189],[183,188],[176,187],[178,186],[162,183],[160,172],[162,174],[165,174],[172,174]]};
  XATL['hades-x'] = {"power":[[1589,2255,422,399,236,398],[718,2255,444,400,215,400],[989,556,440,433,207,428],[510,556,477,445,179,435],[459,0,470,552,159,544],[0,0,457,554,170,545],[931,0,450,504,219,504],[1383,0,437,457,220,457]],"ddash":[[1164,2255,423,399,236,401],[476,1850,400,401,248,404],[459,2658,412,398,252,398],[1067,3059,464,391,270,389],[1433,3459,456,380,241,382],[0,556,508,453,254,454],[502,3459,440,385,216,386],[708,1011,418,409,223,409]],"army":[[0,2658,457,399,250,396],[1128,1011,507,408,250,408],[0,1440,552,408,248,408],[0,1011,706,427,250,425],[0,4223,625,370,200,370],[0,4967,614,363,212,365],[627,4223,620,370,207,368],[1249,4223,739,370,189,368],[616,4967,630,361,175,359],[0,5332,634,359,194,359],[1396,4595,621,366,193,366],[1108,3847,750,371,191,370],[554,1440,663,406,212,406],[873,2658,592,398,220,399],[878,1850,489,401,252,401],[0,1850,474,403,274,401]],"spear":[[1467,2658,449,398,243,398],[0,3059,492,398,248,398],[494,3059,571,398,254,398],[0,2255,716,401,248,401],[0,4595,631,370,197,370],[0,3847,528,374,190,372],[530,3847,576,374,233,372],[919,4595,475,368,221,372],[636,5332,445,348,192,348],[1541,5332,452,341,199,343],[1083,5332,456,344,202,343],[1248,4967,442,360,188,355],[1219,1440,466,404,212,406],[944,3459,487,384,233,384],[0,3459,500,386,247,384],[1533,3059,449,389,252,386]],"boom":[[633,4595,284,370,143,365]],"proj":[[0,5693,230,163,159,71]],"reach":550,"spawn":[278,210],"ddashReach":[[187,236],[152,248],[160,252],[193,270],[215,241],[253,254],[224,216],[196,223]]};
  const TS3 = {
    chiron: { mv: 'stampede', set: 'chiron-x', a: 'stampede', name: 'Stallion Stampede', T: 1.5, f: [5, 12], dmg: 15, push: 460 },
    helios: { mv: 'boom3', set: 'helios-x', a: 'boom3', name: 'Self Destruct', T: 1.0, f: [5, 7], dmg: 22, push: 520, both: true, self: 0.08 },
    minotaur: { mv: 'whirl', set: 'minotaur-x', a: 'whirl', name: 'Whirlwind Horn', T: 1.3, f: [6, 12], dmg: 15, push: 440, dash: 620 },
    vulcan: { mv: 'lava', set: 'vulcan-x', a: 'lava', name: 'Molten Rock Strike', T: 1.45, f: [6, 13], dmg: 15, push: 440, burn: 2 },
    diana: { mv: 'eagle', set: 'diana-x', a: 'eagle', name: 'Golden Eagle', T: 1.45, f: [4, 11], dmg: 14, push: 420 },
    cerberus: { mv: 'bark', set: 'cerberus-x', a: 'bark', name: 'Flaming Bark', T: 1.4, f: [7, 12], dmg: 15, push: 440, burn: 2 },
    pegasus: { mv: 'wspear', set: 'pegasus-x', a: 'wspear', name: 'Winged Spear', T: 1.0, f: [3, 6], dmg: 15, push: 460, dash: 720 },
    neptune: { mv: 'viper', set: 'neptune-x', a: 'viper', name: 'Viper Strike', T: 1.4, f: [5, 9], dmg: 15, push: 440, dash: 320 },
    hades: { mv: 'ddash', set: 'hades-x', a: 'ddash', name: 'Dreadful Dash', T: 1.0, f: [4, 6], dmg: 16, push: 480, dash: 760 },
    medusa: { mv: 'sdash', set: 'medusa-x', a: 'sdash', name: 'Gorgon Rush', T: 1.3, f: [7, 11], dmg: 15, push: 460, dash: 650, poison: 3 },
    marcus: { mv: 'upper', set: 'marcus-x3', a: 'upper', name: 'Jupiter\'s Uppercut', T: 1.3, f: [4, 10], dmg: 16, push: 420, tall: 1.8 },
    colossus: { mv: 'slam', set: 'colossus-x', a: 'slam', name: 'Thunder Quake', T: 1.6, f: [10, 12], dmg: 17, push: 480, both: true, lift: [4.5, 9, 120] },
    mars: { mv: 'wolves', set: 'mars-x3', a: 'wolves', name: 'Wolves of Mars', T: 1.1, f: [4, 7], dmg: 16, push: 460 },
  };   // third specials: back, back, down + heavy punch
  XATL['marcus-x3'] = {"upper":[[1411,364,289,300,159,300],[284,1003,292,276,161,272],[1157,1003,294,261,165,254],[1453,1003,310,261,172,252],[279,708,291,292,149,263],[575,364,263,313,142,283],[0,364,276,342,151,313],[603,0,301,357,171,327],[310,0,291,360,150,348],[0,0,308,362,165,350],[906,0,304,357,165,346],[1212,0,303,355,165,344],[1517,0,295,344,154,337],[278,364,295,336,154,331],[857,708,287,287,163,285],[1702,364,289,299,160,299]],"kick3":[[840,364,276,300,147,306],[0,1003,282,276,156,281],[578,1003,277,264,143,271],[295,1281,268,259,143,264],[868,1281,300,250,147,252],[572,708,283,288,140,291],[857,1003,298,263,152,266],[1410,708,269,280,142,279],[0,708,277,293,147,297],[1118,364,291,300,154,304],[1681,708,319,278,159,281],[0,1281,293,260,138,264],[1170,1281,286,243,141,248],[1458,1281,311,229,148,233],[565,1281,301,254,129,259],[1146,708,262,282,123,282]],"upperReach":[[130,159],[132,161],[128,165],[138,172],[142,149],[121,142],[125,151],[130,171],[141,150],[143,165],[139,165],[138,165],[141,154],[140,154],[125,163],[129,160]],"kick3Reach":[[128,147],[127,156],[134,143],[124,143],[153,147],[143,140],[146,152],[127,142],[129,147],[137,154],[159,159],[156,138],[145,141],[163,148],[172,129],[139,123]]};
  XATL['mars-x3'] = {"kick3":[[0,666,417,302,247,302],[495,970,433,290,286,290],[930,970,548,290,333,290],[0,1266,757,290,353,290],[0,1558,717,286,331,286],[1400,1558,569,284,303,284],[0,1846,555,284,279,284],[719,1558,679,286,310,286],[1046,1846,719,279,334,279],[0,2132,612,279,297,279],[614,2132,578,278,290,278],[759,1266,605,288,316,288],[705,0,557,326,278,326],[1264,0,593,326,309,326],[0,338,584,326,295,326],[0,0,703,336,381,326]],"wolves":[[419,666,307,300,176,300],[1525,338,430,308,212,310],[586,338,421,310,203,311],[1009,338,514,309,245,311],[728,666,451,299,189,299],[1181,666,478,299,215,299],[0,970,493,294,215,294],[557,1846,487,281,199,281]],"wolvesReach":[[131,176],[218,212],[218,203],[269,245],[262,189],[262,215],[277,215],[288,199]],"kick3Reach":[[171,247],[147,286],[216,333],[403,353],[386,331],[266,303],[276,279],[369,310],[384,334],[316,297],[288,290],[290,316],[279,278],[284,309],[290,295],[322,381]]};
  const END_SHIFT = { 'mars-x3/wolves': 44, 'diana-x/eagle': 38, 'neptune-x/viper': -19, 'colossus-x/slam': -18, 'minotaur-x/whirl': -18, 'pegasus-x/wspear': -18, 'hades-x/ddash': -17,
    'neptune-x/breath': -51, 'neptune-x/lunge': -39, 'chiron-x/gallop': 48, 'mars-x3/kick3': 45, 'medusa-x/snakes': 22 };   // measured in QA
  XATL['aeternus-x3'] = {"jump":[[772,1854,283,346,240,345],[255,5913,251,292,229,289],[491,797,254,352,225,342],[572,0,307,399,247,399],[0,0,296,425,240,425],[1155,0,295,379,240,192],[0,427,297,368,244,174],[881,0,272,393,238,393],[298,0,272,401,232,401],[1709,0,300,372,237,372],[251,4602,291,330,235,329],[983,5913,295,283,233,278],[1280,5913,274,283,227,278],[0,5913,253,307,226,303],[240,1152,243,350,217,346],[1452,0,255,376,217,372]],"heavy":[[160,2551,267,345,135,345],[1212,3926,269,335,137,336],[1749,3926,273,334,141,335],[1208,4934,272,325,139,325],[604,5264,270,323,136,323],[469,4934,270,326,138,326],[0,1504,295,348,145,348],[299,427,289,367,146,367],[1234,427,307,355,139,355],[1347,4266,277,332,128,332],[814,4602,267,329,133,330],[1083,4602,264,329,131,330],[544,4602,268,330,134,330],[1483,3926,264,335,132,334],[1078,3243,262,339,129,339],[429,2551,261,345,130,343]],"flip":[[949,1152,262,349,223,346],[754,5913,227,290,231,290],[778,6222,278,233,261,233],[1241,5590,325,312,257,312],[730,5590,263,313,221,301],[514,6222,262,258,222,258],[1556,5913,253,270,227,270],[508,5913,244,291,245,291],[155,3926,264,337,223,337],[215,4934,252,327,230,169],[0,6222,242,270,224,270],[1058,6222,262,227,236,227],[244,6222,268,261,225,261],[252,5590,231,315,217,315],[297,1504,245,347,221,344],[590,427,249,366,222,363]],"lkick":[[692,2551,223,345,114,345],[0,2899,211,342,107,342],[1661,2551,196,343,108,343],[544,1504,194,347,108,347],[1543,427,205,353,109,353],[1750,427,209,353,107,353],[1040,427,192,358,102,358],[841,427,197,359,115,359],[747,797,240,352,135,352],[989,797,275,352,136,352],[1266,797,269,352,130,352],[1213,1152,288,349,130,349],[1503,1152,249,349,119,349],[1754,1152,188,349,120,349],[1537,797,188,351,114,351],[0,797,209,353,113,353]],"hkick":[[917,2551,236,345,121,347],[1342,3243,235,339,121,341],[1626,4266,211,332,121,332],[0,4934,213,328,125,332],[741,4934,233,326,140,332],[1349,4602,247,329,138,332],[1598,4602,257,329,145,332],[1579,3243,234,339,156,345],[0,3243,292,340,152,345],[213,2899,290,342,145,347],[1057,1854,280,346,139,351],[740,1504,277,347,136,351],[211,797,278,353,142,358],[294,3243,248,340,134,344],[1424,2551,235,344,135,343],[1339,1854,238,346,138,345]],"special":[[1727,797,247,350,145,347],[0,1152,238,350,140,347],[485,1152,234,349,138,346],[721,1152,226,349,133,346],[0,4602,249,330,148,326],[421,3926,267,336,150,333],[1178,5264,239,322,138,319],[1568,5590,340,309,146,306],[1684,5264,280,321,142,318],[1419,5264,263,322,144,319],[0,5590,250,321,144,318],[485,5590,243,313,138,310],[995,5590,244,312,138,308],[976,4934,230,325,136,321],[1111,4266,234,332,138,328],[690,3926,239,336,140,332]],"idle":[[1579,1854,198,346,113,345],[1019,1504,197,347,110,346],[1218,1504,201,347,115,346],[1421,1504,242,347,144,346],[1665,1504,252,347,147,346],[0,1854,249,347,144,346],[251,1854,255,347,145,346],[508,1854,262,347,144,346],[1779,1854,261,346,143,346],[0,2203,256,346,144,346],[258,2203,256,346,144,346],[516,2203,200,346,115,346],[718,2203,199,346,114,346],[919,2203,197,346,110,346],[1118,2203,197,346,110,346],[1317,2203,194,346,108,346]],"light":[[1513,2203,265,346,135,345],[1155,2551,267,345,137,345],[505,2899,272,342,143,342],[0,4266,273,334,142,334],[275,4266,271,334,141,334],[548,4266,279,333,149,333],[1482,4934,286,324,147,324],[0,5264,305,324,158,323],[876,5264,300,323,153,323],[307,5264,295,324,148,324],[829,4266,280,333,150,333],[931,3926,279,336,148,336],[511,3585,265,338,135,338],[0,3585,262,339,132,339],[957,2899,263,341,133,341],[1780,2203,261,346,131,346]],"walk":[[0,2551,158,346,79,340],[1222,2899,157,341,84,340],[779,2899,176,342,90,340],[544,3243,200,340,103,340],[746,3243,174,340,105,340],[1381,2899,215,341,119,340],[264,3585,245,339,119,340],[1598,2899,224,341,121,340],[778,3585,235,338,132,338],[1015,3585,236,338,127,338],[1253,3585,231,338,126,338],[1486,3585,203,338,115,338],[1691,3585,187,338,106,338],[1880,3585,159,338,79,338],[0,3926,153,338,75,338],[922,3243,154,340,73,338]],"idleReach":[[85,113],[87,110],[87,115],[98,144],[106,147],[105,144],[111,145],[117,144],[118,143],[112,144],[113,144],[85,115],[85,114],[87,110],[88,110],[86,108]],"walkReach":[[80,79],[73,84],[86,90],[97,103],[68,105],[96,119],[126,119],[103,121],[103,132],[109,127],[105,126],[88,115],[81,106],[80,79],[79,75],[81,73]],"lightReach":[[130,135],[130,137],[129,143],[131,142],[130,141],[130,149],[138,147],[147,158],[147,153],[147,148],[130,150],[131,148],[130,135],[130,132],[130,133],[130,131]],"heavyReach":[[132,135],[132,137],[133,141],[133,139],[134,136],[132,138],[150,145],[143,146],[167,139],[149,128],[134,133],[133,131],[134,134],[132,132],[133,129],[131,130]],"lkickReach":[[109,114],[104,107],[89,108],[86,108],[96,109],[102,107],[90,102],[83,115],[105,135],[139,136],[139,130],[158,130],[130,119],[68,120],[74,114],[97,113]],"hkickReach":[[115,121],[114,121],[90,121],[88,125],[92,140],[108,138],[112,145],[78,156],[140,152],[145,145],[141,139],[141,136],[136,142],[114,134],[100,135],[99,138]],"jumpReach":[[42,240],[22,229],[29,225],[60,247],[56,240],[55,240],[53,244],[33,238],[39,232],[63,237],[56,235],[62,233],[48,227],[26,226],[26,217],[39,217]],"flipReach":[[39,223],[-4,231],[17,261],[68,257],[42,221],[39,222],[27,227],[-1,245],[41,223],[23,230],[17,224],[26,236],[42,225],[14,217],[24,221],[26,222]],"specialReach":[[102,347],[98,347],[96,346],[93,346],[101,326],[117,333],[101,319],[194,306],[138,318],[119,319],[106,318],[105,310],[106,308],[94,321],[96,328],[99,332]]};
  const XIMG = {}; const xImg = (set) => XIMG[set] || (XIMG[set] = img(XSETS[set]));
  const XSET_OF = { marcus: 'marcus-x', mars: 'mars-x', colossus: 'colossus-x', medusa: 'medusa-x', chiron: 'chiron-x', helios: 'helios-x', minotaur: 'minotaur-x', vulcan: 'vulcan-x', diana: 'diana-x', cerberus: 'cerberus-x', pegasus: 'pegasus-x', neptune: 'neptune-x', hades: 'hades-x' };
  const ALL = Object.assign({}, ATLAS, EATLAS, XATLAS, MATLAS, FATLAS, AATLAS, GENERATED, MARS_ATTACK_ATLAS, HADES_ATLAS, XATL);
  const imgFor = (set) => (set === 'hades16' ? hadesImg() : XSETS[set] ? xImg(set) : null) || MARS_ATTACK_IMAGES[set] || (GENERATED[set] ? generatedImg(set) : AATLAS[set] ? atkImg(set) : FATLAS[set] ? FIGHTIMG : set === 'boss' || set === 'bfx' ? BOSSIMG : MATLAS[set] ? MARCUSIMG : XATLAS[set] ? ELITEIMG : EATLAS[set] ? ENEMYIMG : SPR);
  const PIXEL = new Set(['knight', 'archer', 'commander', 'priestess', 'warrior', 'fx']);
  function frameOf(set, anim, i) { const fr = ALL[set] && ALL[set][anim]; if (!fr) return null; return fr[((Math.floor(i) % fr.length) + fr.length) % fr.length]; }
  function spr(g, set, anim, i, x, y, face = 1, scale = 1, alpha = 1) {
    const f = frameOf(set, anim, i); const im = imgFor(set); if (!f || !im.complete || !im.naturalWidth) return;
    const [sx, sy, w, h, ax, ay] = f;
    g.save(); if (alpha !== 1) g.globalAlpha *= alpha; g.imageSmoothingEnabled = !PIXEL.has(set); g.imageSmoothingQuality = 'high'; // painted art is scaled smoothly; only true pixel art stays nearest-neighbour
    g.translate(Math.round(x), Math.round(y)); if (face < 0) g.scale(-1, 1);
    g.drawImage(im, sx, sy, w, h, -ax * scale, -ay * scale, w * scale, h * scale); g.restore();
  }
  const BGN = ['bg-pantheon', 'bg-tesla', 'bg-planets', 'bg-orbs', 'bg-eternity', 'bg-underworld', 'bg-pluto', 'bg-sketch', 'bg-chamber', 'bg-lab', 'bg-battlefield', 'bg-colosseum', 'bg-hades', 'bg-gate', 'bg-sea', 'bg-gorgon', 'bg-labyrinth', 'bg-forge', 'bg-chiron', 'bg-diana'];
  const LOCAL_BG = ['bg-battlefield', 'bg-colosseum', 'bg-hades', 'bg-gate', 'bg-sea', 'bg-gorgon', 'bg-labyrinth', 'bg-forge', 'bg-chiron', 'bg-diana'];   // stages painted for the Arena live in fight/, the rest are shared with the Quest
  const BGS = new Proxy([], { get: (t, k) => (typeof k === 'string' && /^\d+$/.test(k) && BGN[k] ? (t[k] || (t[k] = img((LOCAL_BG.includes(BGN[k]) ? '' : Q) + BGN[k] + '.webp?v=3'))) : t[k]) });   // each backdrop downloads only when its stage comes up (they're full resolution now)

  /* ================= the roster =================
     each fighter: frames for idle/walk/jump/light/heavy/special/hurt/ko, size, speed, and a special move */
  const H = (set, a, frames) => ({ set, a, f: frames });   // frames: list of frame indexes, or omitted for all
  function std(set) { return { idle: H(set, 'idle'), walk: H(set, 'walk'), jump: H(set, 'jump'), light: H(set, 'attack', [0, 1]), heavy: H(set, 'attack'), special: H(set, 'attack'), hurt: H(set, 'hurt'), ko: H(set, 'die'), victory: H(set, 'idle') }; }
  function elite(set) { return { idle: H(set, 'idle'), walk: H(set, 'walk'), jump: H(set, 'wind'), light: H(set, 'attack'), heavy: H(set, 'wind', [0]), heavyHit: H(set, 'attack'), special: H(set, 'special'), hurt: H(set, 'recover'), ko: null, victory: H(set, 'wind') }; }
  const FA = (id) => { const s = 'f_' + id, x = 'a_' + id, a = {}; ['idle', 'walk', 'jump', 'light', 'heavy', 'lkick', 'hkick', 'special', 'hurt', 'ko', 'victory'].forEach((k) => { a[k] = AATLAS[x] && AATLAS[x][k] ? H(x, k) : FATLAS[s] && FATLAS[s][k] ? H(s, k) : null; }); return a; };
  const HADES_ANIMS = {};
  for (const move of Object.keys(HADES_KEYS)) HADES_ANIMS[move] = H('hades16',move);
  HADES_ANIMS.ko = null;
  const PT = (id) => { const a = { portrait: id }; ['idle', 'walk', 'jump', 'light', 'heavy', 'special', 'hurt', 'victory'].forEach((k) => { a[k] = H('p_' + id, 'idle'); }); a.ko = null; return a; };
  const LG = (id) => { const s = 'g_' + id; return { idle: H(s, 'idle'), walk: H(s, 'walk'), jump: H(s, 'jump'), light: H(s, 'light'), heavy: H(s, 'heavy'), special: H(s, 'special'), hurt: H(s, 'hurt'), ko: null, victory: H(s, 'special') }; };
  const ROSTER = [
    { id: 'marcus', name: 'Marcus Aurelius', title: 'The Tesla Legate', size: 1.0, speed: 250, hp: 100, anims: FA('marcus'),
      special: { kind: 'proj', name: 'Lightning Wave', set: 'bfx', a: 'orb', sc: 1.0, speed: 520, col: ['#8fe6ff', '#ffffff', '#57b6ff'] }, quote: 'You have power over your mind, not outside events.' },
    { id: 'mars', name: 'Mars Warforge', title: 'God of the Legions', size: 1.04, speed: 255, hp: 105, anims: Object.assign(FA('mars'), { ko: null }),
      special: { kind: 'dash', name: 'Crimson Cleave', dist: 320, col: ['#ff4a3d', '#ffd27a', '#ffffff'] }, quote: 'War is my forge, and you are the iron.' },
    { id: 'colossus', name: 'Augustus Colossus', title: 'The Living Statue', size: 1.15, speed: 215, hp: 120, anims: FA('colossus'),
      special: { kind: 'proj', name: 'Thunder Fist', set: 'fx2', a: 'colossus', sc: 1.2, speed: 500, col: ['#57b6ff', '#ffffff', '#bfe6ff'] }, quote: 'Empires crumble. Marble endures.' },
    { id: 'medusa', name: 'Medusa Technomancer', title: 'Gaze of Stone', size: 1.0, speed: 245, hp: 95, anims: FA('medusa'),
      special: { kind: 'proj', name: 'Hex Sigil', set: 'fx2', a: 'medusa', sc: 1.1, speed: 430, col: ['#c070ff', '#ffffff', '#7b3fa0'] }, quote: 'Look at me. I insist.' },
    { id: 'minotaur', name: 'Minotaur Engine', title: 'Beast of the Labyrinth', size: 1.1, speed: 235, hp: 115, anims: FA('minotaur'),
      special: { kind: 'dash', name: 'Gore Charge', dist: 360, col: ['#ff9a3d', '#ffd27a', '#ffffff'] }, quote: 'Every maze ends with me.' },
    { id: 'vulcan', name: 'Vulcan Forge', title: 'Smith of the Gods', size: 1.08, speed: 225, hp: 120, anims: FA('vulcan'),
      special: { kind: 'wave', name: 'Magma Hammer', col: ['#ff9a3d', '#ffd27a', '#ff4a1a'] }, quote: 'I forged the thunderbolts. I can forge your defeat.' },
    { id: 'chiron', name: 'Chiron Astronomer', title: 'Archer of the Stars', size: 1.12, speed: 265, hp: 100, anims: FA('chiron'),
      special: { kind: 'proj', name: 'Star Chart', set: 'fx2', a: 'chiron', sc: 1.0, speed: 460, col: ['#ffd27a', '#ffffff', '#e7a227'] }, quote: 'The stars told me how this ends.' },
    { id: 'diana', name: 'Diana Hunter', title: 'Moon of the Forest', size: 1.0, speed: 280, hp: 90, anims: FA('diana'),
      special: { kind: 'proj', name: 'Emerald Arrow', set: 'fx2', a: 'diana', sc: 1.2, speed: 760, col: ['#b6ff4a', '#ffffff', '#4ad84a'] }, quote: 'I never miss. I only wait.' },
    { id: 'cerberus', name: 'Cerberus Unit', title: 'Hound of the Gate', size: 1.0, speed: 270, hp: 110, anims: FA('cerberus'),
      special: { kind: 'breath', name: 'Hellfire Blast', dist: 340, col: ['#ff6a1a', '#ffd27a', '#ffffff'] }, quote: 'Three heads. Zero mercy.' },
    { id: 'pegasus', name: 'Pegasus Drone', title: 'Skyfire Assault', size: 1.05, speed: 290, hp: 92, anims: FA('pegasus'),
      special: { kind: 'gust', name: 'Tempest Gale', dist: 380, col: ['#56c9ff', '#ffffff', '#bfe6ff'] }, quote: 'The sky was never your side of the arena.' },
    { id: 'helios', name: 'Helios Orb', title: 'Solar Furnace', size: 0.95, speed: 240, hp: 98, hover: 26, anims: FA('helios'),
      special: { kind: 'beam', name: 'Supernova Beam', len: 560, col: ['#ffc24b', '#ffffff', '#ffe28a'] }, quote: 'I do not fight. I simply shine.' },
    { id: 'neptune', name: 'Neptune Leviathan', title: 'Abyssal Tide', size: 1.12, speed: 225, hp: 116, anims: FA('neptune'),
      special: { kind: 'breath', name: 'Tidal Breath', col: ['#27d8ff', '#ffffff', '#1f6bd8'] }, quote: 'The tide always returns. So do I.' },
    { id: 'hades', name: 'Hades Sentinel', title: 'Keeper of Shadows', size: 1.0, speed: 235, hp: 105, anims: HADES_ANIMS,
      special: { kind: 'army', name: 'Legion of the Dead', set: 'fx2', a: 'hades', sc: 1.1, speed: 420, col: ['#a46bff', '#ffffff', '#5a2d82'] }, quote: 'Everyone comes to my kingdom eventually.' },
  ];
  // Secret final boss: Aeternus, the God Engine. Not selectable; he waits at the end of a flawless arcade run.
  const AX = { set: 'aeternus-x3' }, AE = (a) => ({ set: 'aeternus-x3', a });
  const AETERNUS = { id: 'aeternus', name: 'Aeternus', title: 'The God Engine', size: 1.14, speed: 250, hp: 150, boss: true,
    anims: { idle: AE('idle'), walk: AE('walk'), jump: AE('jump'), light: AE('light'), heavy: AE('heavy'), lkick: AE('lkick'), hkick: AE('hkick'), special: AE('heavy'), hurt: AE('jump'), ko: null, victory: AE('idle') },
    special: { kind: 'beam', name: 'Wrath of the Engine', len: 420, col: ['#8fe6ff', '#ffffff', '#3d7bff'] },
    quote: 'Rome was not built in a day. I was built to outlast it.' };
  // a passive power for every fighter (from Roman Arena V8, plus five new ones)
  const PASSIVE = {
    colossus: ['Chain Lightning', 'heavy hits add 3 lightning damage'], medusa: ['Venom', 'heavy hits poison the foe'], helios: ['Solar Battery', 'every hit charges extra meter'],
    vulcan: ['Burn', 'heavy kicks set the foe on fire'], chiron: ['Time Slow', 'heavy punches slow the foe'], cerberus: ['Double Bite', 'light punches bite twice'],
    hades: ['Soul Siphon', 'heavy hits heal him'], mars: ['Legion Drill', 'longer, stronger combos'], minotaur: ['Iron Hide', 'takes 15% less damage'],
    pegasus: ['Tailwind', 'fastest fighter in the arena'], diana: ['Hunter\'s Eye', '1 in 5 hits is a critical'], neptune: ['Undertow', 'heavy kicks drag the foe in'],
    marcus: ['Stoic Will', 'super meter fills 25% faster'],
  };
  // movement tempo: MOVE scales walking and jump travel, HOP makes jumps snappier (same height, less hang time)
  const MOVE = 1.22, HOP = 1.1, GRAV = 2860, JGRAV = GRAV * HOP * HOP, JUMP_V = 1180 * HOP, BACK_V = 1060 * HOP;
  const FS = 0.82;   // fighter size: sprites, hitboxes, reach and spacing all shrink together so the fight plays the same, just smaller on screen
  const BODY_H = Math.round(190 * FS);   // every fighter is scaled so the standing pose is about this tall (times size)
  // health re-tuned for the faster fighting speed from ~22,000 computer-vs-computer matches so every fighter wins about half the time
  const BALANCE = {"marcus":1.13,"mars":1.02,"colossus":0.8,"medusa":0.99,"minotaur":0.84,"vulcan":0.77,"chiron":1.07,"diana":1.16,"cerberus":1.04,"pegasus":1.23,"helios":0.93,"neptune":1.01,"hades":0.95};
  { const f = frameOf('aeternus-x3', 'idle', 0); AETERNUS.hp = Math.round(AETERNUS.hp * 1.6); AETERNUS.scale = 1.5 * BODY_H * AETERNUS.size / (f ? f[3] : 340); }
  ROSTER.forEach((c) => { c.hp = Math.round(c.hp * 1.6 * (BALANCE[c.id] || 1)); const f = frameOf(c.anims.idle.set, c.anims.idle.a, 0); c.scale = BODY_H * c.size / f[3]; });

  /* ================= canvas ================= */
  const VW = 960, VH = 540, FLOOR = 488;
  // phones held upright (like the Quest): a taller view, the camera moved in on a narrower fighting floor so the fighters are bigger
  let CAM = null, BASE = { minX: 0, w: VW, h: VH }, PORTRAIT = false, CZ = 1, CX = VW / 2, SH = VH, SW = VW, WALL_L = 50, WALL_R = VW - 50;   // SW x SH: the screen in game units (wider or taller than the 960x540 stage when the window is)
  const cv = $('#cv'); const ctx = cv.getContext('2d'); let RES = 1;
  function fit() {
    const wrap = $('#arena'), portrait = innerHeight > innerWidth && innerWidth < 760;
    const touchy = document.body.classList.contains('touchy'), phoneWide = touchy && !portrait && innerHeight <= 520;
    let w = portrait ? document.documentElement.clientWidth - 16 : document.documentElement.clientWidth;
    w = Math.max(300, Math.floor(w)); wrap.style.width = w + 'px';
    SW = VW; SH = VH; PORTRAIT = portrait; BASE = { minX: 0, w: VW, h: VH }; WALL_L = 50; WALL_R = VW - 50;
    if (!portrait) {   // wide windows and phones held sideways: the stage stays put, the view widens to show more of the backdrop
      const pad = $('#touch'), under = touchy && !phoneWide ? (pad && pad.offsetHeight ? pad.offsetHeight : 130) + 14 : 0;   // tablets: the controls sit under the arena
      const h = Math.min(innerHeight - under, phoneWide ? innerHeight : w * VH / VW);
      SW = Math.round(clamp(VH * w / Math.max(200, h), VW, VW * 2));
      w = Math.min(w, Math.floor(h * SW / VH)); wrap.style.width = w + 'px';   // never taller than the window
      BASE = { minX: -(SW - VW) / 2, w: SW, h: VH };
    }
    if (portrait) {
      const PW = 640, X0 = 160, pad = $('#touch'), padH = pad && pad.offsetHeight ? pad.offsetHeight + 40 : 170, top = Math.max(0, wrap.getBoundingClientRect().top);
      const avail = Math.max(w * 0.6, innerHeight - top - padH - 28), Hv = clamp(PW * avail / w, VH, 1000);   // world height on screen: the backdrop fills the extra sky above the stage
      BASE = { minX: X0, w: PW, h: Hv }; SH = Math.round(Hv * VW / PW); WALL_L = X0 + 50; WALL_R = X0 + PW - 50;
    }
    cv.style.aspectRatio = `${SW} / ${SH}`;
    const r = Math.max(1, Math.min(clamp(Math.ceil(w * (devicePixelRatio || 1) / SW * 4) / 4, 1, 4), Math.sqrt(8.3e6 / (SW * SH))));   // full device sharpness, capped near 4K pixel count
    if (r !== RES || cv.width !== Math.round(SW * r) || cv.height !== Math.round(SH * r)) { RES = r; cv.width = Math.round(SW * r); cv.height = Math.round(SH * r); }
  }
  addEventListener('resize', fit);
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touchy'); // phones & tablets only, not touchscreen laptops

  /* ================= input ================= */
  const KEYS = {
    p1: { left: ['KeyA'], right: ['KeyD'], up: ['KeyW'], down: ['KeyS'], light: ['KeyJ'], heavy: ['KeyK'], lkick: ['KeyU'], hkick: ['KeyI'], special: [], super: ['KeyQ', 'KeyL'], breaker: ['Space'] },
    p2: { left: ['ArrowLeft'], right: ['ArrowRight'], up: ['ArrowUp'], down: ['ArrowDown'], light: ['Numpad1', 'Comma'], heavy: ['Numpad2', 'Period'], lkick: ['Numpad4', 'KeyM'], hkick: ['Numpad5', 'KeyN'], special: [], super: ['Numpad0', 'Semicolon'], breaker: ['Numpad6', 'Quote'] },
  };
  const held = new Set(), pressed = new Set();
  addEventListener('keydown', (e) => {
    if (e.code === 'Escape' || e.code === 'KeyP') { if (G && G.mode !== 'select') togglePause(); return; }
    if (G && G.mode === 'play') { const all = Object.values(KEYS).flatMap((k) => Object.values(k).flat()); if (all.includes(e.code)) e.preventDefault(); }
    if (!e.repeat) pressed.add(e.code); held.add(e.code);
  });
  addEventListener('keyup', (e) => held.delete(e.code));
  addEventListener('blur', () => held.clear());
  // touch: a virtual pad for player one
  const touchHeld = new Set(), touchPressed = new Set();
  document.querySelectorAll('#touch [data-k]').forEach((b) => {
    const k = b.dataset.k;
    const down = (e) => { e.preventDefault(); SFX.ensure(); touchHeld.add(k); touchPressed.add(k); b.classList.add('on'); if (navigator.vibrate && !calm) try { navigator.vibrate(k === 'super' ? 25 : 10); } catch { /* no haptics */ } };
    const up = (e) => { e.preventDefault(); touchHeld.delete(k); b.classList.remove('on'); };
    b.addEventListener('pointerdown', down); b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
  });
  // the shield joystick: drag the umbo; left/right/down are held, up is a jump on entry
  (() => {
    const st = $('#stick'); if (!st) return; const knob = st.querySelector('.knob'); let pid = null, cx = 0, cy = 0, ox = 0, oy = 0, upOn = false;
    const dirs = ['left', 'right', 'down'];
    const setDir = (dx, dy) => {   // 8-way: each direction owns a 135-degree wedge, so diagonals (crouch-forward, jump-back) work
      const r = st.clientWidth / 2, d = Math.hypot(dx, dy), k = d > r * 0.55 ? r * 0.55 / d : 1; knob.style.transform = `translate(${(dx * k + ox)}px, ${(dy * k + oy)}px)`;
      const on = d > r * 0.16, ang = Math.atan2(dy, dx) * 180 / Math.PI;   // 0 = right, 90 = down
      const want = { right: on && Math.abs(ang) < 67.5, left: on && Math.abs(ang) > 112.5, down: on && ang > 22.5 && ang < 157.5 && d > r * 0.24 };
      dirs.forEach((n) => { if (want[n]) touchHeld.add(n); else touchHeld.delete(n); });
      const up = on && d > r * 0.24 && ang < -22.5 && ang > -157.5; if (up && !upOn) touchPressed.add('up'); upOn = up;
    };
    const end = (e) => { if (e.pointerId !== pid) return; pid = null; upOn = false; ox = oy = 0; knob.style.transform = ''; dirs.forEach((n) => touchHeld.delete(n)); st.classList.remove('on-stick'); };
    st.addEventListener('pointerdown', (e) => { e.preventDefault(); SFX.ensure(); pid = e.pointerId; st.setPointerCapture(pid); const b = st.getBoundingClientRect(), r = b.width / 2, mx = b.left + r, my = b.top + r;
      // the stick centres where the thumb lands (kept inside the shield), so touching off-centre never jerks the fighter
      ox = clamp(e.clientX - mx, -r * 0.35, r * 0.35); oy = clamp(e.clientY - my, -r * 0.35, r * 0.35); cx = mx + ox; cy = my + oy; setDir(e.clientX - cx, e.clientY - cy); });
    st.addEventListener('pointermove', (e) => { if (e.pointerId === pid) setDir(e.clientX - cx, e.clientY - cy); });
    st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end); st.addEventListener('lostpointercapture', end);
  })();
  const BUF = { p1: {}, p2: {} }, BUFFERED = ['light', 'heavy', 'lkick', 'hkick', 'special', 'super', 'up'];   // a press made a moment early (during an attack) still comes out
  function humanInput(slot) {
    const K = KEYS[slot], now = performance.now(), h = (n) => K[n].some((c) => held.has(c)) || (slot === 'p1' && touchHeld.has(n)), raw = (n) => K[n].some((c) => pressed.has(c)) || (slot === 'p1' && touchPressed.has(n));
    const p = (n) => { if (!BUFFERED.includes(n)) return raw(n); if (raw(n)) BUF[slot][n] = now; return now - (BUF[slot][n] || -1e9) < (n === 'heavy' || n === 'hkick' ? 250 : 160); };
    return { hpP: raw('heavy'), hkP: raw('hkick'), lP: raw('left'), rP: raw('right'), left: h('left'), right: h('right'), up: p('up'), down: h('down'), light: p('light'), heavy: p('heavy'), lkick: p('lkick'), hkick: p('hkick'), hkH: h('hkick'), hpH: h('heavy'), special: p('special'), super: p('super'), breaker: p('breaker') };
  }

  /* ================= fighters ================= */
  const MOVES = {   // seconds: startup, active, recovery; reach in px; damage
    light: { start: 0.04, act: 0.07, rec: 0.075, reach: 112, dmg: 5, stun: 0.21, push: 140, meter: 6 },     // tuned ~25% faster than launch for a snappier, arcade feel
    heavy: { start: 0.12, act: 0.09, rec: 0.17, reach: 140, dmg: 11, stun: 0.36, push: 330, meter: 10 },
    lkick: { start: 0.055, act: 0.08, rec: 0.10, reach: 132, dmg: 6, stun: 0.23, push: 170, meter: 7, low: true },
    hkick: { start: 0.135, act: 0.10, rec: 0.19, reach: 160, dmg: 12, stun: 0.38, push: 360, meter: 11, low: true },
    special: { start: 0.15, act: 0.10, rec: 0.23, reach: 0, dmg: 12, stun: 0.44, push: 360, meter: 0 },
    sthrow: { start: 0.2, act: 0.05, rec: 30, reach: 0, dmg: 9, stun: 0.32, push: 260, meter: 8 },   // Mars's Shield Throw (ends when he catches it)
    powerup: { start: 0, act: 0, rec: 30, reach: 0, dmg: 0, stun: 0, push: 0, meter: 0 },   // Mars's Power Up (ends when released)
    hspear: { start: 0.42, act: 0.12, rec: 0.45, reach: 0, dmg: 13, stun: 0.55, push: 380, meter: 10 },   // Hades's Hellfire Spear: forward, forward + heavy kick
    surge: { start: 0.2, act: 0.38, rec: 0.42, reach: 0, dmg: 14, stun: 0.55, push: 460, meter: 10 },   // Neptune's Leviathan Lunge: forward, forward + heavy kick
    pbolt: { start: 0.42, act: 0.34, rec: 0.24, reach: 0, dmg: 13, stun: 0.5, push: 380, meter: 10 },   // Pegasus's Thunder Breath: forward, forward + heavy kick
    pounce: { start: 0.16, act: 0.36, rec: 0.42, reach: 0, dmg: 14, stun: 0.55, push: 440, meter: 10 },   // Cerberus's Hellfire Pounce: forward, forward + heavy kick
    hslide: { start: 0.2, act: 0.42, rec: 0.35, reach: 0, dmg: 12, stun: 0.5, push: 380, meter: 10, low: true },   // Diana's Hunter's Slide: forward, forward + heavy kick (hits low)
    volley: { start: 0.5, act: 0.12, rec: 0.4, reach: 0, dmg: 12, stun: 0.5, push: 360, meter: 10 },   // Diana's Stag Arrow: down, forward + heavy punch
    roar: { start: 0.3, act: 0.42, rec: 0.3, reach: 0, dmg: 12, stun: 0.5, push: 520, meter: 10 },   // Minotaur's Labyrinth Roar: forward, forward + heavy kick
    cannon: { start: 0.45, act: 0.32, rec: 0.25, reach: 0, dmg: 13, stun: 0.5, push: 380, meter: 10 },   // Helios's Solar Cannon: forward, forward + heavy kick
    gallop: { start: 0.14, act: 0.42, rec: 0.42, reach: 0, dmg: 15, stun: 0.55, push: 460, meter: 10 },   // Chiron's Stampede: forward, forward + heavy kick
    serpent: { start: 0.45, act: 0.2, rec: 0.25, reach: 0, dmg: 10, stun: 0.45, push: 300, meter: 9 },   // Medusa's Serpent Strike: forward, forward + heavy kick
    zap: { start: 0.42, act: 0.36, rec: 0.3, reach: 0, dmg: 13, stun: 0.55, push: 380, meter: 10 },   // Colossus's Storm Beam: forward, forward + heavy kick
    charge: { start: 0.12, act: 0.40, rec: 0.30, reach: 0, dmg: 14, stun: 0.5, push: 420, meter: 9 },   // Marcus's Shield Charge: forward, forward + heavy kick
  };
  MOVES.kick3 = { start: 0.15, act: 1.0, rec: 0.35, reach: 0, dmg: 6, stun: 0.4, push: 120, meter: 4 };   // Diana's Huntress Kicks: HK, HK, HK
  const KICK3 = { diana: { T: 1.5, hits: [3, 6, 8, 11, 15], step: [[1, 3], [9, 11]] }, medusa: { T: 1.45, hits: [5, 8, 10, 11, 12], step: [[2, 4]] }, colossus: { T: 1.5, hits: [3, 9, 10, 14, 15], step: [[2, 3], [13, 14]], btn: 'heavy' }, marcus: { T: 1.5, hits: [5, 9, 11, 12, 13], step: [[3, 5], [11, 12]], btn: 'heavy', set: 'marcus-x3' }, mars: { T: 1.5, hits: [3, 4, 7, 8, 15], step: [[2, 4], [6, 6]], btn: 'heavy', set: 'mars-x3' } };   // HK, HK, HK kick combos (and HP, HP, HP punch combos)
  const k3set = (f) => KICK3[f.ch.id].set || f.ch.id + '-x';
  for (const id in TS3) { const c = TS3[id], N = c.N = XATL[c.set][c.a].length; MOVES[c.mv] = { start: c.f[0] / N * c.T, act: (c.f[1] - c.f[0] + 1) / N * c.T, rec: (N - 1 - c.f[1]) / N * c.T, reach: 0, dmg: c.dmg, stun: 0.55, push: c.push, meter: 10 }; }
  const CHAIN = { light: ['light', 'lkick', 'heavy', 'hkick', 'special'], lkick: ['heavy', 'hkick', 'special'], heavy: ['hkick', 'special'], hkick: ['special'] };   // cancels after a landed hit
  function makeFighter(ch, side) {
    return { ch, side, x: side === 0 ? 300 : 660, y: FLOOR, vx: 0, vy: 0, face: side === 0 ? 1 : -1, hp: ch.hp, maxHp: ch.hp, meter: 0, wins: 0,
      state: 'idle', t: 0, move: null, hit: false, stun: 0, block: 0, knockdown: false, onGround: true, anim: 0, strideTravel: 0, cool: 0, flash: 0, superOn: false, combo: 0, comboT: 0, cpu: null };
  }
  // Special-move cinema uses separate transparent cut-in sprite sheets.
  // It pauses gameplay briefly, then resumes the original attack intact.
  const CUTIN_ATLAS = window.__ARENA_CUTIN_ATLAS || {};
  const CUTIN_IMAGES = {};
  const cutinImg = (id) => CUTIN_IMAGES[id] || (CUTIN_IMAGES[id] = img('cutins/' + id + '.webp'));
  const CUTIN_THEMES = {
    marcus: { symbol: '⚡', motif: 'lightning' }, mars: { symbol: '⚔', motif: 'blades' },
    colossus: { symbol: '✦', motif: 'lightning' }, medusa: { symbol: '◉', motif: 'eyes' },
    minotaur: { symbol: '◆', motif: 'horns' }, vulcan: { symbol: '⚒', motif: 'flames' },
    chiron: { symbol: '✧', motif: 'stars' }, diana: { symbol: '☾', motif: 'moon' },
    cerberus: { symbol: '♜', motif: 'fire' }, pegasus: { symbol: '✶', motif: 'winds' },
    helios: { symbol: '☼', motif: 'sun' }, neptune: { symbol: '≈', motif: 'waves' },
    hades: { symbol: '♠', motif: 'shadows' }
  };
  let G = null;   // the match
  const STAGE_NAMES = { 'bg-battlefield': 'The Field of Mars', 'bg-colosseum': 'The Grand Colosseum', 'bg-sea': 'The Temple of the Tides', 'bg-gorgon': 'The Gorgon\'s Garden', 'bg-gate': 'The Abyssal Gate',
    'bg-hades': 'The Throne of Hades', 'bg-labyrinth': 'The Labyrinth of the Minotaur', 'bg-forge': 'The Forge of Vulcan', 'bg-chiron': 'Chiron\'s Grove', 'bg-diana': 'Diana\'s Moonlit Glade' };
  // arcade endings: two lines of story for whoever clears the ladder
  const ENDINGS = {
    marcus: ['With the Underworld broken, Marcus returned the Tesla core to Rome and lit the city for a thousand nights.', 'He wrote one line in his journal that evening: “The obstacle was the way.”'],
    mars: ['Mars hung the trident of Hades above his forge and declared the war finished, for now.', 'The legions say that when thunder rolls over the Campus Martius, he is sharpening his sword again.'],
    colossus: ['The Colossus took the empty throne of the Underworld and did not move for a hundred years.', 'Pilgrims still climb its knees to leave laurels, and swear the bronze is warm to the touch.'],
    medusa: ['Medusa turned the gates of Hades to marble and built a garden in the dark.', 'No hero has visited since. The statues at the entrance suggest a few tried.'],
    minotaur: ['The Minotaur walked out of the last labyrinth there was and kept walking, all the way to the sea.', 'For the first time in his life, nothing around him had walls.'],
    vulcan: ['Vulcan melted the trident of Hades down and forged a new crown, then gave it away.', '“I make things,” he said. “I do not need to wear them.”'],
    chiron: ['Chiron mapped every star the Underworld had hidden and carried the chart back to the living.', 'Sailors still steer by it, and call the brightest point the Archer.'],
    diana: ['Diana released the hounds of the Underworld into her forest and taught them to hunt by moonlight.', 'On clear nights, three-headed shadows run beside her, and they are happy.'],
    cerberus: ['Cerberus guarded the gate for ten thousand years. Today, for the first time, he walked through it.', 'All three heads agreed: the world above smells wonderful.'],
    pegasus: ['Pegasus carried the last ember of the Underworld up past the clouds and set it in the sky.', 'You can see it rising every evening, just after the sun goes down.'],
    helios: ['Helios Orb poured its light into the deepest cavern of the dead, and the darkness simply ended.', 'Its gears turned once more, then settled, as if satisfied.'],
    neptune: ['Neptune flooded the halls of Hades and the fires hissed out one by one.', 'The Underworld is a sea now, quiet and deep, and the serpent sleeps at the bottom of it.'],
    hades: ['Hades crushed the bronze Colossus and reclaimed every soul it had stolen from his kingdom.', 'The Throne of the Underworld is his again. He has never been more polite to visitors.'],
  };
  const PUNK = ['legion', 'arena', 'stomp', 'riot', 'hellfire', 'machine', 'sack'];
  const STAGE_TRACK = ['legion', 'arena', 'stomp', 'riot', 'sack', 'ego', 'ego'];   // the final fight at the Throne of Hades plays Ego Death
  const STAGES = [['The Field of Mars', 'bg-battlefield'], ['The Grand Colosseum', 'bg-colosseum'], ['The Temple of the Tides', 'bg-sea'], ['The Gorgon\'s Garden', 'bg-gorgon'], ['The Abyssal Gate', 'bg-gate'], ['The Throne of Hades', 'bg-hades'], ['The God Engine', 'bg-colosseum']];
  let ARC = null;   // arcade run: { ladder, stage, score, base }

  /* ---------- cut-scenes: painted panels for intros, supers, K.O.s, taunts and the result ---------- */
  const SC = window.AF_SCENES || {};
  const SCENE_IMGS = new Map(), SCENE_AR = new Map();
  for (const k of Object.values(SC)) for (const list of Object.values(k)) for (const [f, w, h] of list) SCENE_AR.set(f, w / h);
  const sceneImg = (file) => { let im = SCENE_IMGS.get(file); if (!im) { im = new Image(); im.decoding = 'async'; im.src = 'scenes/' + file + '?v=3'; SCENE_IMGS.set(file, im); } return im; };
  // one random panel of a kind; wide strips are kept for the banner moments, squarer panels preferred for the VS screen and result
  function scenePick(id, kind, shape) {
    const all = (SC[id] || {})[kind] || []; if (!all.length) return null;
    const pool = shape === 'tall' ? all.filter((p) => p[1] / p[2] < 1.8) : all;
    return (pool.length ? pool : all)[Math.floor(Math.random() * (pool.length ? pool : all).length)][0];
  }
  // choose this match's panels up front and start loading only those
  function scenesForMatch() {
    return G.p.map((f) => { const id = f.ch.id; if (!SC[id]) return null;
      const s = { intro: scenePick(id, 'intro', 'tall'), victory: scenePick(id, 'victory', 'tall'), defeat: scenePick(id, 'defeat', 'tall'), taunt: (() => { const a = scenePick(id, 'taunt'); let b = a; for (let i = 0; i < 6 && b === a; i++) b = scenePick(id, 'taunt'); return [a, b]; })(), damage: scenePick(id, 'damage'), super: Math.random() < 0.5 ? (scenePick(id, 'attack') || scenePick(id, 'power')) : (scenePick(id, 'power') || scenePick(id, 'attack')) };
      Object.values(s).flat().forEach((x) => x && sceneImg(x)); return s; });
  }
  const sceneReady = (file) => { const im = file && SCENE_IMGS.get(file); return !!(im && im.complete && im.naturalWidth); };
  const cineEl = () => $('#cine');
  function cineClear() { const c = cineEl(); if (c) { c.replaceChildren(); c.className = 'cine'; } }
  function cineImg(file, cls) { const i = document.createElement('img'); i.src = 'scenes/' + file + '?v=3'; i.alt = ''; i.className = cls || ''; return i; }
  // for the tall VS and result slots: a wide strip shows whole over a blurred, zoomed copy of itself instead of a heavy crop
  function slotImg(file) { const w = document.createElement('div'); w.className = 'slot-wide'; w.append(cineImg(file, 'sw-bg'), cineImg(file, 'sw-fg')); return w; }
  // VS screen before round 1 (the game waits while it plays; a tap or key skips it)
  function cineVS() {
    const S = G.scenes, c = cineEl(); if (!c || !S || (!S[0] && !S[1])) return false;
    cineClear(); c.classList.add('vs', 'on');
    G.p.forEach((f, i) => { const side = document.createElement('div'); side.className = 'vs-side vs-' + (i ? 'r' : 'l');
      const file = S[i] && S[i].intro; if (file) side.append(slotImg(file)); else side.append(portrait(f.ch));
      const nm = document.createElement('p'); nm.className = 'vs-name'; nm.textContent = f.ch.name; side.append(nm); c.append(side); });
    const vs = document.createElement('div'); vs.className = 'vs-mark'; vs.textContent = 'VS'; c.append(vs);
    G.cine = { t: 0, dur: calm ? 1.6 : 2.8, kind: 'vs' }; return true;
  }
  // a painted strip across the screen: supers, K.O. damage and between-round taunts
  function cineStrip(file, side, cls, dur, hold) {
    const c = cineEl(); if (!c || !file || !sceneReady(file)) return false;
    cineClear(); c.classList.add('strip', cls, side ? 'from-r' : 'from-l', 'on');
    // the frame takes the panel's own shape, as large as fits, so nothing is ever cropped
    const im = SCENE_IMGS.get(file), ar = im.naturalWidth / im.naturalHeight, A = $('#arena'), W = (A && A.clientWidth) || 960, H = (A && A.clientHeight) || 540, card = ar < 1.8;   // measure the arena: the emptied #cine is display:none here
    const h = Math.min(H * (cls === 'damage' ? 0.42 : card ? 0.62 : 0.56), W * (card ? 0.6 : 0.92) / ar), w = h * ar;
    const cx = clamp(card ? (side ? W * 0.94 - w / 2 : W * 0.06 + w / 2) : W / 2, w / 2 + 6, W - w / 2 - 6), cy = clamp(H * (cls === 'damage' ? 0.42 : cls === 'taunt' ? 0.56 : 0.55), H * 0.17 + h / 2, H - h / 2 - 6);   // always fully on screen, below the HUD   // square cards sit on their fighter's side
    const band = document.createElement('div'); band.className = 'strip-band'; band.append(cineImg(file)); Object.assign(band.style, { width: w + 'px', height: h + 'px', left: cx + 'px', top: cy + 'px' }); c.append(band);
    if (hold) G.cine = { t: 0, dur, kind: cls }; else { clearTimeout(cineStrip.t); cineStrip.t = setTimeout(() => { if (!G || !G.cine) cineClear(); }, dur * 1000); }
    return true;
  }
  function cineEnd() { if (!G || !G.cine) return; const k = G.cine.kind; G.cine = null; cineClear(); if (k === 'taunt') { G.round += 1; startRound(); } }
  addEventListener('keydown', () => { if (G && G.cine && G.cine.t > 0.35) cineEnd(); });
  document.addEventListener('pointerdown', (e) => { if (G && G.cine && G.cine.t > 0.35 && e.target.closest && e.target.closest('#arena')) cineEnd(); });
  function newMatch(p1, p2, cpuLevel) {
    [p1, p2].forEach((c) => { if (c.id === 'hades') hadesImg(); if (AATLAS['a_' + c.id]) atkImg('a_' + c.id); if (CUTIN_ATLAS[c.id]) cutinImg(c.id); if(window.ArenaSpecialFX)window.ArenaSpecialFX.preload(c.id); });
    CZ = 1; CX = VW / 2;
    G = { mode: 'intro', p: [makeFighter(p1, 0), makeFighter(p2, 1)], round: 1, timer: 60, t: 0, msg: null, shots: [], fx: [], beams: [], waves: [], shake: 0, stop: 0, slow: 0, bg: BGS[BGN.indexOf(pick(LOCAL_BG))], cpuLevel, banner: null, pause: false };
    if (cpuLevel) G.p[1].cpu = { level: cpuLevel, think: 0, plan: null };
    if (!ARC) { const sp = store.get('af-stage'); const bgN = sp && LOCAL_BG.includes(sp) ? sp : pick(LOCAL_BG); G.bg = BGS[BGN.indexOf(bgN)]; G.stageName = STAGE_NAMES[bgN]; }
    if (ARC) { G.arcade = true; G.stageName = ARC.stage >= 6 ? `Final Boss · ${STAGES[6][0]}` : `Stage ${ARC.stage + 1} of 6 · ${STAGES[ARC.stage][0]}`; if (ARC.stage >= 6) { G.bossFight = true; showBossSplash(); } G.bg = BGS[BGN.indexOf(STAGES[ARC.stage][1])] || G.bg; }
    G.scenes = scenesForMatch(); cineClear();
    startRound();
    if (!G.training) cineVS();
    MUSIC.play(ARC ? STAGE_TRACK[ARC.stage] : G.bg === BGS[BGN.indexOf('bg-hades')] ? 'ego' : pick(PUNK));
  }
  function startRound() {
    G.cutin = null; G.rings = []; G.p.forEach((f, i) => Object.assign(f, { shield: null, petrified: 0, petrifyOwner: null, took: 0, poison: 0, burn: 0, slowT: 0, x: i === 0 ? 300 : 660, y: FLOOR, vx: 0, vy: 0, face: i === 0 ? 1 : -1, hp: f.maxHp, state: 'idle', t: 0, move: null, stun: 0, block: 0, knockdown: false, strideTravel: 0, onGround: true, cool: 0, combo: 0 }));
    G.shots = []; G.xshots = []; G.fx = []; G.beams = []; G.waves = []; G.timer = 60; G.mode = 'intro'; G.t = 0;
    G.banner = { text: G.round === 3 || (G.p[0].wins === 1 && G.p[1].wins === 1) ? 'FINAL ROUND' : 'ROUND ' + G.round, sub: 'FIGHT!', t: 0 };
    SFX.boss();
  }
  const opp = (f) => G.p[1 - f.side];
  function hurtbox(f) { const w = 62 * FS * f.ch.size, h = BODY_H * f.ch.size * (f.crouch ? 0.52 : 0.92); return { x: f.x - w / 2, y: f.y - h, w, h }; }
  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

  function startMove(f, kind, isSuper) {
    if (!f.cpu) BUF[f.side ? 'p2' : 'p1'] = {};
    const m = MOVES[kind]; if (kind !== 'heavy' && kind !== 'hkick') f.hkN = 0; f.ffT = -9; f.puQ = false; f.state = 'attack'; f.move = kind; f.t = 0; f.stompT = null; f.hit = false; f.superOn = !!isSuper; f.fired = false; f.catchT = null; f.pwEnd = null;
    speak(f.ch, isSuper ? 'sup' : kind === 'special' ? 'sp' : (kind === 'heavy' || kind === 'hkick') ? 'atk' : Math.random() < 0.3 ? 'jab' : '');
    if (kind === 'special') {
      if (G && G.mode === 'play' && !G.cutin) {
        G.cutin = { id: f.ch.id, side: f.side, t: 0, dur: calm ? 0.32 : isSuper ? 0.75 : 0.57, super: !!isSuper };
        const ss = isSuper && G.scenes && G.scenes[f.side];   // supers show the fighter's painted attack / power-up panel
        if (ss && ss.super && cineStrip(ss.super, f.side, 'super', calm ? 0.6 : 1.1, false)) { G.cutin.painted = true; G.cutin.dur = calm ? 0.6 : 1.1; }
      }
      f.cool = isSuper ? 0.6 : 1.5; castSound(f, isSuper); if (isSuper) { f.meter = 0; G.stop = 0.35; G.flash = 0.35; G.banner = { text: f.ch.special.name.toUpperCase() + '!', sub: '', t: 0, small: true }; SFX.power(); } else SFX.zap(); }
    else FX.whoosh(kind === 'heavy' || kind === 'hkick');
    if (f.onGround) f.vx = 0;
    return m;
  }
  function say(f, text, col) {   // floating callouts: refresh duplicates, stack the rest so they never overlap
    const list = (G.texts = G.texts || []), y0 = Math.max(175, f.y - BODY_H * f.ch.size - 20);
    const same = list.find((t) => t.who === f && t.text === text); if (same) { same.t = 1.1; same.x = f.x; return; }
    const mine = list.filter((t) => t.who === f).length;
    list.push({ text, x: f.x, y: y0 + mine * 30, col, t: 1.1, who: f });
  }
  function passive(a, d, move, dmg) {   // returns extra damage; also applies effects
    const id = a.ch.id, heavyHit = move === 'heavy' || move === 'hkick'; let extra = 0;
    if (id === 'colossus' && heavyHit) { extra += 3; say(d, 'CHAIN LIGHTNING', '#9cdcff'); }
    if (id === 'medusa' && heavyHit) { d.poison = 3.5; say(d, 'VENOM', '#d77bff'); }
    if (id === 'vulcan' && move === 'hkick') { d.burn = 2.7; say(d, 'BURN', '#ff9b49'); }
    if (id === 'chiron' && move === 'heavy') { d.slowT = 2; say(d, 'TIME SLOW', '#c4b1ff'); }
    if (id === 'cerberus' && move === 'light') { extra += 2; say(d, 'DOUBLE BITE', '#ffa6a6'); }
    if (id === 'hades' && heavyHit) { a.hp = Math.min(a.maxHp, a.hp + 4); say(a, 'SOUL SIPHON', '#d5a2ff'); }
    if (id === 'mars' && a.combo >= 2) extra += Math.round(dmg * Math.min(0.4, a.combo * 0.08));
    if (id === 'diana' && Math.random() < 0.2) { extra += Math.round(dmg * 0.5); say(d, 'CRITICAL!', '#b6ff4a'); }
    if (id === 'neptune' && move === 'hkick') { d.vx = a.face * -260; say(d, 'UNDERTOW', '#27d8ff'); }
    if (id === 'helios') a.meter = Math.min(100, a.meter + 6);
    if (d.ch.id === 'minotaur') extra -= Math.round((dmg + extra) * 0.15);
    return extra;
  }
  function damage(attacker, target, dmg, stun, push, hitX) {
    if (target.inv > 0) return;
    if(target.petrified>0&&target.petrifyOwner===attacker.side){target.petrified=0;target.petrifyOwner=null;
      spark(target.x,target.y-90,['#e8e5ef','#aaaaaf','#7859b0'],22);say(target,'STONE SHATTER','#e5dbff');}
    const low = attacker.move && MOVES[attacker.move] && MOVES[attacker.move].low;
    const blocking = target.onGround && target.state !== 'attack' && target.state !== 'hurt' && target.state !== 'ko' && target.holdBack && (!low || target.crouch || Math.random() < 0.5);
    if (blocking) {
      dmg = Math.max(1, Math.round(dmg * 0.15)); target.block = 0.2; target.state = 'block'; target.t = 0; target.vx = -target.face * push * 0.7; FX.block();
      spark(hitX, target.y - BODY_H * target.ch.size * 0.55, ['#8fd8ff', '#ffffff'], 10); target.meter = Math.min(100, target.meter + 4);
    } else {
      if (target.hp - dmg > 0 && (dmg >= 10 || Math.random() < 0.3)) speak(target.ch, 'hurt'); target.state = 'hurt'; target.t = 0; target.knockdown = dmg >= 11 && target.onGround && target.hp > dmg; target.stun = target.knockdown ? Math.max(stun, 0.72) : stun; target.vx = -target.face * push; if (!target.onGround) target.vy = -320;
      dmg = Math.max(1, dmg + passive(attacker, target, attacker.state === 'attack' ? attacker.move : 'special', dmg));
      strikeSound(attacker, dmg >= 10); const hy = target.y - BODY_H * target.ch.size * 0.55; spark(hitX, hy, attacker.ch.special.col.concat(['#ffffff']), dmg >= 10 ? 34 : 22);
      (G.rings = G.rings || []).push({ x: hitX, y: hy, t: 0, max: dmg >= 10 ? 0.32 : 0.22, r: dmg >= 10 ? 90 : 55, col: attacker.ch.special.col[0] });
      attacker.combo = (attacker.comboT > 0 ? attacker.combo : 0) + 1; attacker.comboT = 0.9;
      if (attacker.combo >= 2) G.comboMsg = { side: attacker.side, n: attacker.combo, t: 1 };
      target.meter = Math.min(100, target.meter + dmg * 0.8); attacker.meter = Math.min(100, attacker.meter + dmg * 1.1 * (attacker.ch.id === 'marcus' ? 1.25 : 1));
      G.stop = Math.max(G.stop, dmg >= 10 ? 0.09 : 0.05); G.shake = Math.max(G.shake, dmg >= 10 ? 0.25 : 0.12);
    }
    target.hp = Math.max(0, target.hp - dmg); target.flash = 0.12; target.took = (target.took || 0) + dmg;
    if (G.training && attacker.side === 0) { G.tc = G.tc && G.t - G.tc.last < 1.2 ? G.tc : { hits: 0, dmg: 0 }; G.tc.hits += 1; G.tc.dmg += dmg; G.tc.last = G.t; target.lastHit = G.t; }
    if (target.hp <= 0) knockout(attacker, target);
  }
  function knockout(winner, loser) {
    if (G.training) { loser.hp = loser.maxHp; return; }
    speak(loser.ch, 'ko'); loser.state = 'ko'; loser.t = 0; loser.vx = -loser.face * 380; loser.vy = -520; loser.onGround = false;
    G.mode = 'ko'; G.t = 0; G.stop = 0.22; G.slow = 1.6; G.shake = 0.5; G.flash = 0.25; G.banner = { text: 'K.O.', sub: winner.took ? '' : 'PERFECT!', t: 0, big: true }; FX.ko();
    (G.rings = G.rings || []).push({ x: loser.x, y: loser.y - BODY_H * loser.ch.size * 0.5, t: 0, max: 0.6, r: 220, col: winner.ch.special.col[0] });
    winner.wins += 1; winner.lastRoundWin = (G.roundSeq = (G.roundSeq || 0) + 1);
    const ls = G.scenes && G.scenes[loser.side]; if (ls && ls.damage) cineStrip(ls.damage, loser.side, 'damage', calm ? 0.7 : 1.15, false);   // the loser's damage panel flashes during the slow-motion K.O.
  }
  function spark(x, y, cols, n) { const k = reduceMotion ? Math.ceil(n / 3) : n; for (let i = 0; i < k; i++) { const a = Math.random() * Math.PI * 2, v = rand(120, 420); G.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, life: rand(0.25, 0.55), c: cols[i % cols.length], r: rand(2, 5) }); } }

  function fighterUpdate(f, inp, dt) {
    const o=opp(f);
    if(f.petrified>0){f.petrified=Math.max(0,f.petrified-dt);f.vx=0;f.vy=0;f.onGround=true;f.y=FLOOR;
      if(f.petrified===0){f.petrifyOwner=null;f.state='idle';f.t=0;f.cool=Math.max(f.cool,.1);}return;}
    f.anim += dt; f.t += dt * superPace(f); f.flash -= dt; f.cool -= dt; f.comboT -= dt;
    const toward = Math.sign(o.x - f.x) || f.face;
    f.holdBack = (toward > 0 && inp.left && !inp.right) || (toward < 0 && inp.right && !inp.left);
    // combo breaker: spend 40% meter to burst out of a combo
    if (inp.breaker && f.state === 'hurt' && f.meter >= 40 && G.mode === 'play') { f.meter -= 40; f.state = 'idle'; f.stun = 0; f.inv = 0.5; o.vx = o.face * -0; o.state = o.state === 'ko' ? 'ko' : 'hurt'; o.t = 0; o.stun = 0.35; o.vx = toward * 520; spark(f.x, f.y - BODY_H * f.ch.size * 0.5, ['#8fe6ff', '#ffffff', '#ffd27a'], 30); G.shake = 0.3; G.banner = { text: 'COMBO BREAKER!', sub: '', t: 0, small: true }; SFX.power(); }
    f.inv = (f.inv || 0) - dt;
    if (f.poison > 0 || f.burn > 0) { f.dotT = (f.dotT || 0) + dt; if (f.dotT >= 0.5) { f.dotT = 0; if (f.state !== 'ko' && G.mode === 'play') { f.hp = Math.max(0, f.hp - (f.burn > 0 ? 2 : 1)); spark(f.x, f.y - BODY_H * f.ch.size * 0.6, f.burn > 0 ? ['#ff9b49', '#ffd27a'] : ['#d77bff', '#ffffff'], 4); if (f.hp <= 0) knockout(opp(f), f); } } }
    f.poison = Math.max(0, (f.poison || 0) - dt); f.burn = Math.max(0, (f.burn || 0) - dt); f.slowT = Math.max(0, (f.slowT || 0) - dt);
    // chain: a landed hit can be cancelled into the next attack in the chain
    if (f.state === 'attack' && f.hit && f.move !== 'special' && G.mode === 'play') {
      const want = inp.super && f.meter >= 100 ? 'super' : inp.hkick ? 'hkick' : inp.heavy ? 'heavy' : inp.lkick ? 'lkick' : inp.light ? 'light' : null;
      if (want && CHAIN[f.move] && CHAIN[f.move].includes(want === 'super' ? 'special' : want) && f.t >= MOVES[f.move].start + MOVES[f.move].act * (f.ch.id === 'mars' ? 0.2 : 0.5)) { if (want === 'super') startMove(f, 'special', true); else startMove(f, want); }
    }
    if (f.shield) updateShield(f, dt);
    if (f.ch.id === 'diana') {   // Stag Arrow input: down, then forward (a quarter circle), then heavy punch
      if (inp.down) f.dnT = G.t;
      const fpress = f.cpu ? false : (f.face > 0 ? inp.rP : inp.lP); if (fpress && G.t - (f.dnT ?? -9) < 0.22) { f.qcfT = G.t; f.dnT = -9; }
    }
    if (KICK3[f.ch.id]) xImg(k3set(f));   // load the combo sheet as soon as the fighter is in a match
    if (TS3[f.ch.id]) xImg(TS3[f.ch.id].set);
    if (KICK3[f.ch.id] && !f.cpu && (KICK3[f.ch.id].btn === 'heavy' ? inp.hpP : inp.hkP) && f.onGround) {   // HK, HK, HK: the third quick heavy kick launches her kick combo
      f.hkN = G.t - (f.hkT ?? -9) < 0.55 ? (f.hkN || 0) + 1 : 1; f.hkT = G.t;
      const own = KICK3[f.ch.id].btn === 'heavy' ? 'heavy' : 'hkick', free = f.state === 'idle' || f.state === 'walk' || (f.state === 'attack' && f.move === own);
      const pending = G.t - (f.bbdT ?? -9) < 0.25 || (own === 'heavy' ? inp.hkH || inp.hkP : inp.hpH || inp.hpP) || (own === 'hkick' && G.t - (f.ffT ?? -9) < 0.35);   // a third special, power-up or second special wins
      if (f.hkN >= 3 && free && !pending && xImg(k3set(f)).naturalWidth) { f.hkN = 0; BUF[f.side ? 'p2' : 'p1'][KICK3[f.ch.id].btn || 'hkick'] = -1e9; startMove(f, 'kick3'); f.k3 = -1; FX.whoosh(true); }
    }
    if (TS3[f.ch.id] && !f.cpu) {   // back, back, down + heavy punch: count real presses
      const bp = f.face > 0 ? inp.lP : inp.rP;
      const bh = f.face > 0 ? inp.left : inp.right;
      if (bp) { if (G.t - (f.backTap ?? -9) < 0.3) f.bbT = G.t; f.backTap = G.t; }
      if (bh && f.bbT > 0 && G.t - f.bbT > 0.18 && !inp.down) f.bbT = -9;   // holding back to walk away or block isn't a tap
      if (inp.down && !f.dnHeld3 && G.t - (f.bbT ?? -9) < 0.25) { f.bbdT = G.t; f.bbT = -9;
        if (f.state === 'attack' && f.move === 'heavy' && f.t < 0.06 && f.onGround) { f.bbdT = -9; startMove(f, TS3[f.ch.id].mv); f.ts3Hit = false; f.ts3Self = false; SFX.power(); } }   // HP pressed a frame before down still counts
      f.dnHeld3 = inp.down;
    }
    if (f.ch.id === 'marcus' || f.ch.id === 'mars' || f.ch.id === 'colossus' || f.ch.id === 'medusa' || f.ch.id === 'chiron' || f.ch.id === 'helios' || f.ch.id === 'minotaur' || f.ch.id === 'vulcan' || f.ch.id === 'diana' || f.ch.id === 'cerberus' || f.ch.id === 'pegasus' || f.ch.id === 'neptune' || f.ch.id === 'hades') {   // Shield Charge / Shield Throw input: tap forward twice, then heavy kick
      const fw = f.face > 0 ? inp.right : inp.left;
      const fp = f.cpu ? (fw && !f.fwdHeld) : (f.face > 0 ? inp.rP : inp.lP) || (fw && !f.fwdHeld);   // count real key presses, so quick taps are never missed
      if (fp) { if (G.t - (f.fwdTap ?? -9) < 0.3) f.ffT = G.t; f.fwdTap = G.t; }
      f.fwdHeld = fw;
    }
    if (f.state === 'attack' && (f.move === 'heavy' || f.move === 'hkick' || (f.move === 'kick3' && f.t < 0.1)) && f.onGround && inp.hkH && inp.hpH) { if (f.t < MOVES[f.move].start) startMove(f, 'powerup'); else f.puQ = true; }   // late second button: power up as soon as the swing ends   // HP and HK pressed a frame apart still count as together
    f.crouch = f.onGround && inp.down && (f.state === 'idle' || f.state === 'walk' || f.state === 'block');
    const canAct = f.state === 'idle' || f.state === 'walk' || (f.state === 'jump' && !f.airAttacked);
    if (f.state === 'ko') { /* fall */ }
    else if (f.state === 'hurt') { if (f.t >= f.stun && f.onGround) { f.state = 'idle'; f.knockdown = false; } }
    else if (f.state === 'block') { f.block -= dt; if (f.block <= 0) f.state = 'idle'; }
    else if (f.state === 'attack') {
      const m = MOVES[f.move], total = m.start + m.act + m.rec, sp = f.ch.special;
      const inAct = f.t >= m.start && f.t < m.start + m.act;
      if (f.move === 'special') {
        if (!f.fired && f.t >= m.start) { f.fired = true; fireSpecial(f); }
        if (f.ch.id === 'hades' && XATL['hades-x'].army && xImg('hades-x').naturalWidth) {   // the dead surge out in front of him: one heavy hit while the army is on screen
          const p = f.t / total, o = opp(f), reach = XATL['hades-x'].reach * f.ch.scale / 1.5 * 0.9, H = BODY_H * f.ch.size;
          if (f.fired && p > 0.34 && p < 0.72 && !f.armyHit && o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x : f.x - reach, y: f.y - H, w: reach, h: H }, hurtbox(o))) { f.armyHit = true; damage(f, o, Math.round(14 * (f.superOn ? 2.2 : 1)), 0.6, 460, o.x - f.face * 30); }
        }
        if ((sp.kind === 'dash'||f.ch.id==='colossus') && f.t >= m.start && f.t < m.start + 0.22) {
          const dist=sp.dist||(f.ch.id==='colossus'?315:340);
          f.vx=f.face*dist/.22*(f.superOn?1.22:1)*superPace(f);
          if(f.ch.id==='pegasus'&&superPace(f)===1) f.y=FLOOR-92*Math.sin(Math.PI*(f.t-m.start)/.22);   // a hand-drawn super leaps on its own
          dashHit(f);
        } else if (sp.kind==='dash'||f.ch.id==='colossus') {f.vx*=.8;if(f.ch.id==='pegasus')f.y=FLOOR;}
      } else if (f.move === 'kick3') {   // Huntress Kicks: five painted kicks, each one hits once as she lands it
        const K3 = KICK3[f.ch.id], k = Math.min(15, Math.floor(f.t / K3.T * 16)), o = opp(f), rr = (XATL[k3set(f)].kick3Reach || [])[k] || [150, 40], H = BODY_H * f.ch.size;
        f.vx = K3.step.some(([a, b]) => k >= a && k <= b) ? f.face * 300 : f.vx * 0.7;   // she steps in on the run-up and the leaping kicks
        if (K3.hits.includes(k) && f.k3 !== k) { f.k3 = k; const fw = Math.min(230, rr[0] * f.ch.scale / 1.5 * 1.2 + 30), fin = k === K3.hits[K3.hits.length - 1];
          if (o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - 20 : f.x - fw, y: f.y - H * 1.1, w: fw + 20, h: H * 1.1 }, hurtbox(o))) { damage(f, o, fin ? 8 : 4, fin ? 0.6 : 0.35, fin ? 460 : 90, o.x - f.face * 30); if (fin) G.shake = Math.max(G.shake, 0.3); } }
        if (f.t >= K3.T) f.t = Math.max(f.t, m.start + m.act + m.rec);
      } else if (TS3[f.ch.id] && f.move === TS3[f.ch.id].mv) {   // third specials: the painted effect itself is the hitbox
        const c = TS3[f.ch.id], k = Math.min(c.N - 1, Math.floor(f.t / c.T * c.N)), rr = (XATL[c.set][c.a + 'Reach'] || [])[k] || [200, 60], sc = f.ch.scale / 1.5 * 1.3, H = BODY_H * f.ch.size, o = opp(f);
        if (k >= c.f[0] && k <= c.f[1]) {
          if (c.dash) f.vx = f.ts3Hit ? f.vx * 0.6 : f.face * c.dash;   // the rush stops on impact
          if (c.self && !f.ts3Self) { f.ts3Self = true; f.hp = Math.max(1, f.hp - f.maxHp * c.self); G.shake = Math.max(G.shake, 0.5); G.flash = Math.max(G.flash || 0, 0.25); }
          const fw = rr[0] * sc + 35, bk = c.both ? rr[1] * sc + 35 : 20;   // effects' glow reaches a little past the painted edge
          if (!f.ts3Hit && o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - bk : f.x - fw, y: f.y - H * (c.tall || 1.1), w: fw + bk, h: H * (c.tall || 1.1) }, hurtbox(o))) { f.ts3Hit = true; damage(f, o, m.dmg, m.stun, m.push, o.x - f.face * 30); G.shake = Math.max(G.shake, 0.3); if (c.burn && o.state === 'hurt') o.burn = c.burn; if (c.poison && o.state === 'hurt') { o.poison = c.poison; say(o, 'VENOM', '#d77bff'); } }
        } else f.vx *= 0.8;
      } else if (f.move === 'hspear') {   // Hellfire Spear: a burning spear hurled from his hand; hellfire erupts where it lands
        if (!f.fired && f.t >= m.start) { f.fired = true; const k = f.ch.scale / 1.5, [dx, dy] = XATL['hades-x'].spawn;
          (G.xshots = G.xshots || []).push({ owner: f.side, set: 'hades-x', a: 'proj', x: f.x + f.face * dx * k, y: f.y - dy * k, vx: f.face * 1000, k, dmg: m.dmg, stun: m.stun, push: m.push, w: 120, h: 50, still: true, burn: 2, boom: 'boom' }); FX.whoosh(true); }
      } else if (f.move === 'surge') {   // Leviathan Lunge: he coils and strikes like a sea serpent
        if (f.t >= m.start && f.t < m.start + m.act && !f.hit) {
          f.vx = f.face * 950; const o = opp(f), H = BODY_H * f.ch.size, reach = 170 * FS * f.ch.size;
          if (o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - 20 : f.x - reach, y: f.y - H, w: reach + 20, h: H }, hurtbox(o))) { f.hit = true; f.stompT = f.t; damage(f, o, m.dmg, m.stun, m.push, f.x + f.face * 90); f.vx *= 0.2; G.shake = Math.max(G.shake, 0.25); }
        } else f.vx *= 0.8;
      } else if (f.move === 'pbolt') {   // Thunder Breath: lightning gathers, then a bolt from his jaws carries on as a beam
        if (!f.fired && f.t >= m.start) { f.fired = true; const k = f.ch.scale / 1.5, [mx] = XATL['pegasus-x'].muzzle;
          G.beams.push({ owner: f.side, x: f.x + f.face * mx * k * 0.85, y: f.y - BODY_H * f.ch.size * 0.42, face: f.face, len: 420, t: 0, dur: m.act, dmg: m.dmg, hit: false, col: f.ch.special.col, kind: 'colossus' }); G.shake = Math.max(G.shake, 0.18); }
      } else if (f.move === 'pounce') {   // Hellfire Pounce: a burning lunge that ends in a triple claw rake
        if (f.t >= m.start && f.t < m.start + m.act && !f.hit) {
          f.vx = f.face * 1150; const o = opp(f), H = BODY_H * f.ch.size, reach = 160 * FS * f.ch.size;
          if (o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - 20 : f.x - reach, y: f.y - H, w: reach + 20, h: H }, hurtbox(o))) { f.hit = true; f.stompT = f.t; damage(f, o, m.dmg, m.stun, m.push, f.x + f.face * 80); f.vx *= 0.2; G.shake = Math.max(G.shake, 0.25); if (o.state === 'hurt') o.burn = 2; }
        } else f.vx *= 0.8;
      } else if (f.move === 'hslide') {   // Hunter's Slide: a low sprint-slide that sweeps the foe's legs
        if (f.t >= m.start && f.t < m.start + m.act && !f.hit) {
          f.vx = f.face * 1050; const o = opp(f), H = BODY_H * f.ch.size, reach = 150 * FS * f.ch.size;
          if (o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - 20 : f.x - reach, y: f.y - H * 0.5, w: reach + 20, h: H * 0.5 }, hurtbox(o))) { f.hit = true; damage(f, o, m.dmg, m.stun, m.push, f.x + f.face * 70); f.vx *= 0.25; }
        } else f.vx *= 0.8;
      } else if (f.move === 'volley') {   // Stag Arrow: draw, the spirit stag gathers, loose
        if (!f.fired && f.t >= m.start) { f.fired = true; const k = f.ch.scale / 1.5, [dx, dy] = XATL['diana-x'].spawn; (G.xshots = G.xshots || []).push({ owner: f.side, set: 'diana-x', a: 'proj', x: f.x + f.face * dx * k, y: f.y - dy * k, vx: f.face * 1150, k, dmg: m.dmg, stun: m.stun, push: m.push, w: 110, h: 46, still: true }); FX.whoosh(true); }
      } else if (f.move === 'roar') {   // Labyrinth Roar: a close-range blast of sound rings that blows the foe away
        if (f.t >= m.start && f.t < m.start + m.act) { if (!f.fired) { f.fired = true; G.shake = Math.max(G.shake, 0.35); }
          const o = opp(f), H = BODY_H * f.ch.size, reach = 300 * FS * f.ch.size;
          if (!f.hit && o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x + 20 : f.x - 20 - reach, y: f.y - H, w: reach, h: H }, hurtbox(o))) { f.hit = true; damage(f, o, m.dmg, m.stun, m.push, o.x - f.face * 30); } }
      } else if (f.move === 'cannon') {   // Solar Cannon: charge the core, swing a cannon round and fire a sun-beam from its muzzle
        if (!f.fired && f.t >= m.start) { f.fired = true; const k = f.ch.scale / 1.5, [mx, my] = XATL['helios-x'].muzzle;
          G.beams.push({ owner: f.side, x: f.x + f.face * mx * k, y: f.y - (f.ch.hover || 0) - my * k, face: f.face, len: 440, t: 0, dur: m.act, dmg: m.dmg, hit: false, col: f.ch.special.col, kind: 'helios' }); G.shake = Math.max(G.shake, 0.2); SFX.zap(); }
      } else if (f.move === 'gallop') {   // Stampede: a full gallop that ends in a hoof stomp the moment it connects
        if (f.t >= m.start && f.t < m.start + m.act && !f.hit) {
          f.vx = f.face * 1100; const o = opp(f), H = BODY_H * f.ch.size, reach = 150 * FS * f.ch.size;
          if (Math.random() < 0.5 && !calm) spark(f.x - f.face * 40, FLOOR - 6, ['#e8c98a', '#a8865a', '#ffd27a'], 1);
          if (o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - 30 : f.x - reach, y: f.y - H, w: reach + 30, h: H }, hurtbox(o))) {
            f.hit = true; f.stompT = f.t; damage(f, o, m.dmg, m.stun, m.push, f.x + f.face * 80); f.vx *= 0.15; G.shake = Math.max(G.shake, 0.3); spark(o.x, FLOOR - 20, ['#ffd27a', '#ffffff', '#e8c98a'], 22); }
        } else f.vx *= 0.8;
      } else if (f.move === 'serpent') {   // Serpent Strike: the painted serpents leave her hand and fly on as a projectile
        if (!f.fired && f.t >= m.start) { f.fired = true; const k = f.ch.scale / 1.5, [dx, dy] = XATL['medusa-x'].spawn; (G.xshots = G.xshots || []).push({ owner: f.side, set: 'medusa-x', a: 'proj', x: f.x + f.face * dx * k, y: f.y - dy * k, vx: f.face * 760, k, dmg: m.dmg, stun: m.stun, push: m.push, poison: 3.5, w: 120, h: 70 }); FX.whoosh(true); }
      } else if (f.move === 'zap') {   // Storm Beam: charge a lightning orb, then a beam picks up where the painted lightning leaves his hand
        if (!f.fired && f.t >= m.start) { f.fired = true; const H = BODY_H * f.ch.size; G.beams.push({ owner: f.side, x: f.x + f.face * H * 0.6, y: f.y - H * 0.55, face: f.face, len: 430, t: 0, dur: m.act, dmg: m.dmg, hit: false, col: f.ch.special.col, kind: 'colossus' }); G.shake = Math.max(G.shake, 0.18); SFX.zap(); }
      } else if (f.move === 'sthrow') {   // Shield Throw: the shield flies out, turns back and Mars catches it
        if (!f.fired && f.t >= m.start) { f.fired = true; f.shield = f.ch.id === 'vulcan' ? (() => { const k = f.ch.scale / 1.5, [dx, dy] = XATL['vulcan-x'].spawn; return { set: 'vulcan-x', spin: true, dmgOut: 10, dmgBack: 6, x: f.x + f.face * dx * k, y: f.y - dy * k, vx: f.face * 900, dir: f.face, phase: 'out', travel: 0 }; })()
          : { x: f.x + f.face * 80 * f.ch.size, y: f.y - BODY_H * f.ch.size * 0.6, vx: f.face * 880, dir: f.face, phase: 'out', travel: 0 }; FX.whoosh(true); }
        if (f.fired && !f.shield && f.catchT == null) f.catchT = f.t;   // caught (or the shield vanished at a round change)
        if (f.catchT != null && f.t - f.catchT >= 0.42) { f.state = 'idle'; f.move = null; f.catchT = null; }
      } else if (f.move === 'powerup') {   // Power Up: hold heavy punch + heavy kick to charge the super meter; let go (or fill it) to burst
        if (f.pwEnd == null) {
          if (f.t > 0.25) { f.meter = Math.min(100, f.meter + 42 * dt); f.hp = Math.min(f.maxHp, f.hp + f.maxHp * 0.05 * dt); }   // powering up also heals about 5% of max health per second
          if (!calm && !hasPowerArt(f) && Math.random() < 0.45) spark(f.x + rand(-45, 45), f.y - rand(0, BODY_H * f.ch.size), f.ch.special.col, 1);
          if ((!(inp.hkH && inp.hpH) && f.t > 0.4) || (f.meter >= 100 && f.t > 0.6 && !G.training) || f.t > 4) { f.pwEnd = f.t; G.shake = Math.max(G.shake, 0.3); spark(f.x, f.y - BODY_H * f.ch.size * 0.5, f.ch.special.col.concat(['#ffffff']), 24); SFX.power(); if (f.t > 0.5) say(f, 'HEALED', '#7dff8a'); }
        } else if (f.t - f.pwEnd >= 0.5) { f.state = 'idle'; f.move = null; }
      } else if (f.move === 'charge') {   // Shield Charge: a shoulder-down rush that stops dead on impact
        if (inAct && !f.hit) {
          f.vx = f.face * 1150; const o = opp(f), reach = 120 * FS;
          if (o.state !== 'ko' && overlap({ x: f.face > 0 ? f.x - 30 : f.x - reach, y: f.y - BODY_H, w: reach + 30, h: BODY_H }, hurtbox(o))) {
            f.hit = true; damage(f, o, m.dmg, m.stun, m.push, f.x + f.face * 60); f.vx *= 0.2; G.shake = Math.max(G.shake, 0.22); spark(f.x + f.face * 70, f.y - BODY_H * 0.55, ['#8fe6ff', '#ffffff', '#57b6ff'], 16); }
        } else f.vx *= 0.82;
      } else if (inAct && !f.hit) {
        const reach = m.reach * f.ch.size * FS, hb = m.low ? { x: f.face > 0 ? f.x : f.x - reach, y: f.y - BODY_H * f.ch.size * 0.55, w: reach, h: BODY_H * f.ch.size * 0.55 } : { x: f.face > 0 ? f.x : f.x - reach, y: f.y - BODY_H * f.ch.size * 0.85, w: reach, h: BODY_H * f.ch.size * 0.6 };
        if (overlap(hb, hurtbox(o)) && o.state !== 'ko') { f.hit = true; damage(f, o, Math.round(m.dmg * (f.ch.id === 'automaton' ? 1.15 : 1)), m.stun, m.push, f.x + f.face * reach * 0.75); }
      }
      if (f.t >= total && f.puQ && f.onGround && inp.hkH && inp.hpH) startMove(f, 'powerup');
      else if (f.t >= total && (f.onGround || f.move !== 'special')) { if(f.ch.id==='pegasus')f.y=FLOOR;f.state = f.onGround ? 'idle' : 'jump'; f.move = null; f.fired = false; f.superOn = false; }
    }
    if (canAct && G.mode === 'play') {
      if (f.onGround) f.face = toward;
      if (inp.super && f.meter >= 100 && f.onGround) startMove(f, 'special', true);
      else if (inp.heavy && !inp.hkick && TS3[f.ch.id] && f.onGround && G.t - (f.bbdT ?? -9) < 0.22) { f.bbdT = -9; startMove(f, TS3[f.ch.id].mv); f.ts3Hit = false; f.ts3Self = false; SFX.power(); }
      else if (f.onGround && ((inp.hkick && inp.heavy) || (inp.hkick && inp.hpH) || (inp.heavy && inp.hkH))) startMove(f, 'powerup');   // every fighter: hold heavy punch + heavy kick (either order)
      else if (inp.hkick && f.ch.id === 'marcus' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'charge'); SFX.zap(); }
      else if (inp.heavy && !inp.hkick && f.ch.id === 'diana' && f.onGround && G.t - (f.qcfT ?? -9) < 0.25) { f.qcfT = -9; startMove(f, 'volley'); }
      else if (inp.hkick && f.ch.id === 'hades' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'hspear'); }
      else if (inp.hkick && f.ch.id === 'neptune' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'surge'); FX.whoosh(true); }
      else if (inp.hkick && f.ch.id === 'pegasus' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'pbolt'); SFX.zap(); }
      else if (inp.hkick && f.ch.id === 'cerberus' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'pounce'); FX.whoosh(true); }
      else if (inp.hkick && f.ch.id === 'diana' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'hslide'); FX.whoosh(true); }
      else if (inp.hkick && f.ch.id === 'minotaur' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'roar'); SFX.power(); }
      else if (inp.hkick && f.ch.id === 'helios' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'cannon'); SFX.zap(); }
      else if (inp.hkick && f.ch.id === 'chiron' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'gallop'); SFX.zap(); }
      else if (inp.hkick && f.ch.id === 'medusa' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'serpent'); }
      else if (inp.hkick && f.ch.id === 'colossus' && f.onGround && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'zap'); SFX.zap(); }
      else if (inp.hkick && (f.ch.id === 'mars' || f.ch.id === 'vulcan') && f.onGround && !f.shield && G.t - (f.ffT ?? -9) < 0.35) { f.ffT = -9; startMove(f, 'sthrow'); }
      else if (inp.hkick) { startMove(f, 'hkick'); if (!f.onGround) f.airAttacked = true; }
      else if (inp.lkick) { startMove(f, 'lkick'); if (!f.onGround) f.airAttacked = true; }
      else if (inp.heavy) { startMove(f, 'heavy'); if (!f.onGround) f.airAttacked = true; }
      else if (inp.light) { startMove(f, 'light'); if (!f.onGround) f.airAttacked = true; }
      else if (f.onGround) {
        if (inp.up) { const d = inp.right ? 1 : inp.left ? -1 : 0; if (!f.cpu) BUF[f.side ? 'p2' : 'p1'].up = -1e9; const back = d && d !== f.face; f.vy = back ? -BACK_V : -JUMP_V; f.jT = -2 * f.vy / JGRAV; f.hop = true; f.onGround = false; f.state = 'jump'; f.airAttacked = false; f.vx = d * MOVE * Math.max(430, f.ch.speed * 1.75) * (back ? 1.45 : 1); f.jt = 0; f.flip = d ? (d === f.face ? 1 : -1) : 0; SFX.jump(); }   // back jumps are quicker and carry ~30% farther, to make space   // high arc: a forward jump carries clean over the opponent
        else if (f.crouch) { f.vx = 0; f.state = 'idle'; }
        else { const d = (inp.right ? 1 : 0) - (inp.left ? 1 : 0); f.vx = d * MOVE * f.ch.speed * 1.42 * (f.holdBack ? 0.7 : 1) * (f.slowT > 0 ? 0.55 : 1) * (f.ch.id === 'pegasus' ? 1.12 : 1); f.state = d ? 'walk' : 'idle'; }
      }
    }
    if (f.state === 'jump' && (f.jt || 0) < 0.06 && f.vx === 0 && !f.airAttacked) { const d = inp.right ? 1 : inp.left ? -1 : 0; if (d) { const back = d !== f.face; f.vx = d * MOVE * Math.max(430, f.ch.speed * 1.75) * (back ? 1.45 : 1); f.flip = back ? -1 : 1; if (back) { f.vy = -BACK_V + JGRAV * f.jt; f.jT = 2 * BACK_V / JGRAV; } } }   // a direction pressed a frame or two after jump still steers it
    if (f.state === 'jump') f.jt = (f.jt || 0) + dt; else f.flip = 0;   // an air attack cancels the flip
    // physics
    if (f.onGround || f.state === 'hurt' || f.state === 'ko') f.hop = false;   // knockbacks and launches keep their old arc
    if (!f.onGround) { f.vy += (f.hop ? JGRAV : GRAV) * dt; f.y += f.vy * dt; if (f.y >= FLOOR) { f.y = FLOOR; f.vy = 0; f.onGround = true; if (f.state === 'jump') { f.state = 'idle'; f.landAt = G.t; } if (f.state === 'attack' && f.move !== 'special') { f.state = 'idle'; f.move = null; } if (f.state === 'ko') { G.shake = 0.3; spark(f.x, FLOOR, ['#c9b48c', '#8a6a4a'], 14); } } }
    else if (f.state === 'hurt' || f.state === 'block' || f.state === 'ko') f.vx *= Math.pow(0.0009, dt);
    const priorX = f.x;
    f.x += f.vx * dt; f.x = clamp(f.x, WALL_L, WALL_R);
    if (f.state === 'walk' && f.onGround) f.strideTravel = (f.strideTravel || 0) + Math.abs(f.x - priorX);
  }
  function separate() {   // fighters push each other apart instead of overlapping
    const [a, b] = G.p, min = 88 * FS * (a.ch.size + b.ch.size) / 2;
    if ((!a.onGround && a.vy < 0) || (!b.onGround && b.vy < 0)) return;   // rising jumpers pass over
    if (Math.abs(a.y - b.y) < 120 && Math.abs(a.x - b.x) < min) { const mid = (a.x + b.x) / 2, s = Math.sign(a.x - b.x) || (a.side ? 1 : -1); a.x = clamp(mid + s * min / 2, 50, VW - 50); b.x = clamp(mid - s * min / 2, 50, VW - 50); if (Math.abs(a.x - b.x) < min) (a.x <= 50 || a.x >= VW - 50 ? b : a).x += s * (min - Math.abs(a.x - b.x)) * (a.x <= 50 || a.x >= VW - 50 ? -1 : 1); }
  }
  // fighters with a hand-drawn super sheet play their super at half speed so every pose reads
  const SUPER_PACE = 0.5;
  function superPace(f) { if (f.ch.id === 'aeternus' && f.state === 'attack' && f.move === 'special') return 0.4; if (f.ch.id === 'hades' && f.state === 'attack' && f.move === 'special' && xImg('hades-x').naturalWidth) return 0.38; if (f.ch.id === 'neptune' && f.state === 'attack' && f.move === 'special' && xImg('neptune-x').naturalWidth) return 0.42; if (f.ch.id === 'pegasus' && f.state === 'attack' && f.move === 'special' && xImg('pegasus-x').naturalWidth) return 0.45; if (f.ch.id === 'cerberus' && f.state === 'attack' && f.move === 'special' && xImg('cerberus-x').naturalWidth) return 0.42; return f.state === 'attack' && f.move === 'special' && f.superOn && (window.__ARENA_SUPERS || {})[f.ch.id] ? SUPER_PACE : 1; }
  function fireSpecial(f) {
    const sp=f.ch.special,id=f.ch.id,sup=f.superOn,mul=sup?2.2:1,top=f.y-BODY_H*f.ch.size*.55;
    const power=Math.round(12*(sup?1.35:1));
    const projectile=(kind,speed,damage=power)=>{
      G.shots.push({owner:f.side,x:f.x+f.face*62,y:top,vx:f.face*speed,set:sp.set||'bfx',a:sp.a||'orb',
        sc:sp.sc||1,dmg:damage,col:sp.col,life:2.3,face:f.face,kind});
    };
    if(id==='aeternus'){ const k=f.ch.scale/1.5, fr=XATL['aeternus-x3'].special[7], tip=(fr[2]-fr[4])*0.92, eye=fr[5]-fr[3]*0.2;   // Wrath of the Engine: lightning from his eyes, picking up where the painted beam ends
      G.beams.push({owner:f.side,x:f.x+f.face*tip*k,y:f.y-eye*k,face:f.face,len:sup?680:540,t:0,dur:sup?.62:.5,dmg:Math.round(15*mul),hit:false,col:sp.col,kind:'aeternus'});G.shake=Math.max(G.shake,.22);G.flash=Math.max(G.flash||0,.12);
    } else if(id==='chiron'){
      const target=opp(f);
      for(let i=0;i<(sup?9:6);i++)G.shots.push({owner:f.side,x:clamp(target.x+(i-2.5)*49,WALL_L+15,WALL_R-15),
        y:FLOOR-310-(i%3)*38,vx:0,vy:850+(i%3)*85,rain:true,set:sp.set,a:sp.a,
        kind:'chiron',sc:sp.sc||1,dmg:sup?7:5,col:sp.col,life:1.3,face:1});
    } else if(['marcus','medusa','diana'].includes(id)) { projectile(id,sp.speed||500,id==='medusa'?2:id==='hades'?Math.round(power*(sup?1.4:1.2)):power); if(id==='hades') { spark(f.x+f.face*100,top,sp.col,18); G.shake=Math.max(G.shake,0.12); } }
    else if(id==='hades'){f.armyHit=false;G.shake=Math.max(G.shake,.2);}   // Legion of the Dead: the painted army itself hits (see the special update)
    else if(id==='helios')G.beams.push({owner:f.side,x:f.x+f.face*50,y:top-6,face:f.face,len:sp.len*(sup?1.45:1),
      t:0,dur:sup?.50:.38,dmg:Math.round(13*mul),hit:false,col:sp.col,kind:'helios'});
    else if(id==='neptune'){ const k=f.ch.scale/1.5,[mx,my]=XATL['neptune-x'].muzzle;   // Tidal Breath: a torrent from his jaws
      G.beams.push({owner:f.side,x:f.x+f.face*mx*k*0.92,y:f.y-my*k,face:f.face,len:sup?520:380,t:0,dur:sup?.55:.42,dmg:Math.round(13*mul),hit:false,col:sp.col,kind:'neptune'});G.shake=Math.max(G.shake,.2);
    } else if(id==='vulcan'){
      for(let i=0;i<(sup?4:2);i++)G.waves.push({owner:f.side,x:f.x+f.face*(65+i*35),vx:f.face*(id==='neptune'?510:430),
        dmg:sup?12:8,life:1.8,col:sp.col,delay:i*.10,kind:id});
      G.shake=Math.max(G.shake,.24);
    } else if(id==='cerberus'){ const k=f.ch.scale/1.5,[dx,dy]=XATL['cerberus-x'].spawn;   // Hellfire Blast: the painted fireball leaves his jaws
      (G.xshots=G.xshots||[]).push({owner:f.side,set:'cerberus-x',a:'proj',x:f.x+f.face*dx*k,y:f.y-dy*k,vx:f.face*(sup?820:700),k,dmg:Math.round(14*(sup?1.6:1)),stun:.5,push:380,w:120,h:90,burn:sup?3:0});G.shake=Math.max(G.shake,.15);
    } else if(id==='pegasus'){ const k=f.ch.scale/1.5,[dx]=XATL['pegasus-x'].spawn;   // Tempest Gale: the painted tornado rolls across the arena
      (G.xshots=G.xshots||[]).push({owner:f.side,set:'pegasus-x',a:'proj',x:f.x+f.face*dx*k,y:f.y,by:f.y-BODY_H*f.ch.size*0.5,vx:f.face*(sup?600:500),k,dmg:Math.round(13*(sup?1.6:1)),stun:.55,push:420,w:110,h:BODY_H*f.ch.size,still:true});G.shake=Math.max(G.shake,.15);
    } else if(['colossus','mars','minotaur'].includes(id)){
      f.dashDmg=Math.round((id==='colossus'?19:15)*mul);f.dashHit=false;spark(f.x,f.y-80,sp.col,14);
    } else if(sp.kind==='proj')projectile(id,sp.speed||500);
    else if(sp.kind==='beam')G.beams.push({owner:f.side,x:f.x+f.face*50,y:top,face:f.face,len:sp.len,t:0,dur:.35,dmg:Math.round(13*mul),hit:false,col:sp.col,kind:id});
    else if(sp.kind==='wave')G.waves.push({owner:f.side,x:f.x+f.face*60,vx:f.face*470,dmg:power,life:1.6,col:sp.col,delay:0,kind:id});
    else if(sp.kind==='dash'){f.dashDmg=Math.round(15*mul);f.dashHit=false;}
  }
  function updateShield(f, dt) {   // Mars's thrown shield: out ~470 units, then home back to his hand; it can hit once each way
    const s = f.shield, o = opp(f);
    if (s.phase === 'out') { s.x += s.vx * dt; s.travel += Math.abs(s.vx * dt); if (s.travel > 470 || s.x < WALL_L - 30 || s.x > WALL_R + 30) s.phase = 'back'; }
    else { const tx = f.x + f.face * 40, ty = f.y - BODY_H * f.ch.size * 0.6, dx = tx - s.x, dy = ty - s.y, d = Math.hypot(dx, dy) || 1, step = 1050 * dt;
      if (d <= Math.max(step, 36)) { f.shield = null; FX.block(); return; }
      s.x += dx / d * step; s.y += dy / d * step; s.dir = Math.sign(dx) || s.dir; }
    const key = s.phase === 'out' ? 'hitOut' : 'hitBack';
    if (!s[key] && o.state !== 'ko' && overlap({ x: s.x - 34, y: s.y - 30, w: 68, h: 60 }, hurtbox(o))) { s[key] = true; damage(f, o, s.phase === 'out' ? (s.dmgOut || 9) : (s.dmgBack || 6), 0.32, 260, s.x); }
  }
  function drawShield(f) {
    const s = f.shield, set = s && s.set || 'mars-x', im = xImg(set); if (!s || !im.complete || !im.naturalWidth) return;
    const [sx, sy, w, h, ax, ay] = XATL[set].proj[0], k = f.ch.scale / 1.5;
    ctx.save(); ctx.translate(s.x, s.y + (calm ? 0 : Math.sin(G.t * 20) * 3)); ctx.scale(s.dir, 1); if (!calm) ctx.rotate(s.phase === 'back' && s.spin ? G.t * 16 : Math.sin(G.t * 14) * 0.1);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(im, sx, sy, w, h, -ax * k, -ay * k, w * k, h * k); ctx.restore();
  }
  function hasPowerArt(f) { return (f.ch.id === 'hades' && !!xImg('hades-x').naturalWidth) || (f.ch.id === 'neptune' && !!xImg('neptune-x').naturalWidth) || (f.ch.id === 'pegasus' && !!xImg('pegasus-x').naturalWidth) || (f.ch.id === 'cerberus' && !!xImg('cerberus-x').naturalWidth) || (f.ch.id === 'diana' && !!xImg('diana-x').naturalWidth) || (f.ch.id === 'vulcan' && !!xImg('vulcan-x').naturalWidth) || (f.ch.id === 'minotaur' && !!xImg('minotaur-x').naturalWidth) || (f.ch.id === 'helios' && !!xImg('helios-x').naturalWidth) || (f.ch.id === 'chiron' && !!xImg('chiron-x').naturalWidth) || (f.ch.id === 'medusa' && !!xImg('medusa-x').naturalWidth) || (f.ch.id === 'colossus' && !!xImg('colossus-x').naturalWidth) || (f.ch.id === 'mars' && !!xImg('mars-x').naturalWidth) || (f.ch.id === 'marcus' && !!xImg('marcus-x2').naturalWidth); }
  const powering = (f) => f.state === 'attack' && f.move === 'powerup';
  function drawView(f) { return powering(f) && !hasPowerArt(f) ? Object.assign(Object.create(f), { state: 'idle', move: null }) : f; }   // fighters without power-up art hold their stance inside the aura
  function drawPowerAura(f) {
    if (!powering(f) || hasPowerArt(f)) return;
    const c = f.ch.special.col, H = BODY_H * f.ch.size, cy = f.y - H * 0.5, k = f.pwEnd == null ? Math.min(1, f.t / 0.35) : Math.max(0, 1 - (f.t - f.pwEnd) / 0.5), pulse = calm ? 1 : 1 + Math.sin(G.t * 18) * 0.08, burst = f.pwEnd != null ? 1 + (f.t - f.pwEnd) * 1.6 : 1;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.6 * k;
    const g = ctx.createRadialGradient(f.x, cy, 8, f.x, cy, H * 0.7 * pulse * burst); g.addColorStop(0, c[1]); g.addColorStop(0.45, c[0]); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(f.x - H * 1.4, cy - H * 1.4, H * 2.8, H * 2.8);
    ctx.globalAlpha = 0.9 * k; ctx.strokeStyle = c[0]; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(f.x, f.y + 2, 70 * f.ch.size * pulse * burst, 12 * pulse, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }
  function updateXShots(dt) {   // painted projectiles (Medusa's serpents): fly straight, hit once, vanish off-stage
    G.xshots = (G.xshots || []).filter((s) => { s.x += s.vx * dt; s.t = (s.t || 0) + dt; const o = G.p[1 - s.owner];
      if (o.state !== 'ko' && overlap({ x: s.x - s.w / 2, y: (s.by ?? s.y) - s.h / 2, w: s.w, h: s.h }, hurtbox(o))) { damage(G.p[s.owner], o, s.dmg, s.stun, s.push, s.x); if (s.poison && o.state === 'hurt') { o.poison = s.poison; say(o, 'VENOM', '#d77bff'); } if (s.burn && o.state === 'hurt') o.burn = s.burn; if (s.boom) { (G.xfx = G.xfx || []).push({ set: s.set, a: s.boom, x: o.x, y: FLOOR, k: s.k, t: 0, dur: 0.6, dir: Math.sign(s.vx) || 1 }); G.shake = Math.max(G.shake, 0.3); } return false; }
      return s.x > WALL_L - 200 && s.x < WALL_R + 200; });
  }
  function drawXShots() {
    G.xfx = (G.xfx || []).filter((e) => (e.t += 1 / 60) < e.dur);   // painted impact effects (Hades's hellfire eruption)
    for (const e of G.xfx) { const im = xImg(e.set); if (!im.naturalWidth) continue; const [sx, sy, w, h, ax, ay] = XATL[e.set][e.a][0], p = e.t / e.dur, sc = e.k * (0.7 + 0.3 * Math.min(1, p * 4));
      ctx.save(); ctx.globalAlpha = p < 0.7 ? 1 : (1 - p) / 0.3; ctx.translate(e.x, e.y); ctx.scale(e.dir * sc, sc); ctx.imageSmoothingEnabled = true; ctx.drawImage(im, sx, sy, w, h, -ax, -ay, w, h); ctx.restore(); }
    for (const s of G.xshots || []) { const im = xImg(s.set); if (!im.complete || !im.naturalWidth) continue; const [sx, sy, w, h, ax, ay] = XATL[s.set][s.a][0];
      ctx.save(); ctx.translate(s.x, s.y + (calm || s.still ? 0 : Math.sin(s.t * 18) * 4)); ctx.scale(Math.sign(s.vx) || 1, 1); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(im, sx, sy, w, h, -ax * s.k, -ay * s.k, w * s.k, h * s.k); ctx.restore(); }
  }
  function aeternusAnim(f) {   // Aeternus: idle (with a lightning charge), walk, jumps and flips, four painted attacks
    const X = (a, i) => ({ h: { set: 'aeternus-x3', a }, idx: Math.max(0, Math.min(XATL['aeternus-x3'][a].length - 1, Math.floor(i))), mix: 0 });
    const IDLE = [0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 11, 12, 13, 14, 15, 12];
    if (f.state === 'attack') { const m = MOVES[f.move] || MOVES.light, T = m.start + m.act + m.rec, p = clamp(f.t / T, 0, 0.9999);
      if (f.move === 'powerup') return f.pwEnd == null ? X('idle', f.t < 0.3 ? 5 + f.t / 0.1 : 7 + (Math.floor(f.t * 10) % 4)) : X('idle', 11);
      if (f.move === 'special') return X('special', f.t < m.start ? f.t / m.start * 7 : 7 + (f.t - m.start) / (m.act + m.rec) * 9);
      const a = { light: 'light', heavy: 'heavy', lkick: 'lkick', hkick: 'hkick' }[f.move] || 'heavy'; return X(a, p * 16); }
    if (f.state === 'jump') { const p = (f.jt || 0) / (f.jT || 0.825); if (f.flip) return X('flip', 2 + p * 9); return X('jump', p < 0.12 ? 2 : 3 + p * 6); }
    if (f.state === 'idle' && G.t - (f.landAt ?? -9) < 0.24) return X('jump', 10 + (G.t - f.landAt) / 0.24 * 5);
    if (f.state === 'walk') { let i = ((((f.strideTravel || 0) / 170) % 1) + 1) % 1 * 16; if (f.vx * f.face < 0) i = 15.99 - i; return X('walk', i); }
    if (f.state === 'block') return X('light', 0);
    if (f.state === 'hurt') return X('jump', f.knockdown ? 13 : 1);
    if (f.state === 'ko') return X('jump', Math.min(13, 11 + f.t * 6));
    if (f.crouch) return X('jump', 12);
    return X('idle', IDLE[Math.floor(f.anim * 7) % IDLE.length]);
  }
  function dashHit(f) { const o = opp(f); const reach = 120 * f.ch.size * FS;   // the rush hits in front of the charger: a centred box never touched anyone, since fighters are kept apart
    if (!f.dashHit && overlap({ x: f.face > 0 ? f.x - 30 : f.x - reach, y: f.y - BODY_H * f.ch.size, w: reach + 30, h: BODY_H * f.ch.size }, hurtbox(o)) && o.state !== 'ko') { f.dashHit = true; damage(f, o, f.dashDmg, 0.5, 420, (f.x + o.x) / 2); } }
  function updateAttacks(dt) {
    G.shots.forEach(shot=>{
      shot.x+=shot.vx*dt;
      if(shot.rain)shot.y+=shot.vy*dt;
      shot.life-=dt;
      const t=G.p[1-shot.owner],attacker=G.p[shot.owner];
      G.shots.forEach(o=>{if(o===shot||o.owner===shot.owner||o.dead||shot.dead)return;
        if(Math.abs(o.x-shot.x)<36&&Math.abs(o.y-shot.y)<40){
          shot.dead=o.dead=true;spark(shot.x,shot.y,shot.col.concat(o.col),15);FX.clang(true);
        }
      });
      if(shot.kind==='hades'&&!shot.dead&&t.state!=='ko'&&t.petrified<=0&&Math.abs(shot.x-t.x)<250)
        t.x=clamp(t.x+Math.sign(shot.x-t.x)*75*dt,WALL_L,WALL_R);
      const box=shot.rain?{x:shot.x-12,y:shot.y-32,w:24,h:64}:{x:shot.x-24,y:shot.y-24,w:48,h:48};
      if(!shot.dead&&!shot.hit&&t.state!=='ko'&&overlap(box,hurtbox(t))){
        shot.hit=true;
        damage(attacker,t,shot.dmg,shot.kind==='medusa'?.12:.46,shot.kind==='medusa'?0:260,shot.x);
        if(shot.kind==='medusa'&&t.hp>0&&t.state==='hurt'){
          t.petrified=4;t.petrifyOwner=attacker.side;t.state='idle';t.t=0;t.vx=0;t.vy=0;
          say(t,'PETRIFIED · 4 SEC','#dedce3');
        }
        if(shot.kind!=='diana')shot.dead=true;
        if(shot.kind==='diana')spark(t.x,t.y-90,['#b6ff4a','#f7ffed'],24);
      }
      if(shot.x< -75||shot.x>VW+75||shot.y>FLOOR+80||shot.life<=0)shot.dead=true;
    });
    G.shots = G.shots.filter((s) => !s.dead && s.life > 0);
    G.beams.forEach((b) => { b.t += dt; const t = G.p[1 - b.owner], box = { x: b.face > 0 ? b.x : b.x - b.len, y: b.y - 26, w: b.len, h: b.kind === 'aeternus' ? 150 : 52 };
      if (!b.hit && b.t > 0.05 && t.state !== 'ko' && overlap(box, hurtbox(t))) { b.hit = true; damage(G.p[b.owner], t, b.dmg, 0.55, 380, t.x - b.face * 20); } });
    G.beams = G.beams.filter((b) => b.t < b.dur);
    G.waves.forEach((w) => { if (w.delay > 0) { w.delay -= dt; return; } w.x += w.vx * dt; w.life -= dt; const t = G.p[1 - w.owner];
      if (!w.hit && t.state !== 'ko' && t.onGround && overlap({ x: w.x - 26, y: FLOOR - 70, w: 52, h: 70 }, hurtbox(t))) { w.hit = true; damage(G.p[w.owner], t, w.dmg, 0.5, 320, w.x); } });
    G.waves = G.waves.filter((w) => w.life > 0 && !w.hit && w.x > -40 && w.x < VW + 40);
    (G.rings || []).forEach((r) => { r.t += dt; }); G.rings = (G.rings || []).filter((r) => r.t < r.max);
    (G.texts || []).forEach((t) => { t.t -= dt; t.y = Math.max(165, t.y - 40 * dt); }); G.texts = (G.texts || []).filter((t) => t.t > 0);
    G.fx.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 900 * dt; p.life -= dt; }); G.fx = G.fx.filter((p) => p.life > 0);
  }

  /* ================= the computer opponent ================= */
  function cpuInput(f, dt) {
    const o = opp(f), c = f.cpu, lvl = c.level, dx = o.x - f.x, dist = Math.abs(dx) / FS, fwd = Math.sign(dx) || f.face;
    const inp = { left: false, right: false, up: false, down: false, light: false, heavy: false, lkick: false, hkick: false, special: false, super: false, breaker: false };
    if (f.state === 'hurt' && f.meter >= 40 && f.combo !== -1 && opp(f).combo >= 2 && Math.random() < 0.05 * lvl) inp.breaker = true;
    if (f.state === 'attack' && f.hit && Math.random() < 0.25 * lvl) inp[pick(['heavy', 'hkick', 'lkick'])] = true;
    const go = (d) => { if (d > 0) inp.right = true; else if (d < 0) inp.left = true; };
    const react = clamp(0.1 + 0.25 * lvl, 0, 0.95);
    // incoming danger: block or jump
    const threat = (o.state === 'attack' && dist < 190 && o.t < 0.25) || G.shots.some((s) => s.owner !== f.side && Math.sign(f.x - s.x) === Math.sign(s.vx) && Math.abs(f.x - s.x) < 260) || G.waves.some((w) => w.owner !== f.side && Math.abs(f.x - w.x) < 230) || G.beams.some((b) => b.owner !== f.side);
    if (threat && c.reacted !== G.t) { c.reacted = G.t; c.def = Math.random() < react ? pick(['block', 'block', 'crouch', 'jump']) : null; c.defT = 0.35; }
    c.defT -= dt;
    if (c.def && c.defT > 0) { if (c.def === 'crouch') { inp.down = true; go(-fwd); } else if (c.def === 'block') go(-fwd); else if (f.onGround && c.def === 'jump') { inp.up = true; c.def = null; } return inp; }
    c.think -= dt;
    if (c.think <= 0) {
      c.think = rand(0.12, 0.35) / (0.6 + lvl * 0.2);
      const r = Math.random();
      if (f.meter >= 100 && dist < 420 && r < 0.5) c.plan = 'super';
      else if (dist > 330) c.plan = f.cool <= 0 && r < 0.25 + lvl * 0.08 ? 'special' : r < 0.85 ? 'approach' : 'jumpin';
      else if (dist > 125) c.plan = r < 0.55 ? 'approach' : r < 0.7 && f.cool <= 0 ? 'special' : r < 0.82 ? 'jumpin' : 'wait';
      else c.plan = r < 0.42 ? 'light' : r < 0.68 ? 'heavy' : r < 0.8 ? 'back' : r < 0.88 && f.cool <= 0 ? 'special' : 'wait';
    }
    switch (c.plan) {
      case 'approach': go(fwd); break;
      case 'back': go(-fwd); break;
      case 'jumpin': if (f.onGround) { inp.up = true; go(fwd); } else if (dist < 140) inp.heavy = true; else go(fwd); break;
      case 'light': inp.light = true; c.plan = Math.random() < 0.4 + lvl * 0.1 ? 'light2' : 'wait'; break;
      case 'light2': if (f.state !== 'attack') { inp.light = true; c.plan = 'wait'; } break;
      case 'heavy': inp[pick(['heavy', 'hkick', 'lkick'])] = true; c.plan = 'wait'; break;
      case 'special': if (f.meter >= 100) inp.super = true; else inp.heavy = true; c.plan = 'wait'; break;
      case 'super': inp.super = true; c.plan = 'wait'; break;
      default: break;
    }
    if (f.ch.id === 'marcus' && f.onGround && f.state !== 'attack' && dist > 200 && dist < 560 && Math.random() < 0.01 * lvl) { f.ffT = G.t; inp.hkick = true; }   // the CPU Marcus uses his Shield Charge too
    if (f.state === 'attack' && f.move === 'powerup') inp.hkH = inp.hpH = dist > 280;   // every CPU powers up when it's safe
    else if (f.onGround && f.state !== 'attack' && dist > 480 && f.meter < 70 && Math.random() < 0.006 * lvl) { inp.hkick = inp.heavy = true; }
    if (TS3[f.ch.id] && f.onGround && (f.state === 'idle' || f.state === 'walk') && G.t - (f.cpuTs3 ?? -9) > 3 && !(f.ch.id === 'helios' && f.hp < f.maxHp * 0.4) && dist > 90 && dist < 300 && Math.random() < 0.006 * lvl) { f.cpuTs3 = G.t; f.bbdT = G.t; inp.heavy = true; inp.hkick = false; }   // CPUs use their third special up close
    if (f.ch.id === 'hades' && f.onGround && f.state !== 'attack' && dist > 260 && dist < 700 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Hades hurls his spear
    if (f.ch.id === 'neptune' && f.onGround && f.state !== 'attack' && dist > 220 && dist < 560 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Neptune lunges
    if (f.ch.id === 'pegasus' && f.onGround && f.state !== 'attack' && dist > 220 && dist < 560 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Pegasus breathes lightning
    if (f.ch.id === 'cerberus' && f.onGround && f.state !== 'attack' && dist > 200 && dist < 560 && Math.random() < 0.009 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Cerberus pounces
    if (f.ch.id === 'diana' && f.onGround && f.state !== 'attack' && dist > 180 && dist < 420 && Math.random() < 0.006 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // ...and slides in at mid range
    else if (f.ch.id === 'diana' && f.onGround && f.state !== 'attack' && dist > 260 && dist < 700 && Math.random() < 0.009 * lvl) { f.qcfT = G.t; inp.heavy = true; inp.hkick = false; }   // the CPU Diana fires her Stag Arrow
    if (f.ch.id === 'vulcan' && f.onGround && f.state !== 'attack' && !f.shield && dist > 240 && dist < 620 && Math.random() < 0.009 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Vulcan throws his hammer
    if (f.ch.id === 'minotaur' && f.onGround && f.state !== 'attack' && dist > 120 && dist < 330 && Math.random() < 0.01 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Minotaur roars up close
    if (f.ch.id === 'helios' && f.onGround && f.state !== 'attack' && dist > 220 && dist < 560 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Helios uses his Solar Cannon
    if (f.ch.id === 'chiron' && f.onGround && f.state !== 'attack' && dist > 220 && dist < 600 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Chiron uses his Stampede
    if (f.ch.id === 'medusa' && f.onGround && f.state !== 'attack' && dist > 240 && dist < 640 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Medusa uses her Serpent Strike
    if (f.ch.id === 'colossus' && f.onGround && f.state !== 'attack' && dist > 220 && dist < 520 && Math.random() < 0.008 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }   // the CPU Colossus uses his Storm Beam
    if (f.ch.id === 'mars') {   // the CPU Mars throws his shield from range
      if (f.onGround && f.state !== 'attack' && !f.shield && dist > 240 && dist < 620 && Math.random() < 0.009 * lvl) { f.ffT = G.t; inp.hkick = true; inp.heavy = false; }
    }
    return inp;
  }

  /* ================= main loop ================= */
  let last = performance.now();
  function update(dt) {
    if (!G || G.pause) return;
    if (G.cine) { G.cine.t += dt; pressed.clear(); touchPressed.clear(); if (G.cine.t >= G.cine.dur) cineEnd(); return; }
    if (G.cutin) {
      G.cutin.t += dt;
      if (G.cutin.t >= G.cutin.dur) G.cutin = null;
      pressed.clear(); touchPressed.clear();
      return; // Freeze inputs, timer and both fighters during the cinematic.
    }
    G.t += dt; if (G.banner) G.banner.t += dt; if (G.comboMsg) G.comboMsg.t -= dt; G.flash = Math.max(0, (G.flash || 0) - dt); G.shake = Math.max(0, G.shake - dt);
    if (G.stop > 0) { G.stop -= dt; return; }   // hit-stop: freeze on impact
    if (G.slow > 0) { G.slow -= dt; dt *= 0.3; }
    if (G.mode === 'intro') { if (G.t > 1.7) { G.mode = 'play'; G.banner = null; } }
    if (G.training) { G.timer = 60; const [me, dm] = G.p; me.meter = 100; if (dm.state !== 'hurt' && G.t - (dm.lastHit || -9) > 1.6) { dm.hp = dm.maxHp; dm.poison = dm.burn = 0; } }
    else if (G.mode === 'play') { G.timer -= dt; if (G.timer <= 0) { G.timer = 0; const [a, b] = G.p; const w = a.hp / a.maxHp >= b.hp / b.maxHp ? a : b; knockout(w, opp(w)); G.banner = { text: 'TIME', sub: '', t: 0, big: true }; } }
    const none = { left: false, right: false, up: false, down: false, light: false, heavy: false, lkick: false, hkick: false, special: false, super: false, breaker: false };
    G.p.forEach((f) => { const inp = G.mode === 'play' && !f.dummy ? (f.cpu ? cpuInput(f, dt) : humanInput(f.side ? 'p2' : 'p1')) : none; fighterUpdate(f, inp, dt); });
    separate(); updateAttacks(dt); updateXShots(dt);
    if (G.mode === 'ko' && G.t > 2.6) {
      const champ = G.p.find((f) => f.wins >= 2);
      if (champ) { G.mode = 'over'; G.winner = champ; MUSIC.pause(); SFX.win(); setTimeout(() => speak(champ.ch, 'win'), 350); showResult(champ); }
      else { const rw = G.p.reduce((a, b) => (b.lastRoundWin > a.lastRoundWin ? b : a)), sc = G.scenes && G.scenes[rw.side], tf = sc && sc.taunt[(G.round - 1) % 2];
        if (!(tf && cineStrip(tf, rw.side, 'taunt', calm ? 1.2 : 1.9, true))) { G.round += 1; startRound(); } }
    }
    pressed.clear(); touchPressed.clear();
  }

  /* ================= drawing ================= */
  const BUSY = ['bg-sketch', 'bg-tesla', 'bg-orbs', 'bg-chamber'];
  const bgCache = new Map();
  function bakedBg(im) {   // a full-resolution, slightly darkened copy: sharp backdrops, fighters still stand out
    if (bgCache.has(im)) return bgCache.get(im);
    const busy = BUSY.some((n) => im.src.includes(n)), wide = im.naturalWidth / im.naturalHeight > 2.2, W = wide ? Math.round(VH * im.naturalWidth / im.naturalHeight) : Math.round(VW * 1.08), Hh = VH, s = Math.max(W / im.naturalWidth, Hh / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
    const K = clamp(1 / s, 1, 3);   // bake at the art's own resolution (no shrink-and-grow blur)
    const c = document.createElement('canvas'); c.width = Math.round(W * K); c.height = Math.round(Hh * K); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high';
    g.drawImage(im, (W - w) / 2 * K, (Hh - h) / 2 * K, w * K, h * K); g.fillStyle = busy ? 'rgba(12,8,5,0.45)' : 'rgba(12,8,5,0.22)'; g.fillRect(0, 0, c.width, c.height);
    const v = g.createRadialGradient(c.width / 2, c.height * 0.62, c.height * 0.15, c.width / 2, c.height * 0.62, c.width * 0.6); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.45)'); g.fillStyle = v; g.fillRect(0, 0, c.width, c.height);
    c.meta = { W, Hh, w, h, K }; bgCache.set(im, c); return c;
  }
  function bgLife(c, dx, dy, dw, dh) {   // animated fire, smoke and water on top of the painted stage (bg-fx.js)
    if (!window.ArenaBgFX || !c.meta) return;
    const { W, Hh, w, h } = c.meta, key = (G.bg.src.match(/bg-[a-z]+/) || [''])[0];
    const toWorld = (u, v) => [dx + ((W - w) / 2 + u * w) / W * dw, dy + ((Hh - h) / 2 + v * h) / Hh * dh]; toWorld.k = w / W * dw;
    window.ArenaBgFX.draw(ctx, key, toWorld, performance.now() / 1000, calm);
  }
  function drawBg() {
    const im = G.bg, R = CAM ? { x: CAM.x0, y: CAM.top, w: CAM.w, h: CAM.h } : { x: 0, y: 0, w: VW, h: VH }; ctx.fillStyle = '#120c08'; ctx.fillRect(R.x, R.y, R.w, R.h); ctx.imageSmoothingQuality = 'high';
    if (im.complete && im.naturalWidth && CAM) {   // upright phone: the whole backdrop scaled to the view's height, drifting gently with the fight
      // drawn in world space and sized to the whole stage, so the painted floor stays under the fighters as the camera pans and zooms
      const c = bakedBg(im), bw = c.width / c.meta.K, k = Math.max(BASE.h / VH, BASE.w / bw) * 1.06, dw = bw * k, dh = VH * k, mid = BASE.minX + BASE.w / 2, room = Math.max(0, (dw - BASE.w) / 2);
      const dx = mid - dw / 2 - clamp((CX - mid) * 0.15, -room * 0.45, room * 0.45), dy = VH - BASE.h + (BASE.h - dh) * 0.7;
      ctx.drawImage(c, dx, dy, dw, dh); bgLife(c, dx, dy, dw, dh); }
    else if (im.complete && im.naturalWidth) { const c = bakedBg(im), par = (G.p[0].x + G.p[1].x) / 2 - VW / 2, bw = c.width / c.meta.K;
      if (bw > VW * 1.5) { const extra = bw - VW; G.pan = (G.pan ?? 0) + (clamp(par / 330, -1, 1) * extra / 2 - (G.pan ?? 0)) * 0.06; ctx.drawImage(c, -extra / 2 - G.pan, 0, bw, VH); bgLife(c, -extra / 2 - G.pan, 0, bw, VH); }   // panoramic stage: the camera drifts toward the action
      else { ctx.drawImage(c, -VW * 0.04 - par * 0.04, 0, VW * 1.08, VH); bgLife(c, -VW * 0.04 - par * 0.04, 0, VW * 1.08, VH); } }
    const g = ctx.createLinearGradient(0, R.y, 0, VH); g.addColorStop(0, 'rgba(10,6,4,0.35)'); g.addColorStop(0.7, 'rgba(10,6,4,0.15)'); g.addColorStop(1, 'rgba(10,6,4,0.5)'); ctx.fillStyle = g; ctx.fillRect(R.x, R.y, R.w, R.h);
    ctx.fillStyle = 'rgba(20,12,6,0.35)'; ctx.fillRect(R.x, FLOOR, R.w, VH - FLOOR);
  }
  // Every fighter keeps its own atlas, center/foot anchors, and attack poses.
  // These profiles create additional displayed motion samples (not new painted art).
  const MOTION_PACKS = {
    marcus:   { cadence: 1.06, lean: 1.0, bounce: 1.0, power: 1.0 },
    mars:     { cadence: 1.04, lean: 1.1, bounce: 0.9, power: 1.2 },
    colossus: { cadence: 0.77, lean: 0.6, bounce: 0.5, power: 1.5 },
    medusa:   { cadence: 1.13, lean: 0.8, bounce: 0.6, power: 0.85 },
    minotaur: { cadence: 0.92, lean: 1.2, bounce: 1.2, power: 1.5 },
    vulcan:   { cadence: 0.90, lean: 0.9, bounce: 0.7, power: 1.35 },
    chiron:   { cadence: 1.04, lean: 0.7, bounce: 0.6, power: 0.9 },
    diana:    { cadence: 1.22, lean: 1.15, bounce: 1.2, power: 0.95 },
    cerberus: { cadence: 1.08, lean: 1.25, bounce: 1.35, power: 1.15 },
    pegasus:  { cadence: 1.20, lean: 0.75, bounce: 0.75, power: 0.9 },
    helios:   { cadence: 1.12, lean: 0.55, bounce: 0.45, power: 1.0 },
    neptune:  { cadence: 0.85, lean: 0.75, bounce: 0.55, power: 1.45 },
    hades:    { cadence: 0.94, lean: 0.85, bounce: 0.65, power: 1.25 }
  };
  function animFor(f) {
    if (f.ch.id === 'aeternus') return aeternusAnim(f);
    const A = f.ch.anims; let k = 'idle', frame = f.anim * 6;
    if (f.state === 'walk') { k = 'walk'; frame = f.anim * 10.5 * (f.slowT > 0 ? 0.65 : 1); }
    else if (f.state === 'jump') { k = 'jump'; frame = f.vy < 0 ? 0 : 1; }
    else if (f.state === 'attack') { const m = MOVES[f.move], prog = clamp(f.t / (m.start + m.act + m.rec), 0, 0.999); k = (f.move === 'lkick' || f.move === 'hkick') && !A[f.move] ? (f.move === 'lkick' ? 'light' : 'heavy') : f.move; if (f.move === 'heavy' && A.heavyHit && f.t >= m.start) k = 'heavyHit'; if (!f.onGround && f.move !== 'special') k = A.jump ? f.move : 'jump'; frame = prog; }
    else if (f.state === 'hurt' || f.state === 'block') {
      k = 'hurt'; frame = 0;
      if (f.state === 'hurt' && f.knockdown && A.ko) {
        // Hit stagger -> fall -> floor hold -> rise, respecting original sprite anchors.
        const p = clamp(f.t / f.stun, 0, 0.999);
        k = p < 0.16 || p > 0.87 ? 'hurt' : 'ko';
        frame = p < 0.16 ? 0 : p < 0.46 ? (p - 0.16) / 0.30 : p < 0.73 ? 0.999 : 1 - (p - 0.73) / 0.14;
      }
    }
    else if (f.state === 'ko') { k = A.ko ? 'ko' : 'hurt'; frame = Math.min(1, f.t * 1.8) * 0.999; }
    if (G.mode === 'over' && f === G.winner) { k = 'victory'; frame = f.anim * 2; }
    const h = A[k] || A.idle, all = ALL[h.set][h.a], list = h.f || all.map((_, i) => i);
    if(f.ch.id==='mars' && f.state==='attack' && (f.move==='heavy'||f.move==='hkick') && !xImg('mars-x2').naturalWidth){   // older Mars attack sheets, only until the new ones load
      const set='mars-atk-'+f.move, image=MARS_ATTACK_IMAGES[set];
      if(image && image.complete && image.naturalWidth===2560 && image.naturalHeight===320){
        const move=MOVES[f.move], total=move.start+move.act+move.rec;
        return {h:{set,a:'frames'},idx:Math.min(7,Math.floor(clamp(f.t/total,0,.9999)*8)),mix:0};
      }
    }
    const XS = XSET_OF[f.ch.id];
    if (XS && k !== 'victory') {   // hand-painted extra sheets (falls back to the older poses until the sheet loads)
      const xi = xImg(XS), X = (a, i) => ({ h: { set: XS, a }, idx: i, mix: 0 });
      if (XS === 'marcus-x' && f.state === 'attack' && f.move === 'powerup' && xImg('marcus-x2').naturalWidth) {   // Marcus's painted power-up: build, crackle, settle
        const P = (i) => ({ h: { set: 'marcus-x2', a: 'power' }, idx: i, mix: 0 }), t = f.t;
        if (f.pwEnd == null) return P(t < 0.4 ? Math.floor(t / 0.1) : t < 0.8 ? 4 + Math.floor((t - 0.4) / 0.1) : 8 + (Math.floor((t - 0.8) * 10) % 4));
        const e = f.t - f.pwEnd; return P(e < 0.1 ? 11 : e < 0.2 ? 12 : e < 0.3 ? 13 : e < 0.4 ? 14 : 15);
      }
      if (XS === 'marcus-x') xImg('marcus-x2');   // fetch his power-up frames ahead of time
      if (xi.complete && xi.naturalWidth) {
        if (f.state === 'attack' && f.move === 'charge') { const m = MOVES.charge; return X('charge', Math.floor(clamp(f.t / (m.start + m.act + m.rec), 0, 0.9999) * 16)); }
        const has = (a) => !!XATL[XS][a];
        if (XS === 'neptune-x' && f.state === 'attack' && f.move === 'special') { const m = MOVES.special, p = f.t / (m.start + m.act + m.rec), r = m.start / (m.start + m.act + m.rec);   // Tidal Breath (his special)
          return X('breath', p < r ? Math.min(6, Math.floor(p / r * 7)) : 7 + Math.min(8, Math.floor((p - r) / (1 - r) * 9))); }
        if (XS === 'neptune-x' && f.state === 'attack' && f.move === 'surge') { const m = MOVES.surge, t = f.t;   // Leviathan Lunge
          if (t < m.start) return X('lunge', Math.min(3, Math.floor(t / m.start * 4)));
          if (f.hit && f.stompT != null) { const e = t - f.stompT; return X('lunge', e < 0.1 ? 9 : 10 + Math.min(5, Math.floor((e - 0.1) / 0.09))); }
          if (t < m.start + m.act) return X('lunge', 4 + Math.min(5, Math.floor((t - m.start) / m.act * 6)));
          return X('lunge', 10 + Math.min(5, Math.floor((t - m.start - m.act) / m.rec * 6))); }
        if (f.move === 'kick3' && f.state === 'attack' && KICK3[f.ch.id] && xImg(k3set(f)).naturalWidth) return { h: { set: k3set(f), a: 'kick3' }, idx: Math.min(15, Math.floor(f.t / KICK3[f.ch.id].T * 16)), mix: 0 };
        if (TS3[f.ch.id] && f.state === 'attack' && f.move === TS3[f.ch.id].mv && xImg(TS3[f.ch.id].set).naturalWidth) { const c = TS3[f.ch.id]; return { h: { set: c.set, a: c.a }, idx: Math.min(c.N - 1, Math.floor(f.t / c.T * c.N)), mix: 0 }; }
        if (XS === 'hades-x' && f.state === 'attack' && f.move === 'hspear') { const m = MOVES.hspear, t = f.t;   // Hellfire Spear
          return X('spear', t < m.start ? Math.min(6, Math.floor(t / m.start * 7)) : t < m.start + 0.08 ? 7 : t < m.start + m.act + 0.06 ? 8 : 9 + Math.min(6, Math.floor((t - m.start - m.act - 0.06) / (m.rec - 0.06) * 7))); }
        if (XS === 'hades-x' && f.state === 'attack' && f.move === 'special') { const m = MOVES.special; return X('army', Math.min(15, Math.floor(f.t / (m.start + m.act + m.rec) * 16))); }   // Legion of the Dead
        if (XS === 'hades-x' && f.state === 'attack' && f.move === 'powerup') {   // Hades: soulfire rises, the screaming skulls gather, then fade
          if (f.pwEnd == null) return X('power', f.t < 0.4 ? Math.floor(f.t / 0.1) : 4 + (Math.floor((f.t - 0.4) * 7) % 2));
          return X('power', (f.t - f.pwEnd) < 0.25 ? 6 : 7); }
        if (XS === 'neptune-x' && f.state === 'attack' && f.move === 'powerup') {   // Neptune: the sea churns, his maw glows, the tide crashes and settles
          if (f.pwEnd == null) return X('power', f.t < 0.9 ? Math.floor(f.t / 0.1) : 9 + (Math.floor((f.t - 0.9) * 8) % 4));
          return X('power', 13 + Math.min(2, Math.floor((f.t - f.pwEnd) / 0.5 * 3))); }
        if (XS === 'pegasus-x' && f.state === 'attack' && f.move === 'pbolt') { const m = MOVES.pbolt, t = f.t;   // Thunder Breath
          return X('bolt', t < m.start ? Math.min(3, Math.floor(t / m.start * 4)) : t < m.start + m.act ? 4 + Math.min(2, Math.floor((t - m.start) / m.act * 3)) : 7); }
        if (XS === 'pegasus-x' && f.state === 'attack' && f.move === 'special') { const m = MOVES.special, p = f.t / (m.start + m.act + m.rec), r = m.start / (m.start + m.act + m.rec);   // Tempest Gale
          return X('gust', p < r ? Math.min(5, Math.floor(p / r * 6)) : 6 + Math.min(1, Math.floor((p - r) / (1 - r) * 2.5))); }
        if (XS === 'pegasus-x' && f.state === 'attack' && f.move === 'powerup') {   // Pegasus: lightning gathers, he rears up in a pillar of light
          if (f.pwEnd == null) return X('power', f.t < 0.6 ? Math.floor(f.t / 0.15) : [4, 5, 6, 5][Math.floor((f.t - 0.6) * 8) % 4]);
          return X('power', (f.t - f.pwEnd) < 0.3 ? 7 : 3); }
        if (XS === 'cerberus-x' && f.state === 'attack' && f.move === 'pounce') { const m = MOVES.pounce, t = f.t;   // Hellfire Pounce
          if (t < m.start) return X('pounce', Math.min(3, Math.floor(t / m.start * 4)));
          if (f.hit && f.stompT != null) { const e = t - f.stompT; return X('pounce', e < 0.08 ? 7 : e < 0.16 ? 8 : e < 0.24 ? 9 : 10 + Math.min(5, Math.floor((e - 0.24) / 0.09))); }
          if (t < m.start + m.act) return X('pounce', 4 + Math.min(2, Math.floor((t - m.start) / m.act * 3)));
          return X('pounce', 10 + Math.min(5, Math.floor((t - m.start - m.act) / m.rec * 6))); }
        if (XS === 'cerberus-x' && f.state === 'attack' && f.move === 'special') { const m = MOVES.special, p = f.t / (m.start + m.act + m.rec), r = m.start / (m.start + m.act + m.rec);   // Hellfire Blast
          return X('breath', p < r ? Math.min(7, Math.floor(p / r * 8)) : 8 + Math.min(7, Math.floor((p - r) / (1 - r) * 8))); }
        if (XS === 'cerberus-x' && f.state === 'attack' && f.move === 'powerup') {   // Cerberus: hellfire builds, pillars of flame, settle
          if (f.pwEnd == null) return X('power', f.t < 0.8 ? Math.floor(f.t / 0.1) : 8 + (Math.floor((f.t - 0.8) * 8) % 4));
          return X('power', 12 + Math.min(3, Math.floor((f.t - f.pwEnd) / 0.5 * 4))); }
        if (XS === 'diana-x' && f.state === 'attack' && f.move === 'powerup') {   // Diana: green aura, the spirit stag, then a spirit arrow when released
          if (f.pwEnd == null) return X('power', f.t < 0.8 ? Math.floor(f.t / 0.1) : 8 + (Math.floor((f.t - 0.8) * 8) % 4));
          return X('power', 12 + Math.min(3, Math.floor((f.t - f.pwEnd) / 0.5 * 4))); }
        if (XS === 'diana-x' && f.state === 'attack' && f.move === 'hslide') { const m = MOVES.hslide, t = f.t;   // Diana: Hunter's Slide
          return X('slide', t < m.start ? Math.min(3, Math.floor(t / m.start * 4)) : t < m.start + m.act ? 4 + Math.min(7, Math.floor((t - m.start) / m.act * 8)) : 12 + Math.min(3, Math.floor((t - m.start - m.act) / m.rec * 4))); }
        if (XS === 'diana-x' && f.state === 'attack' && f.move === 'volley') { const m = MOVES.volley, t = f.t;   // Diana: Stag Arrow
          return X('volley', t < m.start ? Math.min(5, Math.floor(t / m.start * 6)) : t < m.start + 0.06 ? 6 : t < m.start + m.act ? 7 : 8 + Math.min(2, Math.floor((t - m.start - m.act) / m.rec * 3))); }
        if (XS === 'vulcan-x') {   // Vulcan: Hammer Throw and Power Up
          if (f.state === 'attack' && f.move === 'sthrow') { const m = MOVES.sthrow;
            if (f.catchT != null) return X('throw', 11 + Math.min(4, Math.floor((f.t - f.catchT) / 0.42 * 5)));
            if (!f.fired) return X('throw', Math.min(5, Math.floor(f.t / m.start * 6)));
            const e = f.t - m.start; return X('throw', e < 0.1 ? 6 : e < 0.2 ? 7 : 8); }   // arm out while the hammer flies
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 1.0 ? Math.floor(f.t / 0.1) : 10 + (Math.floor((f.t - 1.0) * 10) % 4));
            return X('power', 14 + Math.min(1, Math.floor((f.t - f.pwEnd) / 0.25))); }
        }
        if (XS === 'minotaur-x') {   // Minotaur: Labyrinth Roar and Power Up
          if (f.state === 'attack' && f.move === 'roar') { const m = MOVES.roar, t = f.t; return X('roar', t < m.start ? Math.min(4, Math.floor(t / m.start * 5)) : t < m.start + m.act ? 5 + Math.min(6, Math.floor((t - m.start) / m.act * 7)) : 12 + Math.min(3, Math.floor((t - m.start - m.act) / m.rec * 4))); }
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 0.7 ? Math.floor(f.t / 0.1) : 7 + (Math.floor((f.t - 0.7) * 8) % 3));
            const e = f.t - f.pwEnd; return X('power', e < 0.18 ? 10 : e < 0.36 ? 11 : 0); }
        }
        if (XS === 'helios-x') {   // Helios: Solar Cannon and Power Up
          if (f.state === 'attack' && f.move === 'cannon') { const m = MOVES.cannon, t = f.t; return X('cannon', t < m.start ? Math.min(4, Math.floor(t / m.start * 5)) : t < m.start + 0.07 ? 5 : t < m.start + m.act ? 6 : 7); }
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 0.8 ? Math.floor(f.t / 0.1) : 8 + (Math.floor((f.t - 0.8) * 10) % 5));
            return X('power', 12 + Math.min(3, Math.floor((f.t - f.pwEnd) / 0.5 * 4))); }
        }
        if (XS === 'chiron-x') {   // Chiron: Stampede and Power Up
          if (f.state === 'attack' && f.move === 'gallop') { const m = MOVES.gallop, t = f.t;
            if (t < m.start) return X('gallop', t < m.start / 2 ? 0 : 1);
            if (f.stompT != null && f.hit) { const e = t - f.stompT; return X('gallop', e < 0.08 ? 8 : e < 0.16 ? 11 : e < 0.24 ? 12 : e < 0.4 ? 13 : e < 0.55 ? 14 : 15); }   // stomp, swing, rear up, settle
            if (t < m.start + m.act) return X('gallop', 2 + Math.floor((t - m.start) / m.act * 6));
            const e = (t - m.start - m.act) / m.rec; return X('gallop', 9 + Math.min(6, Math.floor(e * 7))); }
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 0.6 ? Math.floor(f.t / 0.1) : 6 + (Math.floor((f.t - 0.6) * 10) % 5));
            return X('power', 11 + Math.min(4, Math.floor((f.t - f.pwEnd) / 0.5 * 5))); }
        }
        if (XS === 'medusa-x') {   // Medusa: Serpent Strike, Power Up and her somersault jump
          if (f.state === 'attack' && f.move === 'serpent') { const t = f.t; return X('snakes', t < 0.2 ? Math.floor(t / 0.05) : t < 0.45 ? 4 + Math.floor((t - 0.2) / 0.0625) : t < 0.65 ? 8 + Math.floor((t - 0.45) / 0.05) : 12 + Math.min(3, Math.floor((t - 0.65) / 0.0625))); }
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 1.2 ? Math.floor(f.t / 0.1) : 12 + (Math.floor((f.t - 1.2) * 10) % 4));
            return X('power', [11, 7, 3, 0][Math.min(3, Math.floor((f.t - f.pwEnd) / 0.5 * 4))]); }
          if (f.state === 'jump') { const p = (f.jt || 0) / (f.jT || 0.825);   // take off, rise, somersault over the top when jumping forward or back, come down
            return X('jump', p < 0.1 ? 2 : p < 0.25 ? 3 : p < 0.38 ? 4 : f.flip && p < 0.7 ? 5 + Math.min(3, Math.floor((p - 0.38) / 0.08)) : p < 0.7 ? 4 : p < 0.85 ? 9 : 10); }
          if (f.state === 'idle' && G.t - (f.landAt ?? -9) < 0.21) { const e = G.t - f.landAt; return X('jump', e < 0.07 ? 11 : e < 0.14 ? 12 : 13); }
        }
        if (XS === 'colossus-x') {   // Colossus: Storm Beam and Power Up
          if (f.state === 'attack' && f.move === 'zap') { const m = MOVES.zap, t = f.t; return X('zap', t < m.start ? Math.floor(t / m.start * 8) : t < m.start + m.act ? 8 + Math.floor((t - m.start) / m.act * 4) : 12 + Math.min(3, Math.floor((t - m.start - m.act) / m.rec * 4))); }
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 0.3 ? Math.floor(f.t / 0.1) : f.t < 0.6 ? 3 + Math.floor((f.t - 0.3) / 0.1) : 6 + (Math.floor((f.t - 0.6) * 10) % 4));
            return X('power', 10 + Math.min(5, Math.floor((f.t - f.pwEnd) / 0.5 * 6))); }
        }
        if (has('walk') && f.state === 'walk') { let i = Math.floor(((((f.strideTravel || 0) / 150) % 1) + 1) % 1 * 8); if (f.vx * f.face < 0) i = 7 - i; return X('walk', i); }
        if (has('jump') && f.state === 'jump') { const p = (f.jt || 0) / (f.jT || 0.825); return X('jump', p < 0.06 ? 1 : p < 0.25 ? 2 : p < 0.45 ? 3 : p < 0.6 ? 4 : 5); }
        if (has('jump') && f.state === 'idle' && G.t - (f.landAt ?? -9) < 0.2) return X('jump', G.t - f.landAt < 0.1 ? 6 : 7);
        if (XS === 'mars-x') {
          const x2 = xImg('mars-x2');   // Mars's painted punches, kicks and Crimson Cleave
          if (f.state === 'attack' && XATK[f.move] && x2.complete && x2.naturalWidth) {
            const m = MOVES[f.move], [a, b, c] = XATK[f.move], act = f.move === 'special' ? 0.22 : m.act, t = f.t, rest = Math.max(0.01, m.act + m.rec - act);
            const seg = (list, p) => list[Math.min(list.length - 1, Math.floor(clamp(p, 0, 0.9999) * list.length))];
            return { h: { set: 'mars-x2', a: f.move }, idx: t < m.start ? seg(a, t / m.start) : t < m.start + act ? seg(b, (t - m.start) / act) : seg(c, (t - m.start - act) / rest), mix: 0 };
          }
          if (f.state === 'attack' && f.move === 'sthrow') { const m = MOVES.sthrow;
            if (f.catchT != null) return X('catch', Math.min(7, 2 + Math.floor((f.t - f.catchT) / 0.42 * 6)));
            if (!f.fired) return X('throw', Math.min(3, Math.floor(f.t / m.start * 4)));
            const e = f.t - m.start; return e < 0.1 ? X('throw', 4) : e < 0.22 ? X('throw', 5) : X('catch', 0); }   // arm out, waiting for the shield to come home
          if (f.state === 'attack' && f.move === 'powerup') { if (f.pwEnd == null) return X('power', f.t < 0.12 ? 0 : f.t < 0.25 ? 1 : 2 + (Math.floor(f.t * 10) % 2));
            const e = f.t - f.pwEnd; return X('power', e < 0.12 ? 4 : e < 0.25 ? 5 : e < 0.38 ? 6 : 7); }
          if (f.state === 'block') return X('hurt', 0);
          if (f.state === 'idle') return X('catch', 6 + (Math.floor(f.anim * 1.6) % 2));   // new-style guard stance, gently breathing
          if (f.state === 'hurt' && !f.knockdown) return X('hurt', [1, 2, 2, 3][Math.floor(clamp(f.t / Math.max(0.15, f.stun), 0, 0.9999) * 4)]);
          if (f.state === 'hurt') { const p = clamp(f.t / f.stun, 0, 0.9999);   // stagger, fall, lie, get back up
            return X('hurt', p < 0.14 ? 2 : p < 0.42 ? 4 + Math.min(3, Math.floor((p - 0.14) / 0.28 * 4)) : p < 0.74 ? 7 : p < 0.88 ? [6, 5, 4][Math.min(2, Math.floor((p - 0.74) / 0.14 * 3))] : 3); }
          if (f.state === 'ko') return X('hurt', f.t < 0.12 ? 2 : f.t < 0.2 ? 3 : Math.min(7, 4 + Math.floor((f.t - 0.2) / 0.1)));
        }
      }
    }
    // Prefer generated, transparent, foot-aligned animation sheets only after
    // their images decode successfully. Any missing asset falls back to v47 art.
    const generatedSet = 'g_' + f.ch.id;
    const generatedAnimations = GENERATED[generatedSet];
    if (ENABLE_GENERATED_GAMEPLAY && f.ch.id !== 'hades' && generatedAnimations && generatedAnimations[k]) {   // Hades draws from his own hand-painted v2 sheet
      const generatedImage = generatedImg(generatedSet);
      if (generatedImage.complete && generatedImage.naturalWidth > 0) {
        const frames = generatedAnimations[k], count = frames.length;
        const motion = MOTION_PACKS[f.ch.id] || MOTION_PACKS.marcus;
        let phase = 0;
        if (f.state === 'attack') {
          const m = MOVES[f.move];
          phase = clamp(f.t / (m.start + m.act + m.rec), 0, 0.9999);
        } else if (f.state === 'hurt') {
          phase = clamp(f.t / Math.max(0.15, f.stun), 0, 0.9999);
          if (k === 'ko' && phase > 0.73) phase = clamp(1 - (phase - 0.73) / 0.14, 0, 0.9999);
        } else if (f.state === 'ko') {
          phase = clamp(f.t / 0.65, 0, 0.9999);
        } else if (f.state === 'jump') {
          phase = clamp(0.5 + f.vy / 1800, 0, 0.9999);
        } else {
          const cadence = f.state === 'walk' ? 1.32 : k === 'victory' ? 0.68 : 0.54;
          phase = f.state === 'walk'
            ? (((f.strideTravel || 0) / 106) % 1 + 1) % 1
            : ((f.anim * cadence * motion.cadence) % 1 + 1) % 1;
        }
        const spriteIndex = f.state === 'idle' ? 0 :
          f.state === 'walk' && count === 8 ? Math.min(7, Math.floor(phase * 4) * 2) :
          Math.min(count - 1, Math.floor(phase * count));
        return { h: { set: generatedSet, a: k }, idx: spriteIndex, mix: 0 };
      }
    }
    const profile = MOTION_PACKS[f.ch.id] || MOTION_PACKS.marcus;
    const attacking = f.state === 'attack';
    const moving = f.state === 'walk';
    const recovering = f.state === 'hurt' || f.state === 'ko';
    const phases = attacking ? 12 : moving ? 8 : recovering ? 8 : f.state === 'jump' ? 6 : 8;
    if (list.length === 1) return { h, idx: list[0], mix: 0 };
    let phase;
    if (attacking) {
      const m = MOVES[f.move], total = m.start + m.act + m.rec;
      phase = clamp(f.t / total, 0, 0.9999);
      // Punch and kick each retain four hand-authored keys; speed of strike is
      // controlled by attack startup/active/recovery, not simply by frame count.
      const keys = [0, m.start / total, (m.start + m.act) / total, 1];
      const sampled = Math.min(phases - 1, Math.floor(phase * phases));
      phase = (sampled + 0.5) / phases;
      // Hades' v2 sheets are full painted sequences (8-16 frames): play every frame across the move
      if (h.set === 'hades16') { const p = clamp(f.t / total, 0, 0.9999); return { h, idx: list[Math.min(list.length - 1, Math.floor(p * list.length))], mix: 0 }; }
      if (list.length >= 4) {
        const segment = phase < keys[1] ? 0 : phase < keys[2] ? 1 : 2;
        const lo = keys[segment], hi = keys[segment + 1];
        const sub = clamp((phase - lo) / Math.max(0.001, hi - lo), 0, 1);
        const smooth = sub * sub * (3 - 2 * sub);
        return { h, idx: list[segment], next: list[segment + 1], mix: calm ? 0 : smooth };
      }
    } else if (recovering) {
      phase = f.state === 'ko' ? clamp(f.t / 0.65, 0, 0.9999) :
        clamp(f.t / Math.max(0.1, f.stun), 0, 0.9999);
      if (f.knockdown && f.state === 'hurt' && k === 'ko' && phase > 0.70) phase = Math.max(0, 1 - (phase - 0.70) / 0.30);
    } else if (f.state === 'jump') {
      // Use ascending/descending sprite keys where the character art contains them.
      phase = clamp(0.5 + f.vy / 2200, 0, 0.9999);
    } else {
      phase = f.state === 'walk' && moving ? ((((f.strideTravel || 0) * 1.36 / Math.max(120, f.ch.speed)) * profile.cadence) % 1 + 1) % 1 : ((f.anim * (moving ? 1.36 : 0.68) * profile.cadence) % 1 + 1) % 1;
    }
    const sample = (Math.floor(phase * phases) + 0.5) / phases;
    const pos = sample * (recovering || attacking || f.state === 'jump' ? list.length - 1 : list.length);
    const base = Math.min(list.length - 1, Math.floor(pos));
    const nextIndex = moving || f.state === 'idle' ? (base + 1) % list.length : Math.min(list.length - 1, base + 1);
    const rawMix = pos - Math.floor(pos);
    return { h, idx: list[base], next: list[nextIndex], mix: calm ? 0 : rawMix };
  }
  const FLIPIMG = {}, SUPIMG = {};
  function drawFighter(f) {
    const { h, idx, next, previous, mix = 0 } = animFor(f), sc = f.ch.scale * (h.set.startsWith('mars-atk-') ? 0.72 : XSETS[h.set] ? 1 / 1.5 : 1);
    // shadow on the floor
    ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.ellipse(f.x, FLOOR + 3, 56 * FS * f.ch.size * clamp(1 - (FLOOR - f.y) / 400, 0.4, 1), 9, 0, 0, 7); ctx.fill();
    ctx.save();
    if (f.ch.anims.portrait) { drawPortrait(f, h, sc); ctx.restore(); drawFx(f); return; }
    if (f.state === 'ko' && !f.ch.anims.ko && !XSETS[h.set]) { const k = clamp(f.t / 0.5, 0, 1); ctx.translate(f.x, f.y); ctx.rotate(-f.face * k * 1.45); ctx.translate(-f.x, -f.y - k * 14); }
    if (f.superOn || f.meter >= 100) { ctx.shadowColor = f.ch.special.col[0]; ctx.shadowBlur = (10 + (calm ? 0 : Math.sin(G.t * 14) * 3)) * RES; }
    else { ctx.shadowColor = 'rgba(8,4,2,0.9)'; ctx.shadowBlur = 2.5 * RES; }   // thin dark rim so every fighter reads cleanly against the backdrop
    if (f.flash > 0 && !calm) ctx.filter = 'brightness(1.8)';
    else if (f.state === 'block') ctx.filter = 'brightness(1.15) saturate(0.6)';
    // startup / active / recovery: lean back, lunge in, ease out (on top of the drawn pose)
    let lx = 0, rot = 0, sq = 1;
    const ease = (x) => 1 - (1 - clamp(x, 0, 1)) ** 3;
    const motion = MOTION_PACKS[f.ch.id] || MOTION_PACKS.marcus;
    if (f.state === 'attack') { const m = MOVES[f.move], heavy = f.move === 'heavy' || f.move === 'hkick' || f.move === 'special', reach = (heavy ? 26 : 16) * motion.power;
      if (f.t < m.start) { const w = ease(f.t / m.start); lx = -f.face * reach * 0.45 * w; rot = -0.06 * w * (heavy ? 1.4 : 1); sq = 1 - 0.03 * w; }
      else if (f.t < m.start + m.act) { const w = ease((f.t - m.start) / m.act); lx = f.face * reach * w; rot = 0.05 * w; sq = 1 + 0.02 * w; }
      else { const w = 1 - ease((f.t - m.start - m.act) / m.rec); lx = f.face * reach * w; rot = 0.05 * w; } }
    else if (f.state === 'hurt') {
      const w = clamp(1 - f.t / Math.max(0.2, f.stun), 0, 1);
      lx = -f.face * 8 * w; rot = -0.08 * w;
      if (f.knockdown) { const p = clamp(f.t / f.stun, 0, 1);
        // Extra body weight on the landing; recovery springs back into stance.
        rot += -0.09 * Math.sin(Math.PI * p);
        sq = 1 - 0.045 * Math.sin(Math.PI * p);
      }
    }
    else if (f.state === 'walk') { rot = 0; sq = 1; }
    else if (f.state === 'idle') { sq = calm ? 1 : 1 + Math.sin(f.anim * 2.2) * 0.002; }
    else if (f.state === 'jump') { rot = f.vy < 0 ? -0.045 : 0.035; sq = f.vy < 0 ? 1.025 : 0.98; }
    const status = f.petrified > 0 ? 'grayscale(1) brightness(.83) contrast(1.3)' : f.poison > 0 ? 'hue-rotate(250deg) saturate(1.6)' : f.burn > 0 ? 'sepia(0.5) saturate(2.2) hue-rotate(-20deg) brightness(1.1)' : f.slowT > 0 ? 'saturate(0.4) brightness(0.9)' : '';
    if (status && (f.petrified > 0 || !(f.flash > 0))) ctx.filter = status;
    const strideBob = 0; // no second bounce: feet stay aligned to FLOOR
    const L3 = TS3[f.ch.id] && TS3[f.ch.id].lift && f.state === 'attack' && f.move === TS3[f.ch.id].mv ? TS3[f.ch.id] : null;   // leaping third specials: arc him up off the floor
    const lift = L3 ? (() => { const fr = f.t / L3.T * L3.N, [a, b, hgt] = L3.lift; if (fr <= a || fr >= b) return 0; const u = (fr - a) / (b - a); return hgt * FS * Math.sin(Math.PI * Math.pow(u, 0.75)); })() : 0;
    const fy = f.y + 2 - strideBob - lift - (f.ch.hover && f.state !== 'ko' ? f.ch.hover + Math.sin(f.anim * 3) * 6 : 0);
    if (XSETS[h.set]) { lx = 0; rot = 0; sq = 1; }   // painted poses already carry their own motion
    const endKey = h.set + '/' + h.a, wasPainted = f.lastKey && XSETS[f.lastKey.split('/')[0]];
    if (wasPainted && endKey !== f.lastKey && END_SHIFT[f.lastKey] && f.state !== 'attack') f.settle = { dx: -END_SHIFT[f.lastKey] * f.face, t: 0 };   // slide from the move's last pose into idle instead of popping
    f.lastKey = endKey;
    if (f.settle) { f.settle.t += 1 / 60; if (f.settle.t >= 0.16 || f.state === 'attack') f.settle = null; else lx += f.settle.dx * (1 - f.settle.t / 0.16) ** 2; }
    let visualX = f.x + lx;
    if (h.set === 'hades16' && CAM) {
      const frame = frameOf(h.set,h.a,idx);
      if (frame) {
        const width = frame[2] * sc;
        const half = width * 0.5 + 14;
        if (half*2 < CAM.w) visualX = clamp(visualX,CAM.x0+half,CAM.x0+CAM.w-half);
      }
    }
    const SU = f.state === 'attack' && f.move === 'special' && f.superOn && !(f.ch.id === 'mars' && xImg('mars-x2').naturalWidth) && !(f.ch.id === 'cerberus' && xImg('cerberus-x').naturalWidth) && !(f.ch.id === 'pegasus' && xImg('pegasus-x').naturalWidth) && !(f.ch.id === 'neptune' && xImg('neptune-x').naturalWidth) && !(f.ch.id === 'hades' && xImg('hades-x').naturalWidth) && (window.__ARENA_SUPERS || {})[f.ch.id], SUI = SU && (SUPIMG[f.ch.id] || (SUPIMG[f.ch.id] = img('supers/' + f.ch.id + '.webp')));
    if (SU && SUI.complete && SUI.naturalWidth) {   // hand-drawn super: wind-up poses lead into the release frame right as the super fires
      const m = MOVES.special, n = SU.frames.length, R = SU.release, t = f.t;
      const i = t < m.start ? Math.floor(clamp(t / m.start, 0, 0.999) * R) : Math.min(n - 1, R + Math.floor(clamp((t - m.start) / (m.act + m.rec), 0, 0.999) * (n - R)));
      const [sx, sy, w, h, ax, ay] = SU.frames[i];
      ctx.translate(Math.round(visualX), Math.round(fy)); if (f.face < 0) ctx.scale(-1, 1); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      const ss = f.ch.scale; ctx.drawImage(SUI, sx, sy, w, h, -ax * ss, -ay * ss, w * ss, h * ss); ctx.restore();
      drawFx(f); return;
    }
    const FL = (window.__ARENA_FLIPS || {})[f.ch.id], FLI = FL && (FLIPIMG[f.ch.id] || (FLIPIMG[f.ch.id] = img('flips/' + f.ch.id + '.webp')));
    if (f.state === 'jump' && f.flip && FL && FLI.complete && FLI.naturalWidth && !XFLIP[h.set] && (f.jt || 0) > 0.07 && (f.jt || 0) < (f.jT || 0.825) * 0.84) {   // hand-drawn somersault frames, anchored on the body centre
      const T = f.jT || 2 * 1180 / 2860, frames = FL[f.flip > 0 ? 'front' : 'back'], n = frames.length, i = Math.min(n - 1, Math.floor(clamp(((f.jt || 0) - 0.07) / (T * 0.84 - 0.07), 0, 0.999) * n));
      const [sx, sy, w, h, ax, ay] = frames[i], cyy = fy - FL.dy * sc;
      ctx.translate(Math.round(visualX), Math.round(cyy)); if (f.face < 0) ctx.scale(-1, 1); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(FLI, sx, sy, w, h, -ax * sc, -ay * sc, w * sc, h * sc); ctx.restore();
      if(window.ArenaSpecialFX)window.ArenaSpecialFX.drawCharge(ctx,f,G.t);
      drawFx(f); return;
    }
    if (f.state === 'jump' && f.flip && !XFLIP[h.set]) {   // front flip (toward where you face) or back flip: one full turn, tucked, with a short trail
      const T = f.jT || 2 * 1180 / 2860, p = clamp(((f.jt || 0) - 0.05) / (T - 0.17), 0, 1), e = p * p * (3 - 2 * p), ang = e * Math.PI * 2 * f.flip * f.face;
      const cy = fy - BODY_H * f.ch.size * 0.48, frm = next != null && mix >= 0.5 ? next : idx, tuck = 1 - 0.14 * Math.sin(Math.PI * e);
      if (!calm && p > 0 && p < 1) for (let g = 2; g >= 1; g--) { ctx.save(); ctx.globalAlpha = 0.16 * (3 - g); ctx.translate(visualX - f.vx * 0.022 * g, cy - f.vy * 0.022 * g); ctx.rotate(ang - 0.35 * g * f.flip * f.face); ctx.scale(tuck, tuck); ctx.translate(0, fy - cy); spr(ctx, h.set, h.a, frm, 0, 0, f.face, sc); ctx.restore(); }
      ctx.translate(visualX, cy); ctx.rotate(ang); ctx.scale(tuck, tuck); ctx.translate(0, fy - cy);
      spr(ctx, h.set, h.a, frm, 0, 0, f.face, sc); ctx.restore();
      if(window.ArenaSpecialFX)window.ArenaSpecialFX.drawCharge(ctx,f,G.t);
      drawFx(f); return;
    }
    ctx.translate(visualX, fy); ctx.rotate(rot * f.face); ctx.scale(1 / sq, sq);
    // Preview-parity animation: one complete authored pose at a time.
    // Alpha-blending separate poses was producing blurry doubled limbs on mobile.
    const chosenFrame = next != null && mix >= 0.50 ? next : idx;
    spr(ctx, h.set, h.a, chosenFrame, 0, 0, f.face, sc);
    ctx.restore();
    if (f.state === 'block') { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#8fd8ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(f.x + f.face * 30, f.y - BODY_H * f.ch.size * 0.55, 60, -1.1, 1.1); if (f.face < 0) { ctx.beginPath(); ctx.arc(f.x + f.face * 30, f.y - BODY_H * f.ch.size * 0.55, 60, Math.PI - 1.1, Math.PI + 1.1); } ctx.stroke(); ctx.restore(); }
    if(window.ArenaSpecialFX)window.ArenaSpecialFX.drawCharge(ctx,f,G.t);
    drawFx(f);
  }
  function drawStatus(f) {
    const tags = []; if (f.petrified > 0) tags.push(['STONE '+f.petrified.toFixed(1)+'s', '#d8d6dc']); if (f.poison > 0) tags.push(['POISONED', '#d77bff']); if (f.burn > 0) tags.push(['BURNING', '#ff9b49']); if (f.slowT > 0) tags.push(['SLOWED', '#c4b1ff']);
    tags.forEach(([t, c], i) => { ctx.save(); ctx.font = '17px "Bebas Neue", Impact, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#120c08'; const y = FLOOR + 22 + i * 15; ctx.strokeText(t, f.x, y); ctx.fillStyle = c; ctx.fillText(t, f.x, y); ctx.restore(); });
  }
  function drawFx(f) {
    drawStatus(f);
    if (AATLAS['a_' + f.ch.id]) return;   // these fighters draw their own swooshes
    if (f.state === 'attack' && f.move !== 'special' && f.move !== 'powerup' && f.t >= MOVES[f.move].start && f.t < MOVES[f.move].start + MOVES[f.move].act + 0.05) {
      const reach = MOVES[f.move].reach * f.ch.size * FS; ctx.save(); ctx.globalAlpha = 0.85; ctx.globalCompositeOperation = 'lighter';
      const kick = f.move === 'lkick' || f.move === 'hkick'; spr(ctx, 'fx', 'slash', 0, f.x + f.face * reach * 0.7, f.y - BODY_H * f.ch.size * (kick ? 0.3 : 0.55), f.face, f.move === 'heavy' || f.move === 'hkick' ? 2.3 : 1.6); ctx.restore(); }
  }
  // portraits are single drawings: the pose comes from leaning, lunging, squashing and recoiling them
  function drawPortrait(f, h, sc) {
    const nat = NATIVE[f.ch.anims.portrait] || 1, face = f.face * nat, t = f.anim, H0 = BODY_H * f.ch.size;
    let dx = 0, dy = -(f.ch.hover || 0) + (f.ch.hover ? Math.sin(t * 3) * 6 : 0), rot = 0, sx = 1, sy = 1;
    const ease = (x) => 1 - (1 - clamp(x, 0, 1)) ** 3;
    if (f.crouch) { sy = 0.78; sx = 1.06; rot = 0.05; }
    else if (f.state === 'idle') { sy = 1 + Math.sin(t * 3.2) * 0.012; sx = 1 - Math.sin(t * 3.2) * 0.006; }
    else if (f.state === 'walk') { dy -= Math.abs(Math.sin(t * 13)) * 7; rot = Math.sin(t * 13) * 0.045; sx = 1 + Math.sin(t * 26) * 0.014; sy = 2 - sx; }
    else if (f.state === 'jump') { rot = (f.vy < 0 ? -0.08 : 0.06); sy = f.vy < 0 ? 1.05 : 0.97; sx = 2 - sy; }
    else if (f.state === 'attack') {
      const m = MOVES[f.move], k = f.t;
      if (k < m.start) { const w = ease(k / m.start); dx = -f.face * 14 * w; rot = -0.08 * w; sy = 1 - 0.03 * w; }          // wind up: lean back
      else if (k < m.start + m.act) { const w = ease((k - m.start) / m.act); const big = f.move === 'heavy' || f.move === 'hkick' ? 1.6 : f.move === 'special' ? 1.3 : 1, kick = f.move === 'lkick' || f.move === 'hkick';
        dx = f.face * 34 * big * w; rot = (kick ? -0.12 : 0.13) * big * w; if (kick) dy -= 10 * w; sx = 1 + 0.05 * w; sy = 1 - 0.03 * w; }                               // strike: lunge forward
      else { const w = 1 - ease((k - m.start - m.act) / m.rec); const kick = f.move === 'lkick' || f.move === 'hkick', big = f.move === 'heavy' || f.move === 'hkick' ? 1.6 : 1.2; dx = f.face * 34 * big * w; rot = (kick ? -0.12 : 0.13) * big * w; }
      if (f.move === 'special' && k >= m.start) { ctx.shadowColor = f.ch.special.col[0]; ctx.shadowBlur = calm ? 12 : 30; }
    }
    else if (f.state === 'hurt') { const w = clamp(1 - f.t / Math.max(0.2, f.stun), 0, 1); dx = -f.face * 10 * w; rot = -0.16 * w; sx = 1 - 0.04 * w; }
    else if (f.state === 'block') { rot = -0.05; sx = 0.96; }
    else if (f.state === 'ko') { const k = clamp(f.t / 0.55, 0, 1); rot = -1.4 * k; dy = -k * 18; }
    if (G.mode === 'over' && f === G.winner) { sy = 1 + Math.abs(Math.sin(t * 4)) * 0.04; dy -= Math.abs(Math.sin(t * 4)) * 8; }
    if (f.superOn || f.meter >= 100) { ctx.shadowColor = f.ch.special.col[0]; ctx.shadowBlur = (10 + (calm ? 0 : Math.sin(G.t * 14) * 3)) * RES; }
    else { ctx.shadowColor = 'rgba(8,4,2,0.9)'; ctx.shadowBlur = 2.5 * RES; }   // thin dark rim so every fighter reads cleanly against the backdrop
    if (f.flash > 0 && !calm) ctx.filter = 'brightness(1.9)';
    else if (f.state === 'hurt') ctx.filter = 'sepia(0.6) saturate(2.5) hue-rotate(-25deg)';
    else if (f.state === 'block') ctx.filter = 'brightness(1.15) saturate(0.7)';
    ctx.translate(f.x + dx, f.y + 2 + dy); ctx.rotate(rot * f.face); ctx.scale(sx, sy);
    spr(ctx, h.set, h.a, 0, 0, 0, face, sc);
  }
  // drawn energy shots (no sprite needed): a glowing core with a streaking tail in the fighter's colors
  function drawBolt(s) {
    const r = 16 * (s.sc || 1), d = s.face || Math.sign(s.vx) || 1, t = G.t * 20, arrow = s.a === 'diana';
    const tail = ctx.createLinearGradient(s.x - d * r * (arrow ? 7 : 4.5), s.y, s.x, s.y); tail.addColorStop(0, 'rgba(0,0,0,0)'); tail.addColorStop(1, s.col[0]);
    ctx.fillStyle = tail; ctx.beginPath(); ctx.moveTo(s.x, s.y - r * (arrow ? 0.35 : 0.8)); ctx.lineTo(s.x - d * r * (arrow ? 7 : 4.5), s.y); ctx.lineTo(s.x, s.y + r * (arrow ? 0.35 : 0.8)); ctx.fill();
    if (arrow) { ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(s.x + d * r * 1.6, s.y); ctx.lineTo(s.x - d * r * 0.4, s.y - r * 0.6); ctx.lineTo(s.x - d * r * 0.4, s.y + r * 0.6); ctx.fill(); return; }
    const g = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, r * 1.6); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, s.col[0]); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, r * 1.6, 0, 7); ctx.fill();
    ctx.strokeStyle = s.col[1] || '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 0.1; ctx.moveTo(s.x + Math.cos(a) * r * 0.6, s.y + Math.sin(a) * r * 0.6); ctx.lineTo(s.x + Math.cos(a + 0.4) * r * (1.3 + (calm ? 0 : Math.random() * 0.4)), s.y + Math.sin(a + 0.4) * r * 1.3); } ctx.stroke();
  }
  function drawAttacks() {
    G.shots.forEach(s=>{ctx.save();
      if(window.ArenaSpecialFX)window.ArenaSpecialFX.drawProjectile(ctx,s,G.t);
      else {ctx.globalCompositeOperation='lighter';if(frameOf(s.set,s.a,0))spr(ctx,s.set,s.a,0,s.x,s.y,s.face,s.sc);else drawBolt(s);}
      ctx.restore();});
    G.beams.forEach(b=>{if(window.ArenaSpecialFX)window.ArenaSpecialFX.drawBeam(ctx,b,G.t);});
    G.waves.forEach(w=>{if(window.ArenaSpecialFX)window.ArenaSpecialFX.drawWave(ctx,w,G.t,FLOOR);
      else if(w.delay<=0)spr(ctx,'bfx','burst',0,w.x,FLOOR-30,Math.sign(w.vx),1);});
    (G.rings || []).forEach((r) => { const k = r.t / r.max; ctx.save(); ctx.globalAlpha = (1 - k) * (calm ? 0.4 : 0.85); ctx.strokeStyle = r.col; ctx.lineWidth = 10 * (1 - k) + 2; ctx.shadowColor = r.col; ctx.shadowBlur = 12 * RES; ctx.beginPath(); ctx.arc(r.x, r.y, r.r * (0.25 + k), 0, 7); ctx.stroke(); ctx.restore(); });
    (G.texts || []).forEach((t) => { const m = ctx.getTransform(), ty = m.d ? Math.max(t.y, (150 * (ctx.canvas.height / 540) - m.f) / m.d) : t.y; t = Object.assign({}, t, { y: ty });   // keep callouts below the HUD on screen, whatever the camera zoom
      const cssPer = m.a / Math.max(0.01, cv.width / (cv.clientWidth || cv.width)), fsz = Math.max(24, 15 / Math.max(0.05, cssPer));   // never smaller than ~15 CSS px
      ctx.save(); ctx.globalAlpha = clamp(t.t * 2, 0, 1); ctx.font = fsz.toFixed(1) + 'px "Metal Mania", Impact, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 5; ctx.strokeStyle = '#120c08'; ctx.strokeText(t.text, t.x, t.y); ctx.fillStyle = t.col; ctx.fillText(t.text, t.x, t.y); ctx.restore(); });
    G.fx.forEach((p) => { ctx.globalAlpha = clamp(p.life * 3, 0, 1); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.r, p.r); }); ctx.globalAlpha = 1;
  }
  function bar(x, y, w, h, frac, col, right) { ctx.fillStyle = 'rgba(20,12,6,0.85)'; ctx.fillRect(x - 3, y - 3, w + 6, h + 6); ctx.fillStyle = '#3a1410'; ctx.fillRect(x, y, w, h); const fw = w * clamp(frac, 0, 1); ctx.fillStyle = col; ctx.fillRect(right ? x + w - fw : x, y, fw, h); ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 2; ctx.strokeRect(x - 1, y - 1, w + 2, h + 2); }
  function drawHud() {
    const HS = PORTRAIT ? 1.5 : 1, HW = SW / HS; ctx.save(); ctx.scale(HS, HS);   // upright phones: a bigger HUD, like the Quest's score bar
    const [a, b] = G.p; ctx.textBaseline = 'middle';
    bar(30, 24, HW * 0.396, 22, a.hp / a.maxHp, a.hp / a.maxHp > 0.3 ? '#e7c46a' : '#e0503a', false);
    bar(HW - 30 - HW * 0.396, 24, HW * 0.396, 22, b.hp / b.maxHp, b.hp / b.maxHp > 0.3 ? '#e7c46a' : '#e0503a', true);
    bar(30, 54, HW * 0.19, 8, a.meter / 100, a.meter >= 100 ? (Math.floor(G.t * 4) % 2 && !calm ? '#ffffff' : '#57b6ff') : '#57b6ff', false);
    bar(HW - 30 - HW * 0.19, 54, HW * 0.19, 8, b.meter / 100, b.meter >= 100 ? (Math.floor(G.t * 4) % 2 && !calm ? '#ffffff' : '#57b6ff') : '#57b6ff', true);
    ctx.font = '22px "Bebas Neue", Impact, sans-serif'; ctx.fillStyle = '#f3ead2'; ctx.strokeStyle = '#120c08'; ctx.lineWidth = 4;
    const name = (t, x, al) => { ctx.textAlign = al; ctx.strokeText(t, x, 78); ctx.fillText(t, x, 78); };
    name(a.ch.name.toUpperCase() + (a.meter >= 100 ? '  ·  SUPER READY' : ''), 30, 'left'); name((b.meter >= 100 ? 'SUPER READY  ·  ' : '') + b.ch.name.toUpperCase() + (b.cpu ? ' (CPU)' : ''), HW - 30, 'right');
    // round wins as gold laurels
    for (let i = 0; i < 2; i++) { ctx.fillStyle = a.wins > i ? '#e7c46a' : 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(30 + HW * 0.396 - 8 - i * 18, 58, 6, 0, 7); ctx.fill();
      ctx.fillStyle = b.wins > i ? '#e7c46a' : 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.arc(HW - 30 - HW * 0.396 + 8 + i * 18, 58, 6, 0, 7); ctx.fill(); }
    // timer
    ctx.textAlign = 'center'; ctx.font = '50px "Bebas Neue", Impact, sans-serif'; ctx.lineWidth = 6; ctx.strokeText(String(Math.ceil(G.timer)), HW / 2, 38); ctx.fillStyle = G.timer < 10 ? '#ff7a59' : '#f3ead2'; ctx.fillText(String(Math.ceil(G.timer)), HW / 2, 38);
    if (G.comboMsg && G.comboMsg.t > 0) { ctx.save(); ctx.globalAlpha = clamp(G.comboMsg.t * 2, 0, 1); ctx.font = '34px "Metal Mania", Impact, sans-serif'; ctx.textAlign = G.comboMsg.side ? 'right' : 'left'; const x = G.comboMsg.side ? HW - 30 : 30;
      ctx.lineWidth = 6; const cy = G.training && !G.comboMsg.side ? 96 + (G.tpH || 300) + 40 : 130; ctx.strokeText(G.comboMsg.n + ' HIT COMBO!', x, cy); ctx.fillStyle = '#ffd27a'; ctx.fillText(G.comboMsg.n + ' HIT COMBO!', x, cy); ctx.restore(); }
    if (G.training) { ctx.save();
      {   // fade the move list to see-through while player 1 stands behind it
        const me0 = G.p[0], k = CAM ? CAM.s / HS : 1, x0 = CAM ? CAM.x0 : 0, t0 = CAM ? CAM.top : 0, half = BODY_H * me0.ch.size * 0.35;
        const L = (me0.x - half - x0) * k, R = (me0.x + half - x0) * k, T = (me0.y - BODY_H * me0.ch.size * 1.1 - t0) * k, Bm = (me0.y - t0) * k;
        const bw = G.tpW || 320, bh = G.tpH || 300, behind = L < 18 + bw && R > 18 && T < 96 + bh - 30 && Bm > 140; G.tpA = (G.tpA == null ? 1 : G.tpA) + ((behind ? 0.72 : 1) - (G.tpA == null ? 1 : G.tpA)) * 0.15; ctx.globalAlpha = G.tpA; }
      ctx.fillStyle = 'rgba(12,8,5,0.88)'; const extra = { marcus: ['K, K, K  Legion Strikes (5-hit)', '▶ ▶ + I / HK  Shield Charge'], mars: ['K, K, K  Sun Blade Fury (5-hit)', '▶ ▶ + I / HK  Shield Throw'], colossus: ['K, K, K  Titan Fists (5-hit)', '▶ ▶ + I / HK  Storm Beam'], medusa: ['I, I, I  Viper Kicks (5-hit)', '▶ ▶ + I / HK  Serpent Strike'], chiron: ['▶ ▶ + I / HK  Stampede'], helios: ['▶ ▶ + I / HK  Solar Cannon'], minotaur: ['▶ ▶ + I / HK  Labyrinth Roar'], vulcan: ['▶ ▶ + I / HK  Hammer Throw'], diana: ['I, I, I  Huntress Kicks (5-hit)', '▼ ▶ + K / HP  Stag Arrow', '▶ ▶ + I / HK  Hunter\'s Slide'], cerberus: ['▶ ▶ + I / HK  Hellfire Pounce'], pegasus: ['▶ ▶ + I / HK  Thunder Breath'], neptune: ['▶ ▶ + I / HK  Leviathan Lunge'], hades: ['▶ ▶ + I / HK  Hellfire Spear'] }[G.p[0].ch.id] || [];
      if (TS3[G.p[0].ch.id]) extra.push('◀ ◀ ▼ + K / HP  ' + TS3[G.p[0].ch.id].name);
      extra.push('Hold K + I  Power Up (fills super, heals)'); const boxH = 250 + extra.length * 21;
      const me = G.p[0], pas = PASSIVE[me.ch.id];
      const lines = ['J / P  punch          K / HP  heavy punch', 'U / K  kick             I / HK  heavy kick', 'Q / ★  super: ' + me.ch.special.name, 'W + ◀/▶  flip over or back', 'Space / ✦  combo breaker (when hit)', 'S / ▼  crouch · hold back to block', 'Chain: punch → kick → heavy → super'].concat(extra).concat(['Passive: ' + (pas ? pas[0] + ' — ' + pas[1] : '—')]);
      ctx.font = '600 16px "Cormorant Garamond", Georgia, serif'; const boxW = Math.max(300, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 28); G.tpW = boxW; G.tpH = boxH;   // the box grows to fit its longest line
      ctx.fillRect(18, 96, boxW, boxH); ctx.strokeStyle = '#a8842a'; ctx.strokeRect(18, 96, boxW, boxH);
      ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#e7c46a'; ctx.font = '22px "Bebas Neue", Impact, sans-serif'; ctx.fillText('TRAINING · MOVE LIST', 30, 106);
      ctx.font = '600 16px "Cormorant Garamond", Georgia, serif'; ctx.fillStyle = '#f3ead2';
      lines.forEach((l, i) => ctx.fillText(l, 30, 132 + i * 21));
      if (G.tc) { ctx.fillStyle = '#ffd27a'; ctx.font = '21px "Bebas Neue", Impact, sans-serif'; ctx.fillText(`Last combo: ${G.tc.hits} hit${G.tc.hits > 1 ? 's' : ''}, ${Math.round(G.tc.dmg)} damage`, 30, 316 + extra.length * 21); }
      ctx.restore(); }
    if (G.stageName && G.mode === 'intro') { ctx.save(); ctx.textAlign = 'center'; ctx.font = '30px "Metal Mania", Impact, sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = '#120c08'; ctx.strokeText(G.stageName.toUpperCase(), HW / 2, (PORTRAIT ? SH / HS * 0.4 - 80 : 150)); ctx.fillStyle = '#e7c46a'; ctx.fillText(G.stageName.toUpperCase(), HW / 2, (PORTRAIT ? SH / HS * 0.4 - 80 : 150)); ctx.restore(); }
    if (G.banner && !G.pause) { const bn = G.banner, t = bn.t; ctx.save(); ctx.textAlign = 'center';
      const sc = Math.min(1, t * 5) * (bn.big ? 1.25 : bn.small ? 0.6 : 1); const showSub = bn.sub && t > 0.9;
      ctx.translate(HW / 2, (PORTRAIT ? SH / HS * 0.4 : 230)); ctx.scale(sc, sc); ctx.font = '100px "Metal Mania", Impact, sans-serif'; ctx.lineWidth = 10; ctx.strokeStyle = '#120c08';
      const txt = showSub ? bn.sub : bn.text; ctx.strokeText(txt, 0, 0); const gr = ctx.createLinearGradient(0, -40, 0, 40); gr.addColorStop(0, '#fff6d8'); gr.addColorStop(1, '#e7a227'); ctx.fillStyle = gr; ctx.fillText(txt, 0, 0); ctx.restore(); }
    ctx.restore();
  }

  // movie lighting (look.js): which look fits this backdrop, and what is glowing right now
  const ARENA_KEYS = new Set(['battlefield', 'forge', 'colosseum', 'hades', 'underworld', 'gate', 'pluto', 'sea', 'gorgon', 'diana', 'chiron', 'labyrinth', 'pantheon', 'planets', 'eternity', 'tesla', 'orbs', 'lab', 'chamber', 'sketch']);
  const ARENA_LOOK = () => { const k = ((G.bg && G.bg.src || '').match(/bg-([a-z]+)/) || [])[1]; return ARENA_KEYS.has(k) ? k : 'other'; };
  function arenaLights() {
    const out = [], add = (x, y, r, a, c) => out.push({ x: (x - CAM.x0) * CAM.s, y: (y - CAM.top) * CAM.s, r: r * CAM.s, a, c });
    G.p.forEach((f) => { const c = f.ch.special.col[0], y = f.y - BODY_H * f.ch.size * 0.55;
      if (f.superOn || f.meter >= 100) add(f.x, y, 190, 0.45, c); if (powering(f)) add(f.x, y, 260, 0.8, c); });
    G.shots.forEach((s) => add(s.x, s.y, 150, 0.8, (s.col && s.col[0]) || '#ffd27a'));
    (G.xshots || []).forEach((s) => add(s.x, s.y, 170, 0.8, G.p[s.owner].ch.special.col[0]));
    (G.xfx || []).forEach((e) => add(e.x, e.y - 60, 260, 1 - e.t / e.dur, '#ff9a4a'));
    (G.rings || []).forEach((r) => add(r.x, r.y, r.r * 2.2, (1 - r.t / r.max) * 0.9, r.col));
    return out;
  }
  function render() {
    ctx.setTransform(RES, 0, 0, RES, 0, 0);
    if (!G) { ctx.fillStyle = '#120c08'; ctx.fillRect(0, 0, SW, SH); return; }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#120c08'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.restore();   // clear first so screen shake never leaves stale edge strips
    ctx.save(); if (G.shake > 0 && !calm) ctx.translate(rand(-8, 8) * G.shake * 2, rand(-8, 8) * G.shake * 2);
    {   // fighting-game camera: zooms in when the fighters close in, pulls back as they separate, always keeps both in view
      const [p, q] = G.p, mid = (p.x + q.x) / 2, want = clamp(BASE.w / (Math.abs(p.x - q.x) + (PORTRAIT ? 300 : 360)), 1, PORTRAIT ? 1.3 : 1.15);   // gentler zoom so the fighters stay compact and sharp
      // ...and never crops a jumping fighter: keep the highest head about 95 units below the top (room for the HUD)
      const head = Math.min(p.y - BODY_H * p.ch.size * 1.1, q.y - BODY_H * q.ch.size * 1.1), fit = Math.max(1, BASE.h / Math.max(1, VH - head + 95));
      const goal = Math.min(want, fit); CZ += (goal - CZ) * (goal < CZ ? 0.3 : 0.06); const Wv = BASE.w / CZ, Hv = BASE.h / CZ; CX += (clamp(mid, BASE.minX + Wv / 2, BASE.minX + BASE.w - Wv / 2) - CX) * 0.12;
      CX = clamp(CX, BASE.minX + Wv / 2, BASE.minX + BASE.w - Wv / 2);
      CAM = { x0: CX - Wv / 2, s: SW / Wv, top: VH - Hv, w: Wv, h: Hv }; ctx.scale(CAM.s, CAM.s); ctx.translate(-CAM.x0, -CAM.top);
    }
    drawBg(); const look = ARENA_LOOK(); ArenaLook.ground(ctx, cv, SW, SH, look, 0, clamp((FLOOR - 14 - CAM.top) * CAM.s / SH, 0, 1));
    const order = G.p.slice().sort((x, y) => (x.state === 'attack') - (y.state === 'attack')); G.p.forEach(drawPowerAura); order.forEach((f) => drawFighter(drawView(f))); drawAttacks(); G.p.forEach(drawShield); drawXShots();
    if (G.flash > 0 && !calm) { ctx.fillStyle = `rgba(255,255,255,${G.flash * 0.6})`; ctx.fillRect(-VW, -VH, VW * 3, VH * 3); }
    else if (G.flash > 0) { ctx.fillStyle = 'rgba(10,6,20,0.35)'; ctx.fillRect(-VW, -VH, VW * 3, VH * 3); }
    ctx.restore(); ArenaLook.apply(ctx, cv, SW, SH, look, arenaLights(), 0); drawHud();
    if (G.cutin && !G.cutin.painted) drawSpecialCutin(G.cutin);
  }
  function drawSpecialCutin(c) {
    const fighter = G.p[c.side], primary = fighter.ch.special.col[0], secondary = fighter.ch.special.col[1] || '#fff';
    const theme = CUTIN_THEMES[c.id] || CUTIN_THEMES.marcus;
    const p = clamp(c.t / c.dur, 0, 1), entrance = clamp(p * 10, 0, 1), exit = clamp((1-p) * 10, 0, 1), alpha = Math.min(entrance, exit);
    const w = SW, h = SH, centerX = w * 0.50, midY = h * 0.52;
    ctx.save(); ctx.setTransform(RES, 0, 0, RES, 0, 0); ctx.globalAlpha = alpha;
    // Cinematic darkens the arena while preserving enough action for orientation.
    ctx.fillStyle = 'rgba(4,5,13,0.90)'; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(centerX, midY);
    const flare = Math.min(w, h) * (0.38 + p * 0.17);
    const radial = ctx.createRadialGradient(0, 0, 0, 0, 0, flare);
    radial.addColorStop(0, primary + '88'); radial.addColorStop(0.55, primary + '22'); radial.addColorStop(1, '#00000000');
    ctx.fillStyle = radial; ctx.fillRect(-flare,-flare,flare*2,flare*2);
    ctx.strokeStyle = primary; ctx.lineWidth = 3; ctx.globalAlpha *= 0.5;
    for (let i=0;i<12;i++) { const a = i*Math.PI/6 + (calm ? 0 : p*0.28);
      ctx.beginPath(); ctx.moveTo(Math.cos(a)*flare*0.55, Math.sin(a)*flare*0.55);
      ctx.lineTo(Math.cos(a)*flare*1.07, Math.sin(a)*flare*1.07); ctx.stroke();
    }
    // Every legend has a distinct sigil and palette.
    ctx.globalAlpha = alpha * 0.28; ctx.font = 'bold '+Math.round(Math.min(w,h)*0.55)+'px Georgia,serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = primary;
    ctx.fillText(theme.symbol, 0, 0);
    ctx.restore();
    // Use each fighter's animated eight-frame signature effect in the cinematic.
    // c.t advances while the rest of the arena is paused.
    // The real roster fighter is drawn in the cut-in, so play only their energy effect,
    // bursting out in front of them (the old 'special' pose sheets showed off-model characters).
    if(window.ArenaSpecialFX){const fs=Math.min(h*.5,w*.34,300);
      window.ArenaSpecialFX.draw(ctx,c.id,centerX+(c.side?-1:1)*Math.min(w*.2,190),h*.56,fs,fs,c.t,c.side?-1:1,'effect');}
    const frames = CUTIN_ATLAS[c.id], portrait = frames ? cutinImg(c.id) : null;   // only fetch cut-in art that actually exists
    if (frames && portrait.complete && portrait.naturalWidth && frames.length) {
      const n = Math.min(frames.length-1,Math.floor(p*frames.length));
      const [sx,sy,fw,fh,ax,ay] = frames[n];
      const size = Math.min(h*0.75,w*0.65), scale = size/Math.max(fw,fh);
      ctx.save(); ctx.translate(centerX, h*0.82);
      if (c.side) ctx.scale(-1,1);
      ctx.shadowColor = primary; ctx.shadowBlur = calm ? 0 : 26;
      ctx.drawImage(portrait,sx,sy,fw,fh,-ax*scale,-ay*scale,fw*scale,fh*scale);
      ctx.restore();
    } else {
      // Safe fallback: original special attack keyframe (works while art loads).
      const key = fighter.ch.anims.special;
      if (key) { ctx.save(); ctx.shadowColor=primary; ctx.shadowBlur=18;
        const sourceFrame = frameOf(key.set,key.a,0);
        if (sourceFrame) { const z = Math.min(h*0.66 / sourceFrame[3],w*0.6/sourceFrame[2]);
          spr(ctx,key.set,key.a,0,centerX,h*0.82,c.side?-1:1,z); }
        ctx.restore(); }
    }
    ctx.save(); ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.shadowColor = primary; ctx.shadowBlur = calm ? 0 : 16;
    ctx.strokeStyle='#08070c'; ctx.lineWidth=6;
    ctx.font='bold '+Math.round(Math.min(48,w*0.055))+'px Impact, sans-serif';
    const label = fighter.ch.special.name.toUpperCase();
    const titleY = h*0.16;
    ctx.strokeText(label,centerX,titleY);
    ctx.fillStyle='#fff3d4'; ctx.fillText(label,centerX,titleY);
    ctx.shadowBlur=0; ctx.font='bold '+Math.round(Math.min(19,w*0.027))+'px Georgia,serif';
    ctx.fillStyle=secondary; ctx.fillText(fighter.ch.name.toUpperCase(),centerX,h*0.09);
    // Moving release line complements all projectile, dash, and wave specials.
    const lineY=h*0.87; const length=w*0.40*Math.min(1,p*2);
    ctx.strokeStyle=primary; ctx.lineWidth=Math.max(3,h*0.009); ctx.beginPath();
    ctx.moveTo(centerX-length,lineY);ctx.lineTo(centerX+length,lineY);ctx.stroke();
    ctx.restore();ctx.restore();
  }

  function frame(now) { const dt = Math.min(0.05, (now - last) / 1000); last = now; update(dt / 2); update(dt / 2); render(); requestAnimationFrame(frame); }

  /* ================= screens ================= */
  let chosen = [null, null], mode = store.get('af-mode') || 'cpu', level = store.get('af-level') || 2;
  function portrait(c) {
    const cnv = document.createElement('canvas'); cnv.width = 150; cnv.height = 170; const g = cnv.getContext('2d');
    const draw = () => { const f = frameOf(c.anims.idle.set, c.anims.idle.a, 0); if (!f) return; const s = Math.min(150 * 0.9 / f[2], 160 / f[3]); g.clearRect(0, 0, 150, 170); spr(g, c.anims.idle.set, c.anims.idle.a, 0, 75, 166, 1, s); };
    const im = imgFor(c.anims.idle.set); if (im.complete) draw(); else im.addEventListener('load', draw, { once: true });
    return cnv;
  }
  function buildSelect() {
    const grid = $('#roster'); grid.replaceChildren();
    ROSTER.forEach((c, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'card'; b.dataset.i = i; b.setAttribute('aria-label', `${c.name}, ${c.title}`);
      const cap = document.createElement('span'); cap.className = 'nm'; cap.textContent = c.name; const t = document.createElement('small'); t.textContent = c.special.name + (PASSIVE[c.id] ? ' · ' + PASSIVE[c.id][0] : ''); t.title = PASSIVE[c.id] ? PASSIVE[c.id][1] : ''; cap.append(t);
      b.append(portrait(c), cap); b.addEventListener('click', () => choose(i)); grid.append(b);
    });
    syncSelect();
  }
  function syncSelect() {
    document.querySelectorAll('#roster .card').forEach((b) => { const i = +b.dataset.i; b.classList.toggle('p1', chosen[0] === i); b.classList.toggle('p2', chosen[1] === i); });
    if (mode === 'arcade' && chosen[1] !== null) chosen[1] = null;
    if (mode === 'training' && chosen[0] !== null && chosen[1] === null) $('#sel-step').dataset.t = '1';
    const best = store.get('af-arcade-best');
    const step = mode === 'training' ? (chosen[0] === null ? 'Training: choose the fighter you want to practice' : chosen[1] === null ? 'Pick a sparring dummy, or press Fight for a random one' : 'Ready to train!') : chosen[0] === null ? (mode === 'arcade' ? 'Arcade: choose your champion and defeat six challengers' + (best ? ` (best score ${best.toLocaleString('en-US')})` : '') : 'Player 1: choose your fighter') : mode === 'arcade' ? 'Ready! Six stages, ending at the Throne of Hades.' : mode === 'cpu' ? (chosen[1] === null ? 'Choose your opponent, or press Fight for a random one' : 'Ready!') : chosen[1] === null ? 'Player 2: choose your fighter' : 'Ready!';
    $('#sel-step').textContent = step; $('#fight').disabled = chosen[0] === null || (mode === '2p' && chosen[1] === null);
    document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    document.querySelectorAll('[data-level]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.level === level)));
    $('#levels').hidden = mode === '2p' || mode === 'training'; $('#stage-row').hidden = mode === 'arcade';
    artSync();
  }
  function choose(i) { SFX.ensure(); SFX.coin(); if (!G) MUSIC.play('acta'); if (mode === 'arcade') { chosen = [i, null]; syncSelect(); return; } if (chosen[0] === null) chosen[0] = i; else if (chosen[1] === null) chosen[1] = i; else { chosen = [i, null]; } syncSelect(); }
  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode; store.set('af-mode', mode); chosen[1] = null; syncSelect(); }));
  document.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => { level = +b.dataset.level; store.set('af-level', level); syncSelect(); }));
  (() => {   // stage select for versus and training
    const sel = $('#stage-pick'); const o = document.createElement('option'); o.value = 'random'; o.textContent = 'Random stage'; sel.append(o);
    LOCAL_BG.forEach((n) => { const op = document.createElement('option'); op.value = n; op.textContent = STAGE_NAMES[n]; sel.append(op); });
    const cur = store.get('af-stage'); sel.value = cur && LOCAL_BG.includes(cur) ? cur : 'random';
    sel.addEventListener('change', () => store.set('af-stage', sel.value === 'random' ? null : sel.value));
  })();
  /* ---------- painted select screen: the key art fills the window and its painted controls work ---------- */
  // every spot below is in pixels of select-art.webp (1672 x 941)
  const ART = { w: 1672, h: 941, safe: [80, 8, 1530, 918], built: false, hover: null };
  const ART_MODES = { arcade: [330, 182, 478, 226], cpu: [482, 182, 680, 226], '2p': [684, 182, 834, 226], training: [838, 182, 986, 226] };
  const ART_LEVELS = { 1: [1012, 182, 1122, 226], 2: [1126, 182, 1236, 226], 3: [1240, 182, 1352, 226] };
  const ART_CARDS = [385, 552, 713, 875, 1037, 1199, 1360].map((x) => [x, 345, x + 153, 573])
    .concat([[408, 575], [584, 753], [762, 932], [945, 1112], [1123, 1295], [1305, 1477]].map(([a, b]) => [a, 587, b, 800]));
  const ART_SPOTS = { stage: [730, 241, 1035, 272], banner: [612, 291, 1098, 325], fight: [706, 828, 1010, 906], plate: [92, 690, 352, 812], frame: [128, 500, 318, 662] };
  function artBox(el, [x0, y0, x1, y1]) { Object.assign(el.style, { left: x0 / ART.w * 100 + '%', top: y0 / ART.h * 100 + '%', width: (x1 - x0) / ART.w * 100 + '%', height: (y1 - y0) / ART.h * 100 + '%' }); return el; }
  function artEl(tag, cls, box, parent = $('#art-stage')) { const e = document.createElement(tag); e.className = cls; if (tag === 'button') e.type = 'button'; artBox(e, box); parent.append(e); return e; }
  // Screens much wider than the painting (phones held sideways): the same painted pieces, laid out edge to edge with bigger cards.
  const artWide = () => innerWidth / innerHeight > (matchMedia('(pointer: coarse)').matches ? 1.85 : 2.05);
  // show one piece of the painting inside an element
  function artPaint(el, [x0, y0, x1, y1]) { const w = x1 - x0, h = y1 - y0; Object.assign(el.style, { backgroundImage: 'url(select-art.webp)', backgroundRepeat: 'no-repeat', backgroundSize: `${ART.w / w * 100}% ${ART.h / h * 100}%`, backgroundPosition: `${x0 / (ART.w - w) * 100}% ${y0 / (ART.h - h) * 100}%` }); }
  function artPut(el, x, y, w, h) { Object.assign(el.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' }); }
  const ART_STRIP = [322, 179, 1360, 230], ART_TITLE = [484, 10, 1192, 130], ART_GO = [640, 822, 1078, 912];
  function artLayoutWide(st) {
    const W = innerWidth, H = innerHeight, cs = getComputedStyle($('#art-inset')), L = Math.max(8, parseFloat(cs.paddingLeft)), R = Math.max(8, parseFloat(cs.paddingRight)), g = 6, p = 6;
    artPut(st, 0, 0, W, H);
    const U = W - L - R - 12, heroMin = Math.max(150, U * 0.2), row = Math.max(26, Math.min(34, H * 0.085)), sa = (ART_STRIP[2] - ART_STRIP[0]) / (ART_STRIP[3] - ART_STRIP[1]);
    let w1 = (U - heroMin - 6 * g) / 7;   // cards as wide as the space allows...
    const need = (w) => { const cw = 7 * w + 6 * g; return cw / sa + row + w * 181 / 153 + (cw - 5 * g) / 6 * 160 / 168 + 3 * g + 2 * p; };
    while (need(w1) > H && w1 > 30) w1 -= 0.5;   // ...or as tall
    const cw = 7 * w1 + 6 * g, w2 = (cw - 5 * g) / 6, h1 = w1 * 181 / 153, h2 = w2 * 160 / 168, hero = U - cw, x0 = L + hero + 12, spare = H - need(w1);
    // the logo takes whatever height is left over
    const ti = $('.art-title'), ta = (ART_TITLE[2] - ART_TITLE[0]) / (ART_TITLE[3] - ART_TITLE[1]), th = Math.min(spare - g, cw * 0.8 / ta), showT = th >= 30; ti.hidden = !showT;
    let y = p + (showT ? 0 : spare / 2); if (showT) { artPut(ti, x0 + (cw - th * ta) / 2, y + (spare - g - th) / 2, th * ta, th); y += spare; }
    // mode and difficulty plaques
    const sh = cw / sa, k = cw / (ART_STRIP[2] - ART_STRIP[0]); artPut($('.art-strip'), x0, y, cw, sh);
    document.querySelectorAll('.hot-mode').forEach((b) => { const s = b.dataset.artMode ? ART_MODES[b.dataset.artMode] : ART_LEVELS[b.dataset.artLevel]; artPut(b, x0 + (s[0] - ART_STRIP[0]) * k, y + (s[1] - ART_STRIP[1]) * k, (s[2] - s[0]) * k, (s[3] - s[1]) * k); });
    y += sh + g;
    // stage picker, prompt, small buttons
    const tools = $('.art-tools'); Object.assign(tools.style, { top: y + 'px', right: R + 'px', bottom: 'auto', height: row + 'px' });
    const tw = tools.offsetWidth, sw = Math.min(190, cw * 0.27); artPut($('.hot-stage'), x0, y, sw, row); artPut($('.art-banner'), x0 + sw + 8, y, cw - sw - tw - 16, row); st.style.setProperty('--bw', (cw - sw - tw - 16) + 'px');
    y += row + g;
    document.querySelectorAll('.hot-card').forEach((b) => { const i = +b.dataset.i, [ax, ay, bx] = ART_CARDS[i], top = i < 7; artPut(b, x0 + (top ? i * (w1 + g) : (i - 7) * (w2 + g)), top ? y : y + h1 + g, top ? w1 : w2, top ? h1 : h2); artPaint(b, [ax, ay, bx, ay + (top ? 181 : 160)]); });
    // the chosen fighter, name plate and FIGHT on the left
    const ga = (ART_GO[2] - ART_GO[0]) / (ART_GO[3] - ART_GO[1]), gw = Math.min(hero, H * 0.2 * ga), gh = gw / ga, go = $('.hot-fight'); artPut(go, L + (hero - gw) / 2, H - gh - p, gw, gh); artPaint(go, ART_GO);
    const ph = Math.max(44, H * 0.16), py = H - gh - ph - p; artPut($('.art-plate'), L, py, hero, ph); st.style.setProperty('--hero', hero + 'px');
    const box = [L - 8, 0, hero + 20, py + ph * 0.3], a = box[2] / box[3], sH = Math.min(560, 385 / a), sW = sH * a; artPut($('.art-hero'), ...box); artPaint($('.art-hero'), [0, 158, sW, 158 + sH]);
    const top = 44, fh = Math.min(py - top - 4, (hero - 16) * 0.92), fw = fh / 0.92; artPut($('.art-frame'), L + (hero - fw) / 2, top + (py - top - fh) / 2, fw, fh);
    artPlate();
  }
  // Phones and tablets held upright: the same painted pieces, stacked. Hero on top, then modes, cards in rows of 4, 4 and 5, and FIGHT under the thumb.
  const ART_LV = [1012, 179, 1360, 230], ART_MD = [322, 179, 990, 230];
  function artLayoutTall(st) {
    const W = innerWidth, H = innerHeight, cs = getComputedStyle($('#art-inset')), T = parseFloat(cs.paddingTop), B = parseFloat(cs.paddingBottom), g = Math.max(5, Math.min(12, H * 0.009)), m = 8, cwMax = Math.min(W - 2 * m, 900);
    const asp = (b) => (b[2] - b[0]) / (b[3] - b[1]), CA = 153 / 181;   // every card is cut to the same shape
    artPut(st, 0, 0, W, H);
    const bar = Math.max(30, Math.min(44, H * 0.045)), y0 = T + 6, big = W > 600 ? 1.3 : 1;
    const strip = Math.max(cwMax / asp(ART_MD), 26), row = Math.max(34, Math.min(50, H * 0.05), cwMax * 0.56 / asp(ART_LV)), ban = Math.round(24 * big), go = Math.min(cwMax * 0.78, H * 0.1 * asp(ART_GO), 520), goH = go / asp(ART_GO);
    const fixed = y0 + bar + g + strip + g + row + g + ban + g + goH + g + B + 4, heroMin = Math.max(84, H * (W > 600 ? 0.24 : 0.17));
    let cw = cwMax; const cards = (w) => 2 * (w - 3 * g) / 4 / CA + (w - 4 * g) / 5 / CA + 3 * g;
    while (fixed + heroMin + cards(cw) > H && cw > 180) cw -= 1;
    const zone = H - fixed - cards(cw);   // whatever is left belongs to the logo and the hero
    Object.assign($('.art-tools').style, { top: y0 + 'px', right: m + 'px', bottom: 'auto', height: bar + 'px' }); Object.assign($('.art-home').style, { top: y0 + 'px', left: m + 'px', height: bar + 'px' });
    let y = y0 + bar + g;
    // logo: across the top when there is room, otherwise beside the hero
    const ti = $('.art-title'), over = zone > 190, hw = Math.min(W * 0.5, zone * 1.05), tw = over ? Math.min(W - 24, zone * 0.24 * asp(ART_TITLE), 680) : W - hw - 14, th = tw / asp(ART_TITLE);
    ti.hidden = false; artPut(ti, over ? (W - tw) / 2 : hw + 6, over ? y : y + zone * 0.06, tw, th);
    const hy = over ? y + th + 4 : y, hh = y + zone - g - hy, box = [0, hy, over ? Math.min(W * 0.56, hh * 1.05) : hw, hh], a = box[2] / box[3], sW = Math.min(385, 500 * a), sH = sW / a;
    artPut($('.art-hero'), ...box); artPaint($('.art-hero'), [0, 158, sW, 158 + sH]);
    const fw = Math.min(box[2] - 16, (hh - 8) / 0.92), fh = fw * 0.92; artPut($('.art-frame'), Math.max(8, (box[2] - fw) / 2), hy + (hh - fh) / 2, fw, fh);
    const px = box[2] + 2, pw = W - px - m, py = over ? hy : y + zone * 0.06 + th; const plh = y + zone - g - py; artPut($('.art-plate'), px, py, pw, plh); st.style.setProperty('--hero', pw + 'px');
    st.style.setProperty('--nm', Math.min(over ? 46 : 34, over ? pw * 0.15 : pw * 0.085, plh * (over ? 0.24 : 0.5)) + 'px'); $('.art-plate').classList.toggle('one', !over); $('.art-plate').classList.toggle('tight', plh < 44);
    y += zone;
    // modes on one line; difficulty shares the next with the stage picker
    const x0 = (W - cwMax) / 2, sr = $('.art-strip'), s2 = $('.art-strip2'), lw = cwMax * 0.56, lh = lw / asp(ART_LV);
    const place = (el, src, x, yy, w) => { const h = w / asp(src), k = w / (src[2] - src[0]); artPut(el, x, yy, w, h); artPaint(el, src); return (s) => [x + (s[0] - src[0]) * k, yy + (s[1] - src[1]) * k, (s[2] - s[0]) * k, (s[3] - s[1]) * k]; };
    const fm = place(sr, ART_MD, x0, y + (strip - cwMax / asp(ART_MD)) / 2, cwMax); y += strip + g;
    const fl = place(s2, ART_LV, x0 + cwMax - lw, y + (row - lh) / 2, lw);
    document.querySelectorAll('.hot-mode').forEach((b) => artPut(b, ...(b.dataset.artMode ? fm(ART_MODES[b.dataset.artMode]) : fl(ART_LEVELS[b.dataset.artLevel]))));
    artPut($('.hot-stage'), x0, y, cwMax - lw - (W > 600 ? 22 : 8), row); y += row + g;
    artPut($('.art-banner'), x0, y, cwMax, ban); st.style.setProperty('--bw', cwMax + 'px'); y += ban + g;
    // cards
    document.querySelectorAll('.hot-card').forEach((b) => { const i = +b.dataset.i, r = i < 4 ? 0 : i < 8 ? 1 : 2, n = r < 2 ? 4 : 5, c = i - r * 4, w = (cw - (n - 1) * g) / n, h = w / CA, h4 = (cw - 3 * g) / 4 / CA;
      const [ax, ay, bx] = ART_CARDS[i], sh = i < 7 ? 181 : 160, sw = Math.min(bx - ax, sh * CA), cx = (ax + bx) / 2; artPut(b, (W - cw) / 2 + c * (w + g), y + r * (h4 + g), w, h); artPaint(b, [cx - sw / 2, ay, cx + sw / 2, ay + sh]); });
    const gb = $('.hot-fight'); artPut(gb, (W - go) / 2, H - B - 4 - goH, go, goH); artPaint(gb, ART_GO);
    artPlate();
  }
  function artLayout() {
    const st = $('#art-stage'); if (!st) return;
    const tall = innerHeight > innerWidth, wide = artWide() || tall, sel = $('#art-sel'); sel.classList.toggle('wide', wide); sel.classList.toggle('tall', tall);
    if (wide && $('.art-hero')) { ART.wide = true; if (tall) artLayoutTall(st); else { $('.art-home').removeAttribute('style'); artPaint($('.art-strip'), ART_STRIP); artLayoutWide(st); } return; }
    if (ART.wide) {   // back to the whole painting (phone turned, window resized)
      ART.wide = false; document.querySelectorAll('.hot-mode').forEach((b) => artBox(b, b.dataset.artMode ? ART_MODES[b.dataset.artMode] : ART_LEVELS[b.dataset.artLevel])); document.querySelectorAll('.hot-card').forEach((b) => { b.style.backgroundImage = 'none'; artBox(b, ART_CARDS[+b.dataset.i]); });
      const go = $('.hot-fight'); go.style.backgroundImage = 'none'; artBox(go, ART_SPOTS.fight); artBox($('.hot-stage'), ART_SPOTS.stage); artBox($('.art-banner'), ART_SPOTS.banner); artBox($('.art-plate'), ART_SPOTS.plate); artBox($('.art-frame'), ART_SPOTS.frame); $('.art-tools').removeAttribute('style'); $('.art-home').removeAttribute('style'); artPlate();
    }
    const vw = innerWidth, vh = innerHeight, [sx0, sy0, sx1, sy1] = ART.safe;
    // as large as the window (no empty edges), but never so large that the buttons or cards are cut off
    const k = Math.min(Math.max(vw / ART.w, vh / ART.h), vw / (sx1 - sx0), vh / (sy1 - sy0)), w = ART.w * k, h = ART.h * k;
    let x = vw / 2 - (sx0 + sx1) / 2 * k, y = vh / 2 - (sy0 + sy1) / 2 * k;
    x = w >= vw ? Math.min(0, Math.max(vw - w, x)) : (vw - w) / 2; y = h >= vh ? Math.min(0, Math.max(vh - h, y)) : (vh - h) / 2;
    Object.assign(st.style, { width: w + 'px', height: h + 'px', left: x + 'px', top: y + 'px' });
  }
  function buildArt() {
    if (!$('#art-stage')) return;
    // extra pieces for the edge-to-edge layout; hidden while the whole painting is shown
    const he = artEl('div', 'art-hero', [0, 0, 1, 1]), ti = artEl('div', 'art-title', ART_TITLE), sr = artEl('div', 'art-strip', ART_STRIP); artEl('div', 'art-strip2', ART_STRIP); artPaint(ti, ART_TITLE); artPaint(sr, ART_STRIP);
    for (const [m, box] of Object.entries(ART_MODES)) { const b = artEl('button', 'hot hot-mode', box); b.dataset.artMode = m; b.textContent = document.querySelector(`[data-mode="${m}"]`).textContent; b.addEventListener('click', () => { SFX.ensure(); document.querySelector(`[data-mode="${m}"]`).click(); }); }
    for (const [l, box] of Object.entries(ART_LEVELS)) { const b = artEl('button', 'hot hot-mode', box); b.dataset.artLevel = l; b.textContent = document.querySelector(`[data-level="${l}"]`).textContent; b.addEventListener('click', () => { SFX.ensure(); document.querySelector(`[data-level="${l}"]`).click(); }); }
    const sel = artEl('select', 'hot-stage', ART_SPOTS.stage); sel.id = 'art-stage-pick'; sel.setAttribute('aria-label', 'Stage');
    for (const o of $('#stage-pick').options) sel.append(new Option(o.textContent, o.value));
    sel.addEventListener('change', () => { const src = $('#stage-pick'); src.value = sel.value; src.dispatchEvent(new Event('change')); });
    const ban = artEl('div', 'art-banner', ART_SPOTS.banner); ban.setAttribute('aria-live', 'polite'); ban.append(document.createElement('span'));
    ART_CARDS.forEach((box, i) => { const c = ROSTER[i]; if (!c) return; const b = artEl('button', 'hot hot-card', box); b.dataset.i = i; b.setAttribute('aria-label', `${c.name}, ${c.title}`);
      b.addEventListener('click', () => choose(i)); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { ART.hover = i; artPlate(); } }); b.addEventListener('pointerleave', () => { if (ART.hover === i) { ART.hover = null; artPlate(); } });
      b.addEventListener('focus', () => { ART.hover = i; artPlate(); }); b.addEventListener('blur', () => { if (ART.hover === i) { ART.hover = null; artPlate(); } }); });
    const fr = artEl('div', 'art-frame', ART_SPOTS.frame); fr.setAttribute('aria-hidden', 'true');
    const pl = artEl('div', 'art-plate', ART_SPOTS.plate); pl.innerHTML = '<b></b><i></i>';
    const go = artEl('button', 'hot hot-fight', ART_SPOTS.fight); go.textContent = 'Fight!'; go.addEventListener('click', () => { if (!$('#fight').disabled) $('#fight').click(); });
    $('#art-clear').addEventListener('click', () => $('#sel-reset').click());
    const help = $('#art-help-panel'), hb = $('#art-help-body');
    hb.append(Object.assign(document.createElement('p'), { className: 'art-help-h', textContent: 'How to play' }), $('.howto').cloneNode(true), $('.safety').cloneNode(true));
    const close = Object.assign(document.createElement('button'), { type: 'button', className: 'btn gold', textContent: 'Got it' }); hb.append(close);
    const setHelp = (on) => { help.hidden = !on; $('#art-help').setAttribute('aria-expanded', String(on)); if (on) close.focus(); };
    $('#art-help').addEventListener('click', () => setHelp(help.hidden)); close.addEventListener('click', () => setHelp(false));
    help.addEventListener('click', (e) => { if (e.target === help) setHelp(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !help.hidden) setHelp(false); });
    addEventListener('resize', artLayout); addEventListener('orientationchange', () => setTimeout(artLayout, 200));
    ART.built = true; artLayout(); artSync();
  }
  function artPlate() {
    if (!ART.built) return;
    const i = ART.hover ?? chosen[0] ?? 0, c = ROSTER[i], fr = $('.art-frame');
    $('.art-plate b').textContent = c.name; $('.art-plate i').textContent = c.special.name + (PASSIVE[c.id] ? ' · ' + PASSIVE[c.id][0] : '');
    // Marcus is the painted hero on the left; anyone else appears in a gilded frame, cut from their own card
    $('.art-hero').classList.toggle('off', i !== 0);
    if (i === 0) { fr.classList.remove('on'); return; }
    const [x0, y0, x1] = ART_CARDS[i], [fx0, fy0, fx1, fy1] = ART.wide ? [0, 0, 1, 0.92] : ART_SPOTS.frame, sw = ART.wide ? Math.min(x1 - x0 - 14, (i < 7 ? 132 : 108) / 0.92) : x1 - x0 - 14, sh = sw * (fy1 - fy0) / (fx1 - fx0), sx = x0 + (x1 - x0 - sw) / 2, sy = y0 + 6;
    Object.assign(fr.style, { backgroundSize: ART.w / sw * 100 + '% auto', backgroundPosition: `${sx / (ART.w - sw) * 100}% ${sy / (ART.h - sh) * 100}%` });
    fr.classList.add('on');
  }
  function artSync() {
    if (!ART.built) return;
    document.querySelectorAll('[data-art-mode]').forEach((b) => { const on = b.dataset.artMode === mode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const noLevel = mode === '2p' || mode === 'training';
    document.querySelectorAll('[data-art-level]').forEach((b) => { const on = +b.dataset.artLevel === level; b.classList.toggle('on', on && !noLevel); b.classList.toggle('off', noLevel); b.disabled = noLevel; b.setAttribute('aria-pressed', String(on)); });
    const ap = $('#art-stage-pick'); ap.value = $('#stage-pick').value; ap.disabled = mode === 'arcade'; ap.classList.toggle('off', mode === 'arcade');
    if (mode === 'arcade') ap.title = 'Arcade picks its own six stages';
    document.querySelectorAll('.hot-card').forEach((b) => { const i = +b.dataset.i; b.classList.toggle('p1', chosen[0] === i); b.classList.toggle('p2', chosen[1] === i); b.dataset.tag = chosen[0] === i ? (mode === '2p' ? 'P1' : 'YOU') : chosen[1] === i ? (mode === '2p' ? 'P2' : mode === 'training' ? 'DUMMY' : 'CPU') : ''; b.setAttribute('aria-pressed', String(chosen[0] === i || chosen[1] === i)); });
    const n = (i) => ROSTER[i].name.toUpperCase();
    const txt = chosen[0] === null ? (mode === 'arcade' ? 'Arcade: choose your champion' : mode === 'training' ? 'Training: choose your fighter' : 'Player 1: choose your fighter')
      : mode === 'arcade' ? `${n(chosen[0])} · ready for the arcade`
      : chosen[1] === null ? (mode === '2p' ? 'Player 2: choose your fighter' : mode === 'training' ? 'Choose a sparring dummy' : 'Choose your opponent')
      : `${n(chosen[0])}  vs  ${n(chosen[1])}`;
    const sp = $('.art-banner span'); sp.textContent = txt; sp.parentElement.style.setProperty('--len', Math.max(24, txt.length));
    const go = $('.hot-fight'); go.disabled = $('#fight').disabled; go.classList.toggle('ready', !go.disabled);
    artPlate();
  }
  buildArt();
  $('#sel-reset').addEventListener('click', () => { chosen = [null, null]; syncSelect(); });
  $('#fight').addEventListener('click', () => {
    SFX.ensure(); let p2 = chosen[1]; if (p2 === null) { do { p2 = Math.floor(Math.random() * ROSTER.length); } while (p2 === chosen[0]); }
    $('#s-select').hidden = true; $('#s-fight').hidden = false; $('#result').hidden = true; fit();
    ARC = null;
    if (mode === 'training') { newMatch(ROSTER[chosen[0]], ROSTER[p2], 0); G.training = true; G.cine = null; cineClear(); G.p[1].dummy = true; G.p[1].cpu = null; G.stageName = 'Training · ' + G.stageName; window.scrollTo({ top: 0 }); return; }
    if (mode === 'arcade') {
      const me = ROSTER[chosen[0]], hades = ROSTER.find((c) => c.id === 'hades'), boss = me === hades ? ROSTER.find((c) => c.id === 'colossus') : hades;
      const pool = ROSTER.filter((c) => c !== me && c !== boss).sort(() => Math.random() - 0.5).slice(0, 5);
      ARC = { ladder: pool.concat([boss]), stage: 0, score: 0, base: level };
      newMatch(me, ARC.ladder[0], arcLevel());
    } else newMatch(ROSTER[chosen[0]], ROSTER[p2], mode === 'cpu' ? level : 0);
    window.scrollTo({ top: 0 });
  });
  const arcLevel = () => Math.min(3.4, ARC.base - 0.5 + ARC.stage * 0.3);
  function showBossSplash() {   // the poster takes the screen before the final fight
    let el = $('#boss-splash'); if (!el) { el = document.createElement('div'); el.id = 'boss-splash'; ($('#arena') || document.body).append(el); }
    el.innerHTML = '<img alt="Final Boss: Aeternus, the God Engine" src="scenes/aeternus/aeternus-poster.webp?v=1"><p>FINAL BOSS</p>'; el.className = 'show';
    SFX.power && SFX.power(); setTimeout(() => { el.className = 'hide'; }, 3200); setTimeout(() => { el.className = ''; el.innerHTML = ''; }, 3900);
  }
  function showResult(champ) {
    const r = $('#result'); r.hidden = false; cineClear();
    { const box = $('#res-scenes'), lose = G.p[1 - champ.side], sw = G.scenes && G.scenes[champ.side], sl = G.scenes && G.scenes[lose.side]; box.replaceChildren();
      [[sw && sw.victory, 'win', champ], [sl && sl.defeat, 'lose', lose]].forEach(([file, cls, f]) => { const fig = document.createElement('figure'); fig.className = 'rs-' + cls; if (file) fig.append(slotImg(file)); else fig.append(portrait(f.ch)); const cap = document.createElement('figcaption'); cap.textContent = cls === 'win' ? 'Victory' : 'Defeat'; fig.append(cap); box.append(fig); });
      box.hidden = !(sw || sl); }
    $('#res-k').textContent = champ.cpu ? 'Defeat' : (G.p[1].cpu ? 'Victory' : `Player ${champ.side + 1} wins`);
    $('#res-name').textContent = champ.ch.name; $('#res-quote').textContent = '“' + champ.ch.quote + '”';
    if (!champ.cpu && G.p[1].cpu) { const s = (store.get('af-streak') || 0) + 1; store.set('af-streak', s); $('#res-streak').textContent = `Win streak: ${s}`; } else if (G.p[1].cpu) { store.set('af-streak', 0); $('#res-streak').textContent = 'Win streak reset. Breathe, and go again.'; } else $('#res-streak').textContent = '';
    $('#res-again').textContent = 'Rematch'; $('#res-next').hidden = false; $('#res-end').hidden = true;
    if (ARC) {
      const won = champ.side === 0;
      if (won) { ARC.score += 1000 + Math.round(champ.hp / champ.maxHp * 1000) + Math.ceil(G.timer) * 10 + (G.bossFight ? 5000 : 0); ARC.stage += 1; } else ARC.lost = true;
      const unlock = won && ARC.stage === 6 && !ARC.lost && !ARC.boss;   // a flawless run: the God Engine awakens
      if (unlock) { ARC.boss = true; ARC.ladder.push(AETERNUS); xImg('aeternus-x3'); ['aeternus-intro.webp', 'aeternus-poster.webp'].forEach((f) => sceneImg('aeternus/' + f)); }
      const done = won && ARC.stage >= ARC.ladder.length;
      $('#res-k').textContent = done ? (ARC.boss ? 'Master of the God Engine' : 'Champion of the Arena') : unlock ? 'A greater power awakens…' : won ? `Stage ${ARC.stage} cleared` : `Stage ${ARC.stage + 1} lost`;
      if (done) { const best = Math.max(store.get('af-arcade-best') || 0, ARC.score); store.set('af-arcade-best', best); $('#res-streak').textContent = `Final score ${ARC.score.toLocaleString('en-US')} · best ${best.toLocaleString('en-US')}. ` + (ARC.boss ? 'Even the machine god kneels. You are eternal.' : 'The gods bow to you. Clear every stage without a loss to face the one who built them.'); $('#res-again').textContent = 'New campaign';
        const e = ENDINGS[champ.ch.id]; if (e) { const box = $('#res-end'); box.replaceChildren(portrait(champ.ch)); e.forEach((line) => { const p = document.createElement('p'); p.textContent = line; box.append(p); }); box.hidden = false; $('#res-name').textContent = champ.ch.name + ': The Ending'; } }
      else { $('#res-streak').textContent = `Score ${ARC.score.toLocaleString('en-US')}` + (won ? (unlock ? ' · next: ??? — the Final Boss' : ` · next: ${ARC.ladder[ARC.stage].name}`) : ''); $('#res-again').textContent = unlock ? 'Face the God Engine' : won ? 'Next battle' : 'Retry stage'; }
      $('#res-next').hidden = true; ARC.done = done;
    }
    setTimeout(() => $('#res-again').focus({ preventScroll: true }), 50);
  }
  $('#res-again').addEventListener('click', () => { $('#result').hidden = true; const [a, b] = G.p;
    if (ARC) { if (ARC.done) { const me = a.ch; const boss = ARC.ladder[5]; ARC = { ladder: ROSTER.filter((c) => c !== me && c !== boss).sort(() => Math.random() - 0.5).slice(0, 5).concat([boss]), stage: 0, score: 0, base: ARC.base }; } newMatch(a.ch, ARC.ladder[ARC.stage], arcLevel()); }
    else newMatch(a.ch, b.ch, G.cpuLevel); });
  $('#res-next').addEventListener('click', () => { $('#result').hidden = true; const a = G.p[0]; let n; do { n = pick(ROSTER); } while (n === a.ch); newMatch(a.ch, n, G.cpuLevel || level); });
  $('#res-select').addEventListener('click', backToSelect);
  function backToSelect() { G = null; MUSIC.play('acta'); ARC = null; $('#s-fight').hidden = true; $('#s-select').hidden = false; $('#result').hidden = true; $('#menu').hidden = true; chosen[1] = null; syncSelect(); }
  // settings
  function togglePause(force) { if (!G || G.mode === 'over') return; G.pause = force !== undefined ? force : !G.pause; $('#menu').hidden = !G.pause; if (G.pause) MUSIC.pause(); else { MUSIC.resume(); last = performance.now(); } }
  $('#gear').addEventListener('click', () => togglePause());
  $('#m-resume').addEventListener('click', () => togglePause(false));
  $('#m-select').addEventListener('click', backToSelect);
  const syncBtns = () => { $('#m-music').textContent = 'Music: ' + (MUSIC.on ? 'on' : 'off'); $('#m-sound').textContent = 'Sound: ' + (SFX.on ? 'on' : 'off'); $('#m-calm').textContent = 'Calm mode: ' + (calm ? 'on' : 'off'); $('#m-calm').setAttribute('aria-pressed', String(calm)); };
  $('#m-music').addEventListener('click', () => { SFX.ensure(); MUSIC.toggle(); syncBtns(); });
  $('#m-sound').addEventListener('click', () => { SFX.ensure(); SFX.toggle(); syncBtns(); });
  ArenaLook.button($('#m-calm'), 'btn');
  $('#m-calm').addEventListener('click', () => { calm = !calm; store.set('af-calm', calm); syncBtns(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.mode !== 'over' && !G.pause) togglePause(true); });
  if (document.fonts) ['24px "Metal Mania"', '24px "Bebas Neue"'].forEach((f) => document.fonts.load(f).catch(() => {}));   // canvas text needs the fonts loaded before first use
  syncBtns(); buildSelect(); fit(); requestAnimationFrame(frame);
})();
