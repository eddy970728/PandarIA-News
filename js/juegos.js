const Juegos=(()=>{
  function azar(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
  const mezcla=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const libre=(g,i,n)=>{const f=i/9|0,c=i%9;for(let k=0;k<9;k++)if(g[f*9+k]===n||g[k*9+c]===n||g[(f-f%3+(k/3|0))*9+c-c%3+k%3]===n)return false;return true};
  function contar(g,max=2){let m=-1,op=null;for(let i=0;i<81;i++)if(!g[i]){const o=[1,2,3,4,5,6,7,8,9].filter(n=>libre(g,i,n));if(!op||o.length<op.length){m=i;op=o;if(o.length<2)break}}if(m<0)return 1;let t=0;for(const n of op){g[m]=n;t+=contar(g,max-t);g[m]=0;if(t>=max)break}return t}
  function sudoku(dia){
    const r=azar(dia),g=Array(81).fill(0);
    (function llenar(i){if(i===81)return true;for(const n of mezcla([1,2,3,4,5,6,7,8,9],r))if(libre(g,i,n)){g[i]=n;if(llenar(i+1))return true;g[i]=0}return false})(0);
    const sol=[...g];let dados=81;
    for(const i of mezcla([...Array(81).keys()],r)){if(dados<=34)break;const v=g[i];g[i]=0;if(contar([...g])!==1)g[i]=v;else dados--}
    return{p:g,sol};
  }
  function botones(el,inputs,clave){
    const d=document.createElement('p');d.className='acciones';
    d.innerHTML='<button>Comprobar</button> <button>Borrar</button> <span></span>';
    const [a,b]=d.querySelectorAll('button'),msg=d.querySelector('span');
    const guardar=()=>{try{localStorage.setItem(clave,JSON.stringify(inputs.map(x=>x.value)))}catch{}};
    try{const v=JSON.parse(localStorage.getItem(clave));v&&inputs.forEach((x,i)=>x.value=v[i]||'')}catch{}
    inputs.forEach(x=>x.addEventListener('input',()=>{x.classList.remove('mal');msg.textContent='';guardar()}));
    a.onclick=()=>{let mal=0,vac=0;inputs.forEach(x=>{if(!x.value)vac++;else if(x.value.toUpperCase()!==x.dataset.s){x.classList.add('mal');mal++}});msg.textContent=mal?`${mal} por corregir`:vac?`Vas bien, faltan ${vac}`:'¡Completado!'};
    b.onclick=()=>{inputs.forEach(x=>{if(!x.readOnly){x.value='';x.classList.remove('mal')}});msg.textContent='';guardar()};
    el.append(d);
  }
  function pintar(el,ed){
    const {p,sol}=sudoku(ed.fecha);
    el.innerHTML='<h3>Sudoku del día</h3><table class="sudoku"></table>';
    const t=el.querySelector('table'),ins=[];
    for(let f=0;f<9;f++){const tr=t.insertRow();for(let c=0;c<9;c++){const i=f*9+c,x=document.createElement('input');x.inputMode='numeric';x.maxLength=1;x.setAttribute('aria-label',`Fila ${f+1} columna ${c+1}`);if(p[i]){x.value=p[i];x.readOnly=true}else{x.dataset.s=String(sol[i]);x.oninput=()=>x.value=x.value.replace(/[^1-9]/g,'');ins.push(x)}tr.insertCell().append(x)}}
    botones(el,ins,'sudoku-'+ed.fecha);
    const cr=ed.crucigrama;if(!cr)return;
    const z=document.createElement('div');el.append(z);
    z.innerHTML=`<h3>Crucigrama</h3><table class="cruci"></table><div class="grid">${['h','v'].map(d=>`<div class="card"><b>${d==='h'?'Horizontales':'Verticales'}</b>${cr.palabras.filter(w=>w.d===d).map(w=>`<p>${w.n}. ${esc(w.pista)}</p>`).join('')}</div>`).join('')}</div>`;
    const celdas={},nums={};
    cr.palabras.forEach(w=>{nums[w.f+','+w.c]=w.n;[...w.r].forEach((l,k)=>celdas[(w.f+(w.d==='v'?k:0))+','+(w.c+(w.d==='h'?k:0))]=l)});
    const tb=z.querySelector('table'),ci=[];
    for(let f=0;f<cr.filas;f++){const tr=tb.insertRow();for(let c=0;c<cr.columnas;c++){const td=tr.insertCell(),k=f+','+c;if(!celdas[k])continue;td.className='c';if(nums[k])td.innerHTML=`<sup>${nums[k]}</sup>`;const x=document.createElement('input');x.maxLength=1;x.dataset.s=celdas[k];x.setAttribute('aria-label',`Casilla ${f+1}-${c+1}`);td.append(x);ci.push(x)}}
    tb.after(document.createElement('div'));botones(tb.nextSibling,ci,'cruci-'+ed.fecha);
  }
  return{pintar};
})();
