const $=id=>document.getElementById(id)
const base=Object.entries(topics).flatMap(([group,list])=>list.split('\n').map(line=>[...line.split('|'),group]))
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const shuffle=a=>{
  a=[...a]
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[a[i],a[j]]=[a[j],a[i]]
  }
  return a
}
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
const paths=['M6 6h15v14H6zM3 16V3h14','M3 7l9-4 9 4-9 4zM6 9v7q6 5 12 0V9','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14']
let auth,key,data,all,deck,missed,index,side=0,page=0,test=0,current
const groups=['Все темы',...Object.keys(topics),'Мои слова','Избранное','Повторить']
$('topic').innerHTML=groups.map(g=>`<option>${g}</option>`).join('')
const save=()=>{
  try{localStorage.setItem(key,JSON.stringify(data))}
  catch{alert('Не удалось сохранить изменения. Проверьте доступ к памяти браузера.')}
}
function start(p=page,t=test){
  page=p
  test=t
  const names=['Карточки','Тесты','Словарь']
  $('tabs').innerHTML=names.map((n,i)=>`<button class="${i===p?'active':''}" onclick="start(${i})">${icon(paths[i])}${n}</button>`).join('')
  $('title').textContent=['Изучаем слова','Проверяем себя','Мой словарь'][p]
  $('subtitle').textContent=['Вспомните перевод и проверьте себя','Выберите подходящий вид тренировки','Школьная лексика и ваши слова'][p]
  $('mode').hidden=p!==1
  $('mode').innerHTML=['Выбор из четырёх','Верно / Неверно','Ввод ответа'].map((n,i)=>`<button class="${i===t?'active':''}" onclick="start(1,${i})">${n}</button>`).join('')
  $('direction').textContent=side?'RU ⇄ FI':'FI ⇄ RU'
  all=[...base,...data.words]
  const g=$('topic').value
  deck=all.filter(w=>g==='Все темы'||g===w[2]||(g==='Избранное'&&data.stars.includes(w[0]))||(g==='Повторить'&&data.repeat.includes(w[0])))
  if(p===1)deck=shuffle(deck).slice(0,10)
  reset()
}
function reset(){
  missed=[]
  index=0
  draw()
}
const pair=w=>`<div class="pair"><b>${escapeText(w[side])}</b><span>${escapeText(w[1-side])}</span></div>`
function search(q){
  $('list').innerHTML=deck.filter(w=>w.slice(0,2).some(v=>v.toLowerCase().includes(q.trim().toLowerCase()))).map(pair).join('')||'Ничего не найдено'
}
function draw(){
  stopAudio()
  const box=$('box')
  if(!deck.length){
    box.innerHTML='<p>Здесь пока нет слов. Выберите другую тему или добавьте слово.</p>'
    return
  }
  if(page===2){
    box.innerHTML='<input aria-label="Поиск" placeholder="Поиск на финском или русском" oninput="search(this.value)"><div id="list"></div>'
    search('')
    return
  }
  current=deck[index]
  if(!current){
    box.innerHTML=`<h2>${page?'Верных ответов':'Знаю'} — ${deck.length-missed.length} из ${deck.length}</h2><div class="row">${missed.length?'<button class="primary" onclick="deck=missed;reset()">Повторить ошибки</button>':''}<button onclick="start()">Заново</button></div>${missed.map(pair).join('')}`
    return
  }
  const front=escapeText(current[side])
  const back=current[1-side]
  const starred=data.stars.includes(current[0])
  box.innerHTML=`<div class="row"><b>${page?'Вопрос':'Карточка'} ${index+1} из ${deck.length}</b><button class="bare" onclick="deck=shuffle(deck);reset()">⇄ Перемешать</button></div>
  <div class="track"><div style="width:${100*(index+1)/deck.length}%"></div></div>
  <div class="row"><button id="sound" class="circle soft" aria-label="Прослушать" onclick="speak()">${icon('M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 6q6 6 0 12')}</button><small>${current[2].toUpperCase()}</small><button aria-label="Избранное" aria-pressed="${starred}" class="circle ${starred?'yellow':''}" onclick="star(this)">${icon('M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z')}</button></div>
  <div class="card"><div class="word">${front}</div><div id="answers" aria-live="polite"></div></div>`
  $('sound').parentElement.insertAdjacentHTML('afterend','<div class="muted" id="soundStatus" role="status"></div>')
  const a=$('answers')
  if(!page){
    a.innerHTML=`<p>${side?'Как это по-фински?':'Как это по-русски?'}</p><button class="primary" onclick="reveal()">Показать перевод</button><button class="bare" style="margin:auto" onclick="mark(false)">Повторить позже →</button>`
    return
  }
  if(test===2){
    a.innerHTML='<form><input required aria-label="Ответ" placeholder="Введите перевод" autocomplete="off"><button class="primary">Проверить</button></form>'
    a.firstChild.onsubmit=e=>{
      e.preventDefault()
      const v=a.querySelector('input').value.trim()
      if(v)feedback(normal(v)===normal(back),v)
    }
    return
  }
  const wrong=[...new Set(shuffle(all.filter(w=>normal(w[side])!==normal(current[side]))).map(w=>w[1-side]).filter(v=>normal(v)!==normal(back)))]
  const option=Math.random()<.5?back:wrong[0]
  a.innerHTML=(test?`<h2>${escapeText(option)}</h2>`:'<p>Выберите перевод</p>')+'<div class="grid"></div>'
  const labels=test?['Верно','Неверно']:shuffle([back,...wrong.slice(0,3)])
  labels.forEach((v,i)=>{
    const b=document.createElement('button')
    b.textContent=v
    b.onclick=()=>feedback(test?((option===back)===(i===0)):v===back,v)
    a.lastChild.append(b)
  })
}
function normal(v){return v.trim().toLowerCase().replace(/ё/g,'е').replace(/[.!?]+$/,'')}
let player, utterance, timeout
function stopAudio(){
  clearTimeout(timeout)
  if(player){player.pause();player=null}
  if(utterance){utterance=null;window.speechSynthesis.cancel()}
  $('sound')?.classList.remove('playing')
}
function speak(){
  stopAudio()
  const button=$('sound'), status=$('soundStatus')
  const lang=side?'ru-RU':'fi-FI'
  status.textContent=''
  button.classList.add('playing')
  function failed(){
    stopAudio()
    status.textContent='Не удалось воспроизвести звук. Проверьте подключение и наличие голоса '+lang+' на устройстве.'
  }
  function synthesize(){
    const engine=window.speechSynthesis
    if(!engine||!window.SpeechSynthesisUtterance)return failed()
    const msg=utterance=new SpeechSynthesisUtterance(current[side])
    msg.lang=lang
    msg.rate=0.9
    const voice=engine.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2)))
    if(voice)msg.voice=voice
    msg.onend=()=>{if(msg===utterance){utterance=null;stopAudio()}}
    msg.onerror=()=>{if(msg===utterance)failed()}
    msg.onstart=()=>clearTimeout(timeout)
    timeout=setTimeout(failed,6000)
    engine.resume()
    engine.speak(msg)
  }
  const i=base.indexOf(current)
  if(i<0)return synthesize()
  const audio=player=new Audio('audio/'+lang.slice(0,2)+i+'.mp3')
  function fallback(){
    if(player!==audio)return
    clearTimeout(timeout)
    audio.pause()
    player=null
    synthesize()
  }
  audio.onended=()=>{if(player===audio)stopAudio()}
  audio.onerror=fallback
  audio.onplaying=()=>{if(player===audio)clearTimeout(timeout)}
  timeout=setTimeout(fallback,8000)
  audio.play().catch(fallback)
}
function update(k,yes){
  data[k]=data[k].filter(v=>v!==current[0])
  if(yes)data[k].push(current[0])
  save()
}
function star(b){
  const on=b.classList.toggle('yellow')
  b.setAttribute('aria-pressed',on)
  update('stars',on)
}
function reveal(){
  $('answers').innerHTML=`<h2>${escapeText(current[1-side])}</h2><div class="row center"><button onclick="mark(false)">↻ Повторить</button><button class="good" onclick="mark(true)">✓ Знаю</button></div>`
}
function mark(ok){
  if(!ok)missed.push(current)
  update('repeat',!ok)
  index++
  if(!page)draw()
}
function feedback(ok,v){
  $('answers').innerHTML=`<p class="${ok?'good':'bad'}">${ok?'Правильно!':'Ваш ответ — '+escapeText(v)}</p><h2>${escapeText(current[1-side])}</h2><button class="primary" onclick="draw()">Далее →</button>`
  mark(ok)
}
$('form').onsubmit=e=>{
  e.preventDefault()
  const f=e.target,fi=f.fi.value.trim(),ru=f.ru.value.trim()
  if(!fi||!ru||all.some(w=>normal(w[0])===normal(fi)))return alert('Заполните оба поля и проверьте, нет ли такого слова в словаре.')
  data.words.unshift([fi,ru,'Мои слова'])
  save()
  f.reset()
  $('editor').close()
  $('topic').value='Мои слова'
  start(2)
}
function session(user){
  stopAudio()
  $('app').hidden=true
  $('editor').close()
  $('form').reset()
  $('box').replaceChildren()
  $('account').textContent=''
  $('gate').hidden=!!user
  $('status').textContent=''
  key=data=deck=all=current=missed=null
  if(!user)return
  key='koulu-v1-'+user.uid
  data=JSON.parse(localStorage.getItem(key))||{words:[],repeat:[],stars:[]}
  $('account').textContent=user.email
  $('topic').selectedIndex=0
  side=0
  start(0,0)
  $('app').hidden=false
}
try{
  firebase.initializeApp(window.RS_FIREBASE_CONFIG)
  auth=firebase.auth()
  auth.onAuthStateChanged(session)
  $('login').disabled=false
  $('login').onclick=async()=>{
    try{await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider())}
    catch(e){$('status').textContent=e.code==='auth/unauthorized-domain'?'Этот адрес не подключён к Firebase.':'Вход не выполнен. Разрешите всплывающие окна и попробуйте снова.'}
  }
}catch{$('status').textContent='Не удалось загрузить Firebase. Проверьте подключение и обновите страницу.'}
