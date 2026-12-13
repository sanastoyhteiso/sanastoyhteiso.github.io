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
const groups=['Все темы',...Object.keys(topics),'Мои слова','Избранное','Повторить','Выученные']
$('topic').innerHTML=groups.map(g=>`<option>${g}</option>`).join('')
function reviewKnown(){
  $('settings').close()
  $('topic').value='Выученные'
  start(0)
}
function start(p=page,t=test){
  $('box').classList.remove('study')
  page=p
  test=t
  const names=['Карточки','Тесты','Словарь']
  $('tabs').innerHTML=names.map((n,i)=>`<button class="${i===p?'active':''}" onclick="start(${i})">${icon(paths[i])}${n}</button>`).join('')
  $('tabs').insertAdjacentHTML('beforeend',`<button onclick="$('editor').showModal()">${icon('M12 3v18M3 12h18')}Добавить</button><button onclick="openSettings()">${icon('M4 12h1m6 0h1m6 0h1')}Ещё</button>`)
  $('mode').hidden=p!==1
  $('mode').innerHTML=['1 из 4','Да / Нет','Написать'].map((n,i)=>`<button class="${i===t?'active':''}" onclick="start(1,${i})">${n}</button>`).join('')
  $('direction').textContent=side?'RU ⇄ FI':'FI ⇄ RU'
  all=vocabulary()
  const g=$('topic').value
  deck=all.filter(w=>g==='Все темы'||g===w[2]||(g==='Мои слова'&&data.words.some(x=>x[0]===w[0]))||(g==='Избранное'&&data.stars.includes(w[0]))||(g==='Повторить'&&data.repeat.includes(w[0])))
  if(g==='Выученные')deck=all.filter(w=>data.known.includes(w[0]))
  const total=deck.length
  if(p!==2&&g!=='Выученные')deck=deck.filter(w=>!data.known.includes(w[0]))
  if(total&&!deck.length){
    stopAudio()
    $('box').innerHTML='<div class="card"><h2>Все слова в подборке выучены!</h2><button class="primary" onclick="reviewKnown()">Повторить выученные</button></div>'
    return
  }
  if(p===1)deck=shuffle(deck).slice(0,10)
  reset()
}
function reset(){
  missed=[]
  index=0
  draw()
}
function listenButton(text){
  const button=document.createElement('button')
  button.className='listen circle soft'
  button.setAttribute('aria-label','Прослушать по-фински — '+text)
  button.innerHTML=icon('M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 6q6 6 0 12')
  button.dataset.fi=text
  button.setAttribute('onclick','speak(this,this.dataset.fi)')
  return button.outerHTML
}
const pair=w=>`<div class="pair">${listenButton(w[0])}<b>${data.known.includes(w[0])?'<span class="done">✓ </span>':''}${escapeText(w[side])}</b><span>${escapeText(w[1-side])}</span></div>`
function search(q){
  stopAudio()
  $('list').innerHTML=deck.filter(w=>w.slice(0,2).some(v=>v.toLowerCase().includes(q.trim().toLowerCase()))).map(pair).join('')||'Ничего не найдено'
}
function draw(){
  scheduleFit()
  stopAudio()
  const box=$('box')
  box.classList.remove('study')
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
    box.innerHTML=`<h2>${page?'Верных ответов':'Знаю'} — ${deck.length-missed.length} из ${deck.length}</h2><div class="row">${missed.length?'<button class="primary" onclick="deck=missed;reset()">Повторить ошибки</button>':''}<button onclick="start()">Дальше</button></div>${missed.map(pair).join('')}`
    return
  }
  const front=escapeText(current[side])
  const back=current[1-side]
  const starred=data.stars.includes(current[0])
  box.innerHTML=`<div class="row"><b>${page?'Вопрос':'Карточка'} ${index+1} из ${deck.length}</b><button class="bare" onclick="deck=shuffle(deck.slice(index));reset()">⇄ Перемешать</button></div>
  <div class="track"><div style="width:${100*(index+1)/deck.length}%"></div></div>
  <div class="row"><button id="sound" class="circle soft" aria-label="Прослушать по-фински" onclick="speak()">${icon('M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 6q6 6 0 12')}</button><small>${current[2].toUpperCase()}</small><button aria-label="Избранное" aria-pressed="${starred}" class="circle ${starred?'yellow':''}" onclick="star(this)">${icon('M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z')}</button></div>
  <div class="card"><div class="word">${front}</div><div id="answers" aria-live="polite"></div></div>`
  $('sound').parentElement.insertAdjacentHTML('afterend','<div class="muted" id="soundStatus" role="status"></div>')
  const a=$('answers')
  if(!page){
    box.classList.add('study')
    $('sound').before(document.createElement('span'))
    a.before($('sound'))
    box.querySelector('.word').classList.toggle('long',current[side].length>14)
    a.innerHTML=`${example(false)}<button class="primary" onclick="reveal()">Показать перевод</button><button class="bare" style="margin:auto" onclick="mark(false)">Повторить позже →</button>`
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
  const wrong=[...new Set(shuffle(all.filter(w=>normal(w[side])!==normal(current[side]))).sort((a,b)=>Number(b[2]===current[2])-Number(a[2]===current[2])).map(w=>w[1-side]).filter(v=>normal(v)!==normal(back)))]
  const option=Math.random()<.5?back:wrong[0]
  a.innerHTML=(test?`<h2>${escapeText(option)}${side?listenButton(option):''}</h2>`:'<p>Выберите перевод</p>')+'<div class="grid"></div>'
  const labels=test?['Верно','Неверно']:shuffle([back,...wrong.slice(0,3)])
  labels.forEach((v,i)=>{
    const b=document.createElement('button')
    b.textContent=v
    b.onclick=()=>feedback(test?((option===back)===(i===0)):v===back,v)
    if(side&&!test){
      const wrap=document.createElement('div')
      wrap.className='voiceOption'
      wrap.append(b)
      wrap.insertAdjacentHTML('beforeend',listenButton(v))
      a.lastChild.append(wrap)
    }else a.lastChild.append(b)
  })
}
function normal(v){return v.trim().toLowerCase().replace(/ё/g,'е').replace(/[.!?]+$/,'')}
let utterance,timeout,player,activeButton
function stopAudio(){
  clearTimeout(timeout)
  if(utterance){utterance=null;window.speechSynthesis?.cancel()}
  if(player){player.pause();player=null}
  activeButton?.classList.remove('playing')
  activeButton=null
  document.querySelector('.voiceError')?.remove()
}
window.speechSynthesis?.getVoices()
function speak(button=$('sound'),text=current[0]){
  stopAudio()
  activeButton=button
  button.classList.add('playing')
  function failed(){
    stopAudio()
    const warning=document.createElement('div')
    warning.className='muted voiceError'
    warning.setAttribute('role','status')
    warning.textContent='Не удалось озвучить. Проверьте интернет или установите финский голос на устройстве.'
    button.parentElement.after(warning)
  }
  function systemVoice(){
    const engine=window.speechSynthesis
    const voices=engine?.getVoices().filter(v=>/^fi([-_]FI)?$/i.test(v.lang))||[]
    const voice=voices.find(v=>v.localService)||voices[0]
    if(!voice)return failed()
    const msg=utterance=new SpeechSynthesisUtterance(text)
    msg.voice=voice
    msg.lang='fi-FI'
    msg.rate=0.88
    msg.onend=()=>{if(msg===utterance){utterance=null;stopAudio()}}
    msg.onerror=()=>{if(msg===utterance)failed()}
    msg.onstart=()=>{if(msg===utterance)clearTimeout(timeout)}
    timeout=setTimeout(failed,6000)
    engine.resume()
    engine.speak(msg)
  }
  const id=typeof recordings!=='undefined'&&recordings.get(text)
  if(!id)return systemVoice()
  const audio=player=new Audio('finnish/'+id+'.mp3')
  function fallback(){
    if(player!==audio)return
    clearTimeout(timeout)
    player=null
    audio.pause()
    systemVoice()
  }
  audio.onended=()=>{if(player===audio)stopAudio()}
  audio.onerror=fallback
  audio.onplaying=()=>{if(player===audio)clearTimeout(timeout)}
  timeout=setTimeout(fallback,10000)
  audio.play().catch(fallback)
}
function star(b){
  const on=b.classList.toggle('yellow')
  b.setAttribute('aria-pressed',on)
  change('star',current[0],on?'yes':'no')
}
function example(open){
  const pair=typeof examples==='undefined'?null:examples.get(current[0])
  if(!pair)return open?'':'<p>Вспомните перевод</p>'
  const sentence=pair[side]
  const term=current[side]
  const pos=sentence.toLowerCase().indexOf(term.toLowerCase())
  const end=pos+term.length
  const text=pos<0?escapeText(sentence):escapeText(sentence.slice(0,pos))+'<b>'+escapeText(sentence.slice(pos,end))+'</b>'+escapeText(sentence.slice(end))
  const hint=side?'Как это по-фински?':'Как это по-русски?'
  return `<div class="example">${text}<br><span class="muted">${open?escapeText(pair[1-side]):hint}</span></div>`
}
function reveal(){
  scheduleFit()
  $('answers').innerHTML=`<h2>${escapeText(current[1-side])}</h2>${example(true)}<div class="row center"><button onclick="mark(false)">↻ Повторить</button><button class="good" onclick="mark(true)">✓ Знаю</button></div>`
}
function mark(ok){
  if(!ok)missed.push(current)
  change('result',current[0],ok?'known':'repeat')
  index++
  if(!page)draw()
}
function feedback(ok,v){
  scheduleFit()
  $('answers').innerHTML=`<p class="${ok?'good':'bad'}">${ok?'Правильно!':'Ваш ответ — '+escapeText(v)}</p><h2>${escapeText(current[1-side])}</h2><button class="primary" onclick="draw()">Далее →</button>`
  mark(ok)
}
$('form').onsubmit=e=>{
  e.preventDefault()
  const f=e.target,fi=f.fi.value.trim(),ru=f.ru.value.trim()
  if(!fi||!ru||all.some(w=>normal(w[0])===normal(fi)))return alert('Заполните оба поля и проверьте, нет ли такого слова в словаре.')
  change('word',fi,ru)
  f.reset()
  $('editor').close()
  $('topic').value='Мои слова'
  start(2)
}
function session(user){
  stopAudio()
  clearProfile()
  profile=null
  $('settings').close()
  ;(user?$('themeSlot'):document.body).prepend($('themeBar'))
  $('app').hidden=true
  $('editor').close()
  $('form').reset()
  $('box').replaceChildren()
  $('account').textContent=''
  $('gate').hidden=!!user
  $('status').textContent=''
  key=data=deck=all=current=missed=null
  if(!user){$('login').disabled=false;return}
  key='koulu-v1-'+user.uid
  data=JSON.parse(localStorage.getItem(key))||{words:[],repeat:[],stars:[]}
  prepare(user)
  showName(user)
  $('account').textContent=user.email
  $('topic').selectedIndex=0
  side=0
  const initial=profile
  $('status').textContent='Загружаем прогресс…'
  $('gate').hidden=false
  $('login').disabled=true
  syncNow().then(()=>{
    if(initial!==profile)return
    start(0,0)
    $('app').hidden=false
    $('gate').hidden=true
  })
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
}catch(e){console.error(e);$('status').textContent='Не удалось загрузить Firebase. Проверьте подключение и обновите страницу.'}

// Fit actual glyphs, not character counts. Keep phrases on natural word boundaries.
function fitPrompt(){
  const word=$('box').querySelector('.word')
  if(!word||!word.clientWidth)return
  const style=getComputedStyle(word)
  const width=word.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight)
  const parts=word.textContent.trim().split(/\s+/)
  const lines=parts.length===1?1:parts.length>5?3:2
  const min=innerHeight<370?16:18
  let low=min,high=Math.round(Math.min(width*.27,innerHeight*.135,158))
  if(parts.length>1)high=Math.min(high,Math.round(width*.14))
  word.style.overflowWrap='normal'
  const measure=document.createRange()
  measure.selectNodeContents(word)
  // Integer sizes prevent rounding differences across Safari and Chrome.
  while(low<high){
    const size=Math.ceil((low+high)/2)
    word.style.fontSize=size+'px'
    const tooTall=word.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)>size*1.09*lines+1
    const tooWide=Array.from(measure.getClientRects()).some(r=>r.width>width*.97)
    if(tooTall||tooWide||word.scrollWidth>word.clientWidth||$('app').offsetHeight>innerHeight)high=size-1
    else low=size
  }
  word.style.fontSize=low+'px'
  word.style.removeProperty('overflow-wrap')
}
let fitFrame
function scheduleFit(){
  cancelAnimationFrame(fitFrame)
  fitFrame=requestAnimationFrame(fitPrompt)
}
window.addEventListener('resize',scheduleFit)
document.fonts?.ready.then(scheduleFit)
