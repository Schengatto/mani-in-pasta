const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- suoni sintetizzati
const A={x:null,on:true};
function audio(){if(!A.x){try{A.x=new (window.AudioContext||webkitAudioContext)();const n=A.x.sampleRate,b=A.x.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;A.n=b}catch(e){A.on=false}}A.x&&A.x.state==='suspended'&&A.x.resume()}
function noise(f,q,dur,vol,f2=f,ty='bandpass'){if(!A.x||!A.on)return;const t=A.x.currentTime,s=A.x.createBufferSource(),l=A.x.createBiquadFilter(),g=A.x.createGain();s.buffer=A.n;l.type=ty;l.Q.value=q;l.frequency.setValueAtTime(f,t);l.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0008,t+dur);s.connect(l).connect(g).connect(A.x.destination);s.start(t,rnd(.5),dur+.05)}
function tone(f,dur,vol,d=0,f2=f){if(!A.x||!A.on)return;const t=A.x.currentTime+d,o=A.x.createOscillator(),g=A.x.createGain();o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g).connect(A.x.destination);o.start(t);o.stop(t+dur+.02)}
const snd={plop:r=>tone(260-r*300,.12,.16,0,90),grain:()=>noise(5200,2,.06,.07),squish:()=>noise(420,1.4,.16,.14,180),spread:()=>noise(900,1,.12,.05,600),cut:()=>noise(3000,1.5,.1,.08,1500),tap:()=>tone(520,.07,.07),ding:()=>[880,1108,1318].forEach((f,i)=>tone(f,.9,.12,i*.11)),crunch:()=>{for(let i=0;i<5;i++)setTimeout(()=>noise(rnd(900,2600),1.2,.05,.3),i*38)},crackle:()=>noise(rnd(900,3500),3,.03,rnd(.03,.12)),whoosh:()=>noise(300,.7,.5,.12,900)};

// ---------- stato
let phase='start',step_=1,tt='mani',kn=0,kneaded=false,shaped=false,kind='p',guest=null,menu=null,photo=null,served=0,pcat='dopo',cat='ver',tool={k:'top',id:'pomo'},pieces=[],undo=[],used=new Set(),recipe=null,heatTo=0,stamped=null;
const dish=new THREE.Group();dish.position.y=BY;dish.add(D.mesh);scene.add(dish);
const inst={};
function getInst(t){let m=inst[t.id];if(!m){m=inst[t.id]=new THREE.InstancedMesh(t.g,t.m,t.cap||260);m.setColorAt(0,C('#fff'));m.count=0;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;dish.add(m)}return m}
const Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),UP=V3(0,1,0),nv=V3(),pv=V3(),sv=V3(),M4=new THREE.Matrix4(),cc=new THREE.Color();
function placeAll(){const n={};for(const p of pieces){const t=TOP[p.t],m=getInst(t),i=n[p.t]=(n[p.t]??-1)+1;p.i=undefined;if(i>=m.instanceMatrix.count)continue;p.i=i;
const s=D.sc,x=p.x,z=p.z,b=p.late?0:D.bake,q=Math.max(.05,t.r*.65)*p.s;
let y=at(D.H,x,z);if(t.r>.09){const a=at(D.H,x+q,z),c=at(D.H,x-q,z),d=at(D.H,x,z+q),e=at(D.H,x,z-q);y=(y+Math.max(a,0)+Math.max(c,0)+Math.max(d,0)+Math.max(e,0))/5;nv.set((c-a)/(2*q),1,(e-d)/(2*q))}else nv.set((at(D.H,x-.05,z)-at(D.H,x+.05,z))/.1,1,(at(D.H,x,z-.05)-at(D.H,x,z+.05))/.1);
nv.x=clamp(nv.x,-1.6,1.6);nv.z=clamp(nv.z,-1.6,1.6);nv.normalize();if(t.up)nv.lerp(UP,.6).normalize();
Q.setFromUnitVectors(UP,nv);Q2.setFromAxisAngle(UP,p.a);Q.multiply(Q2);
const melt=t.ch?sst(.12,.75,b):0,br=sst(.3,1.1,b);let k=p.s*(1-t.sh*br),ky=k;if(melt){k*=1+.25*melt-.35*sst(.5,1,melt);ky=k*(1-.93*melt)}
if(p.f!==undefined){y+=p.f}
if(p.o){k*=p.o;ky*=p.o}
pv.set(x*s,y+p.l*(1-melt)-(t.r>.09?.006:.002)-melt*.012,z*s);sv.set(k,ky,k);M4.compose(pv,Q,sv);m.setMatrixAt(i,M4);
cc.set(p.c||'#fff');if(b>0){cc.lerp(cc.clone().multiply(t.bc),br);cc.multiplyScalar(1-.93*sst(1.15,1.6,b))}m.setColorAt(i,cc)}
for(const id in inst){const m=inst[id];m.count=Math.min((n[id]??-1)+1,m.instanceMatrix.count);m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.visible=m.count>0}}
function cheeseMap(){const L=D.L.C;L.clear();const g=L.g;for(const p of pieces){const c=TOP[p.t].ch;if(!c||p.late)continue;for(let i=0;i<4;i++){const a=p.a+i*1.7,o=i?c[1]*.42:0,x=((p.x+Math.cos(a)*o)/W+.5)*PX,y=((p.z+Math.sin(a)*o)/W+.5)*PX,r=c[1]*(i?.75:1)*PX/W*p.s,q=g.createRadialGradient(x,y,0,x,y,r),k=c[2]&&i===2?c[2]:c[0];q.addColorStop(0,k+'d0');q.addColorStop(.5,k+'88');q.addColorStop(1,k+'00');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}}}
let dirtyD=true,dirtyP=true;const redraw=()=>{dirtyD=dirtyP=true};

// ---------- annulla
const cp=c=>{const n=canvas(PX);n.getContext('2d').drawImage(c,0,0);return n};
function snap(k){const s={k,used:new Set(used)};if(k==='pieces')s.p=pieces.map(p=>({...p,f:undefined}));if(k==='paint'){s.S=cp(D.L.S.c);s.P=cp(D.L.P.c);s.K=cp(D.L.K.c)}if(k==='shape'){s.p=pieces.map(p=>({...p,f:undefined}));s.b=D.base.slice();s.sh=D.shape;s.bu=D.bub.slice()}undo.push(s);if(undo.length>24)undo.shift();ui()}
const put=(L,c)=>{L.g.globalCompositeOperation='copy';L.g.drawImage(c,0,0);L.g.globalCompositeOperation='source-over';L.t.needsUpdate=true};
$('bUndo').onclick=()=>{if(trace||auto||stampA)return;const s=undo.pop();if(!s)return;snd.tap();used=s.used;if(s.k==='pieces'){pieces=s.p;cheeseMap()}if(s.k==='paint'){put(D.L.S,s.S);put(D.L.P,s.P);put(D.L.K,s.K);readCut()}if(s.k==='shape'){D.base.set(s.b);D.shape=s.sh;D.bub.set(s.bu);D.u.uLe.value=s.sh.le;pieces=s.p;cheeseMap()}redraw();ui()};
const readCut=()=>readLayer(D.L.K,2,D.cut);

// ---------- azioni
function setShape(s,keep,arr){D.shape=s;D.base.set(arr||s.f());mkBubbles();D.u.uLe.value=s.le;pieces=keep?pieces.filter(p=>at(D.base,p.x,p.z)>.03):pieces;if(D.size!==1)scaleBase(D.size);wobble=1;redraw()}
function scaleBase(f){const a=D.base.slice();for(let j=0,k=0;j<V;j++)for(let i=0;i<V;i++,k++){const x=wx(i)/f,z=wx(j)/f;D.base[k]=Math.abs(x)>W/2||Math.abs(z)>W/2?OUT:at(a,x,z)}}
function resize(f){if(f===D.size)return;snap('shape');const k=f/D.size;D.size=f;const u=D.base;scaleBase(k);mkBubbles();for(const p of pieces){p.x*=k;p.z*=k}for(const n of['S','P','K']){const L=D.L[n],c=cp(L.c);L.clear();L.g.drawImage(c,PX/2*(1-k),PX/2*(1-k),PX*k,PX*k);L.t.needsUpdate=true}undo=[];readCut();cheeseMap();wobble=1;redraw();ui()}
let wobble=0;
function dab(L,x,z,r,col,al=1,op='source-over',soft=.35){const g=L.g,X=(x/W+.5)*PX,Y=(z/W+.5)*PX,q=r*PX/W,h=g.createRadialGradient(X,Y,q*soft,X,Y,q),c=C(col),s=a=>`rgba(${c.getStyle().match(/\d+/g).slice(0,3)},${a})`;h.addColorStop(0,s(al));h.addColorStop(1,op==='lighten'?'#000':s(0));g.globalCompositeOperation=op;g.fillStyle=h;g.beginPath();g.arc(X,Y,q,0,TAU);g.fill();g.globalCompositeOperation='source-over';L.t.needsUpdate=true}
function spread(s,x,z,r=.3){if(s.k){dab(D.L.K,x,z,r,s.k==='#ff0000'?'#e00000':'#00c800',1,'lighten',.1)}else{dab(D.L.S,x,z,r,s.c,.85);dab(D.L.P,x,z,r,'#'+[s.g,s.l,s.o].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join(''),.85)}used.add(s.id)}
const drag={};
function shapeTool(id,x,z,dx,dz){const b=D.base;
if(id==='tira'){const r=.75,src=b.slice(),m=Math.hypot(dx,dz);if(m<1e-4)return;const f=Math.min(1,.2/m);dx*=f;dz*=f;stamp(x,z,r,(k,g)=>{b[k]=at(src,wx(k%V)-dx*g,wx(k/V|0)-dz*g)})}
if(id==='stendi'){const s=b.slice();stamp(x,z,1,(k,g)=>{const X=wx(k%V),Z=wx(k/V|0),q=.085*Math.sqrt(g);const h=at(s,x+(X-x)*(1-q),z+(Z-z)*(1-q));b[k]=h>.06?Math.max(.06,h*(1-.045*g)):h})}
if(id==='metti'){const r=.36,h=.3;stamp(x,z,r,(k,g,d)=>{const y=h*Math.sqrt(1-d*d),q=b[k];b[k]=Math.min(1,q>y?q+.0:Math.max(y,q))})}
if(id==='gonfia')stamp(x,z,.5,(k,g)=>{if(b[k]>0)b[k]=Math.min(1.15,b[k]+.035*g)});
if(id==='schiaccia')stamp(x,z,.24,(k,g)=>{if(b[k]>.05)b[k]=lerp(b[k],.05,g*.85)});
if(id==='togli')stamp(x,z,.3,(k,g,d)=>{b[k]=Math.min(b[k],lerp(OUT,b[k],sst(.7,1,d)))});
if(id==='liscia'){const s=b.slice();stamp(x,z,.55,(k,g)=>{const i=k%V,j=k/V|0;if(i<2||j<2||i>N-2||j>N-2)return;let q=0,n=0;for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){q+=s[k+v*V+u];n++}b[k]=lerp(b[k],q/n,g*.8)})}
dirtyD=dirtyP=true}
function drop(t,x,z,quiet){const cap=getInst(t).instanceMatrix.count;let c=0;for(const p of pieces)if(p.t===t.id)c++;let ok=0;for(let i=0;i<t.n;i++){const sp=t.n>1?t.r*(t.n>5?4.5:1.5):0,a=rnd(TAU),d=Math.sqrt(rnd())*sp,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(at(D.H,px,pz)<.025||at(D.E,px,pz)>.1||c+ok>=cap||pieces.length>1800)continue;let l=0;if(t.r>.05)for(const q of pieces){const u=TOP[q.t];if(u.r>.05&&Math.hypot(q.x-px,q.z-pz)<(u.r+t.r)*.62)l=Math.max(l,q.l+u.t*(q.late||D.bake<.2?.75:.4))}
pieces.push({t:t.id,x:px,z:pz,a:t.up?rnd(-.25,.25):rnd(TAU),s:rnd(.9,1.1),l:Math.min(l,.4),c:t.cols?t.cols[Math.floor(rnd(t.cols.length))]:0,f:calm?0:rnd(.9,1.3),v:0,late:phase==='taste'||undefined});ok++}
if(ok){used.add(t.id);falling=true;if(t.ch&&phase==='work')cheeseMap();dirtyP=true;if(!quiet)t.r<.05?snd.grain():0}return ok}
let falling=false;
function pick(x,z){let b=null,d=.34;for(const p of pieces){const q=Math.hypot(p.x-x,p.z-z)-TOP[p.t].r*.5;if(q<d){d=q;b=p}}if(b){pieces.splice(pieces.indexOf(b),1);cheeseMap();dirtyP=true;snd.plop(-.3)}}
const inside=(x,z,m)=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].every(([a,b])=>at(D.base,x+a,z+b)>.02&&at(D.E,x+a,z+b)<.1);
$('bAll').onclick=()=>{audio();if(auto||munch||slicing)return;const w=D.shape.kind==='p';
if(tool.k==='sauce'){snap('paint');const s=SAUCE[tool.id],P=[];for(let r=0;r<2.4;r+=.17)for(let a=0;a<TAU;a+=.17/Math.max(r,.1)){const x=Math.cos(a+r)*r,z=Math.sin(a+r)*r;if(inside(x,z,s.k?.02:w?.42:.22))P.push([x+rnd(-.04,.04),z+rnd(-.04,.04)])}auto={P,s,i:0};}
if(tool.k==='top'){snap('pieces');const t=TOP[tool.id],n=t.n>5?26:t.n>1?16:t.r>.3?9:13,mine=pieces.filter(p=>p.t===t.id).map(p=>[p.x,p.z]);for(let i=0;i<n;i++){let b,bd=-1;for(let k=0;k<26;k++){const x=rnd(-2.2,2.2),z=rnd(-2.2,2.2);if(!inside(x,z,t.r>.09?(w?.34:.14):.04))continue;let d=9;for(const q of mine)d=Math.min(d,Math.hypot(q[0]-x,q[1]-z));if(d>bd){bd=d;b=[x,z]}}if(!b)break;mine.push(b);const m=pieces.length;drop(t,b[0],b[1],1);for(let q=m;q<pieces.length;q++)pieces[q].f+=i*.12}if(t.r<.05)snd.grain()}ui()};
let auto=null;

// ---------- mani sullo schermo
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
function hit(e){ndc.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(ndc,cam);const o=ray.ray.origin,d=ray.ray.direction,g=y=>{const t=(BY+y-o.y)/d.y;return[(o.x+d.x*t)/D.sc,(o.z+d.z*t)/D.sc]};let top=D.u.uHm.value+.05;for(let i=0;i<=40;i++){const y=top*(1-i/40),p=g(y);if(at(D.H,p[0],p[1])>=y)return{x:p[0],z:p[1],on:at(D.H,p[0],p[1])>.02}}const p=g(0);return{x:p[0],z:p[1],on:false}}
const ptr=new Map();let act=null,pin=0;
cv.addEventListener('pointerdown',e=>{audio();try{cv.setPointerCapture(e.pointerId)}catch(_){}ptr.set(e.pointerId,e);if(phase!=='work'&&phase!=='taste'||stampA)return;if(ptr.size===2){act=null;const[a,b]=[...ptr.values()];pin=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);return}
const h=hit(e);if(e.button===2||!h.on&&!(tool.k==='mani'&&tool.id==='metti'&&Math.hypot(h.x,h.z)<2.3)){act={orbit:1,X:e.clientX,Y:e.clientY};return}
act={x:h.x,z:h.z,d:0};use(h,0,0,1)});
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const o=ptr.get(e.pointerId);ptr.set(e.pointerId,e);if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pin)view.zoom=clamp(view.zoom*d/pin,.7,2.4);pin=d;view.yaw-=(e.clientX-o.clientX)*.003;return}
if(!act)return;if(act.orbit){view.yaw-=(e.clientX-act.X)*.006;view.pitch=clamp(view.pitch+(e.clientY-act.Y)*.004,.4,1.45);act.X=e.clientX;act.Y=e.clientY;return}
const h=hit(e),dx=h.x-act.x,dz=h.z-act.z,m=Math.hypot(dx,dz),st=tool.k==='top'?Math.max(.12,TOP[tool.id].r*1.5):tool.k==='mani'&&tool.id!=='tira'?.09:.05;if(m<st)return;const n=Math.min(30,Math.max(1,Math.floor(m/st)));for(let i=1;i<=n;i++)use({x:act.x+dx*i/n,z:act.z+dz*i/n},dx/n,dz/n,0);act.x=h.x;act.z=h.z});
const up=e=>{ptr.delete(e.pointerId);if(act&&!act.orbit&&tool.k==='mani'&&phase==='work')mkBubbles();act=null;pin=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();view.zoom=clamp(view.zoom*Math.exp(-e.deltaY*.001),.7,2.4)},{passive:false});
function use(h,dx,dz,first){const{x,z}=h;if(trace||auto)return;if(phase==='work'&&step_===1&&!kneaded){if(first)knead(x,z);return}if(phase==='taste'&&step_===6&&tool.k!=='eat')return;if(tool.k==='sauce'||tool.k==='cut'||tool.k==='mani'){if(first)TL.on=0;touchAt(x,z)}
if(phase==='taste'&&tool.k==='eat'){if(first)eat(x,z);return}
if(tool.k==='mani'){if(first){snap('shape');snd.squish();if(tool.id==='tira'||tool.id==='pigia')wobble=.6}else if(Math.random()<.12)snd.squish();if(tool.id!=='pigia')shaped=true;shapeTool(tool.id,x,z,dx,dz)}
if(tool.k==='sauce'){if(first)snap('paint');spread(SAUCE[tool.id],x,z);if(first||Math.random()<.15)SAUCE[tool.id].k?snd.grain():snd.spread();dirtyLoad=true}
if(tool.k==='top'){if(first)snap('pieces');drop(TOP[tool.id],x,z)}
if(tool.k==='leva'){if(first)snap('pieces');pick(x,z)}
if(tool.k==='cut'){if(first){snap('paint');snd.cut();used.add('taglio')}dab(D.L.K,x,z,.13,'#0000ff',1,'lighten',0);dirtyCut=true}
if(first)ui()}
let dirtyLoad=false,dirtyCut=false;
// motivi di taglio già pronti
const CUTS={croce:[[[-.9,0],[.9,0]],[[0,-.9],[0,.9]]],righe:[-2,-1,0,1,2].map(i=>[[i*.62-.22,-.62],[i*.62+.22,.62]]),griglia:[...[-1.5,-.5,.5,1.5].map(i=>[[i*.55,-1.1],[i*.55,1.1]]),...[-1.5,-.5,.5,1.5].map(i=>[[-1.4,i*.55],[1.4,i*.55]])],
spiga:[[[0,.95],[0,-.95]],...[-2,-1,0,1].flatMap(i=>[[[0,i*.36+.45],[.42,i*.36+.1]],[[0,i*.36+.45],[-.42,i*.36+.1]]])],sole:Array.from({length:10},(_,i)=>{const a=i/10*TAU;return[[Math.cos(a)*.35,Math.sin(a)*.35],[Math.cos(a)*1.05,Math.sin(a)*1.05]]}),
sorriso:[[[-.42,-.5],[-.42,-.22]],[[.42,-.5],[.42,-.22]],...Array.from({length:10},(_,i)=>{const f=k=>{const a=.35+k*.244;return[Math.cos(a)*.72,Math.sin(a)*.72]};return[f(i),f(i+1)]})]};
let trace=null;
function cutPat(id){snap('paint');const P=[];CUTS[id].forEach(([a,b],n)=>{const L=Math.hypot(a[0]-b[0],a[1]-b[1]),q=Math.ceil(L/.035);run(q,t=>{const x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t);if(inside(x,z,.06))P.push([x,z,.08+.05*Math.sin(Math.PI*clamp(t,.1,.9)),n])})});trace={P,i:0,wait:.28,n:-1};tool={k:'cut'};used.add('taglio');ui()}

// ---------- assaggio
let slices=0,eaten=new Set(),E0=new Float32Array(VV);
const reg=(x,z)=>D.shape.kind==='p'||['pagnotta','ciambella','rosetta'].includes(D.shape.id)?Math.floor(((Math.atan2(z,x)+TAU)%TAU)/TAU*slices)%slices:clamp(Math.floor((x-ext[0])/(ext[1]-ext[0])*slices),0,slices-1);
let ext=[-2,2];
const isAng=()=>D.shape.kind==='p'||['pagnotta','ciambella','rosetta'].includes(D.shape.id);
let slicing=null;
// la rotella (pizza) o il coltello seghettato (pane) percorrono davvero ogni taglio, e il taglio si apre al loro passaggio
function setSlices(n){stopMunch();slices=n;eaten=new Set();let a=9,b=-9,za=9,zb=-9,mr=0;for(let k=0;k<VV;k++)if(D.base[k]>0){const x=wx(k%V),z=wx(k/V|0);a=Math.min(a,x);b=Math.max(b,x);za=Math.min(za,z);zb=Math.max(zb,z);mr=Math.max(mr,Math.hypot(x,z))}ext=[a,b];const ang=isAng(),wheel=D.shape.kind==='p',st=[];
if(n&&ang)for(let j=0;j<n/2;j++)st.push({A:j/n*TAU+Math.PI,cx:0,cz:0,R:mr+.1,c:[]});if(n&&!ang)for(let j=1;j<n;j++)st.push({A:-Math.PI/2,cx:a+j/n*(b-a),cz:(za+zb)/2,R:(zb-za)/2+.1,c:[]});
for(let k=0;k<VV;k++){D.E[k]=D.base[k]>0?E0[k]:0;if(!n||D.base[k]<=0)continue;const x=wx(k%V),z=wx(k/V|0);for(const s of st){const c=Math.cos(s.A),w=Math.sin(s.A),d=Math.abs((z-s.cz)*c-(x-s.cx)*w);if(d<.034)s.c.push([k,.82*sst(.034,.012,d),((x-s.cx)*c+(z-s.cz)*w+s.R)/(2*s.R)])}}
st.forEach(s=>s.c.sort((p,q)=>p[2]-q[2]));slicing=n?{st,i:0,t:-.45,j:0,wheel}:null;redraw();tool={k:'eat'};ui();if(!n)say('Tocca il bordo per dare un morso!')}
const qT=new THREE.Quaternion(),qY=new THREE.Quaternion(),pT=V3();
function sliceStep(dt){const S=slicing;if(!S)return;const g=getTool(S.wheel?'_rotella':'_coltello'),s=S.st[S.i],L=S.wheel?.62:.72;const old=S.t;S.t+=dt/L;if(old<0&&S.t>=0)S.wheel?noise(2200,1.2,L*.9,.1,3400):noise(1500,2,.12,.13,900);
if(!S.wheel&&S.t>0&&Math.floor(S.t*5)!==Math.floor(old*5))noise(1300,2,.12,.12,2000);
const q=clamp(S.t),c=Math.cos(s.A),w=Math.sin(s.A),sc=D.sc,hop=S.t<0?Math.min(1,-S.t*2.4):0,top=D.u.uHm.value;
if(S.wheel){const d=lerp(-s.R,s.R,q);pT.set((s.cx+c*d)*sc,BY+.56+hop*.9,(s.cz+w*d)*sc);qT.setFromAxisAngle(UP,-s.A);qT.multiply(qY.setFromAxisAngle(nv.set(0,0,1),-.42));g.userData.w.rotation.z=-d/.58;while(S.j<s.c.length&&s.c[S.j][2]<=q){const[k,e]=s.c[S.j++];D.E[k]=Math.max(D.E[k],e)}}
else{const saw=Math.sin(q*TAU*2.5)*.45*(S.t>0?1:0);pT.set((s.cx+c*saw)*sc,BY+lerp(top+.03,0,sst(0,1,q))+hop*.9,(s.cz+w*saw)*sc);qT.setFromAxisAngle(UP,-s.A);for(const[k,e]of s.c)D.E[k]=Math.max(E0[k],D.E[k]>.8?D.E[k]:0,e*q)}
if(!S.on){S.on=1;g.position.copy(pT);g.position.y+=1.6;g.quaternion.copy(qT)}const k=S.t<0?1-Math.exp(-dt*14):1;g.position.lerp(pT,k);g.quaternion.slerp(qT,k);g.visible=true;if(S.t>=0)dirtyD=true;
if(S.t>=1){S.t=-.4;S.j=0;if(++S.i>=S.st.length){slicing=null;g.visible=false;redraw();say(guest?`${slices} fette: toccane una!`:'Ecco le fette! Scegli chi assaggia.')}}}

// ---------- mangiare: la mano prende, porta verso chi guarda, e i morsi lasciano il segno
const S=new THREE.Group(),SR=new THREE.Group(),sIn=new THREE.Group(),sG=doughGeo(),sMesh=new THREE.Mesh(sG,D.m),sUn=under(sG);S.add(SR);SR.add(sIn);sIn.add(sMesh,sUn);S.visible=false;scene.add(S);sMesh.castShadow=true;sMesh.receiveShadow=true;sMesh.frustumCulled=false;
const dUn=under(D.geo);dish.add(dUn);const SH=new Float32Array(VV),SE=new Float32Array(VV);
let munch=null;const CR=()=>['#'+D.u.uG.value.getHexString(),'#'+D.u.uI.value.getHexString()];
function stopMunch(){if(!munch)return;veil.visible=false;if(munch.k==='slice'){S.visible=false;munch.im.forEach(m=>{sIn.remove(m.m);m.m.dispose()})}hands.forEach(h=>{h.visible=false;h.removeFromParent()});dUn.visible=false;dish.position.set(0,BY,0);dish.quaternion.identity();munch=null}
const endMsg=()=>{const l=slices-eaten.size;say(l?`Gnam! ${l===1?'Resta':'Restano'} ${l} ${l===1?'pezzo':'pezzi'} su ${slices}`:'Finito! Che buono!')};
function eat(x,z){if(munch||slicing||chewT)return;if(!guest){say('Scegli prima chi mangia!');return}if(slices){const r=reg(x,z);if(!eaten.has(r))grabSlice(r);return}if(at(D.E,x,z)<=.5)grabAll(x,z)}
function grabSlice(r){const ang=isAng(),th=ang?(r+.5)/slices*TAU:Math.PI/2,ux=Math.cos(th),uz=Math.sin(th);let s0=9,s1=-9,hm=0,w0=9,w1=-9;
for(let k=0;k<VV;k++){const x=wx(k%V),z=wx(k/V|0),i=D.base[k]>0&&E0[k]<.5&&reg(x,z)===r;SH[k]=i?D.F[k]:OUT*2;SE[k]=i?0:1;if(i){const s=x*ux+z*uz,w=z*ux-x*uz;s0=Math.min(s0,s);s1=Math.max(s1,s);w0=Math.min(w0,w);w1=Math.max(w1,w);hm=Math.max(hm,D.F[k])}}
eaten.add(r);for(let k=0;k<VV;k++)if(D.base[k]>0&&reg(wx(k%V),wx(k/V|0))===r)D.E[k]=1;if(s1<s0){redraw();endMsg();return}
const m=(s0+s1)/2,wm=(w0+w1)/2,c=[ux*m-uz*wm,uz*m+ux*wm],py=hm/2,sc=D.sc,by={};
placeAll();for(const p of pieces)if(reg(p.x,p.z)===r&&p.i!==undefined)(by[p.t]??=[]).push(p);
const im=Object.entries(by).map(([t,ps])=>{const o=new THREE.InstancedMesh(TOP[t].g,TOP[t].m,ps.length);ps.forEach((p,i)=>{inst[t].getMatrixAt(p.i,M4);o.setMatrixAt(i,M4);inst[t].getColorAt(p.i,cc);o.setColorAt(i,cc)});o.castShadow=true;o.frustumCulled=false;sIn.add(o);return{m:o,s:ps.map(p=>p.x*ux+p.z*uz)}});
pieces=pieces.filter(p=>reg(p.x,p.z)!==r);fillGeo(sG,SH,SE);sMesh.scale.set(sc,1,sc);sUn.scale.set(sc,.001,sc);sUn.visible=true;sIn.position.set(-c[0]*sc,-py,-c[1]*sc);S.position.set(c[0]*sc,BY+py,c[1]*sc);S.quaternion.identity();SR.quaternion.identity();S.visible=true;
const h=hands[0];S.add(h);h.position.set(ux*((s1-m)*sc-.12),0,uz*((s1-m)*sc-.12));h.scale.set(1,clamp((ang?Math.min(py,.17):(w1-w0)/2)/.17,.75,1.9),1);
munch={k:'slice',gu:guest!=='io'?guest:null,t:0,n:0,ux,uz,s0,s1,c,py,th,ang,im,h,p0:S.position.clone(),sz:Math.max(s1-s0,w1-w0)*sc,roll:ang?0:(r===slices-1?-1.15:1.15)};redraw();ui()}
function biteSlice(i){const m=munch,last=i>=3,b=lerp(m.s0,m.s1,(i+1)/4);for(let k=0;k<VV;k++)if(SE[k]<1){const x=wx(k%V),z=wx(k/V|0),s=x*m.ux+z*m.uz,w=z*m.ux-x*m.uz;if(last||s<b+.09*Math.abs(Math.sin(w*5.5+i))-.05*Math.cos(w*2)){SE[k]=1;SH[k]=OUT*2}}fillGeo(sG,SH,SE);
for(const q of m.im){q.s.forEach((s,j)=>{if(last||s<b+.03)q.m.setMatrixAt(j,fm.makeScale(0,0,0))});q.m.instanceMatrix.needsUpdate=true}
S.updateMatrixWorld();emit(sIn.localToWorld(pv.set((m.c[0]+m.ux*(b-(m.s0+m.s1)/2))*D.sc,m.py*2,(m.c[1]+m.uz*(b-(m.s0+m.s1)/2))*D.sc)),14,CR(),{w:.18});snd.crunch()}
const eX=nv.clone().set(1,0,0),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),p1=V3(),vv=V3(),lerpA=(a,b,t)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return a+d*t};
function grabAll(x,z){const L=Math.hypot(x,z)||1e-3,dx=x/L,dz=z/L;let B=[x,z];for(let r=2.28;r>0;r-=.03)if(at(D.F,dx*r,dz*r)>.05&&at(D.E,dx*r,dz*r)<.5){B=[dx*(r-.08),dz*(r-.08)];break}
const side=sg=>{let b=.9;for(let k=0;k<VV;k++){const X=wx(k%V)*sg,Z=wx(k/V|0);if(Math.abs(Z)<.35&&D.base[k]>0&&D.E[k]<.5)b=Math.max(b,X)}return b*D.sc};const py=D.u.uHm.value*.42;
hands.forEach((h,i)=>{const sg=i?-1:1;dish.add(h);h.position.set(sg*(side(sg)-.1),py,.1);h.scale.set(1,clamp(py/.17,.75,1.9),sg)});munch={k:'all',t:0,B,done:0};dUn.scale.set(D.sc,.001,D.sc);dUn.visible=true;ui()}
function biteAll([x,z]){const r=.46,a0=rnd(3),w=(px,pz)=>{const dx=px-x,dz=pz-z,a=Math.atan2(dz,dx);return Math.hypot(dx,dz)-r*(1+.09*Math.abs(Math.sin(a*4.5+a0)))};stamp(x,z,.62,k=>{if(D.base[k]<=0)return;const e=sst(.035,-.02,w(wx(k%V),wx(k/V|0)));if(e>D.E[k])D.E[k]=E0[k]=e});pieces=pieces.filter(p=>w(p.x,p.z)>=.04);redraw();snd.crunch();dish.updateMatrixWorld();emit(dish.localToWorld(pv.set(x*D.sc,.3,z*D.sc)),16,CR(),{w:.2});
let q=0,n=0;for(let k=0;k<VV;k+=7)if(D.base[k]>0){n++;q+=D.E[k]>.5}say(q/n>.97?'Finito! Che buono!':['Gnam!','Croccante!','Che profumo!','Ancora un morso?'][Math.floor(rnd(4))])}
function munchStep(dt){const m=munch;if(!m)return;m.t+=dt;const t=m.t;
if(m.k==='slice'){const g=sst(0,.4,t),l=sst(.48,1.25,t),h=m.h,B=1.35,D1=.62,u=(t-B)/D1,i=Math.floor(u),f=u-i,dip=u>0&&u<4?Math.pow(Math.sin(Math.PI*f),2):0;if(u>0&&u<4&&f>.5&&m.n<=i){biteSlice(m.n);m.n++}
if(m.gu){const G=getGuest(m.gu),U=G.userData;U.mo.getWorldPosition(p1);const cut=(m.n/4)*(m.s1-m.s0)*D.sc,half=(m.s1-m.s0)/2*D.sc;p1.z+=half-cut+.42-dip*.4;p1.y+=-.12-(half-cut)*.5;q1.setFromAxisAngle(eX,.62).multiply(q2.setFromAxisAngle(UP,m.th-Math.PI/2));U.open=u>-.6&&u<4?(f<.5||u<0?.9*(u<0?sst(-.6,0,u):1):.1):0;if(u>0)U.ch=.9}
else{const f0=clamp(1-m.sz/3.6,.2,.56),far=f0+dip*.12;veil.visible=true;veil.material.opacity=.62*l*(1-sst(3.9,4.5,u));veil.position.copy(cam.position).sub(view.l).multiplyScalar(f0*.5).add(view.l);veil.quaternion.copy(cam.quaternion);p1.copy(cam.position).sub(view.l).multiplyScalar(far).add(view.l);p1.addScaledVector(vv.set(0,1,0).applyQuaternion(cam.quaternion),-dip*.18*(1-far)*2);
const de=.95;q1.copy(cam.quaternion).multiply(q2.setFromAxisAngle(eX,1.2+dip*.15)).multiply(q2.setFromAxisAngle(UP,m.th-de));
}
S.position.lerpVectors(m.p0,p1,l);S.position.y+=Math.sin(l*Math.PI)*.5;S.quaternion.identity().slerp(q1,l);SR.quaternion.setFromAxisAngle(vv.set(m.ux,0,m.uz),m.roll*l*-1*(m.uz>0?-1:1));
h.visible=true;const yaw=lerpA(1.15,m.th,l),out=u>=3.6?sst(3.6,4.5,u):0;q1.setFromAxisAngle(UP,-yaw);h.quaternion.copy(q1);const R0=(m.s1-(m.s0+m.s1)/2)*D.sc-.12,o=(1-g)*3.2+out*4;h.position.set(m.ux*R0+Math.cos(yaw)*o,(1-g)*1.3,m.uz*R0+Math.sin(yaw)*o);
if(g>=1&&!m.pk){m.pk=1;snd.squish()}if(u>4.5){const gu=m.gu;stopMunch();if(gu)chewT=1.1;else{served++;endMsg()}ui()}}
else{const g=sst(0,.32,t),l=sst(.34,.85,t)*(1-sst(1.5,2.05,t)),dip=Math.pow(Math.sin(Math.PI*clamp((t-.85)/.6)),2);if(t>1.15&&!m.done){m.done=1;biteAll(m.B)}
p1.copy(cam.position).sub(view.l).multiplyScalar(.13+dip*.1).add(view.l);dish.position.lerpVectors(vv.set(0,BY,0),p1,l);q1.copy(cam.quaternion).multiply(q2.setFromAxisAngle(eX,1.12));const T_=Math.atan2(m.B[1],m.B[0]);dish.quaternion.identity().slerp(q1,l*.8);dish.quaternion.multiply(q2.setFromAxisAngle(vv.set(-Math.sin(T_),0,Math.cos(T_)),-dip*.16));
const o=(1-g)*2.6+sst(2.05,2.4,t)*3.2;hands.forEach((h,i)=>{const sg=i?-1:1;h.visible=true;if(h.userData.x===undefined||m.x0===undefined)h.userData.x=h.position.x;const y=i?Math.PI-1:1;h.quaternion.setFromAxisAngle(UP,-y);h.position.x=h.userData.x+Math.cos(y)*o;h.position.z=.1+Math.sin(y)*o});m.x0=1;if(t>2.4){stopMunch();ui()}}}

// ---------- utensile in mano: riposa accanto al tagliere, si solleva quando si usa
const TL={k:null,x:0,z:0,on:0,d:V3(1,0,0)};const touchAt=(x,z)=>{const dx=x-TL.x,dz=z-TL.z,m=Math.hypot(dx,dz);if(m>.015&&TL.on>0)TL.d.lerp(vv.set(dx/m,0,dz/m),.35).normalize();TL.x=x;TL.z=z;TL.on=.22};
function toolStep(dt,now){const k=(phase==='work'||phase==='taste'&&step_===5)&&!trip&&!munch&&!slicing&&!stampA?tool.k==='sauce'?tool.id:tool.k==='cut'?'_lama':tool.k==='mani'?step_===1&&(!kneaded||tool.id!=='pigia'&&tool.id!=='stendi')?tt==='mani'?'_mano':null:tool.id==='stendi'?'_pin':null:null:null;
const [rx,rz]=cam.aspect>1.05?[-3.3,-.35]:[1.7,-3.25];if(TL.k!==k){if(TL.k)getTool(TL.k).visible=false;TL.k=k;if(k){const g=getTool(k);g.position.set(rx,2.2,rz);if(PROPS.includes(k)){propPose(k,g.position,g.quaternion);g.scale.setScalar(propScale(k))}g.quaternion.identity();g.visible=true}}
stream.visible=false;bowl.visible=!!k&&!!getTool(k).userData.brush;if(!k)return;const g=getTool(k),u=g.userData,s=SAUCE[k];
if(kneadA)TL.on=.22;const held=act&&!act.orbit&&ptr.size;if(held&&TL.on>0||auto)TL.on=.22;TL.on-=dt;const on=TL.on>0,sf=BY+Math.max(0,at(D.H,TL.x,TL.z)),X=TL.x*D.sc,Z=TL.z*D.sc;
if(on){const sh=u.powder?Math.sin(now*.045)*.1:0;pT.set(X+sh,sf+(u.brush?.02:u.blade?-.02:u.flat?1:u.powder?1.05:.62),Z);if(trace&&trace.wait>0)pT.y+=.35;if(u.hand)pT.y=sf+.2+(kneadA?Math.abs(kneadA.t-.35)*2.2-.35:0);if(u.pin)pT.y=BY+Math.max(at(D.H,TL.x,TL.z),at(D.H,TL.x+.4,TL.z),at(D.H,TL.x-.4,TL.z))+.2;if(u.flat)qT.identity();else if(u.hand)qT.setFromAxisAngle(UP,-.95).multiply(qY.setFromAxisAngle(nv.set(0,0,1),.42));else if(u.pin)qT.setFromUnitVectors(UP,vv.set(-TL.d.z,0,TL.d.x));else{vv.set(...u.dir);if(u.blade)vv.set(-TL.d.x*.75,.8,-TL.d.z*.75);if(u.brush){vv.x+=Math.sin(now*.02)*.25}vv.normalize();if(u.blade){pv.copy(TL.d).multiplyScalar(-1);const yx=vv.clone().negate(),xx=pv.clone().addScaledVector(yx,-pv.dot(yx)).normalize();qT.setFromRotationMatrix(M4.makeBasis(xx,yx,xx.clone().cross(yx)))}else qT.setFromUnitVectors(nv.set(0,-1,0),vv)}}
else if(PROPS.includes(k)&&step_===1){propPose(k,pT,qT)}
else if(u.brush){bowl.position.set(rx,0,rz);pT.set(rx+.1,.32,rz);qT.setFromUnitVectors(nv.set(0,-1,0),vv.set(.62,.75,-.1).normalize())}
else if(u.lie){pT.set(rx-(cam.aspect>1.05?0:.9),k==='_lama'?.1:.42,rz);qT.setFromUnitVectors(nv.set(0,-1,0),cam.aspect>1.05?vv.set(.12,0,-1).normalize():vv.set(1,0,-.12).normalize())}
else{pT.set(rx,u.flat?.2:u.h,rz);qT.identity()}
{const z=k[0]==='_'?on?(u.hand?.85:u.pin?.78:1):propScale(k):1;g.scale.setScalar(lerp(g.scale.x,z,1-Math.exp(-dt*12)))}const q=1-Math.exp(-dt*(on?20:9));g.position.lerp(pT,q);g.quaternion.slerp(qT,q);
if(on&&s&&Math.hypot(g.position.x-X,g.position.z-Z)<.45){if(u.powder){if(fr%2===0)emit(g.position,calm?1:4,['#ffffff','#fbf6ea'],{w:u.flat?.4:.24,v:.12,u0:-1.2,u:-.5,g:5,s:.022,t:.6})}
else if(u.st){const y=g.position.y-sf;stream.visible=y>.05;stream.material.color.set(s.c);const wv=1+Math.sin(now*.03)*.12;stream.position.set(X,sf-.01,Z);vv.set(g.position.x-X,y,g.position.z-Z);const L=vv.length();stream.quaternion.setFromUnitVectors(UP,vv.normalize());stream.scale.set(u.st*wv,L+.02,u.st*wv)}}}

// ---------- fasi: sei passi in ordine
let trip=null,kneadA=null,stampA=null,chewT=0;
const KN=6,noun=()=>kind==='p'?'pizza':'pane';
function stopTools(){slicing=null;trace=null;auto=null;kneadA=null;if(stampA){scene.remove(stampA.m);stampA=null}for(const k in built)built[k].visible=false;TL.k=null}
function reset(k){$('say').classList.remove('on');$('bub').hidden=true;stopMunch();stopTools();chewT=0;kind=k;pieces=[];undo=[];used=new Set();D.bake=0;D.size=1;slices=0;eaten=new Set();D.E.fill(0);E0.fill(0);D.load.fill(0);for(const q in D.L)D.L[q].clear();readCut();D.yeast=1;$('nm').value='';stamped=null;steamK=0;view.yaw=0;view.pitch=1;view.zoom=1;setShape(k==='b'?SHAPE.pagnotta:SHAPE.napo,0,ballBase(0));D.bub.fill(0);kn=0;kneaded=shaped=false;guest=null;menu=photo=null;served=0;phase='work';fcat=k;toStep(1)}
function toStep(n){step_=n;undo=[];act=null;view.tools=n===1;view.mode=n===4?'oven':n===6&&guest!=='io'?'serve':'work';$('bub').hidden=true;
if(n===1){tt=kneaded?'stampi':'mani';tool={k:'mani',id:'pigia'}}
if(n===2)tool={k:'sauce',id:'pomodoro'};
if(n===3)tool={k:'top',id:TOPS.find(t=>t.cat===cat).id};
if(n===5){pcat='dopo';tool={k:'top',id:'basilico'}}
if(n===6){tool={k:'eat'};if(!slices){photo=takePhoto();menu={bake:D.bake,has:new Set([...pieces.map(p=>p.t),...[...used].filter(i=>SAUCE[i])])};setSlices(6)}}ui()}
$('bNext').onclick=()=>{if(trip||trace||auto||stampA||slicing||munch||chewT)return;audio();
if(step_===1&&!kneaded){say('Prima lavora l\'impasto: premi la palla!');return}if(step_===1&&!shaped){tt='stampi';ui();say('Dagli una forma: prendi uno stampo!');return}
if(step_===3){bake();return}if(step_===4){out();return}if(step_===6){home();return}snd.ding();toStep(step_+1)};
$('bBack').onclick=()=>{if(trip||trace||auto||stampA||munch||slicing||chewT)return;snd.tap();if(step_===6){slices=0;eaten=new Set();D.E.set(E0);guest=null;redraw()}toStep(step_-1)};
function home(){reset('p');$('start').hidden=false;$('top').hidden=$('dock').hidden=true;view.mode='start';demo()}
// si lavora la palla: ogni pressione la schiaccia, torna su e diventa più liscia
function knead(x,z){if(kneadA)return;if(tt!=='mani'){tt='mani';ui()}const L=Math.hypot(x,z);if(L>1){x/=L;z/=L}TL.x=x;TL.z=z;TL.on=.3;kneadA={t:0,x,z}}
function kneadStep(dt){const K=kneadA;if(!K)return;K.t+=dt*1.7;if(K.t>.35&&!K.b){K.b=1;kn++;K.n=ballBase(kn/KN);snd.squish();emit(V3(K.x,BY+.6,K.z),6,['#fff'],{w:.4,v:.6,s:.02,t:.6});wobble=.5;ui()}
if(K.b){const a=1-sst(.35,1,K.t);D.base.set(K.n);stamp(K.x,K.z,.85,(k,g)=>{if(D.base[k]>0)D.base[k]*=1-.62*g*a});dirtyD=dirtyP=true}
if(K.t>=1){kneadA=null;if(kn>=KN){kneaded=true;tt='stampi';snd.ding();say('Impasto pronto! Ora prendi uno stampo dal tavolo.');ui()}}}
// lo stampo di metallo scende, preme e lascia la forma
function press(s){if(stampA)return;snap('shape');const arr=s.f(),m=new THREE.Mesh(cutterGeo(arr),steel2);m.castShadow=true;m.scale.set(D.size,1,D.size);scene.add(m);stampA={t:0,s,arr,m};snd.whoosh();ui()}
function stampStep(dt){const S_=stampA;if(!S_)return;S_.t+=dt;const t=S_.t;S_.m.position.y=BY+(t<.45?3.4*(1-sst(0,.45,t)):t<.75?0:3.6*sst(.75,1.25,t));if(t>.45&&!S_.d){S_.d=1;setShape(S_.s,1,S_.arr);cheeseMap();shaped=true;snd.squish();snd.plop(.3);emit(V3(0,BY+.2,0),30,['#fff'],{w:1.7,v:1,s:.025,t:.7,u:1.4});ui()}if(t>=1.25){scene.remove(S_.m);S_.m.geometry.dispose();stampA=null;ui()}}
function go(to){trip={t:0,to};peel.visible=true;snd.whoosh();ui()}
function bake(){D.E.fill(0);readLayer(D.L.S,3,D.load);const t=new Float32Array(VV);readLayer(D.L.C,3,t);for(let k=0;k<VV;k++)D.load[k]=Math.max(D.load[k],t[k]*.8);phase='bake';stopTools();toStep(4);go('in')}
function out(){view.mode='work';phase='out';go('out')}
$('bAgain').onclick=()=>{if(trip)return;stopTools();phase='bake';toStep(4);go('in')};
const verdict=b=>b<.3?'Impasto crudo':b<.62?'Quasi pronto':b<1.08?'Doratura perfetta':b<1.3?'Crosta scura':'Bruciato!';
function arrived(){peel.visible=false;const o=trip.to==='out';trip=null;if(o){phase='taste';steamK=1;snd.ding();toStep(5);say(D.bake<.3?'È ancora crudo: rimetti in forno!':D.bake<.62?'Chiaro e morbido!':D.bake<1.08?'Cottura perfetta! Che profumo.':D.bake<1.3?'Bello croccante!':'Ops, bruciato! Succede anche ai fornai.')}ui()}
$('goP').onclick=()=>{audio();start('p')};$('goB').onclick=()=>{audio();start('b')};
function start(k){$('start').hidden=true;$('top').hidden=$('dock').hidden=false;reset(k)}
$('bSnd').onclick=()=>{A.on=!A.on;audio();document.querySelector('#bSnd .wv').style.opacity=A.on?1:0;snd.tap()};
// ospiti
const HE='<svg viewBox="0 0 24 24"><path d="M12 21C3 14 2 9 4.500 6 7 3.200 10.500 4.300 12 7.200 13.500 4.300 17 3.200 19.500 6 22 9 21 14 12 21z"/></svg>';
function bubble(t,ids,h){const b=$('bub');b.innerHTML=(h?`<p class="hs" role="img" aria-label="${h} cuori su 5">${[1,2,3,4,5].map(i=>`<i class="${i<=h?'f':''}">${HE}</i>`).join('')}</p>`:'')+`<p>${t}</p>`+(ids.length?`<p class="is">${ids.map(i=>`<span ${icon(i)} title="${nameOf(i)}"></span>`).join('')}</p>`:'');b.hidden=false}
function invite(id){if(munch||chewT||slicing)return;guest=id;tool={k:'eat'};if(id==='io'){view.mode='work';$('bub').hidden=true;say('Tocca una fetta: la assaggi tu!');return}const g=getGuest(id),o=g.userData.o;mood(g,'idle');g.userData.sc=0;view.mode='serve';snd.plop(.1);tone(520,.12,.1,.15,700);tone(700,.16,.1,.3,880);bubble(`Ciao, sono ${o.name}! Adoro:`,o.like.slice(0,3));say('Tocca una fetta per dargliela')}
function react(){const g=getGuest(guest),o=g.userData.o,v=judge(o,menu);served++;mood(g,v.h>=4?'happy':v.h<=2?'yuck':'idle');bubble(v.t,v.i,v.h);if(v.h>=3){burst('heart',v.h*5);[660,880,1100,1320].slice(0,v.h-1).forEach((f,i)=>tone(f,.22,.12,i*.1))}else{burst('puff',7);tone(300,.3,.14,0,190);tone(210,.4,.14,.3,130)}
const l=slices-eaten.size;if(!l)setTimeout(()=>say('Finito tutto!'),1600);else if(recipe&&recipe.ok!==stamped&&recDone())setTimeout(()=>say(`Ricetta riuscita: ${recipe.name}!`),1600);ui()}
let sayT;function say(t){const e=$('say');e.textContent=t;e.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>e.classList.remove('on'),3400)}

// ---------- ricette
const RECS=[['Margherita',['pizza'],'pomodoro',['mozza',6],['basilico',4]],['Marinara',['pizza'],'pomodoro','olio',['origano',20]],['Capricciosa',['pizza'],'pomodoro',['mozza',5],['funghi',6],['cotto',3],['olivenere',6]],['Quattro formaggi',['pizza'],['mozza',4],['gorgo',4],['cheddar',2],['grana',6]],['Würstel e patatine',['pizza'],'pomodoro',['mozza',5],['wurstel',10],['patatine',12]],['Orsetto goloso',['orso'],'pomodoro',['filante',12],['occhi',2],['olivenere',2]],['Focaccia genovese',['focaccia'],'olio',['sale',20],['rosmarino',6]],['Pane del fornaio',['pagnotta'],'farina','taglio'],['Treccia dolce',['treccia'],'uovo',['mandorle',9],['uvetta',10]],['Ciambella di festa',['ciambella'],'rosa',['zuccherini',28]],['Riccio di bosco',['riccio'],['occhi',2],['mandorle',12]],['Torta di compleanno',['pagnotta'],'nocciola',['fragole',6],['candeline',5]]
].map(([name,sh,...it])=>({name,sh,it:it.map(i=>Array.isArray(i)?i:[i,0])}));
const thK=id=>TOP[id]?'t'+id:SHAPE[id]?'s'+id:'';
const thAt=k=>`data-th="${k}" style="background-image:${thumbs[k]||'none'}"`;
const recShape=r=>r.sh[0]==='pizza'?D.shape.kind==='p':D.shape.id===r.sh[0];
const cnt=id=>pieces.reduce((s,p)=>s+(p.t===id),0);
const icon=id=>id==='pizza'?thAt('snapo'):SAUCE[id]?thAt('c'+id):id==='taglio'?thAt('fbianca'):thAt(thK(id));
const nameOf=id=>id==='pizza'?'Una pizza':id==='taglio'?'Un taglio sulla crosta':(TOP[id]||SAUCE[id]||SHAPE[id]).name;
const recDone=()=>recOk;let recOk=false;
function recUI(){if(recipe&&step_<6)recOk=recShape(recipe)&&recipe.it.every(([i,n])=>n?cnt(i)>=n:used.has(i));if(step_===6){$('rec').hidden=true;return}$('rec').hidden=!recipe||phase==='start';if(!recipe)return;$('rec').innerHTML=`<b>${recipe.name}</b><ul><li class="${recShape(recipe)?'ok':''}" ${icon(recipe.sh[0])} title="${nameOf(recipe.sh[0])}"></li>${recipe.it.map(([i,n])=>{const c=n?cnt(i):0,ok=n?c>=n:used.has(i);return`<li class="${ok?'ok':''}" ${icon(i)} title="${nameOf(i)}">${n?`<span>${Math.min(c,n)}/${n}</span>`:''}</li>`}).join('')}</ul>`}
function dlg(t,h){$('dt').textContent=t;$('dl').innerHTML=h;$('dlg').showModal()}
$('dx').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('bRec').onclick=()=>{snd.tap();dlg('Ricette',`<button data-r="-1">Invento io<div class="r"><span ${thAt('sinventa')}></span></div></button>`+RECS.map((r,i)=>`<button data-r="${i}">${r.name}<div class="r">${[r.sh[0],...r.it.map(x=>x[0])].map(k=>`<span ${icon(k)} title="${nameOf(k)}"></span>`).join('')}</div></button>`).join(''));
$('dl').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{recipe=RECS[b.dataset.r]||null;$('dlg').close();if(recipe){fcat=recipe.sh[0]==='pizza'?'p':SHAPE[recipe.sh[0]].kind;say(`Prepara: ${recipe.name}`)}ui()})};

// ---------- vetrina, salvata in questo browser
const KEY='mani-in-pasta.vetrina';let shop=[];try{shop=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
function takePhoto(){const sc=new THREE.PerspectiveCamera(30,4/3,.1,60);sc.position.set(0,7.6,5.6);sc.lookAt(0,.2,.1);const src=shot(scene,sc,Math.min(640,cv.width),Math.min(480,Math.round(Math.min(640,cv.width)*.75)));const c=canvas(400,g=>g.drawImage(src,0,0,400,300),300);return c.toDataURL('image/jpeg',.82)}
$('bSave').onclick=()=>{const it={n:$('nm').value.trim()||D.shape.name,i:photo||takePhoto()};if(stamped!==null&&shop[stamped])shop[stamped]=it;else{shop.unshift(it);shop.length=Math.min(shop.length,24);stamped=0}let ok=true;try{localStorage.setItem(KEY,JSON.stringify(shop))}catch(e){ok=false}snd.ding();openShop();if(!ok)say('Resta in vetrina finché tieni aperto il gioco')};
function openShop(){dlg('La mia vetrina',shop.length?shop.map((s,i)=>`<div><img alt="" src="${/^data:image\/jpeg;base64,[\w+/=]+$/.test(s.i)?s.i:''}">${esc(s.n)}</div>`).join(''):'<div class="e">La vetrina è vuota. Cuoci qualcosa, dalle un nome e mettila qui.</div>')}
$('bShop').onclick=()=>{snd.tap();openShop()};

// ---------- pannello
const ic={tira:'<path d="M4 12h16M4 12l4-4M4 12l4 4M20 12l-4-4M20 12l-4 4"/>',metti:'<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>',gonfia:'<path d="M3 18c1-9 17-9 18 0zM12 8V3M9 5l3-3 3 3"/>',schiaccia:'<path d="M3 19h18M5 19c1-4 5-4 7-1 2-3 6-3 7 1M12 3v9M9 9l3 3 3-3"/>',togli:'<circle cx="12" cy="12" r="9"/><path d="M7 12h10"/>',liscia:'<path d="M3 9c3-4 6 4 9 0s6 4 9 0M3 17h18"/>',leva:'<path d="M5 5l14 14M19 5 5 19"/>',lama:'<path d="M4 20 18 4c3 4 0 9-5 12zM4 20l4-1"/>',croce:'<circle cx="12" cy="12" r="9"/><path d="M12 6v12M6 12h12"/>',righe:'<ellipse cx="12" cy="12" rx="10" ry="6"/><path d="M8 9l-2 6M13 9l-2 6M18 9l-2 6"/>',griglia:'<circle cx="12" cy="12" r="9"/><path d="M9 5v14M15 5v14M5 9h14M5 15h14"/>',spiga:'<path d="M12 21V4M12 9l4-3M12 9 8 6M12 14l4-3M12 14l-4-3M12 19l4-3M12 19l-4-3"/>',sole:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>',sorriso:'<circle cx="12" cy="12" r="9"/><path d="M9 8v2M15 8v2M8 14c2 3 6 3 8 0"/>',morso:'<path d="M20 9a9 9 0 1 1-6-6c-1 2 0 3 2 3 0 2 2 3 4 3z"/>'};
for(const n of[2,4,6,8])ic['s'+n]=`<circle cx="12" cy="12" r="9"/><path d="${Array.from({length:n},(_,i)=>{const a=i/n*TAU;return`M12 12l${(Math.cos(a)*9).toFixed(1)} ${(Math.sin(a)*9).toFixed(1)}`}).join('')}"/>`;
const btn=(d,name,im,on)=>`<button data-a="${d}" aria-pressed="${!!on}">${im}${name}</button>`;
const sv_=k=>`<span class="im"><svg viewBox="0 0 24 24">${ic[k]}</svg></span>`,th_=k=>`<span class="im" ${thAt(k)}></span>`;
ic.io='<circle cx="12" cy="8" r="4.500"/><path d="M3.500 21c1-6 16-6 17 0"/>';
const MANI=[['tira','Tira e allarga'],['metti','Metti pasta'],['togli','Togli pasta'],['gonfia','Gonfia'],['schiaccia','Premi col dito'],['liscia','Liscia']];
const STEPS=[['Impasto','<path d="M7 17 17 7M4.500 19.500 7 17M17 7l2.500-2.500"/><path d="M6 13l5 5 7-7-5-5z"/>'],['Salse','<path d="M10 3h4v4l2 3v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l2-3zM8 13h8"/>'],['Sopra','<path d="M4 12c0-10 16-10 16 0zM10 12v6a2 2 0 0 0 4 0v-6"/>'],['Forno','<path d="M12 21c-9-1-7-9-2-12 0 3 2 3 2 0 0-3-1-4-1-6 5 2 9 7 8 12-.500 4-3 6-7 6z"/>'],['Finitura','<path d="M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19 14 10"/>'],['Servi','<path d="M12 20C4 14 3 9 5 6.500 7.500 4 11 5 12 8c1-3 4.500-4 7-1.500C21 9 20 14 12 20z"/>']];
$('steps').innerHTML=STEPS.map(([n,d],i)=>`<li><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><b>${n}</b></li>`).join('');
// ingredienti e salse da aggiungere a crudo, dopo il forno
const POST={dopo:['basilico','rucola','crudo','cotto','bufala','ricotta','grana','ciliegino','tonno','gamberi','origano','peperoncino'],versa:['olio','pesto','miele','nocciola','pistacchio','marmellata','maionese','ketchup','bbq','velo','rosa','azzurra','gialla','verde','viola','bianca2'],festa:['fragole','banana','mirtilli','lamponi','zuccherini','gocce','marsh','noci','occhi','candeline']};
const TT=[['sacco','Farina'],['mani','Mani'],['pin','Mattarello'],['stampi','Stampi'],['lama','Lama']],PROPS=['_mano','_pin','_lama'];
$('tags').innerHTML=TT.map(([k,n])=>`<button data-tt="${k}"><b>${n}</b></button>`).join('');
$('tags').onclick=e=>{const b=e.target.closest('[data-tt]');if(!b||trace||auto||stampA||kneadA)return;audio();const k=b.dataset.tt;if(!kneaded&&k!=='sacco'&&k!=='mani'){snd.plop(-.2);say('Prima lavora l\'impasto: premi la palla!');return}snd.plop(.1);tt=k;tool=k==='lama'?{k:'cut'}:{k:'mani',id:k==='mani'&&kneaded?'tira':k==='pin'?'stendi':'pigia'};ui()};
const TX={sacco:['Scegli la farina','Il colore dell\'impasto cambia'],mani:['Usa le mani','Trascina sull\'impasto'],pin:['Stendi col mattarello','Trascina avanti e indietro'],stampi:['Scegli lo stampo','Taglia la forma che vuoi'],lama:['Incidi con la lama','I tagli si aprono in forno']};
let last='',fcat='p';
function ui(){const n=step_,bk=n===4,st=phase==='start';if(st)return;$('steps').querySelectorAll('li').forEach((l,i)=>{l.className=i+1<n?'ok':i+1===n?'on':'';i+1===n?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});
const T_=n===1?!kneaded&&tt==='mani'?['Lavora l\'impasto',`Premi la palla: ${kn} su ${KN}`]:TX[tt]:n===2?['Metti le salse','Prendi un barattolo e trascina']:n===3?['Metti gli ingredienti','Tocca per farli cadere']:bk?[trip?(phase==='out'?'Si sforna!':'In forno!'):verdict(D.bake),'Sforna quando è bello dorato']:n===5?['Tocco finale','Ingredienti da mettere dopo il forno']:[guest?guest==='io'?'Assaggi tu!':'Dai una fetta all\'ospite':'Chi assaggia?',guest?'Tocca una fetta':'Scegli un ospite'];
$('stT').textContent=T_[0];$('stH').textContent=T_[1];$('kbar').hidden=!(n===1&&!kneaded);$('kbar').firstElementChild.style.width=kn/KN*100+'%';
$('bBack').style.visibility=n===2||n===3||n===6?'':'hidden';$('bNext').textContent=n===3?'Inforna!':bk?'Sforna!':n===5?'Servi!':n===6?'Ricomincia':'Avanti';$('bNext').classList.toggle('off',n===1&&!(kneaded&&shaped));$('bNext').classList.toggle('pulse',n===1&&shaped&&kneaded||bk&&D.bake>.62||n===6&&slices&&eaten.size>=slices);$('bNext').classList.toggle('y',n===6);$('bNext').style.visibility=trip?'hidden':'';
$('bakeUI').hidden=!bk;$('work').hidden=bk;$('tags').hidden=n!==1;$('bUndo').hidden=bk||n===6||n===1&&!kneaded;$('bUndo').disabled=!undo.length;$('bRec').hidden=bk||n===6;$('nameUI').hidden=!(n===6&&served);$('bAgain').hidden=!(n===5&&D.bake<.62);
$('bAll').hidden=!(tool.k==='sauce'||tool.k==='top')||bk||tool.id==='occhi'||n===6;recUI();
for(const b of $('tags').children){const k=b.dataset.tt;b.setAttribute('aria-pressed',tt===k);b.classList.toggle('lock',!kneaded&&k!=='sacco'&&k!=='mani');b.classList.toggle('pulse',kneaded&&!shaped&&k==='stampi'&&tt!=='stampi')}
if(bk)return;let ch='',sh='';const tp=t=>btn('to '+t.id,t.name,th_('t'+t.id),tool.k==='top'&&tool.id===t.id),sa=s=>btn('sa '+s.id,s.name,th_('c'+s.id),tool.k==='sauce'&&tool.id===s.id),chip=(a,k,t,on)=>`<button data-a="${a} ${k}" aria-pressed="${on}">${t}</button>`;
if(n===1){if(tt==='sacco'){ch=`<i>Lievito</i>`+['Poco','Giusto','Tanto'].map((t,i)=>chip('ye',i,t,D.yeast===i)).join('')+(kneaded?`<i>Grandezza</i>`+[[.72,'Mini'],[1,'Normale'],[1.12,'Gigante']].map(([f,t])=>chip('sz',f,t,D.size===f)).join(''):'');sh=FLOURS.map(f=>btn('fl '+f.id,f.name,th_('f'+f.id),D.flour===f)).join('')}
if(tt==='mani'&&kneaded)sh=MANI.map(([k,t])=>btn('mani '+k,t,sv_(k),tool.id===k)).join('');
if(tt==='stampi'){ch=[['p','Pizze'],['b','Pani']].map(([k,t])=>chip('fc',k,t,fcat===k)).join('');sh=SHAPES.filter(s=>s.kind===fcat).map(s=>btn('sh '+s.id,s.name,th_('s'+s.id),shaped&&D.shape===s)).join('')+(fcat==='b'?btn('word','Una scritta',th_('slettera'),D.shape===SHAPE.lettera):'')}
if(tt==='lama')sh=btn('cut','Lama libera',sv_('lama'),tool.k==='cut')+[['croce','Croce'],['righe','Righe'],['griglia','Griglia'],['spiga','Spiga'],['sole','Sole'],['sorriso','Faccina']].map(([k,t])=>btn('pat '+k,t,sv_(k))).join('')}
if(n===2)sh=SAUCES.map(sa).join('');
if(n===3){ch=CATS.map(([k,t])=>chip('cat',k,t,cat===k)).join('');sh=btn('leva','Togli',sv_('leva'),tool.k==='leva')+TOPS.filter(t=>t.cat===cat&&!t.late).map(tp).join('')}
if(n===5){ch=[['dopo','Freschi'],['versa','Da versare'],['festa','Dolci e festa']].map(([k,t])=>chip('pc',k,t,pcat===k)).join('');sh=(pcat==='versa'?'':btn('leva','Togli',sv_('leva'),tool.k==='leva'))+POST[pcat].map(i=>TOP[i]&&pcat!=='versa'?tp(TOP[i]):sa(SAUCE[i])).join('')}
if(n===6){if(!eaten.size)ch='<i>Fette</i>'+[2,4,6,8].map(k=>chip('sl',k,k,slices===k)).join('');sh=GUESTS.map(g=>btn('gu '+g.id,g.name,th_('g'+g.id),guest===g.id)).join('')+btn('gu io','Io',sv_('io'),guest==='io')}
const key=n+tt+cat+fcat+pcat,keep=key===last?[$('shelf').scrollLeft,$('chips').scrollLeft]:[0,key[0]===last[0]?$('chips').scrollLeft:0];$('chips').hidden=!ch;$('shelf').hidden=!sh;$('chips').innerHTML=ch;$('shelf').innerHTML=sh;$('shelf').scrollLeft=keep[0];$('chips').scrollLeft=keep[1];last=key}
$('dock').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||trace||auto||trip||stampA||munch||chewT||kneadA)return;const[a,v]=b.dataset.a.split(' ');if(slicing&&a!=='sl')return;audio();if(a!=='sh')snd.tap();
({fc(){fcat=v},cat(){cat=v;tool={k:'top',id:TOPS.find(t=>t.cat===v&&!t.late).id}},pc(){pcat=v;tool=v==='versa'?{k:'sauce',id:'olio'}:{k:'top',id:POST[v][0]}},
fl(){D.flour=FLOURS.find(f=>f.id===v);setFlour(D.flour);wobble=.7;emit(V3(0,BY+.7,0),24,['#fff',D.flour.a],{w:.9,v:.8,s:.022,t:.7})},ye(){D.yeast=+v;wobble=.5;redraw()},sz(){resize(+v)},
sh(){press(SHAPE[v])},word(){wordUI()},mani(){tool={k:'mani',id:v}},cut(){tool={k:'cut'}},pat(){cutPat(v)},sa(){tool={k:'sauce',id:v}},to(){tool={k:'top',id:v}},leva(){tool={k:'leva'}},sl(){setSlices(+v)},gu(){invite(v)}})[a]?.();ui()});
// strumenti sul tavolo: posizione, etichette cliccabili e oggetti veri
const LAY={row:[[-2.35,-3.55],[-1.15,-3.5],[0,-3.6],[1.2,-3.5],[2.35,-3.55]],side:[[-3.95,-1.8],[-3.8,-.05],[-3.9,1.6],[3.85,-1.1],[3.85,1.1]]};let row_=true;
const propI=k=>TT.findIndex(t=>'_'+t[0]===(k==='_mano'?'_mani':k)),slot=i=>LAY[row_?'row':'side'][i],PS={_sacco:[.6,.7],_mano:[.68,.8],_pin:[.42,.52],_stampi:[.8,1],_lama:[.72,.95]},propScale=k=>PS[k][row_?0:1];
const EU=new THREE.Euler();let rk=1;function propPose(k,p,q){const[x0,z]=slot(propI(k)),x=x0*rk,s=propScale(k);p.set(x,k==='_mano'?.3*s:k==='_pin'?.27*s:k==='_lama'?.06:0,z);if(k==='_mano'){p.x-=.35*s;q.setFromEuler(EU.set(0,-.5,0))}else if(k==='_pin')q.setFromEuler(EU.set(1.5708,0,.5));else if(k==='_lama'){q.setFromUnitVectors(nv.set(0,-1,0),vv.set(.45,0,1).normalize());p.z-=.55*s;p.x-=.25*s}else q.identity()}
const tagV=V3();
function tableStep(dt,now){const on=phase==='work'&&step_===1;row_=on?rowLay():row_;rk=row_?clamp(view.p.distanceTo(view.l)*view.zoom*.344*eA()/2.95,1,1.55):1;const k=1-Math.exp(-dt*9);
for(const[key,o]of[['_sacco',PR.sacco],['_pin',PR.pin]]){const h=o.userData.h;if(on){propPose(key,pT,qT)}else{pT.set(h[0],h[1],h[2]);qT.setFromEuler(EU.set(h[3],h[4],h[5]))}const sel=on&&'_'+tt===key?.05*Math.abs(Math.sin(now*.005)):0;o.position.lerp(pT,k);o.quaternion.slerp(qT,k);o.scale.setScalar(lerp(o.scale.x,(on?propScale(key):1)*(1+sel),k));o.visible=!(TL.k===key)&&!(step_===6&&phase==='taste'&&key==='_pin'&&cam.aspect<1)}
for(const key of['_mano','_stampi','_lama']){const o=props3[key]||(props3[key]=(()=>{const g=SK[key]();scene.add(g);return g})());o.visible=on&&TL.k!==key&&!(key==='_stampi'&&stampA);if(o.visible){propPose(key,o.position,o.quaternion);o.scale.setScalar(propScale(key)*(key==='_stampi'&&tt==='stampi'?1+.06*Math.abs(Math.sin(now*.005)):1))}}
PR.pot.visible=!(on&&!row_)&&!(cam.aspect<1&&step_===1&&on);for(const t in PR)if(t[0]==='t')PR[t].visible=!on||false;
if(on)[...$('tags').children].forEach((b,i)=>{const[x,z]=slot(i);tagV.set(x*rk,.1,z).project(cam);b.style.transform=`translate(${((tagV.x+1)/2*innerWidth).toFixed(1)}px,${((1-tagV.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-50%)`});
if(view.mode==='serve'&&!$('bub').hidden&&innerWidth>=760&&!sideW){tagV.set(1.25,3.1,GZ).project(cam);$('bub').style.left=clamp((tagV.x+1)/2*innerWidth,0,innerWidth-330)+'px';$('bub').style.top=Math.max(84,(1-tagV.y)/2*innerHeight)+'px'}else{$('bub').style.left=$('bub').style.top=''}}
const props3={};
function wordUI(){dlg('Una scritta di pane','<form class="e" id="wf"><label for="wi">Scrivi una lettera o un nome corto</label><div id="nameUI" style="padding:12px 0 0"><input id="wi" maxlength="6" autocomplete="off"><button>Impasta</button></div></form>');$('wi').value=D.word;$('wi').select();$('wf').onsubmit=e=>{e.preventDefault();const t=$('wi').value.trim().toUpperCase();if(!t)return;D.word=t;$('dlg').close();press(SHAPE.lettera);ui()}}

// ---------- ciclo
let pt=performance.now(),slow=0,crk=0,fr=0,clk='';
function step(dt,now){fU.t.value=now/1000%1000;fr++;
for(let i=0;i<3&&jobs.length&&i<(phase==='start'?3:1);i++)jobs.shift()();
if(auto){for(let i=Math.ceil(auto.P.length/100);i>0&&auto.i<auto.P.length;i--){const p=auto.P[auto.i++];touchAt(p[0],p[1]);spread(auto.s,p[0],p[1],auto.s.k?.3:.24)}if(fr%6===0)auto.s.k?snd.grain():snd.spread();if(auto.i>=auto.P.length){auto=null;ui()}}
if(dirtyCut){dirtyCut=false;readCut();dirtyD=dirtyP=true}
if(falling){falling=false;for(const p of pieces)if(p.f>0||p.v>0){p.v-=9*dt;p.f+=p.v*dt;if(p.f<=0){p.f=0;if(p.v<-1.2){if(TOP[p.t].r>.05)snd.plop(TOP[p.t].r);p.v*=-.22;if(wobble<.25)wobble=.12+TOP[p.t].r*.3}else p.v=0}falling=true}dirtyP=true;if(!falling)recUI()}
sliceStep(dt);munchStep(dt);fxStep(dt);kneadStep(dt);stampStep(dt);rxStep(dt);guestStep(dt,now);if(chewT>0){getGuest(guest).userData.ch=.2;const o=Math.floor(chewT*3.5);chewT-=dt;if(Math.floor(chewT*3.5)!==o)noise(rnd(500,900),1,.08,.2);if(chewT<=0){chewT=0;react()}}
if(trace){const T0=trace;if((T0.wait-=dt)<=0){let n=Math.max(2,Math.round(dt*85));while(n--&&T0.i<T0.P.length){const p=T0.P[T0.i];if(p[3]!==T0.n){const f=T0.n<0;T0.n=p[3];snd.cut();if(!f){T0.wait=.12;TL.x=p[0];TL.z=p[1];break}}dab(D.L.K,p[0],p[1],p[2],'#0000ff',1,'lighten',0);touchAt(p[0],p[1]);T0.i++}dirtyCut=true;if(T0.i>=T0.P.length)trace=null}else{const p=T0.P[T0.i];if(p){TL.x=p[0];TL.z=p[1]}TL.on=.22}}
if(phase==='bake'&&!trip){const o=D.bake;D.bake=Math.min(1.62,D.bake+dt*(D.bake<.95?.072:.04));if(o<.62&&D.bake>=.62||o<1.1&&D.bake>=1.1){snd.ding();say(o<.62?'È bello dorato! Puoi sfornare.':'Attenzione, tra poco brucia!')}if(fr%2===0||fr<9)redraw()}
if(phase==='bake'&&(crk-=dt)<0){crk=rnd(.04,.3);snd.crackle()}
if(phase==='bake'||phase==='out'){$('ndl').style.left=clamp(D.bake/1.62)*100+'%';const m=D.shape.M*D.bake/.85,t=`${D.shape.T} gradi, ${m<5?`${Math.floor(m)} min ${Math.floor(m%1*60)} s`:`${Math.round(m)} minuti`}`;if(t!==clk){$('clock').textContent=clk=t;if(!trip)$('stT').textContent=verdict(D.bake)}if(!trip)$('bNext').classList.toggle('pulse',D.bake>.62)}
if(trip){trip.t+=dt/1.5;const q=sst(0,1,trip.t),k=trip.to==='in'?q:1-q;dish.position.set(0,lerp(BY,.05,k)+Math.sin(q*Math.PI)*.18,lerp(0,-8.3,k));peel.position.copy(dish.position);peel.position.y-=.002;if(trip.t>=1)arrived()}
if(dirtyD){refresh();dirtyD=false}if(dirtyP){placeAll();dirtyP=false}
if(wobble>.004&&!calm){wobble*=Math.exp(-dt*4.5);const s=Math.sin(now*.028)*wobble*.12;dish.scale.set(1+s*.35,1-s,1+s*.35)}else dish.scale.set(1,1,1);
const fl=.85+.15*Math.sin(now*.011)*Math.sin(now*.017+1)+rnd(-.05,.05),ov=clamp(-dish.position.z/8);fire.intensity=lerp(38,95,ov)*fl;lamp.intensity=ov*34;
sun.intensity=lerp(2.3,.5,ov);scene.environmentIntensity=1;hemi.intensity=lerp(.35,.4,ov);
for(const s of steam){const u=s.userData,o=(now*.00016+u.o)%1;s.position.set(u.x+Math.sin(o*6+u.o*9)*.2,BY+.4+o*2,u.z);s.scale.setScalar(.9+o*1.5);s.material.opacity=(steamK*.42+(phase==='start'?.25:0))*Math.sin(o*Math.PI);s.visible=s.material.opacity>.01}if(steamK>.12)steamK-=dt*.035;
if(phase==='start'&&!calm)D.mesh.parent.rotation.y=Math.sin(now*.00025)*.5;else if(!munch)dish.rotation.set(0,0,0);
frameCam(calm&&!trip,dt);if(phase!=='start')cam.updateMatrixWorld();toolStep(dt,now);tableStep(dt,now);R.render(scene,cam)}
let stop=false;
function loop(now){if(stop)return;const dt=Math.min(.05,(now-pt)/1000);if(now-pt>34&&!jobs.length&&!document.hidden)slow++;else slow=Math.max(0,slow-.5);pt=now;if(slow>45&&(size.q||2)>1){size.q=(size.q||2)-.5;slow=0;size()}step(dt,now);requestAnimationFrame(loop)}
addEventListener('resize',size);

// ---------- avvio: una margherita già cotta fa da copertina; se la pagina si aggiorna si riprende da dove eri
function demo(){setFlour(D.flour);setShape(SHAPE.napo);for(let r=0;r<1.5;r+=.17)for(let a=0;a<TAU;a+=.17/Math.max(r,.1))spread(SAUCE.pomodoro,Math.cos(a)*r,Math.sin(a)*r,.24);refresh();phase='work';const pl=(id,n,R0,o)=>{for(let i=0;i<n;i++){const a=i/n*TAU+o,r=R0*(i%2?1:.55);drop(TOP[id],Math.cos(a)*r,Math.sin(a)*r,1)}};pl('mozza',11,1.3,.2);pl('pomo',5,1.15,.7);cheeseMap();readLayer(D.L.S,3,D.load);D.bake=.93;refresh();phase='taste';pl('basilico',7,1.05,.4);pieces.forEach(p=>{p.f=0});phase='start';TL.k=null;redraw()}
function boot(d){size();const s=d&&d.b;if(s){const im=k=>new Promise(r=>{const i=new Image;i.onload=()=>{put(D.L[k],i);r()};i.onerror=r;i.src=d.L[k]});start(d.sh.kind);kneaded=shaped=true;kn=KN;D.shape=SHAPE[d.sh.id]||SHAPE.napo;D.word=d.w;D.base.set(d.b.map(v=>v/1000));mkBubbles();D.flour=FLOURS[d.fl];setFlour(D.flour);D.yeast=d.y;D.size=d.sz;D.u.uLe.value=D.shape.le;pieces=d.p;used=new Set(d.us);recipe=RECS[d.r]||null;Promise.all(['S','P','K'].map(im)).then(()=>{readCut();cheeseMap();redraw();toStep(d.st||3)})}else demo();
$('wait').hidden=true;$('go').hidden=false;requestAnimationFrame(t=>{pt=t;loop(t)})}
const H0=window.claude&&window.claude.hot;
H0?.snapshot?.(()=>phase==='work'&&kneaded?{st:step_,b:Array.from(D.base,v=>Math.round(v*1000)),sh:{id:D.shape.id,kind:D.shape.kind},w:D.word,fl:FLOURS.indexOf(D.flour),y:D.yeast,sz:D.size,p:pieces.map(p=>({...p,f:0,v:0})),us:[...used],r:RECS.indexOf(recipe),L:Object.fromEntries(['S','P','K'].map(k=>[k,D.L[k].c.toDataURL()]))}:{});
const begin=()=>H0?.ready?H0.ready(boot):boot(H0?.data);
(document.fonts?Promise.race([document.fonts.load('800 40px Grandstander'),new Promise(r=>setTimeout(r,1500))]):Promise.resolve()).catch(()=>{}).then(begin);
