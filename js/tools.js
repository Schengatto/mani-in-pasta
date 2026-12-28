// Utensili e mani: contenitori delle salse, lama, rotella, coltello, briciole, guanti da pizzaiolo.
// Ogni utensile ha l'origine sulla punta (o bocca) e il corpo verso -y, cioè è in piedi con la bocca in alto.
const plastic=(c,r=.35)=>std({color:c,roughness:r}),steel=std({color:'#dfe4ea',roughness:.22,metalness:.9,envMapIntensity:1.3}),woodM=std({map:wood,roughness:.6});
const glass=(c='#eaf6ff',o=.13)=>std({color:c,roughness:.05,transparent:true,opacity:o,depthWrite:false,envMapIntensity:1.6,side:THREE.DoubleSide});
const grp=(o,...l)=>{const g=new THREE.Group();l.forEach(m=>{if(m.material){m.castShadow=!m.material.transparent;m.receiveShadow=true}g.add(m)});g.userData=o;return g};
const ms=(g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o};
const L_=(pts,m,n=30)=>ms(lathe(pts.map(p=>[Math.max(p[0],.0001),p[1]]),n),m);
function labelTex(t,bg,fg,ac){return ctex(1024,200,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=ac;g.fillRect(0,0,w,20);g.fillRect(0,h-20,w,20);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';for(const x of[0,w*.5,w]){let s=82;do g.font=`800 ${s}px Grandstander,"Trebuchet MS",sans-serif`;while(g.measureText(t).width>w*.43&&(s-=4)>20);g.fillText(t,x,h*.54)}})}
const band=(t,r,h,y,bg,fg,ac)=>ms(new THREE.CylinderGeometry(r,r,h,32,1,true),std({map:labelTex(t,bg,fg,ac),roughness:.6}),0,y,0);
// barattolo di vetro: si vede la salsa dentro
function jar(t,c,{r=.44,h=1.1,n=.34,seg=32,bg='#fffdf4',fg='#0f2a5c',tint,rib}={}){const P=[[0,-h],[r*.93,-h],[r,-h+.06]];if(rib)for(let i=0;i<4;i++){const y=-h+.1+i*(h-.4)/4;P.push([r*1.03,y+.06],[r*.95,y+(h-.4)/4-.02])}P.push([r,-.3],[n,-.14],[n,-.02],[n+.03,0],[n-.02,0]);
return grp({h,dir:[.82,.5,-.3],st:.055},L_(P.map(([a,b])=>[a*.93,Math.min(b*.97,-.16)]).concat([[0,-.16]]),plastic(c,.25),seg),L_(P,glass(tint),seg),band(t,r*(rib?1.06:1.012),h*.42,-h*.58,bg,fg,c),ms(new THREE.TorusGeometry(n+.015,.022,8,28).rotateX(1.5708),glass('#ffffff',.55),0,-.08))}
function squeeze(t,c,cap,{r=.34,h=1.3,flat=1,bg='#fff',fg='#0f2a5c'}={}){const b=L_([[0,-h],[r*.94,-h],[r,-h+.06],[r*.96,-h*.6],[r,-.42],[r*.7,-.32]],plastic(c,.3)),k=L_([[r*.74,-.35],[r*.72,-.24],[.09,-.17],[.035,0],[0,0]],plastic(cap,.35)),l=band(t,r*1.012,h*.4,-h*.58,bg,fg,cap);const g=grp({h,dir:[.42,.86,-.28],st:.035},b,k,l);g.children.forEach(m=>m.scale.z=flat);return g}
function piping(c){return grp({h:.36,lie:1,dir:[.45,.85,-.28],st:.05},L_([[.03,0],[.05,-.02],[.11,-.24]],steel,8),L_([[.1,-.2],[.2,-.5],[.42,-1.1],[.4,-1.3],[.12,-1.48]],plastic(c,.5),22),L_([[.1,-1.46],[.13,-1.52],[.3,-1.85],[.2,-1.9]],std({color:'#fffdf6',roughness:.8,side:THREE.DoubleSide}),9),ms(new THREE.TorusGeometry(.125,.03,8,18).rotateX(1.5708),plastic('#1c4fb4'),0,-1.48))}
const SK={
pomodoro:s=>jar('Pomodoro',s.c,{r:.42,h:1.55,n:.2}),
pesto:s=>jar('Pesto',s.c,{r:.44,h:.85,n:.38,bg:'#e9f3cf'}),
bianca:s=>{const m=steel.clone();m.side=THREE.DoubleSide;return grp({h:.52,dir:[.72,.62,-.3],st:.07,off:[.5,0,0]},L_([[0,-.52],[.52,-.52],[.58,-.46],[.6,0],[.63,.01]],m).translateX(.58),L_([[.57,-.16],[0,-.16]],plastic(s.c)).translateX(.58),ms(new THREE.CapsuleGeometry(.065,1.1,6,12).rotateZ(1.5708),plastic('#1d1f26'),1.85,-.1,0))},
olio:s=>grp({h:1.5,dir:[.75,.58,-.3],st:.022},L_([[0,-1.5],[.33,-1.5],[.36,-1.44],[.36,-.75],[.1,-.42],[.08,-.2],[0,-.2]],std({color:'#8a8a12',roughness:.08,transparent:true,opacity:.9,envMapIntensity:1.6})),band('Olio',.367,.42,-1.1,'#fffdf4','#0f2a5c','#c9a21a'),L_([[.09,-.24],[.09,-.14],[.03,0],[.02,0]],steel)),
ketchup:s=>squeeze('Ketchup','#c8170f','#ffffff',{bg:'#fff'}),
maionese:s=>squeeze('Maionese','#fff4c4','#1c4fb4',{r:.4,h:1.15,flat:.62}),
bbq:s=>squeeze('Barbecue','#4a1a0e','#e07a18',{r:.4,h:1.4,flat:.72,bg:'#ffcf3a'}),
zuccacrema:s=>{const g=jar('Zucca',s.c,{r:.5,h:.8,n:.4,bg:'#fff1d8'});return g},
nocciola:s=>jar('Nocciole',s.c,{r:.5,h:1.05,n:.44,bg:'#ffffff'}),
pistacchio:s=>jar('Pistacchio',s.c,{r:.38,h:.8,n:.33,bg:'#f2f7da'}),
marmellata:s=>jar('Fragole',s.c,{r:.44,h:.9,n:.36,seg:8,bg:'#ffe3e6'}),
miele:s=>jar('Miele',s.c,{r:.5,h:.95,n:.36,rib:1,bg:'#fff3c4'}),
uovo:s=>grp({brush:1,h:.05,dir:[.62,.72,-.32],bowl:s.c},L_([[.12,0],[.2,-.12],[.17,-.42]],std({color:'#e8d3a0',roughness:.95}),14),L_([[.17,-.4],[.18,-.44],[.17,-.62],[.13,-.64]],steel),L_([[.13,-.62],[.1,-.9],[.085,-1.7],[.11,-1.95],[0,-2]],woodM)),
farina:s=>grp({h:1,powder:1,dir:[.3,.93,-.22]},L_([[0,-1],[.36,-1],[.38,-.96],[.38,-.12]],plastic('#1c4fb4',.3)),L_([[.4,-.16],[.4,-.04],[.32,0],[0,.02]],steel),band('Farina',.386,.44,-.58,'#fffdf4','#0f2a5c','#ffcf3a')),
velo:s=>{const net=ctex(256,256,(g,w)=>{g.fillStyle='#aeb6c0';g.fillRect(0,0,w,w);g.fillStyle='#f5f6f8';for(let i=0;i<32;i++)for(let j=0;j<32;j++)g.fillRect(i*8+2,j*8+2,5,5)});return grp({h:.1,powder:1,flat:1,dir:[0,-1,0]},L_([[0,-.2],[.25,-.17],[.5,.04],[.55,.15]],std({map:net,roughness:.6,side:THREE.DoubleSide})),L_([[.44,0],[0,.02]],std({color:'#fff',roughness:1})).translateY(.02),ms(new THREE.TorusGeometry(.56,.035,8,36).rotateX(1.5708),steel,0,.15),ms(new THREE.CapsuleGeometry(.05,1.1,6,10).rotateZ(1.5708),woodM,1.15,.15,0))}
};
for(const k of['rosa','azzurra','gialla','verde','viola','bianca2'])SK[k]=s=>piping(s.c);
// lama del fornaio, rotella e coltello seghettato
SK._lama=()=>{const b=new THREE.Shape();b.moveTo(-.02,0);b.lineTo(.2,-.1);b.lineTo(.2,-.52);b.lineTo(-.02,-.6);b.closePath();return grp({h:.05,lie:1,blade:1,dir:[.5,.8,-.2]},ms(new THREE.ExtrudeGeometry(b,{depth:.016,bevelEnabled:false}).translate(0,0,-.008),steel),L_([[.045,-.4],[.05,-.6],[.09,-.75],[.1,-1.5],[.07,-1.75],[0,-1.78]],woodM,16))};
SK._rotella=()=>{const w=ms(new THREE.CylinderGeometry(.58,.58,.022,48).rotateX(1.5708),steel),h=ms(new THREE.CylinderGeometry(.09,.09,.1,18).rotateX(1.5708),plastic('#d92e1c'));const holes=[0,1,2].map(i=>ms(new THREE.CylinderGeometry(.07,.07,.03,14).rotateX(1.5708),plastic('#5c6672'),Math.cos(i*2.09)*.33,Math.sin(i*2.09)*.33));w.add(...holes);const g=grp({},w,h,ms(new THREE.BoxGeometry(.6,.09,.05),steel,-.36,0,.06),ms(new THREE.CapsuleGeometry(.12,1.1,8,16).rotateZ(1.5708),plastic('#d92e1c'),-1.25,0,.06));g.userData.w=w;return g};
SK._coltello=()=>{const b=new THREE.Shape();b.moveTo(-1.9,0);for(let i=0;i<24;i++){b.lineTo(-1.9+(i+.5)*.15,-.045);b.lineTo(-1.9+(i+1)*.15,0)}b.lineTo(1.85,.2);b.quadraticCurveTo(1.7,.42,1.2,.44);b.lineTo(-1.9,.44);b.closePath();return grp({},ms(new THREE.ExtrudeGeometry(b,{depth:.022,bevelEnabled:false}).translate(0,0,-.011),steel),ms(new THREE.CapsuleGeometry(.15,.95,8,16).rotateZ(1.5708).scale(1,1,.65),woodM,-2.5,.24,0))};

// icone del menu salse: il contenitore vero di ogni salsa
for(const s of SAUCES)jobs.push(()=>{const t=SK[s.id](s),u=t.userData,g=new THREE.Group();g.add(t);if(u.brush||u.lie)t.quaternion.setFromUnitVectors(V3(0,-1,0),V3(.62,.75,-.2).normalize());const b=new THREE.Box3().setFromObject(t),c=b.getCenter(V3()),z=b.getSize(V3());t.position.sub(c);thumb('c'+s.id,g,Math.max(z.x,z.y,z.z)*.5/Math.tan(.209)*1.25,0,u.flat?.9:.5)});
const built={},getTool=k=>{let g=built[k];if(!g){g=built[k]=SK[k](SAUCE[k]);scene.add(g);g.visible=false}return g};
const bowl=grp({},L_([[0,0],[.25,0],[.3,.05],[.55,.4],[.58,.42],[.52,.4],[.28,.09],[0,.08]],std({map:rep(tile,4,1),roughness:.25,side:THREE.DoubleSide})),L_([[.4,.24],[0,.24]],plastic('#f2b632',.12)));scene.add(bowl);bowl.visible=false;
const stream=ms(new THREE.CylinderGeometry(1,.75,1,10,6).translate(0,.5,0),plastic('#fff',.15));stream.visible=false;stream.castShadow=true;scene.add(stream);

// velo scuro dietro la fetta mentre la si mangia
const veil=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshBasicMaterial({color:'#0b1f47',transparent:true,opacity:0,depthWrite:false,toneMapped:false}));veil.visible=false;scene.add(veil);

// particelle: briciole, farina, zucchero
const FX={m:new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),std({roughness:.95}),220),l:[],i:0};FX.m.setColorAt(0,C('#fff'));FX.m.frustumCulled=false;FX.m.count=0;scene.add(FX.m);
function emit(p,n,col,o={}){for(let i=0;i<n;i++)if(FX.l.length<220)FX.l.push({x:p.x+rnd(-1,1)*(o.w||.1),y:p.y,z:p.z+rnd(-1,1)*(o.w||.1),a:rnd(-1,1)*(o.v||.8),b:rnd(o.u0??.4,o.u??1.8),c:rnd(-1,1)*(o.v||.8),g:o.g||9,s:rnd(.5,1)*(o.s||.045),t:o.t||1.1,k:col[i%col.length]})}
const fm=new THREE.Matrix4(),fc=new THREE.Color();
function fxStep(dt){FX.l=FX.l.filter(p=>(p.t-=dt)>0&&p.y>-.05);FX.l.forEach((p,i)=>{p.b-=p.g*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;const s=p.s*Math.min(1,p.t*4);fm.makeScale(s,s*.8,s).setPosition(p.x,p.y,p.z);FX.m.setMatrixAt(i,fm);FX.m.setColorAt(i,fc.set(p.k))});FX.m.count=FX.l.length;FX.m.instanceMatrix.needsUpdate=true;FX.m.instanceColor.needsUpdate=true}

// mano col guanto: l'origine è il punto di presa, il braccio va verso +x, pollice sopra e dita sotto
function mkHand(short){const w=std({color:'#fbfaf5',roughness:.85}),g=new THREE.Group(),a=(q,m=w)=>{const o=ms(q,m);o.castShadow=o.receiveShadow=true;g.add(o)};
a(warp(new THREE.SphereGeometry(.4,26,18),v=>{v.x=v.x*1.15+.72;v.y*=.62;v.z*=1.05}));
const tb=(p,r)=>{a(tube(p,r,18,12,t=>1.12-.22*t));const e=p[p.length-1];a(new THREE.SphereGeometry(r*.93,14,10).translate(...e))};
tb([[.75,.08,-.24],[.48,.3,-.2],[.18,.32,-.09],[-.08,.25,-.04]],.115);
for(let i=0;i<4;i++){const z=-.27+i*.18,q=i===3?.12:i===0?.06:0;tb([[.72,-.05,z],[.42,-.26,z*.98],[.1+q*.4,-.32,z*.94],[-.2+q,-.27,z*.9]],.095)}
a(new THREE.CylinderGeometry(.3,.33,.3,24).rotateZ(1.5708).translate(1.2,0,0));
a(new THREE.TorusGeometry(.335,.055,10,28).rotateY(1.5708).translate(1.34,0,0),plastic('#1c4fb4',.7));
if(!short)a(new THREE.CylinderGeometry(.62,.4,5,26,1).rotateZ(1.5708).translate(3.85,0,0),std({color:'#ffffff',roughness:.95}));
a(new THREE.TorusGeometry(.41,.05,10,28).rotateY(1.5708).translate(1.42,0,0),std({color:'#ffffff',roughness:.95}));
g.visible=false;return g}
const hands=[mkHand(),mkHand()];
SK._mano=()=>{const h=mkHand(1);h.visible=true;const g=grp({hand:1,h:.3},h);return g};
SK._pin=()=>{const g=grp({pin:1,h:.3});for(const o of PR.pin.children)g.add(o.clone());return g};
SK._stampi=()=>{const g=grp({h:.3}),e=(f,x,z,r)=>{const P=f(),s=new THREE.Shape(P.map(p=>new THREE.Vector2(...p)));s.holes.push(new THREE.Path(P.map(p=>new THREE.Vector2(p[0]*.88,p[1]*.88))));const o=ms(new THREE.ExtrudeGeometry(s,{depth:.32,bevelEnabled:false}).rotateX(-1.5708),steel,x,0,z);o.rotation.y=r;o.castShadow=true;g.add(o)};
e(()=>Array.from({length:10},(_,i)=>{const a=i/10*TAU+.3,r=i%2?.26:.5;return[Math.cos(a)*r,Math.sin(a)*r]}),-.42,.1,.2);e(()=>Array.from({length:30},(_,i)=>{const t=i/30*TAU;return[.028*16*Math.pow(Math.sin(t),3),.028*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]}),.45,-.22,-.2);e(()=>circ(.33,28,(a,r)=>[Math.cos(a)*r,Math.sin(a)*r]),.28,.56,0);return g};
// stampo di metallo ricavato dal contorno esatto della forma
function cutterGeo(b){const P=[],q=(x0,z0,x1,z1)=>{P.push(x0,0,z0,x1,0,z1,x1,.55,z1,x0,0,z0,x1,.55,z1,x0,.55,z0)},I=k=>b[k]>0,h=CS/2;for(let j=1;j<N;j++)for(let i=1;i<N;i++){const k=j*V+i;if(!I(k))continue;const x=wx(i),z=wx(j);if(!I(k-1))q(x-h,z-h,x-h,z+h);if(!I(k+1))q(x+h,z-h,x+h,z+h);if(!I(k-V))q(x-h,z-h,x+h,z-h);if(!I(k+V))q(x-h,z+h,x+h,z+h)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g}
const steel2=steel.clone();steel2.side=THREE.DoubleSide;
// fondo della pizza, visibile solo quando la si solleva
const underM=std({color:'#c98d48',roughness:.9,side:THREE.DoubleSide});underM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vY;').replace('#include <begin_vertex>','#include <begin_vertex>\nvY=position.y;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vY;').replace('#include <color_fragment>','if(vY<-.004)discard;')};
const under=g=>{const m=new THREE.Mesh(g,underM);m.scale.y=.001;m.frustumCulled=false;m.visible=false;return m};
