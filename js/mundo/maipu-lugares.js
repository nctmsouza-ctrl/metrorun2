/* Cyber-Vet · mundo/maipu-lugares.js — continuación de maipu.js. Script clásico: ámbito global compartido; el orden de carga de index.html importa. */
"use strict";
/* ---- Templo Votivo: megacatedral de hormigón semidestruida y fortificada ---- */
const CROSS={mats:[]};
function buildTemplo(){const C=[-845,20],cK=roofKey(0x5a5e68),cR=roofKey(0x4a4e58);
  lotSlab(-985,-705,-95,135,4,0x24282e);
  const tx=-890,tz=15;
  for(const [dx,h] of [[-45,32],[-15,30],[15,14],[45,33]]){stack(tx+dx,0.15,tz,30,h,58,cK,cR);}
  rubble(tx+15,tz,14,40,14);rubble(tx+15,tz+34,9,22);fire(tx+15,14,tz,2,true);
  stack(tx-15,30.15,tz,64,8,42,cK,cR);stack(tx-20,38.15,tz,40,7,24,cK,cR);stack(tx+45,33.15,tz,22,6,36,cK,cR);
  for(let z=-20;z<=20;z+=5){flat(tx+60.08,4,tz+z,0.12,24,1.3,"e|"+hx(0x1a6a7a));}
  flat(tx+60.1,0.15,tz,0.12,9,8,"e|"+hx(0x05090c));glowAt(0x22e8ff,tx+62,6,tz,14,14,0.25);lightAt(0x7ae8ff,tx+66,8,tz,0.8);
  annex(tx+45,tz,30,58,2,1,0);
  const bx=-935,bz=-28;
  stack(bx,0.15,bz,20,88,20,cK,cR);
  stack(bx,88.15,bz,14,8,14,cK,cR);
  for(let y=10;y<84;y+=8)flat(bx+10.06,y,bz,0.1,5,1.2,"e|"+hx(0x1a6a7a));
  rubble(bx+14,bz+10,6,14);
  {const g=new THREE.Group(),mat=new THREE.MeshBasicMaterial({color:0x22f0ff,transparent:true,opacity:1,fog:false});
   const v=new THREE.Mesh(new THREE.BoxGeometry(2.2,30,2.2),mat);
   v.position.y=15;
   const h=new THREE.Mesh(new THREE.BoxGeometry(18,2.4,2.2),mat);
   h.position.y=21;
   g.add(v,h);
   const gl=glow(0x22e8ff,40,46,0.55);
   gl.position.y=17;
   g.add(gl);
   g.position.set(bx,96.3,bz);
   scene.add(g);
   CROSS.mats.push(mat,gl.material);
   CROSS.gl=gl;
   lightAt(0x22e8ff,bx+14,90,bz,1.0);}
  // anillo de fortificación con dos puertas
  const R=118,N=44;for(let i=0;i<N;i++){const t0=i/N*6.283,t1=(i+1)/N*6.283,tm=(t0+t1)/2;if(i===0||i===N-1||i===22)continue;
    const x0=C[0]+R*Math.cos(t0),z0=C[1]+R*Math.sin(t0),x1=C[0]+R*Math.cos(t1),z1=C[1]+R*Math.sin(t1),
    L=Math.hypot(x1-x0,z1-z0)+0.8,ang=Math.atan2(-(z1-z0),x1-x0);
    const br=i%9===4;
    rbox((x0+x1)/2,0,(z0+z1)/2,L,br?2.2:6.5,2.6,ang,roofKey(0x4a4a50),roofKey(0x5a5a60),true);
    if(br)rubble((x0+x1)/2,(z0+z1)/2,4,8);
    if(i%7===3)watchtower(C[0]+(R-6)*Math.cos(tm),C[1]+(R-6)*Math.sin(tm),8,i%14===3?-tm+Math.PI/2:null);}
  const gx=C[0]+R,gz=C[1];
  jersey(gx+6,gz-12,gx+6,gz-3);
  jersey(gx+12,gz+3,gx+12,gz+12);
  sandbags(gx-8,gz-12,gx-8,gz-4,3);
  sandbags(gx-8,gz+4,gx-8,gz+12,3);
  wire(gx+18,gz-30,gx+18,gz-14);
  wire(gx+18,gz+14,gx+18,gz+30);
  beam(gx+2,7,gz-14,1.4,0.95,0.9,0.2);beam(gx+2,7,gz+14,1.9,0.95,0.9,0.17);
  for(let i=0;i<16;i++){
    const a=rng()*6.283,r=rn(70,105);
    const x=C[0]+Math.cos(a)*r,z=C[1]+Math.sin(a)*r;
    if(Math.hypot(x-tx,z-tz)<60)continue;
    tent(x,z,rn(3.5,5),rn(4,6),pk([0x3a4a5a,0x5a4a3a,0x4a4a4a]),rng()<0.5?"x":"z");
  }
  for(const [x,z] of [[-800,80],[-790,-40],[-760,40]])fire(x,0,z,0.7,false);
  for(let i=0;i<12;i++)crate(C[0]+rn(-100,100),C[1]+rn(-60,90),rn(1.2,2.4),0x3a3040);
  tsign("TEMPLO VOTIVO","#7ae8ff",tx+60.2,27,tz,"e",22,3.6);}
/* ---- patio ferroviario (sur-poniente) ---- */
function buildRail(){const x0=-1040,x1=-625;MAPLOTS.push([x0,x1,152,288,3]);topq((x0+x1)/2,0.03,220,x1-x0,136,roofKey(0x1c1610));
  const RK="r|"+hx(0x6a6a74);for(const z of [170,184,206,220,246,260])box((x0+x1)/2,0.03,z,x1-x0,0.12,0.18,RK,RK,false);
  for(const z of [177,213,253])for(let x=x0+5;x<x1;x+=3)topq(x,0.035,z,0.5,11,roofKey(0x2a1e16));
  for(let i=0;i<8;i++){const x=-1000+i*21.5;stack(x,0.15,177,20,3.6,3.4,"w|g2",roofKey(0x5a6070),[4,3.6]);}
  for(let i=0;i<6;i++){
    const x=-900+i*22,a=i>2?(i-2)*0.12:0;
    rbox(x,0.15,213+(i>2?(i-2)*2.5:0),20,3.6,3.4,a,"w|g0",roofKey(0x4a5060),true);
    if(i===4)fire(x,3.6,218,1.6,true);
  }
  for(let i=0;i<9;i++)stack(-1010+i*18,0.15,253,16,3.4,3.2,roofKey(pk([0x6a3a22,0x3a4a5a,0x5a4a2a])),roofKey(0x3a2a1e));
  for(const x of [-990,-930,-870]){
    edificio(x,282,40,10,1,"n",{fh:6.85,kind:"hall",roof:"none",mat:"brick"});
    gable(x,7,282,41,11,2.6,roofKey(0x7a3020),true);
  }
  for(const [x,z] of [[-700,230],[-760,190],[-830,265]])rubble(x,z,6,14);
  fire(-700,0,232,1.4,true);
  beam(-680,9,160,2.6,0.95,0.9,0.2);
  strip(-680,0,160,0.4,9,0.4,0x3a3440);
  }
/* ---- manzanas de Monumento con 5 de Abril: centro comercial, urgencias y la torre ---- */
function buildCentro(){
  /* ---- CENTRO COMERCIAL: marquesina metálica, celosías verticales, atrio neón y vitrinas variadas ---- */
  lotSlab(-139,-24,-146,-28,0);edificio(-81.5,-90,100,90,5,"n",{fh:4.0,kind:"shop",mat:"conc"});
  // cornisas de neón en fachada norte (frente a Av. 5 de Abril / Plaza)
  flat(-81.5,19.7,-44.85,100.4,0.42,0.24,"e|"+hx(0x22e8ff));
  flat(-81.5,14.2,-44.85,100.4,0.22,0.22,"e|"+hx(0xff2bd6));
  flat(-81.5,0.2,-44.85,100.4,0.28,0.22,"e|"+hx(0xff2bd6));
  // celosías verticales de hormigón/acero en pisos superiores flanqueando el atrio central
  for(let x=-128;x<=-35;x+=3.2){
    if(Math.abs(x+81.5)<13)continue;
    box(x,5.2,-44.65,0.24,13.8,0.52,"r|"+hx(0x2a3240),"r|"+hx(0x1e2430),false);
  }
  // portal central acristalado con marco de acero y luz cian
  for(const sx of [-94,-69])box(sx,0.15,-44.3,0.75,19.2,0.9,"r|"+hx(0x1c222e),"r|"+hx(0x141822),true);
  flat(-81.5,11.6,-44.65,24.2,9.2,0.16,"e|"+hx(0x142c44));
  for(let y=6.8;y<=16.4;y+=3.2)strip(-81.5,y,-44.52,24.4,0.16,0.24,0x22e8ff);
  // marquesina volada de acceso comercial sobre la vereda (z = -44.8 a -40.0)
  box(-81.5,4.3,-42.4,96,0.42,4.8,"r|"+hx(0x1d2330),"r|"+hx(0x141822),false);
  strip(-81.5,4.28,-40.02,96.2,0.16,0.18,0xff2bd6);
  strip(-81.5,4.68,-40.02,96.2,0.12,0.16,0x22e8ff);
  for(const px of [-126,-110,-94,-69,-53,-37]){
    box(px,0.15,-40.5,0.42,4.15,0.42,"r|"+hx(0x222836),"r|"+hx(0x181c26),true);
    strip(px,4.12,-42.3,0.9,0.08,0.9,0xfff0d0);
    if(typeof coneAt==="function")coneAt(0xffd8a8,px,4.08,-42.3,0.35,2.3,0.18);
    if(typeof poolAt==="function")poolAt(0xffd8a8,px,0.19,-42.3,4.2,3.6,0.26);
    if(typeof puddleAt==="function")puddleAt(px+1.5,0.18,-38.8,2.2,1.3,0.2,0x1a2838);
  }
  // vitrinas luminosas diferenciadas en planta baja (tecnología, moda, café, librería, farmacia)
  const vCols=[[0x22e8ff,"TECNOLOGÍA"],[0xff2bd6,"MODA & ESTILO"],[0xffb84a,"PATIO COMIDAS"],[0x38ff80,"FARMACIA"],[0xffd23f,"LIBRERÍA"]];
  for(let i=0;i<5;i++){
    const vx=-120+i*19.2,[vc,vl]=vCols[i];
    box(vx,0.2,-44.55,14.8,3.65,0.24,"r|"+hx(0x181e28),"r|"+hx(0x141820),false);
    flat(vx,0.45,-44.4,13.6,3.05,0.08,"e|"+hx(dimc(vc,0.32)));
    strip(vx,3.55,-44.36,13.8,0.1,0.14,vc);
    tsign(vl,"#"+vc.toString(16).padStart(6,"0"),vx,5.35,-40.05,"n",8.2,1.15);
    glowAt(vc,vx,3.2,-43.4,4.8,2.8,0.26);
  }
  tsign("CENTRO COMERCIAL","#ff2bd6",-81.5,16.8,-44.55,"n",26,3.8);
  glowAt(0xff2bd6,-81.5,16.8,-43.5,18,5,0.26);
  sign("star","#22e8ff",-120,16.5,-44.55,"n",4.5,4.5);sign("bolt","#ffd23f",-43,16.5,-44.55,"n",4.5,4.5);
  rubble(-128,-50,7,18);
  fire(-128,14,-60,1.6,true);
  jersey(-139,-30,-100,-30);
  beam(-40,14.6,-60,2.4,1.0,1.0,0.15);

  /* ---- URGENCIAS: marquesina de ambulancias y triaje, celosías clínicas y Cruz Verde (#38ff80) ---- */
  lotSlab(-139,-24,28,130,0);edificio(-81.5,90,96,54,6,"s",{fh:3.8,kind:"hosp",mat:"stuc",col:0xe8ecec});
  // celosías verticales clínicas flanqueando el eje central de Cruz Verde
  for(let x=-126;x<=-37;x+=3.4){
    if(Math.abs(x+81.5)<14)continue;
    box(x,5.4,62.55,0.22,16.2,0.5,"r|"+hx(0xb8c4c8),"r|"+hx(0x9aa6aa),false);
  }
  // banda luminosa clínica superior e intermedia en verde salud (#38ff80)
  flat(-81.5,22.4,62.45,96.4,0.3,0.24,"e|"+hx(0x38ff80));
  flat(-81.5,5.15,62.45,96.4,0.2,0.22,"e|"+hx(0x22e8ff));
  // marquesina proyectada de ingreso de ambulancias y triaje (z = 62.4 hacia 55.6)
  box(-81.5,4.45,59.0,46,0.5,6.8,"r|"+hx(0xdfe6e8),"r|"+hx(0xc2ccd0),false);
  strip(-81.5,4.52,55.58,46.2,0.24,0.16,0x38ff80);
  strip(-81.5,4.88,55.58,46.2,0.1,0.14,0x22e8ff);
  for(const px of [-103,-90,-73,-60]){
    box(px,0.15,56.2,0.48,4.3,0.48,"r|"+hx(0x263238),"r|"+hx(0x1b2428),true);
    strip(px,0.65,56.2,0.52,0.14,0.52,0x38ff80);
    strip(px,4.35,58.8,1.2,0.08,1.2,0xdcf8ff);
    if(typeof coneAt==="function")coneAt(0x88ffd0,px,4.3,58.8,0.38,2.6,0.2);
    if(typeof poolAt==="function")poolAt(0x60ffb8,px,0.19,58.8,4.8,4.2,0.28);
  }
  // vitrinas de recepción iluminadas en planta baja
  for(const vx of [-114,-96,-67,-49]){
    flat(vx,0.45,62.5,11.4,3.1,0.1,"e|"+hx(0x1a3c3c));
    strip(vx,3.6,62.42,11.6,0.1,0.14,0x38ff80);
  }
  if(typeof puddleAt==="function")for(const px of [-96,-81,-66])puddleAt(px,0.18,53.2,2.5,1.4,0.3,0x162c28);
  tsign("URGENCIAS 24H","#38ff80",-81.5,20.5,62.3,"s",20,3.4);
  tsign("TRIAJE · ACCESO","#38ff80",-81.5,5.55,55.52,"s",14,1.6);
  glowAt(0x38ff80,-81.5,20.5,61.2,16,5,0.28);glowAt(0x38ff80,-81.5,5.5,54.8,12,3.4,0.26);
  sign("cross","#38ff80",-40,20.5,62.3,"s",5.5,5.5);
  sign("cross","#38ff80",-123,20.5,62.3,"s",5.5,5.5);
  for(const x of [-125,-108,-55,-38]){tent(x,42,7,8,0xd8dce0);strip(x,2.75,42,1.6,0.2,0.4,0x38ff80);}
  sandbags(-139,32,-110,32,2);sandbags(-53,32,-24,32,2);
  lotSlab(-139,-24,-296,-162,0);buildTorre();
  for(const s of [-1,1])sign("cross","#38ff80",TW.x+s*22.1,30,TW.z,s<0?"w":"e",6,6);
  for(const [x,z] of [[-130,-290],[-34,-290],[-130,-170]])tree(x,z,"lush");}
/* ---- bordes del mundo: muros y horizonte ---- */
function buildRim(){arqRim();}
