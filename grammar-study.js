/* Finnish/Russian practical grammar study — ES5, no network or new dependencies. */
(function(root) {
'use strict';
var lessons = [];
function q(prompt, answer, choices, why, fi, ru) { return {prompt:prompt,answer:answer,choices:choices,why:why,fi:fi,ru:ru}; }
function lesson(id,level,fi,ru,ruleFi,ruleRu,questions) { lessons.push({id:id,level:level,fi:fi,ru:ru,ruleFi:ruleFi,ruleRu:ruleRu,questions:questions}); }
lesson('a1-present','A1','Persoonamuodot','Настоящее время',
'Verbi taipuu persoonassa: minä olen, sinä olet, hän on, me olemme, te olette, he ovat.',
'Глагол согласуется с лицом: minä olen (я есть), sinä olet, hän on, me olemme, te olette, he ovat.',[
q('Minä ___ töissä.','olen',['olen','on','olet'],'С minä употребляем olen.','Minä olen töissä.','Я на работе.'),
q('He ___ asiakkaita.','ovat',['on','ovat','olemme'],'He — они; форма olla: ovat.','He ovat asiakkaita.','Они — клиенты.'),
q('Me ___ potilasta. (auttaa)','autamme',null,'Мы: autamme, глагол auttaa.','Me autamme potilasta.','Мы помогаем пациенту.')
]);
lesson('a1-negation','A1','Kielteinen lause','Отрицание',
'Kieltosana taipuu: en, et, ei, emme, ette, eivät. Pääverbi: en puhu, hän ei puhu.',
'Отрицательный глагол меняется по лицам: en, et, ei, emme, ette, eivät; основной глагол принимает отрицательную форму.',[
q('Minä ___ puhu ruotsia.','en',['ei','en','emme'],'Minä → en.','Minä en puhu ruotsia.','Я не говорю по-шведски.'),
q('Hän ei ___ tänään. (tulla)','tule',null,'После ei — tule, а не tulee.','Hän ei tule tänään.','Он/она не придёт сегодня.'),
q('Me ___ tiedä.','emme',['ette','emme','eivät'],'Me → emme.','Me emme tiedä.','Мы не знаем.')
]);
lesson('a1-question','A1','Kysymyslause','Вопрос',
'Kyllä/ei-kysymyksessä -ko/-kö liitetään kysyttävään sanaan: Onko? Tuletko? Kysymyssana: missä, mitä, milloin.',
'В общем вопросе частица -ko/-kö присоединяется к спрашиваемому слову; в специальном вопросе используется вопросительное слово.',[
q('___ sinulla kuumetta?','Onko',['Oletko','Onko','On'],'Onko sinulla — вопрос о наличии.','Onko sinulla kuumetta?','У вас температура?'),
q('___ lääkäri tulee? (Когда?)','Milloin',null,'Milloin означает «когда».','Milloin lääkäri tulee?','Когда придёт врач?'),
q('___ kassalle? (tulla, te)','Tuletteko',['Tuletteko','Tuletko','Tuleeko'],'Tulette — форма te; -ko — вопрос.','Tuletteko kassalle?','Вы подойдёте к кассе?')
]);
lesson('a1-location','A1','Paikallissijat','Местные падежи',
'Missä: kaupassa, töissä; mihin: kauppaan, töihin; mistä: kaupasta, töistä. Muoto on opittava sanan yhteydessä.',
'Где? kaupassa / töissä. Куда? kauppaan / töihin. Откуда? kaupasta / töistä. Учите формы вместе со словом.',[
q('Olen ___. (на работе)','töissä',['töihin','töistä','töissä'],'Olen: где? töissä.','Olen töissä.','Я на работе.'),
q('Huomenna menen ___. (на работу)','töihin',null,'Menen: куда? töihin.','Huomenna menen töihin.','Завтра я иду на работу.'),
q('Tulen ___. (из магазина)','kaupasta',['kauppaan','kaupasta','kaupassa'],'Tulen: откуда? kaupasta.','Tulen kaupasta.','Я прихожу из магазина.')
]);
lesson('a1-partitive','A1','Partitiivi','Партитив',
'Määrä, aine ja keskeneräinen toiminta: kaksi euroa, vettä, luen kirjaa. Partitiivin pääte vaihtelee.',
'Партитив часто нужен при количестве, веществе и незавершённом действии. Окончания различаются по типу слова.',[
q('Kaksi ___. (euro)','euroa',['euro','euroa','eurot'],'После два (kaksi) в данном выражении — euroa.','Kaksi euroa.','Два евро.'),
q('Juon ___. (vesi)','vettä',null,'Vesi → vettä при неопределённом количестве.','Juon vettä.','Я пью воду.'),
q('Luen ___ juuri nyt. (kirja)','kirjaa',['kirjan','kirjaa','kirja'],'Незавершённое чтение → kirjaa.','Luen kirjaa juuri nyt.','Я сейчас читаю книгу.')
]);
lesson('a2-past','A2','Imperfekti','Прошедшее время',
'Imperfekti kuvaa mennyttä tapahtumaa: eilen olin, kävin, tein. Vartalo voi muuttua.',
'Imperfekti описывает прошлое событие: вчера был, ходил, делал. Основа слова может измениться.',[
q('Eilen ___ töissä. (minä, olla)','olin',['olen','olin','olemme'],'Olla в 1-м лице прошедшего: olin.','Eilen olin töissä.','Вчера я был на работе.'),
q('Viime viikolla ___ lääkärissä. (minä, käydä)','kävin',null,'Käydä → kävin.','Viime viikolla kävin lääkärissä.','На прошлой неделе я был у врача.'),
q('Hän ___ ruokaa eilen. (tehdä)','teki',['tekee','teki','teimme'],'Tehdä для hän в прошедшем — teki.','Hän teki ruokaa eilen.','Вчера он/она готовил(а) еду.')
]);
lesson('a2-perfect','A2','Perfekti','Перфект',
'Perfekti muodostetaan olla-verbillä ja NUT-partisiipilla: olen tehnyt, olemme tehneet. Se yhdistää menneen nykyhetkeen.',
'Перфект: настоящее время olla + причастие; прошлое связано с настоящим или опытом.',[
q('Olen ___ täällä kaksi vuotta. (asua)','asunut',['asuin','asunut','asuu'],'Olen + asunut.','Olen asunut täällä kaksi vuotta.','Я живу здесь уже два года.'),
q('Olemme ___ työn. (tehdä)','tehneet',null,'При множественном числе: tehneet.','Olemme tehneet työn.','Мы сделали работу.'),
q('Oletko ___ tämän lääkkeen? (ottaa)','ottanut',['otin','ottanut','ottaa'],'Oletko + ottanut.','Oletko ottanut tämän lääkkeen?','Вы приняли это лекарство?')
]);
lesson('a2-possession','A2','Omistuslause','Обладание',
'Omistajaa ilmaisee usein adessiivi: minulla on, asiakkaalla on. Kielto: minulla ei ole.',
'Обладание выражается конструкцией minulla on («у меня есть»), отрицание minulla ei ole.',[
q('___ on varaus. (asiakas)','Asiakkaalla',['Asiakas','Asiakkaalla','Asiakkaaseen'],'Asiakkaalla on — у клиента есть.','Asiakkaalla on varaus.','У клиента есть бронь.'),
q('Minulla ei ___ autoa.','ole',null,'Отрицание: ei ole + autoa.','Minulla ei ole autoa.','У меня нет машины.'),
q('Potilaalla ___ kipua.','on',['on','olen','ovat'],'У пациента есть боль: potilaalla on.','Potilaalla on kipua.','У пациента боль.')
]);
lesson('a2-imperative','A2','Käsky ja pyyntö','Просьбы и указания',
'Sinä-muoto: odota, istu; te-muoto: odottakaa, istukaa. Kohtelias kysymys: Voisitko…?',
'Краткая форма повелительного наклонения для ты: odota, istu. Для вы/нескольких: odottakaa, istukaa. Вежливо: Voisitko…?',[
q('___ tässä, kiitos. (odottaa, sinä)','Odota',['Odota','Odotan','Odottavat'],'Odota — просьба к одному человеку на ты.','Odota tässä, kiitos.','Подожди здесь, пожалуйста.'),
q('___ hetkinen, olkaa hyvä. (odottaa, te)','Odottakaa',null,'Форма te: odottakaa.','Odottakaa hetkinen, olkaa hyvä.','Подождите немного, пожалуйста.'),
q('___ auttaa minua? (Могли бы Вы, te)','Voisitteko',['Voinko','Voisitteko','Voivatko'],'Вежливый вопрос к te: voisitteko.','Voisitteko auttaa minua?','Не могли бы Вы помочь мне?')
]);
lesson('b1-object','B1','Objekti ja tulos','Объект и результат',
'Objektin muoto riippuu muun muassa kiellosta, määräisyydestä ja toiminnan tuloksesta. Vertaa: luen kirjaa / luin kirjan / en lukenut kirjaa.',
'Форма объекта зависит, среди прочего, от отрицания, количества и результата. Сравните незавершённое/завершённое чтение; при отрицании обычно партитив.',[
q('Luin ___ loppuun. (kirja)','kirjan',['kirjaa','kirjan','kirjat'],'Loppuun указывает на завершённость всей книги.','Luin kirjan loppuun.','Я дочитал книгу до конца.'),
q('En ostanut ___. (maito)','maitoa',null,'При отрицании объект в партитиве.','En ostanut maitoa.','Я не купил молоко.'),
q('Kirjoitin ___ valmiiksi. (raportti)','raportin',['raportti','raporttia','raportin'],'Valmiiksi выражает завершённость.','Kirjoitin raportin valmiiksi.','Я дописал отчёт.')
]);
lesson('b1-government','B1','Rektio','Управление глаголов',
'Opettele sana ja sen rektio yhdessä: pitää jostakin, auttaa jotakuta, osallistua johonkin.',
'Запоминайте глагол с управлением: pitää + elatiivi, auttaa + partitiivi, osallistua + illatiivi.',[
q('Pidän ___. (suomalainen musiikki)','suomalaisesta musiikista',['suomalaista musiikkia','suomalaisesta musiikista','suomalaiseen musiikkiin'],'Pitää jostakin → elatiivi.','Pidän suomalaisesta musiikista.','Мне нравится финская музыка.'),
q('Autan ___. (asiakas)','asiakasta',null,'Auttaa jotakuta → partitiivi.','Autan asiakasta.','Я помогаю клиенту.'),
q('Osallistun ___. (kokous)','kokoukseen',['kokouksesta','kokousta','kokoukseen'],'Osallistua johonkin → illatiivi.','Osallistun kokoukseen.','Я участвую в собрании.')
]);
lesson('b1-passive','B1','Passiivi','Пассив',
'Passiivi jättää tekijän avoimeksi: kaupassa myydään, potilasta autetaan, eilen tarkistettiin.',
'Пассив используется, когда деятель неизвестен или не назван: продают, помогают, проверили.',[
q('Kaupassa ___ leipää. (myydä)','myydään',['myymme','myydään','myydä'],'Без названного лица: myydään.','Kaupassa myydään leipää.','В магазине продают хлеб.'),
q('Potilasta ___ tarvittaessa. (auttaa)','autetaan',null,'Пассив настоящего времени: autetaan.','Potilasta autetaan tarvittaessa.','Пациенту помогают при необходимости.'),
q('Eilen tiedot ___. (tarkistaa)','tarkistettiin',['tarkistetaan','tarkistettiin','tarkistaa'],'Прошедший пассив: tarkistettiin.','Eilen tiedot tarkistettiin.','Вчера данные проверили.')
]);
lesson('b1-condition','B1','Konditionaali','Условное наклонение',
'Konditionaali ilmaisee mahdollisuutta tai kohteliaisuutta: tekisin, tekisit, tekisi; jos ehtisin, auttaisin.',
'Условное наклонение передаёт возможность или вежливость: tekisin, tekisit, tekisi; если бы я успел, помог бы.',[
q('Jos ehtisin, ___ sinua. (auttaa)','auttaisin',['autan','auttaisin','auttoi'],'Во второй части условия используем auttaisin.','Jos ehtisin, auttaisin sinua.','Если бы я успел, я бы помог тебе.'),
q('___ saada kuitin? (могу ли я, вежливо)','Voisinko',null,'Voisinko — вежливый вопрос от первого лица.','Voisinko saada kuitin?','Можно мне чек?'),
q('Hän ___ mielellään mukaan. (tulla)','tulisi',['tulee','tulisi','tulisin'],'Hän → tulisi.','Hän tulisi mielellään mukaan.','Он/она охотно присоединился бы.')
]);
lesson('b2-participle','B2','Partisiipit','Причастия',
'VA-partisiippi kuvaa toimintaa: nukkuva lapsi. Passiivin TU-partisiippi: tarkistettu lista. NUT: saapunut asiakas.',
'Активное причастие VA: выполняющий действие. TU: действие выполнено над объектом. NUT: совершённое действие активного лица.',[
q('___ lapsi. (спящий)','Nukkuva',['Nukkunut','Nukkuva','Nukutettu'],'VA kuvaa käynnissä olevaa nukkumista. / VA — продолжающееся действие.','Nukkuva lapsi.','Спящий ребёнок.'),
q('___ lista on pöydällä. (проверенный)','Tarkistettu',null,'TU обозначает результат проверки.','Tarkistettu lista on pöydällä.','Проверенный список на столе.'),
q('___ asiakas odottaa. (только что прибывший)','Saapunut',['Saapuva','Saapunut','Saavuttu'],'NUT — действие уже совершилось.','Saapunut asiakas odottaa.','Прибывший клиент ждёт.')
]);
lesson('b2-conjunction','B2','Lauseiden suhteet','Логические связи',
'Vaikka ilmaisee vastakohtaa/myönnytystä, koska syytä, jotta tarkoitusta. Huomaa merkitysero.',
'Vaikka — хотя, koska — потому что, jotta — чтобы. Выбирайте союз по смыслу.',[
q('Autan sinua, ___ minulla on kiire. (хотя)','vaikka',['koska','vaikka','jotta'],'Vaikka вводит уступку.','Autan sinua, vaikka minulla on kiire.','Я помогу, хотя спешу.'),
q('Luen ohjeet, ___ osaisin toimia oikein. (чтобы)','jotta',null,'Jotta вводит цель; здесь osaisin.','Luen ohjeet, jotta osaisin toimia oikein.','Я читаю инструкции, чтобы уметь действовать правильно.'),
q('Kassa on kiinni, ___ se on rikki. (потому что)','koska',['jotta','vaikka','koska'],'Koska указывает на причину.','Kassa on kiinni, koska se on rikki.','Касса закрыта, потому что она сломана.')
]);
lesson('b2-reporting','B2','Epäsuora kysymys ja referointi','Косвенные вопросы и передача речи',
'Epäsuorassa kysymyksessä käytetään esimerkiksi kysymyssanaa tai -ko/-kö-muotoa: kysyn, missä…; kerro, onko…',
'В косвенном вопросе сохраняется вопросительное слово или -ko/-kö; придаточное отделяется запятой.',[
q('Asiakas kysyy, ___ tuote on. (где)','missä',['mihin','missä','mistä'],'Missä — вопрос о местонахождении.','Asiakas kysyy, missä tuote on.','Клиент спрашивает, где товар.'),
q('Kerro, ___ lääkäri paikalla. (присутствует ли)','onko',null,'Onko вводит косвенный общий вопрос.','Kerro, onko lääkäri paikalla.','Скажи, на месте ли врач.'),
q('Hoitaja kertoo, ___ potilas lepää. (что)','että',['vaikka','että','jotta'],'Että передаёт содержание сообщения.','Hoitaja kertoo, että potilas lepää.','Медработник сообщает, что пациент отдыхает.')
]);
lesson('b2-register','B2','Ammatillinen ilmaisu','Профессиональная речь',
'Ammatillisessa viestinnässä kerrotaan havainnot selkeästi ja erotetaan havainto tulkinnasta: Potilas kertoo…; havaitsin…; suosittelen…',
'В профессиональной речи отделяйте наблюдение от оценки и передавайте источник информации: пациент говорит; я заметил; рекомендую.',[
q('Potilas ___, että häntä huimaa. (сообщает)','kertoo',['arvaa','kertoo','käskee'],'Kertoo обозначает сообщение самого пациента.','Potilas kertoo, että häntä huimaa.','Пациент сообщает, что у него кружится голова.'),
q('___ asiakkaalle toista tuotetta. (Рекомендую)','Suosittelen',null,'Suositella в первом лице: suosittelen.','Suosittelen asiakkaalle toista tuotetta.','Я рекомендую клиенту другой товар.'),
q('___, että pakkaus oli rikkoutunut. (Я заметил)','Havaitsin',['Havaitsin','Käskisin','Luulisin'],'Havaitsin обозначает наблюдение в прошедшем.','Havaitsin, että pakkaus oli rikkoutunut.','Я заметил, что упаковка была повреждена.')
]);
function norm(s) { return String(s == null ? '' : s).replace(/^\s+|\s+$/g,'').replace(/\s+/g,' ').toLowerCase().replace(/[.!?]+$/,''); }
function clean(s) { return typeof s === 'string' ? s.replace(/^\s+|\s+$/g,'') : ''; }
function vocab(terms,cat) {
 var out=[], seen={}, i,t,k;
 for(i=0;i<(terms||[]).length;i++){ t=terms[i]; if(!t||!clean(t.fi)||!clean(t.ru)||cat&&t.cat!==cat&&!(root.RS_AUDIO_TOPICS&&root.RS_AUDIO_TOPICS.matches(t,cat))&&!(t.examTopics&&t.examTopics.indexOf(cat)>=0))continue;
 k='$'+norm(t.fi)+'|'+norm(t.ru); if(seen[k])continue; seen[k]=true;
 out.push({id:'vocabulary-'+hash(k),prompt:'Как по-фински: '+clean(t.ru)+'?',answer:clean(t.fi),choices:null,why:'Сравните словарную форму и перевод; окончания здесь не проверяются.',fi:clean(t.fi),ru:clean(t.ru)});
 }
 return out;
}
function hash(s) {
 var a=5381,b=52711,i,c;for(i=0;i<s.length;i++){c=s.charCodeAt(i);a=((a*33)^c)>>>0;b=((b*65599)+c)>>>0;}return a.toString(36)+'-'+b.toString(36);
}
function questionId(q) { return 'q:'+ (typeof q.id==='string'&&q.id? q.id : hash(norm(q.prompt)+'|'+norm(q.answer))); }
function validQuestion(q) { return q&&clean(q.prompt)&&clean(q.answer)&&clean(q.why)&&clean(q.fi)&&clean(q.ru); }
function fullBank(lesson,extra,allowedTerms) {
 var allowed={},t,j; for(j=0;j<(allowedTerms||[]).length;j++){t=allowedTerms[j];if(t&&(typeof t.id==='string'&&t.id||typeof t.id==='number'&&isFinite(t.id)))allowed['$'+String(t.id)]=true;}
 var source=(lesson.questions||[]).concat(extra&&Object.prototype.hasOwnProperty.call(extra,lesson.id)&&Array.isArray(extra[lesson.id])?extra[lesson.id]:[]),seen={},out=[],i,q,k;
 for(i=0;i<source.length;i++){q=source[i];if(!validQuestion(q))continue;if(Object.prototype.hasOwnProperty.call(q,'termId')&&(!((typeof q.termId==='string'&&q.termId)||(typeof q.termId==='number'&&isFinite(q.termId)))||!allowed['$'+String(q.termId)]))continue;k=questionId(q);if(seen[k])continue;seen[k]=true;out.push(q);}
 return out;
}
function topicStats(data,id) {
 var v=Object.prototype.hasOwnProperty.call(data,id)?data[id]:null;
 if(!v||typeof v!=='object'||typeof v.done!=='number'||typeof v.correct!=='number'||!isFinite(v.done)||!isFinite(v.correct)||v.done<0||v.correct<0||v.correct>v.done)v={done:0,correct:0};
 if(!v.questions||typeof v.questions!=='object'||Array.isArray(v.questions))v.questions={};
 return v;
}
function questionState(v,q) {var key=questionId(q);return Object.prototype.hasOwnProperty.call(v.questions,key)?v.questions[key]:null;}
function progress(v,bank) {
 var done=0,errors=0,i,r;
 for(i=0;i<bank.length;i++){r=questionState(v,bank[i]);if(r&&r.seen)done++;if(r&&r.wrong)errors++;}
 return {done:done,total:bank.length,errors:errors};
}
function selectRound(v,bank,size,errorsOnly) {
 var out=[],i,r;size=(size===10||size===15||size===20)?size:15;
 for(i=0;i<bank.length&&out.length<size;i++){r=questionState(v,bank[i]);if(errorsOnly?r&&r.wrong:!r||!r.seen)out.push(bank[i]);}
 return out;
}
function recordAnswer(v,q,ok,errorsOnly) {
 var k=questionId(q),r=questionState(v,q);
 if(!r||typeof r!=='object')r={attempts:0,correct:0,seen:false,wrong:false};
 r.attempts=(Number(r.attempts)||0)+1;r.correct=(Number(r.correct)||0)+(ok?1:0);r.seen=true;r.wrong=!ok;
 v.questions[k]=r;v.done++;if(ok)v.correct++;
 return v;
}
function resetCycle(v,bank) {var i,r;for(i=0;i<bank.length;i++){r=questionState(v,bank[i]);if(r)r.seen=false;}return v;}
function evaluate(item,answer){var value=norm(answer),i;if(!value)return false;if(norm(item.answer)===value)return true;if(Array.isArray(item.accepted)){for(i=0;i<item.accepted.length;i++){if(typeof item.accepted[i]==='string'&&norm(item.accepted[i])===value)return true;}}return false;}
function shuffle(ar) { var a=ar.slice(),i,j,t; for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}return a; }
function makeStore(options) {
 var data={}, key='grammar-study-v1', adapter=options.storage;
 if(adapter&&typeof adapter.get==='function'){try {var raw=adapter.get(key);var candidate=typeof raw==='string'?JSON.parse(raw):raw; if(candidate&&typeof candidate==='object'&&!Array.isArray(candidate))data=candidate;}catch(e){}}
 return {data:data,write:function(){if(adapter&&typeof adapter.set==='function'&&(!options.isActive||options.isActive())){try{adapter.set(key,JSON.stringify(data));}catch(e){}}}};
}
var current = null;
function close() { if(current){current.close();current=null;} }
function open(opts) {
 opts=opts||{}; close(); if(opts.isActive&&!opts.isActive())return false;
 var doc=root.document;if(!doc||!doc.body) return false;var activeLessons=Array.isArray(opts.curriculum)?opts.curriculum:lessons;
 var prev=doc.activeElement, store=makeStore(opts), mode='list', idx=0, items=[], topic=null, before=0, answered=false, category=opts.initialCategory||'', layer, panel, speech=null, audio=null, audioEpoch=0, audioTimer=null, bank=[], errorsOnly=false, extra=root.RS_GRAMMAR_BANK||{}, roundSize=15, roundCorrect=0;
 var savedSize=store.data._roundSize; if(savedSize===10||savedSize===15||savedSize===20)roundSize=savedSize;
 var previousOverflow=doc.body.style.overflow;
 var ui={fi:{'Грамматика финского':'Suomen kielioppi','Закрыть':'Sulje','Закрыть грамматику':'Sulje kielioppi','Начать / повторить':'Aloita / kertaa','Все темы словаря':'Kaikki sanaston aiheet','Тема словаря':'Sanaston aihe','К списку тем':'Takaisin aiheisiin','Повторить':'Kertaa','Нет слов в этой теме.':'Ei sanoja tässä aiheessa.','Ответ:':'Vastaus:','Проверить':'Tarkista','Далее':'Seuraava','Верно! ':'Oikein! ','Ошибка. Правильный ответ: ':'Väärin. Oikea vastaus: ','▶ Финский':'▶ Suomi','▶ Русский':'▶ Venäjä','Ещё не проходили':'Ei vielä harjoiteltu','Словарная тренировка: ':'Sanastoharjoitus: ',' пар':' paria','Верно: ':'Oikein: ',' из ':' / ',' ответов':' vastausta'},
 en:{'Грамматика финского':'Finnish grammar','Закрыть':'Close','Закрыть грамматику':'Close grammar','Начать / повторить':'Start / review','Все темы словаря':'All vocabulary topics','Тема словаря':'Vocabulary topic','К списку тем':'Back to topics','Повторить':'Review','Нет слов в этой теме.':'No words in this topic.','Ответ:':'Answer:','Проверить':'Check','Далее':'Next','Верно! ':'Correct! ','Ошибка. Правильный ответ: ':'Incorrect. Correct answer: ','▶ Финский':'▶ Finnish','▶ Русский':'▶ Russian','Ещё не проходили':'Not studied yet','Словарная тренировка: ':'Vocabulary practice: ',' пар':' pairs','Верно: ':'Correct: ',' из ':' / ',' ответов':' answers'}};
 var labels={
 fi:{'Размер подхода':'Harjoituskierroksen koko','Пройдено':'Käyty','Ошибки':'Virheet','Начать подход':'Aloita kierros','Повторить ошибки':'Kertaa virheet','Следующий подход':'Seuraava kierros','Новый цикл':'Uusi kierros kaikista','Подход завершён.':'Kierros valmis.','Все задания текущего цикла пройдены.':'Kaikki tämän kierroksen tehtävät käyty.','В этом разделе нет ошибок.':'Ei virheitä tässä aiheessa.','Подход: повторение ошибок':'Virheiden kertaus','Подход: новые задания':'Uudet tehtävät','Верно за подход':'Oikein tällä kierroksella','Новый цикл начинает пройденные задания заново; общая статистика сохраняется.':'Uusi kierros aloittaa käydyt tehtävät uudelleen; kokonaismäärät säilyvät.','Словарная тренировка':'Sanastoharjoitus','Словарные формы, не проверка склонения.':'Sanakirjamuodot; ei taivutuksen testi.','Выбрать тему словаря':'Valitse sanaston aihe'},
 en:{'Размер подхода':'Round size','Пройдено':'Completed','Ошибки':'Errors','Начать подход':'Start round','Повторить ошибки':'Review errors','Следующий подход':'Next round','Новый цикл':'Restart cycle','Подход завершён.':'Round completed.','Все задания текущего цикла пройдены.':'All exercises in this cycle completed.','В этом разделе нет ошибок.':'No errors in this section.','Подход: повторение ошибок':'Error review round','Подход: новые задания':'New exercises round','Верно за подход':'Correct this round','Новый цикл начинает пройденные задания заново; общая статистика сохраняется.':'A new cycle restarts completed exercises; lifetime totals remain.','Словарная тренировка':'Vocabulary practice','Словарные формы, не проверка склонения.':'Dictionary forms, not inflection practice.','Выбрать тему словаря':'Select vocabulary topic'}};
 labels.fi['Воспроизведение…']='Toistetaan…';labels.en['Воспроизведение…']='Playing…';
 labels.fi['Загрузка записи…']='Tallennetta ladataan…';labels.en['Загрузка записи…']='Loading recording…';
 labels.fi['Локальное озвучивание…']='Paikallinen puhe…';labels.en['Локальное озвучивание…']='On-device speech…';
 labels.fi['Озвучивание недоступно.']='Äänitoisto ei ole käytettävissä.';labels.en['Озвучивание недоступно.']='Audio playback unavailable.';
 labels.fi['Не удалось озвучить.']='Äänitoisto epäonnistui.';labels.en['Не удалось озвучить.']='Could not play audio.';
 labels.fi['Не удалось воспроизвести запись. Проверьте соединение и повторите.']='Tallenne ei toistu. Tarkista yhteys ja yritä uudelleen.';labels.en['Не удалось воспроизвести запись. Проверьте соединение и повторите.']='Could not play recording. Check connection and retry.';
 labels.fi['Для личных слов нужен локальный голос устройства.']='Omat sanat tarvitsevat laitteen paikallisen äänen.';labels.en['Для личных слов нужен локальный голос устройства.']='Personal words require an on-device voice.';
 function tr(x){var lng=String(opts.locale||'ru').slice(0,2);return labels[lng]&&labels[lng][x]||ui[lng]&&ui[lng][x]||x;}

 function el(tag,txt,parent,cls){var n=doc.createElement(tag);if(txt!=null)n.textContent=tr(txt);if(cls)n.className=cls;if(parent)parent.appendChild(n);return n;}
 function btn(txt,fn,parent){var b=el('button',txt,parent);b.type='button';b.onclick=fn;return b;}
 function cancelTalk(){
 audioEpoch++;if(audioTimer!==null){root.clearTimeout(audioTimer);audioTimer=null;}
 if(audio){audio.onended=null;audio.onerror=null;audio.onabort=null;audio.onplaying=null;try{audio.pause();audio.removeAttribute('src');audio.load();}catch(e){}audio=null;}
 if(speech){speech.onend=null;speech.onerror=null;if(root.speechSynthesis)root.speechSynthesis.cancel();speech=null;}
 }
 function recordingPath(t,lang){
 var key=lang.toLowerCase().slice(0,2),m=root.RS_GRAMMAR_RECORDINGS||{},group=m[key]||{},url=Object.prototype.hasOwnProperty.call(group,t)?group[t]:null;
 return typeof url==='string'&&/^audio\/(grammar|words)\/[a-zA-Z0-9_-]+\.mp3$/.test(url)?url:null;
 }
 function talk(t,lang,status){
 if(!active())return;cancelTalk();var epoch=audioEpoch,source=recordingPath(t,lang),fallbackUsed=false;
 function alive(){return epoch===audioEpoch&&(!opts.isActive||opts.isActive());}
 function done(){if(!alive())return;status.textContent='';cancelTalk();}
 function fail(msg){if(!alive())return;status.textContent=tr(msg);cancelTalk();}
 function fallback(){
  if(!alive()||fallbackUsed)return;fallbackUsed=true;
  if(audioTimer!==null){root.clearTimeout(audioTimer);audioTimer=null;}
  if(audio){audio.onended=null;audio.onerror=null;audio.onabort=null;audio.onplaying=null;try{audio.pause();audio.removeAttribute('src');audio.load();}catch(e){}audio=null;}
  try{
   var sy=root.speechSynthesis;if(!sy||!root.SpeechSynthesisUtterance){fail('Озвучивание недоступно.');return;}
   var voices=sy.getVoices(),voice=null,i,prefix=lang.toLowerCase().slice(0,2);
   for(i=0;i<voices.length;i++){if(voices[i].localService===true&&String(voices[i].lang).toLowerCase().split(/[-_]/)[0]===prefix){voice=voices[i];break;}}
   if(!voice){fail(source?'Не удалось воспроизвести запись. Проверьте соединение и повторите.':'Для личных слов нужен локальный голос устройства.');return;}
   speech=new root.SpeechSynthesisUtterance(t);speech.lang=voice.lang||lang;speech.voice=voice;status.textContent=tr('Локальное озвучивание…');speech.onend=done;speech.onerror=function(){fail('Не удалось озвучить.');};sy.speak(speech);
  }catch(e){fail('Озвучивание недоступно.');}
 }
 if(source&&typeof root.Audio==='function'){
  try{audio=new root.Audio();audio.preload='auto';audio.src=source;audio.onended=done;audio.onerror=fallback;audio.onabort=fallback;audio.onplaying=function(){if(alive())status.textContent=tr('Воспроизведение…');};status.textContent=tr('Загрузка записи…');
   audioTimer=root.setTimeout(fallback,Math.max(15000,Math.min(90000,String(t).length*300)));var promise=audio.play();if(promise&&promise.catch)promise.catch(fallback);return;
  }catch(e){fallback();return;}}
 fallback();
 }
 function stats(id){return topicStats(store.data,id);}
 function active(){if(opts.isActive&&!opts.isActive()){close();return false;}return true;}
 function start(l,qs,review){if(!active())return;topic=l;bank=qs;errorsOnly=!!review;items=selectRound(stats(l.id),bank,roundSize,errorsOnly);idx=0;mode='quiz';before=stats(l.id).done;roundCorrect=0;answered=false;render();}
 function counts(box,s,qs){var pr=progress(s,qs);el('p',tr('Пройдено')+': '+pr.done+' / '+pr.total+' · '+tr('Ошибки')+': '+pr.errors,box);return pr;}
 function restart(l,qs){if(!active())return;var s=stats(l.id);resetCycle(s,qs);store.data[l.id]=s;store.write();start(l,qs,false);}
 function roundControls(box,l,qs){
 var s=stats(l.id),pr=counts(box,s,qs);
 var go=btn('Начать подход',function(){start(l,qs,false);},box);go.disabled=pr.done>=pr.total;
 var err=btn('Повторить ошибки',function(){start(l,qs,true);},box);err.disabled=!pr.errors;
 if(pr.total&&pr.done===pr.total){el('p','Новый цикл начинает пройденные задания заново; общая статистика сохраняется.',box);btn('Новый цикл',function(){restart(l,qs);},box);}
 }
 function render(){
 cancelTalk();
 while(panel.firstChild)panel.removeChild(panel.firstChild);
 var head=el('header',null,panel);el('h2','Грамматика финского',head).id='rs-grammar-title';var x=btn('Закрыть',close,head);x.setAttribute('aria-label',tr('Закрыть грамматику'));
 if(mode==='list'){
 el('p','Практический маршрут A1–B2, не полный курс и не официальный тест CEFR. Уроки используют проверенные формы, а словарная тренировка — все доступные пары без автоматического склонения.',panel);
 var i,l,s,row,qs, sizeLabel=el('label','Размер подхода',panel), sizeSelect=el('select',null,panel);
 sizeSelect.id='rs-grammar-size';sizeLabel.htmlFor=sizeSelect.id;
 [10,15,20].forEach(function(n){var option=el('option',String(n),sizeSelect);option.value=String(n);});sizeSelect.value=String(roundSize);
 sizeSelect.onchange=function(){if(!active())return;roundSize=Number(sizeSelect.value);store.data._roundSize=roundSize;store.write();};
 for(i=0;i<activeLessons.length;i++){l=activeLessons[i];s=stats(l.id);qs=fullBank(l,root.RS_GRAMMAR_BANK||extra,opts.terms||[]);row=el('section',null,panel,'rs-grammar-card');el('h3',l.level+' · '+l.ru+' / '+l.fi,row);el('p',l.ruleRu,row);el('p',s.done?tr('Верно: ')+s.correct+tr(' из ')+s.done+tr(' ответов'):'Ещё не проходили',row);roundControls(row,l,qs);}
 var terms=opts.terms||[], seen={}, wordRow=el('section',null,panel,'rs-grammar-card'), vocabTopic={id:'vocabulary',ru:'Словарная тренировка',ruleRu:'Словарные формы, не проверка склонения.',ruleFi:'Sanakirjamuodot, ei taivutuksen testi.'};
 el('h3',tr('Словарная тренировка')+': '+vocab(terms,'').length+tr(' пар'),wordRow);el('p','Словарные формы, не проверка склонения.',wordRow);
 var sel=el('select',null,wordRow),op=el('option','Все темы словаря',sel);op.value='';
 sel.setAttribute('aria-label',tr('Тема словаря'));var index=root.RS_AUDIO_TOPICS,locale=String(opts.locale||'ru').slice(0,2);
 if(index){index.groups.forEach(function(g){var n=vocab(terms,g.id).length;if(n>=10){seen['$'+g.id]=true;op=el('option',index.label(g,locale)+' ('+n+')',sel);op.value=g.id;}});}
 for(i=0;i<terms.length;i++){if(terms[i]&&clean(terms[i].cat)&&!seen['$'+terms[i].cat]&&(!index||index.map(terms[i].cat)===terms[i].cat)){var c=terms[i].cat,n=vocab(terms,c).length;if(!index||n>=10||(opts.personalIds||[]).indexOf(terms[i].id)>=0){seen['$'+c]=true;op=el('option',(locale==='fi'?c:clean(terms[i].catRu)||c)+(index?' ('+n+')':''),sel);op.value=c;}}}
 if(index&&!seen['$'+category])category=index.map(category);
 if(category&&seen['$'+category])sel.value=category;else category='';
 var wordControls=el('div',null,wordRow);function refreshWords(){while(wordControls.firstChild)wordControls.removeChild(wordControls.firstChild);roundControls(wordControls,vocabTopic,vocab(terms,category));}
 sel.onchange=function(){category=sel.value;refreshWords();};refreshWords();
 return;
 }
 btn('К списку тем',function(){mode='list';render();},panel);
 el('h3',topic.ru,panel);el('p',topic.ruleRu,panel);el('p',topic.ruleFi,panel).lang='fi';
 counts(panel,stats(topic.id),bank);el('p',errorsOnly?'Подход: повторение ошибок':'Подход: новые задания',panel);
 if(idx>=items.length){var pr=progress(stats(topic.id),bank);el('p',items.length?'Подход завершён.':errorsOnly?'В этом разделе нет ошибок.':'Все задания текущего цикла пройдены.',panel);
 if(items.length)el('p',tr('Верно за подход')+': '+roundCorrect+' / '+items.length,panel);
 if((errorsOnly&&pr.errors)||(!errorsOnly&&pr.done<pr.total))btn('Следующий подход',function(){start(topic,bank,errorsOnly);},panel);
 if(!errorsOnly&&pr.errors)btn('Повторить ошибки',function(){start(topic,bank,true);},panel);
 if(errorsOnly&&pr.done<pr.total)btn('Начать подход',function(){start(topic,bank,false);},panel);
 if(pr.total&&pr.done===pr.total){el('p','Новый цикл начинает пройденные задания заново; общая статистика сохраняется.',panel);btn('Новый цикл',function(){restart(topic,bank);},panel);}
 return;}
 var question=items[idx];el('p',(idx+1)+' / '+items.length,panel);var prompt=el('h3',question.dictation&&question.listenFi?question.dictationPrompt:question.prompt,panel);if(topic.id!=='vocabulary'&&!question.dictation)prompt.lang='fi';
 if(question.dictation&&question.listenFi){var ds=el('p','',panel);ds.setAttribute('role','status');btn('🔊 Прослушать',function(){talk(question.listenFi,'fi-FI',ds);},panel);btn('Показать текст вместо аудио',function(){prompt.textContent=question.prompt;prompt.lang='fi';},panel);}
 var result=el('div',null,panel,'rs-grammar-result');result.setAttribute('role','status');result.setAttribute('aria-live','polite');var answerWrap=el('div',null,panel), controls=el('div',null,panel), field=null, next=null;
 function submit(value){if(opts.isActive&&!opts.isActive()){close();return;}if(answered||!norm(value))return;answered=true;var ok=evaluate(question,value), s=stats(topic.id);recordAnswer(s,question,ok,errorsOnly);if(ok)roundCorrect++;store.data[topic.id]=s;store.write();
 result.textContent=(ok?tr('Верно! '):tr('Ошибка. Правильный ответ: ')+question.answer+'. ')+question.why;
 el('p',question.fi,result).lang='fi';el('p',question.ru,result).lang='ru';
 var buttons=answerWrap.getElementsByTagName('button'),j;for(j=0;j<buttons.length;j++)buttons[j].disabled=true;if(field)field.disabled=true;
 var speechStatus=el('p','',result);speechStatus.setAttribute('role','status');btn('▶ Финский',function(){talk(question.fi,'fi-FI',speechStatus);},result);btn('▶ Русский',function(){talk(question.ru,'ru-RU',speechStatus);},result);
 next=btn('Далее',function(){idx++;answered=false;render();},controls);next.focus();
 }
 if(question.choices){shuffle(question.choices).forEach(function(c){btn(c,function(){submit(c);},answerWrap);});}
 else{var label=el('label','Ответ:',answerWrap);field=el('input',null,answerWrap);field.id='rs-grammar-answer';label.htmlFor=field.id;field.type='text';field.lang='fi';field.autocomplete='off';field.autocapitalize='none';field.spellcheck=false;field.onkeydown=function(e){if(e.key==='Enter'||e.keyCode===13){e.preventDefault();submit(field.value);}};btn('Проверить',function(){submit(field.value);},answerWrap);}
 }
 layer=el('div',null,doc.body,'rs-grammar-overlay');panel=el('div',null,layer,'rs-grammar-panel');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','rs-grammar-title');doc.body.style.overflow='hidden';
 function keydown(e){if(e.key==='Escape'||e.keyCode===27){close();return;}if(e.key==='Tab'||e.keyCode===9){var focusables=panel.querySelectorAll('button:not([disabled]),input:not([disabled]),select'),first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&doc.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&doc.activeElement===last){e.preventDefault();first.focus();}}}
 doc.addEventListener('keydown',keydown);
 current={close:function(){doc.removeEventListener('keydown',keydown);doc.body.style.overflow=previousOverflow;cancelTalk();if(layer.parentNode)layer.parentNode.removeChild(layer);if(prev&&prev.focus)prev.focus();}};
 render(); panel.querySelector('button').focus();return true;
}
var api={open:open,close:close,curriculum:lessons,buildVocabulary:vocab,evaluate:evaluate,questionId:questionId,buildBank:fullBank,topicStats:topicStats,progress:progress,selectRound:selectRound,recordAnswer:recordAnswer,resetCycle:resetCycle,version:'2.0-rounds-draft'};
root.RS_GRAMMAR_STUDY=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='object'?window:this);
