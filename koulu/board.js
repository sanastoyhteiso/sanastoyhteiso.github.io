let boardRequest=0
function clearProfile(){
  boardRequest++
  for(const id of ['username','profileName','scores','boardStatus'])$(id).replaceChildren()
  $('aliasForm').reset()
}
function showName(user){
  const name=user.displayName?.trim()||'Мой профиль'
  $('username').textContent=name
  $('username').title=name
  $('profileName').textContent=name
}
function openSettings(){
  const dialog=$('settings')
  dialog.showModal()
  dialog.scrollTop=0
  $('scores').replaceChildren()
  $('aliasForm').reset()
  loadBoard()
}
function renderBoard({rows,total}){
  const list=$('scores')
  list.replaceChildren()
  for(const {alias,learned,mine} of rows){
    const row=document.createElement('div')
    row.className='score'+(mine?' self':'')
    const label=document.createElement('b')
    label.textContent=mine?(alias?alias+' · Вы':'Вы'):(alias||'Участник')
    const value=document.createElement('span')
    const pct=(100*learned/total).toLocaleString('ru-RU',{maximumFractionDigits:1})
    value.textContent=learned+' из '+total+' · '+pct+'%'
    const bar=document.createElement('progress')
    bar.max=total
    bar.value=learned
    bar.setAttribute('aria-label',label.textContent)
    row.append(label,value,bar)
    list.append(row)
    if(mine)$('alias').value=alias
  }
}
async function loadBoard(update){
  const request=++boardRequest
  const user=profile.user
  const status=$('boardStatus')
  const controls=[$('alias'),$('saveAlias'),$('settings').querySelector('[aria-label="Обновить прогресс"]')]
  controls.forEach(c=>c.disabled=true)
  status.textContent='Загружаем результаты…'
  try{
    const token=await user.getIdToken()
    if(request!==boardRequest)return
    const response=await fetch(new URL('/board',endpoint),{
      method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify(update||{}),signal:AbortSignal.timeout?.(12000)
    })
    if(!response.ok)throw Error()
    const result=await response.json()
    if(request!==boardRequest)return
    renderBoard(result)
    status.textContent=(update?'Сохранено. ':'')+(data.queue.length?'Есть несинхронизированные ответы.':'')
  }catch{
    if(request===boardRequest)status.textContent=update?'Не удалось сохранить имя. Попробуйте ещё раз.':'Не удалось загрузить результаты. Нажмите ↻ для повтора.'
  }finally{
    if(request===boardRequest)controls.forEach(c=>c.disabled=false)
  }
}
document.getElementById('aliasForm').onsubmit=e=>{
  e.preventDefault()
  const alias=$('alias').value.trim()
  if(/[@\p{C}]/u.test(alias)){
    $('boardStatus').textContent='Укажите имя или псевдоним без адреса почты.'
    return
  }
  loadBoard({alias})
}
