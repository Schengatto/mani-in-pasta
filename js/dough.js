// L'impasto è un campo di altezze: modellare, incidere, lievitare e mordere cambiano tutti la stessa griglia.
const W=4.6,N=190,V=N+1,VV=V*V,CS=W/N,OUT=-.06,PX=512;
const gx=x=>(x/W+.5)*N, wx=i=>(i/N-.5)*W;
function blurF(a,n){const b=new Float32Array(VV);while(n--){for(let j=0;j<V;j++)for(let i=0;i<V;i++){const k=j*V+i;b[k]=(a[k]*4+a[i?k-1:k]+a[i<N?k+1:k]+a[j?k-V:k]+a[j<N?k+V:k])/8}a.set(b)}return a}
// distanza dal bordo di una sagoma disegnata su canvas
function distOf(draw){const c=canvas(V,g=>{g.translate(V/2,V/2);g.scale(N/W,N/W);g.fillStyle='#fff';g.strokeStyle='#fff';g.lineCap=g.lineJoin='round';draw(g)});const d=c.getContext('2d').getImageData(0,0,V,V).data,a=new Float32Array(VV);
for(let k=0;k<VV;k++){const m=d[k*4+3]/255;a[k]=m>=1?1e3:m}
const D=1.414;for(let j=1;j<V;j++)for(let i=1;i<N;i++){const k=j*V+i;if(a[k]>=1)a[k]=Math.min(a[k],a[k-1]+1,a[k-V]+1,a[k-V-1]+D,a[k-V+1]+D)}
for(let j=N-1;j>=0;j--)for(let i=N-1;i>0;i--){const k=j*V+i;if(a[k]>=1)a[k]=Math.min(a[k],a[k+1]+1,a[k+V]+1,a[k+V+1]+D,a[k+V-1]+D)}
for(let k=0;k<VV;k++)a[k]*=CS;return blurF(a,2)}
const fin=a=>{for(let k=0;k<VV;k++)if(a[k]<.004)a[k]=OUT;return blurF(a,1)};
const round=(d,w)=>{const t=1-clamp(d/w);return Math.sqrt(1-t*t)};
const flat=(draw,h,rh,rw)=>{const a=distOf(draw);for(let k=0;k<VV;k++){const d=a[k];if(d>0)a[k]=round(d,rw*.9)*(h+(rh-h)*Math.exp(-Math.pow(Math.max(0,d-rw*.8)/(rw*.55),2)))}return fin(a)};
const loaf=(draw,h,w)=>{const a=distOf(draw);for(let k=0;k<VV;k++)if(a[k]>0)a[k]=h*round(a[k],w);return fin(a)};
function dome(a,x,z,r,h=r,off=0,sx=1,rot=0){const R=r*Math.max(1,sx),c=Math.cos(rot),s=Math.sin(rot);for(let j=Math.max(0,Math.floor(gx(z-R)));j<=Math.min(N,gx(z+R)+1);j++)for(let i=Math.max(0,Math.floor(gx(x-R)));i<=Math.min(N,gx(x+R)+1);i++){const dx=wx(i)-x,dz=wx(j)-z,u=(dx*c+dz*s)/sx,v=dz*c-dx*s,q=1-(u*u+v*v)/(r*r);if(q>0){const y=off*Math.min(1,q*4)+h*Math.sqrt(q),k=j*V+i;if(y>a[k])a[k]=y}}}
const field=f=>{const a=new Float32Array(VV).fill(-.02);f(a);return fin(a)};
const run=(n,f)=>{for(let i=0;i<=n;i++)f(i/n)};
const circle=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const star=(g,R,r,n)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=i/n*Math.PI-1.5708,q=i%2?r:R;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();g.lineWidth=.3;g.stroke()};
const heart=(g,s)=>{g.save();g.scale(s,s);g.beginPath();g.moveTo(0,1);g.bezierCurveTo(-1.5,.05,-1.05,-1.05,-.45,-.95);g.bezierCurveTo(-.15,-.9,0,-.65,0,-.5);g.bezierCurveTo(0,-.65,.15,-.9,.45,-.95);g.bezierCurveTo(1.05,-1.05,1.5,.05,0,1);g.fill();g.restore()};
const wavy=(g,r)=>{g.beginPath();for(let i=0;i<90;i++){const a=i/90*TAU,q=r*(1+.012*Math.sin(a*3+1)+.009*Math.sin(a*7)+.006*Math.sin(a*13));g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.fill()};
const dimple=(a,n)=>{const P=[];run(n,t=>{});for(let z=-1.2;z<1.3;z+=.42)for(let x=-1.7;x<1.8;x+=.42)P.push([x+rnd(-.07,.07)+(Math.round(z/.42)&1)*.2,z+rnd(-.07,.07)]);for(const[x,z]of P)stamp(x,z,.2,(k,g)=>{if(a[k]>.1)a[k]=lerp(a[k],.09,g*.9)});return a};
function stamp(x,z,r,f){for(let j=Math.max(0,Math.floor(gx(z-r)));j<=Math.min(N,gx(z+r)+1);j++)for(let i=Math.max(0,Math.floor(gx(x-r)));i<=Math.min(N,gx(x+r)+1);i++){const d=Math.hypot(wx(i)-x,wx(j)-z)/r;if(d<1)f(j*V+i,(1-d*d)*(1-d*d),d)}}
// kind p pizza b pane, ye lievitazione, bu bolle, le macchie di forno a legna, T gradi e M minuti veri
const SHAPES=[
['napo','Pizza tonda','p',()=>flat(g=>wavy(g,1.95),.07,.2,.32),.7,1,1,430,1.5],
['romana','Pizza sottile','p',()=>flat(g=>wavy(g,2.05),.05,.1,.14),.35,.6,.6,350,3],
['teglia','Pizza in teglia','p',()=>flat(g=>{g.beginPath();g.roundRect(-2.05,-1.45,4.1,2.9,.25);g.fill()},.13,.22,.2),.7,.5,.25,250,14],
['cuorep','Pizza a cuore','p',()=>flat(g=>heart(g,1.75),.07,.24,.26),.7,1,.8,430,1.5],
['stella','Pizza a stella','p',()=>flat(g=>star(g,1.95,1.05,5),.07,.24,.24),.7,1,.8,430,1.5],
['orso','Pizza orsetto','p',()=>flat(g=>{circle(g,0,.25,1.6);circle(g,-1.2,-1.15,.62);circle(g,1.2,-1.15,.62)},.07,.24,.25),.7,.9,.7,430,1.5],
['calzone','Calzone','p',()=>{const a=loaf(g=>{g.beginPath();g.ellipse(0,-.75,1.95,1.75,0,0,Math.PI);g.closePath();g.fill()},.5,.75);run(26,t=>{const A=.1+t*2.94;dome(a,Math.cos(A)*1.83,-.75+Math.sin(A)*1.63,.13,.13)});return blurF(a,1)},.4,.8,.8,400,4],
['focaccia','Focaccia','p',()=>dimple(loaf(g=>{g.beginPath();g.roundRect(-2,-1.4,4,2.8,.5);g.fill()},.27,.28),30),.75,.7,.15,230,20],
['pagnotta','Pagnotta','b',()=>loaf(g=>wavy(g,1.45),.82,1.35),.45,.3,.1,230,45],
['filone','Filone','b',()=>loaf(g=>{g.beginPath();g.ellipse(0,0,2,.92,0,0,TAU);g.fill()},.66,.85),.5,.3,.1,230,40],
['baguette','Baguette','b',()=>field(a=>{for(const z of[-.95,0,.95])run(80,t=>{const x=(t-.5)*3.9;dome(a,x,z,.34*Math.pow(1-Math.pow(Math.abs(t*2-1),4),.4)+.03,.36)})}),.5,.2,.1,240,25],
['panini','Panini','b',()=>field(a=>{for(const[x,z]of[[-.78,-.78],[.78,-.78],[-.78,.78],[.78,.78]])dome(a,x,z,.8,.6)}),.5,.1,.05,210,18],
['treccia','Treccia','b',()=>field(a=>{for(let s=0;s<3;s++)run(170,t=>{const p=t*Math.PI*5+s*TAU/3,e=Math.sqrt(Math.sin(Math.PI*clamp(t*.94+.03)));dome(a,(t-.5)*3.7,Math.sin(p)*.42*e,.12+.24*e,.1+.24*e,.13*(1+Math.sin(p*2+.9))*e)})}),.4,.05,.05,190,30],
['ciambella','Ciambella','b',()=>field(a=>run(140,t=>dome(a,Math.cos(t*TAU)*1.2,Math.sin(t*TAU)*1.2,.62,.58))),.4,.15,.05,200,30],
['pretzel','Pretzel','b',()=>field(a=>{const P=[[.55,1.25],[-.1,.35],[-1.05,-.35],[-1.75,-.1],[-1.6,-1],[-.7,-1.35],[0,-.75]];const L=[...P,...P.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];const cv=new THREE.CatmullRomCurve3(L.map(p=>new THREE.Vector3(p[0],0,-p[1]*-1)));run(260,t=>{const p=cv.getPointAt(t),m=Math.abs(t-.5)*2;const ov=t<.2||t>.8?(t<.5?.17:.05):0;dome(a,p.x,p.z,.16+.14*(1-m*m),.17+.13*(1-m*m),ov)})}),.4,.05,0,210,15],
['rosetta','Rosetta','b',()=>{const a=loaf(g=>circle(g,0,0,1.35),.72,1.1);for(let k=0;k<VV;k++)if(a[k]>0){const x=wx(k%V),z=wx(k/V|0),r=Math.hypot(x,z),q=Math.abs(Math.sin(Math.atan2(z,x)*2.5+r*.5));a[k]-=.2*Math.exp(-q*q*60*r)*sst(.3,.5,r);a[k]-=.16*Math.exp(-Math.pow((r-.36)/.06,2))}return blurF(a,1)},.4,.2,.05,220,20],
['cornetto','Cornetto','b',()=>field(a=>run(300,t=>{const A=Math.PI*(1.08+t*.84),m=1-Math.abs(t*2-1),st=(t*9)%1,r=(.16+.5*Math.pow(m,.8))*(1.03-.13*st);dome(a,Math.cos(A)*1.4,.65+Math.sin(A)*1.35,r,r*.95)})),.5,.05,0,190,18],
['tartaruga','Tartaruga','b',()=>field(a=>{dome(a,0,0,1.25,.8);dome(a,0,-1.5,.45,.45);for(const[x,z]of[[-1.05,-.95],[1.05,-.95],[-1.05,.95],[1.05,.95]])dome(a,x,z,.42,.32);dome(a,0,1.35,.2,.18)}),.35,.1,.05,200,30],
['riccio','Riccio','b',()=>field(a=>{dome(a,-.2,0,1.2,.8,0,1.3);dome(a,1.5,0,.55,.45,0,1.2);dome(a,2.05,0,.13,.38);for(let i=0;i<60;i++){const q=i*2.4,r=1.02*Math.sqrt((i+.5)/60),x=-.4+Math.cos(q)*r*1.2,z=Math.sin(q)*r;dome(a,x,z,.12,.16,Math.sqrt(Math.max(0,1-Math.pow((x+.2)/1.56,2)-Math.pow(z/1.2,2)))*.8)}}),.3,.05,.05,200,28],
['pesce','Pesce','b',()=>field(a=>{dome(a,.3,0,.85,.55,0,1.75);run(24,t=>{for(const s of[-1,1])dome(a,-1.05-t*.75,s*t*.7,.24+.12*t,.3)});dome(a,.2,-.85,.35,.22,0,1.5,.2);dome(a,.2,.85,.35,.22,0,1.5,-.2);for(let i=0;i<4;i++)run(30,t=>{const A=(t-.5)*2;dome(a,.75-i*.4+Math.cos(A)*.25,Math.sin(A)*.5,.045,.05,Math.sqrt(Math.max(0,1-Math.pow((.45-i*.4+Math.cos(A)*.25)/1.49,2)-Math.pow(Math.sin(A)*.5/.85,2)))*.55)})}),.35,.05,.05,200,28],
['grissini','Grissini','b',()=>field(a=>{for(let i=0;i<7;i++)run(90,t=>dome(a,(t-.5)*3.8,(i-3)*.5+Math.sin(t*7+i)*.04,.15,.16))}),.4,.1,.05,200,15],
['inventa','Inventa tu','b',()=>loaf(g=>circle(g,0,0,.75),.4,.6),.5,.4,.1,220,30]
].map(([id,name,kind,f,ye,bu,le,T,M])=>({id,name,kind,f,ye,bu,le,T,M}));
const SHAPE=Object.fromEntries(SHAPES.map(s=>[s.id,s]));
SHAPE.lettera={id:'lettera',name:'Una scritta',kind:'b',ye:.4,bu:.1,le:.05,T:210,M:18,f:()=>loaf(g=>{g.textBaseline='middle';const w=[...D.word],F=z=>g.font=`800 ${z}px Grandstander,"Trebuchet MS",sans-serif`,tot=z=>{F(z);return w.reduce((t,c)=>t+g.measureText(c).width,0)+(w.length-1)*.2};let z=3.4;for(let i=0;i<4;i++)z*=Math.min(1,3.9/tot(z));let x=-tot(z)/2;g.lineWidth=.05;for(const c of w){g.fillText(c,x,z*.06);g.strokeText(c,x,z*.06);x+=g.measureText(c).width+.2}},.34,.2)};

// rumore ripetibile: R morbido, G fine, B bolle, A grana
const noiseTex=(()=>{const S=256,d=new Uint8Array(S*S*4),lat=(n)=>{const a=Array.from({length:n*n},()=>Math.random());return(u,v)=>{const x=u*n,y=v*n,i=x|0,j=y|0,f=x-i,h=y-j,s=f*f*(3-2*f),t=h*h*(3-2*h),q=(a1,b1)=>a[(b1%n)*n+a1%n];return lerp(lerp(q(i,j),q(i+1,j),s),lerp(q(i,j+1),q(i+1,j+1),s),t)}};
const A=[4,8,16,32].map(lat),B=[24,48,96].map(lat),pts=Array.from({length:90},()=>[Math.random(),Math.random(),rnd(.5,1.3)]);
for(let j=0;j<S;j++)for(let i=0;i<S;i++){const u=i/S,v=j/S;let r=0,g=0,w=.5;for(const f of A){r+=f(u,v)*w;w*=.55}w=.5;for(const f of B){g+=f(u,v)*w;w*=.6}let m=9;for(const p of pts){let x=Math.abs(p[0]-u),y=Math.abs(p[1]-v);x=Math.min(x,1-x);y=Math.min(y,1-y);m=Math.min(m,Math.hypot(x,y)*p[2])}d.set([r/1.0*255/1.05,g/.98*255,clamp(1-m/.07)*255,Math.random()*255],(j*S+i)*4)}
const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();

const layer=bg=>{const c=canvas(PX);const g=c.getContext('2d');const t=new THREE.CanvasTexture(c);t.flipY=false;t.premultiplyAlpha=true;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;const L={c,g,t,clear(){g.globalCompositeOperation='source-over';g.clearRect(0,0,PX,PX);if(bg){g.fillStyle=bg;g.fillRect(0,0,PX,PX)}t.needsUpdate=true}};L.clear();return L};
const mkLayers=()=>({S:layer(),P:layer(),K:layer('#000'),C:layer()});

function doughMat(L){
const u={uS:{value:L.S.t},uP:{value:L.P.t},uK:{value:L.K.t},uC:{value:L.C.t},uN:{value:noiseTex},uB:{value:0},uA:{value:C('#f3e6cb')},uG:{value:C('#e6b063')},uI:{value:C('#fbf3df')},uGr:{value:0},uLe:{value:1},uHm:{value:.3},uF:{value:0}};
const m=new THREE.MeshStandardMaterial({roughness:.8,envMapIntensity:.8});
m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aE;varying float vE,vY;varying vec2 vP,vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvE=aE;vY=position.y;vP=uv;vQ=uv-normal.xz*position.y/4.6;');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying float vE,vY;varying vec2 vP,vQ;uniform sampler2D uS,uP,uK,uC,uN;uniform vec3 uA,uG,uI;uniform float uB,uGr,uLe,uHm,uF;
float gS,gC,gCut,gFl,gWa;vec4 gProp;
float cutOf(float c){float r=smoothstep(.05,.7,uB);return smoothstep(mix(.72,.22,r),mix(.95,.6,r),c);}
float detail(vec2 p){vec2 w=p+vQ-vP;
 float n=texture2D(uN,w*9.).g,l=texture2D(uN,w*3.).r,b=texture2D(uN,w*5.).b;
 vec4 s=texture2D(uS,p);vec4 q=texture2D(uP,p);q.rgb/=max(q.a,.01);
 gProp=q;gS=smoothstep(.12,.5,s.a+(texture2D(uN,p*7.).g-.5)*.5*s.a);
 float ca=texture2D(uC,p).a;float m=smoothstep(.12,.75,uB);
 float th=mix(1.02,.3,m);gC=smoothstep(th,th+.2,ca+(l-.5)*.25)*step(.01,m);
 vec3 k=texture2D(uK,p).rgb;gCut=cutOf(k.b);gFl=k.g;gWa=k.r;
 float d=.012*n+.02*b*smoothstep(.4,1.,uB)*(1.-gS);
 d+=gCut*texture2D(uN,p*14.).g*.05*uB;
 d=mix(d,.02+.035*n*q.g*(1.-.3*uB)+.012*l,gS);
 d=mix(d,.05+.02*l+.012*b,gC);
 return d;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}`)
.replace('#include <color_fragment>',`
if(vY<-.004)discard;
float e0=1./512.;float dx=detail(vP+vec2(e0,0.)),dz=detail(vP+vec2(0.,e0)),d0=detail(vP);
vec2 bump=vec2(dx-d0,dz-d0)/(e0*${W.toFixed(1)});
float nR=texture2D(uN,vQ*3.).r,nG=texture2D(uN,vQ*13.).g,nB=texture2D(uN,vQ*4.+.3).b,nA=texture2D(uN,vP*2.1).a;
float hh=clamp(vY/uHm,0.,1.2);
float t=uB+(hh-.45)*.26+(nR-.5)*.42+gWa*.2*uB-gCut*.45-gFl*.12-max(gS,gC)*.1;
vec3 brown=uG*vec3(.46,.25,.13);
vec3 col=uA*(.94+.1*nG);
col=mix(col,uG,smoothstep(.18,.62,t));
col=mix(col,brown,smoothstep(.55,1.12,t));
float sp=smoothstep(.45,.85,nB+(nG-.5)*.5)*smoothstep(.7,1.05,t)*uLe;
col=mix(col,uG*vec3(.13,.08,.06),sp*.85);
col=mix(col,vec3(.018,.012,.01),smoothstep(1.2,1.62,t));
float gr=smoothstep(.7,.8,texture2D(uN,vP*3.7).a)*uGr;col=mix(col,col*vec3(.55,.42,.32),gr*.55);
col=mix(col,mix(uI,uG,.35*uB)*(.8+.3*nG),gCut*.8);
col*=mix(.72,1.,smoothstep(0.,.09,vY+vE));
float fl=smoothstep(.1,.95,gFl*.62+(nG-.5)*.9*step(.02,gFl)+(nR-.5)*.5*step(.02,gFl))*(1.-gCut);col=mix(col,vec3(.93,.9,.85),fl*.9);
float ro=mix(.82,.58,smoothstep(.4,1.,uB));ro=mix(ro,.24,gWa*.85);col=mix(col,col*vec3(1.,.86,.55),gWa*.35);
vec4 sT=texture2D(uS,vP);vec3 sc=lin(sT.rgb/max(sT.a,.01));
sc*=.72+.5*texture2D(uN,vP*8.).g*(.3+gProp.g)-.35*gProp.g*smoothstep(.5,.75,texture2D(uN,vP*4.).r);sc*=mix(vec3(1.),vec3(.78,.66,.6),smoothstep(.4,1.2,uB)*(1.-uF));
sc=mix(sc,vec3(.02,.012,.01),smoothstep(1.25,1.65,uB+(nR-.5)*.5)*(1.-uF));
float so=gS*gProp.b;col=mix(col,sc,so);col=mix(col,col*vec3(1.,.9,.6),gS*(1.-gProp.b)*.6);
ro=mix(ro,mix(.75,.16,gProp.r),gS);
vec4 cT=texture2D(uC,vP);vec3 cc=lin(cT.rgb/max(cT.a,.01));
float cb=smoothstep(.55,.8,nR*.55+nB*.5+uB*.28-.12)*smoothstep(.7,1.1,uB);
cc=mix(cc,cc*vec3(.72,.4,.14),cb*.85);cc=mix(cc,vec3(.03,.018,.012),smoothstep(1.28,1.7,uB+(nR-.5)*.6));
col=mix(col,cc,gC*.96);ro=mix(ro,.3,gC);
float crumb=smoothstep(.03,.12,vE);
vec3 cr=mix(uI,uG,.22)*(.9+.25*nG);cr*=1.-.35*smoothstep(.35,.7,texture2D(uN,vP*17.+vY*3.).b);
col=mix(col,cr,crumb);ro=mix(ro,.95,crumb);bump*=1.-crumb*.5;
diffuseColor.rgb=col;`)
.replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;')
.replace('#include <normal_fragment_maps>','{vec3 g=(viewMatrix*vec4(bump.x,0.,bump.y,0.)).xyz;normal=normalize(normal-(g-normal*dot(g,normal)));}');
};return{m,u}}

function doughGeo(){const g=new THREE.BufferGeometry(),p=new Float32Array(VV*3),uv=new Float32Array(VV*2),ix=new Uint32Array(N*N*6);for(let j=0,k=0;j<V;j++)for(let i=0;i<V;i++,k++){p[k*3]=wx(i);p[k*3+2]=wx(j);uv[k*2]=i/N;uv[k*2+1]=j/N}
for(let j=0,q=0;j<N;j++)for(let i=0;i<N;i++){const a=j*V+i,b=a+1,c=a+V,d=c+1;if((i+j)&1){ix.set([a,c,b,b,c,d],q)}else ix.set([a,c,d,a,d,b],q);q+=6}
g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(VV*3),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('aE',new THREE.BufferAttribute(new Float32Array(VV),1));g.setIndex(new THREE.BufferAttribute(ix,1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),4);return g}
function fillGeo(g,H,E){const p=g.attributes.position.array,n=g.attributes.normal.array;for(let j=0,k=0;j<V;j++)for(let i=0;i<V;i++,k++){p[k*3+1]=H[k];const a=(H[i?k-1:k]-H[i<N?k+1:k])/(2*CS),b=(H[j?k-V:k]-H[j<N?k+V:k])/(2*CS),l=1/Math.sqrt(a*a+b*b+1);n[k*3]=a*l;n[k*3+1]=l;n[k*3+2]=b*l}if(E){g.attributes.aE.array.set(E);g.attributes.aE.needsUpdate=true}g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}

// stato dell'impasto in gioco
const D={L:mkLayers(),base:new Float32Array(VV),H:new Float32Array(VV),F:new Float32Array(VV),E:new Float32Array(VV),load:new Float32Array(VV),cut:new Float32Array(VV),bub:new Float32Array(VV),shape:SHAPE.napo,flour:FLOURS[0],yeast:1,size:1,bake:0,word:'CIAO',geo:doughGeo()};
Object.assign(D,doughMat(D.L));D.mesh=new THREE.Mesh(D.geo,D.m);D.mesh.castShadow=D.mesh.receiveShadow=true;
D.small=canvas(V);D.sg=D.small.getContext('2d',{willReadFrequently:true});
function readLayer(L,ch,out,f=1){D.sg.clearRect(0,0,V,V);D.sg.drawImage(L.c,0,0,V,V);const d=D.sg.getImageData(0,0,V,V).data;for(let k=0;k<VV;k++)out[k]=Math.max(f===1?0:out[k],d[k*4+ch]/255*Math.abs(f));return out}
function mkBubbles(){const b=D.bub.fill(0),n=D.shape.kind==='p'?46:26;for(let i=0,t=0;i<n&&t<900;t++){const x=rnd(-2.2,2.2),z=rnd(-2.2,2.2);if(at(D.base,x,z)<.06)continue;i++;const r=rnd(.07,.24);stamp(x,z,r,(k,g)=>{b[k]=Math.max(b[k],g*r*.42)})}}
function at(a,x,z){const u=clamp(gx(x),0,N-.001),v=clamp(gx(z),0,N-.001),i=u|0,j=v|0,f=u-i,h=v-j,k=j*V+i;return(a[k]*(1-f)+a[k+1]*f)*(1-h)+(a[k+V]*(1-f)+a[k+V+1]*f)*h}
function refresh(){const{base,H,E,load,cut,bub,shape}=D,ri=sst(.02,.7,D.bake),yk=shape.ye*[.35,1,1.7][D.yeast]*ri,bu=shape.bu*[.5,1,1.5][D.yeast]*ri,t0=lerp(.72,.22,ri),t1=lerp(.95,.6,ri);let mx=.05;
for(let k=0;k<VV;k++){let h=base[k];if(h>0){const l=load[k];h=h*(1+yk*(1-.8*l))+bub[k]*bu*(1-.7*l)*Math.min(1,h*9);const c=cut[k];if(c>.05){const s=sst(t0,t1,c);h-=s*Math.min(h*.42,.07+.1*ri);h+=sst(t0-.2,t0,c)*(1-s)*.05*ri}h+=l*.012;if(h>mx)mx=h}const e=E[k];D.F[k]=h;H[k]=e?lerp(h,OUT*2,e):h}
D.u.uHm.value=mx;D.u.uB.value=D.bake;fillGeo(D.geo,H,E);const s=1+.05*ri*shape.ye;D.mesh.scale.set(s,1,s);D.sc=s}
function setFlour(f,u=D.u){u.uA.value.set(f.a);u.uG.value.set(f.b);u.uI.value.set(f.m);u.uGr.value=f.g}

// palla grezza: k 0..1 = quanto è stata lavorata (sempre più liscia e larga)
function ballBase(k){const a=distOf(g=>circle(g,0,0,1.12+.18*k)),L=1-k;for(let i=0;i<VV;i++)if(a[i]>0){const x=wx(i%V),z=wx(i/V|0);a[i]=(.86-.16*k)*round(a[i],1)*(1+L*(.13*Math.sin(x*7+1)*Math.cos(z*6)+.1*Math.sin(x*13-z*11+2)))}return fin(a)}
