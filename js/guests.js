// Gli ospiti: pupazzi 3D con gusti diversi. Assaggiano, masticano e reagiscono.
const GUESTS=[
{id:'orsa',name:'Bruna',c:'#8a5a36',b:'#e2bd8c',ear:'round',bib:'#ffcf3a',like:['miele','noci','mirtilli','mozza','nocciola'],no:['peperoncino','cipolla']},
{id:'gatto',name:'Micio',c:'#8d95a3',b:'#f3f1ec',ear:'cat',bib:'#d92e1c',stripe:'#5d6573',like:['tonno','gamberi','acciughe','filante','salame'],no:['oliveverdi','cipolla']},
{id:'coniglia',name:'Lilla',c:'#f3ece6',b:'#ffffff',ear:'long',bib:'#a77be0',like:['rucola','basilico','zucchine','mais','fragole'],no:['salamino','acciughe']},
{id:'volpe',name:'Fiamma',c:'#de6a24',b:'#fff3e4',ear:'cat',bib:'#1c4fb4',tail:1,like:['crudo','funghi','grana','uovo','cotto'],no:['broccoli','marsh']},
{id:'drago',name:'Zenzero',c:'#2f9e93',b:'#ffe3a0',ear:'horn',bib:'#ff8a1c',spike:'#ffb52e',hot:1,like:['peperoncino','salamino','bbq','peperoni','cheddar'],no:['maionese','ricotta']},
{id:'rana',name:'Rita',c:'#6fb53a',b:'#eaf3b8',ear:'frog',bib:'#ff8fc0',like:['pesto','olivenere','ciliegino','piselli','zuccherini'],no:['gorgo','acciughe']}];
const fur=(c,r=.9)=>std({color:c,roughness:r,envMapIntensity:.7});
function mkGuest(o){const g=new THREE.Group(),H=new THREE.Group(),m=fur(o.c),b=fur(o.b),dk=std({color:'#1b1620',roughness:.12}),W_=std({color:'#ffffff',roughness:.2});
const E=(p,r,mt,x,y,z,sx=1,sy=1,sz=1,rz=0,rx=0)=>{const q=ms(new THREE.SphereGeometry(r,28,20),mt,x,y,z);q.scale.set(sx,sy,sz);q.rotation.set(rx,0,rz);q.castShadow=q.receiveShadow=true;p.add(q);return q};
const tb=(p,pts,r,mt)=>{const q=ms(tube(pts,r,18,8),mt);q.castShadow=true;p.add(q);return q};
E(g,.9,m,0,.88,0,1,1.05,.86);E(g,.68,b,0,.86,.27,.95,1.05,.8);for(const s of[-1,1]){E(g,.34,m,s*.55,.24,.72,.85,.72,1.3);E(g,.2,b,s*.55,.26,1.08,.9,.85,.5);E(g,.24,m,s*.83,1.12,.36,.8,1.7,.8,s*.55,-.75)}
if(o.tail){const t=tb(g,[[.4,.4,-.5],[1.1,.35,-.6],[1.5,.95,-.55],[1.35,1.6,-.5]],.24,m);E(g,.27,b,1.33,1.68,-.5,1,1.3,1)}
if(o.spike){const k=std({color:o.spike,roughness:.5});for(let i=0;i<4;i++){const q=ms(new THREE.ConeGeometry(.16-.02*i,.36,8),k,0,.85-i*.3,-.35-i*.24);q.position.set(0,.93-i*.26,-.2-i*.24);q.rotation.x=-.5-i*.45;H.add(q)}tb(g,[[.3,.3,-.5],[1.1,.2,-.4],[1.6,.4,.1],[1.7,.75,.3]],.15,m)}
H.position.y=1.62;g.add(H);const fr=o.ear==='frog';E(H,.98,m,0,.72,0,1.1,fr?.8:.92,.9);
if(o.ear==='round')for(const s of[-1,1]){E(H,.32,m,s*.78,1.4,-.05,1,1,.6);E(H,.2,b,s*.78,1.4,.1,1,1,.5)}
if(o.ear==='cat')for(const s of[-1,1]){const e=new THREE.ConeGeometry(.36,.72,20).scale(1,1,.5),q=ms(e,m,s*.62,1.56,-.02);q.rotation.z=-s*.3;q.castShadow=true;H.add(q);const i=ms(new THREE.ConeGeometry(.22,.48,18).scale(1,1,.4),b,s*.61,1.5,.1);i.rotation.z=-s*.3;H.add(i)}
if(o.ear==='long')for(const s of[-1,1]){E(H,.27,m,s*.36,1.98,-.08,.85,2.5,.5,-s*.16);E(H,.17,fur('#f6b3c0'),s*.37,1.96,.03,.8,2.7,.4,-s*.16)}
if(o.ear==='horn')for(const s of[-1,1]){const q=tb(H,[[s*.45,1.35,0],[s*.62,1.62,-.05],[s*.6,1.85,-.12]],.11,std({color:'#fff0c8',roughness:.5}));E(H,.24,m,s*.98,1.05,-.05,1.4,.65,.3,s*.5)}
if(o.stripe){const k=fur(o.stripe);for(const x of[-.2,0,.2])E(H,.09,k,x,1.52-Math.abs(x)*.35,.42-Math.abs(x)*.2,.55,2.2,.5,0,-.7)}
// occhi
const eo=new THREE.Group(),eh=new THREE.Group(),ey=new THREE.Group();H.add(eo,eh,ey);const ex=fr?.5:.38,yy=fr?1.42:.92,zz=fr?.34:.77;for(const s of[-1,1]){if(fr)E(H,.36,m,s*ex,1.36,.06);E(eo,.2,W_,s*ex,yy,zz,1,1.15,.5);E(eo,.135,dk,s*ex*.95,yy-.01,zz+.07,1,1.12,.5);E(eo,.045,W_,s*ex*.95+.05,yy+.07,zz+.14);
tb(eh,[[s*ex-.16,yy-.06,zz+.08],[s*ex,yy+.1,zz+.12],[s*ex+.16,yy-.06,zz+.08]],.035,dk);tb(ey,[[s*ex-s*.15,yy-.03,zz+.12],[s*ex+s*.05,yy+.02,zz+.12],[s*ex-s*.15,yy+.1,zz+.12]].map(p=>[p[0]*1,p[1],p[2]]),.032,dk);E(H,.15,std({color:'#ff8f86',roughness:1,transparent:true,opacity:.6}),s*.72,.56,.6,1,.7,.35)}
// muso
if(!fr){E(H,.4,b,0,.46,.72,1.2,.78,.7);E(H,.12,dk,0,.66,1.0,1.25,.8,.6)}
const mo=new THREE.Group();mo.position.set(0,fr?.42:.36,fr?.84:.93);H.add(mo);const w=fr?.42:.2,hole=E(mo,.2,std({color:'#5b1320',roughness:.6}),0,-.02,0,fr?1.7:1.05,1,.45),ton=E(mo,.12,std({color:'#f2707c',roughness:.4}),0,-.12,.06,fr?1.5:1,.7,.5);
const sm=tb(mo,[[-w,.06,-.04],[-w*.5,-.06,.05],[0,-.02+(fr?-.07:.03),.08],[w*.5,-.06,.05],[w,.06,-.04]],.026,dk),fr_=tb(mo,[[-w*.8,-.1,0],[0,.03,.09],[w*.8,-.1,0]],.028,dk);
// tovagliolo
const bi=ms(warp(new THREE.CylinderGeometry(.5,.78,.62,30,4,true,-1.15,2.3),v=>{v.z*=.92;v.y+=.0}),std({color:o.bib,roughness:.9,side:THREE.DoubleSide}),0,1.28,.12);bi.castShadow=true;g.add(bi);
g.userData={H,eo,eh,ey,mo,hole,ton,sm,fr:fr_,o,ch:0,open:0,ex:'idle',jt:0};mood(g,'idle');g.visible=false;return g}
function mood(g,x){const u=g.userData;u.ex=x;u.eo.visible=x==='idle';u.eh.visible=x==='happy';u.ey.visible=x==='yuck';u.jt=0}
const gBuilt={},getGuest=id=>gBuilt[id]||(scene.add(gBuilt[id]=mkGuest(GUESTS.find(q=>q.id===id))),gBuilt[id]);
const GZ=-3.5;
function guestStep(dt,now){for(const id in gBuilt){const g=gBuilt[id],u=g.userData,on=id===guest&&view.mode==='serve';u.sc=lerp(u.sc||0,on?1:0,1-Math.exp(-dt*8));u.jt+=dt;g.visible=u.sc>.02;if(!g.visible)continue;
const br=calm?0:Math.sin(now*.0028),hp=u.ex==='happy'&&!calm?Math.abs(Math.sin(u.jt*7))*Math.max(0,1-u.jt/2.6):0;g.position.set(0,hp*.4,GZ);g.scale.set(u.sc*(1+hp*-.04),u.sc*(1+br*.012+hp*.06),u.sc);
u.ch=Math.max(0,u.ch-dt);const chew=u.ch>0&&u.open<.1?Math.abs(Math.sin(now*.014)):0;
const o=clamp(u.open+chew*.25+(u.ex==='happy'?.55:0)+(u.ex==='yuck'?.35:0));u.hole.visible=o>.06;u.hole.scale.y=.12+o*1.1;u.hole.position.y=-.02-o*.1;u.ton.visible=u.ex!=='idle';u.ton.position.y=u.ex==='yuck'?-.24:-.15;u.ton.scale.y=u.ex==='yuck'?1.4:.6;u.sm.visible=o<=.06||u.ex==='happy';u.fr.visible=u.ex==='yuck';if(u.ex==='yuck')u.sm.visible=false;
u.H.rotation.set(.12+chew*.07-u.open*.16+(calm?0:br*.02),u.ex==='yuck'&&!calm?Math.sin(u.jt*11)*.32*Math.max(0,1-u.jt/1.5):Math.sin(now*.0007)*.08,u.ex==='happy'&&!calm?Math.sin(u.jt*5)*.1:0);
const bl=u.ex==='idle'&&(now%3700)<130?.1:1;u.eo.children.forEach(e=>{e.scale.y=(e.userData.y??=e.scale.y)*bl})}}
// cuoricini, stelle e nuvolette
const RT=(f)=>ctex(128,128,(g,s)=>{g.translate(64,64);f(g)});
const RX={heart:RT(g=>{g.fillStyle='#fff';heart(g,52);g.fillStyle='#e8283c';heart(g,43);g.fillStyle='#ffffff88';g.beginPath();g.ellipse(-19,-20,8,12,.6,0,TAU);g.fill()}),puff:RT(g=>{g.fillStyle='#7f9a4a';for(const[x,y,r]of[[-22,8,24],[18,12,26],[0,-14,28]]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}})};
const rx=Array.from({length:26},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({transparent:true,depthWrite:false,toneMapped:false}));s.visible=false;scene.add(s);return s});
function burst(k,n){rx.forEach((s,i)=>{if(i>=n)return;s.material.map=RX[k];s.material.needsUpdate=true;s.userData={t:-i*.09,x:rnd(-1.5,1.5),w:rnd(6),z:rnd(.32,.62)}})}
function rxStep(dt){for(const s of rx){const u=s.userData;if(u.t===undefined)continue;u.t+=dt;s.visible=u.t>0&&u.t<2.2;if(u.t>2.2){u.t=undefined;continue}if(!s.visible)continue;s.position.set(u.x+Math.sin(u.t*3+u.w)*.2,1.7+u.t*1.25,GZ+1.2);const k=u.z*sst(0,.25,u.t);s.scale.set(k,k,1);s.material.opacity=1-sst(1.5,2.2,u.t)}}
// giudizio: cottura, gusti dell'ospite, condimento
function judge(g,M){const b=M.bake,L=g.like.filter(i=>M.has.has(i)),N=g.no.filter(i=>M.has.has(i));
if(b<.3)return{h:1,t:'Brr, dentro è ancora crudo!',i:[]};if(b>1.3&&!g.hot)return{h:1,t:'Coff coff, è bruciato!',i:[]};
let h=3+(b>=.62&&b<=1.12||g.hot&&b>1?1:0)+Math.min(2,L.length)-Math.min(2,N.length)*1.5-(M.has.size?0:1);h=clamp(Math.round(h),1,5);
if(N.length&&h<4)return{h,t:h<3?'Uffa, questo non mi piace:':'Buono, ma senza questo è meglio:',i:N.slice(0,2)};if(L.length)return{h,t:h===5?'Buonissimo! Adoro questo:':'Buono! Mi piace questo:',i:L.slice(0,3)};
return{h,t:h>=4?'Buono! La prossima volta aggiungi:':b<.62?'Un po\' più di forno! E mettici:':'Mmm, ci metterei anche:',i:g.like.slice(0,2)}}
for(const o of GUESTS)jobs.push(()=>{const g=mkGuest(o);g.visible=true;g.userData.hole.visible=g.userData.ton.visible=g.userData.fr.visible=false;const q=new THREE.Group();q.add(g);thumb('g'+o.id,q,o.ear==='long'?8.4:7.2,o.ear==='long'?2.6:2.35,.12)});
