import catalog from './catalog.mjs'

// Scope every score to the shared course. No individual words or IDs leave D1.
async function board(db,uid,body,reply){
  if(!body||typeof body!=='object'||Array.isArray(body))return reply(400)
  const batch=[]
  if('alias' in body){
    if(typeof body.alias!=='string')return reply(400)
    const name=body.alias.trim()
    if(name.length>32||/[@\p{C}]/u.test(name))return reply(400)
    batch.push(db.prepare(`INSERT INTO progress VALUES (?,'profile','alias',?,0)
      ON CONFLICT(uid,kind,word) DO UPDATE SET val=excluded.val`).bind(uid,name))
  }
  batch.push(db.prepare(`WITH course AS (SELECT value AS term FROM json_each(?))
    SELECT uid=? AS mine, MAX(CASE WHEN kind='profile' AND word='alias' THEN val ELSE '' END) AS alias,
      SUM(CASE WHEN kind='result' AND val='known' AND word IN (SELECT term FROM course) THEN 1 ELSE 0 END) AS learned
    FROM progress GROUP BY uid HAVING mine=1 OR MAX(kind='result' AND word IN (SELECT term FROM course))=1 OR alias!=''
    ORDER BY learned DESC,alias`).bind(JSON.stringify(catalog),uid))
  const rows=(await db.batch(batch)).at(-1).results
  if(!rows.some(r=>r.mine))rows.push({mine:1,alias:'',learned:0})
  return reply(200,{total:catalog.length,rows})
}
const project='riveria-sanasto-community-test'
const bytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
const decode=s=>JSON.parse(new TextDecoder().decode(bytes(s)))
let keys,expires=0
async function verify(token){
  const [a,b,c,extra]=token.split('.')
  const h=decode(a), p=decode(b), now=Date.now()/1000
  if(extra!==undefined||h.alg!=='RS256'||p.aud!==project||p.iss!=='https://securetoken.google.com/'+project||
    !(p.exp>now&&p.iat<=now+30&&p.auth_time<=now+30)||typeof p.sub!=='string'||!p.sub||p.firebase?.sign_in_provider!=='google.com')return
  if(now>=expires){
    const res=await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com')
    if(!res.ok)throw Error('keys')
    keys=(await res.json()).keys
    expires=now+1800
  }
  const jwk=keys.find(k=>k.kid===h.kid)
  if(!jwk)return
  const alg='RSASSA-PKCS1-v1_5'
  const key=await crypto.subtle.importKey('jwk',jwk,{name:alg,hash:'SHA-256'},false,['verify'])
  if(await crypto.subtle.verify(alg,key,bytes(c),new TextEncoder().encode(a+'.'+b)))return p.sub
}
export default {async fetch(req,env){
  const headers={'Access-Control-Allow-Origin':'https://sanastoyhteiso.github.io','Access-Control-Allow-Headers':'authorization,content-type','Access-Control-Allow-Methods':'POST,OPTIONS','Cache-Control':'no-store'}
  const reply=(status,data=null)=>Response.json(data,{status,headers})
  if(req.method==='OPTIONS')return new Response(null,{headers})
  const path=new URL(req.url).pathname
  if(req.method!=='POST'||!['/sync','/board'].includes(path))return reply(404)
  const uid=await verify((req.headers.get('Authorization')||'').slice(7)).catch(()=>null)
  if(!uid)return reply(401)
  const edits=await req.json().catch(()=>null)
  if(path==='/board')return board(env.DB,uid,edits,reply)
  if(!Array.isArray(edits)||edits.length>30)return reply(400)
  const batch=[]
  for(const row of edits){
    if(!Array.isArray(row))return reply(400)
    const [kind,w,v,t]=row
    if(typeof w!=='string'||!w||w.length>100||typeof v!=='string'||!v||v.length>100||
       !Number.isSafeInteger(t)||t<0||t>Date.now()+300000||
       !(kind==='word'||kind==='star'&&['yes','no'].includes(v)||kind==='result'&&['known','repeat'].includes(v)))return reply(400)
    batch.push(env.DB.prepare('INSERT INTO progress VALUES(?,?,?,?,?) ON CONFLICT(uid,kind,word) DO UPDATE SET val=excluded.val,stamp=excluded.stamp WHERE excluded.stamp>progress.stamp').bind(uid,kind,w,v,t))
  }
  batch.push(env.DB.prepare("SELECT kind,word,val,stamp FROM progress WHERE uid=? AND kind!='profile'").bind(uid))
  const results=await env.DB.batch(batch)
  return reply(200,results.at(-1).results.map(r=>[r.kind,r.word,r.val,r.stamp]))
}}
