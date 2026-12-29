/* The seven tools as small working models. makeTools gives one scene per card; draw(renderer,i,...) paints it. */
function makeTools(THREE,o){o=o||{};
const V=(x,y,z)=>new THREE.Vector3(x,y,z),mix=(a,b,t)=>a+(b-a)*t,cl=x=>Math.max(0,Math.min(1,x)),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
let sd=11;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const M={},mat=(k,p)=>M[k]=new THREE.MeshStandardMaterial(Object.assign({roughness:.75,metalness:0},p||{}));
for(const k of["white","paper","grey","ink","blue","sand","rose","mint","wood","line","idle","off"])mat(k);mat("road",{roughness:.55});mat("gold",{roughness:.4,metalness:.15});mat("glass",{transparent:true,opacity:.42,roughness:.2});mat("letter");mat("flap");
M.sweep=new THREE.MeshBasicMaterial({transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false});M.shade=new THREE.ShadowMaterial({opacity:.17});
const TH={light:{white:"#ffffff",paper:"#ffffff",grey:"#b9bec8",ink:"#26262a",blue:"#4fa3d1",sand:"#ffd98a",rose:"#ffb59a",mint:"#8fcf9f",wood:"#f3dcb8",line:"#8d93a0",idle:"#dfe2e8",off:"#c6cad3",road:"#ff4d12",gold:"#ffc23d",glass:"#ff4d12",letter:"#737a8b",flap:"#565d6d",sweep:"#ff4d12",shade:.17,hs:"#ffffff",hg:"#d9d2c6",hi:.62,si:.62,er:.14},
 dark:{white:"#c9ccd6",paper:"#e6e7ec",grey:"#5c6170",ink:"#0d0d10",blue:"#3b8fc4",sand:"#d9b35f",rose:"#d98b70",mint:"#5fa473",wood:"#8a7050",line:"#7b8190",idle:"#4b4f5c",off:"#5a5f6c",road:"#ff5a1f",gold:"#ffc23d",glass:"#ff5a1f",letter:"#6a7182",flap:"#4d5362",sweep:"#ff7a45",shade:.42,hs:"#dfe6f6",hg:"#3a3a44",hi:.62,si:.7,er:.3}};
const C=(c,h)=>c.set(h).convertSRGBToLinear();
/* a box with soft edges, centred */
const rbs={},rb=(w,h,d,r)=>{const k=[w,h,d,r].join();if(rbs[k])return rbs[k];r=Math.min(r==null?.12:r,w/2-.001,h/2-.001,d/2-.001);const x=w/2-r,y=h/2-r,s=new THREE.Shape(),q=r*.999,X=x+r-q,Y=y+r-q;s.moveTo(-X,-Y-0);s.lineTo(X,-Y);s.lineTo(X,Y);s.lineTo(-X,Y);s.lineTo(-X,-Y);const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:2});g.translate(0,0,-(d-2*r)/2);return rbs[k]=g};
const scenes=[],lights=[],sws=[];
const scene=(hw,hh,az,el,ty,floor)=>{const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,1,200),hemi=new THREE.HemisphereLight(0xffffff,0xffffff,.6),sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(-7,13,9);sun.castShadow=true;sun.shadow.mapSize.set(o.low?512:1024,o.low?512:1024);Object.assign(sun.shadow.camera,{left:-hw*1.4,right:hw*1.4,top:hw*1.4,bottom:-hw*1.4,near:1,far:45});sun.shadow.bias=-.002;sun.shadow.normalBias=.04;sun.shadow.radius=3;S.add(hemi,sun);lights.push([hemi,sun]);
  if(floor!==false){const f=new THREE.Mesh(new THREE.PlaneGeometry(80,80),M.shade);f.rotation.x=-Math.PI/2;f.receiveShadow=true;S.add(f)}
  const q={S,cam,hw,hh,az,el,ty,upd(){}};q.add=(g,m,x,y,z,p)=>{const a=new THREE.Mesh(g,m);a.position.set(x||0,y||0,z||0);a.castShadow=a.receiveShadow=true;(p||S).add(a);return a};q.group=(x,y,z,p)=>{const g=new THREE.Group();g.position.set(x||0,y||0,z||0);(p||S).add(g);return g};scenes.push(q);return q};
/* values that glide towards where they should be */
const glide=()=>{let v=null;return(t,to,k)=>v=v==null||k==null?to:v+(to-v)*k};
const tick=(q,p,k)=>{const g=q.group(0,0,0,p);const a=q.add(rb(.14,.36,.14,.05),M.white,-.17,-.06,0,g),b=q.add(rb(.14,.68,.14,.05),M.white,.1,.06,0,g);a.rotation.z=.75;b.rotation.z=-.72;g.scale.setScalar(k||1);return g};

/* 1. letters: one claim steps out of the crowd */
{const NX=19,NY=11,N=NX*NY,q=scene(7.95,5.2,0,.05,0,false),g=rb(.82,.56,.07,.03),I=new THREE.InstancedMesh(g,M.letter,N),fs=new THREE.Shape();fs.moveTo(-.36,.23);fs.lineTo(.36,.23);fs.lineTo(0,-.05);fs.lineTo(-.36,.23);const F=new THREE.InstancedMesh(new THREE.ShapeGeometry(fs),M.flap,N);I.castShadow=I.receiveShadow=true;I.frustumCulled=F.frustumCulled=false;q.S.add(I,F);
  const T=[[[3,7],[5,4],[8,6],[10,3],[13,6],[15,4]],[[4,3],[6,6],[9,4],[11,7],[14,5],[15,8]],[[3,5],[6,3],[8,7],[11,5],[13,3],[15,7]]];
  const big=[],rod=[];for(let i=0;i<6;i++){const p=q.group();q.add(rb(1.5,1.02,.12,.05),M.road,0,0,0,p);const f=q.add(new THREE.ShapeGeometry(fs),M.white,0,0,.066,p);f.scale.set(1.78,1.78,1);f.castShadow=false;big.push([p,V(0,0,0),0]);if(i){const c=q.add(new THREE.CylinderGeometry(.045,.045,1,8),M.road);c.castShadow=false;rod.push(c)}}
  const pos=(x,y,t)=>V((x-(NX-1)/2)*1.02+Math.sin(y*1.7)*.08,(y-(NY-1)/2)*.94,Math.sin(x*.5+t*.6)*.35+Math.cos(y*.7+t*.45)*.3-(Math.pow((x-(NX-1)/2)/9,2))*1.6);
  const m=new THREE.Matrix4(),up=V(0,1,0),d=V(0,0,0),e=new THREE.Euler();let was=-1,t0=-9;
  q.upd=(t,s)=>{if(s.claim!==was){was=s.claim;t0=was<0||t0===-9&&!s.play?-9:t}const on=T[s.claim];for(let y=0,i=0;y<NY;y++)for(let x=0;x<NX;x++,i++){const p=pos(x,y,t),h=on.findIndex(c=>c[0]===x&&c[1]===y);m.makeRotationFromEuler(e.set(Math.sin(t*.5+x)*.05,Math.sin(x*.5+t*.6)*.12,0));m.setPosition(p);if(h>=0)m.scale(d.setScalar(.001));I.setMatrixAt(i,m);m.multiply(FM);F.setMatrixAt(i,m)}I.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=true;
    big.forEach((b,i)=>{const f=s.play?sm(0,1,(t-t0-i*.13)/.7):1,p=pos(on[i][0],on[i][1],t);b[0].position.set(p.x,p.y,mix(p.z,3+Math.sin(t*.9+i)*.12,f));b[0].scale.setScalar(mix(.55,1,f));b[0].rotation.set(0,-p.x*.03,Math.sin(t*.7+i*2)*.03);b[2]=f});
    rod.forEach((c,i)=>{const a=big[i][0].position,b=big[i+1][0].position,f=big[i+1][2];d.subVectors(b,a);const L=d.length()*f;c.position.copy(a).addScaledVector(d,f/2);c.position.z-=.1;c.scale.set(1,Math.max(.001,L),1);c.quaternion.setFromUnitVectors(up,d.normalize())})};
  const FM=new THREE.Matrix4().makeTranslation(0,0,.037)}

/* 2. plan: the date moves, the bars fill, the building grows */
{const q=scene(7.8,3.6,-.3,.4,1.55),B=[[0,24],[16,30],[34,28],[52,30],[72,28]],K=["blue","sand","mint","rose","blue"],W=8.6,X0=-6.6,done=[];q.add(rb(9.5,.3,5.1,.12),M.white,-2.3,.15,0);
  B.forEach(([a,w],n)=>{const x=X0+a/100*W,l=w/100*W,z=-1.85+n*.92;q.add(rb(l,.34,.56,.1),M.idle,x+l/2,.47,z);const g=q.add(rb(1,.62,.6,.02),M[K[n]],0,.6,z);done.push([g,x,l,a,w])});
  const D=q.group();q.add(rb(.07,2.3,5.2,.03),M.glass,0,1.45,0,D).castShadow=false;q.add(new THREE.SphereGeometry(.27,18,14),M.road,0,2.75,2.5,D);q.add(new THREE.CylinderGeometry(.05,.05,2.5,8),M.road,0,1.5,2.5,D);
  const fl=[];q.add(rb(3.4,.3,3.4,.12),M.white,4.9,.15,0);for(let i=0;i<7;i++){const g=q.group(4.9,.3+i*.62,0);q.add(rb(2.5,.16,2.5,.04),M.white,0,.56,0,g);for(const x of[-1,1])for(const z of[-1,1])q.add(rb(.2,.5,.2,.03),M.grey,x,.25,z,g);q.add(rb(1.9,.44,1.9,.03),i%2?M.blue:M.sand,0,.24,0,g);fl.push(g)}
  const go=glide();let v=58;q.upd=(t,s,k)=>{v=go(t,s.plan,k==null?null:Math.min(1,k*9));done.forEach(([g,x,l,a,w])=>{const f=Math.max(.001,cl((v-a)/w))*l;g.scale.x=f;g.position.x=x+f/2;g.visible=f>.03});D.position.x=X0+v/100*W;fl.forEach((g,i)=>{const f=sm(i/7,(i+1)/7,v/100);g.visible=f>.02;g.scale.setScalar(Math.max(.01,.6+.4*f));g.position.y=.3+i*.62+(1-f)*1.1})}}

/* 3. payment: only approved items rise and fill the certificate */
{const q=scene(3.9,3.1,0,.36,1.65),PW=[88,62,76,46],it=[];q.add(rb(7.4,.3,2.6,.12),M.white,0,.15,.6);q.add(rb(7.4,3.3,.3,.12),M.white,0,1.85,-1.25);q.add(rb(6.4,.62,.12,.06),M.idle,0,1.05+1.65,-1.05);const bar=q.add(rb(1,.62,.2,.02),M.road,0,2.7,-1);for(const[y,w]of[[1.95,4.2],[1.55,3.1]])q.add(rb(w,.13,.06,.03),M.off,-3.2+w/2,y,-1.08);
  for(let i=0;i<4;i++){const h=.55+PW[i]/88*.75,g=q.group(-2.7+i*1.8,.3,.7),a=q.add(rb(1.25,h,1.25,.13),M.road,0,h/2,0,g),b=q.add(rb(1.25,h,1.25,.13),M.idle,0,h/2,0,g),c=tick(q,g,1.35);c.position.set(0,h/2,.66);it.push([g,a,b,c,glide()])}
  const go=glide();q.upd=(t,s,k)=>{let n=0;it.forEach(([g,a,b,c,f],i)=>{const on=s.ipc[i],z=f(t,on?1:0,k==null?null:Math.min(1,k*8));n+=on?PW[i]:0;a.visible=c.visible=z>.5;b.visible=!a.visible;g.position.y=.3+Math.sin(z*Math.PI)*.7;g.rotation.y=(1-z)*Math.PI*(z>.01&&z<.99?1:0);g.rotation.z=on||!s.play?0:Math.sin(t*16)*.06*Math.max(0,Math.sin(t*1.7)-.55)*2;const w=on?1:.86;g.scale.setScalar(mix(.84,1,z)*w/w)});const l=Math.max(.01,go(t,n/272,k==null?null:Math.min(1,k*6))*6.4);bar.scale.x=l;bar.position.x=-3.2+l/2}}

/* 4. radar */
{const q=scene(3.5,2.75,0,.72,.35),a0=[];q.add(new THREE.CylinderGeometry(3.3,3.45,.34,56),M.white,0,.17,0);for(const r of[1.05,2.05,3.05]){const g=q.add(new THREE.TorusGeometry(r,.03,6,64),M.off,0,.36,0);g.rotation.x=Math.PI/2;g.castShadow=false}
  q.add(new THREE.CylinderGeometry(.16,.2,.5,20),M.road,0,.5,0);const sw=q.group(0,.4,0);for(let i=0;i<9;i++){const g=new THREE.CircleGeometry(3.05,6,i*.12,.12);const m=M.sweep.clone();m.opacity=.42*Math.pow(1-i/9,1.3);sws.push(m);const c=new THREE.Mesh(g,m);c.rotation.x=-Math.PI/2;c.position.y=.002*i;sw.add(c)}const arm=q.add(rb(3.05,.08,.08,.03),M.road,1.52,.02,0,sw);arm.castShadow=false;
  const P=[[1.5,.5],[2.4,1.35],[1.7,2.3],[2.5,2.95],[1.2,3.7],[2.3,4.35],[1.7,5.05],[2.6,5.75],[.95,1.8]],hit=[1,5];P.forEach(([r,a],i)=>{const on=hit.includes(i),g=q.group(Math.cos(a)*r,.34,Math.sin(a)*r);g.rotation.y=.25;q.add(rb(.5,.64,.12,.04),on?M.road:M.grey,0,.34,0,g);for(let j=0;j<2;j++)q.add(rb(.28,.05,.03,.012),on?M.white:M.paper,0,.45-j*.15,.07,g).castShadow=false;a0.push([g,a,on])});
  q.upd=t=>{const w=t*1.15%(Math.PI*2);sw.rotation.y=-w;a0.forEach(([g,a,on])=>{const b=((w-a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),f=Math.exp(-b*(on?.42:1.6));g.scale.setScalar(on?1.12+f*.75:.9+f*.22);g.position.y=.34+(on?f*.3:0)})}}

/* 5. one price, taken apart */
{const q=scene(2.75,3.3,-.5,.36,2.3),L=[["blue",1.35],["sand",1.05],["road",.72]],sl=[];q.add(rb(4,.26,3.2,.12),M.white,0,.13,0);L.forEach(([m,h],i)=>{const g=q.add(rb(2.7,h,2.1,.14),M[m],0,0,0);sl.push([g,h])});const coin=q.group();const c=q.add(new THREE.CylinderGeometry(.62,.62,.18,36),M.gold,0,0,0,coin);c.rotation.x=Math.PI/2;for(const a of[0,Math.PI]){const n=q.group(0,0,0,coin);n.rotation.y=a;const e=q.add(new THREE.TorusGeometry(.27,.055,8,24,4.4),M.white,.05,0,.1,n);e.rotation.z=.94;for(const y of[.07,-.07])q.add(rb(.38,.06,.06,.02),M.white,-.15,y,.12,n)}
  q.an=[V(0,0,0),V(0,0,0),V(0,0,0)];q.upd=t=>{const g=.26+.13*Math.sin(t*.9);let y=.3;sl.forEach(([m,h],i)=>{m.position.y=y+h/2;m.rotation.y=Math.sin(t*.45+i*.5)*.1;q.an[i].set(0,y+h/2,0);y+=h+g});coin.position.set(0,y+.55,0);coin.rotation.y=t*1.1}}

/* 6. a whole file goes in, one page comes out */
{const q=scene(3.45,2.6,-.2,.3,1.6),K=["white","blue","white","sand","white","rose","white","white","mint","white","blue","white"];K.forEach((k,i)=>{const g=q.add(rb(2,.2,1.6,.05),M[k],-2.2+rr(-.1,.1),.1+i*.215,rr(-.08,.08));g.rotation.y=rr(-.1,.1)});
  const A=new THREE.TorusGeometry(1.25,.2,14,44);const ar=q.add(A,M.road,.1,1.6,0);ar.rotation.y=Math.PI/2;q.add(rb(.9,.35,1.5,.1),M.ink,.1,.17,0);
  const out=q.group(2.3,0,0),pg=q.add(rb(1.75,2.35,.12,.05),M.paper,0,1.45,0,out);for(const[y,w,m]of[[2.2,1.2,"ink"],[1.85,1.2,"off"],[1.6,1.2,"off"],[1.35,.9,"off"],[.85,.75,"road"]])q.add(rb(w,.11,.05,.02),M[m],-.6+w/2,y,.08,out).castShadow=false;
  const fly=[];for(let i=0;i<5;i++)fly.push(q.add(rb(1,.05,.8,.02),i%2?M.paper:M.white));
  q.upd=t=>{fly.forEach((g,i)=>{const f=(t*.34+i/5)%1;g.position.set(mix(-2.1,.1,f),2.75+Math.sin(f*Math.PI)*.75-f*1.15,Math.sin(i*2.4)*.35*(1-f));g.rotation.set(Math.sin(t*2+i)*.3*(1-f),f*2+i,Math.sin(f*6+i)*.4);const z=Math.min(1,f*7)*(1-sm(.8,1,f));g.scale.setScalar(Math.max(.001,z))});out.position.y=Math.sin(t*1.3)*.07+.05;out.rotation.y=.12+Math.sin(t*.6)*.12;ar.scale.setScalar(1+.025*Math.sin(t*4.3))}}

/* 7. agents at their desks, waiting for a yes */
{const q=scene(6.25,2.2,0,.26,1.7),K=["blue","sand","mint","rose"],W=[];for(let i=0;i<4;i++){const g=q.group(-4.65+i*3.1,0,0),a=q.group(0,0,-.55,g);q.add(new THREE.CylinderGeometry(.42,.55,1.15,24),M[K[i]],0,1.12,0,a);q.add(new THREE.SphereGeometry(.42,24,18),M.white,0,1.98,0,a);for(const s of[-.15,.15])q.add(new THREE.SphereGeometry(.05,8,8),M.ink,s,2.02,.39,a).castShadow=false;const ha=[-1,1].map(s=>q.add(rb(.2,.2,.75,.08),M[K[i]],s*.45,1.3,.45,a));
    q.add(rb(2.5,.18,1.35,.07),M.wood,0,1.02,.45,g);for(const s of[-1.05,1.05])q.add(rb(.16,.95,1.1,.05),M.white,s,.48,.45,g);q.add(rb(.95,.09,.32,.03),M.ink,0,1.15,.3,g);const pp=q.group(.78,1.12,.6,g);q.add(rb(.55,.72,.06,.02),M.paper,0,.38,0,pp);for(const y of[.55,.42,.29])q.add(rb(.32,.05,.02,.008),M.off,0,y,.04,pp).castShadow=false;pp.rotation.x=-.15;
    const s=q.group(0,3.2,0,g),y=q.add(new THREE.CylinderGeometry(.44,.44,.16,32),M.road,0,0,0,s),n=q.add(new THREE.CylinderGeometry(.44,.44,.16,32),M.idle,0,0,0,s);y.rotation.x=n.rotation.x=Math.PI/2;const c=tick(q,s,.95);c.position.set(-.02,0,.1);W.push([a,ha,s,y,n,c,glide()])}
  q.upd=(t,s,k)=>W.forEach(([a,ha,b,y,n,c,f],i)=>{const on=s.off[i],z=f(t,on?1:0,k==null?null:Math.min(1,k*8));y.visible=c.visible=z>.5;n.visible=!y.visible;b.rotation.y=(1-z)*Math.PI*(z>.01&&z<.99?1:0);b.position.y=3.15+Math.sin(t*1.6+i)*.05+(on?0:Math.abs(Math.sin(t*2.4))*.14);a.position.y=Math.sin(z*Math.PI)*.4+Math.sin(t*2+i)*.015;ha.forEach((h,j)=>h.rotation.x=on?.1:.12+Math.sin(t*9+j*2.6+i)*.16);a.rotation.y=on?0:Math.sin(t*.8+i)*.12})}

function theme(n){const t=TH[n];for(const k in t)if(typeof t[k]==="string"&&M[k])C(M[k].color,t[k]);sws.forEach(m=>C(m.color,t.sweep));M.shade.opacity=t.shade;for(const k of["road","gold"]){M[k].emissive.copy(M[k].color);M[k].emissiveIntensity=t.er}M.letter.emissive.copy(M.letter.color);M.letter.emissiveIntensity=.08;lights.forEach(([h,s])=>{C(h.color,t.hs);C(h.groundColor,t.hg);h.intensity=t.hi;s.intensity=t.si})}
const pv=V(0,0,0);
/* k: seconds since the last frame, or null to jump straight to the end state */
function draw(r,i,w,h,t,s,k,turn){const q=scenes[i],c=q.cam,a=w/h,f=Math.tan(c.fov*Math.PI/360),d=Math.max(q.hh/f,q.hw*(q.an&&w<240?1.22:1)/(f*a))+1.5,az=q.az+(turn||0),e=q.el;q.upd(t,s,k);c.aspect=a;c.position.set(Math.sin(az)*Math.cos(e)*d,q.ty+Math.sin(e)*d,Math.cos(az)*Math.cos(e)*d);c.lookAt(0,q.ty,0);if(q.an)c.setViewOffset(w,h,w*(w<240?.17:.12),0,w,h);c.updateProjectionMatrix();r.render(q.S,c);
  if(q.an){c.updateMatrixWorld();const x=V(1.45,0,1.1).applyAxisAngle(V(0,1,0),0);return q.an.map(p=>{pv.copy(p);pv.x+=x.x;pv.z+=x.z;pv.project(c);return[(pv.x+1)/2*w,(1-pv.y)/2*h]})}}
return{n:scenes.length,theme,draw}}
