/* Original supplementary Finnish-for-healthcare exercises, B1–B2.
 * Independently authored; not official assessment material or medical instructions.
 * ES5 dataset compatible with RS_GRAMMAR_STUDY.curriculum.
 */
(function(root){
'use strict';
var lessons=[];
function q(prompt,answer,choices,why,fi,ru){return {prompt:prompt,answer:answer,choices:choices,why:why,fi:fi,ru:ru};}
function add(id,level,fi,ru,ruleFi,ruleRu,questions){lessons.push({id:'medical-fi-'+id,level:level,fi:fi,ru:ru,ruleFi:ruleFi,ruleRu:ruleRu,questions:questions});}
add('pain','B1','Kivusta kysyminen','Как спросить о боли',
 'Kivusta voi kysyä sijainnin (missä?), laadun (millaista?) ja alun (milloin?). Tavoitteena on ymmärtää potilasta.',
 'Уточняем место боли (missä?), характер (millaista?) и начало (milloin?). Это тренировка языка, не диагностика.',[
 q('___ kohtaa kipu tuntuu? (В каком месте?)','Missä',['Mistä','Missä','Mihin'],'Missä kohtaa = в каком месте. Mistä означает «откуда», mihin — «куда». / Kysytään paikkaa.','Missä kohtaa kipu tuntuu?','В каком месте ощущается боль?'),
 q('Kipu alkoi ___. (вчера вечером)','eilen illalla',null,'Eilen = вчера, illalla = вечером. / Ilmaistaan ajankohta.','Kipu alkoi eilen illalla.','Боль началась вчера вечером.'),
 q('Onko kipu jatkuvaa vai ___? (приступообразная)','ajoittaista',['ajoittaista','ajoissa','aikaista'],'Onko kipu…: при описании свойства здесь партитив. Ajoittainen → ajoittaista. / Kivun laatua kuvataan partitiivilla.','Onko kipu jatkuvaa vai ajoittaista?','Боль постоянная или периодическая?'),
 q('Potilas kertoo, että selkää ___. (särkeä)','särkee',null,'Selkää särkee — безличная конструкция, selkää в партитиве. / Särkeä-verbi: selkää särkee.','Potilas kertoo, että selkää särkee.','Пациент сообщает, что болит спина.')
 ]);
add('skin','B1','Ihon muutosten kuvaus','Описание изменений кожи',
 'Havainto kuvataan neutraalisti: väri, paikka, koko ja muutos. Diagnoosia ei päätellä pelkästä sanastoharjoituksesta.',
 'Нейтрально описываем наблюдаемое: цвет, место, размер и изменение; не ставим диагнозы по языковому упражнению.',[
 q('Huomasin ___ käsivarressa. (покраснение; punoitus)','punoitusta',['punainen','punoitusta','punoittaa'],'Punoitus → punoitusta: неопределённое количество покраснения. / Osa-aines: punoitusta.','Huomasin punoitusta käsivarressa.','Я заметил покраснение на предплечье.'),
 q('Potilas sanoo, että ihoa ___. (kutittaa)','kutittaa',null,'Ihoa kutittaa — кожа чешется; ihoa — партитив. / Tuntemus ilmaistaan partitiivilla.','Potilas sanoo, että ihoa kutittaa.','Пациент говорит, что кожа чешется.'),
 q('Iho on ___ kosketettaessa. (тёплая)','lämmin',['lämmintä','lämpö','lämmin'],'Единственное исчисляемое/цельное подлежащее: iho on lämmin. / Predikatiivi tässä nominatiivissa.','Iho on lämmin kosketettaessa.','Кожа тёплая на ощупь.'),
 q('Muutos sijaitsee vasemmassa ___. (колено; polvi)','polvessa',null,'Missä? Polvi → polvessa, vasemmassa polvessa. / Inessiivi vastaa missä-kysymykseen.','Muutos sijaitsee vasemmassa polvessa.','Изменение находится в области левого колена.')
 ]);
add('medication','B1','Lääkkeistä keskusteleminen','Обсуждение лекарств',
 'Harjoittele kysymistä lääkkeestä, ohjeesta ja epäselvyydestä. Lääkityspäätöksiä ei tehdä tässä harjoituksessa.',
 'Учимся задавать вопросы о лекарстве и назначении. Упражнения не назначают дозировки, а уточнения адресуются уполномоченному специалисту.',[
 q('Onko sinulla kysyttävää tästä ___? (lääke)','lääkkeestä',['lääkkeeseen','lääkkeestä','lääkkeen'],'Kysyttävää jostakin — elatiivi. Lääke → lääkkeestä. / Rektio: jostakin.','Onko sinulla kysyttävää tästä lääkkeestä?','Есть ли у вас вопросы об этом лекарстве?'),
 q('Varmistan asian ___. (sairaanhoitaja; у медсестры/медбрата)','sairaanhoitajalta',null,'Varmistaa joltakulta — ablatiivi. / Kysytään toiselta henkilöltä.','Varmistan asian sairaanhoitajalta.','Я уточню этот вопрос у медсестры/медбрата.'),
 q('En ole varma ___ annoksesta. (этой)','tästä',['tästä','tähän','tällä'],'Olla varma jostakin; tästä annoksesta. / Elatiivi.','En ole varma tästä annoksesta.','Я не уверен в этой дозе.'),
 q('Potilas kertoo ___ lääkkeen aamulla. (принял; ottaa, причастная конструкция)','ottaneensa',null,'Kertoo ottaneensa = сообщает, что сам принял. VA/NUT-форма передаёт временную связь; -nsa относится к подлежащему. / Kertoo, että on ottanut.','Potilas kertoo ottaneensa lääkkeen aamulla.','Пациент сообщает, что принял лекарство утром.')
 ]);
add('documentation','B2','Kirjaaminen ja havainto','Документирование и наблюдение',
 'Kirjaamisessa erotetaan asiakkaan kertoma, oma havainto ja todettu tapahtuma. Harjoitukset ovat kuvitteellisia eikä henkilötietoja käytetä.',
 'Отделяем слова пациента, собственное наблюдение и событие. Все примеры вымышлены, персональные данные не используются.',[
 q('Выбери нейтральное описание наблюдения.','Asiakas kieltäytyi tarjotusta juomasta.',['Asiakas on hankala.','Asiakas kieltäytyi tarjotusta juomasta.','Asiakas ei arvosta työtämme.'],'Отмечаем конкретное действие, а не ярлык или оценку личности. / Kuvataan tapahtuma, ei arvoteta henkilöä.','Asiakas kieltäytyi tarjotusta juomasta.','Клиент отказался от предложенного напитка.'),
 q('Asiakas ___, että yöuni oli katkonainen. (kertoa, imperfekti)','kertoi',null,'Kertoa → kertoi; указано, что информация от клиента. / Imperfekti kuvaa aiempaa tapahtumaa.','Asiakas kertoi, että yöuni oli katkonainen.','Клиент сообщил, что ночью спал с перерывами.'),
 q('Havaitsin asiakkaan ___ ilman apuvälinettä. (kävellä; идущее действие)','kävelevän',['kävellyt','kävelevän','kävelee'],'Havaitsin asiakkaan kävelevän = заметил, что клиент идёт. / Referatiivinen rakenne ilmaisee samanaikaista toimintaa.','Havaitsin asiakkaan kävelevän ilman apuvälinettä.','Я заметил, что клиент шёл без вспомогательного средства.'),
 q('Työvuoron lopussa tieto ___. (kirjata, imperfekti passiivi)','kirjattiin',null,'Kirjata → kirjattiin; исполнитель не назван. / Passiivin imperfekti.','Työvuoron lopussa tieto kirjattiin.','В конце смены сведения записали.')
 ]);
add('isbar','B2','Jäsennelty raportointi (ISBAR)','Структурированная передача информации (ISBAR)',
 'ISBAR on viestinnän runko: tunnistaminen/esittäytyminen, tilanne, tausta, arvio ja toimintaehdotus. Käytä työpaikkasi sovittua käytäntöä.',
 'ISBAR — структура передачи информации: идентификация, ситуация, фон, оценка и рекомендация/следующий шаг. На практике пользуются правилами учреждения. Здесь только языковая тренировка.',[
 q('Как вежливо обозначить цель звонка?','Soitan asiakkaan tilanteesta.',['Soitan asiakkaan tilanteesta.','Soitan seuraavalla viikolla.','Asiakas soittaa itse.'],'Фраза прямо называет тему звонка: soittaa jostakin. / Kerrotaan puhelun aihe.','Soitan asiakkaan tilanteesta.','Я звоню по поводу ситуации клиента.'),
 q('Taustatietona mainitsen, että asiakas ___ hoidossa viime viikolla. (olla, imperfekti)','oli',null,'Olla → oli для 3-го лица единственного числа. / Menneen tapahtuman kuvaus.','Taustatietona mainitsen, että asiakas oli hoidossa viime viikolla.','В качестве дополнительной информации упомяну, что клиент был на лечении на прошлой неделе.'),
 q('Как обозначить факт, который требует уточнения?','Tämä tieto on vielä tarkistettava.',['Tämä tieto on varmasti väärä.','Tämä tieto on vielä tarkistettava.','Tätä tietoa ei tarvitse kertoa.'],'On tarkistettava = необходимо проверить; не объявляем непроверенное ошибочным. / Välttämättömyysrakenne.','Tämä tieto on vielä tarkistettava.','Эту информацию ещё необходимо проверить.'),
 q('Miten suosittelette meidän ___ tässä tilanteessa? (toimia, причастная конструкция)','toimivan',null,'Suosittelette meidän toimivan = рекомендуете нам действовать. Наше действие выражено формой VA + n. / Referatiivinen rakenne.','Miten suosittelette meidän toimivan tässä tilanteessa?','Как вы рекомендуете нам действовать в этой ситуации?')
 ]);
add('safety','B2','Turvallisuudesta viestiminen','Коммуникация о безопасности',
 'Ilmoituksessa kuvataan konkreettinen havainto ja välitetään tieto sovittua reittiä. Harjoitus ei anna toimintaohjetta hätätilanteeseen.',
 'В сообщении о безопасности описывают конкретный факт и передают его согласно рабочим правилам. Это не инструкция для экстренной ситуации.',[
 q('Lattia on ___, koska siihen on roiskunut vettä. (liukas)','liukas',['liukkaasti','liukas','liukkaus'],'Именная часть после on описывает пол: liukas. / Predikatiivi.','Lattia on liukas, koska siihen on roiskunut vettä.','Пол скользкий, потому что на него попала вода.'),
 q('Ilmoitan havainnosta ___ (esihenkilö; кому?)','esihenkilölle',null,'Ilmoittaa jollekulle jostakin: allatiivi esihenkilölle. / Kenelle?','Ilmoitan havainnosta esihenkilölle.','Я сообщу о наблюдении руководителю.'),
 q('___ kulkureitti on merkitty. (безопасный)','Turvallinen',['Turvallisesti','Turvallinen','Turvallisuus'],'Прилагательное согласуется с kulkureitti в nominatiivi. / Adjektiivi määrittää substantiivia.','Turvallinen kulkureitti on merkitty.','Безопасный маршрут обозначен.'),
 q('Huomasimme, ettei väline ollut ___. (paikoillaan)','paikoillaan',null,'Ettei = että + ei. Olla paikoillaan = находиться на месте. / Kielteinen imperfekti: ei ollut.','Huomasimme, ettei väline ollut paikoillaan.','Мы заметили, что оборудование было не на своём месте.')
 ]);
add('ethics','B2','Arvostava kohtaaminen','Этика и уважительное общение',
 'Kunnioita asiakkaan omaa näkemystä, yksityisyyttä ja valinnan mahdollisuutta. Valitse arvostava kieli.',
 'Уважаем точку зрения клиента, его приватность и выбор. Выбираем доброжелательный профессиональный язык.',[
 q('Как предложить помощь, сохраняя возможность выбора?','Haluatko, että autan sinua?',['Teen tämän, vaikka et haluaisi.','Haluatko, että autan sinua?','Et osaa tehdä tätä itse.'],'Предложение помощи сопровождается вопросом и возможностью отказаться. / Annetaan asiakkaalle valinnan mahdollisuus.','Haluatko, että autan sinua?','Хочешь, чтобы я помог?'),
 q('Kunnioitan asiakkaan ___. (yksityisyys)','yksityisyyttä',null,'Kunnioittaa jotakin → partitiivi: yksityisyyttä. / Rektio.','Kunnioitan asiakkaan yksityisyyttä.','Я уважаю приватность клиента.'),
 q('Voimmeko keskustella ___ rauhassa? (об этом деле)','tästä asiasta',['tähän asiaan','tästä asiasta','tällä asialla'],'Keskustella jostakin: elatiivi. / Aihe ilmaistaan elatiivissa.','Voimmeko keskustella tästä asiasta rauhassa?','Можем обсудить это спокойно?'),
 q('Asiakkaalla on oikeus ___ kysymyksiä. (esittää)','esittää',null,'Oikeus tehdä jotakin: A-инфинитив esittää. / Infinitiivi.','Asiakkaalla on oikeus esittää kysymyksiä.','Клиент имеет право задавать вопросы.')
 ]);
add('child','B1','Lapsen ja huoltajan kohtaaminen','Общение с ребёнком и опекуном',
 'Käytä rauhallista ja ikätasolle sopivaa kieltä. Erota lapsen oma kertoma ja huoltajan kertoma.',
 'Говорим спокойно и понятно возрасту ребёнка. Отличаем рассказ ребёнка от рассказа сопровождающего взрослого.',[
 q('Miltä sinusta ___ nyt? (tuntua)','tuntuu',['tuntuu','tunnen','tuntuvat'],'Miltä sinusta tuntuu? — как ты себя чувствуешь? / Tuntemuksen kysyminen.','Miltä sinusta tuntuu nyt?','Как ты сейчас себя чувствуешь?'),
 q('Huoltaja kertoi lapsen ___ huonosti viime yönä. (nukkua)','nukkuneen',null,'Kertoi lapsen nukkuneen = сказал, что ребёнок спал. / NUT-rakenne kuvaa aikaisempaa tapahtumaa.','Huoltaja kertoi lapsen nukkuneen huonosti viime yönä.','Опекун сообщил, что ребёнок плохо спал прошлой ночью.'),
 q('Как вежливо объяснить предстоящее действие ребёнку?','Kerron ensin, mitä seuraavaksi tapahtuu.',['Älä kysy mitään.','Kerron ensin, mitä seuraavaksi tapahtuu.','Sinun täytyy arvata.'],'Спокойно заранее объясняем последовательность. / Kerrotaan tapahtumasta etukäteen.','Kerron ensin, mitä seuraavaksi tapahtuu.','Сначала я расскажу, что произойдёт дальше.'),
 q('Haluatko pitää ___ kädestä? (vanhempi; за руку родителя)','vanhempaa',null,'Pitää jotakuta kädestä — partitiivi. / Vanhempi → vanhempaa.','Haluatko pitää vanhempaa kädestä?','Хочешь подержать родителя за руку?')
 ]);
add('urgent','B2','Kiireellisessä tilanteessa viestiminen','Язык срочной коммуникации',
 'Kerro lyhyesti havainto, paikka ja ajankohta. Tämä ei ole ensiapuohje; oikeassa hätätilanteessa noudata paikallista hätä- ja työpaikkaohjeistusta.',
 'Кратко сообщаем факт, место и время. Это не руководство по первой помощи: в реальной ситуации действуют по местным инструкциям.',[
 q('Asiakas ___ äkillisesti huonovointiseksi. (tulla, imperfekti)','tuli',['tulee','tuli','tulisi'],'Tulla joksikin: huonovointiseksi; tuli обозначает прошедшее. / Translatiivi ja imperfekti.','Asiakas tuli äkillisesti huonovointiseksi.','Клиенту внезапно стало плохо.'),
 q('Tarvitsemme apua ___. (немедленно)','heti',null,'Heti — немедленно; не изменяется. / Adverbi.','Tarvitsemme apua heti.','Нам немедленно нужна помощь.'),
 q('Как сообщить наблюдение, не додумывая причину?','En tiedä, mistä oire johtuu.',['Tiedän oireen syyn varmasti.','En tiedä, mistä oire johtuu.','Oire on varmasti vaaraton.'],'Указывает границу знания, не даёт неподтверждённой оценки. / Erotetaan havainto tulkinnasta.','En tiedä, mistä oire johtuu.','Я не знаю, чем вызван симптом.'),
 q('Kerro, ___ tämä tapahtui. (когда)','milloin',null,'Milloin — вопросительное наречие времени. / Epäsuora kysymys.','Kerro, milloin tämä tapahtui.','Скажи, когда это произошло.')
 ]);
add('colloquial','B1','Puhekieli ja yleiskieli','Разговорная и литературная речь',
 'Puheessa mä, sä, oon ja tuut ovat tavallisia. Kirjallisessa työviestissä käytetään tilanteen mukaista yleiskieltä.',
 'В разговорной речи распространены mä, sä, oon, tuut; в профессиональной записи обычно литературная форма.',[
 q('«Mä oon väsynyt.» Выбери литературный вариант.','Minä olen väsynyt.',['Minä olen väsynyt.','Minä olin väsynyt.','Me olemme väsyneitä.'],'Mä = minä; oon = olen. / Preesens, 1. persoona.','Minä olen väsynyt.','Я устал/а.'),
 q('«Sä tuut huomenna?» Kirjoita yleiskielisen verbin muoto. Sinä ___ huomenna?','tulet',null,'Sä = sinä; tuut = tulet. / Yksikön toinen persoona.','Sinä tulet huomenna?','Ты придёшь завтра?'),
 q('«Miten teillä menee?» Какой смысл?','Как у вас дела?',['Куда вы идёте?','Как у вас дела?','В котором часу вы придёте?'],'Miten menee? — идиоматически: как дела. / Kysymys kuulumisista.','Miten teillä menee?','Как у вас дела?'),
 q('«Me ollaan valmiita.» Yleiskieli: Me ___ valmiita.','olemme',null,'Me ollaan — разговорная форма; письменная: me olemme. / Persoonataivutus.','Me olemme valmiita.','Мы готовы.')
 ]);
add('tense','B2','Aikamuodot ja tapahtumajärjestys','Времена и последовательность событий',
 'Imperfekti kertoo menneestä, perfekti yhdistää menneen nykyhetkeen, pluskvamperfekti kuvaa toista mennyttä tapahtumaa edeltävää tapahtumaa.',
 'Imperfekti рассказывает о прошлом; perfekti связывает прошлое с настоящим; pluskvamperfekti — действие, предшествующее другому событию в прошлом.',[
 q('Kun tulin vuoroon, edellinen vuoro ___ jo loppunut.','oli',['on','oli','olivat'],'До моего прихода смена уже закончилась: oli loppunut. / Pluskvamperfekti.','Kun tulin vuoroon, edellinen vuoro oli jo loppunut.','Когда я пришёл на смену, предыдущая уже закончилась.'),
 q('Olen ___ uuden ohjeen. (lukea)','lukenut',null,'Perfekti: olen + lukenut. / NUT-partisiippi.','Olen lukenut uuden ohjeen.','Я прочитал новую инструкцию.'),
 q('Eilen vastuuhenkilö ___ asiasta. (kertoa)','kertoi',['kertoo','kertoi','on kertonut'],'Eilen задаёт конкретный момент в прошлом; kertoi — imperfekti. / Imperfekti.','Eilen vastuuhenkilö kertoi asiasta.','Вчера ответственное лицо рассказало об этом.'),
 q('Emme ___ tavanneet asiakasta ennen eilistä. (olla, negatiivinen pluskvamperfekti)','olleet',null,'Emme olleet tavanneet = мы не встречали до момента в прошлом. / Emme + olleet + tavanneet.','Emme olleet tavanneet asiakasta ennen eilistä.','До вчерашнего дня мы не встречали клиента.')
 ]);
add('infinitive-rection','B2','Infinitiivit ja rektio','Инфинитивы и управление',
 'Tarvita apua tekemisessä, ryhtyä tekemään, olla tekemässä, palata tekemästä. Rektio opitaan verbin ja sen täydennyksen yhteydessä.',
 'Запоминаем управление вместе с глаголом: начать делать, находиться за делом, вернуться от занятия. Упражняем устойчивые формы.',[
 q('Ryhdyn ___ raporttia. (kirjoittaa)','kirjoittamaan',['kirjoittamassa','kirjoittamaan','kirjoittamasta'],'Ryhtyä tekemään — MA-инфинитив в illatiivi. / Mihin ryhdytään?','Ryhdyn kirjoittamaan raporttia.','Я приступаю к написанию отчёта.'),
 q('Olen ___ tarvikkeita. (järjestää)','järjestämässä',null,'Olla tekemässä — действие в процессе. / MA-infinitiivin inessiivi.','Olen järjestämässä tarvikkeita.','Я раскладываю материалы.'),
 q('Palaan ___ varastoa. (tarkistaa)','tarkistamasta',['tarkistamasta','tarkistamaan','tarkistamassa'],'Palata tekemästä — вернуться после занятия. / MA-infinitiivin elatiivi.','Palaan tarkistamasta varastoa.','Я возвращаюсь после проверки склада.'),
 q('Potilas tarvitsee apua ___. (pukeutuminen)','pukeutumisessa',null,'Tarvita apua jossakin — inessiivi; pukeutumisessa = при одевании. / Apua tekemisessä.','Potilas tarvitsee apua pukeutumisessa.','Пациенту нужна помощь при одевании.')
 ]);
add('memory','B2','Muisti ja käyttäytyminen','Память, поведение и лобно-височная деменция',
 'Otsa-ohimolohkorappeuma on sairauden nimi. Kirjauksessa kuvataan havainto, ei tehdä diagnoosia käyttäytymisen perusteella.',
 'Otsa-ohimolohkorappeuma — название заболевания. В записи следует описывать наблюдение, а не диагностировать человека по поведению.',[
 q('Suunnitelmassa mainitaan ___ (otsa-ohimolohkorappeuma).','otsa-ohimolohkorappeuma',['otsa-ohimolohkorappeuma','otsa-ohimolohkorappeumassa','otsa-ohimolohkorappeumaan'],'Passiivin tässä kokonaisobjekti nominatiivissa. / При пассивном mainitaan целостный объект здесь в именительном падеже.','Suunnitelmassa mainitaan otsa-ohimolohkorappeuma.','В плане упомянута лобно-височная дегенерация.'),
 q('Asiakkaan käyttäytymisessä havaittiin ___. (muutos, неопределённые изменения во мн. числе)','muutoksia',null,'Muutos → muutoksia, партитив множественного числа. / Määrää ei täsmennetä.','Asiakkaan käyttäytymisessä havaittiin muutoksia.','В поведении клиента заметили изменения.'),
 q('Выбери нейтральное описание.','Asiakas keskeytti keskustelun.',['Asiakas on ilkeä.','Asiakas keskeytti keskustelun.','Asiakas tekee tämän tahallaan.'],'Kuvataan toiminta eikä oleteta motiivia. / Описано действие без предположений о мотивах.','Asiakas keskeytti keskustelun.','Клиент прервал разговор.')
 ]);
add('peg','B2','PEG-letku: sanasto ja viestintä','PEG-зонд: терминология и общение',
 'PEG-letku on gastrostomialetku. Käytä harjoituksissa täsmällisiä kysymyksiä ja raportointia; tämä ei ole letkun käyttöohje.',
 'PEG-летку — гастростомическая трубка. Тренируем точные вопросы и передачу информации, не манипуляции с зондом.',[
 q('Kysyn ohjeesta, joka koskee ___. (PEG-letku)','PEG-letkua',['PEG-letkulla','PEG-letkusta','PEG-letkua'],'Koskea jotakin — partitiivi. / Глагол koskea здесь требует партитива.','Kysyn ohjeesta, joka koskee PEG-letkua.','Спрашиваю об инструкции, которая касается PEG-зонда.'),
 q('Kirjasin ___ koskevan havainnon. (letku, partitiivi)','letkua',null,'Letkua koskeva = касающийся трубки; koskea vaatii partitiivin. / Рекция сохраняется в причастии.','Kirjasin letkua koskevan havainnon.','Я записал наблюдение, касающееся трубки.'),
 q('Onko tästä välineestä olemassa ___? (письменная инструкция)','kirjallinen ohje',['kirjallinen ohje','kirjallisen ohjeen','kirjallisessa ohjeessa'],'Olemassaolorakenne: on olemassa kirjallinen ohje. / Конструкция существования.','Onko tästä välineestä olemassa kirjallinen ohje?','Есть ли письменная инструкция по этому устройству?')
 ]);
add('chest-isbar','B2','Rintakipu ja raportin kieli','Боль в груди и язык структурированного сообщения',
 'Kiireellisessä viestinnässä kerrotaan havainnot, asiakkaan oma kertoma ja epävarmuudet. Ei kliinistä arviointia tässä harjoituksessa.',
 'В срочной коммуникации сообщают наблюдаемые факты, слова клиента и то, что остаётся неизвестным. Здесь нет медицинской оценки состояния.',[
 q('Asiakas kertoo ___ rintakipua. (tuntea; испытывает)','tuntevansa',['tuntevansa','tunsivat','tuntea'],'Kertoo tuntevansa = сообщает, что сам испытывает. / Samanaikainen referatiivinen rakenne.','Asiakas kertoo tuntevansa rintakipua.','Клиент сообщает, что испытывает боль в груди.'),
 q('Kipu on asiakkaan mukaan ___ rintaa. (посередине)','keskellä',null,'Keskellä = посередине; asiakkaan mukaan = по словам клиента. / Kerrotaan tiedon lähde.','Kipu on asiakkaan mukaan keskellä rintaa.','По словам клиента, боль посередине груди.'),
 q('Как явно обозначить неизвестный факт?','Kivun alkamisajasta ei ole vielä tietoa.',['Kipu alkoi varmasti eilen.','Kivun alkamisajasta ei ole vielä tietoa.','Ei tässä mitään ole.'],'Kerrotaan tiedon puute ilman oletuksia. / Чётко обозначаем, какой информации пока нет.','Kivun alkamisajasta ei ole vielä tietoa.','Информации о времени начала боли пока нет.')
 ]);
add('thyroid','B2','Kilpirauhaslääkityksestä puhuminen','Обсуждение лечения щитовидной железы',
 'Harjoitellaan lääkitystä koskevia ilmauksia ja epäsuoria kysymyksiä. Harjoitus ei anna annos- tai lääkesuosituksia.',
 'Тренируем формулировки о лечении и косвенные вопросы. Дозировки и рекомендации по препаратам не приводятся.',[
 q('Potilas kysyy, onko ___ tullut muutoksia. (kilpirauhaslääkitys)','kilpirauhaslääkitykseen',['kilpirauhaslääkitykseen','kilpirauhaslääkityksestä','kilpirauhaslääkitysta'],'Tulla muutoksia johonkin: illatiivi. / Возникли изменения в чём-либо: иллатив.','Potilas kysyy, onko kilpirauhaslääkitykseen tullut muutoksia.','Пациент спрашивает, были ли изменения в терапии щитовидной железы.'),
 q('Tarkistan, mitä ___ on kirjattu. (lääkitys; о лечении)','lääkityksestä',null,'Jostakin on kirjattu tietoa: elatiivi lääkityksestä. / Записано о чём-либо.','Tarkistan, mitä lääkityksestä on kirjattu.','Я проверю, что записано о терапии.'),
 q('Как вежливо обозначить необходимость уточнения?','Varmistetaan asia lääkityksestä vastaavalta ammattilaiselta.',['Muutetaan annosta omin päin.','Varmistetaan asia lääkityksestä vastaavalta ammattilaiselta.','Annos näyttää hyvältä ilman tarkistusta.'],'Varmistaa asia joltakulta: ablatiivi. / Уточняем информацию у ответственного специалиста.','Varmistetaan asia lääkityksestä vastaavalta ammattilaiselta.','Уточним вопрос у специалиста, ответственного за лечение.')
 ]);
add('ankle','B1','Nilkan oireiden kuvaus','Описание симптомов в области голеностопа',
 'Nilkka, turvotus ja nyrjähdys ovat sanastoa. Havainnon kuvaaminen ei korvaa tutkimusta.',
 'Nilkka — голеностоп, turvotus — отёк, nyrjähdys — растяжение связок (точный диагноз не ставим по тексту).',[
 q('Potilas kertoo kivun tuntuvan ___. (nilkka)','nilkassa',['nilkasta','nilkassa','nilkkaan'],'Missä kipu tuntuu? Nilkassa. / Где ощущается боль? Инессив.','Potilas kertoo kivun tuntuvan nilkassa.','Пациент сообщает, что боль ощущается в голеностопе.'),
 q('Oikeassa nilkassa on ___. (turvotus)','turvotusta',null,'Turvotus → turvotusta, epäspesifi määrä. / Партитив неопределённого количества.','Oikeassa nilkassa on turvotusta.','В области правого голеностопа есть отёк.'),
 q('Kysyn, milloin oireet ___. (alkaa, imperfekti monikko)','alkoivat',['alkoi','alkoivat','alkavat'],'Oireet — множественное подлежащее; alkoivat — прошедшее. / Imperfekti monikossa.','Kysyn, milloin oireet alkoivat.','Я спрошу, когда появились симптомы.')
 ]);
add('ear-child','B1','Lapsen korvaoireista kysyminen','Вопросы о симптомах уха у ребёнка',
 'Korvakipu ja korvatulehdus ovat eri ilmauksia; käytä havaintoja ja lapsen tai huoltajan kertomaa.',
 'Korvakipu — боль в ухе, korvatulehdus — воспаление уха. Учимся описывать наблюдения и слова ребёнка или опекуна, не ставим диагноз.',[
 q('___ korva on kipeä? (Какое?)','Kumpi',['Kumpi','Kummasta','Kumpaan'],'Kumpi kysyy kahdesta vaihtoehdosta. / Вопрос при выборе из двух.','Kumpi korva on kipeä?','Какое ухо болит?'),
 q('Lapsi kertoo, että korvaa ___. (särkeä)','särkee',null,'Korvaa särkee — безличная конструкция с партитивом. / Tuntemuksen ilmaisu.','Lapsi kertoo, että korvaa särkee.','Ребёнок говорит, что болит ухо.'),
 q('Huoltajan mukaan lapsi ___ eilen. (itkeä, imperfekti)','itki',['itkee','itki','itkenyt'],'Itkeä → itki. Huoltajan mukaan — по словам опекуна. / Imperfekti.','Huoltajan mukaan lapsi itki eilen.','По словам опекуна, ребёнок вчера плакал.')
 ]);
add('care-needs','B2','Hoidon tarpeen kuvailu','Описание потребностей в уходе',
 'Kuvaa, missä tilanteessa ja kuinka paljon asiakas tarvitsee apua. Tämä ei ole virallinen hoitoisuusluokitus tai sen pisteytys.',
 'Описываем, в каких ситуациях и в какой мере требуется помощь. Это не официальная классификация и не расчёт её баллов.',[
 q('Asiakas tarvitsee ___ siirtymisessä. (помощь)','apua',['apu','apua','apuun'],'Apua — partitiivi; siirtymisessä kertoo missä toiminnassa. / Нуждается в помощи при перемещении.','Asiakas tarvitsee apua siirtymisessä.','Клиент нуждается в помощи при перемещении.'),
 q('Asiakas selviytyy ruokailusta ___. (самостоятельно)','itsenäisesti',null,'Itsenäisesti — наречие способа действия. / Miten?','Asiakas selviytyy ruokailusta itsenäisesti.','Клиент самостоятельно справляется с приёмом пищи.'),
 q('Как нейтрально описать переменную потребность?','Avun tarve vaihtelee päivän aikana.',['Asiakas ei koskaan tarvitse apua.','Avun tarve vaihtelee päivän aikana.','Asiakasta ei kannata auttaa.'],'Avun tarve = потребность в помощи; vaihtelee = меняется. / Kuvataan vaihtelua.','Avun tarve vaihtelee päivän aikana.','Потребность в помощи меняется в течение дня.')
 ]);
add('palliative','B2','Palliatiivinen hoito ja kohtaaminen','Паллиативная помощь и общение',
 'Harjoitellaan kuuntelemista, toiveista kysymistä ja läheisten huomioimista. Hoitopäätökset eivät kuulu kieliharjoitukseen.',
 'Тренируем уважительное слушание, вопросы о пожеланиях, общение с близкими. Медицинские решения не входят в языковое упражнение.',[
 q('Haluaisitko kertoa ___? (toive, твои пожелания; monikko elatiivi + omistusliite)','toiveistasi',null,'Kertoa jostakin; toiveistasi = о твоих пожеланиях. / Elatiivi + -si.','Haluaisitko kertoa toiveistasi?','Хотел бы ты рассказать о своих пожеланиях?'),
 q('Olen täällä ___ sinua. (kuunnella, MA-infinitiivi)','kuuntelemassa',['kuuntelemasta','kuuntelemassa','kuuntelematta'],'Olla tekemässä: нахожусь здесь с целью слушать. / Inessiivi.','Olen täällä kuuntelemassa sinua.','Я здесь, чтобы выслушать тебя.'),
 q('Как уважительно отреагировать на трудный разговор?','Voimme puhua asiasta omaan tahtiisi.',['Tästä ei saa puhua.','Voimme puhua asiasta omaan tahtiisi.','Sinun on päätettävä heti.'],'Omaan tahtiisi — в твоём собственном темпе. / Kunnioittava ilmaisu.','Voimme puhua asiasta omaan tahtiisi.','Мы можем поговорить об этом в твоём темпе.')
 ]);
add('time-numbers','B1','Kellonajat ja luvut','Время и числа',
 'Kellonajat ja luvut voidaan harjoitella ääneen. Esimerkit ovat keinotekoisia eikä niissä ole lääkeannoksia.',
 'Тренируем произнесение/запись времени и чисел. Все числа искусственные и не относятся к дозировкам лекарств.',[
 q('«Kello kahdeksan viisitoista.» Kirjoita aika numeroina (HH:MM).','08:15',null,'Kahdeksan viisitoista = восемь пятнадцать. / Aamun kellonaika.','Kello kahdeksan viisitoista.','Восемь часов пятнадцать минут.'),
 q('«Kaksikymmentäseitsemän.» Kirjoita luku numeroina.','27',null,'Kaksikymmentä = двадцать, seitsemän = семь.','Kaksikymmentäseitsemän.','Двадцать семь.'),
 q('«Puoli neljä iltapäivällä.» Выбери время.','15:30',['14:30','15:30','16:30'],'Puoli neljä — половина до четырёх, iltapäivällä после полудня. / 15.30.','Puoli neljä iltapäivällä.','Половина четвёртого дня.'),
 q('«Varttia vaille kaksi iltapäivällä.» Kirjoita aika numeroina (HH:MM).','13:45',null,'Varttia vaille kaksi = без четверти два. / 13.45.','Varttia vaille kaksi iltapäivällä.','Без четверти два дня.')
 ]);
add('plan','B2','Hoitosuunnitelman kieli','Язык плана ухода',
 'Harjoitellaan ilmaisemaan tavoite, asiakkaan oma toive ja arvioinnin ajankohta kuvitteellisessa suunnitelmassa.',
 'Тренируем формулировки цели, пожелания клиента и времени оценки в вымышленном плане. Не составляем реальный план пациента.',[
 q('Tavoitteena on asiakkaan ___ ruokailun tukeminen. (itsenäinen, genetiivi)','itsenäisen',['itsenäisesti','itsenäinen','itsenäisen'],'Itsenäisen ruokailun: genetiivimäärite ennen tukeminen. / Поддержка самостоятельного приёма пищи.','Tavoitteena on asiakkaan itsenäisen ruokailun tukeminen.','Цель — поддержка самостоятельного приёма пищи клиентом.'),
 q('Asiakas toivoo voivansa ___ ulkona useammin. (käydä)','käydä',null,'Voida + A-infinitiivi: voivansa käydä. / Может выходить.','Asiakas toivoo voivansa käydä ulkona useammin.','Клиент надеется чаще выходить на улицу.'),
 q('Suunnitelman toteutumista ___ ensi viikolla. (arvioida, passiivin preesens)','arvioidaan',['arvioimme','arvioitiin','arvioidaan'],'Arvioidaan — настоящая форма пассива. / Suunnitelma kertoo arvioinnin ajankohdan.','Suunnitelman toteutumista arvioidaan ensi viikolla.','Выполнение плана оценят на следующей неделе.')
 ]);
add('partitive-b2','B2','Yksikön ja monikon partitiivi','Партитив единственного и множественного числа',
 'Partitiivia käytetään muun muassa määrän, toiminnan keskeneräisyyden ja kielteisen objektin yhteydessä. Monikossa päätteet vaihtelevat.',
 'Партитив употребляется, в частности, при количестве, незавершённости действия и отрицательном объекте; во множественном числе окончания различаются.',[
 q('Potilas ei ole käyttänyt ___. (lääke, yksi lääke)','lääkettä',null,'Lääke → lääkettä, yksikön partitiivi; отрицательный объект.','Potilas ei ole käyttänyt lääkettä.','Пациент не использовал лекарство.'),
 q('Pöydällä on useita ___. (esite)','esitteitä',['esitettä','esitteitä','esitteet'],'Useita + партитив множественного: esitteitä. / Monikon partitiivi.','Pöydällä on useita esitteitä.','На столе несколько брошюр.'),
 q('Asiakas esitti monta ___. (kysymys)','kysymystä',null,'Monta + yksikön partitiivi: kysymystä. / После monta — партитив единственного.','Asiakas esitti monta kysymystä.','Клиент задал много вопросов.'),
 q('Huoneessa oli ___ tuoleja. (много)','paljon',['paljoa','paljot','paljon'],'Paljon + monikon partitiivi: tuoleja. / Много стульев.','Huoneessa oli paljon tuoleja.','В комнате было много стульев.')
 ]);
add('spoken-b2','B2','Työpaikan puhekieliset ilmaukset','Разговорная речь на рабочем месте',
 'Puhekielisiä muotoja tunnistetaan, mutta asiakasviestinnässä ja kirjauksissa valitaan tilanteeseen sopiva yleiskieli.',
 'Узнаём разговорные формы, но в общении и документах выбираем подходящую литературную форму.',[
 q('«Mä en oo vielä ehtiny.» Выбери литературный вариант.','Minä en ole vielä ehtinyt.',['Minä en ole vielä ehtinyt.','Minä en vielä ehdi.','Me emme ehtineet.'],'Oo = ole, ehtiny = ehtinyt. / Kielteinen perfekti.','Minä en ole vielä ehtinyt.','Я ещё не успел.'),
 q('«Voiks sä kattoo tätä?» Yleiskieli: Voitko sinä ___ tätä? (katsoa)','katsoa',null,'Kattoo = katsoa. / A-infinitiivi modaaliverbin jälkeen.','Voitko sinä katsoa tätä?','Можешь посмотреть это?'),
 q('«Ne on jo lähteny.» Выбери литературный вариант о людях.','He ovat jo lähteneet.',['He ovat jo lähteneet.','Hän on jo lähtenyt.','He lähtevät pian.'],'Ne on → he ovat; lähteny → lähteneet. / Monikon perfekti.','He ovat jo lähteneet.','Они уже ушли.')
 ]);

/* Optional dictation seam. A host may show the Finnish line only after checking,
 * and offer a listen button before submission, using its local system voice. */
lessons.forEach(function(l){
 if(l.id==='medical-fi-time-numbers'){
   l.questions.forEach(function(item){item.listenFi=item.fi;item.dictation=true;item.dictationPrompt='Прослушайте и напишите число или время (HH:MM). / Kuuntele ja kirjoita luku tai kellonaika.';});
 }
});
lessons.forEach(function(l){if(l.id==='medical-fi-time-numbers')l.relatedLevels=['B2'];});
root.RS_MEDICAL_FINNISH_LESSONS=lessons;
if(typeof module==='object'&&module.exports)module.exports=lessons;
})(typeof window==='object'?window:this);
