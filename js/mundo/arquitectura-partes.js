/* Cyber-Vet · mundo/arquitectura-partes.js — continuación de arquitectura.js. Script clásico: ámbito global compartido; el orden de carga de index.html importa. */
"use strict";
/* ---- partes fijas (iguales de cerca y de lejos): techo, cornisas, pilastras, alero de puerta ---- */
function staticParts(b,R){if(b.roof.t==="gable")roofGable(b);else roofFlat(b,R);
  for(const o of b.op)if(o.cano){const s=o.s,ac=(o.a0+o.a1)/2,y=o.Y1+0.22;sbx("conc",b,s,ac-0.8,ac+0.8,y,y+0.09,-0.85,0,C3(0xb8b4ac));
    sbx("met",b,s,ac+0.75,ac+0.9,y-0.65,y-0.42,-0.1,0,C3(0x2a2a2c));
    sbx(o.lit?"lamp":"dark",b,s,ac+0.77,ac+0.88,y-0.6,y-0.45,-0.13,-0.1,o.lit?C3(0xffd8a0):C3(0x333333));
    if(o.lit)alit(0xffc890,...(()=>{const p=asp(b,s,ac+0.82,y-0.6,-0.5);return [p[0],p[1],p[2]];})(),0.5);
    if(o.Y0<0.3){
      sbx("conc",b,s,ac-0.75,ac+0.75,0,o.Y0,-0.6,0,C3(0x9a968e));
      const p=asp(b,s,ac-0.75,0,-0.6),q=asp(b,s,ac+0.75,o.Y0,0);
      acol(Math.min(p[0],q[0]),0,Math.min(p[2],q[2]),Math.max(p[0],q[0]),o.Y0,Math.max(p[2],
      q[2]));
    }
    }
  if(b.bands)for(const y of b.bands)for(const s of "fblr"){
    const L=sideL(b,s);
    sbx("stuc",b,s,-0.04,L+0.04,y,y+0.22,-0.04,0,b.bandc||cmul(b.ext.col,0.92));
  }
  if(b.pil)for(const [s,a] of b.pil)sbx(b.ext.mat,b,s,a-0.22,a+0.22,0.45,b.wtop,-0.12,0,cmul(b.ext.col,1.04));
  facadeProps(b,R);
  if(b.extra)b.extra(b,R);}
function facadeProps(b,R){
  if(b.noDet)return;
  const nearPlaza=b.cx>-180&&b.cx<480&&b.cz>-280&&b.cz<180;
  const SHP=[[2,0,2,2.2,0.75],[2,0,1,2.3,0.75],[2,1,1,2.2,0.75],[1,0,1,2.0,0.75]];
  for(const s of "fblr"){
    const L=sideL(b,s),ops=opsOf(b,s),hs=holesOf(b,s).sort((p,q)=>p.a0-q.a0);
    for(const o of ops){
      if(o.t==="s"){
        const sw=o.a1-o.a0,sh=o.Y1-o.Y0;
        if(nearPlaza&&R()<0.72){
          const pal=[[0x1c4a6e,0x22e8ff],[0x6a1d48,0xff2bd6],[0x1e5c3e,0x38ff80],[0x6e4a18,0xffd23f],[0x2c3448,0xff9e44]];
          const [tcHex,trHex]=pal[(R()*pal.length)|0],tc=C3(tcHex),tr=C3(trHex);
          sbx("met",b,s,o.a0-0.08,o.a1+0.08,o.Y1+0.08,o.Y1+0.26,-1.15,0,tc);
          sbx("lamp",b,s,o.a0-0.06,o.a1+0.06,o.Y1+0.06,o.Y1+0.12,-1.16,-1.1,tr);
          // luz interior de vitrina (franja superior emisiva suave) y letrero bandera vertical
          sbx("lamp",b,s,o.a0+0.12,o.a1-0.12,o.Y1-0.14,o.Y1-0.04,0.04,0.1,cmul(tr,0.9));
          if(sw>=2.6&&R()<0.48){
            sbx("met",b,s,o.a1+0.04,o.a1+0.12,o.Y1+0.35,o.Y1+1.35,-0.72,-0.06,C3(0x1c222e));
            sbx("lamp",b,s,o.a1+0.02,o.a1+0.14,o.Y1+0.42,o.Y1+1.28,-0.68,-0.12,tr);
          }
        }
        // persianas metálicas enrollables (a medio bajar o casi cerradas, típicas de comercio de barrio)
        if(sw>=1.2&&sh>=1.5&&R()<(nearPlaza?0.64:0.46)){
          const closedFrac=R()<0.72?(0.36+R()*0.34):(0.78+R()*0.15);
          const yBot=o.Y1-sh*closedFrac;
          const baseCol=pk2(R,[0x4a525e,0x3c4a56,0x58524a,0x344a44,0x443e48]);
          const cHi=C3(baseCol),cLo=cmul(cHi,0.72),cBox=cmul(cHi,0.58);
          // cajón superior de la cortina + rieles laterales
          sbx("met",b,s,o.a0-0.05,o.a1+0.05,o.Y1-0.02,o.Y1+0.22,-0.18,0,cBox);
          sbx("met",b,s,o.a0-0.04,o.a0+0.04,o.Y0,o.Y1,-0.1,-0.01,cBox);
          sbx("met",b,s,o.a1-0.04,o.a1+0.04,o.Y0,o.Y1,-0.1,-0.01,cBox);
          // lamas horizontales acanaladas
          const slatH=0.16;
          for(let yy=o.Y1-0.04,idx=0;yy>yBot+0.05;yy-=slatH,idx++){
            const y0=Math.max(yBot+0.05,yy-slatH+0.015);
            sbx("met",b,s,o.a0+0.02,o.a1-0.02,y0,yy,-0.085,-0.025,idx%2?cHi:cLo);
          }
          // barra inferior reforzada + candado central
          sbx("met",b,s,o.a0,o.a1,yBot,yBot+0.06,-0.11,-0.015,C3(0x22262e));
          const mc=(o.a0+o.a1)/2;
          sbx("met",b,s,mc-0.05,mc+0.05,yBot-0.06,yBot+0.02,-0.13,-0.08,C3(0x9a8438));
          // si quedó a medio bajar, deja asomar un brillo cálido suave desde el interior del local
          if(closedFrac<0.72&&R()<0.55){
            sbx("lamp",b,s,o.a0+0.12,o.a1-0.12,yBot+0.02,yBot+0.08,0.03,0.09,C3(pk2(R,[0xc89858,0x489eb8,0xb86888])));
          }
        }
        if(_isHttp&&nearPlaza&&sw>=2.3&&o.Y1+1.1<b.wtop&&R()<0.62){
          const [at,cc,cr,sw2,sh2]=SHP[(R()*SHP.length)|0],sc=(o.a0+o.a1)/2,sy0=o.Y1+0.32;
          sbx("met",b,s,sc-sw2/2-0.04,sc+sw2/2+0.04,sy0-0.04,sy0+sh2+0.04,-0.14,0,C3(0x181c22));
          sprop(b,s,cc,cr,sc-sw2/2,sc+sw2/2,sy0,sy0+sh2,-0.15,true,at);}
      }
      if(nearPlaza&&!o.rj&&o.t==="w"&&b.wtop>=6.8&&o.Y0>=3.2&&o.Y0<=11&&o.a1-o.a0>=1.1&&R()<0.34){
        sbx("conc",b,s,o.a0-0.18,o.a1+0.18,o.Y0-0.12,o.Y0-0.02,-0.9,0,C3(0xb6b2aa));
        sbx("met",b,s,o.a0-0.16,o.a1+0.16,o.Y0+0.82,o.Y0+0.88,-0.88,-0.82,C3(0x22262c));
        for(const ax of [o.a0-0.15,o.a1+0.15])sbx("met",b,s,ax-0.02,ax+0.02,o.Y0-0.02,o.Y0+0.86,-0.88,-0.82,C3(0x22262c));
        sq("reja",b,s,[[o.a0-0.15,o.Y0-0.02,-0.85],[o.a1+0.15,o.Y0-0.02,-0.85],[o.a1+0.15,
        o.Y0+0.84,-0.85],[o.a0-0.15,o.Y0+0.84,-0.85]],C3(0x22262c));
      }
      if(_isHttp&&o.t==="w"&&o.Y0>=3.2&&R()<0.2){
        const ax=o.a1+0.55;if(ax+0.4<L-0.3&&!ops.some(q=>q!==o&&q.a0<ax+0.45&&q.a1>ax-0.45&&q.Y0<o.Y0+0.7&&q.Y1>o.Y0-0.1)){
          sbx("met",b,s,ax-0.36,ax+0.36,o.Y0,o.Y0+0.52,-0.32,0,C3(0x9ca2aa));
          sprop(b,s,2,0,ax-0.34,ax+0.34,o.Y0+0.02,o.Y0+0.5,-0.33,false,1);}
      }
      if(_isHttp&&b.wtop>=6&&o.t==="w"&&o.Y0>=3&&R()<0.25)sprop(b,s,2,1,o.a0-0.1,o.a1+0.1,o.Y0-1.3,o.Y0-0.02,-0.02,"s",2);
    }
    if(!_isHttp||L<4)continue;
    let cur=0.5;
    for(const h of hs){
      if(h.a0-cur>=2.2&&R()<(nearPlaza?0.58:0.28)){const ac=(cur+h.a0)/2,r=R();
        if(r<0.28)sprop(b,s,0,0,ac-0.9,ac+0.9,0.55,1.85,-0.02,false,2);
        else if(r<0.5&&nearPlaza)sprop(b,s,1,0,ac-0.8,ac+0.8,0.9,2.1,-0.02,false,2);
        else if(r<0.75)sprop(b,s,0,2,ac-0.65,ac+0.65,0.8,2.0,-0.02,false,2);
        else{
          sbx("met",b,s,ac-0.32,ac+0.32,0.95,1.65,-0.15,0,C3(0x3a4048));
          sprop(b,s,r<0.88?1:2,r<0.88?1:2,ac-0.3,ac+0.3,0.97,1.63,-0.16,false,r<0.88?1:2);
        }
      }
      cur=Math.max(cur,h.a1+0.4);
    }
  }
}
function roofGable(b){const W=b.W,D=b.D,yT=b.top,p=b.roof.p,ov=0.5,rk=0.32,th=0.14,k=b.roof.mat,
col=b.roof.col,yR=yT+D/2*p,yE=yT-ov*p,E=b.ext,SO=C3(0xd8cfc0),FC=b.roof.fc||C3(0xe8e4da);
  lq(k,[-rk,yE,-ov],[W+rk,yE,-ov],[W+rk,yR,D/2],[-rk,yR,D/2],col);lq(k,[W+rk,yE,D+ov],[-rk,yE,D+ov],[-rk,yR,D/2],[W+rk,yR,D/2],col);
  // aleros: cara inferior de los voladizos
  lq("wood",[-rk,yE-th,-ov],[W+rk,yE-th,-ov],[W+rk,yT-th,0],[-rk,yT-th,0],SO);
  lq("wood",[W+rk,yE-th,D+ov],[-rk,yE-th,D+ov],[-rk,yT-th,D],[W+rk,yT-th,D],SO);
  for(const [u0,u1] of [[-rk,0],[W,W+rk]]){
    lq("wood",[u0,yE-th,-ov],[u1,yE-th,-ov],[u1,yR-th,D/2],[u0,yR-th,D/2],SO);
    lq("wood",[u1,yE-th,D+ov],[u0,yE-th,D+ov],[u0,yR-th,D/2],[u1,yR-th,D/2],SO);
  }
  // tapacanes y tapas laterales
  lq("wood",[-rk,yE-th-0.04,-ov-0.005],[W+rk,yE-th-0.04,-ov-0.005],[W+rk,yE+0.03,-ov-0.005],
  [-rk,yE+0.03,-ov-0.005],FC);
  lq("wood",[W+rk,yE-th-0.04,D+ov+0.005],[-rk,yE-th-0.04,D+ov+0.005],[-rk,yE+0.03,D+ov+0.005],
  [W+rk,yE+0.03,D+ov+0.005],FC);
  for(const u of [-rk-0.005,W+rk+0.005]){
    lq("wood",[u,yE-th-0.04,-ov],[u,yR-th-0.04,D/2],[u,yR+0.03,D/2],[u,yE+0.03,-ov],FC);
    lq("wood",[u,yE-th-0.04,D+ov],[u,yR-th-0.04,D/2],[u,yR+0.03,D/2],[u,yE+0.03,D+ov],FC);
  }
  // frontones
  AGR=1;for(const u of [0,W])lq(E.mat,[u,yT,0],[u,yT,D],[u,yR,D/2],[u,yR,D/2],E.col);AGR=0;
  alb(k,-rk,yR-0.04,D/2-0.16,W+rk,yR+0.07,D/2+0.16,cmul(col,0.9));
  // canaletas y bajadas
  const G=C3(0x8a8e92);for(const v of [-ov-0.14,D+ov+0.02])alb("met",-rk,yE-0.15,v,W+rk,yE-0.03,v+0.12,G);
  for(const [u,v] of [[0.08,-0.12],[W-0.16,-0.12],[0.08,D+0.04],[W-0.16,D+0.04]]){
    alb("met",u,0.1,v,u+0.08,yE-0.12,v+0.08,G);
    alb("met",u,yE-0.16,Math.min(v,v<0?-ov-0.08:v),u+0.08,yE-0.08,Math.max(v+0.08,v<0?v+0.08:D+ov+0.08),
    G);
  }
  // colisión escalonada del techo
  for(let i=0;i<4;i++){
    const va=-ov+i*(D/2+ov)/4,yt=yT+(va+(D/2+ov)/8)*p;
    acol(-rk,yT-0.25,Math.max(va,-ov),W+rk,Math.max(yt,yT),D-va);
  }
  }
function roofFlat(b,R){const W=b.W,D=b.D,yT=b.top,ph=b.wtop-yT,pt=0.15,E=b.ext,CC=C3(0xc4c0b8);
  hq("memb",0,0,W,D,yT,true,C3(0x8a8a86));acol(0,yT-0.25,0,W,yT,D);
  if(ph>0.05){wallF(E.mat,"+v",pt,pt,W-pt,yT,b.wtop,[],E.col);
  wallF(E.mat,"-v",D-pt,pt,W-pt,yT,b.wtop,[],E.col);
  wallF(E.mat,"+u",pt,pt,D-pt,yT,b.wtop,[],E.col);
  wallF(E.mat,"-u",W-pt,pt,D-pt,yT,b.wtop,[],E.col);
    alb("conc",-0.04,b.wtop,-0.04,W+0.04,b.wtop+0.06,pt+0.03,CC);
    alb("conc",-0.04,b.wtop,D-pt-0.03,W+0.04,b.wtop+0.06,D+0.04,CC);
    alb("conc",-0.04,b.wtop,pt,pt+0.03,b.wtop+0.06,D-pt,CC);
    alb("conc",W-pt-0.03,b.wtop,pt,W+0.04,b.wtop+0.06,D-pt,CC);
    acol(0,yT,0,W,b.wtop,pt);acol(0,yT,D-pt,W,b.wtop,D);acol(0,yT,0,pt,b.wtop,D);acol(W-pt,yT,0,W,b.wtop,D);}
  if(b.tanks)for(const [u,v] of b.tanks){
    alb("conc",u-0.7,yT,v-0.7,u+0.7,yT+0.25,v+0.7,C3(0x9a968e));
    acylL("met",u,yT+0.25,v,0.55,1.1,14,C3(pk2(R,[0x2a4a7a,0x1a1a1c,0xd8d8d0])),true);
    acol(u-0.6,yT,v-0.6,u+0.6,yT+1.35,v+0.6);
  }
  if(b.pent){const [u0,v0,u1,v1]=b.pent,h=2.7;
  AGR=0;
  alb(E.mat,u0,yT,v0,u1,yT+h,v1,cmul(E.col,0.95),8);
  alb("conc",u0-0.08,yT+h,v0-0.08,u1+0.08,yT+h+0.1,v1+0.08,CC);
    lq(_isHttp?"prop":"wood",[u0+0.3,yT+0.02,v0-0.005],[u0+1.2,yT+0.02,v0-0.005],[u0+1.2,yT+2.1,
    v0-0.005],[u0+0.3,yT+2.1,v0-0.005],_isHttp?AWHT:C3(0x4a4c50),null,_isHttp?propUV(0,2):null);
    acol(u0,yT,v0,u1,yT+h,v1);
    }}
/* ---- colisiones exteriores (fijas): muros con los vanos de puertas libres ---- */
function extCols(b){const tk=b.tk;acol(0,0,0,b.W,0.15,b.D);
  for(const s of "fblr"){const L=sideL(b,s),D=opsOf(b,s).filter(o=>o.t[0]==="d"||o.t==="o"||o.t==="g").sort((p,
  q)=>p.a0-q.a0);
  let cur=0;
    const box=(a0,a1,y0,y1)=>{
      if(a1-a0<0.01||y1-y0<0.01)return;
      const p=asp(b,s,a0,y0,0),q=asp(b,s,a1,y1,tk);
      acol(Math.min(p[0],q[0]),y0,Math.min(p[2],q[2]),Math.max(p[0],q[0]),y1,Math.max(p[2],
      q[2]));
    };
    for(const o of D){
      box(cur,o.a0,0,b.wtop);
      if(o.Y0>0.2)box(o.a0,o.a1,0,o.Y0);
      if(o.t==="o"&&o.rail)box(o.a0,o.a1,o.Y0,o.Y0+1.05);
      box(o.a0,o.a1,o.Y1,b.wtop);
      cur=o.a1;
    }
    box(cur,L,0,b.wtop);
    }}
