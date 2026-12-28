// La cucina: luci, banco di marmo, piastrelle blu e gialle, forno a legna, fiamme e miniature.
const cv=document.getElementById('cv');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=.86;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=C('#173f92');
const cam=new THREE.PerspectiveCamera(38,1,.1,80);
const rep=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);t.anisotropy=8;return t};
const ctex=(w,h,f)=>{const t=new THREE.CanvasTexture(canvas(w,f,h));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const std=(o)=>new THREE.MeshStandardMaterial(o);
const add=(g,m,x=0,y=0,z=0,p=scene,sh=1)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;p.add(o);return o};

{ // riflessi: una stanza luminosa con finestra
const e=new THREE.Scene();e.add(new THREE.Mesh(new THREE.BoxGeometry(20,12,20),new THREE.MeshBasicMaterial({color:'#8c9ab5',side:THREE.BackSide})));
const p=(w,h,c,k,x,y,z,rx=0,ry=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:C(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);e.add(m)};
p(8,5,'#fff6e2',7,-8,3,-2,0,1.57);p(7,3,'#ffe9c8',4,2,5.8,0,1.57);p(5,3,'#ff9b42',3,0,0,-9.5);p(20,20,'#d9d2c4',.7,0,-5.8,0,1.57);
const g=new THREE.PMREMGenerator(R);scene.environment=g.fromScene(e,.03).texture;g.dispose()}
const hemi=new THREE.HemisphereLight('#eaf1ff','#8a6a48',.35);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff0d6',2.3);sun.position.set(-4.5,8.5,3.2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-6.5,right:6.5,top:5.5,bottom:-5.5,near:1,far:20});sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=5;scene.add(sun);
const fire=new THREE.PointLight('#ff8a30',40,14,1.7);fire.position.set(-2,1.3,-10.2);scene.add(fire);
const lamp=new THREE.PointLight('#ffd9a6',0,9,1.5);lamp.position.set(1.5,2.6,-5.6);scene.add(lamp);

// banco
const marble=ctex(1024,1024,(g,s)=>{g.fillStyle='#eef0f2';g.fillRect(0,0,s,s);for(let i=0;i<46;i++){let x=rnd(s),y=rnd(s),a=rnd(.4,1.1);const w=rnd(.6,5);for(let k=0;k<90;k++){g.strokeStyle=`rgba(${i%5?'120,130,148':'168,150,120'},${rnd(.02,.16)})`;g.lineWidth=w*rnd(.4,1.6);g.beginPath();g.moveTo(x,y);a+=rnd(-.35,.35);x+=Math.cos(a)*14;y+=Math.sin(a)*14;g.lineTo(x,y);g.stroke()}}for(let i=0;i<26;i++){const x=rnd(s),y=rnd(s),r=rnd(60,240),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(150,160,180,.13)');q.addColorStop(1,'rgba(150,160,180,0)');g.fillStyle=q;g.fillRect(0,0,s,s)}});
const counter=add(new THREE.BoxGeometry(26,.5,13),std({map:rep(marble,3,1.5),roughness:.28,envMapIntensity:.7}),0,-.25,1.5,scene,0);
// farina sparsa sul marmo
const dust=ctex(512,512,(g,s)=>{for(let i=0;i<9000;i++){const a=rnd(TAU),r=Math.pow(rnd(),.8)*s*.5*(1+.12*Math.sin(a*5));g.fillStyle=`rgba(255,253,246,${rnd(.1,.8)*(1-r/s*1.8)})`;g.fillRect(s/2+Math.cos(a)*r,s/2+Math.sin(a)*r,rnd(1,3.5),rnd(1,3.5))}});
const ds=add(new THREE.PlaneGeometry(9.5,8).rotateX(-1.5708),new THREE.MeshStandardMaterial({map:dust,transparent:true,roughness:1,depthWrite:false}),0,.004,.2,scene,0);
// tagliere
const wood=ctex(1024,1024,(g,s)=>{for(let p=0;p<7;p++){const y=p*s/7;g.fillStyle=['#cf9a5c','#c48c4e','#d6a466','#bd8648','#cb9556','#d2a060','#c08a4c'][p];g.fillRect(0,y,s,s/7+1);for(let i=0;i<70;i++){g.strokeStyle=`rgba(${i%3?'110,62,22':'245,205,150'},${rnd(.04,.22)})`;g.lineWidth=rnd(.5,3);const yy=y+rnd(s/7),q=rnd(9);g.beginPath();for(let x=0;x<=s;x+=32)g.lineTo(x,Math.min(y+s/7-1,Math.max(y+1,yy+Math.sin(x*.006+q)*6)));g.stroke()}g.fillStyle='#5b3413';g.fillRect(0,y-1,s,2.5)}});
const BY=.16;
{const g=new THREE.CylinderGeometry(2.62,2.6,BY,72,1);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/5.4+.5,p.getZ(i)/5.4+.5);
const b=add(g,std({map:wood,roughness:.62}),0,BY/2,0);add(new THREE.TorusGeometry(2.6,.035,8,72).rotateX(1.5708),b.material,0,BY-.035,0)}

// parete di maioliche con bocca del forno
const tile=ctex(512,512,(g,s)=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){g.save();g.translate(i*s/2,j*s/2);const t=s/2;g.fillStyle='#f6f4ea';g.fillRect(0,0,t,t);if((i+j)%2){g.fillStyle='#2257c5';g.fillRect(0,0,t,t);g.fillStyle='#f6f4ea';g.translate(t/2,t/2);for(let k=0;k<4;k++){g.rotate(Math.PI/2);g.beginPath();g.ellipse(0,-58,20,40,0,0,TAU);g.fill()}g.fillStyle='#ffc629';g.beginPath();g.arc(0,0,22,0,TAU);g.fill();g.translate(-t/2,-t/2)}else{for(const[x,y]of[[0,0],[t,0],[0,t],[t,t]]){g.fillStyle='#2257c5';g.beginPath();g.arc(x,y,72,0,TAU);g.fill();g.fillStyle='#ffc629';g.beginPath();g.arc(x,y,44,0,TAU);g.fill()}g.fillStyle='#2257c5';g.save();g.translate(t/2,t/2);g.rotate(.785);g.fillRect(-26,-26,52,52);g.restore();}g.strokeStyle='#c9c6ba';g.lineWidth=6;g.strokeRect(0,0,t,t);const q=g.createLinearGradient(0,0,t,t);q.addColorStop(0,'#ffffff40');q.addColorStop(.5,'#ffffff00');q.addColorStop(1,'#00000022');g.fillStyle=q;g.fillRect(0,0,t,t);g.restore()}});
const AW=2.75,AH=1.05,WZ=-4.95; // arco: mezza larghezza e altezza del piedritto
{const s=new THREE.Shape();s.moveTo(-15,0);s.lineTo(15,0);s.lineTo(15,11);s.lineTo(-15,11);const h=new THREE.Path();h.moveTo(-AW,0);h.lineTo(-AW,AH);h.absellipse(0,AH,AW,1.75,Math.PI,0,true);h.lineTo(AW,0);s.holes.push(h);
add(new THREE.ShapeGeometry(s,40),std({map:rep(tile,.62,.62),roughness:.2,envMapIntensity:.7}),0,0,WZ,scene,0)}
const brickT=(c1)=>ctex(512,512,(g,s)=>{g.fillStyle='#8b7a68';g.fillRect(0,0,s,s);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const x=i*s/4+(j%2)*s/8,y=j*s/8;g.fillStyle=c1[Math.floor(rnd(c1.length))];g.beginPath();g.roundRect(x+4,y+4,s/4-8,s/8-8,5);g.fill();for(let k=0;k<26;k++){g.fillStyle=`rgba(${k%2?'30,12,6':'255,210,170'},${rnd(.03,.16)})`;g.fillRect(x+rnd(6,s/4-12),y+rnd(6,s/8-12),rnd(2,14),rnd(1,6))}}});
{const cols=['#b4573a','#a34a30','#c26a48','#98432c'],mt=cols.map(c=>std({color:c,roughness:.9})),bg=new THREE.BoxGeometry(.3,.52,.42),n=25;
for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n,b=add(bg,mt[i%4],Math.cos(a)*(AW+.24),AH+Math.sin(a)*(1.75+.24),WZ+.08);b.rotation.z=a-Math.PI/2;b.scale.x=1.12}
for(const s of[-1,1])for(let i=0;i<4;i++)add(new THREE.BoxGeometry(.5,.25,.42),mt[(i+(s>0?1:0))%4],s*(AW+.24),.13+i*.27,WZ+.08)}
const oven=new THREE.Group();scene.add(oven);
const OZ=-8.6;
{const g=new THREE.SphereGeometry(4.5,40,20,0,TAU,0,1.5708).scale(1,.78,1);add(g,std({map:rep(brickT(['#a9583a','#8f452c','#b9694a','#7b3a26']),9,5),roughness:1,side:THREE.BackSide,envMapIntensity:.15}),0,0,OZ-.2,oven,0);
add(new THREE.CircleGeometry(4.5,40).rotateX(-1.5708),std({map:rep(brickT(['#b9a48a','#a8937a','#c4b096','#9c876e']),2.2,2.2),roughness:.95,envMapIntensity:.2}),0,.02,OZ-.2,oven,0);
add(new THREE.PlaneGeometry(16,8).rotateX(-1.5708),std({color:'#a08a70',roughness:1,envMapIntensity:.2}),0,.012,WZ-4,oven,0)}
// legna e fiamme
{const m=[std({color:'#4a2c18',roughness:1}),std({color:'#20130c',roughness:1,emissive:'#ff4a08',emissiveIntensity:.7})];for(let i=0;i<6;i++){const l=add(new THREE.CylinderGeometry(.15,.17,1.7,9),m[i%2],-2.3+(i%3)*.3,.18+Math.floor(i/3)*.27,-11.2+(i%2)*.25,oven,0);l.rotation.set(1.5708,0,.6+i*.5)}
add(new THREE.CircleGeometry(1.25,20).rotateX(-1.5708),new THREE.MeshBasicMaterial({color:'#ff5a10',transparent:true,opacity:.55}),-2,.05,-11.1,oven,0)}
const fU={t:{value:0}};const flames=[];
for(let i=0;i<5;i++){const m=new THREE.ShaderMaterial({uniforms:{t:fU.t,s:{value:i*1.7},n:{value:noiseTex}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec2 v;uniform float t,s;uniform sampler2D n;void main(){float a=texture2D(n,vec2(v.x*.5+s,v.y*.35-t*.5)).r,b=texture2D(n,vec2(v.x*.9-s,v.y*.6-t*.8)).r;float x=(v.x-.5)*2.+(a-.5)*v.y*1.6;float f=(1.-abs(x)*(1.05+v.y*1.5))-v.y*.85+(b-.35)*1.;f=smoothstep(.08,.62,f)*smoothstep(0.,.08,v.y);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.72,.2),f);gl_FragColor=vec4(c*f*1.7,f);}'});
const f=new THREE.Mesh(new THREE.PlaneGeometry(1.9,rnd(2.2,3)),m);f.position.set(-2.4+i*.36,1.3,-11.25+(i%2)*.4);f.rotation.y=(i-2)*.25;oven.add(f);flames.push(f)}
// pala
const peel=new THREE.Group();{const m=std({map:wood,roughness:.6});const s=new THREE.Shape();s.moveTo(-2.3,-2);s.lineTo(-2.3,1);s.absellipse(0,1,2.3,1.35,Math.PI,0,true);s.lineTo(2.3,-2);s.quadraticCurveTo(2.2,-2.35,.25,-2.45);s.lineTo(.2,-9);s.lineTo(-.2,-9);s.lineTo(-.25,-2.45);s.quadraticCurveTo(-2.2,-2.35,-2.3,-2);
const g=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false}).rotateX(-1.5708);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/5,u.getY(i)/5);add(g,m,0,-.056,0,peel)}scene.add(peel);peel.visible=false;

const PR={};
{ // oggetti sul banco
const pr=scene;
// mattarello
const pin=new THREE.Group();const wm=std({map:wood,roughness:.5});add(new THREE.CylinderGeometry(.27,.27,3,24),wm,0,0,0,pin);for(const s of[-1,1]){add(new THREE.CapsuleGeometry(.11,.45,6,14),std({color:'#1c4fb4',roughness:.35}),0,s*1.85,0,pin)}PR.pin=pin;pin.userData.h=[3.75,.27,.6,1.5708,0,.28];pr.add(pin);
// sacco di farina
const sk=warp(new THREE.CylinderGeometry(.72,.8,1.7,28,10,true),v=>{const a=Math.atan2(v.z,v.x),m=1+.05*Math.sin(a*5+v.y*3)+.07*Math.sin(v.y*2.6+1);v.x*=m;v.z*=m*.8});const sg=new THREE.Group();PR.sacco=sg;sg.userData.h=[-4.15,0,-2.6,0,0,0];pr.add(sg);add(sk,std({map:ctex(512,256,(g,s,h)=>{g.fillStyle='#efe3cb';g.fillRect(0,0,s,h);for(let i=0;i<s;i+=4){g.fillStyle=i%8?'#d9c9aa55':'#fff8';g.fillRect(i,0,2,h)}for(let i=0;i<h;i+=4){g.fillStyle='#cbb99655';g.fillRect(0,i,s,1.5)}g.fillStyle='#1c4fb4';g.fillRect(0,h*.2,s,10);g.fillRect(0,h*.8,s,10);g.font='800 58px Grandstander,sans-serif';g.textAlign='center';g.fillText('farina',s*.02+s*.5,h*.6);g.fillText('farina',0,h*.6);g.fillText('farina',s,h*.6)}),roughness:1,side:THREE.DoubleSide}),0,.85,0,sg).rotation.y=2.6;
add(warp(new THREE.SphereGeometry(.68,24,12,0,TAU,0,1.57).scale(1,.5,.8),v=>{v.y+=Math.sin(v.x*9)*.03}),std({color:'#fdfaf2',roughness:1}),0,1.52,0,sg);
// olio
const oil=std({color:'#c9a21a',roughness:.08,metalness:0,transparent:true,opacity:.86,envMapIntensity:1.6});add(lathe([[.001,0],[.34,0],[.37,.05],[.37,1.15],[.3,1.4],[.12,1.65],[.11,2],[.001,2]],28),oil,4.3,0,-3);add(new THREE.CylinderGeometry(.09,.12,.25,14),std({color:'#8a5a30',roughness:.8}),4.3,2.1,-3);
// pomodori
const tm=std({color:'#d42a17',roughness:.2}),gm=std({color:'#3d7f2a',roughness:.7});for(const[x,z,r]of[[3.5,-2.75,.36],[-3.5,-3.4,.34],[-3.3,-1.75,.3]]){const t=PR['t'+x]=add(warp(new THREE.SphereGeometry(r,26,18),v=>{const a=Math.atan2(v.z,v.x),q=Math.hypot(v.x,v.z)/r;v.y*=.82;if(v.y>0)v.y-=(1-q)*(1-q)*r*.35;const m=1+.03*Math.cos(a*5);v.x*=m;v.z*=m}),tm,x,r*.8,z);for(let i=0;i<5;i++){const l=add(new THREE.ConeGeometry(.045,r*.75,5).translate(0,r*.36,0),gm,0,r*.62,0,t);l.rotation.set(0,i*1.257,1.35,'YXZ')}}
// vaso di basilico
const pot=new THREE.Group();add(lathe([[.001,0],[.42,0],[.55,.75],[.62,.76],[.62,.92],[.5,.92],[.48,.8],[.001,.78]],28),std({map:rep(tile,3,1),roughness:.3}),0,0,0,pot);for(let i=0;i<34;i++){const l=new THREE.Mesh(TOP.basilico.g,TOP.basilico.m);const a=i*2.4,r=.1+.5*Math.sqrt(i/34);l.position.set(Math.cos(a)*r,1.45-r*.7+rnd(-.1,.15),Math.sin(a)*r);l.rotation.set(.5,-a+1.57,0,'YXZ');l.scale.setScalar(rnd(.9,1.35));l.castShadow=true;pot.add(l)}PR.pot=pot;pot.position.set(-4.2,0,1.2);pr.add(pot);
}
// vapore
const steam=[];{const st=ctex(128,128,(g,s)=>{const q=g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);q.addColorStop(0,'#ffffff66');q.addColorStop(1,'#ffffff00');g.fillStyle=q;g.fillRect(0,0,s,s)});for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:st,transparent:true,depthWrite:false,opacity:0}));s.userData={o:i/9,x:rnd(-1.2,1.2),z:rnd(-1,1)};scene.add(s);steam.push(s)}}
let steamK=0;

// miniature: disegnate in un angolo del canvas e copiate, a pochi pezzi per fotogramma
const TS=new THREE.Scene();TS.background=C('#dfeafb');TS.environment=scene.environment;TS.add(new THREE.HemisphereLight('#fff','#c9b9a0',.7));{const l=new THREE.DirectionalLight('#fff3e0',2.4);l.position.set(-2,4,2);TS.add(l)}
const TC=new THREE.PerspectiveCamera(24,1,.05,40);
const thumbs={},jobs=[];
function shot(sc,ca,w,h){const pr=R.getPixelRatio(),W0=Math.min(w,cv.width),H0=Math.min(h,cv.height);R.setViewport(0,0,W0/pr,H0/pr);R.setScissor(0,0,W0/pr,H0/pr);R.setScissorTest(true);R.render(sc,ca);const c=canvas(w,null,h);c.getContext('2d').drawImage(cv,0,cv.height-H0,W0,H0,0,0,w,h);R.setScissorTest(false);R.setViewport(0,0,cv.width/pr,cv.height/pr);return c}
function thumb(key,obj,dist,ty=0,pitch=.95){TS.add(obj);TC.position.set(0,ty+Math.sin(pitch)*dist,Math.cos(pitch)*dist);TC.lookAt(0,ty,0);const u=shot(TS,TC,160,160).toDataURL('image/jpeg',.88);TS.remove(obj);thumbs[key]=`url(${u})`;document.querySelectorAll(`[data-th="${key}"]`).forEach(e=>e.style.backgroundImage=thumbs[key])}
const tL=mkLayers(),tD=doughMat(tL),tG=doughGeo(),tM=new THREE.Mesh(tG,tD.m);tG.boundingSphere.radius=9;
function doughThumb(key,sh,fl,bake,dist=11){const a=sh.f();let mx=.05;for(let k=0;k<VV;k++)if(a[k]>mx)mx=a[k];fillGeo(tG,a);setFlour(fl,tD.u);tD.u.uHm.value=mx;tD.u.uB.value=bake;tD.u.uLe.value=sh.le;thumb(key,tM,dist,0,1.05)}
for(const t of TOPS)jobs.push(()=>{const g=new THREE.Group(),n=t.n>5?9:t.n>1?3:1;for(let i=0;i<n;i++){const m=t.cols?t.m.clone():t.m;if(t.cols)m.color.set(t.cols[i%t.cols.length]);const o=new THREE.Mesh(t.g,m);if(n>1){const a=i*2.4,r=t.r*(n>3?.95:.75)*Math.sqrt(i+.4);o.position.set(Math.cos(a)*r,0,Math.sin(a)*r);o.rotation.y=t.up?0:a*1.3}else o.rotation.y=t.up?0:.35;g.add(o)}const s=t.r*(n>3?3.4:n>1?2.05:1.12);thumb('t'+t.id,g,Math.max(s,t.t*.75)/Math.tan(.209)*1.12,t.t*.45,t.id==='candeline'?.35:.95)});
for(const f of FLOURS)jobs.push(()=>doughThumb('f'+f.id,{f:()=>loaf(g=>wavy(g,1.5),1.1,1.45),le:0},f,.22,9.5));
for(const s of SHAPES)jobs.push(()=>doughThumb('s'+s.id,s,FLOURS[0],.78,11.5));
jobs.push(()=>{const w=D.word;D.word='A';doughThumb('slettera',SHAPE.lettera,FLOURS[0],.78,11);D.word=w});

// telefono in orizzontale: il pannello sta di lato, non sotto
let sideW=0;function size(){const w=innerWidth,h=innerHeight,sd=h<560&&w>h*1.3;document.body.classList.toggle('side',sd);sideW=sd?Math.min(.46,400/w):0;document.body.style.setProperty('--sw',sideW*100+'vw');R.setPixelRatio(Math.min(devicePixelRatio||1,size.q||2));R.setSize(w,h,false);cam.aspect=w/h;frameCam(true)}
// inquadrature
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const view={yaw:0,pitch:1.0,zoom:1,p:V3(0,8,6),l:V3(0,0,0),fov:38,sh:0,sx:0,mode:'start',spin:0};
const eA=()=>cam.aspect*(document.getElementById('dock').hidden?1:1-sideW);
const topH=()=>{const t=document.getElementById('top');return t.hidden?0:(document.getElementById('steps').offsetHeight+(innerWidth<760||sideW?(sideW?6:view.mode==='serve'?124:46):14))/innerHeight};
// con poco spazio ai lati gli strumenti vanno in fila sopra il tagliere
const rowLay=()=>eA()<1.75;
function goal(){const a=eA(),m=view.mode,dk=document.getElementById('dock').hidden||sideW?0:document.getElementById('dock').offsetHeight/innerHeight,tp=topH(),va=Math.max(.3,1-dk-tp),sh=(dk-tp)/2;
if(m==='oven')return{p:V3(0,2.75,-1.75),l:V3(0,.35,-8.4),f:2*Math.atan(Math.max(.4/va,.4/a))*57.3,s:sh};
if(m==='start'){const D=Math.max(5.2/(.688*a),6/.688);return{p:V3(0,Math.sin(.52)*D,Math.cos(.52)*D),l:V3(0,.15,-.9),f:38,s:0}}
if(m==='serve'){const D=Math.max((sideW?7.4:5.4)/(.688*a),(sideW?7.2:6.1)/(.688*va)),pt=.56;return{p:V3(0,1.05+Math.sin(pt)*D,-1.1+Math.cos(pt)*D),l:V3(0,1.05,-1.1),f:38,s:sh}}
const row=view.tools&&rowLay(),D=Math.max((row?5.9:5.5)/(.688*a),(row?6.7:5.1)/(.688*va))/view.zoom,pt=view.pitch,y=view.yaw,z=row?-.75:0;
return{p:V3(Math.sin(y)*Math.cos(pt)*D,Math.sin(pt)*D,z+Math.cos(y)*Math.cos(pt)*D),l:V3(0,.15,z),f:38,s:sh}}
function frameCam(now,dt=0){const g=goal(),k=now?1:1-Math.exp(-dt*3.6);view.p.lerp(g.p,k);view.l.lerp(g.l,k);view.fov=lerp(view.fov,g.f,k);view.sh=lerp(view.sh,g.s,k);view.sx=lerp(view.sx,document.getElementById('dock').hidden?0:sideW/2,k);cam.position.copy(view.p);cam.lookAt(view.l);cam.fov=view.fov;cam.setViewOffset(innerWidth,innerHeight,view.sx*innerWidth,view.sh*innerHeight,innerWidth,innerHeight);cam.updateProjectionMatrix()}
