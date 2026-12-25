/* Plan to 3D demo and the sales tablet concept. Needs three.min.js. */
window.startDemo=()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- The sample apartment, in metres ---------- */
const ROOMS=[['Living',0,3.2,6.4,8],['Kitchen',0,0,3.8,3.2],['Bath',3.8,0,6.4,3.2],['Study',6.4,0,12,4.2],['Bedroom',6.4,4.2,12,8]];
// wall: axis, position, from, to, thickness, openings [from, to, sill, head]
const WALLS=[
['x',0,0,12,.24,[[.9,2.9,1.05,2.1],[4.6,5.5,1.4,2.1],[8,10.4,.9,2.1]]],
['x',8,0,12,.24,[[1.2,5.2,0,2.2],[7.8,10.2,.5,2.1]]],
['z',0,0,8,.24,[[3.5,4.4,0,2.1]]],
['z',12,0,8,.24,[]],
['x',3.2,0,6.4,.12,[[.9,3.2,0,2.3],[4.7,5.5,0,2.1]]],
['z',3.8,0,3.2,.12,[]],
['z',6.4,0,8,.12,[[3.35,4.1,0,2.1],[4.5,5.3,0,2.1]]],
['x',4.2,6.4,12,.12,[]]];
const TOP=2.6;
// door: hinge x,z  closed direction  open direction  width
const DOORS=[[0,3.5,0,1,1,0,.9],[5.5,3.2,-1,0,0,-1,.8],[6.4,4.1,0,-1,1,0,.75],[6.4,4.5,0,1,1,0,.8]];
const pieces=[];
for(const[ax,p,a,b,t,ops]of WALLS){
  const put=(u,v,y0,y1,k)=>{if(v-u>.001&&y1-y0>.001)pieces.push({x:ax=='x'?(u+v)/2:p,z:ax=='x'?p:(u+v)/2,w:ax=='x'?v-u:t,d:ax=='x'?t:v-u,y0,y1,k})};
  let u=a-(t>.2?.12:0);const e=b+(t>.2?.12:0);
  for(const[o,q,s,h]of ops){put(u,o,0,TOP,'wall');put(o,q,0,s,'wall');put(o,q,h,TOP,'wall');if(s>0||q-o>3)pieces.push({x:ax=='x'?(o+q)/2:p,z:ax=='x'?p:(o+q)/2,w:ax=='x'?q-o:.04,d:ax=='x'?.04:q-o,y0:s,y1:h,k:'glass'});u=q}
  put(u,e,0,TOP,'wall')}
for(const[x,z,w,d]of[[3.2,9.36,6.64,.06],[-.09,8.7,.06,1.3],[6.49,8.7,.06,1.3]])pieces.push({x,z,w,d,y0:0,y1:1.05,k:'rail'});

/* ---------- Finishes ---------- */
const FLOORS=[{n:'Oak',c:'#d8ae78',wood:1},{n:'Walnut',c:'#7d4b32',wood:1},{n:'Pale stone',c:'#d9d6d2',tile:1},{n:'Terracotta',c:'#c4694a',tile:1}];
const SETS=[{n:'Linen',a:'#f0e4dc',b:'#c9a58c',c:'#7d9aa6',w:'#b98455'},{n:'Marigold',a:'#ffb41f',b:'#3d0914',c:'#f6e3e5',w:'#8a5634'},{n:'Peacock',a:'#13677b',b:'#f2c14e',c:'#e9dfd8',w:'#5f3d2a'},{n:'Empty',c:'#fff',none:1}];
const S={floor:0,set:0,view:'plan',unit:'3B',room:'Living'};

/* ---------- Flat plan, used by the tablet and as the fallback ---------- */
const planSVG=(col,flip)=>`<svg viewBox="-.4 -.4 12.8 10.1" role="img" aria-label="Floor plan with living room, kitchen, bath, study and bedroom"><g ${flip?'transform="translate(12 0) scale(-1 1)"':''}><rect x="-.12" y="8" width="6.64" height="1.4" fill="#e3eeec"/><rect width="12" height="8" fill="${col}"/><rect x="3.8" width="2.6" height="3.2" fill="#e4eef2"/>${pieces.filter(p=>p.k!='wall'||(p.y0==0&&p.y1==TOP)).map(p=>`<rect x="${p.x-p.w/2}" y="${p.z-p.d/2}" width="${p.w}" height="${p.d}" fill="${p.k=='wall'?'#14332a':p.k=='rail'?'#6f8a80':'#5aa3c4'}"/>`).join('')}${DOORS.map(([x,z,cx,cz,ox,oz,w])=>`<path d="M${x+cx*w} ${z+cz*w}A${w} ${w} 0 0 ${cx*oz-cz*ox>0?1:0} ${x+ox*w} ${z+oz*w}L${x} ${z}" fill="none" stroke="#14332a" stroke-width=".06"/>`).join('')}</g>${ROOMS.map(([n,a,b,c,d])=>{const m=(a+c)/2;return`<text x="${flip?12-m:m}" y="${(b+d)/2+.15}" text-anchor="middle" font-size=".5" font-weight="600" fill="#14332a" stroke="#fff" stroke-opacity=".75" stroke-width=".16" paint-order="stroke">${n}</text>`}).join('')}</svg>`;
if($('#flat'))$('#flat').innerHTML=planSVG('#fff');

/* ---------- 3D ---------- */
let apply3D=()=>{},go=()=>{},goRoom=()=>{},has3D=false;
const boot3D=()=>{
const T=THREE,box=$('#stage'),C=h=>new T.Color(h).convertSRGBToLinear();
const R=new T.WebGLRenderer({antialias:true,alpha:true});
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setPixelRatio(Math.min(devicePixelRatio||1,2));
box.prepend(R.domElement);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(28,1,1,120);
const hemi=new T.HemisphereLight(0xffffff,C('#f2c9c4'),.62);sc.add(hemi);
const sun=new T.DirectionalLight(C('#fff3e2'),.62);sun.position.set(-3,15,17);sun.target.position.set(6,0,4);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;Object.assign(sun.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:45});sc.add(sun,sun.target);
const mat=(h,o)=>new T.MeshLambertMaterial({color:C(h),...o});
const mesh=(g,m,x,y,z,par=sc)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;par.add(o);return o};
const ground=mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({color:C('#3d5a52'),opacity:.42}),6,-.31,4);ground.rotation.x=-Math.PI/2;ground.castShadow=false;
const slab=mat('#ffffff');mesh(new T.BoxGeometry(12.24,.3,8.24),slab,6,-.151,4);mesh(new T.BoxGeometry(6.64,.3,1.4),slab,3.2,-.16,8.7);
// flooring textures, 2.4 m square
const tex=f=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  g.fillStyle=f.c;g.fillRect(0,0,512,512);
  const shade=(x,y,w,h,k)=>{const v=rnd()-.5;g.fillStyle=v>0?`rgba(255,255,255,${v*k})`:`rgba(30,5,0,${-v*k})`;g.fillRect(x,y,w,h)};
  if(f.wood)for(let r=0;r<12;r++){const y=r*512/12,h=512/12,o=rnd()*256;for(const q of[-1,0,1,2]){shade(o+q*256,y,256,h,.3);g.fillStyle='rgba(40,12,0,.35)';g.fillRect(o+q*256,y,1.5,h)}
    for(let i=0;i<7;i++){g.fillStyle='rgba(50,18,0,.07)';g.fillRect(0,y+rnd()*h,512,1.3)}g.fillStyle='rgba(40,12,0,.35)';g.fillRect(0,y,512,1.5)}
  else{for(let i=0;i<4;i++)for(let j=0;j<4;j++)shade(i*128,j*128,128,128,.2);g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<4;i++){g.fillRect(i*128,0,2.5,512);g.fillRect(0,i*128,512,2.5)}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
const texs=FLOORS.map(tex),fm=new T.MeshLambertMaterial({map:texs[0]}),bm=new T.MeshLambertMaterial({map:tex({c:'#dfe9ec',tile:1})}),dm=new T.MeshLambertMaterial({map:tex({c:'#b89478',wood:1})});
const floor=(a,b,c,d,m,y=0)=>{const g=new T.PlaneGeometry(c-a,d-b),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<4;i++)u.setXY(i,(p.getX(i)+(a+c)/2)/2.4,(p.getY(i)-(b+d)/2)/2.4);const o=mesh(g,m,(a+c)/2,y,(b+d)/2);o.rotation.x=-Math.PI/2;o.castShadow=false;return o};
for(const[n,a,b,c,d]of ROOMS)floor(a,b,c,d,n=='Bath'?bm:fm,.002);floor(-.12,8.12,6.52,9.4,dm,.002);
const paper=new T.MeshBasicMaterial({color:0xffffff,transparent:true});const sheet=floor(-.12,-.12,12.12,8.12,paper,.006),sheet2=floor(-.12,8.12,6.52,9.4,paper,.006);sheet.receiveShadow=sheet2.receiveShadow=false;
const ceil=floor(0,0,12,8,new T.MeshBasicMaterial({color:C('#f4eeec')}),TOP);ceil.rotation.x=Math.PI/2;ceil.receiveShadow=false;
// walls grow to the cut height H
const wm=mat('#fffdfc'),cut=new T.MeshBasicMaterial({color:C('#14332a')}),gm=new T.MeshLambertMaterial({color:C('#9fd2ea'),transparent:true,opacity:.28,depthWrite:false}),rm=new T.MeshLambertMaterial({color:C('#ffffff'),transparent:true,opacity:.35,depthWrite:false});
const unitBox=new T.BoxGeometry(1,1,1);
const grow=pieces.map(p=>{const m=p.k=='wall'?[wm,wm,cut,wm,wm,wm]:p.k=='rail'?[rm,rm,cut,rm,rm,rm]:gm,o=mesh(unitBox,m,p.x,0,p.z);o.scale.set(p.w,1,p.d);if(p.k!='wall')o.castShadow=false;return{o,...p}});
const doorM=mat('#dba864'),planLine=new T.LineBasicMaterial({color:C('#14332a'),transparent:true});
const line=(pts,par=sc)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints(pts),planLine);par.add(l);return l};
for(const[x,z,cx,cz,ox,oz,w]of DOORS){const o=mesh(unitBox,doorM,x+ox*w/2,0,z+oz*w/2);o.scale.set(ox?w:.05,1,oz?w:.05);grow.push({o,y0:0,y1:2.05});
  line([...Array(17)].map((_,i)=>{const a=i/16*Math.PI/2;return new T.Vector3(x+(cx*Math.cos(a)+ox*Math.sin(a))*w,.03,z+(cz*Math.cos(a)+oz*Math.sin(a))*w)}))}
// furniture: [x, z, width, depth, height, base height, colour, corner radius]
const F=[
[3.7,6.5,3.1,2.5,.015,0,'c',.08],[5.86,6.5,.92,2.4,.4,.04,'a',.12],[6.2,6.5,.22,2.4,.78,.04,'a',.1],[5.86,5.36,.92,.22,.58,.04,'a',.1],[5.86,7.64,.92,.22,.58,.04,'a',.1],[5.98,5.85,.2,.5,.34,.44,'c',.09],[5.98,7.1,.2,.5,.34,.44,'b',.09],
[4.2,6.5,.9,.9,.05,.34,'w',.45],[4.2,6.5,.3,.3,.34,0,'b',.15],[.36,6.4,.42,2.1,.42,.08,'w',.03],[.24,6.4,.05,1.5,.8,.62,'k',.02],
[2.4,4.6,1.7,.85,.05,.7,'w',.2],[2.4,4.6,.5,.4,.7,0,'w',.1],...[[1.95,3.95],[2.85,3.95],[1.95,5.25],[2.85,5.25]].flatMap(([x,z])=>[[x,z,.46,.46,.45,0,'b',.12],[x,z+(z<4.6?-.2:.2),.46,.07,.38,.45,'b',.03]]),
[.45,7.55,.42,.42,.4,0,'c',.21],[.45,7.55,.7,.7,.55,.42,'g',.35],[.45,7.55,.44,.44,.3,.97,'g',.22],
[1.62,.44,2.95,.62,.86,0,'e',.02],[1.62,.45,2.99,.66,.05,.86,'s',.02],[.44,1.75,.62,1.98,.86,0,'e',.02],[.45,1.76,.66,2.02,.05,.86,'s',.02],[1.9,.45,.62,.44,.015,.915,'k',.03],[3.4,.46,.66,.66,1.8,0,'s',.05],
[5.93,1.0,.78,1.66,.55,0,'e',.2],[5.93,1.0,.56,1.42,.01,.55,'q',.18],[4.75,.5,.38,.62,.42,0,'e',.18],[4.75,.23,.42,.18,.82,0,'e',.04],[4.13,1.9,.48,.95,.8,0,'w',.03],[4.13,1.9,.36,.5,.07,.8,'e',.12],
[9.2,.56,1.9,.72,.05,.7,'w',.04],[8.35,.56,.08,.6,.7,0,'k',.02],[10.05,.56,.08,.6,.7,0,'k',.02],[9.2,.38,.75,.05,.42,.8,'k',.02],[9.2,1.3,.55,.55,.46,0,'a',.2],[9.2,1.55,.5,.08,.42,.46,'a',.04],
[11.68,2,.34,2.2,1.9,0,'w',.02],[8.9,2.4,2.5,1.5,.015,0,'b',.08],[9.9,3.62,2.1,.92,.42,0,'b',.1],[9.9,3.98,2.1,.2,.36,.42,'a',.08],[9.05,3.6,.2,.6,.3,.42,'c',.08],
[9.9,6.1,3,2.7,.015,0,'c',.08],[10.75,6.1,2.1,1.86,.3,.04,'w',.05],[10.75,6.1,2.02,1.78,.2,.34,'e',.12],[10.4,6.1,1.36,1.84,.07,.51,'a',.12],[11.84,6.1,.08,1.9,1.05,0,'b',.03],[11.45,5.65,.42,.72,.14,.54,'e',.14],[11.45,6.55,.42,.72,.14,.54,'e',.14],
[11.62,4.9,.42,.42,.46,0,'w',.04],[11.62,7.3,.42,.42,.46,0,'w',.04],[11.62,4.9,.24,.24,.26,.5,'c',.12],[11.62,7.3,.24,.24,.26,.5,'c',.12],[9,4.58,2.4,.58,2.2,0,'e',.02],[9,4.88,.02,.02,2.1,.05,'k',.005],
[1.6,8.75,.62,.62,.4,0,'a',.16],[3.1,8.75,.62,.62,.4,0,'a',.16],[2.35,8.75,.45,.45,.42,0,'c',.22]];
const fix={e:'#f7f3f1',s:'#8c8286',k:'#241a1c',g:'#3f7a45',q:'#a9d6e6'},white=C('#ffffff'),fg=new T.Group();sc.add(fg);
const fms={};for(const k of'abcwesk'+'gq')fms[k]=mat(fix[k]||'#ffffff');
for(const[x,z,w,d,h,y,k,r]of F){const s=new T.Shape(),a=w/2,b=d/2,q=Math.min(r,a,b)*.999;
  s.moveTo(-a+q,-b);s.lineTo(a-q,-b);s.absarc(a-q,-b+q,q,-Math.PI/2,0);s.lineTo(a,b-q);s.absarc(a-q,b-q,q,0,Math.PI/2);s.lineTo(-a+q,b);s.absarc(-a+q,b-q,q,Math.PI/2,Math.PI);s.lineTo(-a,-b+q);s.absarc(-a+q,-b+q,q,Math.PI,Math.PI*1.5);
  const bv=h>.12&&q>.04?Math.min(.03,h/5):0,g=new T.ExtrudeGeometry(s,{depth:h-bv*2,bevelEnabled:bv>0,bevelThickness:bv,bevelSize:bv,bevelOffset:-bv,bevelSegments:3,curveSegments:8});g.rotateX(-Math.PI/2);g.translate(0,bv,0);
  const o=mesh(g,fms[k],x,y+.012,z,fg);if(h<.02)o.castShadow=false;
  const l=line(s.getPoints(8).map(p=>new T.Vector3(p.x,h+.3,-p.y)),o);l.renderOrder=2}

/* camera */
let W=1,H=1,k=1,from=null,to=null,t0=0,raf=0,spot='Living';
const cur={h:.03,f:0,th:0,ph:.01},orb={th:-.55,ph:.82},look={yaw:0,pit:-.08};
const SPOTS={Living:[.9,7.5,5,-1.6],Kitchen:[3.25,2.75,-3,-2.3],Study:[11.2,3.0,-3.4,-1.6],Bedroom:[7,7.5,4.2,-2.4]};
const smooth=x=>x*x*x*(x*(x*6-15)+10),mix=(a,b,t)=>a+(b-a)*t;
const orbit=(th,ph)=>{const tv=Math.tan(14*Math.PI/180),th2=tv*W/H,up=Math.min(1,ph/.8),d=Math.max(mix(6.75,7.9,up)/th2,mix(5.35,6.7,up)/tv),t=new T.Vector3(6,mix(0,.1,up),mix(4.55,4.75,up)),p=new T.Vector3(t.x+d*Math.sin(ph)*Math.sin(th),t.y+d*Math.cos(ph),t.z+d*Math.sin(ph)*Math.cos(th));
  const m=new T.Matrix4().lookAt(p,t,new T.Vector3(0,1,0));return{p,q:new T.Quaternion().setFromRotationMatrix(m),fov:28}};
const inside=()=>{const[x,z]=SPOTS[spot],p=new T.Vector3(x,1.55,z),c=Math.cos(look.pit),d=new T.Vector3(Math.sin(look.yaw)*c,Math.sin(look.pit),Math.cos(look.yaw)*c);
  return{p,q:new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(p,p.clone().add(d),new T.Vector3(0,1,0))),fov:W/H<1?74:58}};
const labs=ROOMS.map(([n,a,b,c,d])=>{const e=document.createElement('div');e.className='lab';e.append(n);const s=document.createElement('span');s.textContent=(c-a).toFixed(1)+' × '+(d-b).toFixed(1)+' m';e.append(s);box.append(e);return{e,v:new T.Vector3((a+c)/2,.05,(b+d)/2)}});
const setCols=()=>{const s=SETS[S.set];fg.visible=!s.none;for(const q in fms)fms[q].color.copy(white).lerp(C(s[q]||fix[q]||'#ffffff'),cur.f)};
const draw=()=>{raf=0;let e=1;
  if(from){k=Math.min(1,(performance.now()-t0)/(still?1:from.ms));e=smooth(k)}
  const tg=S.view=='plan'?{h:.03,f:0}:S.view=='model'?{h:1.45,f:1}:{h:TOP,f:1};
  let pose;
  if(from){cur.h=mix(from.h,tg.h,e);cur.f=mix(from.f,tg.f,e);
    if(S.view!='inside'&&!from.pose){const g=S.view=='plan'?{th:0,ph:.01}:orb;cur.th=mix(from.th,g.th,e);cur.ph=mix(from.ph,g.ph,e);pose=orbit(cur.th,cur.ph)}
    else{const g=S.view=='inside'?inside():orbit(cur.th=S.view=='plan'?0:orb.th,cur.ph=S.view=='plan'?.01:orb.ph),a=from.pose;pose={p:a.p.clone().lerp(g.p,e),q:a.q.clone().slerp(g.q,e),fov:mix(a.fov,g.fov,e)}}
    if(k==1)from=null}
  else{cur.h=tg.h;cur.f=tg.f;if(S.view=='inside')pose=inside();else{cur.th=S.view=='plan'?0:orb.th;cur.ph=S.view=='plan'?.01:orb.ph;pose=orbit(cur.th,cur.ph)}}
  draw.pose=pose;cam.position.copy(pose.p);cam.quaternion.copy(pose.q);cam.fov=pose.fov;cam.near=S.view=='inside'||from?.08:3;cam.aspect=W/H;cam.updateProjectionMatrix();
  for(const g of grow){const top=Math.min(g.y1,cur.h);g.o.visible=top>g.y0+.001;if(g.o.visible){g.o.scale.y=top-g.y0;g.o.position.y=(top+g.y0)/2+.008}}
  fg.scale.y=mix(.03,1,cur.f);const pl=Math.max(0,1-cur.f*1.6);paper.opacity=pl;sheet.visible=sheet2.visible=pl>0;planLine.opacity=pl;planLine.visible=pl>0;setCols();
  cam.updateMatrixWorld();for(const l of labs){const v=l.v.clone().project(cam);l.e.style.opacity=S.view=='inside'?0:pl;l.e.style.transform=`translate(${(v.x+1)/2*W}px,${(1-v.y)/2*H}px) translate(-50%,-50%)`;l.e.style.background='#ffffffd9';l.e.style.padding='2px 5px'}
  R.render(sc,cam);if(from)ask()};
const ask=()=>{raf=raf||requestAnimationFrame(draw)};
const start=ms=>{const p=draw.pose;from={h:cur.h,f:cur.f,th:cur.th,ph:cur.ph,ms,pose:null};if(start.was=='inside'||S.view=='inside')from.pose=p;t0=performance.now();start.was=S.view;ask()};
go=ms=>{box.classList.toggle('inside',S.view=='inside');start(ms||1500)};
goRoom=n=>{spot=n;const[, ,dx,dz]=SPOTS[n];look.yaw=Math.atan2(dx,dz);look.pit=-.1;if(S.view=='inside')start(1100)};
goRoom('Living');
apply3D=()=>{fm.map=texs[S.floor];ask()};
const size=()=>{W=box.clientWidth;H=box.clientHeight;R.setSize(W,H);if(!from)draw();else ask()};
size();const stageRO=new ResizeObserver(size);stageRO.observe(box);
const turn=(dx,dy)=>{if(S.view=='plan'){S.view='model';orb.th=-.55;sync();go(1100);return}if(S.view=='inside'){look.yaw+=dx*.005;look.pit=Math.max(-.9,Math.min(.7,look.pit+dy*.004))}else{orb.th-=dx*.007;orb.ph=Math.max(.25,Math.min(1.25,orb.ph-dy*.005))}ask()};
let drag=null;
box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag=[e.clientX,e.clientY];box.setPointerCapture(e.pointerId)});
box.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(S.view=='plan'&&Math.hypot(dx,dy)<8)return;drag=[e.clientX,e.clientY];turn(dx,dy)});
for(const n of['pointerup','pointercancel'])box.addEventListener(n,()=>drag=null);
box.addEventListener('keydown',e=>{const d={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(d&&e.target==box){e.preventDefault();turn(...d)}});
const day=$('#sun'),warm=C('#ffb070'),noon=C('#fff3e2');const shine=()=>{const v=+day.value,a=(v-6)/13*Math.PI,up=Math.sin(a);sun.position.set(6+Math.cos(a)*20,2.2+up*14,4+11*(.45+.55*up));sun.color.copy(warm).lerp(noon,Math.min(1,up*1.25));sun.intensity=.3+up*.42;hemi.intensity=.42+up*.24;$('#hour').textContent=`${Math.floor(v)}:${String(v%1*60).padStart(2,'0')}`;ask()};day.oninput=shine;shine();
$('#flat').remove();has3D=true};

/* ---------- Controls ---------- */
const press=(sel,f)=>$$(sel).forEach(b=>b.setAttribute('aria-pressed',f(b)));
$$('.floors').forEach(d=>d.innerHTML=FLOORS.map((f,i)=>`<button data-f="${i}" aria-label="${f.n}" title="${f.n}" style="background:${f.c}"></button>`).join(''));
if($('#sets'))$('#sets').innerHTML=SETS.map((f,i)=>`<button data-s="${i}" aria-label="${f.n}" title="${f.n}" style="background:${f.none?'linear-gradient(135deg,#fff 46%,#14332a 46% 54%,#fff 54%)':`linear-gradient(90deg,${f.a} 50%,${f.b} 50%)`}"></button>`).join('');
if($('#rooms'))$('#rooms').innerHTML=['Living','Kitchen','Study','Bedroom'].map(n=>`<button data-r="${n}">${n}</button>`).join('');

/* tablet building: floors 1 to 6, apartments A to C */
const FL=6,taken={'1A':1,'2C':1,'4B':1,'5A':1,'6C':1};
const tower=()=>{let s='';for(let f=1;f<=FL;f++)for(let c=0;c<3;c++){const id=f+'ABC'[c],x=62+c*96,y=404-f*56,on=id==S.unit,sold=taken[id];
  s+=`<g class="unit" data-id="${id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="Apartment ${id}, ${sold?'reserved':'available'}"><rect class="hit" x="${x}" y="${y}" width="92" height="52" fill="${on?'#3c8a57':sold?'#cbd8d4':'#fff'}"/><rect x="${x+9}" y="${y+9}" width="42" height="35" fill="${on?'#ffb41f':sold?'#a4b5ae':'#6fb4d4'}"/><path d="M${x+30} ${y+9}v35" stroke="${on?'#3c8a57':'#fff'}" stroke-width="2.5"/><path d="M${x+9} ${y+44}l18-35h12l-18 35z" fill="#fff" opacity=".3"/><rect x="${x+3}" y="${y+36}" width="54" height="13" fill="${on?'#2c6f45':'#35564b'}" opacity=".8"/><text x="${x+73}" y="${y+32}" text-anchor="middle" font-size="16" font-weight="700" fill="${on?'#fff':'#14332a'}">${id}</text></g>`}
  $('#tower').innerHTML=`<svg viewBox="0 0 410 470"><circle cx="338" cy="44" r="22" fill="#fff"/><path d="M0 300c50-34 90-20 130-44s90-6 140-30 100-10 140-20v240H0z" fill="#9ccbe2"/><rect x="50" y="52" width="312" height="368" fill="#35564b"/><path d="M362 52l26 18v350h-26z" fill="#223d34"/><rect x="42" y="42" width="328" height="13" fill="#14332a"/><rect x="120" y="22" width="76" height="20" fill="#5d8272"/>${s}<rect y="418" width="410" height="52" fill="#5c8a4e"/><path d="M174 470l14-52h42l14 52z" fill="#e4e7df"/><g fill="#2f6a3a"><ellipse cx="26" cy="400" rx="24" ry="32"/><ellipse cx="392" cy="406" rx="20" ry="26"/></g></svg>`};
const sync=()=>{press('#view button',b=>b.dataset.v==S.view);press('.floors button',b=>b.dataset.f==S.floor);press('#sets button',b=>b.dataset.s==S.set);press('#rooms button',b=>b.dataset.r==S.room);
  $$('.fname').forEach(e=>e.textContent=FLOORS[S.floor].n);if($('#stage')){$('#sname').textContent=SETS[S.set].n;$('#rooms').hidden=S.view!='inside'}if(!$('#tower'))return;
  $('#uname').textContent='Apartment '+S.unit;$('#umeta').textContent=`Floor ${S.unit[0]}, two rooms plus living, 96 m². ${taken[S.unit]?'Reserved':'Available'}.`;$('#uplan').innerHTML=planSVG(FLOORS[S.floor].c,S.unit[1]=='C')};
document.addEventListener('click',e=>{const b=e.target.closest('button,.unit');if(!b)return;const d=b.dataset;
  if(d.f){S.floor=+d.f;if(has3D)apply3D()}else if(d.s){S.set=+d.s;if(has3D)apply3D()}
  else if(d.v){if(!has3D||S.view==d.v)return;S.view=d.v;go()}
  else if(d.r){S.room=d.r;goRoom(d.r)}
  else if(d.id){pick(d.id);return}
  else return;sync()});
const pick=id=>{S.unit=id;tower();sync();$(`[data-id="${id}"]`).focus({preventScroll:true})};
$('#tower')?.addEventListener('keydown',e=>{const u=e.target.closest('.unit');if(u&&(e.key=='Enter'||e.key==' ')){e.preventDefault();pick(u.dataset.id)}});

const has=q=>!!$(q);if(has('#tower'))tower();sync();
if(has('#stage'))try{boot3D();apply3D();setTimeout(()=>{if(S.view=='plan'){S.view='model';sync();go(2600)}},still?0:1100)}
catch(e){console.warn('3D view unavailable',e);$('#view').closest('fieldset').hidden=true;$('#sets').closest('fieldset').hidden=true;$('.demo').textContent='This browser cannot show the 3D view, so here is the plan of the sample apartment.'}
};
