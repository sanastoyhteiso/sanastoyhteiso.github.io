let profile
function counters(){
  const total=base.length+data.words.length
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
function syncNow(){
  $('sync').textContent='На устройстве'
  $('sync').disabled=true
}
