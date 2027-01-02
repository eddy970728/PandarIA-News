const SECCIONES=[['portada','Portada'],['directo','En directo'],['cuba','Cuba'],['reflexiones','Reflexiones'],['marti','José Martí'],['lecturas','Lecturas'],['internacional','Internacional'],['economia','Economía'],['tecnologia','Tecnología'],['cultura','Cultura'],['deportes','Deportes'],['curiosidades','Curiosidades'],['humor','Humor'],['juegos','Juegos'],['archivo','Archivo'],['erratas','Fe de erratas']];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=async u=>{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw new Error(u);return r.json()};
const TAGS={'confirmado':'Confirmado','sin-confirmar':'Sin confirmar','desmentido':'Desmentido','satira':'Sátira','curiosidad':'Curiosidad','anunciado':'Anunciado','contexto':'Contexto','pendiente':'Pendiente'};
const tag=e=>TAGS[e]?`<span class="tag ${e}">${TAGS[e]}</span>`:'';
const fuentes=f=>f&&f.length?`<p class="fuentes">Fuentes: ${f.filter(x=>/^https?:/.test(x[1])).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(' · ')}</p>`:'';
const NIVEL=['','Rumor','Poco respaldo','Respaldo medio','Buen respaldo','Muy respaldada'];
const enlaces=l=>`<div class="medios"><span>Léela en:</span>${l.filter(x=>/^https?:/.test(x[1])).map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])} ↗</a>`).join('')}</div>`;
function barra(n){
  const f=n.fiab||{nivel:2,medios:n.fuentes||[],motivo:'Solo revisamos las fuentes listadas; aún no buscamos quién más la publica.'};
  if(!f.medios.length)return'';
  const m=f.medios.length;
  return `<details class="fiab n${f.nivel}"><summary><span class="barra" role="img" aria-label="Fiabilidad ${f.nivel} de 5">${[1,2,3,4,5].map(i=>`<i${i<=f.nivel?' class="on"':''}></i>`).join('')}</span> ${NIVEL[f.nivel]} · ${m} ${m===1?'medio':'medios'}${f.origenes?` · ${f.origenes} ${f.origenes===1?'origen':'orígenes'}`:''}<span class="toca">Toca para ver la cobertura de los medios</span></summary><p class="meta">${esc(f.motivo)}</p>${enlaces(f.medios)}</details>`;
}
const nota=(n,c='')=>`<article class="card ${c}">${tag(n.estado)}<h3>${esc(n.titulo)}</h3>${(n.texto||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${n.estado==='satira'||n.estado==='curiosidad'?fuentes(n.fuentes):barra(n)}</article>`;
const cita=(c,k='')=>`<article class="card ${k}"><blockquote><p>«${esc(c.texto)}»</p></blockquote><p class="meta">José Martí · ${esc(c.fuente)}</p><p>${esc(c.relacion)}</p></article>`;
const marti=m=>`<p class="meta">Frase del día</p><div class="grid">${cita(m.frase,'principal')}</div><h3>Martí y este momento</h3><div class="grid">${m.notas.map(n=>`<article class="card"><h3>${esc(n.titulo)}</h3>${n.texto.map(p=>`<p>${esc(p)}</p>`).join('')}${fuentes(n.fuentes)}</article>`).join('')}</div><h3>Más frases</h3><div class="grid">${m.frases.map(c=>cita(c)).join('')}</div>`;
const grid=l=>l&&l.length?`<div class="grid">${l.map(n=>nota(n)).join('')}</div>`:'<p>Hoy no hay notas en esta sección.</p>';
function directo(lista){
  if(!lista.length)return'<p>Todavía no hay actualizaciones.</p>';
  const dias={};[...lista].sort((a,b)=>(b.fecha+b.hora).localeCompare(a.fecha+a.hora)).forEach(u=>(dias[u.fecha]??=[]).push(u));
  return Object.entries(dias).map(([d,l],i)=>`<details ${i?'':'open'}><summary>${fecha(d)} (${l.length})</summary>${l.map(u=>`<div class="upd"><p class="meta"><b>${esc(u.hora)}</b> hora de Cuba</p><h3>${esc(u.titulo)}</h3><ul>${u.puntos.map(p=>`<li>${tag(p.estado)}${esc(p.texto)}${barra(p)}</li>`).join('')}</ul></div>`).join('')}</details>`).join('');
}
const fecha=d=>new Date(d+'T12:00:00').toLocaleDateString('es-CU',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
let idx,ed,dg,dc,er;
async function cargar(dia){
  idx=await get('data/index.json');
  const f=idx.ediciones.find(e=>e.fecha===dia)||idx.ediciones[0];
  [ed,dg,dc,er]=await Promise.all([get(`data/ediciones/${f.fecha}.json`),get('data/directo/general.json'),get('data/directo/cuba.json'),get('data/erratas.json')]);
}
function pintar(){
  let [sec,dia]=location.hash.slice(1).split('/');
  const mundo=sec==='directo-mundo';if(mundo)sec='directo';
  if(!SECCIONES.some(s=>s[0]===sec))sec='portada';
  $('#nav').innerHTML=SECCIONES.map(([k,n])=>`<a href="#${k}" class="${k===sec?'on':''}">${n}</a>`).join('');
  $('#fecha').textContent=fecha(ed.fecha);
  const ult=[...dg.map(u=>({...u,s:'directo-mundo'})),...dc.map(u=>({...u,s:'directo'}))].sort((a,b)=>(b.fecha+b.hora).localeCompare(a.fecha+a.hora))[0];
  $('#meta').textContent=`Edición n.º ${ed.numero}${ult?` · Última actualización: ${ult.fecha.slice(8)}/${ult.fecha.slice(5,7)} ${ult.hora}`:''}`;
  $('#ultima').innerHTML=ult&&sec==='portada'?`<div><b>ÚLTIMA HORA</b> · <a href="#${ult.s}">${esc(ult.titulo)}</a></div>`:'';
  const t=SECCIONES.find(s=>s[0]===sec)[1];let h=`<h2>${t}</h2>`;
  if(sec==='portada')h=`<h2>Portada</h2><div class="grid">${ed.portada.map((n,i)=>nota(n,i?'':'principal')).join('')}</div>`;
  else if(sec==='directo')h+=`<div class="subnav"><a href="#directo" class="${mundo?'':'on'}">🔴 Cuba Live</a><a href="#directo-mundo" class="${mundo?'on':''}">Mundo</a></div>${directo(mundo?dg:dc)}`;
  else if(sec==='cuba')h+=`<p><a href="#directo">🔴 Ver Cuba Live, minuto a minuto</a></p>${grid(ed.secciones.cuba)}`;
  else if(sec==='lecturas')h+=`<p class="meta">${ed.lecturas.length} textos · unos ${ed.lecturas.reduce((a,l)=>a+l.minutos,0)} minutos de lectura</p>`+ed.lecturas.map(l=>`<article class="card larga"><p class="meta">${esc(l.tipo)} · ${l.minutos} min</p><details data-id="${esc(l.id)}"><summary>${esc(l.titulo)}</summary><div></div></details>${fuentes(l.fuentes)}</article>`).join('');
  else if(sec==='reflexiones')h+='<p class="meta">Textos de opinión de la redacción. Se apoyan en datos, pero la conclusión es discutible.</p>'+((ed.reflexiones||[]).map(l=>`<article class="card larga"><p class="meta">Reflexión · ${l.minutos} min</p><details data-dir="reflexiones" data-id="${esc(l.id)}"><summary>${esc(l.titulo)}</summary><div></div></details><p>${esc(l.bajada)}</p>${fuentes(l.fuentes)}</article>`).join('')||'<p>Esta edición no tiene reflexiones.</p>');
  else if(sec==='marti')h+=ed.marti?marti(ed.marti):'<p>Esta edición no tiene esta sección.</p>';
  else if(sec==='juegos')h+='<div id="juegos"></div>';
  else if(sec==='archivo')h+=`<ul>${idx.ediciones.map(e=>`<li><a href="#portada/${e.fecha}">${fecha(e.fecha)}</a> · n.º ${e.numero}</li>`).join('')}</ul>`;
  else if(sec==='erratas')h+=er.length?er.map(e=>`<div class="upd"><p class="meta">${esc(e.fecha)} ${esc(e.hora)}</p><p>${esc(e.texto)}</p></div>`).join(''):'<p>Sin correcciones.</p>';
  else h+=(sec==='humor'?'<p class="meta">Sátira original de la redacción. No son noticias ni citas reales.</p>':'')+grid(ed.secciones[sec]);
  $('#main').innerHTML=h;
  document.querySelectorAll('details[data-id]').forEach(d=>d.addEventListener('toggle',async()=>{const z=d.querySelector('div');if(!d.open||z.innerHTML)return;try{const r=await fetch(`data/${d.dataset.dir||'lecturas'}/${d.dataset.id}.md`);if(!r.ok)throw 0;z.innerHTML=(await r.text()).split(/\n+/).filter(Boolean).map(p=>p.startsWith('## ')?`<h4>${esc(p.slice(3))}</h4>`:`<p>${esc(p)}</p>`).join('')}catch{z.innerHTML='';d.open=false}}));
  if(sec==='juegos')Juegos.pintar($('#juegos'),ed);
  if(['portada','cuba','directo','internacional'].includes(sec))$('#main').insertAdjacentHTML('beforeend','<p class="meta">La barra mide cuánto respaldo tiene una noticia, no garantiza que sea verdad. Varios medios que copian una misma fuente cuentan como un solo origen.</p>');
  $('#pie').innerHTML=`<p><b>Redacción: Claude (IA) · Revisión: LunaDoggyBru Studios</b></p><p>Sin anuncios.</p>`;
  document.querySelector('nav a.on')?.scrollIntoView({block:'nearest',inline:'center'});
}
async function ir(){
  const dia=location.hash.split('/')[1];
  try{ if(!ed||(dia&&dia!==ed.fecha))await cargar(dia); pintar(); }
  catch(e){$('#main').innerHTML='<p>No se pudo cargar la edición. Revisa la conexión y vuelve a abrir la página.</p>'}
}
addEventListener('hashchange',()=>{ir();scrollTo(0,0)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ed&&!location.hash.startsWith('#juegos')){ed=null;ir()}});
const PAPELES=[['','Automático'],['light','Marfil'],['blanco','Blanco'],['periodico','Periódico'],['sepia','Sepia'],['pergamino','Pergamino'],['cuaderno','Cuaderno'],['dark','Oscuro'],['noche','Noche']];
const tema=t=>{if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
  document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  document.querySelectorAll('#papeles button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))};
$('#papeles').innerHTML=PAPELES.map(([k,n])=>`<button type="button" data-t="${k}" class="m-${k||'auto'}">${n}</button>`).join('');
$('#papeles').onclick=e=>{const b=e.target.closest('button');if(!b)return;tema(b.dataset.t);try{localStorage.setItem('tema',b.dataset.t)}catch{}};
let guardado='';try{guardado=localStorage.getItem('tema')||''}catch{}
tema(guardado);
$('#tema').onclick=()=>$('#ajustes').showModal();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
ir();
