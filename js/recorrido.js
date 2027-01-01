/* Recorrido realista: seis escenas en 3D propias. El scroll acerca la cámara, funde una escena con la siguiente
   y lleva la corriente por el cable. RUTAS guarda el trazado del cable en cada imagen (0 a 1). */
(function(){
  "use strict";
  var RUTAS={"0w":[[[0.3228,0.5232],[0.9205,0.5232],[0.9196,0.5282],[0.9189,0.5326],[0.9181,0.5365],[0.9174,0.5399],[0.9162,0.5454],[0.915,0.5495],[0.9136,0.5532],[0.9102,0.5525],[0.9093,0.5493],[0.9085,0.5452],[0.9078,0.5401],[0.9076,0.5382]]],"1w":[[[-0.0297,0.3995],[0.0289,0.4073],[0.0845,0.4143],[0.1373,0.4204],[0.1875,0.4258],[0.2353,0.4305],[0.2808,0.4345],[0.3243,0.438],[0.3658,0.4409],[0.4054,0.4433],[0.4434,0.4452],[0.4797,0.4466],[0.5146,0.4476],[0.548,0.4482],[0.5801,0.4484],[0.6109,0.4483],[0.6406,0.4479],[0.6573,0.4522],[0.673,0.456],[0.6877,0.4593],[0.7015,0.462],[0.7145,0.4643],[0.7268,0.4662],[0.7384,0.4677],[0.7494,0.4689],[0.7598,0.4697],[0.7696,0.4702],[0.779,0.4705],[0.7879,0.4705],[0.7964,0.4703],[0.8045,0.4698],[0.8122,0.4692],[0.8196,0.4684],[0.8266,0.4673],[0.8334,0.4661],[0.8398,0.4648],[0.846,0.4633],[0.852,0.4617],[0.8577,0.4599],[0.8632,0.458],[0.8685,0.456],[0.8736,0.4539],[0.8785,0.4517],[0.8832,0.4494],[0.8877,0.447],[0.8921,0.4445],[0.8964,0.4419],[0.8949,0.4449],[0.893,0.4478],[0.8903,0.4492],[0.888,0.4472],[0.8864,0.4438],[0.8853,0.4403],[0.8843,0.4363],[0.8833,0.4317],[0.8793,0.4315],[0.876,0.4344],[0.8728,0.4371],[0.8697,0.4397],[0.8667,0.4421],[0.8638,0.4443],[0.861,0.4464],[0.8583,0.4483],[0.8556,0.4501],[0.8531,0.4517],[0.8482,0.4546],[0.8436,0.457],[0.8393,0.459],[0.8351,0.4606],[0.8312,0.4618],[0.8276,0.4626],[0.824,0.4631],[0.8191,0.4634],[0.8145,0.4631]]],"2w":[[[-0.009,0.2703],[0.0596,0.2605],[0.1297,0.2499],[0.2013,0.2384],[0.2743,0.2261],[0.3489,0.213],[0.425,0.199],[0.5027,0.1841],[0.582,0.1682],[0.6628,0.1515],[0.7452,0.1337],[0.8293,0.115],[0.832,0.1274],[0.8359,0.145],[0.8406,0.1662],[0.8456,0.1893],[0.8504,0.2123],[0.8545,0.2335],[0.8573,0.2507],[0.8586,0.2642],[0.8588,0.2755],[0.8583,0.2852],[0.8574,0.2936],[0.8564,0.3011],[0.8556,0.3083],[0.8553,0.3156],[0.8557,0.3224],[0.8562,0.3283],[0.8569,0.3336],[0.8577,0.3384],[0.8585,0.3432],[0.8592,0.3481],[0.8597,0.3536],[0.8602,0.3594],[0.8607,0.3652],[0.8611,0.3711],[0.8615,0.3771],[0.8618,0.3832],[0.8619,0.3896],[0.8618,0.3962],[0.8619,0.4034],[0.8623,0.4114],[0.8627,0.4198],[0.8627,0.428],[0.862,0.4359],[0.8602,0.4428],[0.8568,0.4485],[0.8514,0.4526],[0.844,0.4553],[0.8352,0.4571],[0.8259,0.4584],[0.8168,0.4597],[0.8085,0.4614],[0.8019,0.464],[0.7968,0.4675],[0.7926,0.4718],[0.7892,0.4765],[0.7864,0.4811],[0.7841,0.4855],[0.7822,0.4891],[0.7806,0.4917],[0.792,0.5907],[0.7931,0.5942],[0.7949,0.5997],[0.7966,0.6049],[0.7991,0.6124],[0.8033,0.6225],[0.8093,0.6348],[0.8161,0.6489],[0.8228,0.6642],[0.8284,0.6801],[0.832,0.6961],[0.8326,0.7117],[0.8295,0.7272],[0.8232,0.743],[0.8151,0.7589],[0.8063,0.7746],[0.798,0.7902],[0.7912,0.8056],[0.7869,0.8208],[0.7852,0.837],[0.785,0.8548],[0.786,0.8733],[0.7877,0.8914],[0.7896,0.9081],[0.7913,0.9223],[0.7922,0.9327],[0.7966,1.0128]]],"3w":[[[-0.0281,0.675],[-0.0069,0.6747],[0.0142,0.6745],[0.0353,0.6747],[0.0564,0.6751],[0.0776,0.6757],[0.0987,0.6763],[0.1198,0.6769],[0.141,0.6773],[0.1621,0.6775],[0.1832,0.6774],[0.2043,0.6771],[0.2255,0.6765],[0.2466,0.6759],[0.2677,0.6753],[0.2888,0.6748],[0.31,0.6745],[0.3311,0.6746],[0.3522,0.6749],[0.3734,0.6754],[0.3945,0.676],[0.4156,0.6766],[0.4367,0.6772],[0.4579,0.6775],[0.479,0.6775],[0.5001,0.6773],[0.5213,0.6768],[0.5424,0.6762],[0.5635,0.6755],[0.5846,0.675],[0.6058,0.6746],[0.6269,0.6745],[0.648,0.6747],[0.6691,0.6751],[0.6903,0.6757],[0.7114,0.6764],[0.7169,0.6802],[0.7284,0.6889],[0.7398,0.6972],[0.7511,0.7051],[0.7624,0.7125],[0.7737,0.7191],[0.785,0.725],[0.7964,0.73],[0.8079,0.7341],[0.8196,0.7373],[0.8314,0.7394],[0.8434,0.7404],[0.8557,0.7404],[0.8682,0.7394],[0.881,0.7373],[0.8941,0.7341],[0.9075,0.73],[0.9212,0.725],[0.9353,0.7191],[0.9497,0.7125],[0.9643,0.7051],[0.9793,0.6972],[0.9946,0.6889],[1.0101,0.6802],[1.0176,0.6764],[1.0338,0.6768],[1.0501,0.6772],[1.0663,0.6775]]],"4w":[[[0.4085,0.9094],[0.408,0.903],[0.408,0.8408],[0.4083,0.781],[0.4634,0.7799],[0.5548,0.7779],[0.559,0.8356],[0.559,0.8957],[0.5639,0.9016],[0.731,0.8702],[0.772,0.8306],[0.7675,0.7369]]],"5w":[[[-0.0388,0.9306],[0.0125,0.9296],[0.0634,0.9287],[0.1139,0.9278],[0.1639,0.9268],[0.2134,0.9259],[0.2625,0.925],[0.3112,0.9241],[0.3594,0.9233],[0.4072,0.9224],[0.4546,0.9215],[0.5016,0.9207],[0.5481,0.9198],[0.5943,0.919],[0.6401,0.9181],[0.6854,0.9173],[0.7304,0.9165],[0.775,0.9156],[0.8192,0.9148],[0.8631,0.914],[0.9066,0.9132],[0.9497,0.9124],[0.9925,0.9116],[1.0349,0.9109],[1.0769,0.9101]],[[0.038,0.9292],[0.1276,0.8851]],[[0.5062,0.9206],[0.4956,0.8797]],[[0.9282,0.9128],[0.8329,0.8748]]],"0m":[[[0.9602,0.4701],[0.9854,0.4739],[1.0092,0.4772],[1.0317,0.4801],[1.053,0.4826],[1.0731,0.4848]]],"1m":[[[-0.0242,0.4193],[0.0954,0.4215],[0.2091,0.4233],[0.3174,0.4246],[0.4206,0.4256],[0.5191,0.4261],[0.5811,0.4316],[0.6387,0.4363],[0.6923,0.4404],[0.7423,0.444],[0.789,0.447],[0.8329,0.4496],[0.874,0.4518],[0.9127,0.4536],[0.9492,0.4551],[0.9837,0.4563],[1.0162,0.4571],[1.0471,0.4577],[1.0763,0.4581]]],"2m":[[[0.0405,0.3173],[0.2183,0.3067],[0.399,0.2955],[0.5827,0.2836],[0.7695,0.2711],[0.7735,0.28],[0.7796,0.2926],[0.7868,0.3077],[0.7943,0.3241],[0.8013,0.3404],[0.8068,0.3554],[0.81,0.3677],[0.8103,0.3772],[0.8084,0.3853],[0.805,0.3921],[0.8008,0.3981],[0.7965,0.4035],[0.7929,0.4086],[0.7907,0.4137],[0.79,0.4185],[0.79,0.4227],[0.7905,0.4264],[0.7914,0.4298],[0.7924,0.4331],[0.7933,0.4366],[0.7939,0.4404],[0.7943,0.4444],[0.7951,0.4485],[0.7958,0.4525],[0.7964,0.4567],[0.7966,0.461],[0.7964,0.4654],[0.7954,0.47],[0.7946,0.475],[0.7943,0.4806],[0.7939,0.4864],[0.7925,0.4922],[0.7893,0.4977],[0.7836,0.5026],[0.7745,0.5065],[0.7606,0.5094],[0.7421,0.5113],[0.7206,0.5127],[0.6978,0.5136],[0.6755,0.5146],[0.6555,0.5158],[0.6396,0.5176],[0.6275,0.5201],[0.6177,0.523],[0.6098,0.5263],[0.6034,0.5295],[0.5983,0.5324],[0.5941,0.5349],[0.5904,0.5367],[0.5691,0.6053],[0.5674,0.6091],[0.5714,0.6149],[0.5769,0.62],[0.5867,0.6269],[0.601,0.6352],[0.6175,0.6448],[0.6342,0.6552],[0.649,0.666],[0.6599,0.6769],[0.6649,0.6876],[0.6627,0.6983],[0.6548,0.7093],[0.6433,0.7203],[0.6303,0.7313],[0.6175,0.7423],[0.6069,0.753],[0.6002,0.7637],[0.5971,0.775],[0.5961,0.7873],[0.5965,0.8],[0.5979,0.8124],[0.5996,0.8238],[0.6011,0.8335],[0.6018,0.8406],[0.6032,0.8953]]],"3m":[[[0.0074,0.6089],[0.0669,0.6085],[0.1264,0.6079],[0.186,0.6074],[0.2455,0.6069],[0.305,0.6066],[0.3646,0.6065],[0.4241,0.6066],[0.4836,0.607],[0.5432,0.6075],[0.6027,0.6081],[0.6197,0.6115],[0.6548,0.6192],[0.6896,0.6266],[0.7241,0.6336],[0.7583,0.6401],[0.7924,0.6461],[0.8263,0.6513],[0.8602,0.6558],[0.8941,0.6594],[0.928,0.6622],[0.9621,0.6641],[0.9965,0.6651],[1.0311,0.6651],[1.0661,0.6641]]],"4m":[[[0.0553,0.8743],[0.067,0.869],[0.0673,0.8154],[0.0631,0.7639],[0.2187,0.7638],[0.4846,0.7637],[0.502,0.815],[0.502,0.8685],[0.5028,0.8737],[1.0744,0.8526]]],"5m":[[[0.0054,0.8547],[0.1281,0.8544],[0.2501,0.854],[0.3715,0.8536],[0.4923,0.8533],[0.6125,0.8529],[0.7321,0.8525],[0.851,0.8522],[0.9694,0.8518]],[[0.3836,0.8536],[0.3938,0.8238]]]};
  var trip=document.getElementById("recorrido"),cv=document.getElementById("escena");
  if(!trip||!cv||!cv.getContext)return;
  var c=cv.getContext("2d"),root=document.documentElement,top=document.querySelector("header.top");
  var cards=[].slice.call(trip.querySelectorAll(".esc")),N=cards.length-1,TAU=Math.PI*2;
  var quieto=matchMedia("(prefers-reduced-motion: reduce)");
  var W=0,H=0,dpr=1,v="w",fotos={},t=0,meta=0,sucio=true,visible=true;
  root.classList.add("viaje");
  function clamp(x,a,b){return x<a?a:x>b?b:x}
  function ss(a,b,x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)}

  /* ---------- imágenes: primero la que se ve, luego las demás en orden ---------- */
  function foto(n){
    if(!fotos[n]){var im=fotos[n]=new Image();im.decoding="async";im.onload=function(){im.ok=true;sucio=true;resto()};im.onerror=function(){im.mal=true;resto()};im.src="img/recorrido/"+n+".webp"}
    return fotos[n];
  }
  function resto(){
    var i0=Math.round(meta),orden=[i0,i0+1,i0-1,0,1,2,3,4,5].filter(function(i){return i>=0&&i<=N}).map(function(i){return i+v});
    orden.splice(orden.indexOf("5"+v)+1,0,"5x"+v);
    for(var i=0;i<orden.length;i++){var f=fotos[orden[i]];if(!f){foto(orden[i]);return}if(!f.ok&&!f.mal)return}
  }

  /* ---------- corriente ---------- */
  var MED={};
  function ruta(i){ // largos acumulados, en proporción real de la imagen
    var k=i+v;if(MED[k])return MED[k];
    var a=v==="w"?1160/2000:1700/900,p=RUTAS[k][0],L=[0];
    for(var j=1;j<p.length;j++)L[j]=L[j-1]+Math.hypot(p[j][0]-p[j-1][0],(p[j][1]-p[j-1][1])*a);
    return MED[k]={p:p,L:L,ramas:RUTAS[k].slice(1)};
  }
  function trazo(pts,X,Y,esc,ms){
    c.beginPath();pts.forEach(function(q,j){c[j?"lineTo":"moveTo"](X(q[0]),Y(q[1]))});
    c.lineJoin=c.lineCap="round";
    c.strokeStyle="rgba(255,120,30,.16)";c.lineWidth=20*esc;c.stroke();
    c.strokeStyle="rgba(255,140,40,.40)";c.lineWidth=8*esc;c.stroke();
    c.strokeStyle="rgba(255,205,130,.95)";c.lineWidth=2.4*esc;c.stroke();
    if(ms){c.setLineDash([7*esc,46*esc]);c.lineDashOffset=-ms*.11*esc;c.strokeStyle="#fff";c.lineWidth=3*esc;c.stroke();c.setLineDash([])}
  }
  function corriente(i,u,X,Y,ms){
    var r=ruta(i),d=r.L[r.L.length-1]*u,j=1,esc=clamp(H/850,.75,1.5);
    while(j<r.L.length-1&&r.L[j]<d)j++;
    var f=clamp((d-r.L[j-1])/(r.L[j]-r.L[j-1]||1),0,1),q=[r.p[j-1][0]+(r.p[j][0]-r.p[j-1][0])*f,r.p[j-1][1]+(r.p[j][1]-r.p[j-1][1])*f];
    c.save();c.globalCompositeOperation="lighter";
    trazo(r.p.slice(0,j).concat([q]),X,Y,esc,ms);
    r.ramas.forEach(function(b){if(b[0][0]<=q[0])trazo(b,X,Y,esc*.8,0)});
    var x=X(q[0]),y=Y(q[1]),R=(64+7*Math.sin(ms*.007))*esc,g=c.createRadialGradient(x,y,0,x,y,R);
    g.addColorStop(0,"rgba(255,244,214,1)");g.addColorStop(.1,"rgba(255,200,110,.85)");g.addColorStop(.35,"rgba(255,130,40,.30)");g.addColorStop(1,"rgba(255,110,20,0)");
    c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,TAU);c.fill();
    c.restore();
  }

  /* ---------- escena ---------- */
  function escena(i,alfa,ms,q){
    var im=foto(i+v);if(!im.ok)return;
    var u=clamp(t-i+.5,0,1),z=q?1.03:1.03+.15*u,w=im.naturalWidth,h=im.naturalHeight;
    var e=Math.max(W/w,H/h)*z,iw=w*e,ih=h*e;
    // La cámara avanza hacia donde va la corriente
    var fx=v==="w"?.5+(q?0:.34*(u-.5)):.5+(q?0:.5*(u-.5)),x=(W-iw)*clamp(fx+.1,0,1),y=(H-ih)*[.68,.5,.2,.6,.68,.9][i];
    function X(a){return x+a*iw}function Y(a){return y+a*ih}
    c.globalAlpha=alfa;c.drawImage(im,x,y,iw,ih);
    if(i===5){var ap=foto("5x"+v),o=q?0:1-ss(.18,.5,u);if(ap.ok&&o>0){c.globalAlpha=alfa*o;c.drawImage(ap,x,y,iw,ih)}}
    c.globalAlpha=alfa;
    corriente(i,q?.6:clamp(.06+.92*u,0,1),X,Y,ms);
    c.globalAlpha=1;
  }
  function dibujar(ms,q){
    c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle="#0b1a30";c.fillRect(0,0,W,H);
    var i=clamp(Math.floor(t),0,N-1),f=ss(.36,.64,t-i);
    if(f<1)escena(i,1,ms,q);
    if(f>0)escena(i+1,f,ms,q);
    // Velo para que el texto y el menú siempre se lean
    var g;
    if(v==="w"){g=c.createLinearGradient(0,0,W*.66,0);g.addColorStop(0,"rgba(5,14,30,.74)");g.addColorStop(.55,"rgba(5,14,30,.44)");g.addColorStop(1,"rgba(5,14,30,0)")}
    else{g=c.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,"rgba(5,14,30,.74)");g.addColorStop(.62,"rgba(5,14,30,.52)");g.addColorStop(1,"rgba(5,14,30,0)")}
    c.fillStyle=g;c.fillRect(0,0,W,H);
    if(v==="w"){g=c.createLinearGradient(0,0,0,130);g.addColorStop(0,"rgba(5,14,30,.55)");g.addColorStop(1,"rgba(5,14,30,0)");c.fillStyle=g;c.fillRect(0,0,W,130)}
  }

  /* ---------- textos, scroll y recorrido automático ---------- */
  function medir(){
    var r=cv.parentNode.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,window.devicePixelRatio||1);
    v=W/H<.85?"m":"w";cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);sucio=true;leer();resto();
  }
  function leer(){meta=clamp((scrollY-trip.offsetTop)/(trip.offsetHeight-H),0,1)*N}
  function textos(){
    cards.forEach(function(e,i){
      var o=1-ss(.26,.46,Math.abs(t-i));
      e.style.opacity=o;e.style.visibility=o<.02?"hidden":"visible";e.style.transform="translateY("+((i-t)*46).toFixed(1)+"px)";
    });
    top.classList.toggle("sobre",scrollY<=trip.offsetTop+trip.offsetHeight-90);
  }
  function cuadro(ms){
    requestAnimationFrame(cuadro);
    var q=quieto.matches,a=t;
    if(q)t=Math.round(meta);else{t+=(meta-t)*.11;if(Math.abs(meta-t)<.0006)t=meta}
    textos();
    if(!visible||document.hidden||(q&&a===t&&!sucio))return;
    sucio=false;dibujar(q?0:ms,q);
  }
  addEventListener("scroll",leer,{passive:true});
  addEventListener("resize",medir);
  if("IntersectionObserver"in window)new IntersectionObserver(function(e){visible=e[0].isIntersecting}).observe(trip);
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
