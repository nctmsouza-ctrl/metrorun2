/* Cyber-Vet · js/mundo/maipu.js — mapa de Maipú: calles, Plaza de Maipú, barrio cívico, Templo Votivo y ensamblado del mundo.
   Script clásico: comparte el ámbito global con los demás js/ y el orden de carga de index.html importa. */
"use strict";
/* ================= MAIPÚ · mapa a escala (1 px de la referencia = 1,4 m; origen = cruce Pajaritos × 5 de Abril) ================= */
const CAMPS=[];
function addCamp(q,x,z,type,name,tint,count,scale,lvl,radius){
  CAMPS.push({id:CAMPS.length,q,x,z,radius:radius||9,type,name,tint,count,scale,lvl,active:false,
  slots:[]});
}
function dimc(c,f){const m=v=>Math.min(255,v*f|0);return (m(c>>16&255)<<16)|(m(c>>8&255)<<8)|m(c&255);}
const CONC=[0x262c3a,0x2e2622,0x2c2620,0x2a2428,0x2c3038,0x1c2a20,0x2e2420,0x28243a];
const MAPLOTS=[];
function accOf(q){return parseInt(DIS[q].col.replace("#","0x"));}
function slab(x0,x1,z0,z1,col,h,tag){
  h=h||0.15;
  const cx=(x0+x1)/2,cz=(z0+z1)/2,k="p|"+hx(dimc(col,2.6));
  box(cx,0,cz,x1-x0,h,z1-z0,k,k,false);
  addBox(cx,0,cz,x1-x0,h,z1-z0,tag||"f");
}
function stack(x,y,z,w,h,d,side,roof,cell){box(x,y,z,w,h,d,side,roof||side,false,cell);addBox(x,y,z,w,h,d,"b");}
function curbLine(x0,x1,z0,z1,col,y){
  const ek="r|"+hx(0x8a8c94),w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2;
  y=y||0.16;
  topq(cx,y,z0+0.15,w,0.28,ek);
  topq(cx,y,z1-0.15,w,0.28,ek);
  topq(x0+0.15,y,cz,0.28,d,ek);
  topq(x1-0.15,y,cz,0.28,d,ek);
}
function lotSlab(x0,x1,z0,z1,q,col){
  MAPLOTS.push([x0,x1,z0,z1,q]);
  slab(x0,x1,z0,z1,col||CONC[q]);
  curbLine(x0,x1,z0,z1,dimc(accOf(q),0.45));
}
// caja rotada (eje Y) — para escombros, anillos y diagonales
function rbox(x,y,z,w,h,d,a,side,roof,coll){const c=Math.cos(a),s=Math.sin(a),hw=w/2,hd=d/2,y1=y+h;
  const P=(lx,yy,lz)=>[x+c*lx+s*lz,yy,z-s*lx+c*lz],N=(nx,nz)=>[c*nx+s*nz,-s*nx+c*nz];
  let n=N(0,1);quad(side,P(-hw,y,hd),P(hw,y,hd),P(hw,y1,hd),P(-hw,y1,hd),n[0],0,n[1],w/6,h/6);
  n=N(0,-1);quad(side,P(hw,y,-hd),P(-hw,y,-hd),P(-hw,y1,-hd),P(hw,y1,-hd),n[0],0,n[1],w/6,h/6);
  n=N(1,0);quad(side,P(hw,y,hd),P(hw,y,-hd),P(hw,y1,-hd),P(hw,y1,hd),n[0],0,n[1],d/6,h/6);
  n=N(-1,0);quad(side,P(-hw,y,-hd),P(-hw,y,hd),P(-hw,y1,hd),P(-hw,y1,-hd),n[0],0,n[1],d/6,h/6);
  quad(roof||side,P(-hw,y1,hd),P(hw,y1,hd),P(hw,y1,-hd),P(-hw,y1,-hd),0,1,0,1,1);
  if(coll){const ex=Math.abs(c)*hw+Math.abs(s)*hd,ez=Math.abs(s)*hw+Math.abs(c)*hd;addBox(x,y,z,ex*2,h,ez*2,"b");}}
// techo a dos aguas
function gable(x,y,z,w,d,h,key,alongX){key=key.replace(/^r\|/,"q|");const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,yt=y+h;
  if(alongX){const L=Math.hypot(d/2,h),ny=(d/2)/L,nz=h/L;
    quad(key,[x0,y,z1],[x1,y,z1],[x1,yt,z],[x0,yt,z],0,ny,nz,1,1);quad(key,[x1,y,z0],[x0,y,z0],[x0,yt,z],[x1,yt,z],0,ny,-nz,1,1);
    quad(key,[x1,y,z1],[x1,y,z0],[x1,yt,z],[x1,yt,z],1,0,0,1,1);quad(key,[x0,y,z0],[x0,y,z1],[x0,yt,z],[x0,yt,z],-1,0,0,1,1);}
  else{const L=Math.hypot(w/2,h),ny=(w/2)/L,nx=h/L;
    quad(key,[x1,y,z1],[x1,y,z0],[x,yt,z0],[x,yt,z1],nx,ny,0,1,1);quad(key,[x0,y,z0],[x0,y,z1],[x,yt,z1],[x,yt,z0],-nx,ny,0,1,1);
    quad(key,[x0,y,z1],[x1,y,z1],[x,yt,z1],[x,yt,z1],0,0,1,1,1);quad(key,[x1,y,z0],[x0,y,z0],[x,yt,z0],[x,yt,z0],0,0,-1,1,1);}}
/* ---- texto en letreros (sin marcas) ---- */
const TXT={};function txtTex(t,col){const k=t+col;if(TXT[k])return TXT[k];const c=mkCanvas(256,64),x=c.getContext("2d");
  x.fillStyle="#0a0618";x.fillRect(0,0,256,64);x.strokeStyle=col;x.lineWidth=4;x.strokeRect(4,4,248,56);
  x.fillStyle=col;
  x.textAlign="center";
  x.textBaseline="middle";
  let fs=40;
  x.font="bold "+fs+"px monospace";
  while(x.measureText(t).width>228&&fs>12){fs-=2;
  x.font="bold "+fs+"px monospace";
  }
  x.shadowColor=col;x.shadowBlur=6;x.fillText(t,128,34);return TXT[k]=nearest(new THREE.CanvasTexture(c));}
function tsign(t,col,x,y,z,face,w,h){const key="t|"+t+"|"+col,hw=w/2;
  if(face==="n")quad(key,[x-hw,y-h/2,z],[x+hw,y-h/2,z],[x+hw,y+h/2,z],[x-hw,y+h/2,z],0,0,1,1,1);
  else if(face==="s")quad(key,[x+hw,y-h/2,z],[x-hw,y-h/2,z],[x-hw,y+h/2,z],[x+hw,y+h/2,z],0,0,-1,1,1);
  else if(face==="e")quad(key,[x,y-h/2,z+hw],[x,y-h/2,z-hw],[x,y+h/2,z-hw],[x,y+h/2,z+hw],1,0,0,1,1);
  else quad(key,[x,y-h/2,z-hw],[x,y-h/2,z+hw],[x,y+h/2,z+hw],[x,y+h/2,z-hw],-1,0,0,1,1);
  const ci=parseInt(col.replace("#","0x")),gx=face==="e"?0.6:face==="w"?-0.6:0,gz=face==="n"?0.6:face==="s"?-0.6:0;
  glowAt(ci,x+gx,y,z+gz,w*1.4,h*2.4,0.3);
  lightAt(ci,x+gx*4,y,z+gz*4,0.6);
  }
/* ---- fortificaciones y escombros ---- */
const SANDK=roofKey(0x6a5a3e),SANDK2=roofKey(0x7a6a48),JERK=roofKey(0x7a7c84),DIRTK="g|"+hx(0x4a3424),CHARK=roofKey(0x221c1a);
function sandbags(x0,z0,x1,z1,rows){rows=rows||2;
const L=Math.hypot(x1-x0,z1-z0),ax=Math.abs(x1-x0)>=Math.abs(z1-z0),n=Math.max(1,Math.round(L/1.1));
  for(let r=0;r<rows;r++)for(let i=0;i<n;i++){
    const t=(i+0.5+(r%2)*0.5)/n;
    if(t>1)continue;
    const x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;
    box(x,r*0.38,z,ax?1.0:0.62,0.38,ax?0.62:1.0,r%2?SANDK:SANDK2,r%2?SANDK:SANDK2,false);
  }
  const cx=(x0+x1)/2,cz=(z0+z1)/2;addBox(cx,0,cz,ax?L:0.8,rows*0.38,ax?0.8:L,"b");}
function jersey(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),ax=Math.abs(x1-x0)>=Math.abs(z1-z0),n=Math.max(1,Math.round(L/3.1));
  for(let i=0;i<n;i++){const t=(i+0.5)/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t,a=rn(-0.12,0.12);
  rbox(x,0,z,2.9,0.95,0.6,ax?a:Math.PI/2+a,JERK,JERK,false);
    if(i%2)flat(x,0.55,z,ax?2.0:0.64,0.14,ax?0.64:2.0,"e|"+hx(0xc8a020));}
  addBox((x0+x1)/2,0,(z0+z1)/2,ax?L:0.8,0.95,ax?0.8:L,"b");}
function wire(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),ax=Math.abs(x1-x0)>=Math.abs(z1-z0),
n=Math.max(1,Math.round(L/2.6)),cx=(x0+x1)/2,cz=(z0+z1)/2,wk="r|"+hx(0x5a5a66);
  for(let i=0;i<=n;i++){const t=i/n;strip(x0+(x1-x0)*t,0,z0+(z1-z0)*t,0.12,1.3,0.12,0x3a3440);}
  for(const y of [0.45,0.85,1.2]){box(cx,y,cz,ax?L:0.05,0.05,ax?0.05:L,wk,wk,false);}
  for(let i=0;i<n*2;i++){const t=(i+0.5)/(n*2);box(x0+(x1-x0)*t,0.5+((i*7)%5)*0.15,z0+(z1-z0)*t,0.35,0.05,0.35,wk,wk,false);}
  addBox(cx,0,cz,ax?L:0.4,1.3,ax?0.4:L,"b");}
function rubble(x,z,r,n,y0){y0=y0||0;
for(let i=0;i<n;i++){const a=rng()*6.283,d=Math.sqrt(rng())*r,s=rn(0.5,2.2)*(1-d/r*0.5),col=pk([0x4a4a52,
0x3a3634,0x5a5048,0x2a2828,0x6a6058]);
    rbox(x+Math.cos(a)*d,y0,z+Math.sin(a)*d,s*rn(0.8,1.6),s*rn(0.3,0.8),s,rng()*3.14,roofKey(col),roofKey(dimc(col,1.15)),s>1.6);}
  if(rng()<0.5)for(let i=0;i<3;i++){
    const a=rng()*6.283;
    strip(x+Math.cos(a)*r*0.5,y0+rn(0.3,1.2),z+Math.sin(a)*r*0.5,0.12,rn(1.5,3.5),0.12,0x6a3a2a);
  }
  }
function dirt(x,z,w,d){topq(x,0.035,z,w,d,DIRTK);}
/* ---- fuego, humo, focos y parpadeos (se animan en updFX) ---- */
const FIRES=[],SMOKE=[],BEAMS=[],BLINK=[];let nSmoke=0;
const smokeTex=(function(){
  const c=mkCanvas(64,64),x=c.getContext("2d"),g=x.createRadialGradient(32,32,2,32,32,31);
  g.addColorStop(0,"rgba(255,255,255,.9)");
  g.addColorStop(.5,"rgba(255,255,255,.45)");
  g.addColorStop(1,"rgba(255,255,255,0)");
  x.fillStyle=g;
  x.fillRect(0,0,64,64);
  return new THREE.CanvasTexture(c);
})();
function fire(x,y,z,s,smoke){s=s||1;
for(let i=0;i<3;i++)
  strip(x+rn(-0.6,0.6)*s,y,z+rn(-0.6,0.6)*s,rn(0.4,0.8)*s,rn(0.6,1.5)*s,rn(0.4,0.8)*s,pk([0xff5a10,
0xff9a20,0xffd040]));
  glowAt(0xff6a10,x,y+1.2*s,z,5*s,5*s,0.55);lightAt(0xff6a20,x,y+1.6*s,z,0.9);LS[LS.length-1].fire=true;
  if(smoke!==false&&nSmoke<30){nSmoke++;const f={x,y:y+1.5*s,z,s,sp:[]};
    for(let i=0;i<5;i++)f.sp.push({ph:i/5,dx:rn(-1,1)});
    SMOKE.push(f);}
  FIRES.push({x,y,z});}
function beam(x,y,z,yaw,tilt,sweep,speed,col){const L=150,g=new THREE.CylinderGeometry(10,0.35,L,14,1,true);g.translate(0,L/2,0);
  const cols=[],p=g.attributes.position;
  for(let i=0;i<p.count;i++){const k=Math.pow(1-p.getY(i)/L,1.6);
  cols.push(k,k,k);
  }g.setAttribute("color",new THREE.Float32BufferAttribute(cols,3));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({
    color:col||0xcfe6ff,vertexColors:true,transparent:true,opacity:0.1,blending:THREE.AdditiveBlending,
    depthWrite:false,side:THREE.DoubleSide,fog:false
  }));
  const pv=new THREE.Object3D();pv.position.set(x,y,z);pv.rotation.order="YXZ";pv.add(m);scene.add(pv);m.frustumCulled=false;
  strip(x,y-0.4,z,1.0,0.8,1.0,0xeaf6ff);glowAt(0xeaf6ff,x,y,z,5,5,0.7);lightAt(0xdfefff,x,y-2,z,0.8);
  BEAMS.push({pv,yaw,tilt,sweep,speed:speed||0.3,ph:rng()*6.28});}
function blinker(x,y,z,col,per){const m=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5),
new THREE.MeshBasicMaterial({color:col}));
m.position.set(x,y,z);
scene.add(m);
  const g=glow(col,4,4,0.8);g.position.set(x,y,z);scene.add(g);BLINK.push({m,g,per:per||1.2,ph:rng()});}
/* ---- estructuras y puestos de control ---- */
function watchtower(x,z,h,beamYaw){const pk_=roofKey(0x3a2c22);
for(const [dx,dz] of [[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]]){box(x+dx,0,z+dz,0.3,h,
0.3,pk_,pk_,false);
}addBox(x,0,z,3.6,h,3.6,"b");
  box(x,h,z,4.4,0.3,4.4,pk_,pk_,false);sandbagsRing(x,z,h);box(x,h+2.2,z,4.8,0.25,4.8,roofKey(0x2a2420),roofKey(0x2a2420),false);
  for(const [dx,dz] of [[-2,-2],[2,-2],[-2,2],[2,2]])box(x+dx,h,z+dz,0.15,2.2,0.15,pk_,pk_,false);
  if(beamYaw!=null)beam(x,h+1.6,z,beamYaw,0.95,1.1,0.25);}
function sandbagsRing(x,z,y){
  for(const [dx,dz,w,d] of [[0,-2.05,4.4,0.5],[0,2.05,4.4,0.5],[-2.05,0,0.5,3.6],[2.05,0,0.5,
  3.6]])box(x+dx,y+0.3,z+dz,w,0.75,d,SANDK,SANDK,false);
}
function tent(x,z,w,d,col,ax){
  const k=roofKey(col);
  box(x,0,z,w,1.2,d,k,k,false);
  addBox(x,0,z,w,1.6,d,"b");
  gable(x,1.2,z,w,d,1.5,k,ax!=="z");
}
/* ---- casas y blocks residenciales ---- */
const HSTY=["s0","s1","s2","s3","s4","p0","p1","s0","s2"],ROOFC=[0x6a2a1a,0x7a3622,0x3a3a44,0x5a6068,0x4a3a2a,0x2a2a34,0x7a4a2a];
let nFire=0;
function house(x,z,w,d,face,hot){const dest=rng()<0.24;
  if(dest){const h=rn(1.2,3.2);box(x,0,z,w,h,d,CHARK,roofKey(0x1a1614),false);addBox(x,0,z,w,h,d,"b");mmAdd(x,z,w,d);
    if(rng()<0.5)rbox(x,h,z,w*1.05,0.3,d*0.7,rn(-0.4,0.4),roofKey(pk(ROOFC)),roofKey(pk(ROOFC)),false);
    rubble(x+rn(-2,2),z+rn(-2,2),Math.min(w,d)*0.6,6);
    if(hot&&nFire<70&&rng()<0.18){nFire++;fire(x,h,z,rn(0.9,1.4),true);}return;}
  const fl=rng()<0.65?1:2,h=fl*3+0.15;box(x,0,z,w,h,d,"w|"+pk(HSTY),roofKey(0x1a1824),true,[3.4,3.1]);mmAdd(x,z,w,d);
  {const ns=face==="n"||face==="s",sg=(face==="n"||face==="e")?1:-1,off=rn(-0.25,0.25)*(ns?w:d),
  dx=ns?x+off:x+sg*(w/2+0.04),dz=ns?z+sg*(d/2+0.04):z+off,dc=pk([0x3a2418,0x1e2a3a,0x4a1a1a,
  0x2a2a2a]);
    flat(dx,0.15,dz,ns?1.3:0.08,2.35,ns?0.08:1.3,"r|"+hx(0x6a6670));
    flat(dx+(ns?0:sg*0.03),0.15,dz+(ns?sg*0.03:0),ns?1.0:0.08,2.15,ns?0.08:1.0,"r|"+hx(dc));
    if(rng()<0.5){
      strip(dx+(ns?0:sg*0.25),2.65,dz+(ns?sg*0.25:0),0.25,0.12,0.25,0xffd8a0);
      glowAt(0xffc880,dx+(ns?0:sg*0.5),2.6,dz+(ns?sg*0.5:0),2.2,2.2,0.35);
    }
    }
  if(rng()<0.72)gable(x,h,z,w+0.6,d+0.6,rn(1.2,2.2),roofKey(pk(ROOFC)),w>=d);
  else if(rng()<0.5)box(x+rn(-w/4,w/4),h,z+rn(-d/4,d/4),1.4,1.2,1.4,roofKey(0x5a6068),roofKey(0x6a7078),false);
  if(rng()<0.25){
    const c=pk([0xff2bd6,0x22e8ff,0xffd23f,0xff5a4a]);
    const fx=face==="n"?0:face==="s"?0:(face==="e"?w/2:-w/2),fz=face==="n"?d/2:face==="s"?-d/2:0;
    strip(x+fx,h-0.6,z+fz,face==="n"||face==="s"?w*0.6:0.1,0.18,face==="e"||face==="w"?d*0.6:0.1,
    c);
  }
  }
function slabBlock(x,z,w,d,h,hot){const dest=rng()<0.22,sty=pk(["p0","p1","g1","s1","p0","h0"]);
  if(dest){const h1=h*rn(0.45,0.75);
  stack(x,0,z,w,h1,d,"w|"+sty,CHARK,[4,3]);
  for(let i=0;i<4;i++){
    const ww=w*rn(0.15,0.4);
    box(x+rn(-w/2+ww/2,w/2-ww/2),h1,z,ww,rn(1,5),d*rn(0.6,1),"w|"+sty,CHARK,false,[4,3]);
  }
    rubble(x,z+(rng()<0.5?-1:1)*(d/2+3),6,10);if(hot&&nFire<70&&rng()<0.4){nFire++;fire(x+rn(-w/3,w/3),h1,z,1.6,true);}}
  else{h=Math.round(h/3)*3+0.15;stack(x,0,z,w,h,d,"w|"+sty,roofKey(0x16141e),[4,3]);
    for(const sg of [-1,1]){const ax=w>=d;
    const ex=ax?x:x+sg*(w/2+0.05),ez=ax?z+sg*(d/2+0.05):z;
    flat(ex,0.15,ez,ax?2.6:0.1,2.6,ax?0.1:2.6,"e|"+hx(0x3a2c1a));
      rbox(ax?x:x+sg*(w/2+0.9),2.9,ax?z+sg*(d/2+0.9):z,ax?3.6:1.8,0.25,ax?1.8:3.6,0,roofKey(0x3a3c44),
      roofKey(0x4a4c54),false);
      glowAt(0xffc880,ax?x:x+sg*(w/2+0.6),2.4,ax?z+sg*(d/2+0.6):z,3,2,0.35);
      }if(rng()<0.6)box(x+rn(-w/3,w/3),h,z,2.4,2,2.4,roofKey(0x4a4c58),roofKey(0x5a5c68),false);
    if(rng()<0.5)strip(x+rn(-w/3,w/3),h,z,0.15,rn(4,8),0.15,0x777788);if(rng()<0.3)blinker(x,h+2,z,0xff2030,1.4);}
  mmAdd(x,z,w,d);}
/* ---- recinto simple con puerta (búnker, base) ---- */
function room(cx,cz,W,D,H,face,wallK,o){o=o||{};const tk=0.5,DW=o.dw||3.6,DH=o.dh||3.2,k=wallK||roofKey(0x3a3c44);
  const seg=(x,z,w,d,y,h)=>{box(x,y,z,w,h,d,k,k,false);addBox(x,y,z,w,h,d,"b");};
  box(cx,0,cz,W,0.12,D,roofKey(o.floor||0x14161c),roofKey(o.floor||0x14161c),false);
  const sides={n:[0,1],s:[0,-1],e:[1,0],w:[-1,0]};
  for(const f of ["n","s","e","w"]){const [nx,nz]=sides[f],along=nz?W:D,fx=cx+nx*(W/2-tk/2),fz=cz+nz*(D/2-tk/2);
    if(f!==face){if(nz)seg(cx,fz,W,tk,0,H);else seg(fx,cz,tk,D-2*tk,0,H);continue;}
    const sw=(along-DW)/2;if(nz){seg(cx-DW/2-sw/2,fz,sw,tk,0,H);seg(cx+DW/2+sw/2,fz,sw,tk,0,H);seg(cx,fz,DW,tk,DH,H-DH);}
    else{seg(fx,cz-DW/2-sw/2,tk,sw,0,H);seg(fx,cz+DW/2+sw/2,tk,sw,0,H);seg(fx,cz,tk,DW,DH,H-DH);}}
  stack(cx,H,cz,W,0.4,D,roofKey(o.roof||0x2a2c34));botq(cx,H,cz,W,D,roofKey(0x16181e));
  {const rec={x0:cx-W/2,x1:cx+W/2,z0:cz-D/2,z1:cz+D/2,y0:-1,y1:H,kind:o.kind||"hall"};if(typeof MAIPU_MAP!=="undefined")MAIPU_MAP.registerInterior(rec);else INTR.push(rec);}mmAdd(cx,cz,W,D);
  const [nx,nz]=sides[face];return {dx:cx+nx*W/2,dz:cz+nz*D/2,nx,nz};}

/* ---- vegetación ---- */
function tree(x,z,kind,y0){y0=y0||0;const hgt=rn(5.2,7.6);
  if(kind==="dead"){const k="B|0";
  box(x,y0,z,0.85,0.6,0.85,k,k,false);
  box(x,y0,z,0.56,hgt,0.56,k,k,false);
  addBox(x,y0,z,0.6,hgt,0.6,"b");
    for(let i=0;i<5;i++){
      const a=i*1.26+rn(-0.3,0.3),l=rn(1.6,3.0),yy=y0+hgt*rn(0.45,0.92);
      box(x+Math.cos(a)*l*0.5,yy,z+Math.sin(a)*l*0.5,Math.abs(Math.cos(a))*l+0.22,0.22,Math.abs(Math.sin(a))*l+0.22,
      k,k,false);
    }
    if(rng()<0.4)glowAt(0xff3050,x,y0+hgt,z,1.6,1.6,0.3);return;}
  const tk="B|0",fk="F|0",ck="g|"+hx(0x1f4f32);
  // tronco robusto con base de raíces y ramas gruesas abriéndose desde 2,4 m
  box(x,y0,z,1.15,0.5,1.15,tk,tk,false);box(x,y0,z,0.72,hgt*0.78,0.72,tk,tk,false);addBox(x,y0,z,0.72,hgt,0.72,"b");
  const leafCard=(cx,cy2,cz,w,h,a)=>{const c=Math.cos(a)*w*0.5,s=Math.sin(a)*w*0.5,nx=-Math.sin(a),nz=Math.cos(a);
    quad(fk,[cx-c,cy2,cz-s],[cx+c,cy2,cz+s],[cx+c,cy2+h,cz+s],[cx-c,cy2+h,cz-s],nx,0.2,nz,1,1);};
  const cy=y0+hgt*0.52;
  // núcleo interno frondoso para que la copa nunca se vea hueca desde abajo o lejos
  box(x,cy+0.6,z,4.8,3.2,4.8,ck,ck,false);
  // corona inferior ancha (6 racimos grandes de hojas en 3 planos cruzados)
  for(let i=0;i<6;i++){const a=i*1.047+rn(-0.2,0.2),r=rn(1.8,2.8),ox=Math.cos(a)*r,oz=Math.sin(a)*r,cw=rn(4.4,5.6),ch=rn(3.6,4.6);
    box(x+ox*0.48,cy,z+oz*0.48,Math.abs(ox)+0.3,0.28,Math.abs(oz)+0.3,tk,tk,false);
    leafCard(x+ox,cy-0.6,z+oz,cw,ch,a);leafCard(x+ox,cy-0.6,z+oz,cw,ch,a+1.05);leafCard(x+ox,cy-0.6,z+oz,cw,ch,a+2.1);}
  // corona media y cúpula superior
  for(let i=0;i<4;i++){const a=i*1.57+0.4,ox=Math.cos(a)*1.6,oz=Math.sin(a)*1.6;
    leafCard(x+ox,cy+1.6,z+oz,4.6,3.8,a);leafCard(x+ox,cy+1.6,z+oz,4.6,3.8,a+1.05);leafCard(x+ox,cy+1.6,z+oz,4.6,3.8,a+2.1);}
  leafCard(x,cy+2.8,z,5.2,4.2,0.2);leafCard(x,cy+2.8,z,5.2,4.2,1.25);leafCard(x,cy+2.8,z,5.2,4.2,2.3);
  if(rng()<0.25)glowAt(0x40ffa0,x,cy+2.6,z,5.2,4.2,0.16);}
function shrub(x,z){
  const k="g|"+hx(pk([0x2a6a3a,0x328a4a,0x3a7a40])),s=rn(1.1,2.2);
  box(x,0,z,s,rn(0.6,1.1),s*rn(0.8,1.2),k,k,false);
  if(rng()<0.5)strip(x+rn(-0.4,0.4),0.9,z+rn(-0.4,0.4),0.2,0.2,0.2,pk([0xff2bd6,0x40ffa0,0xffd23f]));
}
function grass(x,z,w,d){const k="g|"+hx(pk([0x24502c,0x2a6034,0x1c4426]));topq(x,0.04,z,w,d,k);}
function pathQuad(x0,z0,x1,z1,w,key,y){y=y||0.05;const dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz),nx=-dz/l*w/2,nz=dx/l*w/2;
  quad(key,[x0-nx,y,z0-nz],[x0+nx,y,z0+nz],[x1+nx,y,z1+nz],[x1-nx,y,z1-nz],0,1,0,1,1);}
function segDist(px,pz,x0,z0,x1,z1){
  const dx=x1-x0,dz=z1-z0,t=Math.max(0,Math.min(1,((px-x0)*dx+(pz-z0)*dz)/(dx*dx+dz*dz)));
  return Math.hypot(px-(x0+t*dx),pz-(z0+t*dz));
}
