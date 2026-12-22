'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),test=require('node:test');
const {JSDOM}=require('jsdom');
const core=require('../v3-sync-core.js'),diff=require('../v3-sync-diff.js');
const files=['data.js','riveria-anatomy-exam.js','data-b2.js','medical-study-data.js','v5-vocabulary.js','audio-topics.js','medical-lessons.js','audio-recordings.js','grammar-bank.js','grammar-recordings.js','audio-study.js','grammar-study.js'];
function load(w){files.forEach(n=>w.eval(fs.readFileSync(n,'utf8')+'\n//# sourceURL='+n));}
test('Public vocabulary, grammar and audio use only existing production IDs and local assets',()=>{
 const w={}; const ctx={window:w};vm.createContext(ctx);
 files.filter(n=>!['audio-study.js','grammar-study.js'].includes(n)).forEach(n=>vm.runInContext(fs.readFileSync(n,'utf8'),ctx));
 const data=w.RS_DATA,all=data.terms.concat(data.phrases,data.mediatri);
 assert.equal(data.terms.length,2269);assert.equal(all.length,2536);assert.equal(new Set(all.map(x=>x.id)).size,2536);
 const map=w.RS_AUDIO_RECORDINGS.entries,ids=new Set(Object.values(w.RS_GRAMMAR_BANK).flat().map(x=>x.termId).filter(Boolean));
 for(const t of all){
  assert.match(t.id,/^[TMPH]\d{5,7}$/);assert(ids.has(t.id));assert.equal(map[t.id].fi.text,t.fi);assert.equal(map[t.id].ru.text,t.ru);
  for(const l of ['fi','ru'])assert(fs.existsSync(map[t.id][l].url));
 }
 const fresh=all.filter(t=>/^T950\d{4}$/.test(t.id));assert.equal(fresh.length,683);
 for(const t of fresh){const e=core.event('e'+t.id,'test-device','answer',t.id,{correct:true},1);assert(core.valid(e));
  const result=diff.changes({}, {scores:{[t.id]:{seen:1,correct:1,wrong:0,learned:true,last:1}}});assert(result.events.some(x=>x.target===t.id&&x.kind==='answer'));}
 for(const lang of ['fi','ru'])for(const url of new Set(Object.values(w.RS_GRAMMAR_RECORDINGS[lang])))assert(fs.existsSync(url));
 assert.equal(all.filter(t=>w.RS_MEDICAL_VOCAB.matches(t.id,'MED-ALL')).length,653);
 assert.equal(all.filter(t=>w.RS_AUDIO_TOPICS.matches(t,'TOPIC-MEDICINE')).length,269);
 assert.equal(all.filter(t=>w.RS_AUDIO_TOPICS.matches(t,'TOPIC-MEDIATRI')).length,183);
 const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
 assert(!/тестовая песочница|qa-local-only|sanastoyhteiso-b2-qa/i.test(html+sw));
 assert(html.includes('firebase-auth.js')&&html.includes('family.js')&&html.includes('v3-sync-release.js'));
 assert(!/['"]\.\/audio\/.*\.mp3/.test(sw),'Audio must not be preloaded in SW');
});
test('Actual production app: personal scope and account switching cannot expose or change existing progress',async()=>{
 const dom=new JSDOM('<body><h1 id="page-title"></h1><p id="page-subtitle"></p><div id="online-status"></div><div id="storage-status"></div><button data-action="audio-study">Audio</button><button data-action="grammar-study">Grammar</button><div id="main-content"></div><div id="toast"></div></body>',{url:'https://sanastoyhteiso.github.io/',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window,d=w.document;w.scrollTo=()=>{};w.Math.random=()=>0.5;
 let owner='first',shared=true;const key=(k)=>owner+'__'+k;
 const privateWord={id:'W_aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',fi:'omateksti vain ensimmäiselle',ru:'личная запись первого',cat:'Oma',catRu:'Личная'};
 const savedScore={T00001:{seen:2,correct:2,wrong:0,learned:true,last:1}};
 w.localStorage.setItem(key('rs_user_words_v1'),JSON.stringify([privateWord]));w.localStorage.setItem(key('rs_scores_v1'),JSON.stringify(savedScore));
 w.RS_FAMILY={get uid(){return owner;},storageKey:key,sharedEnabled:()=>shared,statusText:()=> 'Synthetic',getState:()=>({scores:savedScore,words:{},favorites:{},scope:{value:'all',updatedAt:1}})};
 w.RS_I18N={getLanguage:()=> 'ru',category:(fi,ru)=>ru};w.RS_COMM={subscribedTerms:()=>[],renderUsers:()=>{},renderLibrary:()=>{}};
 load(w);w.eval(fs.readFileSync('app.js','utf8'));
 d.querySelector('[data-action="audio-study"]').click();let dlg=d.querySelector('.rs-audio-dialog');assert(dlg);assert.match(dlg.textContent,/2537 слов в подборке/);
 const scope=dlg.querySelectorAll('select')[1];scope.value='personal';scope.dispatchEvent(new w.Event('change',{bubbles:true}));assert.match(dlg.textContent,/1 слов в подборке/);assert.match(dlg.textContent,/Локальный голос устройства: 1/);
 assert.equal(w.RS_AUDIO_RECORDINGS.entries[privateWord.id],undefined);
 const prevScore=w.localStorage.getItem('first__rs_scores_v1');
 owner='second';w.RS_FAMILY_REFRESH(true);assert(!d.querySelector('.rs-audio-dialog'));assert.equal(w.localStorage.getItem('first__rs_scores_v1'),prevScore);
 d.querySelector('[data-action="audio-study"]').click();dlg=d.querySelector('.rs-audio-dialog');assert.match(dlg.textContent,/2536 слов в подборке/);assert(!dlg.textContent.includes(privateWord.ru));
 dlg.querySelectorAll('select')[1].value='personal';dlg.querySelectorAll('select')[1].dispatchEvent(new w.Event('change',{bubbles:true}));assert.match(dlg.textContent,/0 слов в подборке/);w.RS_AUDIO_STUDY.close();
 shared=false;w.RS_FAMILY_REFRESH(true);d.querySelector('[data-action="audio-study"]').click();assert.match(d.querySelector('.rs-audio-dialog').textContent,/0 слов в подборке/);w.RS_AUDIO_STUDY.close();
 d.body.classList.add('family-locked');d.querySelector('[data-action="audio-study"]').click();assert(!d.querySelector('.rs-audio-dialog'));
 await Promise.resolve();dom.window.close();
});
