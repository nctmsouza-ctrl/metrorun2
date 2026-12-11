/* Cyber-Vet · js/mundo/ciudad-datos.js — tablas de barrios, estilos de fachadas y locales.
   Script clásico: ámbito global compartido; el orden de carga de index.html importa. */
"use strict";
const DIS=[
  {n:"CENTRO · PAJARITOS",col:"#22e8ff",fog:0x0b1420,amb:0x50688a,hs:0x6a86a8,hg:0x10141c,tint:0x0a2a4a},
  {n:"BARRIO CÍVICO",col:"#ffb030",fog:0x16110c,amb:0x7a6a55,hs:0x8a7a60,hg:0x14100a,tint:0x3a2808},
  {n:"POBLACIÓN GRAL. ORDÓÑEZ",col:"#ff6a30",fog:0x170c0c,amb:0x7a4a4a,hs:0x8a5a5a,hg:0x140808,tint:0x3a1410},
  {n:"LA COLONIA · EL CARMEN",col:"#ff7ab8",fog:0x120a16,amb:0x6a4a7a,hs:0x7a5a8a,hg:0x100814,tint:0x3a1030},
  {n:"TEMPLO VOTIVO",col:"#7ae8ff",fog:0x0a1218,amb:0x4a6a7a,hs:0x6a8a9a,hg:0x0a1014,tint:0x0a2a3a},
  {n:"PLAZA DE MAIPÚ",col:"#5dff8a",fog:0x07140e,amb:0x4a7a5e,hs:0x5a9a74,hg:0x0a140c,tint:0x0a3a1c},
  {n:"ESTADIO",col:"#ff4a20",fog:0x160a06,amb:0x7a4a3a,hs:0x8a5a4a,hg:0x120806,tint:0x3a1408},
  {n:"CAMPUS ORIENTE",col:"#c070ff",fog:0x0e0a18,amb:0x5a4a8a,hs:0x6a5a9a,hg:0x0c0814,tint:0x2a1048}
];
function districtAt(x,z){
  if(x>16&&x<431&&z>-230&&z<-20)return 5;
  if(Math.hypot(x+845,z-20)<150)return 4;
  if(x>306&&z<-398||x>438&&z<-318)return 6;
  if(x>16&&x<438&&z<-230)return 1;
  if(x>438&&z<0)return 7;
  if(x>380&&z>0&&typeof xD==="function"&&x>xD(z))return 7;
  if(Math.abs(x)<150&&Math.abs(z)<160)return 0;
  return z<0?2:3;
}
function inSafe(x,z){return (x>16&&x<431&&z>-230&&z<-20)||Math.hypot(x+845,z-20)<60;}
// id -> [muro, líneas, colores encendidos, prob. encendido, tipo (0 rejilla,1 ranura,2 balcón)]
const WSTY={
  g0:["#2c3648","#1a2230",["#22e8ff","#ffffff","#ff4060","#ffd23f"],0.34,0],
  g1:["#4a2e2e","#2a1a1a",["#ffd23f","#ff4060","#22e8ff"],0.30,0],
  g2:["#1e2838","#101824",["#22e8ff","#7ad8ff","#ffffff"],0.42,1],
  c0:["#4a1418","#26080c",["#ff3040","#ffb030","#ffd23f"],0.42,1],
  c1:["#2a1a22","#140a10",["#ffb030","#ff7a2a","#ff3040"],0.38,0],
  s0:["#b4502a","#6a2a14",["#ffd23f","#22e8ff","#ffffff"],0.30,0],
  s1:["#2a86a6","#145068",["#ffd23f","#ff5fa8","#ffffff"],0.30,0],
  s2:["#c89a2a","#7a5a14",["#22e8ff","#ff4060","#ffffff"],0.28,0],
  s3:["#6a8a3a","#34481a",["#ffd23f","#ff7a2a","#ffffff"],0.28,0],
  s4:["#a8407a","#5a1a40",["#ffd23f","#22e8ff","#ffffff"],0.30,0],
  k0:["#e89ab8","#a85a7a",["#ffffff","#ffd23f","#22e8ff"],0.36,2],
  k1:["#4ac4c0","#1a7a7a",["#ffffff","#ff7ab8","#ffd23f"],0.36,2],
  k2:["#f0d27a","#b08a2a",["#ffffff","#ff4a8a","#22e8ff"],0.34,2],
  k3:["#f08a6a","#a8402a",["#ffffff","#ffd23f","#22e8ff"],0.34,2],
  p0:["#3a2e28","#1e1612",["#ff6a20","#ffb030"],0.07,0],
  p1:["#2e2a2e","#161216",["#ff4a20","#ff8a2a"],0.05,1],
  h0:["#2a3050","#141830",["#ffd23f","#22e8ff","#ff2bd6","#ffffff"],0.4,0],
  h1:["#3a2a50","#1c1230",["#ff2bd6","#22e8ff","#ffd23f"],0.4,2]
};
const SHOP=[
  {ic:"cup",col:"#22e8ff",wall:0x1a2640,floor:0x0e1424,acc:0x22e8ff,acc2:0xff2bd6},
  {ic:"bowl",col:"#ff3040",wall:0x3a1418,floor:0x1c0a0e,acc:0xff3040,acc2:0xffb030},
  {ic:"pepper",col:"#ffb030",wall:0x4a3020,floor:0x22160c,acc:0xffb030,acc2:0x40d0a0},
  {ic:"palm",col:"#ff90c0",wall:0x2a4048,floor:0x122026,acc:0xff90c0,acc2:0x22e8d0},
  {ic:"key",col:"#20ffd0",wall:0x101e2e,floor:0x0a1220,acc:0x20ffd0,acc2:0xffffff}
];
