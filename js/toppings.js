// Ingredienti: ogni voce ha geometria procedurale, eventuale texture disegnata e il suo comportamento in forno.
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const TAU=Math.PI*2, C=h=>new THREE.Color(h), clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)}, lerp=(a,b,t)=>a+(b-a)*t;
function canvas(s,f,h=s){const c=document.createElement('canvas');c.width=s;c.height=h;const g=c.getContext('2d',{willReadFrequently:false});f&&f(g,s,h);return c}
// texture di una fetta: coordinate -1..1
function tex(draw){const t=new THREE.CanvasTexture(canvas(256,(g,s)=>{g.translate(s/2,s/2);g.scale(s/2,s/2);draw(g)}));t.flipY=false;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const dot=(g,x,y,r,c,ry=r,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,ry,a,0,TAU);g.fill()};
const speck=(g,n,cs,r0,r1,R=.9)=>{for(let i=0;i<n;i++){const a=rnd(TAU),d=Math.sqrt(rnd())*R;dot(g,Math.cos(a)*d,Math.sin(a)*d,rnd(r0,r1),cs[i%cs.length],rnd(r0,r1),rnd(3))}};
function paint(g,f){const p=g.attributes.position,a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const c=typeof f==='function'?f(p.getX(i),p.getY(i),p.getZ(i),i):f;const k=c.isColor?c:C(c);a.set([k.r,k.g,k.b],i*3)}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
function warp(g,f){const p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
function merge(...l){l=l.map(g=>{if(!g.attributes.color)paint(g,'#fff');return g.index?g.toNonIndexed():g});const o=new THREE.BufferGeometry();for(const [n,k] of [['position',3],['normal',3],['uv',2],['color',3]]){const a=new Float32Array(l.reduce((s,g)=>s+g.attributes.position.count*k,0));let q=0;for(const g of l){if(g.attributes[n])a.set(g.attributes[n].array,q);q+=g.attributes.position.count*k}o.setAttribute(n,new THREE.BufferAttribute(a,k))}return o}
function planar(g,r){const p=g.attributes.position,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){u[i*2]=p.getX(i)/r/2+.5;u[i*2+1]=p.getZ(i)/r/2+.5}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g}
const lathe=(pts,n=26)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),n);
const disc=(r,t,n)=>planar(lathe([[.0001,0],[r*.92,0],[r,t*.45],[r*.97,t*.85],[r*.88,t],[r*.5,t],[.0001,t]],n),r);
// rumore 3D semplice e coerente per forme irregolari
// salda i vertici doppi, così le superfici curve risultano lisce
function weld(g){g=g.toNonIndexed?g.index?g.toNonIndexed():g:g;const p=g.attributes.position,m=new Map(),v=[],ix=[];for(let i=0;i<p.count;i++){const a=[p.getX(i),p.getY(i),p.getZ(i)],k=a.map(q=>Math.round(q*1e4)).join();let n=m.get(k);if(n===undefined){n=v.length/3;m.set(k,n);v.push(...a)}ix.push(n)}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(v,3));o.setIndex(ix);return o}
const wob=(v,k,s)=>Math.sin(v.x*k+s)*Math.cos(v.y*k*1.3+s*2)+Math.sin(v.z*k*.9+s*3)*Math.cos(v.x*k*.7-s);
function blob(r,am,sx=1,sy=1,sz=1,det=2,s=rnd(9)){return warp(weld(new THREE.IcosahedronGeometry(r,det+1)),v=>{const m=1+am*wob(v,2.6/r,s);v.x*=m*sx;v.y=v.y*m*sy+r*sy*.8;v.z*=m*sz})}
function extr(pts,d,bev=.012){const s=new THREE.Shape();typeof pts==='function'?pts(s):s.setFromPoints(pts.map(p=>new THREE.Vector2(p[0],p[1])));const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:14});g.rotateX(-Math.PI/2);g.translate(0,bev,0);return g}
// foglia: griglia lungo z con larghezza w(t)
function leaf(L,wf,bend,colr,seg=14){const g=new THREE.PlaneGeometry(1,1,8,seg);g.rotateX(-Math.PI/2);warp(g,v=>{const t=v.z+.5,s=v.x*2,w=wf(t);v.x=s*w;v.z=(t-.5)*L;v.y=.03+bend*Math.sin(t*3)*.6+Math.abs(s)*w*.35+Math.sin(t*9+s*2)*.008});return paint(g,(x,y,z)=>{const w=wf(z/L+.5)||1e-4;const c=C(colr),s=Math.abs(x)/w;return s<.13?c.lerp(C('#d5e8a0'),.45):c.multiplyScalar(.82+.3*s+.12*Math.sin(z*90+s*7))})}
const tube=(pts,r,n=20,rad=8,taper)=>{const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const g=new THREE.TubeGeometry(cv,n,r,rad);if(taper){const p=g.attributes.position,c=new THREE.Vector3();for(let i=0;i<=n;i++){cv.getPointAt(i/n,c);const k=taper(i/n);for(let j=0;j<=rad;j++){const q=i*(rad+1)+j;p.setXYZ(q,c.x+(p.getX(q)-c.x)*k,c.y+(p.getY(q)-c.y)*k,c.z+(p.getZ(q)-c.z)*k)}}g.computeVertexNormals()}return g};
const circ=(r,n,f)=>Array.from({length:n},(_,i)=>f(i/n*TAU,r));

const CATS=[['ver','Verdure'],['car','Carne e pesce'],['for','Formaggi'],['sem','Semi e aromi'],['dol','Dolci e buffi']];
const TOPS=[];
// r raggio, t spessore, n quanti per tocco, bk colore da cotto, sh quanto si restringe, ch formaggio che fonde
const T=(id,name,cat,r,t,g,o={})=>TOPS.push(Object.assign({id,name,cat,r,t,g:g.attributes.color?g:paint(g,'#fff'),n:1,bk:'#c89a78',sh:.08,ro:.55},o));

{ // --- verdure
const seeds=(g,n,r0,r1)=>{for(let i=0;i<n;i++){const a=i/n*TAU;g.save();g.rotate(a);dot(g,0,-(r0+r1)/2,.2,'#e2562a',(r1-r0)/2);for(let k=0;k<7;k++)dot(g,rnd(-.13,.13),-rnd(r0+.06,r1-.06),.035,'#f6dc8c',.055,rnd(3));g.restore()}};
const tomato=tex(g=>{g.fillStyle='#b3150c';g.fillRect(-1,-1,2,2);dot(g,0,0,.95,'#d93220');dot(g,0,0,.82,'#e8513a');seeds(g,6,.28,.74);dot(g,0,0,.18,'#f08a68');for(let i=0;i<60;i++){const a=rnd(TAU);g.strokeStyle='#f7a48a33';g.lineWidth=.015;g.beginPath();g.moveTo(Math.cos(a)*.2,Math.sin(a)*.2);g.lineTo(Math.cos(a)*.8,Math.sin(a)*.8);g.stroke()}});
T('pomo','Pomodoro','ver',.34,.055,disc(.34,.055),{tx:tomato,ro:.28,bk:'#c98a70'});
T('ciliegino','Pomodorini','ver',.17,.13,planar(lathe([[.0001,0],[.09,.01],[.15,.06],[.17,.115],[.16,.13],[.0001,.135]]),.17),{tx:tomato,ro:.2,bk:'#c98a70'});
T('basilico','Basilico','ver',.24,.03,leaf(.5,t=>.17*Math.pow(Math.sin(Math.PI*clamp(t*.96+.02)),.7)*(1-.25*t),.06,'#3c8f2c'),{ro:.42,bk:'#5b5a30',sh:.25,ds:1});
T('rucola','Rucola','ver',.27,.03,leaf(.6,t=>(t<.35?.018:.05+.09*Math.abs(Math.sin((t-.35)*11)))*(t>.97?.2:1),.09,'#4c9a35',40),{ro:.5,bk:'#5b5a30',sh:.3,ds:1});
const mush=g=>{g.fillStyle='#f3e8d6';g.fillRect(-1,-1,2,2);g.strokeStyle='#8d6a4c';g.lineWidth=.1;g.beginPath();g.arc(0,-.02,.86,Math.PI,TAU);g.stroke();g.fillStyle='#b08c6c';g.beginPath();g.ellipse(-.42,.02,.36,.12,-.1,0,TAU);g.ellipse(.42,.02,.36,.12,.1,0,TAU);g.fill();g.strokeStyle='#7d5a3f';g.lineWidth=.018;for(let i=0;i<26;i++){const x=-.75+i*.06;if(Math.abs(x)<.12)continue;g.beginPath();g.moveTo(x,-.08);g.lineTo(x*.98,.12);g.stroke()}};
T('funghi','Funghi','ver',.27,.045,planar(extr(s=>{s.moveTo(-.07,-.24);s.quadraticCurveTo(-.08,-.1,-.07,-.03);s.quadraticCurveTo(-.27,-.09,-.27,.02);s.bezierCurveTo(-.26,.3,.26,.3,.27,.02);s.quadraticCurveTo(.27,-.09,.07,-.03);s.quadraticCurveTo(.08,-.1,.1,-.24);s.quadraticCurveTo(0,-.28,-.07,-.24)},.035),.3),{tx:tex(mush),ro:.7,bk:'#b98d62',sh:.14});
T('peperoni','Peperoni','ver',.26,.07,tube([[-.26,.05,.05],[-.12,.06,-.08],[.1,.05,-.1],[.27,.055,.04]],.045,18,8,t=>.55+.6*Math.sin(Math.PI*clamp(t*.9+.05))),{cols:['#d3231a','#f2b90f','#4c9a2c'],ro:.25,bk:'#b98060'});
T('zucchine','Zucchine','ver',.21,.045,disc(.21,.045),{tx:tex(g=>{g.fillStyle='#2f6b25';g.fillRect(-1,-1,2,2);dot(g,0,0,.88,'#a7c86a');dot(g,0,0,.78,'#e5eebb');dot(g,0,0,.45,'#d4e29c');for(let i=0;i<14;i++){const a=i/14*TAU;dot(g,Math.cos(a)*.42,Math.sin(a)*.42,.04,'#f8f6da',.1,a+1.57)}}),bk:'#c39a5c'});
T('melanzane','Melanzane','ver',.3,.045,disc(.3,.045),{tx:tex(g=>{g.fillStyle='#3b1740';g.fillRect(-1,-1,2,2);dot(g,0,0,.9,'#e9dfb8');speck(g,70,['#c9b27c','#b99a62'],.015,.04,.7)}),bk:'#a5713e',sh:.12});
T('cipolla','Cipolla rossa','ver',.25,.05,merge(paint(new THREE.TorusGeometry(.23,.026,7,30).rotateX(1.57).scale(1,1.5,.9).translate(0,.04,0),(x,y)=>y>.05?'#f3dcea':'#9c2c68'),paint(new THREE.TorusGeometry(.14,.024,7,26).rotateX(1.57).scale(1,1.4,.88).translate(.03,.036,.01),(x,y)=>y>.045?'#f6e4ef':'#ab3f79')),{bk:'#b98a62',ro:.3,sh:.1});
T('olivenere','Olive nere','ver',.11,.09,paint(new THREE.TorusGeometry(.075,.043,10,20).rotateX(1.57).scale(1,1.15,1).translate(0,.045,0),'#1f1a20'),{ro:.18,bk:'#998877',n:2});
T('oliveverdi','Olive verdi','ver',.12,.12,merge(paint(blob(.1,.02,1.25,.95,1,3,1),'#8b9a2e'),paint(new THREE.SphereGeometry(.036,10,8).translate(.115,.08,0),'#c9281a')),{ro:.2,n:2});
T('mais','Mais','ver',.06,.06,paint(blob(.05,.08,1,.8,1.15,1,2),(x,y,z)=>z>.045?'#fff0b0':'#f6c21c'),{n:5,ro:.25,bk:'#d9a05a'});
T('piselli','Piselli','ver',.06,.08,paint(blob(.05,.02,1,1,1,2,3),'#6fae2c'),{n:5,ro:.35,bk:'#a09a60'});
T('broccoli','Broccoli','ver',.18,.24,merge(paint(new THREE.CylinderGeometry(.045,.055,.16,9).translate(0,.08,0),'#a9c46c'),...circ(.1,6,(a,r)=>paint(blob(.075,.22,1,.9,1,2,a).translate(Math.cos(a)*r,.09,Math.sin(a)*r),(x,y,z)=>C('#3b7d28').multiplyScalar(.75+.5*Math.abs(Math.sin(x*90)*Math.sin(z*90+y*70))))),paint(blob(.09,.22,1,.9,1,2,4).translate(0,.13,0),(x,y,z)=>C('#458c2d').multiplyScalar(.75+.5*Math.abs(Math.sin(x*90)*Math.sin(z*90))))),{ro:.85,bk:'#8d7c42'});
T('patatine','Patatine fritte','ver',.26,.07,paint(warp(new THREE.BoxGeometry(.075,.07,.5,2,2,6),v=>{v.y+=.04+Math.sin(v.z*5)*.012;v.x+=Math.sin(v.z*6)*.012}),(x,y,z)=>Math.abs(z)>.23?'#c98a2c':'#f3c552'),{n:2,ro:.6,bk:'#cf9550'});
T('peperoncino','Peperoncino','ver',.24,.07,merge(paint(tube([[-.24,.035,.05],[-.08,.04,-.04],[.08,.04,-.03],[.2,.04,.07]],.04,22,8,t=>.1+Math.pow(t,.45)),'#cc170f'),paint(tube([[.2,.04,.07],[.25,.05,.1],[.29,.07,.1]],.015,6,6),'#4c8a2a')),{ro:.15,bk:'#a87868'});

// --- carne e pesce
const salame=tex(g=>{g.fillStyle='#8e2a1c';g.fillRect(-1,-1,2,2);dot(g,0,0,.93,'#b93a28');speck(g,150,['#f0cdb9','#a22c1c','#e8b7a0','#cf5540'],.02,.07,.88)});
const cup=(r,k)=>v=>{const d=Math.hypot(v.x,v.z)/r;v.y+=d*d*k+Math.sin(Math.atan2(v.z,v.x)*3)*d*k*.4};
T('salamino','Salamino piccante','car',.25,.035,planar(warp(disc(.25,.035,30),cup(.25,.03)),.25),{tx:salame,ro:.35,bk:'#a5604a',sh:.14});
T('salame','Salame','car',.32,.025,planar(warp(disc(.32,.025,30),cup(.32,.02)),.32),{tx:tex(g=>{g.fillStyle='#a34545';g.fillRect(-1,-1,2,2);dot(g,0,0,.95,'#c25a58');speck(g,90,['#f7e3dc','#f3d6cd','#a94040'],.03,.1,.88)}),ro:.4,bk:'#b07058'});
const slab=(w,l,am,s)=>warp(new THREE.BoxGeometry(w,.018,l,20,1,20),v=>{const e=1+.07*Math.sin(Math.atan2(v.z,v.x)*5+s);v.x*=e;v.z*=e;v.y+=.05+am*Math.sin(v.x*11+s)*Math.cos(v.z*7+s*2)});
T('cotto','Prosciutto cotto','car',.36,.07,planar(slab(.62,.5,.035,1),.34),{tx:tex(g=>{g.fillStyle='#efa7a0';g.fillRect(-1,-1,2,2);speck(g,60,['#f6c3bb','#e8958f','#f3b5ad'],.05,.2,1.2);g.strokeStyle='#fbe9e0';g.lineWidth=.12;g.strokeRect(-.95,-.8,1.9,1.6)}),ro:.45,bk:'#cf8f6a'});
T('crudo','Prosciutto crudo','car',.4,.12,planar(warp(slab(.3,.78,.02,2),v=>{v.x+=Math.sin(v.z*9)*.05;v.y+=.05+.05*Math.sin(v.z*16+v.x*5)}),.42),{tx:tex(g=>{g.fillStyle='#b5403c';g.fillRect(-1,-1,2,2);for(let i=0;i<26;i++){g.strokeStyle=i%3?'#c9605a88':'#f3cfc6aa';g.lineWidth=rnd(.01,.05);const x=rnd(-.4,.4);g.beginPath();g.moveTo(x,-1);g.bezierCurveTo(x+.1,-.3,x-.1,.3,x,1);g.stroke()}g.fillStyle='#f7e6dc';g.fillRect(.27,-1,.2,2)}),ro:.35,bk:'#a5583e',sh:.12});
T('wurstel','Würstel','car',.13,.075,disc(.13,.075,20),{tx:tex(g=>{g.fillStyle='#b4553a';g.fillRect(-1,-1,2,2);dot(g,0,0,.88,'#eba68a');speck(g,40,['#f3bda4','#dd9377'],.03,.08,.75)}),n:2,ro:.35,bk:'#c67a4c'});
T('salsiccia','Salsiccia','car',.13,.14,paint(blob(.11,.22,1.1,.75,1,3,5),(x,y,z)=>Math.sin(x*70+z*40)*Math.sin(z*80-y*60)>.55?'#eec7b0':'#b5604a'),{n:2,ro:.6,bk:'#8d5638'});
T('tonno','Tonno','car',.17,.12,merge(...[0,1,2,3].map(i=>paint(blob(.09,.2,1.4,.5,.7,2,i*2).rotateY(i*.9).translate(rnd(-.06,.06),i*.018,rnd(-.06,.06)),(x,y,z)=>C(i%2?'#d9a890':'#c98f78').multiplyScalar(.9+.18*Math.sin(x*110))))),{ro:.7,bk:'#b98258'});
T('acciughe','Acciughe','car',.27,.05,paint(warp(tube([[-.28,.03,.03],[-.08,.03,-.04],[.12,.03,.03],[.29,.03,-.02]],.05,20,8,t=>.2+Math.sin(Math.PI*clamp(t*.85+.1))),v=>{v.y=v.y*.7}),(x,y,z)=>y>.035?'#8f6552':'#6b4a42'),{ro:.2,bk:'#a88570'});
T('gamberi','Gamberetti','car',.17,.09,paint(tube(Array.from({length:8},(_,i)=>{const a=.4+i*.62;return[Math.cos(a)*.12,.05,Math.sin(a)*.12]}),.055,26,9,t=>1.1-t*.75),(x,y,z)=>Math.sin(Math.atan2(z,x)*11)>.2?'#f58d63':'#fbd9c6'),{ro:.3,bk:'#d98a58'});
{const wht=lathe([[.0001,0],[.36,0],[.4,.012],[.36,.026],[.2,.036],[.0001,.045]],40);warp(wht,v=>{const a=Math.atan2(v.z,v.x),m=1+.12*Math.sin(a*3+1)+.07*Math.sin(a*7);v.x*=m;v.z*=m});
T('uovo','Uovo','car',.4,.05,merge(paint(wht,(x,y,z)=>Math.hypot(x,z)>.37?'#f3e4c4':'#fffdf6'),paint(new THREE.SphereGeometry(.15,22,12,0,TAU,0,1.57).scale(1,.62,1).translate(.03,.03,.02),'#f7a712')),{ro:.16,bk:'#e8cfa0',sh:0})}

// --- formaggi
T('mozza','Mozzarella','for',.23,.11,paint(blob(.17,.14,1.25,.38,1.05,3,2),(x,y,z)=>C('#fffdf4').multiplyScalar(.97+.05*Math.sin(x*60)*Math.sin(z*50))),{ro:.3,ch:['#fff6de',.44]});
T('bufala','Ciliegine','for',.13,.2,paint(blob(.115,.03,1,.9,1,3,6),'#ffffff'),{ro:.18,ch:['#fffaf0',.3]});
T('filante','Formaggio filante','for',.14,.03,merge(...[0,1,2].map(i=>paint(tube([[-.13,.02,0],[0,.035,.03],[.13,.02,-.01]],.017,8,5).rotateY(i*1.1).translate(rnd(-.04,.04),i*.012,rnd(-.04,.04)),'#f8dc7e'))),{n:4,ro:.45,ch:['#fbdc7a',.27]});
T('cheddar','Fette di cheddar','for',.36,.03,paint(warp(new THREE.BoxGeometry(.5,.025,.5,8,1,8),v=>{v.y+=.02+Math.sin(v.x*7)*.012}),'#f79a1c'),{ro:.35,ch:['#fba62c',.5]});
T('gorgo','Gorgonzola','for',.16,.12,paint(blob(.13,.2,1.1,.65,1,3,7),(x,y,z)=>Math.sin(x*38+z*21)*Math.sin(z*44-y*30)>.42?'#58809a':'#f7efd2'),{ro:.45,ch:['#f1ecca',.33,'#6d93a5']});
T('ricotta','Ricotta','for',.17,.13,paint(blob(.14,.16,1,.6,1,3,8),'#fffefa'),{ro:.8,bk:'#ecd0a0',sh:.05});
T('grana','Scaglie di grana','for',.2,.03,paint(extr([[-.2,-.05],[-.05,-.12],[.16,-.07],[.2,.05],[.02,.1],[-.12,.08]],.012,.004),(x,y,z)=>C('#f2dc9c').multiplyScalar(.92+.12*Math.sin(x*80+z*60))),{n:2,ro:.7,bk:'#dcae62'});

// --- semi e aromi
const seed=(r,l,h,c,c2)=>paint(new THREE.SphereGeometry(r,8,6).scale(1,h,l).translate(0,r*h*.7,0),(x,y,z)=>c2&&(Math.sin(x*260)>.2)?c2:c);
T('sesamo','Sesamo','sem',.03,.015,seed(.017,1.7,.6,'#f3e2b8'),{n:14,cap:900,ro:.5,bk:'#dba860'});
T('papavero','Papavero','sem',.02,.015,seed(.013,1,1,'#2d3442'),{n:20,cap:900,ro:.7});
T('girasole','Girasole','sem',.06,.02,seed(.032,2,.5,'#cfc5a5'),{n:7,cap:500,bk:'#c99a5c'});
T('zucca','Semi di zucca','sem',.07,.02,seed(.042,1.8,.4,'#76904a'),{n:6,cap:500,bk:'#a89058'});
T('sale','Sale grosso','sem',.03,.03,paint(new THREE.BoxGeometry(.032,.028,.034).translate(0,.014,0),'#ffffff'),{n:10,cap:700,ro:.1,bk:'#fff',sh:0});
T('rosmarino','Rosmarino','sem',.16,.04,merge(paint(tube([[0,.02,-.17],[.01,.03,0],[0,.02,.17]],.007,6,5),'#7a6a45'),...Array.from({length:18},(_,i)=>paint(new THREE.SphereGeometry(.01,5,4).scale(1,.7,5.5).translate(0,0,.05).rotateY((i%2?1:-1)*.75).translate(0,.03,-.17+i*.019),'#55793f'))),{n:2,ro:.7,bk:'#7c7142'});
T('origano','Origano','sem',.03,.01,paint(new THREE.IcosahedronGeometry(.02,0).scale(1.3,.3,1).translate(0,.006,0),'#5f7a38'),{n:16,cap:900,ro:.9,bk:'#7a7040'});
T('noci','Noci','sem',.13,.1,paint(blob(.1,.0,1.2,.6,.9,3,1),(x,y,z)=>'#b9824c'),{n:2,ro:.7,bk:'#a87850'});
warp(TOPS[TOPS.length-1].g,v=>{const k=1+.16*Math.sin(v.x*70)*Math.cos(v.z*55);v.y*=k;v.x*=1+.06*Math.sin(v.z*80);if(Math.abs(v.x)<.012)v.y*=.7});
T('mandorle','Mandorle','sem',.1,.04,paint(blob(.055,.02,.8,.45,1.6,2,1),(x,y,z)=>Math.sin(x*200)>.3?'#9a5c2e':'#b8743d'),{n:3,ro:.6,bk:'#b8885c'});

// --- dolci e buffi
T('gocce','Gocce di cioccolato','dol',.05,.07,paint(lathe([[.0001,0],[.045,.004],[.048,.02],[.03,.045],[.01,.066],[.0001,.07]],12),'#4a2716'),{n:6,ro:.25,bk:'#b0a098'});
T('zuccherini','Zuccherini','dol',.04,.02,new THREE.CapsuleGeometry(.012,.06,3,6).rotateX(1.57).translate(0,.012,0),{n:14,cap:900,cols:['#e8352b','#ffcf2e','#2f7fe0','#ff7ab8','#4ab04c','#ffffff'],ro:.3,bk:'#f0e0d0'});
T('fragole','Fragole','dol',.2,.05,planar(extr(s=>{s.moveTo(0,-.23);s.bezierCurveTo(-.12,-.18,-.2,0,-.17,.1);s.bezierCurveTo(-.14,.19,-.05,.18,0,.14);s.bezierCurveTo(.05,.18,.14,.19,.17,.1);s.bezierCurveTo(.2,0,.12,-.18,0,-.23)},.035),.23),{tx:tex(g=>{g.fillStyle='#d61f26';g.fillRect(-1,-1,2,2);dot(g,0,.05,.55,'#ee6a60',.72);dot(g,0,0,.26,'#fbd3c6',.46);for(let i=0;i<34;i++){const a=i/34*TAU;dot(g,Math.cos(a)*.66,Math.sin(a)*.76,.025,'#f7d77c',.05,a)}}),ro:.25,bk:'#b87a72'});
T('banana','Banana','dol',.18,.07,disc(.18,.07),{tx:tex(g=>{g.fillStyle='#ead9a2';g.fillRect(-1,-1,2,2);dot(g,0,0,.9,'#fbf0c6');dot(g,0,0,.45,'#f2e0a0');for(let i=0;i<9;i++){const a=i/9*TAU;dot(g,Math.cos(a)*.25,Math.sin(a)*.25,.03,'#7c6238',.07,a+1.57)}}),bk:'#cf9a50'});
T('mirtilli','Mirtilli','dol',.08,.13,merge(paint(blob(.068,.02,1,.92,1,3,2),(x,y,z)=>C('#33437c').lerp(C('#8495c4'),.25+.25*Math.sin(x*50+z*40))),paint(new THREE.TorusGeometry(.02,.009,5,9).rotateX(1.57).translate(0,.122,0),'#1c2448')),{n:3,ro:.6,bk:'#8a6a80'});
T('lamponi','Lamponi','dol',.1,.15,merge(...[[0,.09,8,.03],[1,.078,7,.075],[2,.045,5,.115]].flatMap(([k,r,n,y])=>circ(r,n,(a,q)=>paint(new THREE.SphereGeometry(.03,8,6).translate(Math.cos(a+k)*q*.8,y,Math.sin(a+k)*q*.8),'#d42a52'))),paint(new THREE.SphereGeometry(.034,8,6).translate(0,.135,0),'#dd3a60')),{ro:.3,n:2,bk:'#a86070'});
T('marsh','Marshmallow','dol',.1,.13,lathe([[.0001,0],[.08,0],[.1,.02],[.102,.065],[.1,.11],[.08,.13],[.0001,.132]],18),{n:2,cols:['#ffffff','#ffc4da','#fff3b8','#cfe6ff'],ro:.9,bk:'#d9a468',sh:-.2});
T('uvetta','Uvetta','dol',.06,.05,paint(blob(.05,.26,1.2,.7,1,2,3),'#5c2f1e'),{n:5,ro:.35,bk:'#a08070'});
T('occhi','Occhietti di zucchero','dol',.11,.06,merge(paint(new THREE.SphereGeometry(.1,20,10,0,TAU,0,1.57).scale(1,.55,1),'#ffffff'),paint(new THREE.SphereGeometry(.05,16,8,0,TAU,0,1.57).scale(1,.5,1).translate(0,.043,.03),'#15131a'),paint(new THREE.SphereGeometry(.014,8,6).translate(.015,.066,.012),'#ffffff')),{ro:.2,bk:'#f3e3c8',sh:0,up:1});
T('candeline','Candeline','dol',.05,.45,merge(paint(new THREE.CylinderGeometry(.028,.028,.36,10,12).translate(0,.18,0),(x,y,z)=>Math.sin(y*50+Math.atan2(z,x))>0?'#ffffff':'#2f7fe0'),paint(new THREE.SphereGeometry(.026,8,8).scale(1,1.9,1).translate(0,.43,0),'#ffb01c')),{ro:.4,bk:'#fff',sh:0,up:1,late:1});
}
TOPS.forEach(t=>{t.m=new THREE.MeshStandardMaterial({vertexColors:true,map:t.tx||null,roughness:t.ro,side:t.ds?THREE.DoubleSide:THREE.FrontSide,envMapIntensity:.9});t.bc=C(t.bk)});
const TOP=Object.fromEntries(TOPS.map(t=>[t.id,t]));

// Salse: g lucidità, l grumi, o coprenza; k: velo (r uovo, g farina)
const SAUCES=[
['pomodoro','Pomodoro','#c22310',.75,.9,1],['pesto','Pesto','#4f7d1e',.6,1,.95],['bianca','Besciamella','#fbf0d8',.6,.25,1],['olio','Olio d\'oliva','#d8a91c',1,0,.35],
['ketchup','Ketchup','#b3120e',.95,.05,1],['maionese','Maionese','#fbeeb4',.8,.05,1],['bbq','Salsa barbecue','#5b1f10',.95,.1,1],['zuccacrema','Crema di zucca','#ee8a1c',.6,.35,1],
['nocciola','Crema di nocciole','#5a2e17',.9,.08,1],['pistacchio','Crema di pistacchio','#93ae45',.8,.2,1],['marmellata','Marmellata','#a80f2c',1,.7,.9],['miele','Miele','#e09a16',1,0,.6],
['rosa','Glassa rosa','#ff9cc6',.85,0,1],['azzurra','Glassa azzurra','#6cc0f5',.85,0,1],['gialla','Glassa gialla','#ffe04d',.85,0,1],['verde','Glassa verde','#86d66a',.85,0,1],['viola','Glassa viola','#a77be0',.85,0,1],['bianca2','Glassa bianca','#ffffff',.85,0,1],
['uovo','Uovo spennellato','#f0b63a',0,0,0,'#ff0000'],['farina','Farina','#ffffff',0,0,0,'#00ff00'],['velo','Zucchero a velo','#ffffff',0,0,0,'#00ff00']
].map(([id,name,c,g,l,o,k])=>({id,name,c,g,l,o,k}));
const SAUCE=Object.fromEntries(SAUCES.map(s=>[s.id,s]));
const FLOURS=[['bianca','Bianca','#f3e6cb','#e6b063','#fbf3df',0],['integrale','Integrale','#cdaa7c','#a9743c','#d9bf98',1],['mais','Mais','#f7dc83','#e6a83a','#fbe9a4',.35],['segale','Segale','#a88a6c','#7c5434','#b79c80',.8],['cacao','Cacao','#7b4c33','#57301d','#8a5b40',.1],['carbone','Carbone nero','#35333a','#2a272b','#4a474d',.1],['curcuma','Curcuma','#f4c22a','#dd9420','#f8d85e',.2],['rapa','Rapa rossa','#e2648c','#c25560','#ee8fac',.1],['spinaci','Spinaci','#9cbb5a','#a39a48','#b9d17c',.3],['alga','Alga azzurra','#7fb9d8','#8b9fa0','#a5d2e8',.1]
].map(([id,name,a,b,m,g])=>({id,name,a,b,m,g}));
