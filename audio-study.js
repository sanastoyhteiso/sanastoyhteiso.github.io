/* ES5 audio trainer: exact public recordings, local speech fallback; account-scoped resume only, no grading. */
(function(w,d){
'use strict';
var current=null, previousFocus=null;
var langUI='ru';
var translations={"Аудиообучение": ["Kuunteluharjoitus", "Audio study"], "Наушники: один низкий сигнал — слово, два высоких — перевод. Если звуки недоступны, устройство произнесёт Sana (слово) и Vastaus (ответ).": ["Kuulokkeet: yksi matala merkkiääni tarkoittaa sanaa ja kaksi korkeaa käännöstä. Jos merkkiääni ei toimi, kuulet sanat Sana ja Vastaus.", "Headphones: one low tone means word, two high tones mean translation. If tones are unavailable, you will hear Sana (word) and Vastaus (answer)."], "Записи общих слов воспроизводятся с сайта, личные и новые слова — только локальными голосами устройства. Последовательное обучение может остановиться при блокировке экрана. В дороге настройте тренировку до начала движения.": ["Yleisten sanojen tallenteet toistetaan sivustolta; yksityiset ja uudet sanat vain laitteen paikallisilla äänillä. Harjoitus voi pysähtyä näytön lukituksessa. Tee asetukset ennen ajamista.", "Recordings of public words play from the site; private and new words use on-device voices only. Sequential study may stop when the screen is locked. Set up before driving."], "Выберите тренировку.": ["Valitse harjoitus.", "Select a session."], "Все темы": ["Kaikki aiheet", "All topics"], "Тема": ["Aihe", "Topic"], "Слова": ["Sanat", "Words"], "Все слова": ["Kaikki sanat", "All words"], "Неизученные": ["Oppimattomat", "Not learned"], "Избранное": ["Suosikit", "Favorites"], "Изученные": ["Opitut", "Learned"], "Направление": ["Suunta", "Direction"], "Финский → русский": ["Suomi → venäjä", "Finnish → Russian"], "Русский → финский": ["Venäjä → suomi", "Russian → Finnish"], "Только финский": ["Vain suomi", "Finnish only"], "Режим": ["Tila", "Mode"], "Слушать": ["Kuuntele", "Listen"], "Вспоминать (пауза 5 секунд)": ["Muista (5 s tauko)", "Recall (5 s pause)"], "Начать": ["Aloita", "Start"], "Пауза": ["Tauko", "Pause"], "Продолжить": ["Jatka", "Resume"], "Следующее": ["Seuraava", "Next"], "Повторить": ["Toista", "Repeat"], "Закрыть": ["Sulje", "Close"], "Тренировка завершена.": ["Harjoitus päättyi.", "Session complete."], "Пауза для запоминания…": ["Muistitauko…", "Recall pause…"], "Следующая часть…": ["Seuraava osa…", "Next part…"], "Нажмите «Начать».": ["Paina Aloita.", "Press Start."], "Нет слов в этой подборке.": ["Ei sanoja tässä valinnassa.", "No words in this selection."], "Пауза. Продолжение повторит текущую часть.": ["Tauko. Jatkaminen toistaa nykyisen osan.", "Paused. Resume repeats the current part."], "Пауза. Нажмите «Продолжить».": ["Tauko. Paina Jatka.", "Paused. Press Resume."], "Сайт свёрнут. Вернитесь и нажмите «Продолжить».": ["Sivu on piilotettu. Palaa ja paina Jatka.", "Page hidden. Return and press Resume."], "На этом устройстве озвучивание не поддерживается.": ["Laite ei tue puhesynteesiä.", "Speech synthesis is not supported on this device."], "Нет локального финского голоса. Установите голос FI в настройках устройства и попробуйте снова.": ["Paikallista suomen ääntä ei ole. Asenna se laitteen asetuksissa ja yritä uudelleen.", "No local Finnish voice. Install a Finnish voice in device settings and retry."], "Нет локального русского голоса. Установите голос RU в настройках устройства и попробуйте снова.": ["Paikallista venäjän ääntä ei ole. Asenna se laitteen asetuksissa ja yritä uudelleen.", "No local Russian voice. Install a Russian voice in device settings and retry."], "Локальный голос недоступен. Проверьте голос в настройках устройства.": ["Paikallinen ääni puuttuu. Tarkista laitteen ääniasetukset.", "Local voice unavailable. Check device voice settings."], "Озвучивание остановлено системой. Нажмите «Продолжить».": ["Järjestelmä keskeytti puheen. Paina Jatka.", "Speech stopped by system. Press Resume."], "Не удалось озвучить слово. Проверьте голос и нажмите «Продолжить».": ["Sanan lukeminen epäonnistui. Tarkista ääni ja paina Jatka.", "Could not speak word. Check voice and press Resume."]};
function tr(s){var v=translations[s];return v&&langUI!=='ru'?v[langUI==='fi'?0:1]:s;}
function count(n){return langUI==='fi'?n+' sanaa valinnassa':langUI==='en'?n+' words selected':n+' слов в подборке';}
function pos(i,n){return langUI==='fi'?'Sana '+i+' / '+n:langUI==='en'?'Word '+i+' of '+n:'Слово '+i+' из '+n;}
function speech(lang){return langUI==='fi'?'Puhe: '+(lang==='fi'?'suomi':'venäjä'):langUI==='en'?'Speaking: '+(lang==='fi'?'Finnish':'Russian'):'Озвучивание: '+(lang==='fi'?'финский':'русский');}
function localVoice(voices,lang){
 var i,v,preferred=null;
 for(i=0;i<voices.length;i++){v=voices[i];if(v.localService===true&&String(v.lang).toLowerCase().split(/[-_]/)[0]===lang){if(v.default)return v;if(!preferred)preferred=v;}}
 return preferred;
}
function makeDeck(terms,cat,scope,learned,favorites,personal){
 var a=[],seen={},i,t,id,done;
 for(i=0;i<terms.length;i++){t=terms[i];if(!t||!t.fi||!t.ru)continue;id='$'+t.id;if(seen[id])continue;
 if(cat&&cat!=='*'&&t.cat!==cat&&(!t.examTopics||t.examTopics.indexOf(cat)<0)&&!(w.RS_AUDIO_TOPICS&&w.RS_AUDIO_TOPICS.matches(t,cat)))continue;done=learned?!!learned(t.id):false;
 if(scope==='new'&&done||scope==='learned'&&!done||scope==='favorite'&&!(favorites&&favorites[t.id])||scope==='personal'&&!(personal&&personal[id]))continue;
 seen[id]=true;a.push(t);}
 return a;
}
function makeSteps(term,direction,recall,recallDelay,rate){
 var first=direction==='ru-fi'?'ru':'fi',second=first==='fi'?'ru':'fi';
 var a=[{cue:1},{id:term.id,lang:first,text:term[first],rate:rate}];
 if(direction!=='fi'){a.push({wait:recall?(recallDelay||5000):1000});a.push({cue:2});a.push({id:term.id,lang:second,text:term[second],rate:rate});}
 a.push({wait:1400});return a;
}
function safeAudioPath(path){
 return typeof path==='string'&&/^audio\/[A-Za-z0-9_.\/-]+\.mp3$/i.test(path)&&path.indexOf('//')<0&&!/(^|\/)\.\.?($|\/)/.test(path)?path:null;
}
function recording(step){
 var manifest=w.RS_AUDIO_RECORDINGS||{},entry,voice;
 if(step.cue)return safeAudioPath((manifest.cues||{})[step.cue===1?'one':'two']);
 if(step.id===null||step.id===undefined||!manifest.entries||!Object.prototype.hasOwnProperty.call(manifest.entries,String(step.id)))return null;
 entry=manifest.entries[String(step.id)];voice=entry&&entry[step.lang];
 return voice&&voice.text===step.text?safeAudioPath(voice.url):null;
}
function engine(status,finish){
 var synth=w.speechSynthesis,context=null,timer=null,utterance=null,epoch=0,soundNodes=[],active=false,audio=null;
 function clearTimer(){if(timer!==null){w.clearTimeout(timer);timer=null;}}
 function stopAudio(){if(!audio)return;audio.onended=null;audio.onerror=null;audio.onabort=null;try{audio.pause();audio.removeAttribute('src');audio.load();}catch(e){}}
 function cancel(){epoch++;active=false;clearTimer();stopAudio();if(utterance){utterance.onend=null;utterance.onerror=null;if(synth)synth.cancel();utterance=null;}while(soundNodes.length){try{soundNodes.pop().stop();}catch(e){}}}
 function unlock(){var AC=w.AudioContext||w.webkitAudioContext;if(AC&&!context){try{context=new AC();}catch(e){}}if(context&&context.state==='suspended'&&context.resume){try{var p=context.resume();if(p&&p.catch)p.catch(function(){});}catch(e){}}}
 function voices(){try{return synth?synth.getVoices():[];}catch(e){return [];}}
 function check(direction,deck){
   var vs=voices(),i,j,steps,s,usable=0,firstMissing='';
   for(i=0;i<deck.length;i++){steps=makeSteps(deck[i],direction,false,1000,1);for(j=0;j<steps.length;j++){s=steps[j];if(!s.lang)continue;if(recording(s)&&typeof w.Audio==='function'){usable++;continue;}
   if(synth&&w.SpeechSynthesisUtterance&&localVoice(vs,s.lang)){usable++;continue;}
   if(!firstMissing)firstMissing=s.lang==='fi'?'Нет локального финского голоса. Установите голос FI в настройках устройства и попробуйте снова.':'Нет локального русского голоса. Установите голос RU в настройках устройства и попробуйте снова.';}}
   return usable?'':firstMissing;
 }
 function play(step,next,error){cancel();active=true;var id=epoch;
 function valid(){return id===epoch&&active;}
 function done(){if(!valid())return;active=false;clearTimer();stopAudio();utterance=null;next();}
 function fail(msg){if(!valid())return;cancel();error(msg);}
 function speak(s){
   if(!valid())return;
   var voice=localVoice(voices(),s.lang);if(!voice||!synth||!w.SpeechSynthesisUtterance){fail('Локальный голос недоступен. Проверьте голос в настройках устройства.');return;}
   try{utterance=new w.SpeechSynthesisUtterance(s.text);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=s.rate||1;utterance.onend=done;utterance.onerror=function(){fail('Озвучивание остановлено системой. Нажмите «Продолжить».');};timer=w.setTimeout(function(){fail('Озвучивание не ответило. Нажмите «Продолжить».');},Math.max(20000,Math.min(90000,s.text.length*350)));synth.speak(utterance);}catch(e){fail('Не удалось озвучить слово. Проверьте голос и нажмите «Продолжить».');}
 }
 function fallback(){
   if(!valid())return;clearTimer();stopAudio();
   if(step.cue){
     if(context&&context.state==='running'){
       try{var n=step.cue,i,o,g,base=context.currentTime+.03;
       for(i=0;i<n;i++){o=context.createOscillator();g=context.createGain();o.type='sine';o.frequency.value=n===1?440:660;o.connect(g);g.connect(context.destination);g.gain.setValueAtTime(0,base+i*.18);g.gain.linearRampToValueAtTime(.08,base+i*.18+.02);g.gain.linearRampToValueAtTime(0,base+i*.18+.13);o.start(base+i*.18);o.stop(base+i*.18+.14);soundNodes.push(o);}
       timer=w.setTimeout(done,n===1?260:450);return;
       }catch(e){}
     }
     speak({lang:'fi',text:step.cue===1?'Sana':'Vastaus'});return;
   }
   speak(step);
 }
 if(step.wait){timer=w.setTimeout(done,step.wait);return;}
 var url=recording(step);
 if(url&&typeof w.Audio==='function'){
   try{
     if(!audio)audio=new w.Audio();
     var fellBack=false;
     function audioFail(){if(fellBack||!valid())return;fellBack=true;fallback();}
     audio.preload='auto';audio.src=url;audio.playbackRate=step.cue?1:(step.rate||1);
     audio.onended=done;audio.onerror=audioFail;audio.onabort=audioFail;
     timer=w.setTimeout(audioFail,step.cue?10000:Math.max(20000,Math.min(90000,(step.text||'').length*500)));
     var promise=audio.play();if(promise&&promise.catch)promise.catch(audioFail);return;
   }catch(e){fallback();return;}
 }
 fallback();
 }
 return {cancel:cancel,unlock:unlock,check:check,play:play,dispose:function(){cancel();if(context&&context.close){try{var p=context.close();if(p&&p.catch)p.catch(function(){});}catch(e){}}context=null;audio=null;}};
}
function el(tag,txt){var e=d.createElement(tag);if(txt!==undefined)e.textContent=tr(txt);return e;}
function select(label,opts,where){var l=el('label',label),s=el('select'),i,o;l.appendChild(s);for(i=0;i<opts.length;i++){o=el('option',opts[i][1]);o.value=opts[i][0];s.appendChild(o);}where.appendChild(l);return s;}
function btn(text,fn,where){var b=el('button',text);b.type='button';b.addEventListener('click',fn);where.appendChild(b);return b;}
translations['🎵 MP3 для прослушивания']=['🎵 MP3-kuuntelu','🎵 MP3 listening'];
translations['Скорость речи']=['Puheen nopeus','Speech speed'];
translations['Медленно (0,75×)']=['Hidas (0,75×)','Slow (0.75×)'];
translations['Обычная (1×)']=['Normaali (1×)','Normal (1×)'];
translations['Быстрее (1,15×)']=['Nopea (1,15×)','Faster (1.15×)'];
translations['Пауза ответа']=['Vastaustauko','Recall delay'];
translations['3 секунды']=['3 sekuntia','3 seconds'];
translations['5 секунд']=['5 sekuntia','5 seconds'];
translations['8 секунд']=['8 sekuntia','8 seconds'];
translations['10 секунд']=['10 sekuntia','10 seconds'];
translations['Вспоминать (с паузой)']=['Muista (tauolla)','Recall (with pause)'];
translations['Продолжить с места остановки']=['Jatka viime kohdasta','Resume saved session'];
translations['Есть сохранённая тренировка.']=['Tallennettu harjoitus on saatavilla.','A saved session is available.'];
translations['Сохранённая подборка изменилась. Начните заново.']=['Tallennettu sanavalinta muuttui. Aloita alusta.','Saved selection changed. Start again.'];
translations['Озвучивание не ответило. Нажмите «Продолжить».']=['Puhe ei vastannut. Paina Jatka.','Speech stopped responding. Press Resume.'];
translations['Длинные аудиодорожки']=['Pitkät ääniraidat','Long audio tracks'];
translations['Обычные MP3 можно скачать и слушать в музыкальном плеере. Воспроизведение при заблокированном экране зависит от устройства и плеера; здесь оно не проверено. Дорожки содержат только общие слова и не учитывают персональные фильтры.']=['MP3-tiedostot voi ladata ja kuunnella musiikkisoittimessa. Toisto lukitulla näytöllä riippuu laitteesta ja soittimesta; sitä ei ole testattu tässä. Raidat sisältävät vain yleisiä sanoja eivätkä henkilökohtaisia valintoja.','Download the MP3s and listen in a music player. Lock-screen playback depends on device/player and has not been tested here. These tracks contain public words only and ignore personal filters.'];
translations['Подборка']=['Sanavalikoima','Collection'];
translations['Дорожка']=['Ääniraita','Track'];
translations['Скачать MP3']=['Lataa MP3','Download MP3'];
translations["Записи можно загрузить заранее. Личные слова остаются на локальном голосе устройства."]=["Tallenteet voi ladata etukäteen. Omat sanat käyttävät laitteen ääntä.", "Recordings can be downloaded in advance. Personal words use device speech."];
translations["Скачать выбранные слова"]=["Lataa valitut sanat", "Download selected words"];
translations["Нет готовых записей для скачивания."]=["Ei ladattavia tallenteita.", "No recordings available."];
translations["ошибок"]=["virhettä", "errors"];
translations["Не все записи загружены."]=["Kaikkia tallenteita ei ladattu.", "Some recordings did not download."];
translations["Выбранные записи загружены."]=["Valitut tallenteet ladattu.", "Selected recordings downloaded."];
translations["Личный голос:"]=["Paikallinen ääni:", "Device voice:"];
translations["Не удалось сохранить аудио на устройстве."]=["Tallennus laitteeseen epäonnistui.", "Unable to save audio on device."];
translations['Предыдущее']=['Edellinen','Previous'];
translations['Настройки']=['Asetukset','Settings'];
translations['Скрыть настройки']=['Piilota asetukset','Hide settings'];
translations['Слово']=['Sana','Word'];
translations['Перевод']=['Käännös','Translation'];
translations['Финский']=['Suomi','Finnish'];
translations['Русский']=['Venäjä','Russian'];
translations['Экзамен: анатомия и физиология']=['Koe: anatomia ja fysiologia','Exam: anatomy and physiology'];
translations['Вернуться к слову']=['Palaa sanaan','Go back to word'];
translations['Просмотр предыдущих слов']=['Aiemmat sanat','Review previous words'];
translations['Сейчас прозвучит слово']=['Seuraavaksi kuulet sanan','The next word is about to play'];
translations['Общие тематические подборки']=['Yleiset aihekokonaisuudet','General themed collections'];
translations['Медицинский финский по уровню']=['Terveydenhuollon suomi tasoittain','Medical Finnish by level'];
translations['Личные темы']=['Omat aiheet','Personal topics'];
translations['Личный словарь']=['Oma sanasto','Personal vocabulary'];
translations['Готовые записи']=['Valmiit tallenteet','Recorded audio'];
translations['Локальный голос устройства']=['Laitteen paikallinen ääni','On-device voice'];
translations['Записи общих слов воспроизводятся с сайта, личные и новые слова — только локальными голосами устройства. Последовательное обучение может остановиться при блокировке экрана. В дороге настройте тренировку до начала движения.']=['Yleisten sanojen tallenteet toistetaan sivustolta; yksityiset ja uudet sanat vain paikallisilla äänillä. Harjoitus voi pysähtyä näytön lukituksessa. Tee asetukset ennen ajamista.','Public words use recordings; private and new words use on-device speech only. Sequential playback may stop when the screen is locked. Set up before driving.'];
function addOptGroup(selectNode,label,items,seen){
 if(!items.length)return;
 var g=el('optgroup');g.label=tr(label);g.setAttribute('label',g.label);selectNode.appendChild(g);
 for(var i=0;i<items.length;i++){var o=el('option',items[i][1]);o.value=items[i][0];g.appendChild(o);seen['$'+o.value]=true;}
}
function examLabel(topic){
 var en={EXAM01:'Human body, cells and tissues',EXAM02:'Skin',EXAM03:'Bones and muscles',EXAM04:'Blood and immune system',EXAM05:'Circulation',EXAM06:'Respiration',EXAM07:'Digestion',EXAM08:'Urinary system',EXAM09:'Hormonal regulation',EXAM10:'Nervous system and senses'};
 if(langUI==='fi')return topic.fi;
 if(langUI==='en')return en[topic.id]||topic.fi;
 return topic.ru+' · '+topic.fi;
}
function examGroup(terms,topics,selectNode,opts){
 var allowed={},i,j,group=null,o;
 for(i=0;i<terms.length;i++)for(j=0;j<(terms[i].examTopics||[]).length;j++){var k='$'+terms[i].examTopics[j];allowed[k]=(allowed[k]||0)+1;}
 for(i=0;i<topics.length;i++){
   var t=topics[i];if(!allowed['$'+t.id]||(w.RS_AUDIO_TOPICS&&allowed['$'+t.id]<10))continue;
   if(!group){group=el('optgroup');group.label=tr('Экзамен: анатомия и физиология');group.setAttribute('label',group.label);selectNode.appendChild(group);}
   o=el('option',examLabel(t)+(w.RS_AUDIO_TOPICS?' ('+allowed['$'+t.id]+')':''));o.value=t.id;group.appendChild(o);opts['$'+t.id]=true;
 }
}
function open(config){
 close();config=config||{};if(config.isActive&&!config.isActive())return false;langUI=String(config.locale||'ru').toLowerCase().split(/[-_]/)[0];if(langUI!=='fi'&&langUI!=='en')langUI='ru';var terms=(config.terms||[]).slice(),deck=[],index=0,steps=[],part=0,running=false,started=false,sessionShown=false,configurationOpen=true,furthest=0;
 previousFocus=d.activeElement;var overlay=el('div'),dialog=el('section'),title=el('h2','Аудиообучение'),note=el('p','Наушники: один низкий сигнал — слово, два высоких — перевод. Если звуки недоступны, устройство произнесёт Sana (слово) и Vastaus (ответ).'),warning=el('p','Записи общих слов воспроизводятся с сайта, личные и новые слова — только локальными голосами устройства. Последовательное обучение может остановиться при блокировке экрана. В дороге настройте тренировку до начала движения.'),form=el('div'),controls=el('div'),counter=el('p',''),status=el('p','Выберите тренировку.'),closeButton;
 overlay.className='rs-audio-overlay';dialog.className='rs-audio-dialog';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');title.id='rs-audio-title';dialog.setAttribute('aria-labelledby',title.id);form.className='rs-audio-options';controls.className='rs-audio-controls';status.setAttribute('role','status');status.setAttribute('aria-live','polite');warning.className='rs-audio-warning';counter.className='rs-audio-counter';
 var settings=el('div'),card=el('section'),cardMeta=el('div'),cardWord=el('div'),cardOther=el('div'),seekBox=el('div'),seekLabel=el('label','Просмотр предыдущих слов'),seek=el('input');
 settings.className='rs-audio-settings';settings.appendChild(note);settings.appendChild(warning);settings.appendChild(form);
 card.className='rs-audio-word-card';card.hidden=true;cardMeta.className='rs-audio-word-meta';cardWord.className='rs-audio-word-text';cardOther.className='rs-audio-word-other';cardOther.hidden=true;
 card.appendChild(cardMeta);card.appendChild(cardWord);card.appendChild(cardOther);
 seekBox.className='rs-audio-seek';seekBox.hidden=true;seek.id='rs-audio-seek';seek.type='range';seek.min='1';seek.max='1';seek.step='1';seek.value='1';seek.disabled=true;seekLabel.setAttribute('for',seek.id);seek.setAttribute('aria-label',tr('Вернуться к слову'));seekBox.appendChild(seekLabel);seekBox.appendChild(seek);
 dialog.appendChild(title);dialog.appendChild(counter);dialog.appendChild(card);dialog.appendChild(status);dialog.appendChild(controls);dialog.appendChild(seekBox);dialog.appendChild(settings);overlay.appendChild(dialog);d.body.appendChild(overlay);
 var cats=[['*','Все темы']],seen={},i,t,j,exam,topicIndex=w.RS_AUDIO_TOPICS,personal={},own=config.personalIds||[],otherRaw={},generalGroups=[],levelGroups=[],personalGroups=[];
 for(i=0;i<own.length;i++)personal['$'+own[i]]=true;
 for(i=0;i<terms.length;i++){
   t=terms[i];if(!t.cat||otherRaw['$'+t.cat])continue;otherRaw['$'+t.cat]=true;
   var label=langUI==='fi'?t.cat.replace(/Savonia\s+B2:/gi,'B2:'):langUI==='en'?(t.catEn||t.cat).replace(/Savonia\s+B2:/gi,'B2:'):(t.catRu||t.cat);
   if(!topicIndex){seen['$'+t.cat]=true;cats.push([t.cat,label]);}
   else if(topicIndex.map(t.cat)===t.cat){
      var allInRaw=makeDeck(terms,t.cat,'all',null,null),n=allInRaw.length;
      // The public taxonomy covers every known public record. Do retain genuine private custom topics.
      if(allInRaw.some(function(x){return personal['$'+x.id];}))personalGroups.push([t.cat,label+' ('+n+')']);
      else if(n>=10&&!(allInRaw.every(function(x){return /^M[0-9]{5}$/.test(String(x.id));})))generalGroups.push([t.cat,label+' ('+n+')']);
   }
 }
 if(topicIndex){for(i=0;i<topicIndex.groups.length;i++){var g=topicIndex.groups[i],total=makeDeck(terms,g.id,'all',null,null).length;if(total<10)continue;var item=[g.id,topicIndex.label(g,langUI)+' ('+total+')'];if(g.id.indexOf('TOPIC-LEVEL-')===0)levelGroups.push(item);else generalGroups.push(item);}}
 var category=select('Тема',[cats[0]],form),scope=select('Слова',[['all','Все слова'],['new','Неизученные'],['favorite','Избранное'],['learned','Изученные'],['personal','Личный словарь']],form),direction=select('Направление',[['fi-ru','Финский → русский'],['ru-fi','Русский → финский'],['fi','Только финский']],form),mode=select('Режим',[['passive','Слушать'],['recall','Вспоминать (с паузой)']],form),rate=select('Скорость речи',[['0.75','Медленно (0,75×)'],['1','Обычная (1×)'],['1.15','Быстрее (1,15×)']],form),delay=select('Пауза ответа',[['3000','3 секунды'],['5000','5 секунд'],['8000','8 секунд'],['10000','10 секунд']],form);rate.value='1';delay.value='5000';
 examGroup(terms,config.examTopics||(w.RS_DATA&&w.RS_DATA.examTopics)||[],category,seen);
 for(i=1;i<cats.length;i++){var catOption=el('option',cats[i][1]);catOption.value=cats[i][0];category.appendChild(catOption);}
 addOptGroup(category,'Медицинский финский по уровню',levelGroups,seen);
 addOptGroup(category,'Общие тематические подборки',generalGroups,seen);
 addOptGroup(category,'Личные темы',personalGroups,seen);
 var initial=config.initialCategory;if(topicIndex&&!seen['$'+initial])initial=topicIndex.map(initial);
 if(initial&&seen['$'+initial])category.value=initial;
 var coverage=el('p','');coverage.className='rs-audio-coverage';settings.appendChild(coverage);
 var E=engine(),startButton,pauseButton,skipButton,previousButton,repeatButton,resumeButton,settingsButton,storage=config.storage,record=null,storageKey='audioStudyResumeV1',lastSaved=-1;
 function readRecord(){if(!storage||typeof storage.get!=='function')return null;try{var r=storage.get(storageKey);if(typeof r==='string')r=JSON.parse(r);return r&&r.v===1&&Array.isArray(r.ids)&&typeof r.index==='number'?r:null;}catch(e){return null;}}
 function valid(value,options){for(var n=0;n<options.length;n++)if(options[n].value===value)return true;return false;}
 function restoreOptions(r){if(!r)return;if(valid(r.scope,scope.options||scope.children))scope.value=r.scope;if(valid(r.direction,direction.options||direction.children))direction.value=r.direction;if(valid(r.mode,mode.options||mode.children))mode.value=r.mode;if(valid(r.rate,rate.options||rate.children))rate.value=r.rate;if(valid(r.delay,delay.options||delay.children))delay.value=r.delay;if(!config.initialCategory||config.initialCategory==='*'||config.initialCategory===r.cat){if(valid(r.cat,category.options||category.children))category.value=r.cat;else if(topicIndex&&valid(topicIndex.map(r.cat),category.options||category.children))category.value=topicIndex.map(r.cat);}}
 function optionsMatch(r){return !!r&&r.cat===category.value&&r.scope===scope.value&&r.direction===direction.value&&r.mode===mode.value&&r.rate===rate.value&&r.delay===delay.value;}
 function selectedDeck(){return makeDeck(terms,category.value,scope.value,config.learned,config.favorites,personal);}
 function resumeMatches(a){if(!optionsMatch(record)||record.index<0||record.index>=a.length||Math.floor(record.index)!==record.index||record.ids.length!==a.length)return false;for(var n=0;n<a.length;n++)if(String(a[n].id)!==record.ids[n])return false;return true;}
 function saveProgress(force){if(!storage||typeof storage.set!=='function'||!deck.length||(config.isActive&&!config.isActive())||(!force&&lastSaved===index))return;var ids=[],n;for(n=0;n<deck.length;n++){if(deck[n].id===undefined||deck[n].id===null)return;ids.push(String(deck[n].id));}var next={v:1,cat:category.value,scope:scope.value,direction:direction.value,mode:mode.value,rate:rate.value,delay:delay.value,ids:ids,index:index};try{storage.set(storageKey,JSON.stringify(next));record=next;lastSaved=index;}catch(e){}}
 record=readRecord();restoreOptions(record);
 function message(m){status.textContent=tr(m);}
 function paint(step,review){
   if(!step||!step.lang)return;
   var first=direction.value==='ru-fi'?'ru':'fi',other=step.lang==='fi'?'ru':'fi',term=deck[Math.min(index,deck.length-1)];
   card.className='rs-audio-word-card rs-audio-word-'+step.lang;
   cardMeta.textContent=tr(step.lang===first?'Слово':'Перевод')+' · '+tr(step.lang==='fi'?'Финский':'Русский');
   cardWord.textContent=step.text;cardWord.setAttribute('lang',step.lang);
   cardOther.hidden=direction.value==='fi'||(!review&&step.lang===first)||!term;
   cardOther.textContent=cardOther.hidden?'':term[other];cardOther.setAttribute('lang',other);
 }
 function firstCard(review){
   if(!deck.length||index>=deck.length)return;
   var first=direction.value==='ru-fi'?'ru':'fi';paint({lang:first,text:deck[index][first]},review);
 }
 function controlsState(){
   startButton.disabled=running;startButton.hidden=sessionShown&&!configurationOpen;resumeButton.hidden=sessionShown&&!configurationOpen;
   pauseButton.disabled=!started||index>=deck.length;pauseButton.textContent=tr(running?'Пауза':'Продолжить');
   previousButton.disabled=!sessionShown||index<=0;skipButton.disabled=!started||index>=deck.length;repeatButton.disabled=!started||index>=deck.length;
   pauseButton.hidden=previousButton.hidden=skipButton.hidden=repeatButton.hidden=!sessionShown;
   settingsButton.hidden=!sessionShown;settingsButton.textContent=tr(configurationOpen?'Скрыть настройки':'Настройки');
   category.disabled=running;scope.disabled=running;direction.disabled=running;mode.disabled=running;rate.disabled=running;delay.disabled=running||mode.value!=='recall';resumeButton.disabled=running||started||!resumeMatches(selectedDeck());
   card.hidden=!sessionShown;seekBox.hidden=!sessionShown;settings.hidden=sessionShown&&!configurationOpen;
   seek.max=String(Math.max(1,Math.min(deck.length,furthest+1)));seek.value=String(Math.max(1,Math.min(deck.length,index+1)));seek.disabled=!sessionShown||furthest<1;
   seek.setAttribute('aria-valuetext',pos(Number(seek.value),deck.length));
   dialog.className='rs-audio-dialog'+(sessionShown?' rs-audio-session':'')+(configurationOpen?' rs-audio-settings-open':'');
 }
 function showSession(){sessionShown=true;configurationOpen=false;cardWord.textContent='';cardOther.hidden=true;cardOther.textContent='';cardMeta.textContent=tr('Сейчас прозвучит слово');}
 function preview(){
   var a=selectedDeck(),n=0;counter.textContent=count(a.length);
   for(var z=0;z<a.length;z++){var t=a[z];if(recording({id:t.id,lang:'fi',text:t.fi})&&(direction.value==='fi'||recording({id:t.id,lang:'ru',text:t.ru})))n++;}
   coverage.textContent=tr('Готовые записи')+': '+n+' · '+tr('Локальный голос устройства')+': '+(a.length-n);
   if(resumeMatches(a))message('Есть сохранённая тренировка.');
 }
 function error(msg){running=false;controlsState();message(msg);}
 function advance(){if(config.isActive&&!config.isActive()){close();return;}if(!running)return;saveProgress(false);if(index>=deck.length){running=false;started=false;controlsState();message('Тренировка завершена.');return;}counter.textContent=pos(index+1,deck.length);furthest=Math.max(furthest,index);controlsState(); if(part>=steps.length){index++;part=0;steps=index<deck.length?makeSteps(deck[index],direction.value,mode.value==='recall',Number(delay.value),Number(rate.value)):[];advance();return;}
 var p=steps[part];if(p.lang)paint(p,false);else if(p.cue===1){cardWord.textContent='';cardOther.hidden=true;cardMeta.textContent=tr('Сейчас прозвучит слово');}message(p.lang?speech(p.lang):p.wait?'Пауза для запоминания…':'Следующая часть…');E.play(p,function(){part++;advance();},error);}
 function stop(){E.cancel();running=false;controlsState();}
 function setup(){E.cancel();running=false;started=false;sessionShown=false;configurationOpen=true;furthest=0;index=0;part=0;steps=[];lastSaved=-1;controlsState();message('Нажмите «Начать».');preview();}
 function start(){if(config.isActive&&!config.isActive()){close();return;}stopLong();E.unlock();deck=selectedDeck();var err=E.check(direction.value,deck);if(err){message(err);return;}if(!deck.length){message('Нет слов в этой подборке.');return;}index=0;furthest=0;part=0;started=true;running=true;showSession();lastSaved=-1;steps=makeSteps(deck[0],direction.value,mode.value==='recall',Number(delay.value),Number(rate.value));controlsState();pauseButton.focus();advance();}
 function resumeSaved(){if(config.isActive&&!config.isActive()){close();return;}var a=selectedDeck();if(!resumeMatches(a)){controlsState();message('Сохранённая подборка изменилась. Начните заново.');return;}stopLong();E.unlock();var err=E.check(direction.value,a.slice(record.index));if(err){message(err);return;}deck=a;index=record.index;furthest=index;part=0;started=true;running=true;showSession();lastSaved=-1;steps=makeSteps(deck[index],direction.value,mode.value==='recall',Number(delay.value),Number(rate.value));controlsState();pauseButton.focus();advance();}
 function pause(){if(config.isActive&&!config.isActive()){close();return;}if(running){stop();if(!cardWord.textContent)firstCard(false);message('Пауза. Продолжение повторит текущую часть.');return;}stopLong();E.unlock();var err=E.check(direction.value,deck.slice(index));if(err){message(err);return;}running=true;controlsState();advance();}
 function move(delta,forcePause){
   if(config.isActive&&!config.isActive()){close();return;}if(!sessionShown||!deck.length)return;
   var was=running&&!forcePause;E.cancel();index=Math.max(0,Math.min(deck.length,index+delta));saveProgress(false);part=0;
   steps=index<deck.length?makeSteps(deck[index],direction.value,mode.value==='recall',Number(delay.value),Number(rate.value)):[];
   if(index>=deck.length){running=false;started=false;message('Тренировка завершена.');}
   else{started=true;furthest=Math.max(furthest,index);counter.textContent=pos(index+1,deck.length);if(was){running=true;advance();}else{running=false;firstCard(true);message('Пауза. Нажмите «Продолжить».');}}
   controlsState();
 }
 seek.addEventListener('change',function(){var n=Number(seek.value)-1;if(isFinite(n)&&Math.floor(n)===n&&n>=0&&n<=furthest)move(n-index,true);});
 function toggleSettings(){if(config.isActive&&!config.isActive()){close();return;}if(running){stop();if(!cardWord.textContent)firstCard(false);message('Пауза. Нажмите «Продолжить».');}configurationOpen=!configurationOpen;controlsState();}
 startButton=btn('Начать',start,controls);startButton.className='rs-audio-primary';resumeButton=btn('Продолжить с места остановки',resumeSaved,controls);pauseButton=btn('Пауза',pause,controls);pauseButton.className='rs-audio-primary';previousButton=btn('Предыдущее',function(){move(-1);},controls);repeatButton=btn('Повторить',function(){move(0);},controls);skipButton=btn('Следующее',function(){move(1);},controls);settingsButton=btn('Настройки',toggleSettings,controls);settingsButton.className='rs-audio-secondary';closeButton=btn('Закрыть',close,controls);closeButton.className='rs-audio-secondary';
 var downloadsActive=true;
 function addOfflineButton(){
   if(!w.caches||typeof w.fetch!=='function'||typeof w.Promise!=='function')return;
   var box=el('section'),info=el('p','Записи можно загрузить заранее. Личные слова остаются на локальном голосе устройства.'),progress=el('p',''),button=btn('Скачать выбранные слова',download,box);
   progress.setAttribute('role','status');box.className='rs-audio-offline';box.appendChild(info);box.appendChild(progress);settings.appendChild(box);
   function download(){
     var selected=selectedDeck(),list=[],seen={},missing=0;
     function add(url){if(url&&!seen[url]){seen[url]=true;list.push(url);}}
     add(recording({cue:1}));add(recording({cue:2}));
     for(var i=0;i<selected.length;i++){var t=selected[i];for(var j=0;j<2;j++){var lang=j?'ru':'fi';var url=recording({id:t.id,text:t[lang],lang:lang});if(url)add(url);else missing++;}}
     if(!list.length){progress.textContent=tr('Нет готовых записей для скачивания.');return;}
     button.disabled=true;var next=0,done=0,errors=0;
     function alive(){return downloadsActive&&(!config.isActive||config.isActive());}
     function show(){if(alive())progress.textContent=done+' / '+list.length+' MP3'+(errors?' · '+errors+' '+tr('ошибок'):'');}
     function worker(cache){if(!alive()||next>=list.length)return w.Promise.resolve();var url=list[next++];return cache.match(url).then(function(hit){if(hit)return;return w.fetch(url,{credentials:'same-origin'}).then(function(r){if(!alive())return;if(!r.ok||r.status!==200||!/audio\/|application\/octet-stream/i.test(r.headers.get('Content-Type')||''))throw Error('audio not available');return cache.put(url,r);});}).catch(function(){errors++;}).then(function(){done++;show();return worker(cache);});}
     show();w.caches.open('sanasto-recorded-words-v1').then(function(cache){return w.Promise.all([worker(cache),worker(cache),worker(cache),worker(cache)]);}).then(function(){if(alive()){progress.textContent=errors?tr('Не все записи загружены.')+' '+(done-errors)+' / '+list.length:tr('Выбранные записи загружены.')+' '+list.length+' MP3';if(missing)progress.textContent+=' · '+tr('Личный голос:')+' '+missing;button.disabled=false;}}).catch(function(){if(alive()){progress.textContent=tr('Не удалось сохранить аудио на устройстве.');button.disabled=false;}});
   }
 }
 addOfflineButton();
 var longAudio=null,longSelect=null,longDownload=null;
 function stopLong(){if(longAudio){try{longAudio.pause();}catch(e){}}}
 function addLongPanel(){
   if(config.allowPublicTracks===false)return;
   var preferred=-1;var groups=(w.RS_AUDIO_TRACKS||{}).groups||[],i,j,g,t,tracks=[],opts=[],panel,selectGroup,selected;
   for(i=0;i<groups.length;i++){
     g=groups[i];if(!g||!g.tracks)continue;
     var good=[];
     for(j=0;j<g.tracks.length;j++){t=g.tracks[j];if(t&&safeAudioPath(t.url))good.push(t);}
     if(good.length){if(g.id===config.initialTrackGroup)preferred=tracks.length;opts.push([String(tracks.length),langUI==='ru'?(g.ru||g.fi):langUI==='en'?(g.en||g.fi||g.ru):(g.fi||g.ru)]);tracks.push(good);}
   }
   if(!tracks.length)return;
   panel=el('section');panel.className='rs-audio-long';panel.appendChild(el('h3','Длинные аудиодорожки'));
   var jump=el('button','🎵 MP3 для прослушивания');jump.type='button';jump.className='rs-audio-jump';jump.addEventListener('click',function(){panel.scrollIntoView({block:'start'});});settings.insertBefore(jump,form);
   panel.appendChild(el('p','Обычные MP3 можно скачать и слушать в музыкальном плеере. Воспроизведение при заблокированном экране зависит от устройства и плеера; здесь оно не проверено. Дорожки содержат только общие слова и не учитывают персональные фильтры.'));
   selectGroup=select('Подборка',opts,panel);
   longSelect=select('Дорожка',[],panel);
   longAudio=el('audio');longAudio.controls=true;longAudio.preload='none';longAudio.setAttribute('aria-label',tr('Дорожка'));panel.appendChild(longAudio);
   longDownload=el('a','Скачать MP3');longDownload.className='rs-audio-download';longDownload.setAttribute('download','');panel.appendChild(longDownload);
   function trackChange(){
     stopLong();selected=tracks[Number(selectGroup.value)][Number(longSelect.value)];
     if(!selected)return;longAudio.src=selected.url;longDownload.href=selected.url;
   }
   function groupChange(){
     while(longSelect.firstChild)longSelect.removeChild(longSelect.firstChild);
     var a=tracks[Number(selectGroup.value)],n,o,label;
     if(!a)return;
     for(n=0;n<a.length;n++){label=typeof a[n].title==='object'?(a[n].title[langUI]||a[n].title.ru||a[n].title.fi):a[n].title; if(!label)label=a[n].direction||String(n+1);if(a[n].count)label+=' · '+a[n].count;if(a[n].seconds)label+=' · '+Math.round(a[n].seconds/60)+' min';o=el('option',label);o.value=String(n);longSelect.appendChild(o);}
     longSelect.value='0';trackChange();
   }
   selectGroup.addEventListener('change',groupChange);longSelect.addEventListener('change',trackChange);
   longAudio.addEventListener('play',function(){if(config.isActive&&!config.isActive()){close();return;}if(running){stop();message('Пауза. Нажмите «Продолжить».');}});
   settings.appendChild(panel);if(preferred>=0)selectGroup.value=String(preferred);groupChange();
 }
 addLongPanel();
 [category,scope,direction,mode,rate,delay].forEach(function(s){s.addEventListener('change',function(){if(s===scope&&scope.value==='personal')category.value='*';setup();});});
 function keys(e){if(e.key==='Escape'||e.keyCode===27){e.preventDefault();close();}if(e.key==='Tab'||e.keyCode===9){var a=dialog.querySelectorAll('button:not([disabled]):not([hidden]), select:not([disabled]), input:not([disabled]), audio[controls], a[href]'),visible=[],i;for(i=0;i<a.length;i++){if(a[i].offsetWidth||a[i].offsetHeight)visible.push(a[i]);}var first=visible[0],last=visible[visible.length-1];if(!first)return;if(e.shiftKey&&d.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&d.activeElement===last){e.preventDefault();first.focus();}}}
 function hide(){close();}
 function hidden(){if(d.hidden&&running){stop();message('Сайт свёрнут. Вернитесь и нажмите «Продолжить».');}}
 d.addEventListener('keydown',keys);d.addEventListener('visibilitychange',hidden);w.addEventListener('pagehide',hide);
 current={destroy:function(){downloadsActive=false;stopLong();if(longAudio){try{longAudio.removeAttribute('src');longAudio.load();}catch(e){}longAudio=null;}E.dispose();d.removeEventListener('keydown',keys);d.removeEventListener('visibilitychange',hidden);w.removeEventListener('pagehide',hide);if(overlay.parentNode)overlay.parentNode.removeChild(overlay);terms=[];deck=[];steps=[];config={};}};
 controlsState();preview();category.focus();
}
function close(){if(current){current.destroy();current=null;if(previousFocus&&previousFocus.focus){try{previousFocus.focus();}catch(e){}}previousFocus=null;}}
w.RS_AUDIO_STUDY={open:open,close:close,_test:{localVoice:localVoice,makeDeck:makeDeck,makeSteps:makeSteps,safeAudioPath:safeAudioPath,recording:recording}};
})(window,document);
