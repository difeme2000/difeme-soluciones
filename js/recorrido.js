/* Recorrido ilustrado: el scroll lleva la corriente desde la subestación en la montaña hasta las casas.
   Todo se dibuja en un lienzo, por capas a distinta velocidad. Unidades: el alto de la ventana equivale a 1000. */
(function(){
  "use strict";
  var trip=document.getElementById("recorrido"),cv=document.getElementById("escena");
  if(!trip||!cv||!cv.getContext)return;
  var c=cv.getContext("2d"),root=document.documentElement,top=document.querySelector("header.top");
  var cards=[].slice.call(trip.querySelectorAll(".esc")),N=cards.length-1;
  var quieto=matchMedia("(prefers-reduced-motion: reduce)");
  var W=0,H=0,S=1,dpr=1,G=760,TAU=Math.PI*2;
  root.classList.add("viaje");

  /* ---------- utilidades ---------- */
  function clamp(v,a,b){return v<a?a:v>b?b:v}
  function ss(a,b,v){v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)}
  function rnd(i){var v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v)}
  function rgb(h){return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
  // Un color por escena: mañana, día, tarde, bajo tierra, atardecer y noche.
  var PAL={
    sky1:["#a9d3e6","#8ec6e4","#f3cf8f","#e9a765","#27386c","#071a38"],
    sky2:["#fdeccd","#e3f2f1","#fdebc6","#f6c98d","#f08a4e","#1d3f70"],
    sun:["#f47a34","#fff3cf","#ee6a2a","#ee6a2a","#ffcf87","#f3f0dc"],
    farL:["#a5c0d0","#9fc3d6","#dca777","#cf935f","#7a5a83","#1c3a68"],
    farD:["#7fa3ba","#79a6c0","#c18a63","#b4774e","#57447a","#132c55"],
    mid:["#5f927f","#55957a","#9a8a4d","#8a7440","#40406b","#0f2648"],
    midD:["#4b7d6d","#438267","#84753f","#756236","#33345d","#0b1e3c"],
    land:["#2f6b52","#2f7552","#5d6d36","#54602f","#2b3350","#0c2038"],
    leaf:["#174c3e","#17543e","#374a25","#374a25","#1b2340","#07162a"],
    ink:["#0f2440","#0f2440","#2a2230","#2a2230","#141a38","#050f22"]
  };
  Object.keys(PAL).forEach(function(k){PAL[k]=PAL[k].map(rgb)});
  var K={};
  function colores(t){
    var i=Math.min(N-1,Math.floor(t)),f=ss(.15,.85,t-i);
    for(var k in PAL){var a=PAL[k][i],b=PAL[k][i+1];K[k]="rgb("+[0,1,2].map(function(j){return Math.round(a[j]+(b[j]-a[j])*f)}).join(",")+")"}
  }

  /* ---------- terreno y ruta de la corriente ---------- */
  function suelo(x){
    var m=1-ss(2050,2550,x);
    return G-m*(26+30*Math.sin(x*.0042+1)+14*Math.sin(x*.011));
  }
  var TORRES=[900,1500,2100],POSTES=[2560,2900];
  function alto(x){return suelo(x)-285}
  var P=[],L=[0];
  function a(x,y){P.push([x,y])}
  function vano(x1,y1,x2,y2,s){for(var i=1;i<=24;i++){var u=i/24;a(x1+(x2-x1)*u,y1+(y2-y1)*u+4*s*u*(1-u))}}
  a(430,520);
  vano(430,520,900,alto(900),36);vano(900,alto(900),1500,alto(1500),46);vano(1500,alto(1500),2100,alto(2100),46);
  vano(2100,alto(2100),2560,505,30);vano(2560,505,2900,505,18);
  a(2938,560);a(2938,640);a(2912,668);a(2912,1290);a(2932,1310);a(4680,1310);a(4700,1290);a(4700,690);
  a(4860,690);a(4860,842);a(7200,842);a(8700,842);
  for(var i=1;i<P.length;i++)L[i]=L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
  function distX(x,desde){for(var i=desde||1;i<P.length;i++)if(P[i][0]>=x&&P[i-1][0]<=x&&P[i][0]!==P[i-1][0])return L[i-1]+(L[i]-L[i-1])*(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return L[L.length-1]}
  function idx(x,y){for(var i=0;i<P.length;i++)if(P[i][0]===x&&P[i][1]===y)return i}
  var PARADAS=[0,distX(1600),L[idx(2938,640)]-30,distX(3900),L[idx(4700,690)]+80,L[L.length-2]];
  function punto(d){
    for(var i=1;i<P.length;i++)if(L[i]>=d){var u=(d-L[i-1])/(L[i]-L[i-1]||1);return {x:P[i-1][0]+(P[i][0]-P[i-1][0])*u,y:P[i-1][1]+(P[i][1]-P[i-1][1])*u,i:i}}
    return {x:P[P.length-1][0],y:P[P.length-1][1],i:P.length-1};
  }
  function distancia(t){var i=Math.min(N-1,Math.floor(t)),u=t-i;u=u*.35+ss(0,1,u)*.65;return PARADAS[i]+(PARADAS[i+1]-PARADAS[i])*u}

  /* ---------- pinceles ---------- */
  function poly(p,f){c.beginPath();c.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=f;c.fill()}
  function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
  function disc(x,y,r,f){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
  function line(p,w,s){c.beginPath();c.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.lineWidth=w;c.strokeStyle=s;c.stroke()}
  function rotulo(s,x,y,f,al){c.font='500 21px "IBM Plex Mono",monospace';c.textAlign=al||"left";c.fillStyle=f;c.fillText(s,x,y)}
  var x0=0,x1=0; // borde visible de la capa que se dibuja
  function ve(x,m){return x>x0-m&&x<x1+m}

  function cielo(t){
    var g=c.createLinearGradient(0,0,0,H*.8);g.addColorStop(0,K.sky1);g.addColorStop(1,K.sky2);
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.save();c.scale(S,S);
    var w=W/S,noche=ss(4.35,4.9,t);
    // Sol de afiche, con rayos planos. De noche queda la luna.
    var sx=w*(w<700?.72:.8),sy=t<4?330+60*Math.sin(t*1.1)+ss(2.2,4,t)*150:480+ss(4,4.5,t)*260;
    var estrecha=w<700;if(estrecha)sy+=t<4?150*(1-ss(3,4,t)*.5):75;
    if(noche<1){
      c.globalAlpha=.16*(1-noche);
      for(var i=0;i<18;i++){var q=i/18*TAU+t*.12;poly([sx,sy,sx+Math.cos(q)*2600,sy+Math.sin(q)*2600,sx+Math.cos(q+.17)*2600,sy+Math.sin(q+.17)*2600],"#fff")}
      c.globalAlpha=(1-noche)*.3;disc(sx,sy,118,K.sun);c.globalAlpha=1-noche;disc(sx,sy,84,K.sun);c.globalAlpha=1;
    }
    if(noche>0){
      for(i=0;i<90;i++){c.globalAlpha=noche*(.35+.65*rnd(i+9));disc(rnd(i)*w,rnd(i+300)*520,.9+rnd(i+77)*1.8,"#fff")}
      c.globalAlpha=noche;disc(sx,estrecha?390:190,54,"#f3f0dc");disc(sx+24,estrecha?376:176,48,K.sky1);c.globalAlpha=1;
    }
    c.globalAlpha=.55*(1-noche)*(1-ss(3.6,4.2,t)*.6);
    for(i=0;i<7;i++){
      var cx=((i*430+rnd(i)*200-t*70)%2900+2900)%2900-300,cy=250+rnd(i+40)*190,l=110+rnd(i+5)*120;
      c.fillStyle="#fff";c.beginPath();c.roundRect(cx,cy,l,20,10);c.roundRect(cx+l*.22,cy-15,l*.62,22,11);c.fill();
    }
    c.globalAlpha=1;c.restore();
  }

  // Cordillera con cara iluminada, cara en sombra y nieve.
  function cordillera(cam,t){
    var f=.14;x0=cam*f-60;x1=x0+W/S+120;c.save();c.translate(-cam*f,0);
    for(var i=Math.floor(x0/250)-2;i<=x1/250+2;i++){
      var x=i*250+rnd(i)*90,h=170+rnd(i+20)*140,y=800-h-60,b=230+rnd(i+3)*80;
      poly([x-b,800,x,y,x+b,800],K.farL);poly([x,y,x+b,800,x-28,800,x+20,y+h*.45],K.farD);
      if(h>235){c.globalAlpha=t>4?.45:.92;poly([x,y,x+b*.2,y+(h+60)*.2,x+b*.09,y+(h+60)*.16,x,y+(h+60)*.25,x-b*.08,y+(h+60)*.17,x-b*.2,y+(h+60)*.2],"#fff");c.globalAlpha=1}
    }
    c.restore();
  }
  function palma(x,y,h,tr,ho){
    line([x,y,x+h*.03,y-h],Math.max(2.4,h*.028),tr);
    c.lineWidth=Math.max(2.4,h*.03);c.strokeStyle=ho;
    for(var i=0;i<9;i++){var q=Math.PI*(1.02+i*.12),r=h*.24;c.beginPath();c.moveTo(x+h*.03,y-h);c.quadraticCurveTo(x+h*.03+Math.cos(q)*r*.7,y-h+Math.sin(q)*r*.9,x+h*.03+Math.cos(q)*r,y-h+Math.sin(q)*r*.3+r*.24);c.stroke()}
  }
  function loma(x){return 690-46*Math.sin(x*.0031+.6)-24*Math.sin(x*.0083)}
  function lomas(cam,t){
    var f=.42,x,i;x0=cam*f-60;x1=x0+W/S+120;c.save();c.translate(-cam*f,0);
    for(i=Math.floor(x0/170);i<=x1/170+1;i++){x=i*170+rnd(i+60)*110;if(x>330&&x<1150)palma(x,loma(x)+6,120+rnd(i+8)*90,K.midD,K.midD)}
    // Puente atirantado al fondo de la ciudad
    if(x1>2250){
      [2620,2960].forEach(function(p){
        line([p-13,740,p,430,p+13,740],7,K.midD);
        for(var j=1;j<8;j++){line([p,440+j*9,p-j*23,636],1.6,K.midD);line([p,440+j*9,p+j*23,636],1.6,K.midD)}
      });
      rect(2380,634,820,11,K.midD);
      var n=ss(4.4,4.95,t);if(n>0){c.globalAlpha=n;for(i=0;i<21;i++)disc(2395+i*40,630,3,"#ffd58a");c.globalAlpha=1}
    }
    c.beginPath();c.moveTo(x0,1000);for(x=x0;x<=x1+20;x+=20)c.lineTo(x,loma(x));c.lineTo(x1+20,1000);c.fillStyle=K.mid;c.fill();
    // Surcos de cafetal
    c.lineWidth=5;c.strokeStyle=K.midD;c.globalAlpha=.6;
    for(var r=1;r<6;r++){c.beginPath();for(x=x0;x<=x1+20;x+=20)c.lineTo(x,loma(x+r*16)+r*22);c.setLineDash([15,9]);c.stroke()}
    c.setLineDash([]);c.globalAlpha=1;c.restore();
  }

  function subestacion(){
    if(!ve(250,420))return;var y=suelo(250)+16,k=K.ink;
    rect(-40,y-6,520,22,"#c9ced2");
    [30,200,430].forEach(function(x){line([x-12,y,x,500,x+12,y],6,k);for(var h=0;h<4;h++)line([x-11+h*2,y-h*55-6,x+9-h*2,y-h*55-52],2.5,k)});
    line([18,520,442,520],7,k);line([18,534,442,534],3,k);
    [90,150,280,340].forEach(function(x){line([x,534,x,592],2.5,k);for(var j=0;j<4;j++)rect(x-7,540+j*9,14,5,"#b8572a")});
    rect(85,y-92,110,86,"#5d7284");rect(77,y-98,126,9,k);for(var i=0;i<7;i++)rect(92+i*15,y-84,7,70,"#41566a");
    [105,140,175].forEach(function(x){rect(x-4,y-126,8,30,"#b8572a")});
    rect(275,y-74,92,68,"#e8601c");rect(275,y-74,92,10,"#b8430f");poly([322,y-56,306,y-32,319,y-32,313,y-14,336,y-40,322,y-40],"#fff");
    for(i=0;i<21;i++)rect(-40+i*26,y-30,3,34,k);line([-40,y-24,480,y-24],2,k);
  }
  function torre(x){
    if(!ve(x,120))return;var y=suelo(x)+8,k=K.ink,h=suelo(x)-330;
    line([x-44,y,x-9,h+90,x-7,h,x,h-26,x+7,h,x+9,h+90,x+44,y],5,k);
    for(var i=0;i<5;i++){var u=i/5,v=(i+1)/5,q=44-35*u,p=44-35*v,yy=y+(h+90-y)*u,y2=y+(h+90-y)*v;line([x-q,yy,x+p,y2],2.4,k);line([x+q,yy,x-p,y2],2.4,k)}
    line([x-74,h+14,x,h-6,x+74,h+14,x-74,h+14],3.6,k);
    [-68,0,68].forEach(function(o){for(var j=0;j<4;j++)rect(x+o-6,h+17+j*7,12,4,"#b8572a")});
  }
  function lineasSec(){ // fases paralelas a la energizada
    c.globalAlpha=.75;
    [-1,1].forEach(function(s){
      for(var i=1;i<P.length&&P[i][0]<=2900;i++)if(ve(P[i][0],60)){var o=P[i][0]<2300?s*(s<0?9:11):s*8;line([P[i-1][0]+s*34,P[i-1][1]+o,P[i][0]+s*34,P[i][1]+o],1.7,K.ink)}
    });c.globalAlpha=1;
  }
  function poste(x,trafo,d){
    if(!ve(x,160))return;var k=K.ink;
    poly([x-10,G+6,x-6,470,x+6,470,x+10,G+6],"#b9b4aa");rect(x+1,470,5,G-464,"#918b80");
    rect(x-52,508,104,9,k);[-44,0,44].forEach(function(o){rect(x+o-5,490,10,18,"#b8572a")});
    if(!trafo)return;
    var on=d>=L[idx(2938,560)];
    rect(x+9,572,14,10,k);c.fillStyle="#6f8596";c.beginPath();c.roundRect(x+18,556,62,98,12);c.fill();
    rect(x+60,566,20,80,"#4f6678");rect(x+30,538,8,20,"#b8572a");rect(x+56,538,8,20,"#b8572a");
    poly([x+50,578,x+34,606,x+47,606,x+41,630,x+64,598,x+51,598],on?"#ffc23d":"#dfe7ee");
    rotulo("45 kVA",x+94,596,k);rotulo("13,2 kV",x-70,478,k,"right");rotulo("120/240 V",x+94,640,k);
    // Puesta a tierra
    line([x-9,650,x-14,G,x-14,960],3,"#3f9a62");line([x-34,960,x+6,960],4,"#3f9a62");line([x-26,972,x-2,972],4,"#3f9a62");line([x-20,984,x-8,984],4,"#3f9a62");
  }
  function arbol(x,h,o){if(!ve(x,90))return;var y=suelo(x)+4;rect(x-4,y-h*.5,8,h*.5,K.ink);disc(x,y-h*.72,h*.32,o?K.leaf:K.land);disc(x+h*.2,y-h*.56,h*.24,K.leaf);disc(x-h*.22,y-h*.54,h*.22,K.leaf)}

  function subsuelo(cam,camY){
    // Capa de suelo visible en corte
    c.beginPath();c.moveTo(x0,2100);for(var x=x0;x<=x1+20;x+=20)c.lineTo(x,suelo(x));c.lineTo(x1+20,2100);c.fillStyle=K.land;c.fill();
    var a0=x0;
    // En la montaña el corte empieza más hondo; en la ciudad, bajo el andén
    c.save();c.beginPath();c.moveTo(a0,1050);c.lineTo(2440,1050);c.lineTo(2500,G+14);c.lineTo(Math.max(x1+40,2540),G+14);c.lineTo(Math.max(x1+40,2540),2200);c.lineTo(Math.min(a0,2440),2200);c.lineTo(Math.min(a0,2440),1050);c.clip();
    [["#5b3a2b",0],["#4a2e25",150],["#3b2521",330],["#2c1c1d",520]].forEach(function(b,j){
      c.beginPath();c.moveTo(a0-20,2200);for(var x=a0-20;x<=x1+40;x+=30)c.lineTo(x,G+14+b[1]+(j?14*Math.sin(x*.006+j*2)+7*Math.sin(x*.017+j):0));c.lineTo(x1+40,2200);c.fillStyle=b[0];c.fill();
    });
    for(var i=Math.floor(a0/70);i<=x1/70;i++){var r=5+rnd(i+90)*13,yy=G+70+rnd(i+31)*640;if(Math.abs(yy-1310)<70||Math.abs(yy-842)<50)yy+=140;c.fillStyle=i%3?"#6d4a38":"#83604a";c.beginPath();c.ellipse(i*70+rnd(i)*40,yy,r*1.5,r,rnd(i+2),0,TAU);c.fill()}
    c.restore();
    if(x1<2500)return;a0=Math.max(x0,2500);
    rect(a0,G,x1-a0+40,15,"#c3c6c9");if(x1>3050)rect(Math.max(a0,3050),G+2,Math.min(x1+40,4560)-Math.max(a0,3050),18,"#39424e");
  }
  function ductos(){
    if(x1>2850&&x0<4800){
      rect(2890,1256,1832,108,"#8d8f92");rect(2890,1256,1832,8,"#a9abad");
      c.fillStyle="#d95f1e";[1272,1320].forEach(function(y){c.beginPath();c.roundRect(2900,y,1812,32,16);c.fill()});
      rect(2908,1294,1796,32,"#40291f");rect(2908,1326,1796,3,"#22130f");
      c.setLineDash([46,18]);line([2960,1200,4660,1200],7,"#ffc23d");c.setLineDash([]);
      rect(2899,G+4,26,510,"#7c8288");rect(2904,G+4,16,510,"#40291f");rect(4687,G,26,510,"#7c8288");rect(4692,G,16,510,"#40291f");
      [4140].forEach(function(x){
        rect(x-78,G+18,156,612,"#9b9da0");rect(x-62,G+34,124,580,"#1f2733");rect(x-46,G-2,92,12,"#1b2430");
        for(var j=0;j<11;j++)rect(x-54,G+70+j*48,26,6,"#c9ced2");
        rect(x-78,1290,20,40,"#d95f1e");rect(x+58,1290,20,40,"#d95f1e");
      });
    }
    if(x1>4840)rect(4850,830,3900,24,"#8a4a26"),rect(4850,833,3900,18,"#2a1a17");
  }
  function gabinete(d,ms){
    var x=4700;if(!ve(x+60,220))return;var on=d>=L[idx(4700,690)]-20;
    rect(x-30,G-196,236,200,"#dfe4e8");rect(x-30,G-196,236,12,"#e8601c");rect(x-40,G-206,256,12,K.ink);
    for(var i=0;i<8;i++){
      var mx=x+4+(i%4)*56,my=G-152+(i>3?62:0);
      disc(mx,my,22,"#8fa0ae");disc(mx,my,18,on?"#fff6d8":"#f4f6f8");
      var q=on?ms*.002+i:i;line([mx-Math.cos(q)*11,my-Math.sin(q)*4,mx+Math.cos(q)*11,my+Math.sin(q)*4],3,on?"#e8601c":"#8fa0ae");
    }
    rotulo("kWh",x+88,G-20,"#33475c","center");
  }
  var FACH=["#f0b35a","#e97b52","#7fb0c4","#f3e2c0","#c95d4a","#8fae7a"];
  function luz(x,d,x9){return ss(0,220,d-distX(x9||x,idx(4860,842)+1))}
  function ventana(x,y,w,h,l){rect(x-3,y-3,w+6,h+6,"#fff8ea");rect(x,y,w,h,"#2c405c");if(l>0){c.globalAlpha=l;rect(x,y,w,h,"#ffd36b");c.globalAlpha=1}line([x+w/2,y,x+w/2,y+h],2.5,"#fff8ea")}
  function sombra(t){return .5*ss(3.7,5,t)}
  function casa(x,i,d,t){
    if(!ve(x,170))return;var w=196,h=128+(i%2)*26,y=G-h,l=x>6900?luz(6900,d):luz(x,d);
    line([x,842,x,G],5,l>0?"#ff8d3a":"#1a1214");
    rect(x-w/2,y,w,h,FACH[i%6]);rect(x-w/2,G-24,w,24,"#7a3b2c");
    c.globalAlpha=sombra(t);rect(x-w/2,y,w,h,"#141b46");c.globalAlpha=1;
    poly([x-w/2-18,y+4,x-w/2+26,y-54,x+w/2-26,y-54,x+w/2+18,y+4],t>4.2?"#7a3438":"#b14e35");
    if(i%3===1){for(var j=0;j<4;j++){poly([x-66+j*34,y-8,x-52+j*34,y-46,x-22+j*34,y-46,x-36+j*34,y-8],"#17315e");line([x-59+j*34,y-27,x-29+j*34,y-27],1.6,"#8dbcf0")}}
    ventana(x-76,y+34,44,42,l);ventana(x+32,y+34,44,42,l);rect(x-19,G-84,38,84,"#4a2a22");
    if(l>0){c.globalAlpha=l*.3;poly([x-74,G,x-120,G+13,x-10,G+13,x-34,G],"#ffd36b");c.globalAlpha=1}
  }
  function edificio(x,pisos,d,t){
    if(!ve(x,170))return;var w=230,h=pisos*56+30,y=G-h,l=luz(Math.min(x,6880),d);
    rect(x-w/2,y,w,h,pisos>5?"#d9dee3":"#e6cfa2");c.globalAlpha=sombra(t)*1.2;rect(x-w/2,y,w,h,"#141b46");c.globalAlpha=1;
    rect(x-w/2-7,y-10,w+14,12,K.ink);line([x,842,x,G],5,l>0?"#ff8d3a":"#1a1214");
    for(var p=0;p<pisos;p++)for(var k=0;k<4;k++){var o=rnd(p*7+k+x)>.24?clamp(l*pisos-p,0,1):0;if(p===0&&k>0&&k<3)continue;ventana(x-92+k*52,G-54-p*56,28,30,o)}
    rect(x-32,G-52,64,52,"#4a2a22");
  }
  function farol(x,d,t){
    if(!ve(x,140))return;var n=ss(3.6,4.4,t)*(x<4700?1:luz(Math.min(x,6880),d));
    line([x,G,x,G-168,x+34,G-178],5,K.ink);rect(x+24,G-182,26,8,K.ink);
    if(n>0){c.globalAlpha=n*.28;poly([x+24,G-174,x+50,G-174,x+112,G,x-38,G],"#ffd36b");c.globalAlpha=n;rect(x+26,G-174,22,5,"#fff1c0");c.globalAlpha=1}
  }

  function corriente(d,ms){
    var p=punto(d),i;
    // Tramo pendiente
    c.lineJoin="round";c.lineCap="round";
    c.beginPath();c.moveTo(p.x,p.y);for(i=p.i;i<P.length;i++){c.lineTo(P[i][0],P[i][1])}c.lineWidth=3.2;c.strokeStyle=K.ink;c.stroke();
    // Tramo energizado
    c.beginPath();c.moveTo(P[0][0],P[0][1]);for(i=1;i<p.i;i++)c.lineTo(P[i][0],P[i][1]);c.lineTo(p.x,p.y);
    c.globalAlpha=.3;c.lineWidth=15;c.strokeStyle="#ff9a3c";c.stroke();c.globalAlpha=1;
    c.lineWidth=5.5;c.strokeStyle="#e8601c";c.stroke();
    c.setLineDash([10,34]);c.lineDashOffset=-ms*.09;c.lineWidth=3;c.strokeStyle="#fff3cf";c.stroke();c.setLineDash([]);
    // Pulso
    var r=1+.12*Math.sin(ms*.008),g=c.createRadialGradient(p.x,p.y,2,p.x,p.y,74*r);
    g.addColorStop(0,"rgba(255,214,107,.95)");g.addColorStop(.35,"rgba(255,154,60,.45)");g.addColorStop(1,"rgba(255,154,60,0)");
    disc(p.x,p.y,74*r,g);disc(p.x,p.y,13,"#e8601c");disc(p.x,p.y,7,"#fff");
    c.lineCap="butt";
  }
  function primerPlano(cam,camY){ // hojas de plátano y cafeto, muy cerca de la cámara
    var f=1.45,o=1-ss(20,200,camY);if(o<=0)return;x0=cam*f-200;x1=x0+W/S+400;
    c.save();c.translate(-cam*f,camY*.6);
    for(var i=Math.floor(x0/210);i<=x1/210;i++){
      var x=i*210+rnd(i+12)*90;if(x>3000)break;
      for(var j=0;j<6;j++){var q=-Math.PI*(.14+j*.145),r=95+rnd(i*6+j)*75,ex=x+Math.cos(q)*r,ey=1010+Math.sin(q)*r,nx=-Math.sin(q)*24,ny=Math.cos(q)*24;
        c.beginPath();c.moveTo(x,1014);c.quadraticCurveTo((x+ex)/2+nx,(1010+ey)/2+ny,ex,ey);c.quadraticCurveTo((x+ex)/2-nx,(1010+ey)/2-ny,x,1014);c.fillStyle=j%2?K.leaf:K.ink;c.fill()}
      if(i%2)for(j=0;j<5;j++)disc(x-26+j*13,958+rnd(i+j)*26,6,"#d8452a");
    }
    c.restore();
  }

  function dibujar(t,ms){
    colores(t);
    var d=distancia(t),p=punto(d),w=W/S,foco=w<700?w*.5:w*.64;
    var cam=p.x-foco,camY=770*ss(780,1250,p.y);
    c.setTransform(dpr,0,0,dpr,0,0);cielo(t);
    c.save();c.scale(S,S);
    c.save();c.translate(0,-camY*.55);cordillera(cam,t);c.translate(0,-camY*.25);lomas(cam,t);c.restore();
    c.save();c.translate(-cam,-camY);x0=cam-20;x1=cam+w+20;
    var i,x;
    subsuelo(cam,camY);
    for(i=Math.floor(x0/150);i<=x1/150+1;i++){x=i*150+rnd(i+70)*90;if(x<2420&&(x<-90||x>560)&&TORRES.every(function(q){return Math.abs(q-x)>75}))(x>560&&rnd(i+4)>.45?palma(x,suelo(x)+4,130+rnd(i)*70,K.leaf,K.leaf):arbol(x,(x<560?58:92)+rnd(i)*36,i%2))}
    subestacion();TORRES.forEach(torre);
    ductos();
    [3140,3300,3520,3900,4110,4500].forEach(function(q,j){j%2?farol(q,d,t):arbol(q,130,1)});
    lineasSec();POSTES.forEach(function(q){poste(q,q===2900,d)});
    [5140,5390,5640].forEach(function(q,j){casa(q,j,d,t)});
    edificio(5920,7,d,t);casa(6180,3,d,t);casa(6430,4,d,t);edificio(6700,4,d,t);
    [6980,7230].forEach(function(q,j){casa(q,j+5,d,t)});edificio(7510,4,d,t);casa(7780,2,d,t);casa(8030,3,d,t);edificio(8300,6,d,t);casa(8560,1,d,t);
    [5015,5265,5515,5780,6055,6305,6560,6850,7105,7370,7650,7905,8160,8430].forEach(function(q){farol(q,d,t)});
    gabinete(d,ms);corriente(d,ms);
    c.restore();primerPlano(cam,camY);c.restore();
  }

  /* ---------- textos, scroll y recorrido automático ---------- */
  var OSC=[0,0,0,1,1,1],t=0,meta=0,previo=-1;
  function medir(){
    var r=cv.parentNode.getBoundingClientRect();W=r.width;H=r.height;S=H/1000;dpr=Math.min(2,window.devicePixelRatio||1);
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);previo=-1;leer();
  }
  function leer(){var m=trip.offsetHeight-H;meta=clamp((scrollY-trip.offsetTop)/m,0,1)*N}
  function textos(t){
    cards.forEach(function(e,i){
      var o=1-ss(.26,.46,Math.abs(t-i));
      e.style.opacity=o;e.style.visibility=o<.02?"hidden":"visible";e.style.transform="translateY("+((i-t)*46).toFixed(1)+"px)";
    });
    var fuera=scrollY>trip.offsetTop+trip.offsetHeight-90;
    top.classList.toggle("sobre",!fuera);
    top.classList.toggle("claro",!fuera&&!!OSC[Math.round(t)]);
  }
  var visible=true;
  function cuadro(ms){
    requestAnimationFrame(cuadro);
    var q=quieto.matches;
    if(q){t=Math.round(meta)}else{t+=(meta-t)*.11;if(Math.abs(meta-t)<.0006)t=meta}
    textos(t);
    if(!visible||document.hidden)return;
    if(q&&t===previo)return;
    previo=t;dibujar(t,q?0:ms);
  }
  addEventListener("scroll",leer,{passive:true});
  addEventListener("resize",medir);
  if("IntersectionObserver"in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(trip);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){previo=-1});
  medir();t=meta;requestAnimationFrame(cuadro);

  var btn=document.getElementById("auto"),yendo=false,ult=0,pos=0;
  function parar(){yendo=false;btn.setAttribute("aria-pressed","false")}
  function andar(ms){
    if(!yendo)return;
    var fin=trip.offsetTop+trip.offsetHeight-H,dt=Math.min(60,ms-ult);ult=ms;
    pos=Math.min(fin,pos+(trip.offsetHeight-H)*dt/30000);
    scrollTo({top:pos,behavior:"instant"});
    if(pos>=fin)parar();else requestAnimationFrame(andar);
  }
  btn.addEventListener("click",function(){
    if(yendo)return parar();
    var fin=trip.offsetTop+trip.offsetHeight-H;
    if(scrollY>=fin-4)scrollTo({top:trip.offsetTop,behavior:"instant"});
    yendo=true;pos=scrollY;ult=performance.now();btn.setAttribute("aria-pressed","true");requestAnimationFrame(andar);
  });
  ["wheel","touchstart"].forEach(function(ev){addEventListener(ev,function(e){if(yendo&&!btn.contains(e.target))parar()},{passive:true})});
  addEventListener("keydown",function(e){if(yendo&&/^(Arrow|Page|Home|End|Escape| )/.test(e.key)&&e.target!==btn)parar()});
})();
