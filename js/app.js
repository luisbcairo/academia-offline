(function(){
"use strict";
/* ---------- catálogo ---------- */
const EQUIP=[
 {id:'corpo',n:'Peso corporal',s:'Sempre disponível',fixed:true,i:'<circle cx="12" cy="4.5" r="2.3"/><path d="M12 7.5v7M6.5 10.5h11M12 14.5l-4 6.5M12 14.5l4 6.5"/>'},
 {id:'halter',n:'Halteres',i:'<path d="M3.5 9v6M6.5 6.5v11M17.5 6.5v11M20.5 9v6M6.5 12h11"/>'},
 {id:'barra',n:'Barra',s:'Olímpica / reta / trap bar',i:'<path d="M1.5 12h21M5 6.5v11M8 8v8M16 8v8M19 6.5v11"/>'},
 {id:'barraW',n:'Barra W',s:'Barra EZ',i:'<path d="M1.5 12h4l2-2 2 4 2-4 2 4 2-4 2 2h4.5M4 7v10M20 7v10"/>'},
 {id:'kettle',n:'Kettlebell',i:'<path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><circle cx="12" cy="15.5" r="5.5"/>'},
 {id:'anilha',n:'Anilha',i:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.2"/>'},
 {id:'elastico',n:'Elástico',s:'Faixa / tubo',i:'<path d="M4 19C7 7 17 7 20 19"/><path d="M2.5 19h3M18.5 19h3"/>'},
 {id:'banco',n:'Banco',s:'Reto / inclinado',i:'<path d="M3 10h18v3H3zM6 13v6M18 13v6"/>'},
 {id:'fixa',n:'Barra fixa',i:'<path d="M2.5 5h19M6 5v16M18 5v16"/>'},
 {id:'paralelas',n:'Paralelas',s:'Para mergulho',i:'<path d="M3 9h7M14 9h7M5 9v12M8 9v12M16 9v12M19 9v12"/>'},
 {id:'polia',n:'Polia / cabo',s:'Crossover, pulley',i:'<circle cx="12" cy="5" r="2.3"/><path d="M12 7.3V17M9 17h6M4 3v18M20 3v18"/>'},
 {id:'maquina',n:'Máquinas',s:'Leg press, extensora…',i:'<rect x="4" y="3" width="6" height="18"/><path d="M10 8h8M14 8v8M10 16h8"/>'},
 {id:'smith',n:'Smith',i:'<path d="M4 3v18M20 3v18M4 10h16M7 8v4M17 8v4"/>'},
 {id:'cardio',n:'Aparelhos de cardio',s:'Esteira, bike, elíptico, remo',i:'<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8M9 9h-2M14 9l-1-3h2"/>'},
 {id:'medball',n:'Medicine ball',i:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 2.5 3 14.5 0 17M12 3.5c-3 2.5-3 14.5 0 17"/>'},
 {id:'bola',n:'Bola suíça',i:'<circle cx="12" cy="11" r="8"/><path d="M6 20h12"/>'},
 {id:'suspensao',n:'Fita de suspensão',s:'TRX',i:'<path d="M12 2v6M12 8l-5 10M12 8l5 10M5 18h4M15 18h4"/>'},
 {id:'caixa',n:'Caixa de salto',i:'<path d="M4 9h16v11H4zM4 9l3-4h10l3 4"/>'},
 {id:'roda',n:'Roda abdominal',i:'<circle cx="12" cy="12" r="6"/><path d="M2 12h20"/>'},
 {id:'corda',n:'Corda',s:'Pular / naval',i:'<path d="M5 4v5M19 4v5M5 9c0 14 14 14 14 0"/>'}
];
const GROUPS={push:'Empurrar',pull:'Puxar',legs:'Pernas',core:'Core',cardio:'Cardio'};
const MUSC=[
 {id:'peito',n:'Peito',g:'push'},{id:'ombros',n:'Ombros',g:'push'},{id:'triceps',n:'Tríceps',g:'push'},
 {id:'costas',n:'Costas',g:'pull'},{id:'biceps',n:'Bíceps',g:'pull'},{id:'trapezio',n:'Trapézio',g:'pull'},{id:'antebraco',n:'Antebraço',g:'pull'},
 {id:'quad',n:'Quadríceps',g:'legs'},{id:'post',n:'Posterior de coxa',g:'legs'},{id:'gluteo',n:'Glúteos',g:'legs'},{id:'adutores',n:'Adutores',g:'legs'},{id:'pant',n:'Panturrilha',g:'legs'},
 {id:'abdomen',n:'Abdômen',g:'core'},{id:'lombar',n:'Lombar',g:'core'},
 {id:'cardio',n:'Cardio',g:'cardio'}
];
const MBY=Object.fromEntries(MUSC.map(m=>[m.id,m]));
const LEVELS={b:'Iniciante',i:'Intermediário',e:'Avançado'};
const LVORD={b:0,i:1,e:2};
// Catálogo: free-exercise-db (domínio público) + textos do openGym (MIT/AGPL-3.0); fotos só da free-exercise-db
let EX=[],EXBY={},EXREADY=false,EXERR=false;
const SHEET=100,COLS=10;let NFRAMES=0;
function thumbStyle(k){const s=Math.floor(k/SHEET),p=k%SHEET;const n=Math.min(SHEET,NFRAMES-s*SHEET);const rows=Math.ceil(n/COLS);
  const c=p%COLS,r=Math.floor(p/COLS);
  return `background-image:url(${sheetPath(s)});background-size:${COLS*100}% ${rows*100}%;background-position:${c/(COLS-1)*100}% ${rows>1?r/(rows-1)*100:0}%`}
const sheetPath=s=>'img/s'+String(s).padStart(2,'0')+'.webp';
const thumb=(x,cls='')=>!x?'':x.k!=null?`<span class="thumb ${cls}" aria-hidden="true"><i style="${thumbStyle(x.k*2)}"></i><i style="${thumbStyle(x.k*2+1)}"></i></span>`:`<span class="thumb noimg ${cls}" aria-hidden="true">${svg((EQUIP.find(q=>q.id===x.e[0])||EQUIP[0]).i)}</span>`;
async function loadCatalog(){
  try{const r=await fetch('catalogo.json');if(!r.ok)throw new Error(r.status);const d=await r.json();
    EX=d.map(a=>({id:a[0],n:a[1],en:a[2],m:a[3],s:a[4],e:a[5],lv:a[6],mech:a[7],ess:!!a[8],src:a[9],k:a[10]}));
    NFRAMES=EX.filter(x=>x.k!=null).length*2;EXBY=Object.fromEntries(EX.map(e=>[e.id,e]));EXREADY=true;
  }catch(e){EXERR=true}
  render();
  if(EXREADY)setTimeout(loadIns,1500);
}
const ICONS={
 build:'<path d="M4 6h16M4 12h10M4 18h7"/><path d="M17 14v6M14 17h6"/>',
 live:'<path d="M3.5 9v6M6.5 6.5v11M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
 hist:'<rect x="3" y="4.5" width="18" height="16" rx="1.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
 peso:'<path d="M4 20h16M6 20l2-12h8l2 12"/><circle cx="12" cy="5" r="2"/>',
 shuffle:'<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
 up:'<path d="M6 15l6-6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M8.5 20h7M10 17h4"/>',
 play:'<path d="M8 5.5v13l11-6.5z"/>',
 stats:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
const svg=(p,c='')=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="${c}">${p}</svg>`;

/* ---------- utilidades ---------- */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:NaN};
const fmt=(n,d=1)=>isFinite(n)?n.toLocaleString('pt-BR',{maximumFractionDigits:d}):'–';
const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const parseDay=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const MES=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
let toastT;function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,2600)}

/* ---------- armazenamento: tudo fica neste aparelho ---------- */
const DEF_SETTINGS={equipment:['corpo','halter','banco','elastico'],goalKg:null,heightCm:null,level:'i',alert:'both',split:null,lastBackup:null};
const S={settings:{...DEF_SETTINGS},sessions:[],weights:[],templates:[],measures:[],saveErr:false};
const KEY='academia-offline:v1';
const COLLS=['sessions','weights','templates','measures'];
function loadStore(){
  const d=LS.get(KEY)||{};
  S.settings={...DEF_SETTINGS,...(d.settings||{})};
  for(const c of COLLS)S[c]=Array.isArray(d[c])?d[c]:[];
}
let askedPersist=false;
function persist(){
  try{
    localStorage.setItem(KEY,JSON.stringify({v:1,settings:S.settings,sessions:S.sessions,weights:S.weights,templates:S.templates,measures:S.measures}));
    S.saveErr=false;
  }catch(e){S.saveErr=true;toast('O espaço do aparelho para o app acabou. Exporte um backup e apague registros antigos.')}
  if(!askedPersist){askedPersist=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
  renderSync();
}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function saveSettings(){persist()}
function setItem(col,id,obj){
  const clean=JSON.parse(JSON.stringify(obj));delete clean.id;
  const i=S[col].findIndex(x=>x.id===id);const v={id,...clean};if(i<0)S[col].push(v);else S[col][i]=v;
  persist();render();
}
async function addItem(col,obj){const id=uid();setItem(col,id,obj);return id}
async function delItem(col,id){S[col]=S[col].filter(x=>x.id!==id);persist();render()}
function renderSync(){
  const el=document.getElementById('sync');if(!el)return;
  el.textContent=S.saveErr?'Não foi possível salvar':navigator.onLine===false?'Sem internet · tudo funciona':'Salvo neste aparelho';
  el.classList.toggle('warn',S.saveErr);
}
window.addEventListener('online',renderSync);window.addEventListener('offline',renderSync);

/* ---------- backup ---------- */
function backupData(){return {app:'academia-offline',v:1,exportedAt:new Date().toISOString(),settings:S.settings,sessions:S.sessions,weights:S.weights,templates:S.templates,measures:S.measures}}
async function exportBackup(){
  const name='treino-backup-'+todayStr()+'.json';
  const blob=new Blob([JSON.stringify(backupData())],{type:'application/json'});
  let shared=false;
  try{const f=new File([blob],name,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[f]})&&/iPhone|iPad|Android/i.test(navigator.userAgent)){await navigator.share({files:[f],title:'Backup do Diário de Treino'});shared=true}}
  catch(e){if(e&&e.name==='AbortError')return}
  if(!shared){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
  S.settings={...S.settings,lastBackup:new Date().toISOString()};persist();render();toast('Backup gerado: '+name);
}
function parseBackup(txt){
  const d=JSON.parse(txt);
  if(!d||typeof d!=='object')throw new Error('formato');
  const out={settings:d.settings&&typeof d.settings==='object'?d.settings:null};
  for(const c of COLLS)out[c]=Array.isArray(d[c])?d[c].filter(x=>x&&typeof x==='object'&&x.id):[];
  if(!out.settings&&!COLLS.some(c=>out[c].length))throw new Error('vazio');
  return out;
}
function applyBackup(b,mode){
  if(mode==='replace'){for(const c of COLLS)S[c]=b[c];if(b.settings)S.settings={...DEF_SETTINGS,...b.settings}}
  else{for(const c of COLLS)for(const it of b[c])if(!S[c].some(x=>x.id===it.id))S[c].push(it);
    if(b.settings&&!S.settings.split&&b.settings.split)S.settings={...S.settings,split:b.settings.split}}
  persist();render();
}

/* ---------- estado de tela ---------- */
const VIEWS=['montar','treino','historico','progresso','corpo'];
const hashView=()=>{const h=location.hash.slice(1);return h==='peso'?'corpo':h};
const draftSaved=LS.get('diario-treino:draft');
const restSaved=LS.get('diario-treino:rest');
const UI={q:'',onlyImg:false,info:null,view:VIEWS.includes(hashView())?hashView():'montar',step:1,muscles:[],plan:[],tplName:'',tplId:null,slot:null,
  confirm:null,draft:draftSaved||null,rest:restSaved&&restSaved.until>Date.now()?restSaved:null,slotPick:null,splitEdit:false,open:new Set(),work:null,finish:null,data:false,imp:null,liveAdd:false,statMode:'bal',recEx:null,bodyTab:'peso',measSel:'cintura'};
if(UI.draft&&!location.hash)UI.view='treino';
const saveDraft=()=>UI.draft?LS.set('diario-treino:draft',UI.draft):LS.del('diario-treino:draft');
const saveRest=()=>UI.rest?LS.set('diario-treino:rest',UI.rest):LS.del('diario-treino:rest');

/* ---------- lógica ---------- */
const eqSet=()=>new Set(['corpo',...(S.settings.equipment||[])]);
const available=()=>{const q=eqSet();return EX.filter(x=>x.e.every(e=>q.has(e)))};
const availFor=m=>available().filter(x=>x.m.includes(m));
const lvOk=x=>!x.lv||LVORD[x.lv]<=LVORD[S.settings.level||'i'];
const STRENGTH=x=>x.src==='og'?['str','cal','iso','car'].includes(x.mech):!/clean|snatch|jerk|balance|blocks|throw|pass |slam|sprint|hop|bound|leap/i.test(x.en);
function ranked(list){
  const t1=list.filter(x=>x.ess&&lvOk(x)),t2=list.filter(x=>!x.ess&&x.src==='fe'&&lvOk(x)&&STRENGTH(x)),t2b=list.filter(x=>x.src==='og'&&STRENGTH(x));
  const used=new Set([...t1,...t2,...t2b]);const t3=list.filter(x=>!used.has(x));
  return [shuffle(t1),shuffle(t2),shuffle(t2b),shuffle(t3)];
}
// descanso padrão: compostos pesados 2–2,5 min, compostos 1,5–2 min, isolados 1 min
const RESTS=[0,30,45,60,75,90,120,150,180,240,300];
const fmtRest=v=>!v?'Sem':v<60?v+' s':Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
function defaultRest(x,mus){
  if(!x)return 90;
  if(mus==='cardio'||x.m[0]==='cardio')return 0;
  if(x.src==='fe'){if(x.mech==='c')return x.e.includes('barra')||x.e.includes('smith')?150:120;return 60}
  if(x.mech==='iso')return 45;
  return x.s.length>=2?90:60;
}
const mkItem=(x,mus)=>fillItem(mus==='cardio'||x.m[0]==='cardio'?{id:x.id,mus:'cardio',sets:1,reps:'20',rest:0,grp:null}:{id:x.id,mus,sets:3,reps:'10-12',rest:defaultRest(x,mus),grp:null});
const BIG=['peito','costas','quad','ombros','gluteo','post'];
function perMuscle(m,n){if(m==='cardio')return 1;if(n===1)return 5;if(n===2)return BIG.includes(m)?4:3;if(n===3)return BIG.includes(m)?3:2;return BIG.includes(m)?2:1}
function buildPlan(muscles){
  const used=new Set();const plan=[];
  for(const m of muscles){
    const n=perMuscle(m,muscles.length);
    const tiers=ranked(availFor(m).filter(x=>!used.has(x.id)));
    const pick=[];const seenEq=new Set();
    for(const pool of tiers){
      for(const x of pool){if(pick.length>=n)break;const k=x.e.join();if(!seenEq.has(k)){seenEq.add(k);pick.push(x)}}
      for(const x of pool){if(pick.length>=n)break;if(!pick.includes(x))pick.push(x)}
      if(pick.length>=n)break;
    }
    for(const x of pick){used.add(x.id);plan.push(mkItem(x,m))}
  }
  return plan;
}
function genPlan(){UI.plan=buildPlan(UI.muscles)}
function swapFor(p){
  const tiers=ranked(availFor(p.mus).filter(x=>x.id!==p.id&&!UI.plan.some(q=>q.id===x.id)));
  const pool=tiers.find(t=>t.length)||[];
  return pool[0]||null;
}
/* supersérie: itens vizinhos com o mesmo grp formam um bloco */
function normalizeGroups(list){
  const seen=new Set();let i=0;
  while(i<list.length){
    const g=list[i].grp;if(!g){i++;continue}
    let e=i;while(e+1<list.length&&list[e+1].grp===g)e++;
    if(e===i){list[i].grp=null}
    else if(seen.has(g)){const ng=uid();for(let k=i;k<=e;k++)list[k].grp=ng;seen.add(ng)}
    else seen.add(g);
    i=e+1;
  }
  return list;
}
function runs(list){const out=[];let i=0;while(i<list.length){const g=list[i].grp;let e=i;if(g)while(e+1<list.length&&list[e+1].grp===g)e++;out.push([i,e]);i=e+1}return out}
function runOf(list,i){const g=list[i]&&list[i].grp;if(!g)return null;let s=i,e=i;while(s>0&&list[s-1].grp===g)s--;while(e<list.length-1&&list[e+1].grp===g)e++;return e>s?[s,e]:null}
const grpName=n=>n===2?'Bi-set':n===3?'Tri-set':'Circuito';
function toggleLink(list,i){
  if(i<0||i>=list.length-1)return;
  const a=list[i],b=list[i+1];
  if(a.grp&&a.grp===b.grp){const ng=uid();const g=a.grp;for(let k=i+1;k<list.length&&list[k].grp===g;k++)list[k].grp=ng}
  else{const g=a.grp||uid();const old=b.grp;a.grp=g;if(old){for(let k=i+1;k<list.length&&list[k].grp===old;k++)list[k].grp=g}else b.grp=g}
  normalizeGroups(list);
}
function estMinutes(plan){
  let sec=0;
  for(const [s,e] of runs(plan)){
    const items=plan.slice(s,e+1);const rounds=Math.max(...items.map(p=>+p.sets||0));
    const lr=items[items.length-1].rest;const rest=lr==null?90:+lr;
    sec+=items.reduce((a,p)=>a+(+p.sets||0)*(p.mus==='cardio'?(parseInt(p.reps)||20)*60:40),0)+rounds*rest;
  }
  return Math.max(1,Math.round(sec/60));
}
/* ---------- séries, progressão e recordes ---------- */
const PROGS={dupla:'Dupla progressão',linear:'Linear',w531:'5/3/1',none:'Sem progressão'};
const INCS=[0.5,1,1.25,2,2.5,5];
const isTimedEx=x=>!!x&&(x.mech==='iso'||/prancha|isométric|isometric|plank|hold|suspensão na barra|wall sit|dead hang|cadeira na parede/i.test(x.n+' '+x.en));
function defaultInc(x){if(!x)return 2.5;const e=x.e||[];if(e.includes('barra')||e.includes('smith')||e.includes('maquina')||e.includes('polia'))return 2.5;if(e.includes('halter')||e.includes('kettle'))return 2;return 1}
const LOWER=['quad','post','gluteo','adutores','pant'];
function repRange(r){const m=String(r||'').match(/(\d+)\s*[-–a]\s*(\d+)/);if(m)return [+m[1],+m[2]];const n=parseInt(r);return isFinite(n)?[n,n]:[10,10]}
const e1rm=(kg,reps)=>!(kg>0)||!(reps>0)?0:reps===1?kg:kg*(1+reps/30);
const roundTo=(v,step)=>{step=step||2.5;return Math.max(0,Math.round(v/step)*step)};
const workSets=sets=>(sets||[]).filter(s=>s.t!=='w');
// sessões com este exercício, mais recentes primeiro
function histFor(exId){
  const out=[];
  for(const s of S.sessions)for(const ex of (s.exercises||[]))if(ex.id===exId)out.push({s,ex});
  return out.sort((a,b)=>(b.s.startedAt||'').localeCompare(a.s.startedAt||''));
}
function bestOf(exId){
  let e=0,kg=0,eAt=null,kgAt=null;
  for(const {s,ex} of histFor(exId)){if(ex.timed)continue;
    for(const st of workSets(ex.sets)){const v=e1rm(st.kg,st.reps);if(v>e){e=v;eAt=s.day}if(st.kg>kg){kg=st.kg;kgAt=s.day}}}
  return {e,kg,eAt,kgAt};
}
function lastFor(exId){const h=histFor(exId)[0];return h?{when:h.s.day,sets:workSets(h.ex.sets),timed:!!h.ex.timed}:null}
const W531=[[[.65,5],[.75,5],[.85,5]],[[.70,3],[.80,3],[.90,3]],[[.75,5],[.85,3],[.95,1]],[[.40,5],[.50,5],[.60,5]]];
// carga sugerida para a próxima sessão, a partir da última sessão desse exercício
function suggest(p,x){
  const n=Math.max(1,+p.sets||3);const [lo,hi]=repRange(p.reps);const inc=+p.inc||defaultInc(x);
  const H=histFor(p.id);const last=H[0];const ws=last?workSets(last.ex.sets):[];
  const failMark=k=>p.fail==='all'||(p.fail==='last'&&k===n-1)?'f':undefined;
  if(p.timed){const secs=parseInt(p.reps)||30;const lastS=ws.length?Math.max(...ws.map(s=>+s.reps||0)):0;
    const t=p.prog!=='none'&&lastS>=secs&&ws.length>=n?lastS+5:Math.max(secs,lastS||secs);
    return {sets:Array.from({length:n},(_,k)=>({kg:ws[k]&&ws[k].kg?String(ws[k].kg):'',reps:String(t),t:failMark(k)})),note:last&&t>secs&&p.prog!=='none'?`Por tempo: tente ${t} s`:'Por tempo: '+t+' s por série'}}
  if(p.prog==='w531'){
    const prev=H.find(h=>h.ex.prog==='w531'&&h.ex.tm);
    let tm,week;const tmInc=LOWER.includes(p.mus)?inc*2:inc;
    if(p.tm&&(!prev||(p.tmAt||'')>(prev.s.startedAt||''))){tm=+p.tm;week=0}
    else if(prev){week=((+prev.ex.week||0)+1)%4;tm=+prev.ex.tm+(week===0?tmInc:0)}
    else{const b=bestOf(p.id).e;if(b>0){tm=roundTo(b*0.9,inc);week=0}}
    if(tm>0){const W=W531[week];
      return {week,tm,sets:W.map(([pc,r],k)=>({kg:String(roundTo(tm*pc,inc)),reps:String(r),t:week<3&&k===2?'f':undefined})),
        note:`5/3/1 · semana ${week+1}${week===3?' (alívio)':''} · TM ${fmt(tm)} kg${week<3?' · última série até a falha':''}`}}
    return {sets:Array.from({length:3},()=>({kg:'',reps:'5'})),note:'5/3/1: defina o training max na ficha, ou faça uma sessão para o app estimar'};
  }
  if(!last||!ws.length)return {sets:Array.from({length:n},(_,k)=>({kg:'',reps:String(hi),t:failMark(k)})),note:p.prog==='none'?'':`Primeira vez: escolha uma carga em que chegue a ${hi} repetições`};
  const top=Math.max(...ws.map(s=>+s.kg||0));
  if(p.prog==='linear'){
    const ok=ws.length>=n&&ws.slice(0,n).every(s=>+s.reps>=lo);
    const prevOk=H[1]?workSets(H[1].ex.sets).every(s=>+s.reps>=lo):true;
    const kg=ok?top+inc:(!prevOk?roundTo(top*0.9,inc):top);
    return {sets:Array.from({length:n},(_,k)=>({kg:top?String(kg):'',reps:String(lo),t:failMark(k)})),
      note:!top?'':ok?`Linear: +${fmt(inc)} kg (fez ${lo} repetições em todas as séries)`:!prevOk?`Linear: falhou duas vezes, volte para ${fmt(kg)} kg`:`Linear: repita ${fmt(kg)} kg até fechar ${n}×${lo}`}
  }
  if(p.prog==='dupla'){
    const ok=ws.length>=n&&ws.slice(0,n).every(s=>+s.reps>=hi);
    if(ok&&top)return {sets:Array.from({length:n},(_,k)=>({kg:String(top+inc),reps:String(lo),t:failMark(k)})),note:`Dupla progressão: subiu para ${fmt(top+inc)} kg (fez ${hi} repetições em todas)`};
    return {sets:Array.from({length:n},(_,k)=>{const r=ws[Math.min(k,ws.length-1)];return {kg:r&&r.kg?String(r.kg):'',reps:String(Math.min(hi,(+(r&&r.reps)||lo)+1)),t:failMark(k)}}),
      note:top?`Dupla progressão: mantenha ${fmt(top)} kg e busque +1 repetição (meta ${hi})`:''}
  }
  return {sets:Array.from({length:n},(_,k)=>{const r=ws[Math.min(k,ws.length-1)];return {kg:r&&r.kg?String(r.kg):'',reps:String(parseInt(p.reps)||lo),t:failMark(k)}}),note:''};
}
function warmupSets(n,kg){
  const P=[[],[[.5,8]],[[.4,10],[.6,6]],[[.4,10],[.6,6],[.8,3]]][Math.min(3,n|0)];
  const k=+kg||0;
  return P.map(([pc,r])=>({kg:k?String(roundTo(k*pc,2.5)):'',reps:String(r),t:'w',done:false}));
}
// 1RM estimado de uma série e recordes durante o treino
function checkRecord(it,j){
  const s=it.sets[j];if(it.timed||s.t==='w')return null;
  const kg=num(s.kg),reps=num(s.reps);if(!(kg>0)||!(reps>0))return null;
  const b=bestOf(it.id);if(!b.e&&!b.kg)return null; // primeira vez não conta como recorde
  let bestDraftE=0,bestDraftKg=0;
  it.sets.forEach((o,k)=>{if(k===j||!o.done||o.t==='w')return;bestDraftE=Math.max(bestDraftE,e1rm(num(o.kg),num(o.reps)));bestDraftKg=Math.max(bestDraftKg,num(o.kg)||0)});
  const e=e1rm(kg,reps);
  if(e>b.e+0.01&&e>bestDraftE+0.01)return {type:'e1rm',v:e,prev:b.e,kg,reps};
  if(kg>b.kg&&kg>bestDraftKg)return {type:'kg',v:kg,prev:b.kg,kg,reps};
  return null;
}
/* divisão semanal */
const PRESETS={
  ABC:{n:'ABC',d:'Peito e tríceps · Costas e bíceps · Pernas e ombros',slots:[['A',['peito','triceps']],['B',['costas','biceps']],['C',['quad','post','gluteo','ombros']]]},
  ABCD:{n:'ABCD',d:'Peito e tríceps · Costas e bíceps · Pernas · Ombros e abdômen',slots:[['A',['peito','triceps']],['B',['costas','biceps']],['C',['quad','post','gluteo','pant']],['D',['ombros','trapezio','abdomen']]]},
  PPL:{n:'Push / Pull / Legs',d:'Empurrar · Puxar · Pernas',slots:[['Push',['peito','ombros','triceps']],['Pull',['costas','biceps','trapezio']],['Legs',['quad','post','gluteo','pant']]]},
  UL:{n:'Superior / Inferior',d:'Tronco e braços · Pernas e abdômen',slots:[['Superior',['peito','costas','ombros','biceps','triceps']],['Inferior',['quad','post','gluteo','pant','abdomen']]]}
};
const tplById=id=>S.templates.find(t=>t.id===id);
function nextSlot(){
  const sp=S.settings.split;if(!sp||!sp.slots||!sp.slots.length)return -1;
  const ids=sp.slots.map(s=>s.tplId);
  const ss=S.sessions.filter(s=>s.tplId&&ids.includes(s.tplId)).sort((a,b)=>(b.startedAt||'').localeCompare(a.startedAt||''));
  if(!ss.length)return 0;
  const l=ss[0];const k=(l.slot!=null&&sp.slots[l.slot]&&sp.slots[l.slot].tplId===l.tplId)?l.slot:ids.indexOf(l.tplId);
  return (k+1)%ids.length;
}
function lastDoneSlot(k){const sp=S.settings.split;const s=sp&&sp.slots[k];if(!s)return null;
  const ss=S.sessions.filter(x=>x.tplId===s.tplId).sort((a,b)=>(b.startedAt||'').localeCompare(a.startedAt||''));return ss[0]||null}
async function createPreset(key){
  const P=PRESETS[key];if(!P)return;
  const slots=[];
  for(const [label,muscles] of P.slots){
    const ms=muscles.filter(m=>availFor(m).length);
    const name=label.length===1?'Treino '+label:label;
    const id=await addItem('templates',{name,muscles:ms,plan:buildPlan(ms),createdAt:new Date().toISOString()});
    slots.push({label,tplId:id});
  }
  S.settings={...S.settings,split:{preset:key,name:P.n,slots,createdAt:new Date().toISOString()}};saveSettings();UI.slotPick=null;render();
  toast('Divisão '+P.n+' criada com '+slots.length+' fichas. Abra cada uma para ajustar.');
}
function customSplit(){
  const list=S.templates.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'','pt'));if(!list.length)return;
  const slots=list.slice(0,7).map((t,k)=>({label:String.fromCharCode(65+k),tplId:t.id}));
  S.settings={...S.settings,split:{preset:'custom',name:'Personalizada',slots,createdAt:new Date().toISOString()}};saveSettings();UI.splitEdit=true;render();
}
function loadTemplate(t){
  UI.plan=normalizeGroups((t.plan||[]).filter(p=>EXBY[p.id]).map(p=>fillItem({...p})));
  UI.muscles=(t.muscles||[]).slice();UI.tplName=t.name;UI.tplId=t.id;
}
// completa itens salvos por versões antigas com os campos novos
function fillItem(p){
  const x=EXBY[p.id];
  if(p.rest==null)p.rest=defaultRest(x,p.mus);
  if(p.grp===undefined)p.grp=null;
  if(!p.prog)p.prog=p.mus==='cardio'?'none':'dupla';
  if(p.inc==null)p.inc=defaultInc(x);
  if(p.warm==null)p.warm=0;
  if(!p.fail)p.fail='none';
  if(p.timed==null)p.timed=p.mus!=='cardio'&&isTimedEx(x);
  if(p.timed&&(!/\d/.test(String(p.reps))||/-/.test(String(p.reps))))p.reps='30';
  return p;
}
function draftItem(p){
  const ex=EXBY[p.id];fillItem(p);
  const sg=p.mus==='cardio'?{sets:Array.from({length:p.sets||1},()=>({kg:'',reps:String(parseInt(p.reps)||20)})),note:''}:suggest(p,ex);
  const work=sg.sets.map(s=>({kg:s.kg,reps:s.reps,t:s.t,done:false}));
  const firstKg=work.find(s=>s.kg)?.kg;
  return {id:p.id,name:ex.n,mus:p.mus,target:p.reps,rest:p.rest,grp:p.grp||null,prog:p.prog,inc:p.inc,timed:!!p.timed,cardio:p.mus==='cardio',
    note:sg.note||'',week:sg.week,tm:sg.tm,warm:p.warm|0,sets:[...warmupSets(p.timed?0:p.warm,firstKg),...work]};
}
function startWorkout(){
  if(!UI.plan.length)return;
  const title=UI.tplName||UI.muscles.map(m=>MBY[m]?MBY[m].n:m).join(' + ');
  const sp=S.settings.split;let slot=UI.slot;
  if(slot==null&&UI.tplId&&sp)slot=sp.slots.findIndex(s=>s.tplId===UI.tplId);
  if(slot!=null&&slot<0)slot=null;
  UI.draft={startedAt:new Date().toISOString(),title,tplId:UI.tplId||null,slot,muscles:UI.muscles.slice(),items:UI.plan.map(p=>draftItem({...p}))};
  UI.slot=null;UI.rest=null;UI.work=null;saveRest();saveDraft();keepAwake(true);go('treino');
}
function sessionStats(d){
  const exercises=[];let vol=0,nsets=0;const prs=[];
  for(const it of d.items){
    const sets=it.sets.filter(s=>s.done).map(s=>{const o={kg:isFinite(num(s.kg))?num(s.kg):0,reps:isFinite(num(s.reps))?num(s.reps):0};if(s.t)o.t=s.t;if(s.pr)o.pr=s.pr;return o});
    if(!sets.length)continue;
    exercises.push({id:it.id,name:it.name,mus:it.mus,rest:it.rest,grp:it.grp||null,prog:it.prog,timed:it.timed||undefined,week:it.week,tm:it.tm,sets});
    for(const s of sets){if(s.t==='w')continue;nsets++;if(!it.timed&&!it.cardio)vol+=s.kg*s.reps;if(s.pr)prs.push({id:it.id,name:it.name,type:s.pr,kg:s.kg,reps:s.reps,e:Math.round(e1rm(s.kg,s.reps)*10)/10})}
  }
  return {exercises,vol,nsets,prs};
}
/* diferenças entre o treino feito e a ficha */
function tplDiffs(d){
  const t=d.tplId&&tplById(d.tplId);if(!t)return [];
  const plan=(t.plan||[]).map(p=>fillItem({...p}));const out=[];
  const dIds=d.items.map(x=>x.id),tIds=plan.map(p=>p.id);
  for(const it of d.items)if(!tIds.includes(it.id)&&it.sets.some(s=>s.done))out.push({k:'add:'+it.id,type:'add',id:it.id,label:`Incluir ${it.name} (${workSets(it.sets).length} séries)`});
  for(const p of plan)if(!dIds.includes(p.id))out.push({k:'rm:'+p.id,type:'rm',id:p.id,label:`Tirar ${EXBY[p.id]?EXBY[p.id].n:p.id}`});
  for(const it of d.items){const p=plan.find(q=>q.id===it.id);if(!p)continue;
    const n=workSets(it.sets).length,w=it.sets.filter(s=>s.t==='w').length;
    if(n!==+p.sets)out.push({k:'sets:'+it.id,type:'sets',id:it.id,v:n,label:`${it.name}: ${p.sets} → ${n} séries`});
    if(!it.timed&&w!==(p.warm|0))out.push({k:'warm:'+it.id,type:'warm',id:it.id,v:w,label:`${it.name}: ${p.warm|0} → ${w} séries de aquecimento`});
    if(+it.rest!==+p.rest)out.push({k:'rest:'+it.id,type:'rest',id:it.id,v:+it.rest,label:`${it.name}: descanso ${fmtRest(+p.rest)} → ${fmtRest(+it.rest)}`});
  }
  const common=dIds.filter(id=>tIds.includes(id)),tOrder=tIds.filter(id=>dIds.includes(id));
  if(common.join()!==tOrder.join())out.push({k:'order',type:'order',label:'Usar a nova ordem dos exercícios'});
  return out;
}
function applyDiffs(d,chosen){
  const t=tplById(d.tplId);if(!t||!chosen.length)return false;
  let plan=(t.plan||[]).map(p=>fillItem({...p}));
  for(const c of chosen){
    if(c.type==='rm')plan=plan.filter(p=>p.id!==c.id);
    else if(c.type==='sets'){const p=plan.find(q=>q.id===c.id);if(p)p.sets=c.v}
    else if(c.type==='warm'){const p=plan.find(q=>q.id===c.id);if(p)p.warm=c.v}
    else if(c.type==='rest'){const p=plan.find(q=>q.id===c.id);if(p)p.rest=c.v}
  }
  for(const c of chosen.filter(c=>c.type==='add')){
    const k=d.items.findIndex(x=>x.id===c.id);const it=d.items[k];
    const item=fillItem({id:it.id,mus:it.mus,sets:workSets(it.sets).length,reps:it.target,rest:it.rest,grp:null,prog:it.prog,inc:it.inc,timed:it.timed,warm:it.sets.filter(s=>s.t==='w').length});
    let pos=plan.length;for(let q=k-1;q>=0;q--){const at=plan.findIndex(p=>p.id===d.items[q].id);if(at>=0){pos=at+1;break}}
    plan.splice(pos,0,item);
  }
  if(chosen.some(c=>c.type==='order')){const ord=d.items.map(x=>x.id);plan.sort((a,b)=>{const ia=ord.indexOf(a.id),ib=ord.indexOf(b.id);return (ia<0?1e3:ia)-(ib<0?1e3:ib)})}
  normalizeGroups(plan);
  setItem('templates',t.id,{...t,plan,updatedAt:new Date().toISOString()});
  return true;
}
function openFinish(){
  const d=UI.draft;const st=sessionStats(d);
  if(!st.exercises.length){toast('Marque ao menos uma série como feita para salvar.');return}
  UI.finish={diffs:tplDiffs(d),pick:{}};UI.finish.diffs.forEach(x=>UI.finish.pick[x.k]=true);
  renderSheet();
}
async function finishWorkout(){
  const d=UI.draft;const st=sessionStats(d);
  if(!st.exercises.length){toast('Marque ao menos uma série como feita para salvar.');return}
  const chosen=UI.finish?UI.finish.diffs.filter(x=>UI.finish.pick[x.k]):[];
  const updated=chosen.length&&applyDiffs(d,chosen);
  const start=new Date(d.startedAt);const dur=Math.max(1,Math.round((Date.now()-start)/60000));
  const day=start.getFullYear()+'-'+String(start.getMonth()+1).padStart(2,'0')+'-'+String(start.getDate()).padStart(2,'0');
  const muscles=[...new Set(st.exercises.flatMap(e=>EXBY[e.id]?EXBY[e.id].m:[e.mus]))];
  await addItem('sessions',{startedAt:d.startedAt,day,title:d.title,tplId:d.tplId||null,slot:d.slot==null?null:d.slot,muscles,durationMin:dur,volume:Math.round(st.vol),sets:st.nsets,prs:st.prs,exercises:st.exercises});
  UI.draft=null;UI.rest=null;UI.work=null;UI.finish=null;UI.slotPick=null;saveRest();saveDraft();keepAwake(false);
  toast(updated?'Treino salvo e ficha atualizada.':'Treino salvo no histórico.');go('historico');
}
/* ---------- alerta do descanso e tela ligada ---------- */
let AC=null,wakeLock=null;
function unlockAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}}
function beep(freq,dur,when,vol){if(!AC)return;try{const t=AC.currentTime+(when||0);const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=freq;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.3,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+0.05)}catch(e){}}
function vibrate(p){try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
function alertTick(){if((S.settings.alert||'both')==='both')beep(880,0.1,0,0.2)}
function alertEnd(){const m=S.settings.alert||'both';if(m==='both'){beep(988,0.16,0);beep(988,0.16,0.24);beep(1319,0.5,0.48)}if(m!=='off')vibrate([300,120,300,120,500])}
async function keepAwake(on){try{
  if(on&&!wakeLock&&navigator.wakeLock&&document.visibilityState==='visible'){wakeLock=await navigator.wakeLock.request('screen');wakeLock.addEventListener('release',()=>{wakeLock=null})}
  else if(!on&&wakeLock){const w=wakeLock;wakeLock=null;await w.release()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(UI.draft)keepAwake(true);tick()}});


/* ---------- busca e ficha do exercício ---------- */
const norm=t=>String(t||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const eqNames=x=>x.e.map(e=>(EQUIP.find(q=>q.id===e)||{n:e}).n).join(' + ');
function resultsHtml(mode){
  const live=mode==='live';const inPlan=new Set((live?(UI.draft?UI.draft.items:[]):UI.plan).map(p=>p.id));
  const q=norm(UI.q).trim();
  let list=available().filter(x=>!inPlan.has(x.id));
  if(q){const ws=q.split(/\s+/);list=list.filter(x=>{const t=norm(x.n+' '+x.en+' '+x.m.map(m=>MBY[m]?MBY[m].n:'').join(' '));return ws.every(w=>t.includes(w))});
    list.sort((a,b)=>(b.ess-a.ess)||((a.k==null)-(b.k==null))||a.n.length-b.n.length||a.n.localeCompare(b.n,'pt'))}
  else{const ms=!live&&UI.muscles.length?UI.muscles:live&&UI.draft?[...new Set(UI.draft.items.map(x=>x.mus))]:MUSC.map(m=>m.id);list=list.filter(x=>x.ess&&x.m.some(m=>ms.includes(m)));list.sort((a,b)=>a.n.localeCompare(b.n,'pt'))}
  if(UI.onlyImg)list=list.filter(x=>x.k!=null);
  const total=list.length;list=list.slice(0,40);
  if(!total)return `<div class="lede" style="margin:8px 0">Nada encontrado com o equipamento marcado. Tente outro termo ou marque mais equipamentos no passo 1.</div>`;
  return (q?'':`<div class="sub" style="font-size:12px;color:var(--muted);padding:4px 2px">Sugestões clássicas para os músculos ${live?'deste treino':'escolhidos'}</div>`)+list.map(x=>{const m=MBY[x.m[0]]||MUSC[0];
    return `<div class="res">${thumb(x)}<div class="grow"><div class="nm">${esc(x.n)}</div><div class="sub">${x.m.map(id=>MBY[id]?MBY[id].n:'').join(', ')}${x.lv?' · '+LEVELS[x.lv]:''} · ${esc(eqNames(x))}</div><button class="link" data-a="info" data-id="${x.id}">Como fazer</button></div><button class="btn small" data-a="addq" data-id="${x.id}" ${live?'data-live="1"':''}>Adicionar</button></div>`}).join('')+(total>40?`<div class="sub" style="padding:8px 2px">Mostrando 40 de ${total}. Refine a busca.</div>`:'');
}
let INS=null,insLoading=false;
async function loadIns(){if(INS||insLoading)return;insLoading=true;try{const r=await fetch('instrucoes.json');INS=await r.json()}catch(e){INS={}}insLoading=false;if(UI.info)renderSheet()}
function renderSheet(){
  const el=document.getElementById('sheet');
  if(UI.finish&&UI.draft){el.innerHTML=finishSheet();document.body.style.overflow='hidden';return}
  if(UI.data){el.innerHTML=dataSheet();document.body.style.overflow='hidden';return}
  const x=UI.info&&EXBY[UI.info];
  if(!x){el.innerHTML='';document.body.style.overflow='';return}
  document.body.style.overflow='hidden';
  if(!INS&&!insLoading)loadIns();
  const rec=INS&&INS[x.id];const base=rec?rec[1]:null;const isPt=rec&&rec[0]==='pt';
  const steps=base;const b=bestOf(x.id);const h=histFor(x.id);
  const frames=x.k!=null?`<div class="frames"><figure><span class="thumb" aria-hidden="true"><i style="${thumbStyle(x.k*2)}"></i></span><figcaption>Início</figcaption></figure><figure><span class="thumb" aria-hidden="true"><i style="${thumbStyle(x.k*2+1)}"></i></span><figcaption>Fim</figcaption></figure></div>`
    :`<p class="lede" style="margin:10px 0">Sem foto para este exercício (base openGym).</p>`;
  el.innerHTML=`<div class="sheet" data-a="closeinfo"><div class="card" role="dialog" aria-modal="true" aria-label="${esc(x.n)}" data-stop="1">
   <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><div><h2>${esc(x.n)}</h2><div class="en">${esc(x.en)}</div></div><button class="icon" data-a="closeinfo" aria-label="Fechar">${svg(ICONS.x)}</button></div>
   ${frames}
   <div class="meta" style="display:flex;flex-wrap:wrap;gap:6px;font-size:13px;color:var(--muted)">${x.lv?`<span class="lvl">${LEVELS[x.lv]}</span>`:''}<span>Principal: <b style="color:var(--ink)">${x.m.map(m=>MBY[m]?MBY[m].n:m).join(', ')}</b></span>${x.s.length?`<span>Auxiliares: ${x.s.map(m=>MBY[m]?MBY[m].n:m).join(', ')}</span>`:''}<span>Equipamento: ${esc(eqNames(x))}</span></div>
   <h3>Execução</h3>
   ${!rec?`<p class="lede">${INS?'Sem instruções para este exercício.':'Carregando instruções…'}</p>`:`
   ${!isPt?`<p class="hint" style="margin:0 0 6px">Instruções da base original, em inglês.</p>`:''}
   <ol class="steps-list">${(steps||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ol>`}
   ${h.length?`<h3>Seus números</h3><div class="kpis"><div class="kpi"><div class="v">${h.length}</div><div class="l">sessões</div></div>${b.e?`<div class="kpi"><div class="v">${fmt(b.e)}</div><div class="l">1RM estimado (kg)</div></div><div class="kpi"><div class="v">${fmt(b.kg)}</div><div class="l">maior carga (kg)</div></div>`:''}</div>`:''}
   <p class="en" style="margin-top:12px">Fonte: ${x.src==='og'?'openGym':'free-exercise-db'}</p>
  </div></div>`;
}
/* ---------- render ---------- */
function go(v){UI.view=v;UI.confirm=null;try{history.replaceState(null,'','#'+v)}catch(e){}render();window.scrollTo(0,0)}
function render(){
  renderSync();
  const tabs=[['montar','Montar',ICONS.build],['treino','Treino',ICONS.live],['historico','Histórico',ICONS.hist],['progresso','Progresso',ICONS.stats],['corpo','Corpo',ICONS.peso]];
  document.getElementById('tabs').innerHTML=tabs.map(([id,n,i])=>`<button data-a="go" data-v="${id}" ${UI.view===id?'aria-current="page"':''}>${svg(i)}${n}${id==='treino'&&UI.draft?'<span class="badge" aria-label="treino em andamento"></span>':''}</button>`).join('');
  const app=document.getElementById('app');
  if(!EXREADY){app.innerHTML=EXERR?`<div class="empty" style="margin-top:24px">Não foi possível carregar o catálogo de exercícios. Recarregue a página.</div>`:`<div class="empty" style="margin-top:24px">Carregando catálogo de exercícios…</div>`;renderSheet();return}
  app.innerHTML=UI.view==='montar'?vMontar():UI.view==='treino'?vTreino():UI.view==='historico'?vHist():UI.view==='progresso'?vProg():vCorpo();
  if(UI.view==='progresso'){const hm=document.getElementById('hmwrap');if(hm)hm.scrollLeft=hm.scrollWidth}
  renderRest();renderSheet();
}
function stepsBar(){
  const st=[['Equipamento','O que você tem'],['Músculos','O que vai treinar'],['Exercícios','Ajuste o treino']];
  return `<div class="steps">${st.map((s,i)=>{const n=i+1;const cls=UI.step===n?'on':UI.step>n?'done':'';
    const dis=(n===2&&!eqSet().size)||(n===3&&!UI.muscles.length);
    return `<button class="step ${cls}" data-a="step" data-n="${n}" ${dis?'disabled':''}><b>${n} · ${s[0]}</b><small>${s[1]}</small></button>`}).join('')}</div>`;
}
function vTemplates(){
  if(!S.templates.length)return'';
  const list=S.templates.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'','pt'));
  return `<h3>Minhas fichas</h3><div class="tpls">${list.map(t=>{
    const c=UI.confirm==='tpl:'+t.id;const ss=(t.plan||[]).filter(p=>p.grp).length;
    return `<div class="tpl"><div class="grow"><div class="nm">${esc(t.name)}</div><div class="sub">${(t.plan||[]).length} exercícios${ss?' · com supersérie':''} · ${esc((t.muscles||[]).map(m=>MBY[m]?MBY[m].n:m).join(', '))}</div></div>
    ${c?`<button class="btn small danger" data-a="deltpl" data-id="${t.id}">Excluir</button><button class="btn small ghost" data-a="cancel">Manter</button>`:
    `<button class="btn small ghost" data-a="asktpl" data-id="${t.id}" aria-label="Excluir ficha">${svg(ICONS.x)}</button><button class="btn small" data-a="opentpl" data-id="${t.id}">Abrir</button>`}</div>`}).join('')}</div>`;
}
function vSplit(){
  const sp=S.settings.split;
  if(!sp||!sp.slots||!sp.slots.length){
    return `<section class="split"><h3 style="margin:0 0 4px">Divisão semanal</h3>
    <p class="lede" style="margin:0">Escolha um modelo e o app cria uma ficha para cada dia, com o equipamento marcado. Depois é só seguir a ordem: ele mostra qual treino é o de hoje.</p>
    <div class="presets">${Object.entries(PRESETS).map(([k,P])=>`<button class="preset" data-a="preset" data-v="${k}"><b>${P.n}</b><small>${P.d}</small></button>`).join('')}
    ${S.templates.length?`<button class="preset" data-a="customsplit"><b>Minhas fichas</b><small>Monte a sequência com as fichas que você já salvou</small></button>`:''}</div></section>`;
  }
  if(UI.splitEdit){
    const opts=S.templates.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'','pt'));
    const c=UI.confirm==='delsplit';
    return `<section class="split"><div class="split-head"><h3 style="margin:0">Editar divisão</h3><button class="btn small" data-a="splitedit">Concluir</button></div>
    <p class="lede" style="margin:6px 0 4px">A ordem abaixo é a sequência dos treinos. Cada dia usa uma das suas fichas.</p>
    ${sp.slots.map((s,k)=>`<div class="sprow"><input id="sl-${k}" class="sl" type="text" value="${esc(s.label)}" data-f="slotlabel" data-i="${k}" aria-label="Nome do dia ${k+1}" maxlength="12">
      <select id="st-${k}" data-f="slottpl" data-i="${k}" aria-label="Ficha do dia ${k+1}">${!tplById(s.tplId)?'<option value="">Ficha excluída: escolha outra</option>':''}${opts.map(t=>`<option value="${t.id}" ${t.id===s.tplId?'selected':''}>${esc(t.name)}</option>`).join('')}</select>
      <span class="grow"></span>
      <button class="icon" data-a="slotmv" data-i="${k}" data-d="-1" aria-label="Subir" ${k===0?'disabled':''}>${svg(ICONS.up)}</button>
      <button class="icon" data-a="slotmv" data-i="${k}" data-d="1" aria-label="Descer" ${k===sp.slots.length-1?'disabled':''}>${svg(ICONS.down)}</button>
      <button class="icon" data-a="slotrm" data-i="${k}" aria-label="Remover dia" ${sp.slots.length<2?'disabled':''}>${svg(ICONS.x)}</button></div>`).join('')}
    <div class="bar" style="margin-top:10px"><button class="btn small ghost" data-a="slotadd" ${opts.length&&sp.slots.length<7?'':'disabled'}>+ Adicionar dia</button><span class="grow"></span>
    ${c?`<span style="font-size:13px">Remover a divisão? As fichas continuam salvas.</span><button class="btn small danger" data-a="delsplit">Remover</button><button class="btn small ghost" data-a="cancel">Manter</button>`:`<button class="btn small danger" data-a="askdelsplit">Remover divisão</button>`}</div></section>`;
  }
  const nx=nextSlot();const k=UI.slotPick!=null&&sp.slots[UI.slotPick]?UI.slotPick:nx;
  const s=sp.slots[k];const t=tplById(s.tplId);
  return `<section class="split"><div class="split-head"><h3 style="margin:0">Divisão ${esc(sp.name)}</h3><button class="link" data-a="splitedit">Editar</button></div>
    <div class="today"><div style="min-width:0"><div class="eyebrow">${k===nx?'Treino de hoje':'Escolhido fora da ordem'}</div><div class="tday">${esc(s.label)}</div>
      <div class="sub">${t?`${esc(t.name)} · ${(t.plan||[]).length} exercícios · ${esc((t.muscles||[]).map(m=>MBY[m]?MBY[m].n:m).join(', '))}`:'A ficha deste dia foi excluída. Edite a divisão.'}</div>
      ${k!==nx?`<div class="sub">Próximo na ordem: <b>${esc(sp.slots[nx].label)}</b></div>`:''}</div>
      <div class="actions">${t?`<button class="btn small ghost" data-a="opentpl" data-id="${t.id}">Ver ficha</button><button class="btn primary" data-a="startslot" data-i="${k}" ${UI.draft?'disabled':''}>Iniciar ${esc(s.label)}</button>`:''}</div></div>
    <div class="slots" role="group" aria-label="Dias da divisão">${sp.slots.map((x,i)=>{const l=lastDoneSlot(i);
      return `<button class="slot ${i===k?'on':''} ${i===nx?'next':''}" data-a="pickslot" data-i="${i}" aria-pressed="${i===k}"><b>${esc(x.label)}</b><small>${l?'feito '+fmtDay(l.day):'ainda não feito'}</small></button>`}).join('')}</div>
    ${UI.draft?`<p class="lede" style="margin:10px 0 0">Há um treino em andamento. Finalize ou descarte para iniciar outro.</p>`:''}</section>`;
}
function restSelect(id,i,v,f){return `<label class="field">Descanso <select id="${id}" data-f="${f}" data-i="${i}">${RESTS.map(r=>`<option value="${r}" ${+v===r?'selected':''}>${fmtRest(r)}</option>`).join('')}</select></label>`}
function planCard(p,i){
  const x=EXBY[p.id];const m=MBY[p.mus]||MBY[x.m[0]]||MUSC[0];
  const alt=availFor(p.mus).filter(e=>!UI.plan.some(q=>q.id===e.id)).length;
  const run=runOf(UI.plan,i);const inner=run&&i<run[1];
  return `<div class="ex"><div class="idx num">${String(i+1).padStart(2,'0')}</div><div class="thumbcell">${thumb(x)}</div>
    <div class="name">${esc(x.n)}</div>
    <div class="meta"><span class="g-${m.g}" style="display:inline-flex;align-items:center;gap:5px"><i class="dot g-${m.g}"></i>${m.n}</span>${x.lv?`<span class="lvl">${LEVELS[x.lv]}</span>`:''}<span>${eqNames(x)}</span></div>
    <div class="tip"><button class="link" data-a="info" data-id="${x.id}">Como fazer</button></div>
    <div class="ctl">
      <label class="field">Séries <input id="ps-${i}" type="number" min="1" max="10" inputmode="numeric" data-f="psets" data-i="${i}" value="${p.sets}" ${p.prog==='w531'?'disabled':''}></label>
      <label class="field">${p.timed?'Segundos':p.mus==='cardio'?'Minutos':'Reps'} <input id="pr-${i}" type="text" inputmode="numeric" data-f="preps" data-i="${i}" value="${p.prog==='w531'?'5/3/1':esc(p.reps)}" style="width:72px" ${p.prog==='w531'?'disabled':''}></label>
      ${inner?`<span class="field">Sem descanso, vai direto ao próximo</span>`:restSelect('pd-'+i,i,p.rest,'prest')}
      <span style="flex:1"></span>
      <button class="icon" data-a="swap" data-i="${i}" title="Trocar por outro" aria-label="Trocar exercício" ${alt?'':'disabled'}>${svg(ICONS.shuffle)}</button>
      <button class="icon" data-a="mv" data-i="${i}" data-d="-1" aria-label="Subir" ${i===0?'disabled':''}>${svg(ICONS.up)}</button>
      <button class="icon" data-a="mv" data-i="${i}" data-d="1" aria-label="Descer" ${i===UI.plan.length-1?'disabled':''}>${svg(ICONS.down)}</button>
      <button class="icon" data-a="rm" data-i="${i}" aria-label="Remover">${svg(ICONS.x)}</button>
    </div>${p.mus==='cardio'?'':`<div class="optcell">${planOpts(p,i)}</div>`}</div>`;
}
const linkBtn=(i,joined)=>`<div class="linkrow"><button class="linkbtn ${joined?'on':''}" data-a="link" data-i="${i}" aria-pressed="${joined}">${svg(ICONS.link)}${joined?'Separar':'Juntar em supersérie'}</button></div>`;
function planList(){
  const rs=runs(UI.plan);
  return rs.map(([s,e],r)=>{
    let h='';
    if(e>s){const n=e-s+1;const rest=+UI.plan[e].rest||0;
      h+=`<div class="ssgrp"><div class="sslabel">${grpName(n)} · faça uma série de cada, sem pausa, e descanse ${fmtRest(rest).toLowerCase()==='sem'?'só se precisar':fmtRest(rest)} no fim da rodada</div>`;
      for(let i=s;i<=e;i++){h+=planCard(UI.plan[i],i);if(i<e)h+=linkBtn(i,true)}
      h+=`</div>`;
    }else h+=planCard(UI.plan[s],s);
    if(r<rs.length-1)h+=linkBtn(e,false);
    return h;
  }).join('');
}
function vMontar(){
  let h=`<h2>Montar treino</h2><p class="lede">Escolha o que tem à mão, os músculos do dia, e o app sugere os exercícios. Troque, ajuste séries e descanso, junte em supersérie e inicie.</p>`;
  if(UI.draft)h+=`<div class="summary" style="margin-bottom:6px">Treino em andamento: <b>${esc(UI.draft.title)}</b> <button class="btn small" data-a="go" data-v="treino">Continuar</button></div>`;
  h+=vSplit()+vTemplates()+stepsBar();
  if(UI.step===1){
    const q=eqSet();
    h+=`<h3>Equipamento disponível</h3><div class="grid">${EQUIP.map(e=>`<button class="tile" data-a="eq" data-id="${e.id}" aria-pressed="${q.has(e.id)}" ${e.fixed?'disabled style="opacity:1;cursor:default"':''}>${svg(e.i)}<span><span class="t">${e.n}</span>${e.s?`<br><span class="s">${e.s}</span>`:''}</span></button>`).join('')}</div>
    <div class="bar"><span class="lede" style="margin:0">${available().length.toLocaleString('pt-BR')} exercícios possíveis com essa seleção</span><button class="btn primary" data-a="step" data-n="2">Continuar</button></div>`;
  }else if(UI.step===2){
    h+=`<h3>Grupos musculares</h3><div class="legend">${Object.entries(GROUPS).map(([g,n])=>`<span><i class="dot g-${g}"></i>${n}</span>`).join('')}</div>
    <div class="grid">${MUSC.map(m=>{const c=availFor(m.id).length;const on=UI.muscles.includes(m.id);
      return `<button class="tile" data-a="mus" data-id="${m.id}" aria-pressed="${on}" ${c?'':'disabled'}><i class="dot g-${m.g}"></i><span><span class="t">${m.n}</span><br><span class="s">${c} exercício${c===1?'':'s'}</span></span></button>`}).join('')}</div>
    <h3>Seu nível</h3><div class="segs" role="group" aria-label="Nível">${Object.entries(LEVELS).map(([k,n])=>`<button data-a="lvl" data-v="${k}" aria-pressed="${(S.settings.level||'i')===k}">${n}</button>`).join('')}</div>
    <p class="lede" style="margin-top:8px">O sorteio prioriza exercícios clássicos até esse nível. Os demais continuam disponíveis na busca.</p>
    <div class="bar"><button class="btn ghost" data-a="step" data-n="1">Voltar</button><button class="btn primary" data-a="gen" ${UI.muscles.length?'':'disabled'}>Gerar exercícios</button></div>`;
  }else{
    const totalSets=UI.plan.reduce((a,p)=>a+(+p.sets||0),0);
    const t=UI.tplId&&tplById(UI.tplId);
    h+=`<h3>Exercícios${t?` · ficha ${esc(t.name)}`:''}</h3><div class="summary"><span>Músculos <b>${esc(UI.muscles.map(m=>MBY[m]?MBY[m].n:m).join(', '))||'–'}</b></span><span>Exercícios <b>${UI.plan.length}</b></span><span>Séries <b>${totalSets}</b></span><span>Duração estimada <b>~${UI.plan.length?estMinutes(UI.plan):0} min</b></span></div>`;
    if(!UI.plan.length)h+=`<div class="empty">Nenhum exercício na lista. Adicione abaixo ou volte e escolha outros músculos.</div>`;
    else h+=`<p class="lede" style="margin:10px 0 0;font-size:13px">Toque em <b>Juntar em supersérie</b> entre dois exercícios para fazê-los alternados.</p>`;
    h+=`<div class="plan" style="margin-top:10px">${planList()}</div>`;
    h+=`<div class="search"><label for="q" class="field" style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:6px">Adicionar exercício</label>
      <input id="q" type="search" placeholder="Buscar entre ${EX.length.toLocaleString('pt-BR')} exercícios: supino, remada…" value="${esc(UI.q)}" data-f="q" autocomplete="off">
      <label class="field" style="margin-top:8px;font-size:13px"><input id="onlyimg" type="checkbox" data-f="onlyimg" ${UI.onlyImg?'checked':''} style="width:auto"> Só exercícios com foto</label>
      <div class="results" id="results">${resultsHtml()}</div></div>
    <div class="saveas"><input id="tplname" type="text" placeholder="Nome da ficha (ex.: Treino A)" value="${esc(UI.tplName)}" data-f="tplname">
      ${t?`<button class="btn" data-a="updtpl" ${UI.plan.length?'':'disabled'}>Atualizar ficha</button><button class="btn ghost" data-a="savetpl" ${UI.plan.length?'':'disabled'}>Salvar como nova</button>`:`<button class="btn" data-a="savetpl" ${UI.plan.length?'':'disabled'}>Salvar ficha</button>`}</div>
    <div class="bar"><button class="btn ghost" data-a="step" data-n="2">Voltar</button><button class="btn ghost" data-a="gen">Sortear de novo</button><span class="grow"></span><button class="btn primary" data-a="start" ${UI.plan.length&&!UI.draft?'':'disabled'}>Iniciar treino</button></div>`;
  }
  h+=`<p class="credits">Exercícios: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener">free-exercise-db</a> (domínio público, com fotos) e <a href="https://github.com/DuarteSantos8/openGym" target="_blank" rel="noopener">openGym</a> (textos sob MIT e AGPL-3.0, sem fotos). Desenho do corpo: <a href="https://github.com/melihcolpan/MuscleMap" target="_blank" rel="noopener">MuscleMap</a> (MIT).</p>`;
  return h;
}
function elapsed(){if(!UI.draft)return'0:00';const s=Math.floor((Date.now()-new Date(UI.draft.startedAt))/1000);const m=Math.floor(s/60),h=Math.floor(m/60);return h?`${h}:${String(m%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`:`${m}:${String(s%60).padStart(2,'0')}`}
function planOpts(p,i){
  const x=EXBY[p.id];const open=UI.open.has(i);
  const chips=[p.mus==='cardio'?'':PROGS[p.prog]||'',p.timed?'por tempo':'',p.warm?`${p.warm} aquec.`:'',p.fail==='last'?'última até a falha':p.fail==='all'?'todas até a falha':''].filter(Boolean);
  let h=`<div class="opts-line">${chips.map(c=>`<span class="chip-s">${esc(c)}</span>`).join('')}<button class="link" data-a="opts" data-i="${i}" aria-expanded="${open}">${open?'Fechar opções':'Opções da série'}</button></div>`;
  if(!open)return h;
  h+=`<div class="opts">
    <label class="field">Progressão <select id="pp-${i}" data-f="pprog" data-i="${i}">${Object.entries(PROGS).map(([k,n])=>`<option value="${k}" ${p.prog===k?'selected':''}>${n}</option>`).join('')}</select></label>
    ${p.prog!=='none'&&!p.timed?`<label class="field">Aumento <select id="pi-${i}" data-f="pinc" data-i="${i}">${INCS.map(v=>`<option value="${v}" ${+p.inc===v?'selected':''}>${fmt(v,2)} kg</option>`).join('')}</select></label>`:''}
    ${p.prog==='w531'?`<label class="field">Training max <input id="pt-${i}" type="text" inputmode="decimal" data-f="ptm" data-i="${i}" value="${p.tm?fmt(p.tm):''}" placeholder="auto" style="width:70px"> kg</label>`:''}
    ${!p.timed?`<label class="field">Aquecimento <select id="pw-${i}" data-f="pwarm" data-i="${i}">${[0,1,2,3].map(v=>`<option value="${v}" ${(p.warm|0)===v?'selected':''}>${v?v+' série'+(v>1?'s':''):'Nenhum'}</option>`).join('')}</select></label>`:''}
    <label class="field">Até a falha <select id="pf-${i}" data-f="pfail" data-i="${i}"><option value="none" ${p.fail==='none'?'selected':''}>Nenhuma</option><option value="last" ${p.fail==='last'?'selected':''}>Última série</option><option value="all" ${p.fail==='all'?'selected':''}>Todas</option></select></label>
    <label class="field"><input id="pq-${i}" type="checkbox" data-f="ptimed" data-i="${i}" ${p.timed?'checked':''} style="width:auto"> Série por tempo (segundos)</label>
    <p class="hint">${p.prog==='dupla'?'Ao fazer o topo da faixa de repetições em todas as séries, a carga sobe e as repetições voltam ao início da faixa.':p.prog==='linear'?'A carga sobe a cada treino em que você completa todas as séries. Se falhar duas vezes seguidas, ela recua 10%.':p.prog==='w531'?'Ciclo de 4 semanas sobre o training max (TM): 5s, 3s, 5/3/1 e alívio. O TM sobe a cada ciclo. Sem TM, o app usa 90% do seu melhor 1RM estimado.':'O app repete a carga da última vez.'}</p></div>`;
  return h;
}
const SET_T={w:'Aquecimento',f:'Até a falha'};
function liveCard(it,i,inGroup,isLastInGroup){
  const last=lastFor(it.id);const m=MBY[it.mus]||{g:'push',n:''};const xx=EXBY[it.id];
  const restTxt=inGroup&&!isLastInGroup?'Sem descanso: siga para o próximo':it.rest?'Descanso '+fmtRest(it.rest):'Sem descanso';
  const b=it.timed||it.cardio?null:bestOf(it.id);
  let wn=0;
  return `<div class="lx" id="lx-${i}"><div style="display:flex;gap:10px;align-items:center">${thumb(xx)}<div style="min-width:0;flex:1"><div class="name">${esc(it.name)}</div>
    <div class="sub" style="font-size:12px;color:var(--muted)">${restTxt}${xx?` · <button class="link" data-a="info" data-id="${xx.id}">Como fazer</button>`:''}</div></div>
    ${!inGroup||isLastInGroup?`<select id="lr-${i}" class="mini" data-f="lrest" data-i="${i}" aria-label="Descanso deste exercício">${RESTS.map(r=>`<option value="${r}" ${+it.rest===r?'selected':''}>${fmtRest(r)}</option>`).join('')}</select>`:''}</div>
    ${it.note?`<div class="plan-line">${esc(it.note)}</div>`:''}
    <div class="last">${last?`Última vez (${fmtDay(last.when)}): ${last.sets.map(s=>it.timed?`${s.reps} s`:s.kg?`${fmt(s.kg)} kg × ${s.reps}`:`${s.reps} reps`).join(' · ')}`:`<span class="g-${m.g}">${m.n}</span> · meta ${esc(it.target||'')}${it.timed?' s':' reps'} · primeira vez registrando`}${b&&b.e?` · 1RM est. ${fmt(b.e)} kg`:''}</div>
    <table class="sets"><thead><tr><th>Série</th><th>Carga (kg)</th><th>${it.timed?'Tempo (s)':it.cardio?'Minutos':'Reps'}</th><th></th></tr></thead><tbody>
    ${it.sets.map((s,j)=>{const lab=s.t==='w'?'A':String(++wn);
      return `<tr class="${s.done?'done':''} ${s.t==='w'?'warm':''}"><td class="setn"><button class="stype t-${s.t||'n'}" data-a="stype" data-i="${i}" data-j="${j}" title="${SET_T[s.t]||'Série normal'}: toque para mudar" aria-label="Série ${lab}, ${SET_T[s.t]||'normal'}. Toque para mudar o tipo">${lab}${s.t==='f'?'<sup>F</sup>':''}</button>${s.pr?`<span class="pr" title="Recorde">${svg(ICONS.trophy)}</span>`:''}</td>
      <td><input id="kg-${i}-${j}" type="text" inputmode="decimal" placeholder="${it.timed||it.cardio?'–':'0'}" value="${esc(s.kg)}" data-f="kg" data-i="${i}" data-j="${j}"></td>
      <td><div class="repcell"><input id="rp-${i}-${j}" type="text" inputmode="numeric" value="${esc(s.reps)}" data-f="reps" data-i="${i}" data-j="${j}" ${s.t==='f'?'placeholder="falha"':''}>${it.timed&&!s.done?`<button class="play" data-a="work" data-i="${i}" data-j="${j}" aria-label="Iniciar cronômetro da série">${svg(ICONS.play)}</button>`:''}</div></td>
      <td style="width:48px"><button class="chk" data-a="done" data-i="${i}" data-j="${j}" aria-label="Marcar série ${lab} como feita" aria-pressed="${s.done}">${svg(ICONS.check)}</button></td></tr>`}).join('')}
    </tbody></table>
    <div class="ctl" style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><button class="btn small ghost" data-a="addset" data-i="${i}">+ Série</button>${workSets(it.sets).length>1?`<button class="btn small ghost" data-a="rmset" data-i="${i}">− Série</button>`:''}
      ${!it.timed&&!it.cardio?`<button class="btn small ghost" data-a="addwarm" data-i="${i}">+ Aquecimento</button>`:''}<span class="grow"></span>
      <button class="icon" data-a="lswap" data-i="${i}" aria-label="Trocar exercício" title="Trocar por outro">${svg(ICONS.shuffle)}</button><button class="icon" data-a="lrm" data-i="${i}" aria-label="Tirar do treino" title="Tirar do treino">${svg(ICONS.x)}</button></div></div>`;
}
function vTreino(){
  const d=UI.draft;
  if(!d){
    const sp=S.settings.split;const nx=nextSlot();const s=sp&&sp.slots[nx];const t=s&&tplById(s.tplId);
    return `<h2>Treino</h2><div class="empty">Nenhum treino em andamento.<br><br>${t?`<button class="btn primary" data-a="startslot" data-i="${nx}">Iniciar treino de hoje: ${esc(s.label)}</button><br><br>`:''}<button class="btn ${t?'ghost':'primary'}" data-a="go" data-v="montar">Montar treino</button></div>`;
  }
  const done=d.items.reduce((a,it)=>a+workSets(it.sets).filter(s=>s.done).length,0),tot=d.items.reduce((a,it)=>a+workSets(it.sets).length,0);
  const al=S.settings.alert||'both';
  let h=`<div class="live-head"><div><h2 style="margin:0">${esc(d.title)}</h2><div class="lede" style="margin:4px 0 0">${done} de ${tot} séries feitas</div></div><div class="clock" id="clock">${elapsed()}</div></div>
  <div class="alertrow"><span class="field">Fim do descanso</span><div class="segs" role="group" aria-label="Alerta do fim do descanso">${[['both','Som e vibração'],['vib','Só vibração'],['off','Desligado']].map(([k,n])=>`<button data-a="alert" data-v="${k}" aria-pressed="${al===k}">${n}</button>`).join('')}</div></div>
  <p class="hint" style="margin-top:8px">Toque no número da série para marcar como aquecimento (A) ou até a falha (F).</p>`;
  h+=runs(d.items).map(([s,e])=>{
    if(e===s)return liveCard(d.items[s],s,false,true);
    let g=`<div class="ssgrp"><div class="sslabel">${grpName(e-s+1)} · uma série de cada, descanso no fim da rodada</div>`;
    for(let i=s;i<=e;i++)g+=liveCard(d.items[i],i,true,i===e);
    return g+`</div>`;
  }).join('');
  h+=UI.liveAdd?`<div class="search"><label for="lq" class="field" style="font-size:13px;font-weight:600;color:var(--ink);margin-bottom:6px">Adicionar exercício a este treino</label>
      <input id="lq" type="search" placeholder="Buscar: supino, remada…" value="${esc(UI.q)}" data-f="lq" autocomplete="off">
      <div class="results" id="lresults">${resultsHtml('live')}</div><button class="btn small ghost" data-a="liveadd" style="margin-top:8px">Fechar busca</button></div>`
    :`<div class="bar" style="justify-content:center"><button class="btn ghost" data-a="liveadd">+ Adicionar exercício</button></div>`;
  const c=UI.confirm==='discard';
  h+=`<div class="bar">${c?`<span>Descartar este treino sem salvar?</span><span class="grow"></span><button class="btn danger" data-a="discard">Descartar</button><button class="btn ghost" data-a="cancel">Continuar treinando</button>`:
    `<button class="btn ghost" data-a="askdiscard">Descartar</button><span class="grow"></span><button class="btn primary" data-a="finish">Finalizar</button>`}</div>`;
  return h;
}
/* resumo ao finalizar */
function finishSheet(){
  const d=UI.draft;const st=sessionStats(d);const F=UI.finish;const t=d.tplId&&tplById(d.tplId);
  return `<div class="sheet" data-a="closefinish"><div class="card" role="dialog" aria-modal="true" aria-label="Finalizar treino" data-stop="1">
   <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><h2>Finalizar treino</h2><button class="icon" data-a="closefinish" aria-label="Voltar ao treino">${svg(ICONS.x)}</button></div>
   <div class="kpis" style="margin-top:6px"><div class="kpi"><div class="v">${elapsed()}</div><div class="l">duração</div></div><div class="kpi"><div class="v">${st.nsets}</div><div class="l">séries válidas</div></div><div class="kpi"><div class="v">${st.vol>=1000?fmt(st.vol/1000,1)+' t':fmt(st.vol,0)+' kg'}</div><div class="l">volume</div></div></div>
   ${st.prs.length?`<h3>Recordes de hoje</h3><div class="prlist">${st.prs.map(p=>`<div class="prrow">${svg(ICONS.trophy)}<span><b>${esc(p.name)}</b><br><span class="sub">${p.type==='kg'?'Maior carga: ':'1RM estimado: '}${p.type==='kg'?fmt(p.kg)+' kg':fmt(p.e)+' kg'} (${fmt(p.kg)} kg × ${p.reps})</span></span></div>`).join('')}</div>`:''}
   ${F.diffs.length?`<h3>Diferente da ficha ${esc(t?t.name:'')}</h3><p class="hint" style="margin-top:0">Marque o que deve ir para a ficha. O que ficar desmarcado vale só para hoje.</p>
     <div class="difflist">${F.diffs.map(x=>`<label class="diff"><input type="checkbox" id="df-${esc(x.k)}" data-f="diff" data-k="${esc(x.k)}" ${F.pick[x.k]?'checked':''}> <span>${esc(x.label)}</span></label>`).join('')}</div>
     <div style="display:flex;gap:8px;margin-top:6px"><button class="link" data-a="diffall" data-v="1">Marcar tudo</button><button class="link" data-a="diffall" data-v="0">Não atualizar a ficha</button></div>`:''}
   <div class="bar"><button class="btn ghost" data-a="closefinish">Voltar ao treino</button><span class="grow"></span><button class="btn primary" data-a="savefinish">Salvar treino</button></div>
  </div></div>`;
}
function fmtDay(s){if(!s)return'';const d=parseDay(s);return d.getDate()+' '+MES[d.getMonth()]}
function vHist(){
  const ss=S.sessions.slice().sort((a,b)=>(b.startedAt||'').localeCompare(a.startedAt||''));
  const now=new Date();const mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7));
  const d30=new Date(now.getFullYear(),now.getMonth(),now.getDate()-29);
  const wk=ss.filter(s=>parseDay(s.day)>=mon),m30=ss.filter(s=>parseDay(s.day)>=d30);
  const volWk=wk.reduce((a,s)=>a+(s.volume||0),0);
  let h=`<h2>Histórico</h2><div class="kpis">
   <div class="kpi"><div class="v">${wk.length}</div><div class="l">treinos nesta semana</div></div>
   <div class="kpi"><div class="v">${m30.length}</div><div class="l">nos últimos 30 dias</div></div>
   <div class="kpi"><div class="v">${volWk>=1000?fmt(volWk/1000,1)+' t':fmt(volWk,0)+' kg'}</div><div class="l">volume na semana</div></div></div>`;
  if(!ss.length)return h+`<div class="empty">Seus treinos finalizados aparecem aqui, com cargas, séries e duração.<br><br><button class="btn primary" data-a="go" data-v="montar">Montar o primeiro treino</button></div>`;
  const cnt={};m30.forEach(s=>(s.muscles||[]).forEach(m=>cnt[m]=(cnt[m]||0)+1));
  const max=Math.max(1,...Object.values(cnt));
  h+=`<h3>Frequência por músculo · 30 dias</h3><div class="freq">${MUSC.map(m=>{const c=cnt[m.id]||0;return `<div class="fr"><span>${m.n}</span><span class="track"><span class="fill g-${m.g}" style="display:block;width:${c/max*100}%"></span></span><span class="num" style="text-align:right">${c}</span></div>`}).join('')}</div>`;
  h+=`<h3>Treinos</h3>`+ss.map(s=>{const d=parseDay(s.day);const c=UI.confirm==='ses:'+s.id;
    return `<details class="sess"><summary><div class="date"><div class="d">${d.getDate()}</div><div class="m">${MES[d.getMonth()]}</div></div>
    <div style="min-width:0"><div class="ttl">${esc(s.title)}</div><div class="sub num">${s.durationMin||0} min · ${s.sets||0} séries · ${fmt(s.volume||0,0)} kg${(s.prs||[]).length?' · '+s.prs.length+' recorde'+(s.prs.length>1?'s':''):''}</div>
    <div class="chips">${(s.muscles||[]).map(m=>MBY[m]?`<span class="chip g-${MBY[m].g}">${MBY[m].n}</span>`:'').join('')}</div></div></summary>
    <div class="body">${(s.prs||[]).length?`<p class="prline">${svg(ICONS.trophy)} ${s.prs.length} recorde${s.prs.length>1?'s':''}: ${s.prs.map(p=>esc(p.name)).join(', ')}</p>`:''}${(s.exercises||[]).map(e=>`<p><b>${esc(e.name)}</b><br><span class="num">${e.sets.map(x=>`<span class="hs ${x.t||''}">${x.t==='w'?'A ':''}${e.timed?x.reps+' s':(x.kg?fmt(x.kg)+'×':'')+x.reps+(x.kg?'':' reps')}${x.t==='f'?'F':''}${x.pr?'★':''}</span>`).join(' ')}</span></p>`).join('')}
    <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap"><button class="btn small ghost" data-a="redo" data-id="${s.id}">Repetir este treino</button>
    ${c?`<button class="btn small danger" data-a="delses" data-id="${s.id}">Excluir</button><button class="btn small ghost" data-a="cancel">Manter</button>`:`<button class="btn small ghost" data-a="askses" data-id="${s.id}">Excluir</button>`}</div></div></details>`}).join('');
  return h;
}
function vPeso(){
  const ws=S.weights.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const cur=ws.length?ws[ws.length-1].kg:NaN;
  const t30=new Date();t30.setDate(t30.getDate()-30);
  const base=ws.find(w=>parseDay(w.date)>=t30)||ws[0];
  const ch=ws.length>1?cur-(base?base.kg:cur):NaN;
  const goal=num(S.settings.goalKg),hgt=num(S.settings.heightCm);
  const imc=isFinite(cur)&&isFinite(hgt)&&hgt>0?cur/Math.pow(hgt/100,2):NaN;
  let h=`
  <form class="wform" id="wform"><label>Data<input id="wdate" type="date" value="${todayStr()}" max="${todayStr()}"></label><label>Peso (kg)<input id="wkg" type="text" inputmode="decimal" placeholder="${isFinite(cur)?fmt(cur):'80,0'}"></label><button class="btn primary" type="submit">Registrar</button></form>
  <div class="kpis"><div class="kpi"><div class="v">${fmt(cur)}</div><div class="l">peso atual (kg)</div></div>
   <div class="kpi"><div class="v ${ch>0?'up':ch<0?'down':''}">${isFinite(ch)?(ch>0?'+':'')+fmt(ch):'–'}</div><div class="l">variação 30 dias</div></div>
   <div class="kpi"><div class="v">${isFinite(goal)&&isFinite(cur)?(cur-goal>0?'−':'+')+fmt(Math.abs(cur-goal)):isFinite(imc)?fmt(imc):'–'}</div><div class="l">${isFinite(goal)&&isFinite(cur)?'até a meta (kg)':'IMC'}</div></div></div>`;
  h+=ws.length>=2?`<div class="chart" id="wchart">${chart(ws,goal)}</div>`:`<div class="empty">${ws.length?'Registre mais um peso para ver o gráfico da evolução.':'Registre seu peso, de preferência no mesmo horário, para acompanhar a evolução.'}</div>`;
  h+=`<h3>Meta e altura</h3><div class="wform" style="margin-top:0"><label>Meta (kg)<input id="goal" type="text" inputmode="decimal" data-f="goal" value="${isFinite(goal)?fmt(goal):''}" placeholder="opcional"></label><label>Altura (cm)<input id="hgt" type="text" inputmode="numeric" data-f="hgt" value="${isFinite(hgt)?hgt:''}" placeholder="para o IMC"></label>${isFinite(imc)?`<div style="padding-bottom:10px;font-size:13px;color:var(--muted)">IMC <b class="num" style="color:var(--ink)">${fmt(imc)}</b></div>`:''}</div>`;
  if(ws.length){h+=`<h3>Registros</h3><div class="wl">${ws.slice().reverse().map((w,i,arr)=>{const prev=arr[i+1];const dd=prev?w.kg-prev.kg:NaN;const c=UI.confirm==='w:'+w.id;
    return `<div class="wr"><span class="num" style="width:62px">${fmtDay(w.date)}</span><span class="grow num"><b>${fmt(w.kg)} kg</b> <span class="delta ${dd>0?'up':dd<0?'down':''}">${isFinite(dd)&&dd!==0?(dd>0?'+':'')+fmt(dd):''}</span></span>
    ${c?`<button class="btn small danger" data-a="delw" data-id="${w.id}">Excluir</button><button class="btn small ghost" data-a="cancel">Manter</button>`:`<button class="icon" data-a="askw" data-id="${w.id}" aria-label="Excluir registro">${svg(ICONS.x)}</button>`}</div>`}).join('')}</div>`}
  return h;
}
function chart(ws,goal){
  const W=Math.max(300,Math.min(700,(document.getElementById('app').clientWidth||600)-20)),H=220,pl=40,pr=14,pt=14,pb=26;
  const xs=ws.map(w=>parseDay(w.date).getTime());const ys=ws.map(w=>w.kg);
  let lo=Math.min(...ys,isFinite(goal)?goal:Infinity),hi=Math.max(...ys,isFinite(goal)?goal:-Infinity);
  const pad=Math.max(0.5,(hi-lo)*0.15);lo=Math.floor(lo-pad);hi=Math.ceil(hi+pad);
  const x0=xs[0],x1=xs[xs.length-1]===x0?x0+86400000:xs[xs.length-1];
  const X=t=>pl+(t-x0)/(x1-x0)*(W-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);
  const step=niceStep((hi-lo)/4);let g='';
  for(let v=Math.ceil(lo/step)*step;v<=hi+1e-9;v+=step){g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--mono)">${fmt(v)}</text>`}
  const pts=ws.map((w,i)=>`${X(xs[i]).toFixed(1)},${Y(w.kg).toFixed(1)}`);
  const area=`M${X(xs[0])},${H-pb} L${pts.join(' L')} L${X(xs[xs.length-1])},${H-pb} Z`;
  const last=ws.length-1;
  const lbl=[0,last].filter((v,i,a)=>a.indexOf(v)===i).map(i=>`<text x="${X(xs[i])}" y="${H-8}" text-anchor="${i===0?'start':'end'}" font-size="11" fill="var(--muted)" font-family="var(--mono)">${fmtDay(ws[i].date)}</text>`).join('');
  const gl=isFinite(goal)?`<line x1="${pl}" x2="${W-pr}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W-pr}" y="${Y(goal)-5}" text-anchor="end" font-size="11" fill="var(--ok)" font-family="var(--mono)">meta ${fmt(goal)}</text>`:'';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução do peso">${g}<path d="${area}" fill="var(--accent)" opacity=".1"/>${gl}<polyline points="${pts.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>${ws.length<40?ws.map((w,i)=>`<circle cx="${X(xs[i])}" cy="${Y(w.kg)}" r="${i===last?5:2.5}" fill="${i===last?'var(--accent)':'var(--surface)'}" stroke="var(--accent)" stroke-width="1.6"/>`).join(''):`<circle cx="${X(xs[last])}" cy="${Y(ws[last].kg)}" r="5" fill="var(--accent)"/>`}${lbl}</svg>`;
}
function niceStep(r){const p=Math.pow(10,Math.floor(Math.log10(r||1)));const n=r/p;return (n<=1?1:n<=2?2:n<=5?5:10)*p}

/* ---------- estatísticas ---------- */
const DAY=86400000;
const dayKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const weekStart=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
// séries válidas por músculo (principal 1, auxiliar 0,5) num período
function muscleSets(sinceMs){
  const out={};
  for(const s of S.sessions){const t=new Date(s.startedAt).getTime();if(t<sinceMs)continue;
    for(const ex of s.exercises||[]){const x=EXBY[ex.id];const n=workSets(ex.sets).length;if(!n)continue;
      const prim=x?x.m:[ex.mus];const sec=x?x.s:[];
      prim.forEach(m=>out[m]=(out[m]||0)+n);sec.forEach(m=>{if(!prim.includes(m))out[m]=(out[m]||0)+n*0.5})}}
  return out;
}
// fadiga: carga recente que cai pela metade a cada 36 h
function muscleFatigue(){
  const now=Date.now(),out={};
  for(const s of S.sessions){const h=(now-new Date(s.startedAt).getTime())/3600000;if(h>24*7||h<0)continue;const w=Math.pow(0.5,h/36);
    for(const ex of s.exercises||[]){const x=EXBY[ex.id];const n=workSets(ex.sets).length;if(!n)continue;
      const prim=x?x.m:[ex.mus];const sec=x?x.s:[];
      prim.forEach(m=>out[m]=(out[m]||0)+n*w);sec.forEach(m=>{if(!prim.includes(m))out[m]=(out[m]||0)+n*0.5*w})}}
  return out;
}
const fatState=f=>!f||f<2?['rec','Recuperado']:f<6?['mid','Recuperando']:['hot','Cansado'];
const balState=v=>!v?['zero','Sem treino']:v<5?['low','Pouco']:v<10?['mid','Abaixo da faixa']:v<=20?['ok','Na faixa']:['hot','Acima da faixa'];
const MUSCLE_REGIONS={front:{chest:'peito',abs:'abdomen',obliques:'abdomen',serratus:'abdomen',biceps:'biceps',triceps:'triceps',deltoids:'ombros',quadriceps:'quad',calves:'pant',adductors:'adutores',trapezius:'trapezio',forearm:'antebraco'},
  back:{trapezius:'trapezio',deltoids:'ombros','upper-back':'costas',triceps:'triceps','lower-back':'lombar',forearm:'antebraco',gluteal:'gluteo',adductors:'adutores',hamstring:'post',calves:'pant'}};
function bodySvg(view,cls){
  const B=window.BODY;if(!B)return '';
  const parts=B[view];const map=MUSCLE_REGIONS[view];
  return `<svg class="body" viewBox="${B.vb[view]}" role="img" aria-label="Corpo, vista ${view==='front'?'de frente':'de costas'}">${Object.entries(parts).map(([k,ps])=>{const m=map[k];const c=m?'m '+(cls[m]||'zero'):'inert';
    return ps.map(d=>`<path class="${c}" d="${d}">${m?`<title>${MBY[m].n}</title>`:''}</path>`).join('')}).join('')}</svg>`;
}
function streaks(){
  const weeks=new Set(S.sessions.map(s=>weekStart(parseDay(s.day)).getTime()));
  let cur=0;let w=weekStart(new Date()).getTime();
  if(!weeks.has(w))w-=7*DAY;
  while(weeks.has(w)){cur++;w-=7*DAY}
  const all=[...weeks].sort((a,b)=>a-b);let best=0,run=0,prev=null;
  for(const x of all){run=prev!=null&&Math.round((x-prev)/DAY)===7?run+1:1;best=Math.max(best,run);prev=x}
  return {cur,best};
}
function heatmap(){
  const byDay={};for(const s of S.sessions)byDay[s.day]=(byDay[s.day]||0)+(s.sets||0);
  const end=new Date();const start=weekStart(new Date(end.getFullYear(),end.getMonth(),end.getDate()-364));
  const cell=13,gap=3,weeks=Math.ceil((end-start)/DAY/7)+1;const W=weeks*(cell+gap)+24,H=7*(cell+gap)+20;
  let cells='',months='';let lastM=-1;
  for(let w=0;w<weeks;w++){
    const col=new Date(start.getTime()+w*7*DAY);
    if(col.getMonth()!==lastM&&col.getDate()<=7){months+=`<text x="${24+w*(cell+gap)}" y="10" class="hm-t">${MES[col.getMonth()]}</text>`;lastM=col.getMonth()}
    for(let d=0;d<7;d++){const dt=new Date(start.getFullYear(),start.getMonth(),start.getDate()+w*7+d);if(dt>end)break;
      const k=dayKey(dt);const v=byDay[k]||0;const lv=!v?0:v<=10?1:v<=20?2:3;
      cells+=`<rect x="${24+w*(cell+gap)}" y="${16+d*(cell+gap)}" width="${cell}" height="${cell}" rx="2" class="hm l${lv}"><title>${fmtDay(k)}: ${v?v+' séries':'sem treino'}</title></rect>`}
  }
  const dl=['seg','','qua','','sex','',''].map((t,d)=>t?`<text x="0" y="${26+d*(cell+gap)}" class="hm-t">${t}</text>`:'').join('');
  return `<div class="scroll hmwrap" id="hmwrap"><svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Treinos do último ano">${months}${dl}${cells}</svg></div>
    <div class="legend" style="margin-top:6px"><span>Menos</span><i class="hmk l0"></i><i class="hmk l1"></i><i class="hmk l2"></i><i class="hmk l3"></i><span>Mais séries no dia</span></div>`;
}
function lineChart(pts,opt){
  opt=opt||{};if(pts.length<2)return '';
  const W=Math.max(300,Math.min(700,(document.getElementById('app').clientWidth||600)-20)),H=200,pl=44,pr=14,pt=14,pb=26;
  const xs=pts.map(p=>parseDay(p.date).getTime()),ys=pts.map(p=>p.v);const goal=opt.goal;
  let lo=Math.min(...ys,isFinite(goal)?goal:Infinity),hi=Math.max(...ys,isFinite(goal)?goal:-Infinity);
  const pad=Math.max(opt.minPad||0.5,(hi-lo)*0.15);lo=Math.floor(lo-pad);hi=Math.ceil(hi+pad);
  const x0=xs[0],x1=xs[xs.length-1]===x0?x0+DAY:xs[xs.length-1];
  const X=t=>pl+(t-x0)/(x1-x0)*(W-pl-pr),Y=v=>pt+(hi-v)/(hi-lo)*(H-pt-pb);
  const step=niceStep((hi-lo)/4);let g='';
  for(let v=Math.ceil(lo/step)*step;v<=hi+1e-9;v+=step)g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--mono)">${fmt(v)}</text>`;
  const P=pts.map((p,i)=>`${X(xs[i]).toFixed(1)},${Y(p.v).toFixed(1)}`);const last=pts.length-1;
  const gl=isFinite(goal)?`<line x1="${pl}" x2="${W-pr}" y1="${Y(goal)}" y2="${Y(goal)}" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${W-pr}" y="${Y(goal)-5}" text-anchor="end" font-size="11" fill="var(--ok)" font-family="var(--mono)">meta ${fmt(goal)}</text>`:'';
  const lbl=[0,last].map(i=>`<text x="${X(xs[i])}" y="${H-8}" text-anchor="${i===0?'start':'end'}" font-size="11" fill="var(--muted)" font-family="var(--mono)">${fmtDay(pts[i].date)}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.label||'Evolução')}">${g}<path d="M${X(xs[0])},${H-pb} L${P.join(' L')} L${X(xs[last])},${H-pb} Z" fill="var(--accent)" opacity=".1"/>${gl}<polyline points="${P.join(' ')}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linejoin="round"/>${pts.length<40?pts.map((p,i)=>`<circle cx="${X(xs[i])}" cy="${Y(p.v)}" r="${i===last?5:2.5}" fill="${i===last?'var(--accent)':'var(--surface)'}" stroke="var(--accent)" stroke-width="1.6"/>`).join(''):''}${lbl}</svg>`;
}
function recordsList(){
  const ids=new Set();for(const s of S.sessions)for(const ex of s.exercises||[])if(!ex.timed&&ex.mus!=='cardio')ids.add(ex.id);
  return [...ids].map(id=>{const b=bestOf(id);const h=histFor(id);return {id,name:(EXBY[id]&&EXBY[id].n)||(h[0]&&h[0].ex.name)||id,...b,n:h.length,lastAt:h[0]&&h[0].s.startedAt}})
    .filter(r=>r.e>0).sort((a,b)=>(b.lastAt||'').localeCompare(a.lastAt||''));
}
function vProg(){
  const now=Date.now();const st=streaks();const yr=new Date().getFullYear();
  const inYear=S.sessions.filter(s=>s.day&&s.day.startsWith(String(yr))).length;
  let h=`<h2>Progresso</h2><div class="kpis kpis4">
    <div class="kpi"><div class="v">${st.cur}</div><div class="l">semana${st.cur===1?'':'s'} seguida${st.cur===1?'':'s'} treinando</div></div>
    <div class="kpi"><div class="v">${st.best}</div><div class="l">melhor sequência (semanas)</div></div>
    <div class="kpi"><div class="v">${inYear}</div><div class="l">treinos em ${yr}</div></div>
    <div class="kpi"><div class="v">${S.sessions.reduce((a,s)=>a+((s.prs||[]).length),0)}</div><div class="l">recordes batidos</div></div></div>`;
  if(!S.sessions.length)return h+`<div class="empty">Finalize o primeiro treino para ver o mapa muscular, a sequência e os recordes.<br><br><button class="btn primary" data-a="go" data-v="montar">Montar treino</button></div>`;
  const mode=UI.statMode||'bal';
  let cls={},rows=[];
  if(mode==='bal'){const ms=muscleSets(now-7*DAY);
    MUSC.filter(m=>m.id!=='cardio').forEach(m=>{const v=ms[m.id]||0;const [c,t]=balState(v);cls[m.id]=c;rows.push({m,v,c,t,txt:fmt(v)+' séries'})});
  }else{const f=muscleFatigue();
    MUSC.filter(m=>m.id!=='cardio').forEach(m=>{const v=f[m.id]||0;const [c,t]=fatState(v);cls[m.id]='f-'+c;
      const hrs=v<2?0:Math.ceil(36*Math.log2(v/2));rows.push({m,v,c:'f-'+c,t,txt:hrs?`~${hrs} h para recuperar`:'pronto para treinar'})});}
  rows.sort((a,b)=>b.v-a.v);
  h+=`<section class="panel"><div class="split-head"><h3 style="margin:0">Mapa muscular</h3>
    <div class="segs" role="group" aria-label="Modo do mapa"><button data-a="statmode" data-v="bal" aria-pressed="${mode==='bal'}">Equilíbrio</button><button data-a="statmode" data-v="fat" aria-pressed="${mode==='fat'}">Fadiga</button></div></div>
    <p class="hint">${mode==='bal'?'Séries válidas por músculo nos últimos 7 dias (auxiliar conta meia). A faixa usual para crescer é de 10 a 20 por semana.':'Quanto do esforço recente ainda pesa em cada músculo. A carga cai pela metade a cada 36 horas.'}</p>
    <div class="bodies"><figure>${bodySvg('front',cls)}<figcaption>Frente</figcaption></figure><figure>${bodySvg('back',cls)}<figcaption>Costas</figcaption></figure></div>
    <div class="legend">${mode==='bal'?[['zero','Sem treino'],['low','1 a 4'],['mid','5 a 9'],['ok','10 a 20'],['hot','Mais de 20']].map(([c,t])=>`<span><i class="lg ${c}"></i>${t}</span>`).join(''):[['f-rec','Recuperado'],['f-mid','Recuperando'],['f-hot','Cansado']].map(([c,t])=>`<span><i class="lg ${c}"></i>${t}</span>`).join('')}</div>
    <div class="mrows">${rows.map(r=>`<div class="mrow"><span>${r.m.n}</span><span class="track"><span class="fill ${r.c}" style="width:${mode==='bal'?Math.min(100,r.v/20*100):Math.min(100,r.v/10*100)}%"></span>${mode==='bal'?'<span class="band"></span>':''}</span><span class="num">${r.txt}</span></div>`).join('')}</div></section>`;
  h+=`<section class="panel"><h3 style="margin:0 0 8px">Último ano</h3>${heatmap()}</section>`;
  const recs=recordsList();
  if(recs.length){
    const sel=UI.recEx&&recs.find(r=>r.id===UI.recEx)?UI.recEx:recs[0].id;
    const pts=histFor(sel).map(({s,ex})=>({date:s.day,v:Math.max(0,...workSets(ex.sets).map(st=>e1rm(st.kg,st.reps)))})).filter(p=>p.v>0).reverse();
    const byDay=[];for(const p of pts){const l=byDay[byDay.length-1];if(l&&l.date===p.date)l.v=Math.max(l.v,p.v);else byDay.push({...p})}
    h+=`<section class="panel"><h3 style="margin:0 0 8px">Recordes e 1RM estimado</h3>
      <label class="field" style="width:100%">Exercício <select id="recsel" data-f="recex" style="flex:1;max-width:100%">${recs.map(r=>`<option value="${esc(r.id)}" ${r.id===sel?'selected':''}>${esc(r.name)}</option>`).join('')}</select></label>
      ${byDay.length>=2?`<div class="chart">${lineChart(byDay.map(p=>({date:p.date,v:Math.round(p.v*10)/10})),{label:'1RM estimado',minPad:2})}</div>`:`<p class="hint">Faça mais uma sessão deste exercício para ver a curva.</p>`}
      <div class="rtable">${recs.slice(0,30).map(r=>`<div class="rrow ${r.id===sel?'on':''}" data-a="recpick" data-id="${esc(r.id)}"><span class="grow"><b>${esc(r.name)}</b><br><span class="sub">${r.n} sessões</span></span>
        <span class="rv"><b class="num">${fmt(r.e)} kg</b><span class="sub">1RM est. · ${fmtDay(r.eAt)}</span></span><span class="rv"><b class="num">${fmt(r.kg)} kg</b><span class="sub">maior carga</span></span></div>`).join('')}</div>
      <p class="hint">1RM estimado pela fórmula de Epley: carga × (1 + repetições ÷ 30). Séries de aquecimento e por tempo não entram.</p></section>`;
  }
  return h;
}
/* ---------- corpo: peso e medidas ---------- */
const MEAS=[['cintura','Cintura','cm'],['quadril','Quadril','cm'],['peito','Peito','cm'],['braco','Braço','cm'],['antebraco','Antebraço','cm'],['coxa','Coxa','cm'],['panturrilha','Panturrilha','cm'],['pescoco','Pescoço','cm'],['gordura','Gordura corporal','%']];
function vCorpo(){
  const tab=UI.bodyTab||'peso';
  let h=`<h2>Corpo</h2><div class="segs" role="group" aria-label="Seção" style="margin-top:6px"><button data-a="bodytab" data-v="peso" aria-pressed="${tab==='peso'}">Peso</button><button data-a="bodytab" data-v="medidas" aria-pressed="${tab==='medidas'}">Medidas</button></div>`;
  return h+(tab==='peso'?vPeso():vMedidas());
}
function vMedidas(){
  const ms=S.measures.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const sel=UI.measSel||'cintura';const def=MEAS.find(m=>m[0]===sel)||MEAS[0];
  const lastVal=k=>{for(let i=ms.length-1;i>=0;i--)if(isFinite(ms[i].vals&&ms[i].vals[k]))return {v:ms[i].vals[k],date:ms[i].date,i};return null};
  let h=`<form class="mform" id="mform"><label class="mdate">Data<input id="mdate" type="date" value="${todayStr()}" max="${todayStr()}"></label>
    ${MEAS.map(([k,n,u])=>{const l=lastVal(k);return `<label>${n} (${u})<input id="m-${k}" type="text" inputmode="decimal" placeholder="${l?fmt(l.v):''}"></label>`}).join('')}
    <div class="mbtn"><button class="btn primary" type="submit">Registrar medidas</button><span class="hint" style="margin:0">Preencha só as que mediu hoje.</span></div></form>`;
  if(!ms.length)return h+`<div class="empty">Registre suas medidas a cada 2 a 4 semanas, sempre no mesmo horário e com a fita no mesmo ponto.</div>`;
  h+=`<div class="mcards">${MEAS.map(([k,n,u])=>{const l=lastVal(k);if(!l)return '';
    const first=ms.find(m=>isFinite(m.vals&&m.vals[k]));const d=l.v-first.vals[k];
    return `<button class="mcard ${k===sel?'on':''}" data-a="meas" data-v="${k}"><span class="l">${n}</span><span class="v num">${fmt(l.v)} ${u}</span><span class="sub">${first.date!==l.date?`${d>0?'+':''}${fmt(d)} ${u} desde ${fmtDay(first.date)}`:'primeiro registro'}</span></button>`}).join('')}</div>`;
  const pts=ms.filter(m=>isFinite(m.vals&&m.vals[sel])).map(m=>({date:m.date,v:m.vals[sel]}));
  h+=`<div class="chart">${pts.length>=2?lineChart(pts,{label:def[1]}):`<p class="hint" style="padding:10px">Registre ${def[1].toLowerCase()} mais uma vez para ver a curva.</p>`}</div>`;
  h+=`<h3>Registros</h3><div class="wl">${ms.slice().reverse().map(m=>{const c=UI.confirm==='m:'+m.id;
    return `<div class="wr"><span class="num" style="width:62px">${fmtDay(m.date)}</span><span class="grow" style="font-size:13px">${MEAS.filter(([k])=>isFinite(m.vals&&m.vals[k])).map(([k,n,u])=>`${n} <b class="num">${fmt(m.vals[k])}</b>${u==='%'?'%':''}`).join(' · ')}</span>
    ${c?`<button class="btn small danger" data-a="delm" data-id="${m.id}">Excluir</button><button class="btn small ghost" data-a="cancel">Manter</button>`:`<button class="icon" data-a="askm" data-id="${m.id}" aria-label="Excluir registro">${svg(ICONS.x)}</button>`}</div>`}).join('')}</div>`;
  return h;
}
/* ---------- dados e backup ---------- */
function dataSheet(){
  let used=0;try{used=(localStorage.getItem(KEY)||'').length}catch(e){}
  const lb=S.settings.lastBackup;
  return `<div class="sheet" data-a="closedata"><div class="card" role="dialog" aria-modal="true" aria-label="Dados e backup" data-stop="1">
   <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start"><h2>Dados e backup</h2><button class="icon" data-a="closedata" aria-label="Fechar">${svg(ICONS.x)}</button></div>
   <p class="lede">Seus treinos, fichas, peso e medidas ficam só neste aparelho, sem conta e sem internet. Se apagar o app ou os dados do navegador, eles somem. Exporte um backup de vez em quando e guarde no Drive, no e-mail ou no computador.</p>
   <div class="kpis"><div class="kpi"><div class="v">${S.sessions.length}</div><div class="l">treinos</div></div><div class="kpi"><div class="v">${S.templates.length}</div><div class="l">fichas</div></div><div class="kpi"><div class="v">${fmt(used/1024/1024,2)} MB</div><div class="l">usados</div></div></div>
   <p class="hint">${lb?'Último backup: '+fmtDay(lb.slice(0,10))+' de '+lb.slice(0,4):'Nenhum backup feito ainda.'}</p>
   <div class="bar" style="justify-content:flex-start"><button class="btn primary" data-a="export">Exportar backup</button>
     <label class="btn" for="impfile">Importar backup</label><input id="impfile" type="file" accept=".json,application/json" hidden></div>
   ${UI.imp?`<div class="impbox"><p style="margin:0 0 8px">Backup lido: <b>${UI.imp.sessions.length}</b> treinos, <b>${UI.imp.templates.length}</b> fichas, <b>${UI.imp.weights.length}</b> pesos e <b>${UI.imp.measures.length}</b> medidas.</p>
     <div class="bar" style="margin-top:0;justify-content:flex-start"><button class="btn" data-a="impmerge">Juntar com o que já tenho</button><button class="btn danger" data-a="impreplace">Substituir tudo</button><button class="btn ghost" data-a="impcancel">Cancelar</button></div></div>`:''}
   <h3>Instalar no celular</h3>
   <p class="hint" style="margin-top:0"><b>iPhone:</b> no Safari, toque em Compartilhar e depois em "Adicionar à Tela de Início".<br><b>Android:</b> no Chrome, abra o menu ⋮ e toque em "Instalar app".<br>Depois de aberto uma vez, o app funciona em modo avião.</p>
   <p class="hint" id="swstate">${SWSTATE}</p>
  </div></div>`;
}

/* descanso e séries por tempo */
const fmtClock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function renderRest(){
  const el=document.getElementById('restbar');
  document.body.classList.toggle('resting',!!((UI.rest||UI.work)&&UI.view==='treino'));
  if(UI.view!=='treino'||(!UI.rest&&!UI.work)){el.innerHTML='';return}
  if(UI.work){const left=Math.max(0,Math.ceil((UI.work.until-Date.now())/1000));const tot=UI.work.total||1;
    el.innerHTML=`<div class="rest work" role="status"><span class="prog" id="restp" style="width:${Math.min(100,(1-left/tot)*100)}%"></span><span>Série</span><span class="t" id="restt">${fmtClock(left)}</span><button data-a="workstop">Concluir agora</button><button data-a="workcancel">Cancelar</button><span class="nx">${esc(UI.draft&&UI.draft.items[UI.work.i]?UI.draft.items[UI.work.i].name:'')}</span></div>`;return}
  if(UI.rest.ended){const over=Math.max(0,Math.floor((Date.now()-UI.rest.until)/1000));
    el.innerHTML=`<div class="rest over" role="status"><span>Pronto</span><span class="t" id="restt">+${fmtClock(over)}</span><button data-a="rest" data-d="0">Fechar</button>${UI.rest.next?`<span class="nx">A seguir: ${esc(UI.rest.next)}</span>`:''}</div>`;return}
  const left=Math.max(0,Math.ceil((UI.rest.until-Date.now())/1000));const tot=UI.rest.total||left||1;
  el.innerHTML=`<div class="rest" role="status"><span class="prog" id="restp" style="width:${Math.min(100,(1-left/tot)*100)}%"></span>
    <span>Descanso</span><span class="t" id="restt">${fmtClock(left)}</span><button data-a="rest" data-d="-15">−15 s</button><button data-a="rest" data-d="15">+15 s</button><button data-a="rest" data-d="0">Pular</button>
    ${UI.rest.next?`<span class="nx">A seguir: ${esc(UI.rest.next)}</span>`:''}</div>`;
}
let lastLeft=null;
function tick(){
  const c=document.getElementById('clock');if(c&&UI.draft)c.textContent=elapsed();
  if(UI.work){const left=Math.ceil((UI.work.until-Date.now())/1000);
    if(left<=0){const {i,j}=UI.work;UI.work=null;alertEnd();if(UI.draft&&UI.draft.items[i]&&!UI.draft.items[i].sets[j].done)markDone(i,j);else renderRest();return}
    if(left<=3&&left!==lastLeft)alertTick();lastLeft=left;
    const t=document.getElementById('restt');if(t)t.textContent=fmtClock(left);
    const p=document.getElementById('restp');if(p)p.style.width=Math.min(100,(1-left/(UI.work.total||left))*100)+'%';return}
  if(!UI.rest)return;
  if(UI.rest.ended){const over=Math.floor((Date.now()-UI.rest.until)/1000);
    if(over>1800){UI.rest=null;saveRest();renderRest();return}
    const t=document.getElementById('restt');if(t)t.textContent='+'+fmtClock(over);return}
  const left=Math.ceil((UI.rest.until-Date.now())/1000);
  if(left<=0){
    const late=Date.now()-UI.rest.until>5000;UI.rest.ended=true;saveRest();renderRest();lastLeft=null;
    if(!late){alertEnd();if(UI.view==='treino')toast('Descanso encerrado. Próxima série!')}
    return;
  }
  if(left<=3&&left!==lastLeft)alertTick();
  lastLeft=left;
  const t=document.getElementById('restt');if(t)t.textContent=fmtClock(left);
  const p=document.getElementById('restp');if(p)p.style.width=Math.min(100,(1-left/(UI.rest.total||left))*100)+'%';
}
setInterval(tick,250);
function nextLabel(items,i){
  const run=runOf(items,i);
  if(run){const first=items[run[0]];const pending=items.slice(run[0],run[1]+1).some(it=>it.sets.some(s=>!s.done));return pending?first.name+' (próxima rodada)':nextAfter(items,run[1])}
  const it=items[i];const k=it.sets.findIndex(s=>!s.done);
  if(k>=0)return it.name+(it.sets[k].t==='w'?' · aquecimento':' · série '+(workSets(it.sets.slice(0,k+1)).length));
  return nextAfter(items,i);
}
function nextAfter(items,i){for(let k=i+1;k<items.length;k++)if(items[k].sets.some(s=>!s.done))return items[k].name;for(let k=0;k<i;k++)if(items[k].sets.some(s=>!s.done))return items[k].name;return ''}
function scrollToItem(k){
  const it=UI.draft&&UI.draft.items[k];if(!it)return;const j=Math.max(0,it.sets.findIndex(s=>!s.done));
  const el=document.getElementById('kg-'+k+'-'+j)||document.getElementById('lx-'+k);
  if(el)try{el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch(e){}
}
function markDone(i,j){
  const items=UI.draft.items;const it=items[i];const s=it.sets[j];s.done=!s.done;
  if(!s.done){delete s.pr;saveDraft();render();return}
  const rec=checkRecord(it,j);
  if(rec){s.pr=rec.type;toast(rec.type==='e1rm'?`Novo recorde em ${it.name}: 1RM estimado ${fmt(rec.v)} kg (antes ${fmt(rec.prev)} kg)`:`Maior carga em ${it.name}: ${fmt(rec.kg)} kg (antes ${fmt(rec.prev)} kg)`)}
  const run=runOf(items,i);
  if(s.t!=='w'&&run&&i<run[1]){
    UI.rest=null;saveRest();saveDraft();render();if(!rec)toast('Agora: '+items[i+1].name);scrollToItem(i+1);return;
  }
  let rest=run?(+items[run[1]].rest||0):(+it.rest||0);
  if(s.t==='w')rest=Math.min(rest||60,60);
  const pending=items.some(x=>x.sets.some(y=>!y.done));
  if(rest>0&&pending){UI.rest={until:Date.now()+rest*1000,total:rest,next:nextLabel(items,i)};lastLeft=null}else UI.rest=null;
  saveRest();saveDraft();render();
  if(run&&s.t!=='w')scrollToItem(run[0]);
  if(!pending&&!rec)toast('Todas as séries feitas. Toque em Finalizar para salvar.');
}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.disabled)return;
  const a=b.dataset.a,i=+b.dataset.i,j=+b.dataset.j,id=b.dataset.id;
  const sp=S.settings.split;
  switch(a){
    case 'go':go(b.dataset.v);break;
    case 'lvl':S.settings={...S.settings,level:b.dataset.v};saveSettings();render();break;
    case 'alert':unlockAudio();S.settings={...S.settings,alert:b.dataset.v};saveSettings();render();if(b.dataset.v==='both')beep(988,0.15);if(b.dataset.v!=='off')vibrate(200);break;
    case 'info':UI.info=id;renderSheet();break;
    case 'closeinfo':if(e.target.closest('[data-stop]')&&!e.target.closest('button[data-a="closeinfo"]'))return;UI.info=null;renderSheet();break;
    case 'data':UI.data=true;UI.imp=null;renderSheet();break;
    case 'closedata':if(e.target.closest('[data-stop]')&&!e.target.closest('button[data-a="closedata"]'))return;UI.data=false;UI.imp=null;renderSheet();break;
    case 'export':exportBackup();break;
    case 'impmerge':if(UI.imp){applyBackup(UI.imp,'merge');UI.imp=null;renderSheet();toast('Backup juntado aos seus dados.')}break;
    case 'impreplace':if(UI.imp){applyBackup(UI.imp,'replace');UI.imp=null;renderSheet();toast('Dados substituídos pelo backup.')}break;
    case 'impcancel':UI.imp=null;renderSheet();break;
    case 'addq':{const x=EXBY[id];if(!x)return;
      if(b.dataset.live){const m=x.m[0];const p=mkItem(x,m);UI.draft.items.push(draftItem(p));saveDraft();UI.liveAdd=false;UI.q='';render();toast(x.n+' adicionado ao treino.');scrollToItem(UI.draft.items.length-1);break}
      const m=x.m.find(mm=>UI.muscles.includes(mm))||x.m[0];UI.plan.push(mkItem(x,m));if(!UI.muscles.includes(m))UI.muscles.push(m);render();toast(x.n+' adicionado.');break}
    case 'step':{const n=+b.dataset.n;if(n===3&&!UI.plan.length&&UI.muscles.length)genPlan();UI.step=n;render();break}
    case 'eq':{const q=new Set(S.settings.equipment||[]);q.has(id)?q.delete(id):q.add(id);S.settings={...S.settings,equipment:[...q]};
      UI.muscles=UI.muscles.filter(m=>availFor(m).length);UI.plan=normalizeGroups(UI.plan.filter(p=>EXBY[p.id]&&EXBY[p.id].e.every(x=>eqSet().has(x))));saveSettings();render();break}
    case 'mus':{UI.muscles=UI.muscles.includes(id)?UI.muscles.filter(m=>m!==id):[...UI.muscles,id];render();break}
    case 'gen':genPlan();UI.step=3;UI.tplName='';UI.tplId=null;UI.open.clear();render();break;
    case 'swap':{const p=UI.plan[i];const x=swapFor(p);if(x){const n=fillItem({...mkItem(x,p.mus),sets:p.sets,grp:p.grp});UI.plan[i]=n;render()}break}
    case 'mv':{const d=+b.dataset.d;const k=i+d;if(k>=0&&k<UI.plan.length){[UI.plan[i],UI.plan[k]]=[UI.plan[k],UI.plan[i]];normalizeGroups(UI.plan);UI.open.clear();render()}break}
    case 'rm':UI.plan.splice(i,1);normalizeGroups(UI.plan);UI.open.clear();render();break;
    case 'opts':UI.open.has(i)?UI.open.delete(i):UI.open.add(i);render();break;
    case 'link':{toggleLink(UI.plan,i);const r=runOf(UI.plan,i);if(r){const mx=Math.max(...UI.plan.slice(r[0],r[1]+1).map(p=>+p.rest||0));UI.plan[r[1]].rest=mx}render();break}
    case 'savetpl':{const n=(UI.tplName||'').trim();if(!n){toast('Dê um nome à ficha, por exemplo "Treino A".');document.getElementById('tplname').focus();return}
      addItem('templates',{name:n,muscles:UI.muscles.slice(),plan:UI.plan.map(p=>({...p})),createdAt:new Date().toISOString()}).then(nid=>{UI.tplId=nid;render();toast('Ficha "'+n+'" salva.')});break}
    case 'updtpl':{const t=tplById(UI.tplId);if(!t)return;const n=(UI.tplName||'').trim()||t.name;
      setItem('templates',t.id,{...t,name:n,muscles:UI.muscles.slice(),plan:UI.plan.map(p=>({...p})),updatedAt:new Date().toISOString()});toast('Ficha "'+n+'" atualizada.');break}
    case 'opentpl':{const t=tplById(id);if(!t)return;loadTemplate(t);UI.step=3;UI.open.clear();render();
      const miss=(t.plan||[]).some(p=>EXBY[p.id]&&!EXBY[p.id].e.every(x=>eqSet().has(x)));if(miss)toast('Alguns exercícios desta ficha usam equipamento que você desmarcou.');
      const el=document.querySelector('.steps');if(el)try{el.scrollIntoView({block:'start'})}catch(e){}break}
    case 'asktpl':UI.confirm='tpl:'+id;render();break;
    case 'deltpl':UI.confirm=null;if(UI.tplId===id)UI.tplId=null;delItem('templates',id);render();break;
    case 'start':unlockAudio();startWorkout();break;
    case 'preset':createPreset(b.dataset.v);break;
    case 'customsplit':customSplit();break;
    case 'splitedit':UI.splitEdit=!UI.splitEdit;UI.confirm=null;render();break;
    case 'pickslot':UI.slotPick=i===nextSlot()?null:i;render();break;
    case 'startslot':{const s=sp&&sp.slots[i];const t=s&&tplById(s.tplId);if(!t){toast('A ficha deste dia não existe mais. Edite a divisão.');return}
      if(UI.draft){toast('Finalize ou descarte o treino em andamento primeiro.');return}
      loadTemplate(t);UI.slot=i;unlockAudio();startWorkout();break}
    case 'slotmv':{const d=+b.dataset.d;const sl=sp.slots.slice();const k=i+d;if(k<0||k>=sl.length)return;[sl[i],sl[k]]=[sl[k],sl[i]];S.settings={...S.settings,split:{...sp,slots:sl}};saveSettings();render();break}
    case 'slotrm':{const sl=sp.slots.filter((_,k)=>k!==i);S.settings={...S.settings,split:{...sp,slots:sl}};UI.slotPick=null;saveSettings();render();break}
    case 'slotadd':{const t=S.templates.slice().sort((a,b)=>(a.name||'').localeCompare(b.name||'','pt'))[0];if(!t)return;const sl=sp.slots.concat([{label:String.fromCharCode(65+sp.slots.length),tplId:t.id}]);
      S.settings={...S.settings,split:{...sp,slots:sl}};saveSettings();render();break}
    case 'askdelsplit':UI.confirm='delsplit';render();break;
    case 'delsplit':S.settings={...S.settings,split:null};UI.splitEdit=false;UI.confirm=null;UI.slotPick=null;saveSettings();render();break;
    case 'done':unlockAudio();keepAwake(true);if(UI.work&&UI.work.i===i&&UI.work.j===j)UI.work=null;markDone(i,j);break;
    case 'stype':{const s=UI.draft.items[i].sets[j];s.t=!s.t?'w':s.t==='w'?'f':undefined;if(!s.t)delete s.t;if(s.t==='w')delete s.pr;saveDraft();render();break}
    case 'work':{unlockAudio();keepAwake(true);const s=UI.draft.items[i].sets[j];const secs=Math.max(5,parseInt(s.reps)||30);UI.rest=null;saveRest();UI.work={i,j,until:Date.now()+secs*1000,total:secs};lastLeft=null;renderRest();break}
    case 'workstop':if(UI.work){const {i:wi,j:wj,total,until}=UI.work;const did=Math.max(1,Math.round(total-(until-Date.now())/1000));UI.draft.items[wi].sets[wj].reps=String(Math.min(total,did));UI.work=null;markDone(wi,wj)}break;
    case 'workcancel':UI.work=null;renderRest();break;
    case 'addset':{const it=UI.draft.items[i];const ws=workSets(it.sets);const l=ws[ws.length-1]||{kg:'',reps:'10'};it.sets.push({kg:l.kg,reps:l.reps,done:false});saveDraft();render();break}
    case 'rmset':{const it=UI.draft.items[i];for(let k=it.sets.length-1;k>=0;k--)if(it.sets[k].t!=='w'){it.sets.splice(k,1);break}saveDraft();render();break}
    case 'addwarm':{const it=UI.draft.items[i];const w=it.sets.filter(s=>s.t==='w').length;const first=workSets(it.sets).find(s=>s.kg);const k=num(first&&first.kg);
      const pc=[.5,.7,.85][Math.min(2,w)];it.sets.splice(w,0,{kg:k?String(roundTo(k*pc,2.5)):'',reps:String([8,5,3][Math.min(2,w)]),t:'w',done:false});saveDraft();render();break}
    case 'lswap':{const it=UI.draft.items[i];const c=ranked(availFor(it.mus).filter(x=>x.id!==it.id&&!UI.draft.items.some(q=>q.id===x.id))).find(t=>t.length);
      if(!c){toast('Nenhuma alternativa com o equipamento marcado.');return}const x=c[0];const ni=draftItem(fillItem({...mkItem(x,it.mus),sets:workSets(it.sets).length,grp:it.grp}));UI.draft.items[i]=ni;saveDraft();render();toast('Trocado por '+x.n+'.');break}
    case 'lrm':{if(UI.confirm!=='lrm:'+i){UI.confirm='lrm:'+i;toast('Toque de novo no X para tirar '+UI.draft.items[i].name+' deste treino.');setTimeout(()=>{if(UI.confirm==='lrm:'+i)UI.confirm=null},4000);return}
      UI.confirm=null;UI.draft.items.splice(i,1);normalizeGroups(UI.draft.items);saveDraft();render();break}
    case 'liveadd':UI.liveAdd=!UI.liveAdd;UI.q='';render();if(UI.liveAdd)setTimeout(()=>{const q=document.getElementById('lq');if(q)q.focus()},50);break;
    case 'rest':{const d=+b.dataset.d;if(!d||!UI.rest)UI.rest=null;else{UI.rest.until=Math.max(Date.now()+1000,UI.rest.until+d*1000);UI.rest.total=Math.max(UI.rest.total||0,Math.ceil((UI.rest.until-Date.now())/1000))}saveRest();renderRest();break}
    case 'askdiscard':UI.confirm='discard';render();break;
    case 'discard':UI.draft=null;UI.rest=null;UI.work=null;UI.confirm=null;saveRest();saveDraft();keepAwake(false);go('montar');break;
    case 'finish':openFinish();break;
    case 'closefinish':if(e.target.closest('[data-stop]')&&!e.target.closest('button[data-a="closefinish"]'))return;UI.finish=null;renderSheet();break;
    case 'diffall':if(UI.finish){UI.finish.diffs.forEach(x=>UI.finish.pick[x.k]=b.dataset.v==='1');renderSheet()}break;
    case 'savefinish':finishWorkout();break;
    case 'cancel':UI.confirm=null;render();break;
    case 'askses':UI.confirm='ses:'+id;render();reopen(b);break;
    case 'delses':UI.confirm=null;delItem('sessions',id);render();break;
    case 'redo':{const s=S.sessions.find(x=>x.id===id);if(!s)return;
      UI.plan=normalizeGroups((s.exercises||[]).filter(x=>EXBY[x.id]).map(x=>fillItem({id:x.id,mus:x.mus||EXBY[x.id].m[0],sets:workSets(x.sets).length||1,reps:String((workSets(x.sets)[0]||x.sets[0]).reps||10),rest:x.rest,grp:x.grp||null,prog:x.prog,timed:x.timed,warm:x.sets.filter(st=>st.t==='w').length})));
      UI.muscles=[...new Set(UI.plan.map(p=>p.mus))];UI.tplName=s.title;UI.tplId=s.tplId&&tplById(s.tplId)?s.tplId:null;UI.step=3;go('montar');break}
    case 'askw':UI.confirm='w:'+id;render();break;
    case 'delw':UI.confirm=null;delItem('weights',id);render();break;
    case 'askm':UI.confirm='m:'+id;render();break;
    case 'delm':UI.confirm=null;delItem('measures',id);render();break;
    case 'statmode':UI.statMode=b.dataset.v;render();break;
    case 'recpick':UI.recEx=id;render();break;
    case 'bodytab':UI.bodyTab=b.dataset.v;UI.confirm=null;render();break;
    case 'meas':UI.measSel=b.dataset.v;render();break;
    case 'swupdate':if(SWREG&&SWREG.waiting)SWREG.waiting.postMessage('skipWaiting');break;
  }
});
function reopen(b){const id=b.dataset.id;const btn=document.querySelector(`[data-a="delses"][data-id="${id}"]`);if(btn){const d=btn.closest('details');if(d)d.open=true}}
document.addEventListener('input',e=>{
  const t=e.target,f=t.dataset.f;if(!f)return;const i=+t.dataset.i,j=+t.dataset.j;
  if(f==='psets'){const v=Math.max(1,Math.min(10,parseInt(t.value)||1));UI.plan[i].sets=v}
  else if(f==='preps')UI.plan[i].reps=t.value;
  else if(f==='tplname')UI.tplName=t.value;
  else if(f==='onlyimg'){UI.onlyImg=t.checked;const r=document.getElementById('results');if(r)r.innerHTML=resultsHtml()}
  else if(f==='q'){UI.q=t.value;const r=document.getElementById('results');if(r)r.innerHTML=resultsHtml()}
  else if(f==='lq'){UI.q=t.value;const r=document.getElementById('lresults');if(r)r.innerHTML=resultsHtml('live')}
  else if(f==='kg'){UI.draft.items[i].sets[j].kg=t.value;saveDraft()}
  else if(f==='reps'){UI.draft.items[i].sets[j].reps=t.value;saveDraft()}
});
document.addEventListener('change',e=>{
  const t=e.target,f=t.dataset.f;const i=+t.dataset.i;const sp=S.settings.split;
  if(t.id==='impfile'){const file=t.files&&t.files[0];if(!file)return;const rd=new FileReader();
    rd.onload=()=>{try{UI.imp=parseBackup(String(rd.result));renderSheet()}catch(err){toast('Este arquivo não é um backup do Diário de Treino.')}};rd.readAsText(file);t.value='';return}
  if(f==='psets'){render()}
  else if(f==='prest'){UI.plan[i].rest=+t.value;render()}
  else if(f==='pprog'){const p=UI.plan[i];p.prog=t.value;if(p.prog==='w531'){p.sets=3;p.timed=false}render()}
  else if(f==='pinc'){UI.plan[i].inc=+t.value}
  else if(f==='ptm'){const v=num(t.value);UI.plan[i].tm=isFinite(v)&&v>0?v:null;UI.plan[i].tmAt=new Date().toISOString()}
  else if(f==='pwarm'){UI.plan[i].warm=+t.value;render()}
  else if(f==='pfail'){UI.plan[i].fail=t.value;render()}
  else if(f==='ptimed'){const p=UI.plan[i];p.timed=t.checked;if(p.timed){p.reps=/\d/.test(p.reps)&&parseInt(p.reps)>=15?String(parseInt(p.reps)):'30';if(p.prog==='w531')p.prog='dupla'}else if(!/-/.test(p.reps))p.reps='10-12';render()}
  else if(f==='diff'&&UI.finish){UI.finish.pick[t.dataset.k]=t.checked}
  else if(f==='recex'){UI.recEx=t.value;render()}
  else if(f==='lrest'){const items=UI.draft.items;const run=runOf(items,i);const v=+t.value;if(run)for(let k=run[0];k<=run[1];k++)items[k].rest=v;else items[i].rest=v;saveDraft();render()}
  else if(f==='slotlabel'&&sp){const sl=sp.slots.map((s,k)=>k===i?{...s,label:t.value.trim()||s.label}:s);S.settings={...S.settings,split:{...sp,slots:sl}};saveSettings();render()}
  else if(f==='slottpl'&&sp){if(!t.value)return;const sl=sp.slots.map((s,k)=>k===i?{...s,tplId:t.value}:s);S.settings={...S.settings,split:{...sp,slots:sl}};saveSettings();render()}
  else if(f==='goal'||f==='hgt'){const v=num(t.value);S.settings={...S.settings,[f==='goal'?'goalKg':'heightCm']:isFinite(v)?v:null};saveSettings();render()}
});
document.addEventListener('submit',async e=>{
  e.preventDefault();
  if(e.target.id==='mform'){
    const date=document.getElementById('mdate').value||todayStr();const vals={};
    for(const [k] of MEAS){const v=num(document.getElementById('m-'+k).value);if(isFinite(v)&&v>0&&v<400)vals[k]=Math.round(v*10)/10}
    if(!Object.keys(vals).length){toast('Preencha ao menos uma medida.');return}
    const same=S.measures.find(m=>m.date===date);
    if(same)setItem('measures',same.id,{date,vals:{...same.vals,...vals}});else await addItem('measures',{date,vals});
    toast(Object.keys(vals).length+(Object.keys(vals).length===1?' medida registrada.':' medidas registradas.'));return;
  }
  if(e.target.id!=='wform')return;
  const kg=num(document.getElementById('wkg').value),date=document.getElementById('wdate').value||todayStr();
  if(!isFinite(kg)||kg<20||kg>350){toast('Informe o peso em kg, por exemplo 82,5.');return}
  const same=S.weights.find(w=>w.date===date);
  if(same){setItem('weights',same.id,{date,kg:Math.round(kg*10)/10});toast('Peso do dia atualizado.')}
  else{await addItem('weights',{date,kg:Math.round(kg*10)/10});toast('Peso registrado.')}
});
let rT;window.addEventListener('resize',()=>{clearTimeout(rT);rT=setTimeout(()=>{if(UI.view==='corpo'||UI.view==='progresso')render()},250)});

/* ---------- app instalável e offline ---------- */
let SWREG=null,SWSTATE='Preparando o modo offline…';
function setSw(t){SWSTATE=t;const el=document.getElementById('swstate');if(el)el.textContent=t}
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  navigator.serviceWorker.register('sw.js').then(reg=>{
    SWREG=reg;
    if(navigator.onLine!==false)reg.update().catch(()=>{});
    const ready=()=>setSw('Pronto para funcionar sem internet.');
    if(reg.active)ready();
    const watch=w=>w&&w.addEventListener('statechange',()=>{if(w.state==='activated')ready();if(w.state==='installed'&&navigator.serviceWorker.controller)showUpdate()});
    watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));
    if(reg.waiting&&navigator.serviceWorker.controller)showUpdate();
  }).catch(()=>setSw('O modo offline não pôde ser ativado neste navegador.'));
  let reloading=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)return;reloading=true;location.reload()});
}else setSw(location.protocol==='file:'?'Aberto como arquivo: publique no GitHub Pages para instalar e usar offline.':'Este navegador não suporta o modo offline.');
// versão nova: aplica sozinha se não houver treino em andamento; senão mostra o aviso
function showUpdate(){
  if(!UI.draft&&SWREG&&SWREG.waiting){SWREG.waiting.postMessage('skipWaiting');return}
  const el=document.getElementById('update');if(el){el.hidden=false}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&SWREG&&navigator.onLine!==false)SWREG.update().catch(()=>{})});

/* iPhone, app instalado: detecta a tela encurtada pelo sistema (defeito do iOS) */
function checkIosGap(){
  const standalone=navigator.standalone===true||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches);
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const portrait=window.innerHeight>window.innerWidth;
  const gap=portrait?screen.height-window.innerHeight:0;
  document.documentElement.classList.toggle('iosgap',!!(ios&&standalone&&portrait&&gap>=30));
}
checkIosGap();window.addEventListener('resize',checkIosGap);window.addEventListener('orientationchange',()=>setTimeout(checkIosGap,300));
loadStore();render();loadCatalog();
if(UI.draft)document.addEventListener('pointerdown',()=>{unlockAudio();keepAwake(true)},{once:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(UI.info||UI.data||UI.finish)){UI.info=null;UI.data=false;UI.finish=null;renderSheet()}});
window.addEventListener('hashchange',()=>{const v=location.hash.slice(1)==='peso'?'corpo':location.hash.slice(1);if(VIEWS.includes(v)&&v!==UI.view){UI.view=v;render()}});
})();
