/* Cyber-Vet · mundo/maipu-plaza.js — continuación de maipu.js. Script clásico: ámbito global compartido; el orden de carga de index.html importa. */
"use strict";
/* ---- PLAZA DE MAIPÚ (sin memorial: barricadas, escombros y trincheras) ---- */
const PLZ={x0:16,x1:431,z0:-230,z1:-20};
const PN=[298,-164];
const PATHS=[[PN[0],PN[1],22,-226,7],[PN[0],PN[1],425,-226,5],[PN[0],PN[1],405,-112,5],[PN[0],
PN[1],300,-26,6],[PN[0],PN[1],24,-26,8],[22,-130,160,-26,4],[200,-226,PN[0],PN[1],4]];
const PLZX=[[312,-66,22],[405,-112,28],[PN[0],PN[1],20],[44,-40,16]];
function buildPlaza(){const P=PLZ;MAPLOTS.push([P.x0,P.x1,P.z0,P.z1,5]);
  topq((P.x0+P.x1)/2,0.03,(P.z0+P.z1)/2,P.x1-P.x0,P.z1-P.z0,"g|"+hx(0x2a5a30));
  for(let i=0;i<40;i++)topq(rn(P.x0+10,P.x1-10),0.034,rn(P.z0+10,P.z1-10),rn(8,26),rn(8,22),"g|"+hx(pk([0x30603a,0x24402a,0x3a6a30])));
  // Gran Explanada Cívica pavimentada (sector Metro / Glorieta, conectada por la diagonal)
  topq(335,0.042,-125,176,196,"p|"+hx(0xc8ccd4));
  const ck=roofKey(0x3a3c48);
  for(const [x,z,w,d] of [[(P.x0+P.x1)/2,P.z1-0.5,P.x1-P.x0,1],[(P.x0+P.x1)/2,P.z0+0.5,P.x1-P.x0,
  1],[P.x0+0.5,(P.z0+P.z1)/2,1,P.z1-P.z0],[P.x1-0.5,(P.z0+P.z1)/2,1,P.z1-P.z0]]){
    box(x,0,z,w,0.25,d,ck,ck,false);
    addBox(x,0,z,w,0.25,d,"f");
  }
  for(const p of PATHS)pathQuad(p[0],p[1],p[2],p[3],p[4],"p|"+hx(0xb0b4be),0.05);

  // Pileta Histórica en el nodo central: doble anillo de piedra, espejo de agua turquesa, columna central y bancas
  for(let i=0;i<24;i++){
    const a=i/24*6.283;
    rbox(PN[0]+Math.cos(a)*16.5,0,PN[1]+Math.sin(a)*16.5,4.4,0.48,1.1,-a+Math.PI/2,roofKey(0x4a4c58),
    roofKey(0x5a5c68),false);
  }
  for(let i=0;i<8;i++){
    const a=i/8*6.283;
    rbox(PN[0]+Math.cos(a)*13.2,0,PN[1]+Math.sin(a)*13.2,2.4,0.45,0.65,-a+Math.PI/2,roofKey(0x6e4e34),
    roofKey(0x6e4e34),true);
  }
  stack(PN[0],0,PN[1],10.5,0.75,10.5,roofKey(0x4a4e5c));flat(PN[0],0.76,PN[1],9.2,0.06,9.2,"e|"+hx(0x127888));
  stack(PN[0],0.75,PN[1],3.4,1.1,3.4,roofKey(0x5a5e6c));flat(PN[0],1.86,PN[1],2.6,0.06,2.6,"e|"+hx(0x22c8d8));
  strip(PN[0],1.9,PN[1],0.35,2.2,0.35,0x7ee8ff);glowAt(0x22e8ff,PN[0],3.2,PN[1],7,6,0.4);lightAt(0x22e8ff,PN[0],3.5,PN[1],0.65);

  // Pérgola de sombra en el parque arbolado (poniente)
  {const px=228,pz=-152;for(const dx of [-6,0,6])for(const dz of [-4,4])strip(px+dx,0,pz+dz,0.28,3.6,0.28,0x3a3e48);
   for(let x=-6;x<=6;x+=1.5)box(px+x,3.55,pz,0.16,0.22,9.2,roofKey(0x5a402c),roofKey(0x5a402c),false);
   for(const z of [-3.5,3.5])box(px,0,pz+z,8,0.45,0.6,roofKey(0x6e4e34),roofKey(0x6e4e34),true);lightAt(0xffd088,px,3.2,pz,0.45);}

  // trincheras, barricadas y escombros donde antes estaba el memorial
  dirt(130,-80,150,84);const TK=roofKey(0x07060a);
  for(const [z,o] of [[-52,0],[-80,6],[-108,-4]]){for(let x=70,k=0;x<190;x+=20,k++){const zz=z+(k%2?3:-3)+o*0;
  topq(x+10,0.04,zz,20,2.6,TK);
  sandbags(x,zz-1.9,x+20,zz-1.9,2);
  sandbags(x,zz+1.9,x+20,zz+1.9,2);
      if(k%2===0)topq(x+20,0.04,z,2.6,8,TK);}}
  for(const [x,z] of [[80,-66],[120,-94],[160,-62],[176,-118],[96,-118],[150,-40]])rubble(x,z,rn(3.5,6),14);
  jersey(60,-30,120,-30);jersey(140,-30,200,-30);wire(58,-124,200,-124);wire(56,-40,56,-120);
  for(const [x,z] of [[112,-70],[168,-100],[84,-104]])fire(x,0,z,1.1,true);
  for(let i=0;i<6;i++){
    const x=rn(66,196),z=rn(-118,-40);
    for(let k=0;k<4;k++)box(x+(k%2)*0.9,Math.floor(k/2)*0.5,z,0.8,0.5,0.8,roofKey(0x141214),
    roofKey(0x1a181a),false);
  }

  // acceso de metro del cruce (boca hundida abierta con barandas de vidrio/acero, escalinata y tótem)
  {const x=44,z=-40;topq(x,0.05,z,7.2,10.5,roofKey(0x030205));
   for(let s=0;s<8;s++){
     box(x,0.04,z+4.4-s*1.15,6.2,0.16,1.1,roofKey(0x3a404c),roofKey(0x4a505e),false);
     flat(x,0.2+s*0.02,z+4.4-s*1.15,5.8,0.04,0.12,"e|"+hx(dimc(0x22e8ff,0.28+s*0.07)));
   }
   for(const sx of [-3.6,3.6]){
     box(x+sx,0,z,0.16,1.15,10.6,roofKey(0x6a7480),roofKey(0x8894a0),true);
     strip(x+sx,0,z-4.8,0.24,4.2,0.24,0x2a3240);
     strip(x+sx,0,z+4.8,0.24,3.8,0.24,0x2a3240);
   }
   box(x,0,z-5.3,7.36,1.15,0.16,roofKey(0x6a7480),roofKey(0x8894a0),true);
   box(x,4.05,z,7.8,0.18,10.8,roofKey(0x203448),roofKey(0x2a4058),false);flat(x,3.96,z,7.2,0.08,10.2,"e|"+hx(0x1a7a9a));
   sandbags(x-4.8,z-6.0,x-4.8,z+4.8,2);sandbags(x+4.8,z-6.0,x+4.8,z+4.8,2);
   strip(x-4.4,0,z+5.8,0.34,5.6,0.34,0x9a1c24);tsign("METRO L5","#ffffff",x-4.4,5.8,z+5.95,"n",4.8,1.25);
   jersey(28,-28,36,-28);jersey(54,-28,62,-28);wire(26,-50,26,-30);beam(30,6,-50,-0.6,0.9,0.9,0.22);
   strip(30,0,-50,0.3,5.6,0.3,0x3a3440);}

  // acceso principal Metro Plaza de Maipú: Plaza Hundida abierta con escalinata monumental, pilares, marquesina volada y ascensor
  {const mx=312,mz=-66;
   // foso abierto hundido + escalinata ancha descendente desde Av. 5 de Abril (+z) y lateral poniente
   topq(mx,0.04,mz,22,15,roofKey(0x050810));
   for(let s=0;s<9;s++){const yy=0.06-s*0.26,zz=mz+6.4-s*1.25;
     box(mx,yy,zz,11.6,0.24,1.2,roofKey(0x464e5c),roofKey(0x586270),false);
     flat(mx,yy+0.25,zz+0.48,11.2,0.03,0.1,"e|"+hx(dimc(0x22e8ff,0.25+s*0.06)));}
   // barandas perimetrales abiertas (oeste, este y norte; sur abierto para bajar por la escalinata)
   box(mx-11,0,mz,0.2,1.15,15,roofKey(0x7a8490),roofKey(0x909aa6),true);
   box(mx+11,0,mz,0.2,1.15,15,roofKey(0x7a8490),roofKey(0x909aa6),true);
   box(mx,0,mz-7.5,22.2,1.15,0.2,roofKey(0x7a8490),roofKey(0x909aa6),true);
   for(const sx of [-6,6]){box(mx+sx,0,mz+7.4,10,1.15,0.2,roofKey(0x7a8490),roofKey(0x909aa6),true);}
   // pilares metálicos + gran marquesina volada abierta (sin muros cerrados)
   for(const px of [mx-9.5,mx-3.5,mx+3.5,mx+9.5])for(const pz of [mz-6.5,mz+6.5]){
     strip(px,0,pz,0.32,4.5,0.32,0x2a3442);
     addBox(px,0,pz,0.4,4.5,0.4,"b");
   }
   box(mx,4.55,mz,23.5,0.24,16.5,roofKey(0x1f3042),roofKey(0x283e54),false);flat(mx,4.45,mz,22.5,0.1,15.5,"e|"+hx(0x1a7a9a));
   flat(mx,4.68,mz+8.3,23.5,0.14,0.12,"e|"+hx(0xd82030)); // franja roja característica de acceso Metro
   tsign("METRO · PLAZA DE MAIPÚ","#22e8ff",mx,5.85,mz+8.1,"n",14,2.2);
   // ascensor acristalado al costado oriente
   box(mx+12.8,0,mz-2,2.8,4.5,2.8,roofKey(0x22384c),roofKey(0x2c465e),true);flat(mx+12.8,2.2,mz-0.55,2.2,3.4,0.08,"e|"+hx(0x22e8ff));
   // tótem vertical de acceso junto a Av. 5 de Abril
   strip(mx-9.8,0,mz+9.2,0.55,6.2,0.55,0xb81c28);tsign("L5 · METRO","#ffffff",mx-9.8,5.6,mz+9.55,"n",3.6,1.1);
   glowAt(0x22e8ff,mx,2.4,mz-2,10,5,0.35);lightAt(0x22e8ff,mx,3.8,mz,0.75);lightAt(0xffe0b0,mx-5,3.8,mz+3,0.5);
   USE.push({
     x:mx,z:mz-2,y:0,r:4.2,txt:"BAJAR AL METRO · REFUGIO PM-01",
     fn:()=>typeof escenas!=="undefined"&&escenas?escenas.go("metro-pm01",{zone:"base"}):toast("REFUGIO PM-01","#22e8ff")
   });
   for(const [x0,z0,x1,z1] of [[296,-51,304,-51],[320,-51,328,-51],[296,-80,328,-80],[295,
   -80,295,-51],[329,-80,329,-51]])sandbags(x0,z0,x1,z1,2);
   watchtower(296,-88,5.5,2.4);beam(328,6,-50,0.4,0.95,0.8,0.18);beam(296,6,-50,-0.5,0.95,0.8,0.21);}

  // glorieta octogonal: base de mando de sobrevivientes
  {const gx=405,gz=-112,R=9;slab(gx-11,gx+11,gz-11,gz+11,0x2a2c38,0.3);
   for(let i=0;i<8;i++){const a=(i+0.5)/8*6.283;
   strip(gx+Math.cos(a)*R,0.3,gz+Math.sin(a)*R,0.5,4.2,0.5,0x20ffd0);
   addBox(gx+Math.cos(a)*R,0.3,gz+Math.sin(a)*R,0.6,4.2,0.6,"b");
     const b=i/8*6.283;
     rbox(gx+Math.cos(b)*R*0.93,4.5,gz+Math.sin(b)*R*0.93,7.6,0.5,3.2,-b+Math.PI/2,roofKey(0x2a2c38),
     roofKey(0x3a3c48),false);
     }
   box(gx,4.6,gz,11,0.6,11,roofKey(0x2a2c38),roofKey(0x3a3c48),false);flat(gx,4.5,gz,12,0.1,12,"e|"+hx(0x20ffd0));
   for(const [x,z,h] of [[gx-3,gz-3,20],[gx+3,gz+2,15],[gx+1,gz-4,24]]){
     strip(x,5.2,z,0.2,h,0.2,0x8a8a9a);
     blinker(x,5.2+h,z,0xff2030,1.1+rng());
   }
   box(gx-4,4.6+0.6,gz+3,3,0.4,3,roofKey(0xd0d0d8),roofKey(0xe0e0e8),false);
   for(const [x,z] of [[gx-3.5,gz],[gx+3.5,gz]]){
     box(x,0.3,z,3,0.9,1.4,roofKey(0x3a3440),roofKey(0x4a4450),true);
     flat(x,1.2,z-0.3,2.4,1.2,0.1,"e|"+hx(pk([0x22e8ff,0x5dff8a,0xffb030])));
   }
   glowAt(0x20ffd0,gx,3,gz,14,8,0.25);lightAt(0x20ffd0,gx,3.5,gz,0.9);lightAt(0xffd8a8,gx,2.5,gz+3,0.5);
   for(const [x0,z0,x1,z1] of [[gx-16,gz-16,gx-4,gz-16],[gx+4,gz-16,gx+16,gz-16],[gx-16,gz+16,
   gx-4,gz+16],[gx+4,gz+16,gx+16,gz+16],[gx-16,gz-16,gx-16,gz+16],[gx+16,gz-16,gx+16,gz-4],
   [gx+16,gz+4,gx+16,gz+16]])sandbags(x0,z0,x1,z1,3);
   for(const [x,z,c] of [[372,-140,0x3a5a7a],[384,-150,0x6a3a2a],[372,-86,0x4a6a3a],[386,-78,
   0x6a5a2a],[360,-112,0x5a3a6a],[420,-150,0x3a4a5a]])tent(x,z,4,5,c);
   for(const [x,z] of [[378,-112],[395,-142]])fire(x,0,z,0.5,false);
   watchtower(425,-80,6,3.6);beam(gx,9,gz,1.2,0.85,1.4,0.15);tsign("BASE","#20ffd0",gx,7,gz+11.2,"n",4,1);
   USE.push({
     x:gx,z:gz+6,y:0.3,r:3,txt:"BASE DE MANDO · MISIONES PRÓXIMAMENTE",fn:()=>toast("RADIO: SIN SEÑAL · PRÓXIMAMENTE",
     "#20ffd0")
   });
   }

  // corona de árboles frondosos rodeando la Pileta Histórica y alamedas de senderos
  for(let i=0;i<14;i++){const a=i/14*6.283,tx=PN[0]+Math.cos(a)*22,tz=PN[1]+Math.sin(a)*22;
    if(!PATHS.some(p=>segDist(tx,tz,p[0],p[1],p[2],p[3])<p[4]/2+2.4))tree(tx,tz,"lush");}
  for(const p of [PATHS[0],PATHS[4],PATHS[3]]){const L=Math.hypot(p[2]-p[0],p[3]-p[1]),nx=-(p[3]-p[1])/L,nz=(p[2]-p[0])/L;
    for(let d=22;d<L-18;d+=13){const bx=p[0]+(p[2]-p[0])*(d/L),bz=p[1]+(p[3]-p[1])*(d/L);
      for(const sd of [-1,1]){
        const tx=bx+nx*sd*6.5,tz=bz+nz*sd*6.5;
        if(!PLZX.some(e=>Math.hypot(tx-e[0],tz-e[1])<e[2]))tree(tx,tz,"lush");
      }
      }}
  for(let x=26;x<=422;x+=15){if(Math.hypot(x-44,12)>18)tree(x,P.z1-5,"lush");if(Math.hypot(x-22,10)>14)tree(x,P.z0+5,"lush");}
  for(let z=-218;z<=-32;z+=15){tree(P.x0+5,z,"lush");tree(P.x1-5,z,"lush");}

  // vegetación frondosa densa del parque comunal
  for(let i=0;i<1400;i++){const x=rn(P.x0+4,P.x1-4),z=rn(P.z0+4,P.z1-4);
    if(PATHS.some(p=>segDist(x,z,p[0],p[1],p[2],p[3])<p[4]/2+2.4))continue;if(PLZX.some(e=>Math.hypot(x-e[0],z-e[1])<e[2]))continue;
    const trench=x>54&&x<204&&z>-126&&z<-34;const r=rng();
    if(trench){if(r<0.2)tree(x,z,"dead");continue;}
    if(x>285&&x<345&&z>-95&&z<-42)continue; // despeja frente inmediato al acceso principal del metro
    if(r<0.74)tree(x,z,rng()<0.12?"dead":"lush");
    else if(r<0.9)shrub(x,z);
    else if(r<0.95)dirt(x,z,rn(4,9),rn(4,9));
    else grass(x,z,rn(3,8),rn(3,8));
    }
  for(let t=0.08;t<0.95;t+=0.14){
    for(const p of [PATHS[0],PATHS[4]]){
      const x=p[0]+(p[2]-p[0])*t,z=p[1]+(p[3]-p[1])*t;
      lamp(x+3.6,z+3.6,pk([0x5dff8a,0xffd23f,0x22e8ff]),5.4);
    }
  }
  // letreros comerciales genéricos alrededor de la Plaza (Av. 5 de Abril y oriente)
  for(const [txt,col,x,y,z,f] of [["GALERÍA MAIPÚ","#ff2bd6",62,4.8,22,"s"],["FARMACIA","#40ffa0",
  148,4.6,22,"s"],["ÓPTICA Y SALUD","#22e8ff",244,4.6,22,"s"],["CAFÉ CENTRAL","#ffd23f",336,
  4.6,22,"s"],["LIBRERÍA","#ff9e44",420,4.6,22,"s"],["GALERÍA ORIENTE","#22e8ff",440,5.2,-140,
  "w"]]){
    tsign(txt,col,x,y,z,f,8.5,1.6);glowAt(parseInt(col.slice(1),16),x,y,z+(f==="s"?-1:0),6,2.5,0.28);}
  // charcos reflectantes localizados en explanada cívica y senderos de la Plaza
  if(typeof puddleAt==="function"){
    for(const [px,pz,rx,rz,a] of [[312,-58,3.2,2.0,0.4],[298,-72,2.5,1.6,1.1],[328,-74,2.8,1.5,0.2],
      [226,-110,2.6,1.7,0.8],[172,-130,3.0,1.6,0.3],[92,-160,2.4,1.5,1.4],[56,-28,2.6,1.5,0.6]])
      puddleAt(px,0.185,pz,rx,rz,a,0x182636);
  }
  jersey(250,-22,290,-22);jersey(312,-22,420,-22);wire(18,-60,18,-222);wire(20,-228,200,-228);}
/* ---- barrio cívico: edificio consistorial (municipalidad), teatro, bomberos, mercado y piscina ---- */
function buildCivic(){
  /* ---- EDIFICIO CONSISTORIAL / MUNICIPALIDAD: pórtico con columnata, celosías solares y vitrinas cívicas ---- */
  lotSlab(22,166,-312,-242,1);edificio(94,-284,128,40,3,"n",{fh:4.2,kind:"ofi",g:"lobby",mat:"stuc",col:0xe6dcc8});
  // celosías verticales travertino en niveles 2 y 3 (identidad cívica moderna)
  for(let x=34;x<=154;x+=3.2){
    if(Math.abs(x-94)<16)continue;
    box(x,4.8,-263.75,0.24,7.4,0.52,"r|"+hx(0xc8beaa),"r|"+hx(0xb0a692),false);
  }
  // cornisa dorada superior e iluminación arquitectónica
  flat(94,12.5,-263.65,128.4,0.26,0.28,"e|"+hx(0xffd23f));
  // pórtico / marquesina cívica monumental proyectada hacia la plaza (z = -264 a -258.4)
  box(94,4.5,-261.2,54,0.52,5.6,"r|"+hx(0xd4cab6),"r|"+hx(0xbab09c),false);
  strip(94,4.65,-258.38,54.2,0.16,0.16,0xffd23f);
  for(let px=70;px<=118;px+=8){
    box(px,0.15,-259.0,0.56,4.35,0.56,"r|"+hx(0xd8cfc0),"r|"+hx(0xbeb4a4),true);
    strip(px,4.36,-261.2,0.85,0.08,0.85,0xffe4a8);
    if(typeof coneAt==="function")coneAt(0xffd280,px,4.32,-261.2,0.3,2.2,0.16);
    if(typeof poolAt==="function")poolAt(0xffd280,px,0.19,-261.2,4.0,3.6,0.24);
  }
  // vitrinas de atención municipal iluminadas en planta baja
  for(const vx of [46,60,128,142]){
    flat(vx,0.55,-263.72,10.2,3.1,0.1,"e|"+hx(0x3a3222));
    strip(vx,3.7,-263.62,10.4,0.08,0.12,0xffd23f);
  }
  if(typeof puddleAt==="function")for(const px of [78,94,110])puddleAt(px,0.185,-255.2,2.4,1.3,0.4,0x1e2634);
  tsign("EDIFICIO CONSISTORIAL","#ffd23f",94,5.4,-258.35,"n",18,1.5);
  tsign("MUNICIPALIDAD","#ffd23f",94,11.4,-263.55,"n",19,2.4);
  glowAt(0xffd23f,94,11.4,-262.4,16,4.5,0.26);
  rubble(30,-252,5,12);fire(150,13.2,-300,1.2,true);
  sandbags(78,-250,88,-250,2);sandbags(100,-250,110,-250,2);

  /* ---- TEATRO MUNICIPAL: marquesina luminosa teatral, celosías acanaladas y vitrinas de cartelera ---- */
  lotSlab(176,300,-312,-242,1);edificio(238,-282,110,44,1,"n",{fh:8.5,kind:"teatro",mat:"stuc",col:0xd8c4a8});
  // celosías verticales escénicas en la fachada alta del teatro
  for(let x=186;x<=290;x+=2.8){
    if(Math.abs(x-238)<18)continue;
    box(x,5.2,-259.75,0.22,3.2,0.46,"r|"+hx(0x523446),"r|"+hx(0x3e2434),false);
  }
  flat(238,8.45,-259.65,110.4,0.24,0.24,"e|"+hx(0xff2bd6));
  // marquesina teatral proyectada con cenefa dorada + neón magenta y focos de cielo
  box(238,4.15,-256.8,52,0.95,5.8,"r|"+hx(0x241428),"r|"+hx(0x1a0e1e),false);
  strip(238,4.98,-253.88,52.2,0.16,0.16,0xff2bd6);
  strip(238,4.24,-253.88,52.2,0.14,0.16,0xffd23f);
  for(let lx=215;lx<=261;lx+=4.6){
    strip(lx,4.62,-253.82,0.55,0.22,0.14,0xffe88a);
    strip(lx,4.08,-256.8,0.6,0.06,0.6,0xffe4a0);
  }
  for(const px of [214,228,248,262]){
    box(px,0.15,-254.6,0.42,4.0,0.42,"r|"+hx(0x2c1b30),"r|"+hx(0x1c1020),true);
    if(typeof coneAt==="function")coneAt(0xffa0e8,px,4.05,-256.8,0.32,2.2,0.18);
    if(typeof poolAt==="function")poolAt(0xff80d0,px,0.19,-256.8,4.4,3.8,0.28);
  }
  // vitrinas luminosas de cartelera teatral a ambos lados del acceso
  const pCols=[0xff2bd6,0x22e8ff,0xffd23f,0x8a5cff,0xff5a6a,0x38ff80];
  for(let i=0;i<6;i++){
    const vx=i<3?(192+i*6.6):(270+(i-3)*6.6),vc=pCols[i];
    box(vx,1.05,-259.65,2.4,2.5,0.22,"r|"+hx(0x1c1424),"r|"+hx(0x140e1a),false);
    flat(vx,1.2,-259.52,2.0,2.15,0.08,"e|"+hx(dimc(vc,0.55)));
    strip(vx,3.45,-259.48,2.1,0.08,0.1,vc);
    glowAt(vc,vx,2.2,-258.8,2.6,2.4,0.22);
  }
  if(typeof puddleAt==="function")for(const px of [224,238,252])puddleAt(px,0.185,-251.5,2.6,1.5,0.25,0x221830);
  tsign("TEATRO MUNICIPAL","#ff2bd6",238,7.25,-259.55,"n",19,2.4);
  tsign("CARTELERA","#ffd23f",238,4.62,-253.78,"n",13,0.95);
  glowAt(0xff2bd6,238,7.2,-258.2,16,4.5,0.3);rubble(292,-250,4,10);
  lotSlab(312,431,-392,-242,1);
  edificio(372,-296,64,50,2,"e",{fh:4.5,kind:"ofi",g:"lobby",mat:"brick"});
  edificio(398,-328,12,12,6,"e",{fh:4.2,kind:"ofi",occ:0,mat:"brick"});
  tsign("BOMBEROS","#ff3040",404.2,7.6,-296,"e",16,3);strip(399.4,25.9,-328,1.4,0.6,1.4,0xff2bd6);glowAt(0xff2bd6,404,9,-296,20,5,0.3);
  for(const [x,z,c] of [[330,-360,0x4a5a3a],[345,-372,0x4a5a3a],[362,-360,0x5a4a3a],[378,-376,0x3a4a5a]])tent(x,z,5,6,c);
  sandbags(320,-346,420,-346,3);wire(316,-388,426,-388);watchtower(326,-384,6,0.8);
  lotSlab(22,300,-392,-324,1);edificio(160,-362,256,50,1,"n",{fh:7.6,kind:"merc",roof:"none",mat:"conc"});
  for(let x=38;x<290;x+=12.6)gable(x,7.75,-362,12.4,50,2.6,roofKey(pk([0x5a6068,0x4a3a2a,0x6a4a2a])),false);
  tsign("MERCADO","#ffb030",160,6,-336.8,"n",14,3);fire(60,7.6,-370,1.3,true);rubble(270,-330,4,10);
  lotSlab(22,306,-476,-404,1);
  for(const [x,w] of [[92,100],[236,90]]){
    stack(x,0.15,-440,w+4,0.45,44,roofKey(0xb8c0c8));
    flat(x,0.5,-440,w,0.06,40,"e|"+hx(0x0a3a32));
    rubble(x+rn(-20,20),-440,4,6,0.5);
  }
  edificio(164,-466,40,14,1,"n",{fh:5.5,kind:"hall",mat:"conc",col:0xd0d8dc});tsign("PISCINA","#22e8ff",164,7.6,-458.8,"n",11,2.5);
  wire(22,-410,300,-410);for(const [x,z] of [[40,-420],[290,-462]])tree(x,z,"dead");}
/* ---- estadio (óvalo con campamento de refugiados) ---- */
function buildEstadio(){const cx=571,cz=-472,A=200,B=92,N=60;lotSlab(312,WX1,WZ0,-404,6,0x221c1a);
  topq(cx,0.17,cz,A*1.7,B*1.6,roofKey(0x163a1c));
  for(const [w,d,x] of [[A*1.5,0.3,0],[0.3,B*1.3,0]])topq(cx+x,0.18,cz,w,d,"e|"+hx(0x8a9a8a));
  for(let i=0;i<N;i++){const t0=i/N*6.283,t1=(i+1)/N*6.283,tm=(t0+t1)/2;if(i%15===0)continue;
    for(let k=0;k<4;k++){const a=A+8+k*7,b=B+8+k*7,x0=cx+a*Math.cos(t0),z0=cz+b*Math.sin(t0),x1=cx+a*Math.cos(t1),z1=cz+b*Math.sin(t1);
      const L=Math.hypot(x1-x0,z1-z0)+0.6,ang=Math.atan2(-(z1-z0),x1-x0),broken=(i*7+k)%11===0;
      const h=k<3?(2.6+k*3)*(broken?0.4:1):(broken?7:18);
      rbox((x0+x1)/2,0.15,(z0+z1)/2,L,h,k<3?7:3,ang,k<3?roofKey(pk([0x3a3e48,0x44485a,0x2a5a7a,
      0x7a2a2a])):"w|g2",roofKey(0x2a2c34),true);
      if(broken&&k===3){rubble((x0+x1)/2,(z0+z1)/2,6,10);if(nFire<70){nFire++;fire((x0+x1)/2,7,(z0+z1)/2,1.4,true);}}}}
  for(const t of [0.8,2.35,3.95,5.5]){const x=cx+(A+48)*Math.cos(t),z=cz+(B+48)*Math.sin(t);
  strip(x,0.15,z,0.8,38,0.8,0x3a3a44);
  addBox(x,0.15,z,1,38,1,"b");
  strip(x,38,z,6,2.4,1,0xf0f6ff);
  glowAt(0xf0f6ff,x,39,z,14,8,0.6);
    beam(x,38,z,Math.atan2(x-cx,z-cz)+Math.PI,1.15,0.5,0.12);}
  for(let i=0;i<34;i++){
    const a=rng()*6.283,r=Math.sqrt(rng())*0.8;
    tent(cx+Math.cos(a)*A*r,cz+Math.sin(a)*B*r,rn(3.5,5),rn(4,6),pk([0x3a5a7a,0x6a3a2a,0x4a6a3a,
    0x6a5a2a,0x5a3a6a,0x8a8a90]),rng()<0.5?"x":"z");
  }
  for(let i=0;i<5;i++)fire(cx+rn(-A*0.6,A*0.6),0.17,cz+rn(-B*0.6,B*0.6),0.6,i<2);
  tsign("ESTADIO","#ff4a20",cx,24,cz+B+38.6,"n",22,5);
  sandbags(450,-330,520,-330,3);
  sandbags(600,-326,700,-326,3);
  }
/* ---- campus oriente ---- */
function court(x,z,w,d,col){
  topq(x,0.17,z,w,d,roofKey(col||0x2a3a5a));
  const L="e|"+hx(0x8a92a0);
  topq(x,0.18,z-d/2+0.2,w,0.2,L);
  topq(x,0.18,z+d/2-0.2,w,0.2,L);
  topq(x-w/2+0.2,0.18,z,0.2,d,L);
  topq(x+w/2-0.2,0.18,z,0.2,d,L);
  topq(x,0.18,z,0.2,d,L);
}
function field(x,z,w,d){topq(x,0.17,z,w,d,roofKey(0x1a4a22));
const L="e|"+hx(0x9aa89a);
topq(x,0.18,z-d/2+0.6,w-2,0.3,L);
topq(x,0.18,z+d/2-0.6,w-2,0.3,L);
topq(x-w/2+1,0.18,z,0.3,d-2,L);
topq(x+w/2-1,0.18,z,0.3,d-2,L);
topq(x,0.18,z,0.3,d-2,L);
  for(const s of [-1,1]){
    strip(x+s*(w/2-1.5),0.17,z-3.6,0.2,2.4,0.2,0xe0e0e8);
    strip(x+s*(w/2-1.5),0.17,z+3.6,0.2,2.4,0.2,0xe0e0e8);
    strip(x+s*(w/2-1.5),2.5,z,0.2,0.2,7.4,0xe0e0e8);
  }
  }
function buildCampus(){
  lotSlab(527,769,-166,-25,7);
  edificio(600,-140,120,22,6,"n",{fh:3.8,kind:"aula",g:"lobby",mat:"conc"});
  edificio(735,-100,30,90,7,"w",{fh:3.8,kind:"ofi",mat:"conc"});
  edificio(585,-56,56,18,2,"n",{fh:3.8,kind:"aula",dmg:1,mat:"conc"});rubble(590,-40,8,16);fire(600,8,-56,1.6,true);
  mmAdd(600,-140,120,22);mmAdd(735,-100,30,90);mmAdd(585,-56,56,18);tsign("UNIVERSIDAD","#c070ff",600,20,-128.8,"n",22,4);
  court(660,-90,30,16);
  sandbags(640,-102,680,-102,3);
  sandbags(640,-78,680,-78,3);
  watchtower(540,-40,7,0.3);
  beam(720,27.2,-100,2.3,1.0,1.2,0.14);
  for(const [x,z] of [[640,-30],[620,-110],[700,-120]])tree(x,z,rng()<0.5?"dead":"lush");
  lotSlab(475,645,25,132,7);
  edificio(565,58,140,20,5,"s",{fh:3.8,kind:"aula",g:"lobby",mat:"brick"});
  edificio(500,100,24,44,7,"w",{fh:3.8,kind:"ofi",mat:"conc"});
  mmAdd(565,58,140,20);
  mmAdd(500,100,24,44);
  tsign("UNIVERSIDAD","#c070ff",565,15,47.8,"s",20,3.6);
  court(580,105,30,18,0x3a2a4a);
  sandbags(520,80,640,80,2);
  rubble(620,120,6,12);
  fire(500,26,100,1.4,true);
  lotSlab(655,895,25,132,7,0x1c2418);field(775,78,200,92);
  rubble(740,70,6,14);fire(740,0.2,70,1.3,true);
  lotSlab(565,895,142,470,7);
  edificio(640,175,130,24,4,"n",{fh:3.8,kind:"aula",g:"lobby",mat:"conc"});
  edificio(850,250,34,100,6,"w",{fh:3.6,kind:"ofi",mat:"stuc"});
  edificio(620,300,60,40,3,"n",{fh:3.4,kind:"aula",dmg:1,mat:"conc"});
  mmAdd(640,175,130,24);mmAdd(850,250,34,100);mmAdd(620,300,60,40);tsign("INSTITUTO","#22e8ff",640,13,187.2,"n",20,3.6);
  field(720,400,150,84);for(let i=0;i<10;i++)tent(rn(600,820),rn(330,350),4,5,pk([0x3a5a7a,0x6a3a2a,0x4a6a3a,0x8a8a90]));
  rubble(650,320,8,16);
  fire(620,10,300,1.5,true);
  fire(850,22,220,1.2,true);
  watchtower(580,460,6,-1.2);
  }
