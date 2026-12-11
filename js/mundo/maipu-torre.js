/* Cyber-Vet · mundo/maipu-torre.js — continuación de maipu.js. Script clásico: ámbito global compartido; el orden de carga de index.html importa. */
"use strict";
/* ---- TORRE MAIPÚ: edificio completo, 7 pisos de departamentos (28), vestíbulo y azotea ---- */
const TW={x:-81.5,z:-229,W:44,D:26,FH:5.6,NF:8};
const APTI=["bowl","lantern","fish","dragon","coin","star","cup","bolt","sun","mount","flame",
"heart","palm","wave","glass","eye","gear","pepper","guitar","skull"];
const APTC=[0x22e8ff,0xff2bd6,0xffb030,0x5dff8a,0xff5a4a,0xa77dff,0xffd23f,0x40d0ff];
const DOOR={x:TW.x,z:TW.z+16};
function floorY(k){return k===0?0.17:k*TW.FH+0.5;}
function goFloor(k){const NF=TW.NF,F=floorY(k);
  if(k===0){tpTo(TW.x,F,TW.z-9.6,Math.PI);toast("PLANTA BAJA","#20ffd0");}
  else if(k===NF){tpTo(TW.x-14.4,F,TW.z,-Math.PI/2);toast("AZOTEA","#20ffd0");}
  else{tpTo(TW.x,F,TW.z+0.6,-Math.PI/2);toast("PISO "+k,"#20ffd0");}}
function buildTorre(){
  const TX=TW.x,TZ=TW.z,FH=TW.FH,NF=TW.NF,E=21.7,Zc=12.7,th=0.5,H=210,T=NF*FH+0.5,tl=0x20ffd0;
  const wc=roofKey(0x1b2438),sl=roofKey(0x10162a),cl=roofKey(0x1c2038);
  function wall(ax,fix,a0,a1,y0,y1,thk,ops,key){key=key||wc;ops=(ops||[]).slice().sort((p,q)=>p[0]-q[0]);
    const P=(a,b,ya,yb)=>{if(b-a<0.02||yb-ya<0.02)return;const c=(a+b)/2;
      if(ax==="x"){box(TX+c,ya,TZ+fix,b-a,yb-ya,thk,key,key,false);addBox(TX+c,ya,TZ+fix,b-a,yb-ya,thk,"b");}
      else{box(TX+fix,ya,TZ+c,thk,yb-ya,b-a,key,key,false);addBox(TX+fix,ya,TZ+c,thk,yb-ya,b-a,"b");}};
    let cur=a0;for(const o of ops){P(cur,o[0],y0,y1);P(o[0],o[1],y0,o[2]);P(o[0],o[1],o[3],y1);cur=o[1];}P(cur,a1,y0,y1);}
  const ec="e|"+hx(dimc(tl,0.45));
  function glass(ax,fix,a,b,ya,yb){const c=(a+b)/2;
    if(ax==="x"){
      addBox(TX+c,ya,TZ+fix,b-a,yb-ya,0.2,"b");
      for(const e of [a,b])flat(TX+e,ya,TZ+fix,0.12,yb-ya,0.18,ec);
      flat(TX+c,yb-0.06,TZ+fix,b-a,0.12,0.18,ec);
      flat(TX+c,ya,TZ+fix,b-a,0.12,0.18,ec);
    }
    else{
      addBox(TX+fix,ya,TZ+c,0.2,yb-ya,b-a,"b");
      for(const e of [a,b])flat(TX+fix,ya,TZ+e,0.18,yb-ya,0.12,ec);
      flat(TX+fix,yb-0.06,TZ+c,0.18,0.12,b-a,ec);
      flat(TX+fix,ya,TZ+c,0.18,0.12,b-a,ec);
    }
    }
  // losas
  for(let k=1;k<=NF;k++){
    const y=k*FH;
    box(TX,y,TZ,TW.W,0.5,TW.D,sl,k===NF?roofKey(0x1a2028):sl,false);
    addBox(TX,y,TZ,TW.W,0.5,TW.D,"b");
    botq(TX,y,TZ,TW.W,TW.D,cl);
  }
  box(TX,0,TZ,TW.W-0.8,0.17,TW.D-0.8,roofKey(0x0e1424),roofKey(0x0e1424),false);
  mmAdd(TX,TZ,TW.W,TW.D);{const rec={id:"torre-maipu",landmarkId:"torre-maipu",name:"TORRE MAIPÚ",kind:"tower",lootTable:"lab",danger:4,x0:TX-22,x1:TX+22,z0:TZ-13,z1:TZ+13,y0:-1,y1:NF*FH};if(typeof MAIPU_MAP!=="undefined")MAIPU_MAP.registerInterior(rec);else INTR.push(rec);}
  // ---- planta baja: vestíbulo ----
  wall("x",-Zc,-21.95,21.95,0,FH,th,[]);
  wall("x",Zc,-21.95,21.95,0,FH,th,[[-4.5,4.5,0,4.6]]);
  wall("z",-E,-12.45,12.45,0,FH,th);
  wall("z",E,-12.45,12.45,0,FH,th);
  for(const [x,z] of [[-12,-4],[12,-4],[-12,5],[12,5]]){
    box(TX+x,0,TZ+z,1.2,FH,1.2,wc,wc,false);
    addBox(TX+x,0,TZ+z,1.2,FH,1.2,"b");
    flat(TX+x,0.3,TZ+z+0.62,0.3,FH-0.6,0.05,"e|"+hx(dimc(tl,0.6)));
  }
  {const k1=roofKey(0x12303a);
  box(TX,0,TZ+3,9,1.1,1.2,k1,k1,false);
  addBox(TX,0,TZ+3,9,1.1,1.2,"b");
  flat(TX,1.1,TZ+3,9.1,0.08,1.3,"e|"+hx(tl));
   for(const x of [-16,16]){const k2=roofKey(0x1a2a40);box(TX+x,0,TZ+7,4,0.5,1.4,k2,k2,false);addBox(TX+x,0,TZ+7,4,0.5,1.4,"b");}
   flat(TX,0.2,TZ-12.35,3.2,3.2,0.08,"e|"+hx(dimc(tl,0.7)));
   flat(TX-1.8,0.2,TZ-12.3,0.2,3.4,0.1,"e|"+hx(0xffffff));
   flat(TX+1.8,0.2,TZ-12.3,0.2,3.4,0.1,"e|"+hx(0xffffff));
   glowAt(tl,TX,1.8,TZ-11.8,6,5,0.45);
   lightAt(tl,TX,3,TZ-9,0.4);
   lightAt(0xffd8a8,TX,4.2,TZ+2,0.45);
   lightAt(0xff2bd6,TX-14,3,TZ+4,0.3);
   lightAt(0x22e8ff,TX+14,3,TZ+4,0.3);
   for(const x of [-8,8])flat(TX+x,FH-0.12,TZ,0.3,0.06,18,"e|"+hx(0xe8f4ff));
   for(const x of [-17,17])palmIn(TX+x,TZ-9,3.0);}
  USE.push({x:TX,z:TZ-10.6,y:0.17,r:2.8,txt:"ASCENSOR · E SUBIR · PLANTA BAJA",fn:()=>goFloor(1)});
  glowAt(tl,TX,4.2,TZ+13.2,9,5,0.4);sign("key","#20ffd0",TX,7.4,TZ+13.1,"n",5,5);
  flat(TX-5.1,0,TZ+13.1,0.3,4.8,0.2,"e|"+hx(tl));
  flat(TX+5.1,0,TZ+13.1,0.3,4.8,0.2,"e|"+hx(tl));
  flat(TX,4.7,TZ+13.1,10.5,0.3,0.2,"e|"+hx(tl));
  // ---- pisos 1..7: corredor + 4 departamentos ----
  const units=[{x0:-21.45,x1:-2.55,dw:-1.9,sg:-1,dx:-12.0},{x0:2.55,x1:21.45,dw:-1.9,sg:-1,
  dx:12.0},{x0:-21.45,x1:-0.15,dw:1.9,sg:1,dx:-10.8},{x0:0.15,x1:21.45,dw:1.9,sg:1,dx:10.8}];
  for(let k=1;k<NF;k++){const F=floorY(k),Yt=(k+1)*FH,ya=F+0.9,yb=F+4.0;
    wall("x",-Zc,-21.95,21.95,F,Yt,th,[[-17.5,-6.5,ya,yb],[6.5,17.5,ya,yb]]);
    glass("x",-Zc,-17.5,-6.5,ya,yb);
    glass("x",-Zc,6.5,17.5,ya,yb);
    wall("x",Zc,-21.95,21.95,F,Yt,th,[[-16.3,-5.3,ya,yb],[5.3,16.3,ya,yb]]);
    glass("x",Zc,-16.3,-5.3,ya,yb);
    glass("x",Zc,5.3,16.3,ya,yb);
    for(const sx of [-1,1]){
      const fx=sx*E;
      wall("z",fx,-12.45,12.45,F,Yt,th,[[-10,-3.5,ya,yb],[-1.2,1.2,ya,yb],[3.5,10,ya,yb]]);
      glass("z",fx,-10,-3.5,ya,yb);
      glass("z",fx,-1.2,1.2,ya,yb);
      glass("z",fx,3.5,10,ya,yb);
    }
    wall("x",-1.75,-21.45,21.45,F,Yt,0.3,[[-13.2,-10.8,F,F+3.0],[10.8,13.2,F,F+3.0]]);
    wall("x",1.75,-21.45,21.45,F,Yt,0.3,[[-12,-9.6,F,F+3.0],[9.6,12,F,F+3.0]]);
    wall("z",-2.4,-12.45,-1.9,F,Yt,0.3);wall("z",2.4,-12.45,-1.9,F,Yt,0.3);wall("z",0,1.9,12.45,F,Yt,0.3);
    // ascensor y luces del corredor
    flat(TX,F,TZ-1.55,3.2,3.1,0.06,"e|"+hx(dimc(tl,0.55)));
    flat(TX-1.7,F,TZ-1.55,0.18,3.3,0.08,"e|"+hx(0xffffff));
    flat(TX+1.7,F,TZ-1.55,0.18,3.3,0.08,"e|"+hx(0xffffff));
    for(const x of [-16,-8,0,8,16])flat(TX+x,Yt-0.08,TZ,0.4,0.06,2.4,"e|"+hx(0xe8f4ff));
    lightAt(0xbfe8ff,TX-12,F+3.9,TZ,0.3);lightAt(0xbfe8ff,TX+12,F+3.9,TZ,0.3);glowAt(tl,TX,F+1.6,TZ-1.2,5,4,0.3);
    USE.push({x:TX,z:TZ-0.2,y:F,r:2.6,txt:"ASCENSOR · E SUBIR · Q BAJAR · PISO "+k,fn:()=>goFloor(k+1),alt:()=>goFloor(k-1)});
    units.forEach((u,idx)=>{const own=(k===3&&idx===0),acc=own?tl:APTC[(k*3+idx*5+((rng()*8)|0))%APTC.length],
    wf=u.sg<0?-1.6:1.6,sz=wf-u.sg*0.05,face=u.sg<0?"n":"s";
      const mir=idx%2?-1:1;
      // marco y señal de la puerta
      flat(TX+u.dx-1.3,F,TZ+sz,0.14,3.1,0.1,"e|"+hx(acc));
      flat(TX+u.dx+1.3,F,TZ+sz,0.14,3.1,0.1,"e|"+hx(acc));
      flat(TX+u.dx,F+3.0,TZ+sz,2.74,0.14,0.1,"e|"+hx(acc));
      sign(own?"key":APTI[(k*4+idx*3+((rng()*20)|0))%APTI.length],"#"+acc.toString(16).padStart(6,
      "0"),TX+u.dx,F+3.7,TZ+sz,face,0.9,0.9,false);
      furnish(u,F,Yt,acc,mir,TX,TZ);});
  }
  // ---- azotea ----
  const A=T;beacon(TX,A+6,TZ,tl);
  for(const sx of [-1,1])for(const sz of [-1,1])strip(TX+sx*22.1,0,TZ+sz*13.1,0.6,A+0.2,0.6,tl);
  for(let k=1;k<=NF;k++){
    const y=k*FH;
    for(const sz of [-1,1])flat(TX,y,TZ+sz*13.02,44,0.14,0.08,ec);
    for(const sx of [-1,1])flat(TX+sx*22.02,y,TZ,0.08,0.14,26,ec);
  }
  for(const sz of [-1,1]){
    const b=roofKey(0x1a2434);
    box(TX,A,TZ+sz*12.8,44,1.1,0.25,b,b,false);
    addBox(TX,A,TZ+sz*12.8,44,1.1,0.25,"b");
    flat(TX,A+1.1,TZ+sz*12.8,44,0.08,0.3,"e|"+hx(dimc(tl,0.7)));
  }
  for(const sx of [-1,1]){
    const b=roofKey(0x1a2434);
    box(TX+sx*21.8,A,TZ,0.25,1.1,26,b,b,false);
    addBox(TX+sx*21.8,A,TZ,0.25,1.1,26,"b");
    flat(TX+sx*21.8,A+1.1,TZ,0.3,0.08,26,"e|"+hx(dimc(tl,0.7)));
  }
  {
    const kk=roofKey(0x1a2434);
    box(TX-18.4,A,TZ,3,3.4,3,kk,kk,false);
    addBox(TX-18.4,A,TZ,3,3.4,3,"b");
    flat(TX-16.85,A,TZ,0.1,3.0,2.2,"e|"+hx(tl));
    glowAt(tl,TX-16.5,A+1.6,TZ,4,4,0.4);
  }
  USE.push({
    x:TX-15.2,z:TZ,y:A,r:2.6,txt:"ASCENSOR · Q BAJAR · AZOTEA",fn:()=>toast("YA ESTÁS EN LA AZOTEA",
    "#20ffd0"),alt:()=>goFloor(NF-1)
  });
  lightAt(tl,TX-18,A+4,TZ,0.4);lightAt(0xff2bd6,TX+18,A+3,TZ-8,0.4);
  for(const [x,z,k] of [[18.5,-9,0],[18.5,9,1],[-18.5,-9,1],[-18.5,9,0],[18.5,0,0]])tree(TX+x,TZ+z,k?"lush":"dead",A);
  for(const [x,z] of [[0,-10.6],[8,10.6],[-8,10.6]]){
    const c=roofKey(0x2a3040);
    box(TX+x,A,TZ+z,3,1.4,1.6,c,c,false);
    addBox(TX+x,A,TZ+z,3,1.4,1.6,"b");
  }
}
// mobiliario del departamento
function furnish(u,F,Yt,acc,mir,TX,TZ){const hw=(u.x1-u.x0)/2,ucx=TX+(u.x0+u.x1)/2,dz=TZ+u.dw,sg=u.sg;
  const W=(uu,v)=>[ucx+uu,dz+sg*v];
  const FB=(uu,v,a,b,y,h,col,coll)=>{
    const [x,z]=W(uu,v),k=roofKey(col);
    box(x,F+y,z,a,h,b,k,k,false);
    if(coll!==false)addBox(x,F+y,z,a,h,b,"b");
  };
  const FE=(uu,v,a,b,y,h,col)=>{const [x,z]=W(uu,v);flat(x,F+y,z,a,h,b,"e|"+hx(col));};
  const dk=dimc(acc,0.5),tint=dimc(acc,0.25);
  FB(-mir*(hw-2.0),2.4,3.6,4.2,0,3.2,0x20283a);FE(-mir*(hw-2.0),4.55,3.0,0.06,2.4,0.1,acc);
  FB(mir*(hw-0.75),4.8,1.3,5.2,0,1.05,0x2a3a50);FE(mir*(hw-0.75),4.8,1.35,5.3,1.05,0.06,acc);
  FB(-mir*2.2,5.3,5.2,1.5,0,0.5,0x24385a);
  FB(-mir*2.2,4.4,5.2,0.4,0.5,0.7,0x1c2c48);
  FB(-mir*2.2,7.4,2.2,1.2,0,0.45,0x1a1a2a);
  FE(-mir*2.2,7.4,2.0,1.0,0.45,0.05,acc);
  {const [x,z]=W(-mir*2.2,6.9);topq(x,F+0.02,z,7,5,roofKey(tint));}
  FB(mir*(hw-2.6),9.0,4.2,3.6,0,0.55,0x1a1a2a);
  FB(mir*(hw-2.6),10.3,4.2,0.3,0.55,1.4,0x2a2030);
  FB(mir*(hw-2.6),8.8,3.8,3.0,0.55,0.25,dk);
  FE(mir*(hw-5.1),10.2,0.4,0.4,0.6,0.5,acc);
  FE(-mir*(hw-0.05),6.2,0.08,4.2,1.0,1.8,acc);
  {const [x,z]=W(-mir*(hw-1.3),9.4);box(x,F,z,0.9,0.5,0.9,roofKey(0x2a2030),roofKey(0x2a2030),false);palmIn(x,z,2.4,F+0.5);}
  const [lx,lz]=W(0,5.2);
  lightAt(acc,lx,F+3.9,lz,0.28);
  glowAt(acc,lx,F+2.6,lz,6,4,0.16);
  flat(lx,Yt-0.08,lz,6,0.06,0.3,"e|"+hx(0xe8f4ff));
  }
function palmIn(x,z,h,y0){
  y0=y0||0.17;
  strip(x,y0,z,0.2,h,0.2,0x4a3a2a);
  for(let i=0;i<5;i++){
    const a=i*1.26;
    strip(x+Math.cos(a)*0.8,y0+h-0.2,z+Math.sin(a)*0.8,1.6,0.1,0.4,0x22e8a0);
  }
  glowAt(0x22e8a0,x,y0+h,z,2.6,2,0.25);
}
