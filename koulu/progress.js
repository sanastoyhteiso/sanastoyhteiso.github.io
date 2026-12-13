const endpoint='https://koulu-progress.velardream.workers.dev/sync'
let profile
function vocabulary(){
  return [...base,...data.words.filter(w=>!base.some(b=>b[0]===w[0]))]
}
function counters(){
  const total=vocabulary().length
  $('count').textContent='Выучено '+data.known.length+' из '+total
  $('meter').value=data.known.length/total
}
function persist(){
  try{localStorage.setItem(key,JSON.stringify(data))}
  catch{$('sync').textContent='Память заполнена'}
  counters()
}
function applyRow([kind,w,v]){
  if(kind==='word'){
    const existing=data.words.find(x=>x[0]===w)
    if(existing)existing[1]=v
    else data.words.unshift([w,v,'Мои слова'])
    return
  }
  for(const name of kind==='star'?['stars']:['known','repeat']){
    data[name]=data[name].filter(x=>x!==w)
    if(name===v||name==='stars'&&v==='yes')data[name].push(w)
  }
}
function record(kind,w,v,t=Date.now()){
  const row=[kind,w,v,t]
  applyRow(row)
  data.queue=data.queue.filter(x=>x[0]!==kind||x[1]!==w)
  data.queue.push(row)
}
function change(...args){
  record(...args)
  persist()
  syncNow()
}
function prepare(user){
  profile={user,busy:false}
  data.known??=[]
  if(!data.queue){
    data.queue=[]
    for(const [w,v] of [...data.words])record('word',w,v,1)
    for(const w of [...data.stars])record('star',w,'yes',1)
    for(const w of [...data.repeat])record('result',w,'repeat',1)
  }
  persist()
}
async function syncNow(){
  const ctx=profile
  if(!ctx||ctx.busy)return
  ctx.busy=true
  $('sync').textContent='Синхронизация…'
  try{
    do{
      const batch=data.queue.slice(0,30)
      const token=await ctx.user.getIdToken()
      if(ctx!==profile)return
      const res=await fetch(endpoint,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(batch),signal:AbortSignal.timeout?.(10000)})
      if(!res.ok)throw Error()
      const rows=await res.json()
      if(ctx!==profile)return
      data.queue=data.queue.filter(r=>!batch.includes(r))
      const before=JSON.stringify([data.words,data.known.slice().sort(),data.repeat.slice().sort(),data.stars.slice().sort()])
      for(const row of rows)applyRow(row)
      for(const row of data.queue)applyRow(row)
      persist()
      if(!$('app').hidden&&before!==JSON.stringify([data.words,data.known.slice().sort(),data.repeat.slice().sort(),data.stars.slice().sort()]))start()
    }while(data.queue.length)
    $('sync').textContent='✓ В облаке'
  }catch{
    if(ctx===profile)$('sync').textContent='Только здесь · Повторить'
  }finally{ctx.busy=false}
}
addEventListener('online',syncNow)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()})
setInterval(()=>{if(!document.hidden)syncNow()},60000)
