{
const $=q=>document.querySelector(q),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const L=JSON.parse($('#data').textContent),lang=document.documentElement.lang,rtl=lang=='ar'?-1:1;let pick=[[0],[0],[0]],size=null;
const text=()=>{const v=pick.map((p,i)=>p.map(j=>L.o[i][j]).join(lang=='ar'?'، ':', ')||'…');return L.m.replace(/\{(\d)\}/g,(_,i)=>v[i])};
const brief=()=>{const t=text();$('#out').textContent=t;$('#ml').href=`mailto:${L.mail}?subject=${encodeURIComponent('XTENDEV · '+L.o[0][pick[0][0]])}&body=${encodeURIComponent(t)}`};
$('#bf').onchange=()=>{pick=[0,1,2].map(i=>[...document.querySelectorAll(`[name=g${i}]:checked`)].map(e=>+e.value));brief()};
$('#bf').onsubmit=e=>e.preventDefault();
$('#cp').onclick=async()=>{try{await navigator.clipboard.writeText($('#out').textContent);$('#cp').textContent=L.ok}catch{getSelection().selectAllChildren($('#out'))}};
brief();
const seen=(el,f)=>{let on=false,last=0;const io2=new IntersectionObserver(([e])=>{const w=on;on=e.isIntersecting;if(on&&!w){last=performance.now();requestAnimationFrame(loop)}});io2.observe(el);const loop=t=>{if(!on)return;f(t/1000,Math.min(.05,Math.max(0,(t-last)/1000)));last=t;requestAnimationFrame(loop)}};

/* X en 3D */
try{
 const cv=$('#cv'),r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,.1,100),X=new THREE.Group();
 cam.position.z=15;sc.add(X);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 sc.add(new THREE.HemisphereLight('#ffffff','#1746ff',1.7));const sun=new THREE.DirectionalLight('#fff',2.6);sun.position.set(-5,7,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});sun.shadow.bias=-.002;sc.add(sun);
 const W=1.25,De=1.25,mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.38}),white=mat('#ffffff'),hot=mat('#ff5130'),blue=mat('#7fa0ff');
 const box=(w,h,m)=>{const s=new THREE.Shape(),k=.16,x=w/2,y=h/2;s.moveTo(-x+k,-y);s.lineTo(x-k,-y);s.quadraticCurveTo(x,-y,x,-y+k);s.lineTo(x,y-k);s.quadraticCurveTo(x,y,x-k,y);s.lineTo(-x+k,y);s.quadraticCurveTo(-x,y,-x,y-k);s.lineTo(-x,-y+k);s.quadraticCurveTo(-x,-y,-x+k,-y);const q=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:De,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:3}),m);q.geometry.translate(0,0,-De/2);q.castShadow=q.receiveShadow=true;return q};
 X.add(Object.assign(box(W,W,white),{}));X.children[0].rotation.z=Math.PI/4;
 const arms=[0,1,2,3].map(i=>{const a=new THREE.Group();a.rotation.z=Math.PI/4+i*Math.PI/2;const seg=[0,1,2].map(j=>{const m=box(W*(1-.0*j),W,j==2?hot:j==1?white:white);a.add(m);return m});const rod=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,1,20),blue);rod.rotation.z=Math.PI/2;rod.castShadow=true;a.add(rod);X.add(a);return{seg,rod}});
 let v=.22,ry=-.45,rx=.22,vy=0,drag=null,cx=0,cy=0,fit=1;const ext=$('#ext');
 size=()=>{const b=cv.getBoundingClientRect(),w=b.width,h=b.height;if(!w)return;r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();const H=2*15*Math.tan(Math.PI*16/180),VW=H*cam.aspect,s=w<=820;cx=s?0:rtl*VW*.25;cy=s?-H/2+(Math.min(w*.96,440)/h*H)*.56:-.55;fit=s?Math.min(VW/10.5,Math.min(w*.96,440)/h*H/10):Math.min(VW*.5/9.4,H/10.6);frame(0,0)};
 const frame=(t,dt)=>{const target=Math.min(1,ext.value/100+Math.max(0,scrollY)/700);v+=(target-v)*(calm?1:Math.min(1,dt*7));if(!drag&&!calm){ry+=vy*dt;vy*=.94}
  const g=v*1.15;arms.forEach(({seg,rod},i)=>{const p=calm?0:Math.sin(t*1.6+i*1.4)*.05;seg.forEach((m,j)=>m.position.x=(j+1)*(W+.1+g*.62+p*(j+1)*.4));const e=seg[2].position.x;rod.scale.y=e;rod.position.x=e/2});
  X.position.set(cx,cy,0);X.scale.setScalar(fit*(1.06-.2*v));X.rotation.set(rx,ry+(calm?0:Math.sin(t*.5)*.22),0);r.render(sc,cam)};
 cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag[0],dy=e.clientY-drag[1];drag=[e.clientX,e.clientY];ry+=dx*.008;vy=dx*.35;rx=Math.max(-.8,Math.min(.8,rx+dy*.005))};cv.onpointerup=cv.onpointercancel=()=>drag=null;
 const ro=new ResizeObserver(()=>size());ro.observe(cv);seen(cv,frame);
}catch(e){console.error(e);$('#pull').hidden=true}

/* R-Dash */
{let sp=0,on=false,cn=0;const gb=$('#gas'),lim=[0,18,36,56,80,108,190],rat=[0,125,68,45,33,26,21];const set=x=>{on=x;gb.classList.toggle('on',x)};
 gb.onpointerdown=e=>{gb.setPointerCapture(e.pointerId);set(true)};gb.onpointerup=gb.onpointercancel=gb.onblur=()=>set(false);gb.oncontextmenu=e=>e.preventDefault();gb.onkeydown=e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();set(true)}};gb.onkeyup=()=>set(false);
 seen(gb.parentElement,(t,dt)=>{sp=Math.max(0,Math.min(130,sp+(on?26*(1-sp/165):-13)*dt));let k=1;while(sp>lim[k])k++;const rpm=Math.max(850,sp*rat[k]),c=on?5.2+90/(sp+9)+sp*.02:0;cn+=(c-cn)*Math.min(1,dt*5);
 $('#spd').textContent=Math.round(sp);$('#arc').setAttribute('stroke-dasharray',`${sp/130*100} 200`);$('#rpm').textContent=Math.round(rpm/10)*10;$('#gear').textContent=sp<1&&!on?'N':k;$('#con').textContent=sp<3?'–':cn.toFixed(1).replace('.',lang=='en'?'.':',')});}

/* Tiko, dessiné par le moteur de la chaîne */
{const cv=$('#tk'),col=['#ef3350','#ff8a1f','#ffc922','#4cbf4a','#3f8cf4','#9457e8','#ff5fa2'];let from=col[4],to=col[4],at=-9,j=-9,i=4;
 const paint=()=>$('#cols').innerHTML=col.map((c,n)=>`<button type="button" id="c${n}" style="background:${c}" aria-label="${c}" aria-pressed="${n==i}"></button>`).join('');paint();
 const go=n=>{const t=performance.now()/1000;from=to;to=col[i=n];at=j=t;document.querySelectorAll('#cols button').forEach((b,m)=>b.setAttribute('aria-pressed',m==n));if(calm)draw(t+1)};
 $('#cols').onclick=e=>{if(e.target.id)go(+e.target.id.slice(1))};cv.onclick=()=>go((i+1)%col.length);
 const draw=t=>{const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=w*d|0){cv.width=w*d;cv.height=h*d}g=cv.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);const s=Math.min(w/760,h/760),u=cl((t-j)/.7),up=S(u*PI),bl=(t%3.7)/.16;
  tiko8(w/2,h-46*s,s*1.25,{t:calm?0:t,c:lerpc(from,to,sm(cl((t-at)/.45))),up:[0,0,0,0,0,0,0,0],by:-150*up,sq:1+.1*up,m:{o:.25+up*.6,w:.5},brow:.5,blink:bl<1?S(bl*PI):0,look:[rtl*.6,-.1],happy:u>.1&&u<1})};
 if(calm){draw(1);const rt=new ResizeObserver(()=>draw(1));rt.observe(cv)}else seen(cv,draw)}
}