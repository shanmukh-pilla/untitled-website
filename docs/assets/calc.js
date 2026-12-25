/* Room area calculator */
window.startCalc=()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],press=(q,f)=>$$(q).forEach(b=>b.setAttribute('aria-pressed',f(b)));
/* ---------- Area calculator ---------- */
const FT=.3048;let unit='m',rooms=[['Living',6.4,4.8],['Kitchen',3.8,3.2],['Bath',2.6,3.2],['Study',5.6,4.2],['Bedroom',5.6,3.8]];
const fmt=n=>n.toLocaleString('en',{maximumFractionDigits:1});
const list=()=>{$('#list').replaceChildren(...rooms.map((r,i)=>{const d=document.createElement('div');d.className='rm';
  ['name','width','length'].forEach((q,j)=>{const n=document.createElement('input');n.id=`room-${i}-${q}`;n.value=r[j];n.setAttribute('aria-label',(j?r[0]+' ':'Room ')+q);if(j)n.inputMode='decimal';else n.maxLength=30;n.oninput=()=>{r[j]=n.value;sum()};d.append(n)});
  const x=document.createElement('button');x.textContent='×';x.setAttribute('aria-label','Remove '+r[0]);x.onclick=()=>{rooms.splice(i,1);list()};d.append(x);return d}));press('#unit button',b=>b.dataset.u==unit);sum()};
const num=v=>Math.max(0,parseFloat(String(v).replace(',','.'))||0);
const sum=()=>{const v=rooms.map(r=>[r[0],num(r[1]),num(r[2])]).filter(r=>r[1]&&r[2]),a=v.reduce((s,r)=>s+r[1]*r[2],0),m=unit=='m'?a:a*FT*FT,f=m/FT/FT;
  $('#total').textContent=unit=='m'?fmt(m)+' m²':fmt(f)+' sq ft';$('#total2').textContent=unit=='m'?fmt(f)+' sq ft':fmt(m)+' m²';
  const box=$('#shapes'),w=box.clientWidth-5*v.length,k=Math.min(w/v.reduce((s,r)=>s+r[1],.001),230/Math.max(.001,...v.map(r=>r[2])));
  box.replaceChildren(...v.map(r=>{const d=document.createElement('div'),W=r[1]*k,H=r[2]*k;d.style.cssText=`width:${W}px;height:${H}px`;if(W>74&&H>30)d.textContent=r[0];return d}))};
$('#unit').onclick=e=>{const u=e.target.dataset.u;if(!u||u==unit)return;const q=u=='ft'?1/FT:FT;rooms=rooms.map(r=>[r[0],...[r[1],r[2]].map(x=>num(x)?+(num(x)*q).toFixed(2):x)]);unit=u;list()};
$('#add').onclick=()=>{rooms.push(['New room',unit=='m'?3:10,unit=='m'?3:10]);list();$(`#room-${rooms.length-1}-name`).select()};
const shapesRO=new ResizeObserver(sum);shapesRO.observe($('#shapes'));


const hot=window.claude?.hot,boot=d=>{if(d?.rooms){rooms=d.rooms;unit=d.unit}list()};
hot?.snapshot?.(()=>({rooms,unit}));if(hot?.ready)hot.ready(boot);else boot(hot?.data);
};
