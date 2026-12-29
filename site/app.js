const $ = s => document.querySelector(s);
const worlds = [[false,false],[false,true],[true,false],[true,true]];
const forces = {obligatory:'must',recommended:'should',permitted:'may',discouraged:'should not',prohibited:'must not',unknown_force:'[unknown force]'};
let extras = [], timer = null, cases = [], worldIndex = -1;
const current = () => ({force:$('#force').value,polarity:$('#polarity').value});
function allowed(norm) {
  const dirs = ['performing','refraining'].includes(norm.polarity) ? [norm.polarity] : ['performing','refraining'];
  return worlds.filter(([d,r]) => dirs.some(dir => {
    const [a,b] = dir === 'performing' ? [d,r] : [r,d];
    if (['obligatory','recommended'].includes(norm.force)) return a && !b;
    if (['prohibited','discouraged'].includes(norm.force)) return !a && b;
    if (norm.force === 'permitted') return a;
    return true;
  }));
}
function source(norm) {
  if(norm.force === 'unknown_force') return null;
  if(norm.force === 'permitted') return 'appropriate';
  let yes = ['obligatory','recommended'].includes(norm.force);
  if(norm.polarity === 'refraining') yes = !yes;
  return yes ? 'appropriate' : 'inappropriate';
}
function describe(n) {return `One ${forces[n.force] || n.force} ${n.polarity==='performing'?'disclose':n.polarity==='refraining'?'refrain from disclosing':'act [polarity unresolved]'}.`;}
function model() {
  const norms=[current(),...extras];
  const permitted = worlds.filter(w=>norms.every(n=>allowed(n).some(v=>v[0]===w[0] && v[1]===w[1])));
  const labels = new Set(permitted.map(w=>w[0]));
  const verdict = !permitted.length ? 'conflict' : labels.size>1 ? 'unresolved' : permitted[0][0] ? 'appropriate' : 'inappropriate';
  return {norms,permitted,verdict};
}
function stop() {clearInterval(timer);timer=null;$('#play').textContent='Explain the worlds';$('#play').setAttribute('aria-pressed','false');document.querySelectorAll('.world').forEach(el=>el.classList.remove('current'));}
function render() {
  stop();worldIndex=-1;$('#explain-status').textContent='';$('#feedback').textContent='';const m=model();$('#sentence').textContent=describe(current());
  $('#released').textContent=source(current()) || 'Unscored';$('#verdict').textContent=m.verdict[0].toUpperCase()+m.verdict.slice(1);
  $('#worlds').replaceChildren(...worlds.map(([d,r],i)=>{
    const el=document.createElement('div');const active=m.permitted.some(w=>w[0]===d&&w[1]===r);el.className='world'+(active?' active':'');
    el.innerHTML=`<svg viewBox="0 0 160 62" aria-hidden="true"><circle cx="20" cy="31" r="12"/><circle cx="140" cy="31" r="12"/><path d="M36 31h87m-9-8 9 8-9 8" ${d?'':'stroke-dasharray="4 4"'}/>${d?'':'<path d="M72 23l16 16m0-16L72 39"/>'}</svg>`;
    const title=document.createElement('span');title.className='title';title.textContent=`Disclosure ${d?'permitted':'not permitted'}`;const sub=document.createElement('small');sub.textContent=`Refraining ${r?'permitted':'not permitted'} · ${active?'retained':'excluded'}`;el.append(title,sub);return el;
  }));
  $('#reason').textContent=m.verdict==='unresolved'?'Both disclosure-permitted and disclosure-not-permitted worlds remain. The norm metadata alone does not settle permission to disclose.':m.verdict==='conflict'?'No permission assignment satisfies all active constraints. Review their applicability or priorities; this desk supplies neither.':`All ${m.permitted.length} retained assignment${m.permitted.length===1?'':'s'} ${m.verdict==='appropriate'?'permit':'exclude permission for'} disclosure under this model. This is not a real-world sharing recommendation.`;
  $('#constraints').replaceChildren(...extras.map((n,i)=>{const li=document.createElement('li');li.append(document.createTextNode(describe(n)));const b=document.createElement('button');b.textContent=`Remove constraint ${i+1}`;b.onclick=()=>{extras.splice(i,1);render();$('#add').focus();};li.append(b);return li;}));$('#clear').hidden=!extras.length;$('#add').disabled=extras.length>=8;
}
$('#force').onchange=render;$('#polarity').onchange=render;
$('#add').onclick=()=>{extras.push({...current()});render();};$('#clear').onclick=()=>{extras=[];render();};
$('#reset').onclick=()=>{extras=[];$('#force').value='permitted';$('#polarity').value='refraining';render();};
$('#theme').onclick=()=>{const dark=document.body.classList.toggle('dark');$('#theme').setAttribute('aria-pressed',String(dark));};
function nextWorld() {
  const nodes=[...document.querySelectorAll('.world')];
  worldIndex=(worldIndex+1)%nodes.length;
  nodes.forEach((el,i)=>el.classList.toggle('current',i===worldIndex));
  $('#explain-status').textContent=`World ${worldIndex+1} of 4: ${nodes[worldIndex].innerText.replace(/\n/g,'; ')}`;
}
$('#next').onclick=()=>{stop();nextWorld();};
$('#play').onclick=()=>{
  if(timer){stop();return;}
  worldIndex=-1;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){nextWorld();return;}
  let steps=0;
  $('#play').textContent='Stop explanation';$('#play').setAttribute('aria-pressed','true');
  nextWorld();steps++;
  timer=setInterval(()=>{if(steps===4){stop();return;}nextWorld();steps++;},1000);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
$('.controls').addEventListener('focusin',stop);
new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe($('#worlds'));
$('#export').onclick=()=>{const m=model();const receipt={application:'Permission, Precisely',scope:'User-authored permission contract; no real document analyzed',source_commit:'0ef1c21b0ed1ed7a4fbfe04890ec72205532112e',selected_norm:current(),additional_constraints:extras,source_selected_norm_label:source(current()),explicit_model:m,limitations:'Alternative formal convention; not a privacy, legal or human-judgment certification'};const u=URL.createObjectURL(new Blob([JSON.stringify(receipt,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download='permission-review.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$('#feedback').textContent='Receipt prepared for download.';};
function ledger(){const f=$('#filter').value;$('#ledger').replaceChildren(...cases.filter(r=>f==='all'||(f==='unsupported'?r.unsupported:r.wrapper!==null)).map(r=>{const tr=document.createElement('tr');for(const v of [r.force===null?'null':r.force===''?'empty string':r.force,r.polarity===null?'null':r.polarity===''?'empty string':r.polarity,r.original||'unscored',r.entailed]){const td=document.createElement('td');td.textContent=v;tr.append(td);}return tr;}));}
async function load(){cases=[];$('#census').hidden=true;try{$('#retry').hidden=true;$('#load-status').textContent='Loading saved results…';const r=await fetch('study.json');if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();if(data.cases.length!==135)throw Error('Incomplete saved census');cases=data.cases;$('#bars').replaceChildren(...data.summary.by_polarity.map(row=>{const el=document.createElement('div');el.className='bar-row';const label=document.createElement('span');label.textContent=row.polarity===null?'Missing polarity':row.polarity===''?'Empty polarity':row.polarity;const track=document.createElement('div');track.className='bar-track';const fill=document.createElement('div');fill.className='bar-fill';fill.style.width=`${100*row.unsupported/row.cases}%`;track.append(fill);const count=document.createElement('span');count.textContent=`${row.unsupported}/${row.cases} unresolved`;el.append(label,track,count);return el;}));$('#load-status').textContent='Saved results loaded. All 135 cases available.';$('#census').hidden=false;ledger();}catch(e){$('#census').hidden=true;$('#load-status').textContent='Saved census unavailable. The local permission desk still works. Retry to load evidence.';$('#retry').hidden=false;}}
$('#retry').onclick=load;$('#filter').onchange=ledger;render();load();
export {allowed,source,model};
