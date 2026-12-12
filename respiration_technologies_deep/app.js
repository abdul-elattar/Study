{
const $=(s,e=document)=>e.querySelector(s);
const $$=(s,e=document)=>Array.from(e.querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const app=$('#app'), crumb=$('#crumb');
const KEY='rest-study-v2';
let G={qstat:{},draft:{},runs:0,best:null,topics:{}};
try{Object.assign(G,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){}};

/* ---------- figures ---------- */
const FIG={
fv:`<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="Flow volume loops: normal, obstructive, restrictive">
<line x1="40" y1="20" x2="40" y2="240" stroke="currentColor"/><line x1="40" y1="150" x2="400" y2="150" stroke="currentColor"/>
<text x="4" y="30">Flow</text><text x="330" y="168">Volume</text>
<text x="46" y="34" fill="#00463c">expiration</text><text x="46" y="236" fill="#00463c">inspiration</text>
<path d="M60 150 L80 50 Q140 60 200 90 Q270 125 330 150" fill="none" stroke="#00463c" stroke-width="2.5"/>
<path d="M330 150 Q260 200 180 205 Q100 200 60 150" fill="none" stroke="#00463c" stroke-width="2.5" stroke-dasharray="4 3"/>
<path d="M60 150 L74 95 Q110 130 170 141 Q250 148 320 150" fill="none" stroke="#ff6f59" stroke-width="2.5"/>
<path d="M60 150 L72 105 Q100 120 140 135 Q175 148 200 150" fill="none" stroke="#0e9488" stroke-width="2.5"/>
<circle cx="80" cy="50" r="3" fill="#00463c"/><text x="86" y="46">PEF normal</text>
<text x="326" y="140" fill="#ff6f59">obstructive</text><text x="205" y="166" fill="#0e9488">restrictive</text></svg>`,
wave:`<svg class="fig" viewBox="0 0 420 300" role="img" aria-label="Pressure flow and volume waveforms in volume and pressure control">
<text x="4" y="14" font-weight="600">VC-CMV</text><text x="220" y="14" font-weight="600">PC-CMV</text>
<g stroke="currentColor"><line x1="30" y1="80" x2="190" y2="80"/><line x1="30" y1="170" x2="190" y2="170"/><line x1="30" y1="260" x2="190" y2="260"/>
<line x1="245" y1="80" x2="405" y2="80"/><line x1="245" y1="170" x2="405" y2="170"/><line x1="245" y1="260" x2="405" y2="260"/></g>
<text x="2" y="46">P</text><text x="2" y="136">V̇</text><text x="2" y="226">V</text>
<path d="M30 80 L40 80 L90 36 L90 48 L120 48 L120 80 L190 80" fill="none" stroke="#00463c" stroke-width="2.5"/>
<text x="92" y="32" font-size="11">peak</text><text x="122" y="44" font-size="11">plateau</text>
<path d="M30 170 L40 170 L40 140 L90 140 L90 170 L120 170 L120 205 Q150 172 190 170" fill="none" stroke="#00463c" stroke-width="2.5"/>
<path d="M30 260 L40 260 L90 216 L120 216 Q150 258 190 260" fill="none" stroke="#00463c" stroke-width="2.5"/>
<path d="M245 80 L255 80 L255 38 L335 38 L335 80 L405 80" fill="none" stroke="#ff6f59" stroke-width="2.5"/>
<path d="M245 170 L255 170 L255 126 Q295 166 335 168 L335 205 Q370 172 405 170" fill="none" stroke="#ff6f59" stroke-width="2.5"/>
<path d="M245 260 L255 260 Q290 222 335 218 Q370 256 405 260" fill="none" stroke="#ff6f59" stroke-width="2.5"/></svg>`,
pv:`<svg class="fig" viewBox="0 0 420 260" role="img" aria-label="Static pressure volume curve with inflection points and dynamic loop">
<line x1="50" y1="20" x2="50" y2="230" stroke="currentColor"/><line x1="50" y1="230" x2="400" y2="230" stroke="currentColor"/>
<text x="6" y="30">Volume</text><text x="320" y="250">Pressure</text>
<path d="M60 225 Q120 220 150 160 Q190 80 250 60 Q320 50 380 46" fill="none" stroke="#00463c" stroke-width="2.5"/>
<circle cx="146" cy="170" r="4" fill="#ff6f59"/><text x="152" y="188" fill="#ff6f59">lower inflection point</text>
<circle cx="258" cy="58" r="4" fill="#ff6f59"/><text x="196" y="40" fill="#ff6f59">upper inflection point</text>
<path d="M90 225 Q170 215 210 155 Q260 85 330 66" fill="none" stroke="#0e9488" stroke-width="2" stroke-dasharray="5 3"/>
<path d="M330 66 Q250 70 190 110 Q130 170 90 225" fill="none" stroke="#0e9488" stroke-width="2" stroke-dasharray="5 3"/>
<text x="240" y="128" fill="#0e9488">dynamic loop</text></svg>`,
dep:`<svg class="fig" viewBox="0 0 420 240" role="img" aria-label="Deposition against particle diameter with minimum near 0.5 micrometres">
<line x1="50" y1="16" x2="50" y2="200" stroke="currentColor"/><line x1="50" y1="200" x2="400" y2="200" stroke="currentColor"/>
<text x="4" y="26">Deposition</text><text x="52" y="218">0.01</text><text x="140" y="218">0.1</text><text x="225" y="218">1</text><text x="310" y="218">10 µm</text>
<path d="M60 40 Q110 95 160 150 Q190 175 215 176 Q260 170 300 100 Q340 50 380 32" fill="none" stroke="#00463c" stroke-width="2.5"/>
<line x1="200" y1="176" x2="200" y2="200" stroke="#ff6f59" stroke-dasharray="3 3"/>
<text x="140" y="196" fill="#ff6f59" font-size="12">minimum 0.4–0.7 µm</text>
<text x="56" y="60" fill="#0e9488">diffusion</text><text x="238" y="76" fill="#0e9488">sedimentation</text><text x="326" y="60" fill="#0e9488">impaction</text></svg>`,
filt:`<svg class="fig" viewBox="0 0 420 240" role="img" aria-label="Filter efficiency against particle diameter with most penetrating size">
<line x1="50" y1="16" x2="50" y2="200" stroke="currentColor"/><line x1="50" y1="200" x2="400" y2="200" stroke="currentColor"/>
<text x="4" y="26">Efficiency</text><text x="296" y="218">diameter (log)</text>
<path d="M60 30 Q110 70 160 130 Q185 160 205 162 Q250 150 300 80 Q345 40 385 28" fill="none" stroke="#00463c" stroke-width="2.5"/>
<path d="M60 36 Q130 110 210 185" fill="none" stroke="#0e9488" stroke-width="1.6" stroke-dasharray="4 3"/>
<path d="M170 196 Q260 150 385 36" fill="none" stroke="#ff6f59" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="62" y="54" fill="#0e9488">diffusion</text><text x="276" y="124" fill="#ff6f59">impaction + interception</text>
<line x1="200" y1="162" x2="200" y2="200" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="126" y="196" font-size="12">MPPS ≈ 0.1–0.3 µm</text></svg>`,
pleth:`<svg class="fig" viewBox="0 0 420 220" role="img" aria-label="EIT plethysmogram with EELI and EILI">
<line x1="40" y1="16" x2="40" y2="180" stroke="currentColor"/><line x1="40" y1="180" x2="405" y2="180" stroke="currentColor"/>
<text x="2" y="26">ΔZ</text><text x="350" y="198">time</text>
<path d="M50 150 Q70 60 95 150 Q115 60 140 150 Q160 60 185 150 Q205 55 230 142 Q250 50 275 138 Q295 46 320 134 Q340 44 365 132" fill="none" stroke="#00463c" stroke-width="2.5"/>
<circle cx="95" cy="150" r="3.5" fill="#ff6f59"/><text x="60" y="172" fill="#ff6f59">EELI</text>
<circle cx="107" cy="78" r="3.5" fill="#ff6f59"/><text x="112" y="74" fill="#ff6f59">EILI</text>
<path d="M50 150 Q230 146 365 132" fill="none" stroke="#0e9488" stroke-width="1.6" stroke-dasharray="5 3"/>
<text x="238" y="168" fill="#0e9488">rising EELI = recruitment</text></svg>`,
costa:`<svg class="fig" viewBox="0 0 420 240" role="img" aria-label="Costa overdistension and collapse curves with crossing point">
<line x1="50" y1="16" x2="50" y2="190" stroke="currentColor"/><line x1="50" y1="190" x2="400" y2="190" stroke="currentColor"/>
<text x="4" y="26">%</text><text x="52" y="208">24</text><text x="140" y="208">18</text><text x="225" y="208">12</text><text x="318" y="208">6 cmH₂O</text>
<path d="M58 40 Q130 80 200 120 Q280 165 380 182" fill="none" stroke="#ff6f59" stroke-width="2.5"/>
<text x="62" y="34" fill="#ff6f59">overdistension</text>
<path d="M58 184 Q140 172 200 120 Q270 60 380 32" fill="none" stroke="#0e9488" stroke-width="2.5"/>
<text x="296" y="30" fill="#0e9488">collapse</text>
<circle cx="200" cy="120" r="5" fill="none" stroke="currentColor" stroke-width="2"/>
<line x1="200" y1="120" x2="200" y2="190" stroke="currentColor" stroke-dasharray="3 3"/>
<text x="146" y="110">crossing point</text></svg>`};

/* ---------- index all questions ---------- */
const Q=[];           // every question, flat
M.forEach(mod=>{
  ['calc','mcq','open','sketch'].forEach(k=>(mod[k]||[]).forEach((q,i)=>{
    Q.push({id:mod.id+'-'+k+'-'+i, mod:mod.id, modT:mod.t, kind:k, q:q});
  }));
});
const byId=Object.fromEntries(Q.map(x=>[x.id,x]));
const KIND={calc:'Calculation',mcq:'Multiple choice',open:'Open question',sketch:'Sketch task'};
const NOTE={calc:'No calculator. Work it out, then check.',mcq:'Every option is explained once you answer.',open:'Write a full answer, as in the exam.',sketch:'Draw it on paper, then compare.'};

function qHTML(x,opts){
  opts=opts||{};
  const st=G.qstat[x.id];
  const q=x.q;
  let h=`<div class="q" data-id="${x.id}" data-k="${x.kind}"><div class="tag">${opts.showTopic?esc(x.modT)+' · ':''}${KIND[x.kind]}${opts.note===false?'':' · '+NOTE[x.kind]}</div><div class="t">${q.q}</div>`;
  if(x.kind==='mcq'){
    h+=`<div class="opts">`+q.o.map((o,i)=>`<button data-c="${i===q.c?1:0}">${o[0]}<div class="why">${o[1]}</div></button>`).join('')+`</div>`;
  }else{
    h+=`<textarea placeholder="Write your answer first, then check.">${esc((G.draft[x.id]||''))}</textarea>
    <div class="acts"><button class="sh btn main">Show model answer</button>`;
    if(!opts.exam)h+=`<button class="m-ok" aria-pressed="${st===true}">Got it</button><button class="m-rev" aria-pressed="${st===false}">Review</button>`;
    h+=`</div><div class="ans">${q.a}${q.svg&&FIG[q.svg]?FIG[q.svg]:''}</div>`;
  }
  if(x.kind==='mcq'&&!opts.exam)h+=`<div class="acts"><button class="m-ok" aria-pressed="${st===true}">Got it</button><button class="m-rev" aria-pressed="${st===false}">Review</button></div>`;
  return h+`</div>`;
}

/* ---------- progress ---------- */
function topicInfo(id){
  const ids=Q.filter(x=>x.mod===id).map(x=>x.id);
  const ans=ids.filter(i=>G.qstat[i]!==undefined);
  const cor=ids.filter(i=>G.qstat[i]===true);
  return {total:ids.length,answered:ans.length,correct:cor.length,pct:ids.length?Math.round(100*cor.length/ids.length):0};
}
function setStat(id,val){
  if(G.qstat[id]===val)delete G.qstat[id]; else G.qstat[id]=val;
  save();
}

/* ---------- home ---------- */
function home(){
  crumb.textContent='';
  const nRev=Object.keys(G.qstat).filter(k=>G.qstat[k]===false&&byId[k]).length;
  const nDone=Object.keys(G.qstat).filter(k=>G.qstat[k]===true&&byId[k]).length;
  const tiles=M.map(mod=>{
    const s=topicInfo(mod.id);
    const nq=(mod.calc||[]).length+(mod.mcq||[]).length+(mod.open||[]).length+(mod.sketch||[]).length;
    return `<button class="tile" data-go="t:${mod.id}"><b>${esc(mod.t)}</b><span>${esc(mod.s)}</span>
      <div class="tmeta"><b class="${s.pct>=80?'hi':''}">${s.pct}%</b><span>${(mod.learn||[]).length} explanations · ${nq} questions</span></div>
      <div class="tbar"><i style="width:${s.pct}%"></i></div></button>`;
  }).join('');
  app.innerHTML=`<section class="hero"><div class="wrap">
    <h1>Respiration Technologies — deep exam prep</h1>
    <p>Pick a topic: each one explains the concepts first, then asks you calculations, open questions, multiple choice and sketch tasks. Exam mode mixes them the way the paper will. Everything comes from your own course files.</p>
    <div class="stats"><div class="stat">Topics: <b>${M.length}</b></div><div class="stat">Questions: <b>${Q.length}</b></div><div class="stat">Marked known: <b>${nDone}</b></div><div class="stat">To review: <b>${nRev}</b></div>${G.runs?`<div class="stat">Exam runs: <b>${G.runs}</b>${G.best!=null?` · best <b>${G.best}%</b>`:''}</div>`:''}</div>
  </div></section>
  <div class="wrap page">
    <div class="sect"><h3>EXAM PRACTICE</h3><div class="tiles">
      <button class="tile main" data-go="exam:std"><b>Exam mode — standard</b><span>Pick topics. Multiple choice and calculations, scored automatically.</span></button>
      <button class="tile hard" data-go="exam:hard"><b>Exam mode — difficult</b><span>Pick topics. Open questions and sketch tasks, self-graded against the model answer.</span></button>
      <button class="tile" data-go="exam:mix"><b>Exam mode — full paper</b><span>All four question types mixed, as the professor described the exam.</span></button>
      ${nRev?`<button class="tile" data-go="exam:rev"><b>Practise what I marked for review</b><span>${nRev} question${nRev===1?'':'s'} saved</span></button>`:''}
      <button class="tile" data-go="cheat"><b>Master cheat sheet</b><span>Every formula, threshold and table on one page.</span></button>
    </div></div>
    <div class="sect"><h3>TOPICS</h3><div class="tiles">${tiles}</div></div>
    <div class="navrow"><button class="btn" id="rst">Reset my progress</button></div>
  </div>`;
  $('#rst').onclick=()=>{
    if($('#rst').dataset.c){G={qstat:{},draft:{},runs:0,best:null,topics:{}};save();home();return}
    $('#rst').dataset.c=1;$('#rst').textContent='Tap again to erase all marks and drafts';
  };
  wire();
  scrollTop();
}

/* ---------- topic page ---------- */
function topic(id){
  const mod=M.find(m=>m.id===id); if(!mod)return home();
  crumb.textContent=mod.t;
  const blocks=[];
  if(mod.learn&&mod.learn.length){
    blocks.push(`<div class="blk"><h3>Explain it <small>${mod.learn.length} ideas</small></h3><div class="learn">`+
      mod.learn.map(c=>`<div class="lc"><h4>${esc(c.h)}</h4>${c.b}${c.link?`<div class="link">${c.link}</div>`:''}</div>`).join('')+`</div></div>`);
  }
  [['calc','Calculations'],['open','Open questions'],['mcq','Multiple choice'],['sketch','Sketch tasks']].forEach(([k,label])=>{
    const list=Q.filter(x=>x.mod===id&&x.kind===k);
    if(!list.length)return;
    blocks.push(`<div class="blk"><h3>${label} <small>${list.length}</small></h3>`+list.map(x=>qHTML(x)).join('')+`</div>`);
  });
  const i=M.findIndex(m=>m.id===id), nx=M[i+1];
  app.innerHTML=`<div class="wrap page"><h2>${esc(mod.t)}</h2><p class="lead">${esc(mod.s)} — ${mod.lead}</p>${blocks.join('')}
  <div class="navrow"><button class="btn main" data-go="home">Back to topics</button>
  <button class="btn" data-go="exam:one:${id}">Exam yourself on this topic</button>
  ${nx?`<button class="btn" data-go="t:${nx.id}">Next: ${esc(nx.t)}</button>`:''}</div></div>`;
  wire(); scrollTop();
}

/* ---------- cheat sheet ---------- */
function cheat(){
  crumb.textContent='Cheat sheet';
  app.innerHTML=`<div class="wrap page"><h2>Master cheat sheet</h2>
  <p class="lead">Every formula, threshold and classification from the course on one page. Read it the morning of the exam; use the topic pages to understand why each line is true.</p>
  <div class="scroll" style="margin-bottom:18px"><div style="display:flex;gap:8px">${CHEAT.map(c=>`<a class="btn" style="flex:0 0 auto;display:inline-flex;align-items:center;text-decoration:none;white-space:nowrap;padding:8px 14px;border:1px solid var(--line);border-radius:10px;color:inherit" href="#cheat-${c.id}">${esc(c.t.split('·')[1]||c.t)}</a>`).join('')}</div></div>
  ${CHEAT.map(c=>`<div class="lc" id="cheat-${c.id}" style="margin-bottom:14px"><h4 style="font-size:19px;margin-bottom:8px">${esc(c.t)}</h4>${c.h}</div>`).join('')}
  <div class="navrow"><button class="btn main" data-go="home">Back to topics</button></div></div>`;
  wire(); scrollTop();
}

/* ---------- exam ---------- */
let X=null;
function examSetup(kind,only){
  crumb.textContent='Exam mode';
  const label={std:'Standard paper',hard:'Difficult paper',mix:'Full paper',rev:'Review practice',one:'Topic exam'}[kind];
  const desc={std:'Multiple choice and calculations. Multiple choice is scored automatically; calculations you grade yourself against the model answer.',
    hard:'Open questions and sketch tasks only, the kind that need a written explanation. You grade each one against the model answer.',
    mix:'All four question types mixed, in random order, the way the professor described the exam.',
    rev:'Only the questions you marked for review.',
    one:'All question types from this one topic.'}[kind];
  const sel=new Set(only?[only]:M.map(m=>m.id));
  app.innerHTML=`<div class="wrap page ex"><h2>${label}</h2><p class="lead">${desc}</p>
    ${kind==='rev'||only?'':`<h3 style="font-size:17px;margin-top:18px">Topics</h3><div class="pick" id="pick">${M.map(m=>`<button data-m="${m.id}" aria-pressed="true">${esc(m.t)}</button>`).join('')}</div>
    <div class="acts"><button class="btn" id="allBtn">All</button><button class="btn" id="noneBtn">None</button></div>`}
    <h3 style="font-size:17px;margin-top:20px">Length</h3>
    <div class="pick" id="len">${[8,15,25,0].map((n,i)=>`<button data-n="${n}" aria-pressed="${i===1}">${n?n+' questions':'Everything available'}</button>`).join('')}</div>
    <div class="navrow"><button class="btn co" id="start">Start</button><button class="btn" data-go="home">Cancel</button></div>
    <p class="lead" id="cnt"></p></div>`;
  const pool=()=>{
    let p=Q.filter(x=>sel.has(x.mod));
    if(kind==='std')p=p.filter(x=>x.kind==='mcq'||x.kind==='calc');
    if(kind==='hard')p=p.filter(x=>x.kind==='open'||x.kind==='sketch');
    if(kind==='rev')p=Q.filter(x=>G.qstat[x.id]===false);
    return p;
  };
  const upd=()=>{$('#cnt').textContent=`${pool().length} questions available.`};
  if($('#pick')){
    $$('#pick button').forEach(b=>b.onclick=()=>{
      const on=b.getAttribute('aria-pressed')==='true';
      b.setAttribute('aria-pressed',!on); on?sel.delete(b.dataset.m):sel.add(b.dataset.m); upd();
    });
    $('#allBtn').onclick=()=>{M.forEach(m=>sel.add(m.id));$$('#pick button').forEach(b=>b.setAttribute('aria-pressed','true'));upd()};
    $('#noneBtn').onclick=()=>{sel.clear();$$('#pick button').forEach(b=>b.setAttribute('aria-pressed','false'));upd()};
  }
  let len=15;
  $$('#len button').forEach(b=>b.onclick=()=>{len=+b.dataset.n;$$('#len button').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('#start').onclick=()=>{
    let p=pool().slice();
    if(!p.length){$('#cnt').textContent='No questions match. Pick at least one topic.';return}
    for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
    if(len)p=p.slice(0,len);
    X={queue:p,pos:0,res:{},t0:Date.now(),kind:kind};
    examStep();
  };
  upd(); wire(); scrollTop();
}

function examStep(){
  if(X.pos>=X.queue.length)return examDone();
  const x=X.queue[X.pos];
  crumb.textContent=`Question ${X.pos+1} of ${X.queue.length}`;
  app.innerHTML=`<div class="wrap page ex">
    <div id="bar2"><i style="width:${Math.round(100*X.pos/X.queue.length)}%"></i></div>
    ${qHTML(x,{exam:true,showTopic:true,note:false})}
    <div id="fbx"></div>
    <div class="navrow"><button class="btn" id="skip">Skip</button><button class="btn" data-go="home">End exam</button></div></div>`;
  const qel=$('.q');
  if(x.kind==='mcq'){
    $$('.opts button',qel).forEach(b=>b.onclick=()=>{
      if(qel.classList.contains('done'))return;
      qel.classList.add('done');
      $$('.opts button',qel).forEach(o=>o.classList.add(o.dataset.c==='1'?'right':'wrong'));
      const ok=b.dataset.c==='1';
      record(x,ok);
      $('#fbx').innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?'Correct.':'Not right — read the explanations above.'}</div>
        <div class="navrow"><button class="btn main" id="next">Next</button></div>`;
      $('#next').onclick=nextStep; $('#next').focus({preventScroll:true});
    });
  }else{
    $('.sh',qel).onclick=()=>{
      qel.classList.add('open');
      $('.sh',qel).remove();
      $('#fbx').innerHTML=`<div class="fb ok">Grade yourself honestly: did your written answer contain the substance of the model answer?</div>
        <div class="self"><button class="btn main" data-s="1">I had it</button><button class="btn" data-s="0">I missed it</button></div>`;
      $$('#fbx [data-s]').forEach(b=>b.onclick=()=>{record(x,b.dataset.s==='1');nextStep()});
    };
    $('textarea',qel).addEventListener('input',e=>{G.draft[x.id]=e.target.value;save()});
  }
  $('#skip').onclick=nextStep;
  wire(); scrollTop();
}
function record(x,ok){X.res[x.id]=ok;G.qstat[x.id]=ok;save()}
function nextStep(){X.pos++;examStep()}

function examDone(){
  const ids=Object.keys(X.res), ok=ids.filter(i=>X.res[i]).length;
  const pct=ids.length?Math.round(100*ok/ids.length):0;
  const mins=Math.max(1,Math.round((Date.now()-X.t0)/60000));
  G.runs++; if(G.best==null||pct>G.best)G.best=pct; save();
  const missed=ids.filter(i=>!X.res[i]).map(i=>byId[i]);
  const byTopic={}; missed.forEach(m=>byTopic[m.modT]=(byTopic[m.modT]||0)+1);
  const msg=pct>=90?'Exam ready.':pct>=75?'Good. One more round locks it in.':pct>=50?'Getting there — drill the weak topics below.':'Go back through the explanations, then retry.';
  crumb.textContent='Result';
  app.innerHTML=`<div class="wrap page ex"><h2>${msg}</h2>
    <div class="score">${pct}%</div>
    <p class="lead">${ok} of ${ids.length} answered correctly${ids.length<X.queue.length?` (${X.queue.length-ids.length} skipped)`:''} · ${mins} min</p>
    ${missed.length?`<h3 style="font-size:18px">Topics to review</h3><ul>${Object.entries(byTopic).map(([t,n])=>`<li>${esc(t)} <span style="color:var(--mut)">(${n} missed)</span></li>`).join('')}</ul>
    <p class="lead">These are saved under "Practise what I marked for review" on the home page.</p>`:'<p class="lead">Nothing missed.</p>'}
    <div class="navrow"><button class="btn main" data-go="exam:${X.kind}">Another paper</button><button class="btn" data-go="home">Home</button><button class="btn" data-go="cheat">Cheat sheet</button></div></div>`;
  X=null; wire(); scrollTop();
}

/* ---------- shared wiring ---------- */
function wire(){
  $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  app.onclick=ev=>{
    const b=ev.target.closest('button'); if(!b)return;
    const qel=b.closest('.q'); if(!qel||X)return;
    const id=qel.dataset.id;
    if(b.classList.contains('sh')){
      qel.classList.toggle('open');
      b.textContent=qel.classList.contains('open')?'Hide model answer':'Show model answer';return;
    }
    if(b.classList.contains('m-ok')||b.classList.contains('m-rev')){
      setStat(id,b.classList.contains('m-ok'));
      $('.m-ok',qel).setAttribute('aria-pressed',G.qstat[id]===true);
      $('.m-rev',qel).setAttribute('aria-pressed',G.qstat[id]===false);
      return;
    }
    if(b.parentElement.classList.contains('opts')&&!qel.classList.contains('done')){
      qel.classList.add('done');
      $$('.opts button',qel).forEach(o=>o.classList.add(o.dataset.c==='1'?'right':'wrong'));
      setStat(id,b.dataset.c==='1'?true:false);
      if(b.dataset.c!=='1')G.qstat[id]=false;
      save();
      const mo=$('.m-ok',qel),mr=$('.m-rev',qel);
      if(mo)mo.setAttribute('aria-pressed',G.qstat[id]===true);
      if(mr)mr.setAttribute('aria-pressed',G.qstat[id]===false);
    }
  };
  app.oninput=ev=>{
    if(ev.target.tagName!=='TEXTAREA')return;
    const qel=ev.target.closest('.q'); if(!qel)return;
    G.draft[qel.dataset.id]=ev.target.value; save();
  };
}
function scrollTop(){window.scrollTo(0,0)}
let selfNav=false;
function setHash(h){selfNav=true;location.hash=h;setTimeout(()=>{selfNav=false},0)}
function go(dest){
  if(dest==='home'){setHash('');return home()}
  if(dest==='cheat'){setHash('cheat');return cheat()}
  if(dest.startsWith('t:')){setHash(dest.slice(2));return topic(dest.slice(2))}
  if(dest.startsWith('exam:one:')){setHash('exam');return examSetup('one',dest.slice(9))}
  if(dest.startsWith('exam:')){setHash('exam');return examSetup(dest.slice(5))}
}
$('#homeBtn').onclick=()=>go('home');
$('#brand').onclick=()=>go('home');
window.addEventListener('hashchange',()=>{if(!X&&!selfNav)route()});
function route(){
  const h=(location.hash||'').replace('#','');
  if(h==='cheat')return cheat();
  if(h==='exam')return home();
  if(h&&h.startsWith('cheat-'))return cheat();
  if(M.some(m=>m.id===h))return topic(h);
  home();
}
route();
}
