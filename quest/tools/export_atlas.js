// Usage: node quest/tools/export_atlas.js quest/game.js atlas.json   (frame list for solidify_sprites.py)
const fs=require('fs');const s=fs.readFileSync(process.argv[2]||'quest/game.js','utf8').split('\n');
const A={};let B={};const grab=(re)=>s.filter(l=>re.test(l));
const EV=(n)=>{const l=s.find(l=>l.trim().startsWith('const '+n+' = {'));return new Function(l+'\n;return '+n)()};
Object.assign(A,EV('ATLAS'),EV('EATLAS'),EV('XATLAS'),EV('MATLAS'));
const e=EV('EATLAS'),x=EV('XATLAS'),m=EV('MATLAS');
const b2l=s.find(l=>l.includes('const BOSS2 = {'));
const BOSS2=new Function('img',b2l+'\n;return BOSS2')(x=>x);
const SC=new Function(s.find(l=>l.includes('const BOSS2_SCALE'))+'\n;return BOSS2_SCALE')();
grab(/^\s*ATLAS\.\w+ = \{/).forEach(l=>new Function('ATLAS',l)(A));
const imgFor=(k)=>BOSS2[k]||(k==='boss'||k==='bfx'?'img/boss.webp':m[k]?'img/marcus.webp':x[k]?'img/elites.webp':e[k]?'img/enemies.webp':'img/sprites.webp');
const out={};for(const k in A)out[k]={img:imgFor(k),scale:SC[k]||1,anims:A[k]};
fs.writeFileSync(process.argv[3]||'atlas.json',JSON.stringify(out));
for(const k in out)console.log(k,out[k].img,out[k].scale.toFixed(2),Object.entries(A[k]).map(([a,f])=>a+':'+f.length).join(' '));
