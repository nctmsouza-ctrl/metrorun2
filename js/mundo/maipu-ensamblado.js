/* Cyber-Vet · mundo/maipu-ensamblado.js — continuación de maipu.js. Script clásico: ámbito global compartido; el orden de carga de index.html importa. */
"use strict";
/* ---- ensamblado ---- */
{const XL=[-1045,-1008,-931,-854,-777,-700,-623,-546,-469,-378,-301,-224,-147,-16],ZL=[-610,
-542,-465,-388,-304,-220,-154,-77,-20,20,70,137,214,291,375,475];
 const WD={[-1045]:0,[-16]:0,[-610]:0,[-20]:0,[20]:0,[475]:0,[-469]:13,[-147]:15,[-388]:13,[-220]:13,[137]:13};
 gridFill(XL,ZL,WD,(x,z)=>z<0?(x>-180?[0,"blocks",0]:[2,rng()<0.6?"blocks":"mix",2]):(x>-160&&z<160?[0,
 "blocks",0]:[3,rng()<0.5?"casas":"blocks",2]));
 const XE=[16,102,200,300,438,522,606,690,774,WX1],ZE=[WZ0,-540,-480,-398,-318,-236,-171,-90,-20];
 gridFill(XE,ZE,{[16]:0,[WX1]:0,[WZ0]:0,[-20]:0,[438]:14,[-236]:12},(x,z)=>[x<220?0:(x<438?1:7),
 x<220||rng()<0.55?"blocks":"mix",x<438?1:0]);
 const XS=[16,102,200,290,380,470,560,650,740,WX1],ZS=[20,70,137,214,291,375,WZ1];
 gridFill(XS,ZS,{[16]:0,[WX1]:0,[20]:0,[WZ1]:0,[200]:14,[137]:13},(x,z)=>[z<70&&x<440?0:(x<200&&z<160?0:(x>440?7:3)),
 (z<70&&x<440)||(x<220&&z<160)||rng()<0.45?"blocks":"mix",3]);
 }
buildPlaza();buildCivic();buildEstadio();buildCampus();buildTemplo();buildRail();buildCentro();buildRim();
paintRoads();roadRubble();roadLamps();streetDress();
busCorridor();
for(let t=-590;t<880;t+=12){
  if(Math.abs(t)<20||onMR(t,0,MR[1]))continue;
  slab(t-4.5,t+4.5,-1.6,1.6,0x2a2c34,0.45);
  if(rng()<0.25)jersey(t-4,0,t+4,0);
}
sandbags(18,26,30,26,2);
for(const [q,x,z,ty,nm,tn,cn,sc,lv,rd] of [
 [0,90,48,"rat","Ratas del paradero",0xb8c0d0,5,1,2,8],[2,-224,-77,"rat","Perros de la población",
 0xe0a050,6,1.05,4,8],[2,-378,-154,"rat","Jauría de Hnos. Carrera",0xc87a30,7,1.1,6,8],
 [2,-469,-388,"drone","Vigías de Ordóñez",0xffb040,4,1,7,9],[2,-546,-304,"rat","Ratas de pasaje",
 0xd05050,7,1.1,8,8],[2,-301,-542,"rat","Plaga del norte",0x8a6a50,8,1.15,9,9],
 [2,-700,-465,"drone","Centinelas oxidados",0xff6a30,4,1.2,10,9],[2,-854,-304,"rat","Jauría de Rinconada",
 0x8a6a50,8,1.25,12,9],[4,-990,-250,"drone","Ojos del camino",0x9ad8ff,4,1.2,13,9],
 [3,-224,137,"rat","Perros de El Carmen",0xff90c0,6,1.05,5,8],[3,-469,214,"rat","Ratas de La Colonia",
 0xd070c0,7,1.1,7,8],[3,-700,375,"drone","Zumbadores del sur",0xe8e060,4,1.1,10,9],
 [3,-931,375,"rat","Plaga de las vías",0x8a6a50,8,1.25,12,9],[3,-800,230,"drone","Guardias del patio",0xff6a30,4,1.2,11,10],
 [4,-810,70,"drone","Centinelas del templo",0x7ae8ff,4,1.3,15,10],[4,-880,95,"rat","Fieles hambrientos",0xb0e0ff,8,1.3,16,10],
 [3,200,214,"rat","Ratas de Llona",0xff90c0,6,1.05,5,8],[3,102,375,"rat","Jauría del pasaje",
 0xd070c0,7,1.1,6,8],[3,290,375,"drone","Faroles caídos",0xffb040,4,1.05,7,9],
 [7,606,-236,"rat","Perros del campus",0xc070ff,7,1.1,8,9],[7,775,78,"drone","Restos del helicóptero",
 0xc0e8ff,4,1.2,9,10],[7,720,300,"rat","Jauría del instituto",0xb080ff,8,1.15,10,10],
 [6,571,-472,"drone","Saqueadores del estadio",0xff6a30,5,1.25,12,14],[6,480,-360,"rat","Ratas de tribuna",0xff8a50,7,1.15,11,9],
 [1,102,-540,"rat","Ratas de la piscina",0x60d0b0,6,1.05,6,8],[1,200,-480,"drone","Gaviotas de cobre",
 0x70e0e0,4,1.05,7,9],[7,522,-90,"rat","Perros de Esquina Blanca",0xc87a30,7,1.1,7,8],[7,690,
 -236,"drone","Vigías del oriente",0xc0a0ff,4,1.1,9,9]])
  {addCamp(q,x,z,ty,nm,tn,cn,sc,lv,rd);crate(x+4,z+3,2,0x3a3040);strip(x,0,z,0.8,0.4,0.8,0xff3050);glowAt(0xff3050,x,1,z,4,3,0.35);}


flushBatches();ALODM.push(...aflush(ASTAT,true));
buildGrid();

// respiraderos de vapor
const vents=[[-8,-4],[10,-8],[-18,10],[20,2],[2,16]];
for(const [x,z] of vents){
  const m=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.7,0.06,10),lam(0x0c0818));
  m.position.set(x,0.03,z);
  scene.add(m);
}
// vehículos flotantes
const flyers=[];
for(let i=0;i<0;i++){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(2.6,0.7,1.2),lam(0x2b2250));g.add(b);
  const l1=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.2,0.2),new THREE.MeshBasicMaterial({color:i%2?0xff2bd6:0x22e8ff}));
  l1.position.set(1.3,0,0);
  g.add(l1);
  const gl=glow(i%2?0xff2bd6:0x22e8ff,4,4,0.7);
  gl.position.set(1.4,0,0);
  g.add(gl);
  scene.add(g);
  flyers.push({
    g,cx:rr(-700,600),cz:rr(-450,350),R:rr(60,200),sp:rr(0.04,0.09)*(i%2?1:-1),y:rr(40,110),
    ph:rr(0,6.28)
  });
  }
// lluvia
const RAIN=CONFIG.mundo.gotasLluvia,rainPos=new Float32Array(RAIN*6),rainSeed=[];
for(let i=0;i<RAIN;i++)rainSeed.push([rr(-26,26),rr(0,30),rr(-26,26)]);
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute("position",new THREE.BufferAttribute(rainPos,3));
const rain=new THREE.LineSegments(rainGeo,new THREE.LineBasicMaterial({color:0x9ad8ff,transparent:true,
opacity:0.32,fog:false}));
rain.frustumCulled=false;
scene.add(rain);
