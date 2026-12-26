import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('voice is a lazy main view with no raw embed HTML or external iframe',()=>{
 const app=read('stars/xiaowei/app.js'),voice=read('stars/xiaowei/voice/module.js');
 assert.match(app,/voice\/module\.js\?v=/);
 assert.match(app,/voiceController\?\.pause/);
 assert.match(voice,/visibilitychange/);
 assert.match(voice,/clearInterval\(beatTimer\)/);
 assert.doesNotMatch(voice,/<iframe|player\.bilibili\.com/);
 assert.ok(!fs.existsSync(new URL('../stars/xiaowei/voice/index.html',import.meta.url)));
 assert.ok(!fs.existsSync(new URL('../stars/xiaowei/legacy/index.html',import.meta.url)));
 assert.doesNotMatch(read('stars/xiaowei/voice/style.css'),/url\(ruanruan\.webp\)/);
 assert.match(voice,/声音 '\+String\.fromCharCode/);
});
test('voice workshop supports parallel CSS preload, dual-channel mobile playback, on-demand bark loading, and visible play controls',()=>{
 const app=read('stars/xiaowei/app.js'),voice=read('stars/xiaowei/voice/module.js'),css=read('stars/xiaowei/voice/style.css');
 // Parallel CSS preload alongside lazy module import
 assert.match(app,/pre\.rel='preload';pre\.as='style';pre\.href=cssHref/);
 // Synchronous Web Audio gesture unlock + iOS audioSession playback + same-origin <audio preload="none">
 assert.match(voice,/navigator\.audioSession\.type='playback'/);
 assert.match(voice,/ensureCtxSync\(\)/);
 assert.match(voice,/mediaEl\.preload='none'/);
 assert.match(voice,/function playDirect\(/);
 assert.doesNotMatch(voice,/mediaEl\.src\s*=\s*['"](data:|blob:)/);
 // Per-track on-demand bark loading instead of bulk 5-file fetch on single preview
 assert.match(voice,/async function getBarkOne\(i\)/);
 assert.match(voice,/await getBarkOne\(i\)/);
 // Prominent play controls & instant voice-changer preview
 assert.match(voice,/id=\\"playToggle\\"/);
 assert.match(voice,/id=\\"discPlay\\"/);
 assert.match(voice,/chooseFx\(b\.dataset\.fx\);fxPlay\(\)/);
 assert.match(css,/\.deck-play\{/);
 assert.match(css,/\.fx-deck\{order:-1/);
 assert.match(css,/\.portrait-mini\{/);
});
