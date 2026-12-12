
(function(){
var S=window.STUDIO={};var C={navy:"#0F172A",cer:"#2563EB",terra:"#E11D74",gold:"#F59E0B",ivory:"#F8FAFF",ink:"#0F172A"};
function cv(w,h){var c=document.createElement("canvas");var r=Math.min(2,window.devicePixelRatio||1);c.width=w*r;c.height=h*r;c.dataset.w=w;c.dataset.h=h;var x=c.getContext("2d");x.setTransform(r,0,0,r,0,0);c.x=x;c.W=w;c.H=h;return c}
function pos(c,e){var b=c.getBoundingClientRect();return {x:(e.clientX-b.left)*c.W/b.width,y:(e.clientY-b.top)*c.H/b.height}}
function save(c,name){var a=document.createElement("a");a.download=name+".png";a.href=c.toDataURL("image/png");a.click()}
function seg(items,cur,cb){var d=document.createElement("div");d.className="seg";items.forEach(function(it){var b=document.createElement("button");b.textContent=it[1];if(it[0]===cur)b.className="on";b.onclick=function(){[].forEach.call(d.children,function(x){x.className=""});b.className="on";cb(it[0])};d.appendChild(b)});return d}
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild}
function panel(root,title,hint){var p=el('<div class="panel"><h3>'+title+'</h3>'+(hint?'<p class="hint">'+hint+'</p>':'')+'<div class="studio"><div class="canvas-box"></div><div class="ctrl"></div></div></div>');root.appendChild(p);return {p:p,box:p.querySelector(".canvas-box"),ctrl:p.querySelector(".ctrl")}}
function lab(t,inp){var l=document.createElement("label");l.textContent=t;l.appendChild(inp);return l}
function rng(min,max,v,cb){var i=document.createElement("input");i.type="range";i.min=min;i.max=max;i.value=v;i.oninput=function(){cb(+i.value)};return i}
function colorIn(v,cb){var i=document.createElement("input");i.type="color";i.value=v;i.oninput=function(){cb(i.value)};return i}
function btn(t,cb,cls){var b=document.createElement("button");b.className="tbtn "+(cls||"");b.textContent=t;b.onclick=cb;return b}
function row(){var d=document.createElement("div");d.className="seg";for(var i=0;i<arguments.length;i++)d.appendChild(arguments[i]);return d}
/* ---------- line path generator ---------- */
function linePts(type,a,b){var pts=[],dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,nx=-uy,ny=ux,N=120;
 for(var i=0;i<=N;i++){var t=i/N,px=a.x+dx*t,py=a.y+dy*t,o=0;
  if(type==="curve")o=Math.sin(Math.PI*t)*L*.28;
  else if(type==="broken"){var k=t*4;o=((Math.floor(k)%2)?(1-(k%1)):(k%1))*L*.18*(Math.floor(k)%2?1:1);o=(Math.floor(k)%2?1-(k%1):(k%1))*L*.16}
  else if(type==="zigzag"){var q=t*14;o=(Math.abs((q%2)-1)-.5)*Math.min(40,L*.12)}
  else if(type==="wave")o=Math.sin(t*Math.PI*6)*Math.min(26,L*.08);
  else if(type==="spiral"){var ang=t*Math.PI*6,rr=t*L*.5;pts.push({x:a.x+Math.cos(ang)*rr,y:a.y+Math.sin(ang)*rr});continue}
  pts.push({x:px+nx*o,y:py+ny*o})}
 if(type==="broken"){pts=[];for(var j=0;j<=4;j++){var tt=j/4;pts.push({x:a.x+dx*tt+nx*(j%2?L*.16:0),y:a.y+dy*tt+ny*(j%2?L*.16:0)})}}
 if(type==="straight")pts=[a,b];return pts}
function stroke(x,pts,col,w,dash){x.save();x.strokeStyle=col;x.lineWidth=w;x.lineCap="round";x.lineJoin="round";if(dash)x.setLineDash([w*2.5,w*2.2]);x.beginPath();pts.forEach(function(p,i){i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y)});x.stroke();x.restore()}
S.lines=function(root){
 var P=panel(root,"لوحة الخطوط البسيطة والمركبة","اختر نوع الخط ثم اسحب على اللوحة من نقطة البداية إلى النهاية. «حر» للرسم اليدوي — ص 47 و57 و59.");
 var c=cv(900,560),x=c.x;P.box.appendChild(c);var strokes=[],type="straight",col=C.navy,w=4,dash=false,cur=null;
 function paper(){x.fillStyle="#fff";x.fillRect(0,0,c.W,c.H);x.strokeStyle="#E3E9F7";x.lineWidth=1;for(var i=40;i<c.W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,c.H);x.stroke()}for(i=40;i<c.H;i+=40){x.beginPath();x.moveTo(0,i);x.lineTo(c.W,i);x.stroke()}}
 function draw(){paper();strokes.concat(cur?[cur]:[]).forEach(function(s){stroke(x,s.pts,s.col,s.w,s.dash)})}
 c.onpointerdown=function(e){c.setPointerCapture(e.pointerId);var p=pos(c,e);cur={a:p,pts:[p],col:col,w:w,dash:dash,t:type}};
 c.onpointermove=function(e){if(!cur)return;var p=pos(c,e);if(cur.t==="free")cur.pts.push(p);else cur.pts=linePts(cur.t,cur.a,p);draw()};
 c.onpointerup=function(){if(cur&&cur.pts.length>1)strokes.push(cur);cur=null;draw()};
 P.ctrl.appendChild(lab("نوع الخط",seg([["straight","مستقيم"],["curve","منحني"],["broken","منكسر"],["zigzag","متعرج"],["spiral","حلزوني"],["wave","مموج"],["free","حر"]],type,function(v){type=v})));
 P.ctrl.appendChild(lab("سماكة الخط",rng(1,24,w,function(v){w=v})));
 P.ctrl.appendChild(lab("لون الخط",colorIn(col,function(v){col=v})));
 P.ctrl.appendChild(lab("نمط",seg([[0,"متصل"],[1,"متقطع"]],0,function(v){dash=!!v})));
 P.ctrl.appendChild(row(btn("تراجع",function(){strokes.pop();draw()}),btn("مسح",function(){strokes=[];draw()}),btn("أمثلة الكتاب",function(){demo()}),btn("حفظ PNG",function(){save(c,"lines")},"on")));
 function demo(){strokes=[];var ts=["straight","curve","broken","zigzag","spiral","wave"];ts.forEach(function(t,i){var y=60+i*80;if(t==="spiral")strokes.push({pts:linePts(t,{x:150,y:y+10},{x:230,y:y+10}),col:C.terra,w:3});else strokes.push({pts:linePts(t,{x:60,y:y},{x:420,y:y}),col:i%2?C.cer:C.navy,w:4})});
  for(var k=0;k<14;k++)strokes.push({pts:[{x:480+k*28,y:60},{x:480+k*28,y:240}],col:C.ink,w:k%3+1});
  for(k=0;k<9;k++)strokes.push({pts:[{x:480,y:290+k*24},{x:860,y:290+k*24}],col:C.ink,w:(9-k)/2+1});draw()}
 demo();
 /* grid builder */
 var G=panel(root,"بانية وحدات الشبكة — تمرين تقسيم المربعات ص 60","حرّك مؤشر المراحل من 1 إلى 6 لترى كيف يُبنى الشكل النهائي، ثم كرّر الوحدة على الشبكة.");
 var g=cv(560,560),gx=g.x;G.box.appendChild(g);var motif=1,step=1,tile=1,c1=C.terra,c2="#111";
 function M(s,k){gx.lineWidth=2;var red=c1,ink=c2;
  if(motif===1){if(k>=1){gx.strokeStyle=red;gx.beginPath();gx.moveTo(0,0);gx.lineTo(s,s);gx.moveTo(s,0);gx.lineTo(0,s);gx.stroke()}
   if(k>=2){gx.strokeStyle=ink;gx.beginPath();[[0,0],[s,0],[s,s],[0,s]].forEach(function(p){gx.moveTo(p[0]+(p[0]?-1:1)*s*.4,p[1]);gx.arc(p[0],p[1],s*.4,0,7)});gx.stroke()}
   if(k>=3){gx.strokeStyle=red;gx.beginPath();[[s/2,0],[s,s/2],[s/2,s],[0,s/2]].forEach(function(p){gx.moveTo(p[0]+s*.22,p[1]);gx.arc(p[0],p[1],s*.22,0,7)});gx.stroke()}
   if(k>=4){gx.save();gx.beginPath();gx.rect(0,0,s,s);gx.clip();gx.fillStyle=red;[[0,0],[s,0],[s,s],[0,s]].forEach(function(p){gx.beginPath();gx.arc(p[0],p[1],s*.4,0,7);gx.fill()});gx.restore()}
   if(k>=5){gx.fillStyle="#fff";[[s/2,0],[s,s/2],[s/2,s],[0,s/2]].forEach(function(p){gx.save();gx.beginPath();gx.rect(0,0,s,s);gx.clip();gx.beginPath();gx.arc(p[0],p[1],s*.22,0,7);gx.fill();gx.restore()})}
   if(k>=6){gx.save();gx.globalCompositeOperation="source-atop";gx.fillStyle=ink;gx.fillRect(0,0,s,s);gx.restore()}}
  if(motif===2){var h=s/4;if(k>=1){gx.strokeStyle=red;gx.beginPath();for(var i=0;i<=4;i++){gx.moveTo(s*.3,i*h);gx.lineTo(s*.5,i*h+h/2);}gx.stroke();gx.beginPath();gx.moveTo(s*.3,0);for(i=0;i<4;i++){gx.lineTo(s*.5,i*h+h/2);gx.lineTo(s*.3,(i+1)*h)}gx.stroke()}
   if(k>=2){gx.strokeStyle=ink;gx.beginPath();for(i=0;i<=4;i++){gx.moveTo(0,i*h);gx.lineTo(s,i*h)}gx.stroke()}
   if(k>=3){gx.fillStyle=red;for(i=0;i<4;i++){gx.beginPath();gx.moveTo(s*.3,i*h);gx.lineTo(s*.5,i*h+h/2);gx.lineTo(s*.5,i*h);gx.fill()}}
   if(k>=4){gx.fillStyle=ink;for(i=0;i<4;i++){gx.beginPath();gx.moveTo(s*.3,(i+1)*h);gx.lineTo(s*.5,i*h+h/2);gx.lineTo(s*.5,(i+1)*h);gx.fill()}}
   if(k>=5){gx.fillStyle="#bbb";for(i=0;i<4;i+=2)gx.fillRect(s*.5,i*h,s*.5,h)}
   if(k>=6){gx.fillStyle=ink;for(i=0;i<4;i++){gx.beginPath();gx.moveTo(s*.3,i*h);gx.lineTo(s*.5,i*h+h/2);gx.lineTo(s*.5,i*h);gx.fill()}}}
  if(motif===3){var q=s/2;function leaf(ox,oy,f){gx.beginPath();if(f){gx.moveTo(ox,oy);gx.quadraticCurveTo(ox+q,oy,ox+q,oy+q);gx.quadraticCurveTo(ox,oy+q,ox,oy)}else{gx.moveTo(ox+q,oy);gx.quadraticCurveTo(ox+q,oy+q,ox,oy+q);gx.quadraticCurveTo(ox,oy,ox+q,oy)}}
   var cells=[[0,0,1],[q,0,0],[0,q,0],[q,q,1]];
   if(k>=1){gx.strokeStyle=red;leaf(0,0,1);gx.stroke();leaf(q,q,1);gx.stroke()}
   if(k>=2){gx.strokeStyle=ink;cells.forEach(function(c){leaf(c[0],c[1],c[2]);gx.stroke()})}
   if(k>=3){gx.fillStyle=red;leaf(0,0,1);gx.fill();leaf(q,q,1);gx.fill()}
   if(k>=4){gx.fillStyle=ink;leaf(q,0,0);gx.fill();leaf(0,q,0);gx.fill()}
   if(k>=5){gx.save();gx.globalCompositeOperation="destination-over";gx.fillStyle=ink;gx.fillRect(0,0,s,s);gx.restore();gx.fillStyle="#fff";cells.forEach(function(c){leaf(c[0],c[1],c[2]);gx.fill()})}
   if(k>=6){gx.fillStyle=ink;gx.fillRect(0,0,s,s);gx.fillStyle="#fff";cells.forEach(function(c){leaf(c[0],c[1],c[2]);gx.fill()})}}}
 function gdraw(){gx.fillStyle="#fff";gx.fillRect(0,0,560,560);var n=tile,s=520/n;for(var i=0;i<n;i++)for(var j=0;j<n;j++){gx.save();gx.translate(20+i*s,20+j*s);gx.beginPath();gx.rect(0,0,s,s);gx.clip();gx.fillStyle="#fff";gx.fillRect(0,0,s,s);M(s,step);gx.restore();gx.strokeStyle="#ccc";gx.lineWidth=1;gx.strokeRect(20+i*s,20+j*s,s,s)}
  gx.fillStyle=C.navy;gx.font="700 16px Tajawal";gx.fillText("المرحلة "+step,500,16)}
 var sl=rng(1,6,1,function(v){step=v;gdraw()});
 G.ctrl.appendChild(lab("الوحدة",seg([[1,"الشكل 1"],[2,"الشكل 2"],[3,"الشكل 3"]],1,function(v){motif=v;gdraw()})));
 G.ctrl.appendChild(lab("المراحل 1 ← 6",sl));
 G.ctrl.appendChild(lab("التكرار على الشبكة",seg([[1,"وحدة"],[2,"2×2"],[3,"3×3"],[4,"4×4"]],1,function(v){tile=v;gdraw()})));
 G.ctrl.appendChild(lab("اللون المساعد",colorIn(c1,function(v){c1=v;gdraw()})));
 G.ctrl.appendChild(lab("اللون الأساسي",colorIn(c2,function(v){c2=v;gdraw()})));
 G.ctrl.appendChild(row(btn("▶ تشغيل المراحل",function(){var k=1;var t=setInterval(function(){step=k;sl.value=k;gdraw();if(++k>6)clearInterval(t)},650)}),btn("حفظ PNG",function(){save(g,"grid-motif")},"on")));
 var im=el('<a href="#book/60"><img src="assets/art/grid-final1.jpg" alt="الشكل النهائي من الكتاب" style="border-radius:10px;border:1px solid var(--line);max-width:160px"></a>');G.ctrl.appendChild(im);
 gdraw();};
/* ---------- space ---------- */
function towers(x,W,H,fg,bg){x.fillStyle=bg;x.fillRect(0,0,W,H);x.fillStyle=fg;var g=H*.82;
 function tw(cx,top,w,spheres){x.beginPath();x.moveTo(cx-w,g);x.lineTo(cx-w*.35,top+40);x.lineTo(cx,top);x.lineTo(cx+w*.35,top+40);x.lineTo(cx+w,g);x.fill();spheres.forEach(function(s){x.beginPath();x.arc(cx,s[0],s[1],0,7);x.fill()})}
 tw(W*.42,H*.08,9,[[H*.36,H*.085],[H*.52,H*.055]]);tw(W*.56,H*.2,7,[[H*.42,H*.06]]);tw(W*.65,H*.4,4,[]);
 x.fillRect(0,g,W,H-g);x.beginPath();x.arc(W*.2,H*.22,H*.1,0,7);x.fill()}
S.space=function(root){
 var P=panel(root,"مقلوب المساحة: الشكل الموجب والسالب","تكوين أبراج الكويت كما في ص 49: بدّل بين الشكل الموجب (الكائن الأساسي) والسالب (الفراغ المحيط به).");
 var c=cv(640,440);P.box.appendChild(c);var inv=0,hl=0,fg=C.navy,bg=C.ivory;
 function d(){var a=inv?bg:fg,b=inv?fg:bg;towers(c.x,640,440,a,b);if(hl){c.x.save();c.x.globalAlpha=.35;c.x.globalCompositeOperation="source-atop";c.x.fillStyle=C.terra;c.x.restore();c.x.fillStyle="rgba(225,29,116,.18)";c.x.fillRect(0,0,640,440);towers0()}c.x.fillStyle=inv?bg:fg;c.x.font="700 18px Tajawal";c.x.fillText(inv?"الشكل السالب يتحول إلى بطل":"الشكل الموجب",440,30)}
 function towers0(){}
 P.ctrl.appendChild(lab("العرض",seg([[0,"موجب"],[1,"سالب (مقلوب)"]],0,function(v){inv=v;d()})));
 P.ctrl.appendChild(lab("لون الشكل",colorIn(fg,function(v){fg=v;d()})));
 P.ctrl.appendChild(lab("لون الأرضية",colorIn(bg,function(v){bg=v;d()})));
 P.ctrl.appendChild(row(btn("حفظ PNG",function(){save(c,"space")},"on")));d();
 /* flow */
 var F=panel(root,"محاكي تدفق العين البصرية","اسحب العناصر وغيّر حجمها وتباينها؛ يرسم المحاكي المسار المتوقع لحركة العين (الحجم، اللون، الموقع، الخطوط) — ص 45.");
 var f=cv(640,440),fx=f.x;F.box.appendChild(f);
 var E=[{x:180,y:160,s:90,k:.9,sh:"c",col:C.terra},{x:450,y:120,s:50,k:.4,sh:"s",col:C.cer},{x:380,y:330,s:60,k:.6,sh:"t",col:C.gold}],sel=0,guide=1,drag=null;
 function wgt(e){return e.s*(.4+e.k)*(1.25-.5*e.y/440)*(1.15-.3*Math.hypot(e.x-320,e.y-220)/390)}
 function shape(e){fx.save();fx.globalAlpha=.25+.75*e.k;fx.fillStyle=e.col;fx.beginPath();if(e.sh==="c")fx.arc(e.x,e.y,e.s/2,0,7);else if(e.sh==="s")fx.rect(e.x-e.s/2,e.y-e.s/2,e.s,e.s);else{fx.moveTo(e.x,e.y-e.s/2);fx.lineTo(e.x+e.s/2,e.y+e.s/2);fx.lineTo(e.x-e.s/2,e.y+e.s/2)}fx.fill();fx.restore()}
 function fd(){fx.fillStyle="#F8FAFF";fx.fillRect(0,0,640,440);if(guide){fx.strokeStyle="rgba(15,23,42,.15)";fx.lineWidth=14;fx.beginPath();fx.moveTo(40,400);fx.lineTo(600,40);fx.stroke()}
  E.forEach(shape);var o=E.slice().sort(function(a,b){return wgt(b)-wgt(a)});fx.strokeStyle=C.navy;fx.lineWidth=2.5;fx.setLineDash([8,7]);fx.beginPath();o.forEach(function(e,i){i?fx.lineTo(e.x,e.y):fx.moveTo(e.x,e.y)});fx.stroke();fx.setLineDash([]);
  o.forEach(function(e,i){fx.fillStyle=C.navy;fx.beginPath();fx.arc(e.x+e.s/2,e.y-e.s/2,14,0,7);fx.fill();fx.fillStyle="#fff";fx.font="800 15px Tajawal";fx.textAlign="center";fx.fillText(i+1,e.x+e.s/2,e.y-e.s/2+5)});fx.textAlign="start";
  fx.strokeStyle=C.terra;fx.lineWidth=3;var e=E[sel];fx.strokeRect(e.x-e.s/2-6,e.y-e.s/2-6,e.s+12,e.s+12)}
 f.onpointerdown=function(e){f.setPointerCapture(e.pointerId);var p=pos(f,e);E.forEach(function(q,i){if(Math.abs(p.x-q.x)<q.s/2+8&&Math.abs(p.y-q.y)<q.s/2+8){sel=i;drag=q}});sync();fd()};
 f.onpointermove=function(e){if(!drag)return;var p=pos(f,e);drag.x=Math.max(30,Math.min(610,p.x));drag.y=Math.max(30,Math.min(410,p.y));fd()};f.onpointerup=function(){drag=null};
 var sz=rng(30,180,90,function(v){E[sel].s=v;fd()}),kk=rng(5,100,90,function(v){E[sel].k=v/100;fd()});
 function sync(){sz.value=E[sel].s;kk.value=E[sel].k*100}
 F.ctrl.appendChild(lab("العنصر المحدد",seg([[0,"الدائرة"],[1,"المربع"],[2,"المثلث"]],0,function(v){sel=v;sync();fd()})));
 F.ctrl.appendChild(lab("الحجم",sz));F.ctrl.appendChild(lab("التباين اللوني",kk));
 F.ctrl.appendChild(lab("خط مائل يرشد العين",seg([[1,"ظاهر"],[0,"مخفي"]],1,function(v){guide=v;fd()})));
 F.ctrl.appendChild(el('<p class="hint">الأرقام تُظهر ترتيب انتقال النظر: تبدأ العين غالبًا من العنصر الأكبر والأكثر تباينًا، والعناصر في الوسط أو أعلى التصميم تجذب النظر أولًا.</p>'));fd();
 /* 3D */
 var T=panel(root,"من الشكل المسطح 2D إلى الشكل المجسم 3D","يمكن إظهار الشكل المجسم في الرسم من خلال (الظل والنور - المنظور - التداخل والعمق البصري) — ص 51.");
 var t=cv(640,400),tx=t.x;T.box.appendChild(t);var ang=315,shade=1,persp=1,over=1;
 function td(){tx.fillStyle="#fff";tx.fillRect(0,0,640,400);var a=ang*Math.PI/180,lx=Math.cos(a),ly=Math.sin(a);
  tx.fillStyle="#EEF2FF";tx.fillRect(0,300,640,100);
  // sphere
  var sx=200,sy=210,r=85;if(shade){tx.fillStyle="rgba(0,0,0,.18)";tx.beginPath();tx.ellipse(sx-lx*60,300,r*1.05,18,0,0,7);tx.fill();var gr=tx.createRadialGradient(sx+lx*r*.45,sy+ly*r*.45,8,sx,sy,r);gr.addColorStop(0,"#FFC2D9");gr.addColorStop(.5,C.terra);gr.addColorStop(1,"#6b0f3a");tx.fillStyle=gr}else tx.fillStyle=C.terra;tx.beginPath();tx.arc(sx,sy,r,0,7);tx.fill();
  // cube
  var cx=430,cy=170,s=120,d=persp?50:0;function face(pts,col){tx.fillStyle=col;tx.beginPath();pts.forEach(function(p,i){i?tx.lineTo(p[0],p[1]):tx.moveTo(p[0],p[1])});tx.closePath();tx.fill();tx.strokeStyle="rgba(0,0,0,.15)";tx.stroke()}
  if(shade){tx.fillStyle="rgba(0,0,0,.16)";tx.beginPath();tx.moveTo(cx,cy+s);tx.lineTo(cx+s,cy+s);tx.lineTo(cx+s-lx*80,cy+s+20);tx.lineTo(cx-lx*80,cy+s+20);tx.fill()}
  var L1=shade?(lx>0?"#38BDF8":"#1E40AF"):C.cer,L2=shade?(ly<0?"#93C5FD":"#1D4ED8"):C.cer;
  if(d){face([[cx,cy],[cx+s,cy],[cx+s+d,cy-d],[cx+d,cy-d]],L2);face([[cx+s,cy],[cx+s+d,cy-d],[cx+s+d,cy+s-d],[cx+s,cy+s]],L1)}
  face([[cx,cy],[cx+s,cy],[cx+s,cy+s],[cx,cy+s]],C.cer);
  if(over){tx.fillStyle=C.gold;tx.globalAlpha=.95;tx.beginPath();tx.moveTo(300,300);tx.lineTo(360,190);tx.lineTo(420,300);tx.fill();tx.globalAlpha=1}
  tx.fillStyle=C.navy;tx.font="700 15px Tajawal";tx.fillText(shade||persp||over?"شكل مجسم 3D: طول، عرض، عمق":"شكل مسطح 2D: طول وعرض فقط",360,30)}
 T.ctrl.appendChild(lab("اتجاه الضوء",rng(0,360,ang,function(v){ang=v;td()})));
 T.ctrl.appendChild(lab("الظل والنور",seg([[1,"مفعّل"],[0,"بدون"]],1,function(v){shade=v;td()})));
 T.ctrl.appendChild(lab("المنظور",seg([[1,"مفعّل"],[0,"بدون"]],1,function(v){persp=v;td()})));
 T.ctrl.appendChild(lab("التداخل والعمق",seg([[1,"مفعّل"],[0,"بدون"]],1,function(v){over=v;td()})));td();};
/* ---------- rhythm & balance ---------- */
S.rhythm=function(root){
 var P=panel(root,"الإيقاع وأنواعه","للإيقاع أنواع: منتظم، غير منتظم، حر، حركي — ص 55.");
 var c=cv(640,420),x=c.x;P.box.appendChild(c);var type="reg",n=8,sh="sq",col=C.navy,seed=3;
 function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
 function sp(cx,cy,s,a){x.save();x.translate(cx,cy);x.rotate(a||0);x.beginPath();if(sh==="c")x.arc(0,0,s/2,0,7);else if(sh==="sq")x.rect(-s/2,-s/2,s,s);else{x.moveTo(0,-s/2);x.lineTo(s/2,s/2);x.lineTo(-s/2,s/2)}x.fill();x.restore()}
 function d(){x.fillStyle="#fff";x.fillRect(0,0,640,420);x.fillStyle=col;seed=7;var cell=400/n;
  if(type==="reg"){for(var i=0;i<n;i++)for(var j=0;j<n;j++)if((i+j)%2===0)sp(120+i*cell+cell/2,10+j*cell+cell/2,cell*(sh==="sq"?1:.8))}
  if(type==="irr"){for(i=0;i<n;i++)for(j=0;j<n;j++)sp(120+i*cell+cell/2,10+j*cell+cell/2,cell*(.25+.7*((i*3+j*5)%7)/6))}
  if(type==="free"){for(i=0;i<n*n*.6;i++)sp(110+rnd()*420,20+rnd()*380,10+rnd()*cell,rnd()*6)}
  if(type==="kin"){var cxx=320,cyy=210;for(i=0;i<n*6;i++){var a=i/(n*6)*Math.PI*2*1.6,r=20+i*(170/(n*6));sp(cxx+Math.cos(a)*r,cyy+Math.sin(a)*r,6+i*(34/(n*6)),a)}}}
 P.ctrl.appendChild(lab("نوع الإيقاع",seg([["reg","منتظم"],["irr","غير منتظم"],["free","حر"],["kin","حركي"]],type,function(v){type=v;d()})));
 P.ctrl.appendChild(lab("الوحدة",seg([["sq","مربع"],["c","دائرة"],["t","مثلث"]],sh,function(v){sh=v;d()})));
 P.ctrl.appendChild(lab("عدد التكرار",rng(4,14,n,function(v){n=v;d()})));
 P.ctrl.appendChild(lab("اللون",colorIn(col,function(v){col=v;d()})));
 P.ctrl.appendChild(row(btn("حفظ PNG",function(){save(c,"rhythm")},"on")));d();
 var B=panel(root,"مختبر الاتزان المحوري والمركزي","اسحب الأشكال على اللوحة وراقب مؤشر الاتزان. المحوري: حول محور رأسي. المركزي: حول نقطة مركزية — ص 56.");
 var b=cv(640,440),bx=b.x;B.box.appendChild(b);var mode="ax",drag=null;
 var Sh=[{x:150,y:150,s:90,c:C.terra,k:"c"},{x:250,y:300,s:60,c:C.cer,k:"s"},{x:480,y:200,s:70,c:C.gold,k:"t"},{x:520,y:340,s:40,c:C.navy,k:"c"}];
 var meter=el('<div><div class="meter"><i></i></div><p class="out" style="margin:.4em 0 0"></p></div>');
 function state(){var m=0,mx=0,my=0;Sh.forEach(function(s){var w=s.s*s.s;m+=w;mx+=w*(s.x-320);my+=w*(s.y-220)});mx/=m;my/=m;return mode==="ax"?mx:Math.hypot(mx,my)*(mx<0?-1:1)}
 function d2(){bx.fillStyle="#fff";bx.fillRect(0,0,640,440);bx.strokeStyle="rgba(15,23,42,.35)";bx.setLineDash([6,6]);bx.lineWidth=2;bx.beginPath();if(mode==="ax"){bx.moveTo(320,10);bx.lineTo(320,430)}else{bx.arc(320,220,120,0,7);bx.moveTo(470,220);bx.arc(320,220,190,0,7)}bx.stroke();bx.setLineDash([]);if(mode!=="ax"){bx.fillStyle=C.navy;bx.beginPath();bx.arc(320,220,6,0,7);bx.fill()}
  Sh.forEach(function(s){bx.fillStyle=s.c;bx.beginPath();if(s.k==="c")bx.arc(s.x,s.y,s.s/2,0,7);else if(s.k==="s")bx.rect(s.x-s.s/2,s.y-s.s/2,s.s,s.s);else{bx.moveTo(s.x,s.y-s.s/2);bx.lineTo(s.x+s.s/2,s.y+s.s/2);bx.lineTo(s.x-s.s/2,s.y+s.s/2)}bx.fill()});
  var v=state(),pct=Math.max(0,Math.min(100,50+v/3));meter.querySelector("i").style.left="calc("+pct+"% - 3px)";meter.querySelector(".out").textContent=Math.abs(v)<12?"✓ متزن: التوزيع متعادل ولا تطغى جهة على أخرى":(mode==="ax"?(v>0?"الثقل البصري يميل إلى اليمين":"الثقل البصري يميل إلى اليسار"):"العناصر بعيدة عن النقطة المركزية")}
 b.onpointerdown=function(e){b.setPointerCapture(e.pointerId);var p=pos(b,e);for(var i=Sh.length-1;i>=0;i--){var s=Sh[i];if(Math.abs(p.x-s.x)<s.s/2+6&&Math.abs(p.y-s.y)<s.s/2+6){drag=s;break}}};
 b.onpointermove=function(e){if(!drag)return;var p=pos(b,e);drag.x=Math.max(20,Math.min(620,p.x));drag.y=Math.max(20,Math.min(420,p.y));d2()};b.onpointerup=function(){drag=null};
 B.ctrl.appendChild(lab("نمط الاتزان",seg([["ax","محوري"],["ce","مركزي"]],mode,function(v){mode=v;d2()})));
 B.ctrl.appendChild(meter);
 B.ctrl.appendChild(row(btn("أضف شكلاً",function(){var cs=[C.terra,C.cer,C.gold,C.navy],ks=["c","s","t"];Sh.push({x:100+Math.random()*440,y:80+Math.random()*280,s:30+Math.random()*60,c:cs[Sh.length%4],k:ks[Sh.length%3]});d2()}),btn("وازن تلقائياً",function(){var n=Sh.length,base=Sh.slice(0,Math.ceil(n/2));if(mode==="ax"){Sh=[];base.forEach(function(s){var a=Object.assign({},s);a.x=Math.min(a.x,300);Sh.push(a);var bb=Object.assign({},a);bb.x=640-a.x;Sh.push(bb)})}else{var s0=base[0];Sh=[];for(var i=0;i<6;i++){var an=i*Math.PI/3;Sh.push({x:320+Math.cos(an)*140,y:220+Math.sin(an)*140,s:44,c:i%2?C.cer:C.terra,k:s0.k})}Sh.push({x:320,y:220,s:60,c:C.gold,k:"c"})}d2()}),btn("حفظ PNG",function(){save(b,"balance")},"on")));d2();};
/* ---------- ornament ---------- */
S.ornament=function(root){
 var P=panel(root,"صانع الوحدات الزخرفية (التماثل والتكرار)","ارسم بإصبعك: يتكرر الخط تلقائياً بالتماثل الدائري أو الانعكاس أو الشبكة — مثل برنامج Amaziograph في الوحدة الرقمية ص 101.");
 var c=cv(620,620),x=c.x;P.box.appendChild(c);var fold=8,mir=1,mode="rad",col=C.navy,w=3,guides=1,strokes=[],cur=null,bg="#ffffff";
 function rep(pts,col,w){x.strokeStyle=col;x.lineWidth=w;x.lineCap="round";x.lineJoin="round";
  function path(f){x.beginPath();pts.forEach(function(p,i){var q=f(p);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.stroke()}
  if(mode==="rad"){for(var k=0;k<fold;k++){var a=k*2*Math.PI/fold;(function(a){path(function(p){var dx=p.x-310,dy=p.y-310;return [310+dx*Math.cos(a)-dy*Math.sin(a),310+dx*Math.sin(a)+dy*Math.cos(a)]});if(mir)path(function(p){var dx=p.x-310,dy=-(p.y-310);return [310+dx*Math.cos(a)-dy*Math.sin(a),310+dx*Math.sin(a)+dy*Math.cos(a)]})})(a)}}
  else{var n=4,s=620/n;pts=pts.map(function(p){return {x:((p.x%s)+s)%s,y:((p.y%s)+s)%s}});for(var i=0;i<n;i++)for(var j=0;j<n;j++){(function(ox,oy){path(function(p){return [ox+p.x,oy+p.y]});if(mir){path(function(p){return [ox+s-p.x,oy+p.y]});path(function(p){return [ox+p.x,oy+s-p.y]});path(function(p){return [ox+s-p.x,oy+s-p.y]})}})(i*s,j*s)}}}
 function d(){x.fillStyle=bg;x.fillRect(0,0,620,620);if(guides){x.strokeStyle="rgba(46,109,180,.18)";x.lineWidth=1;x.beginPath();if(mode==="rad"){for(var k=0;k<fold;k++){var a=k*Math.PI*2/fold;x.moveTo(310,310);x.lineTo(310+Math.cos(a)*440,310+Math.sin(a)*440)}[100,200,300].forEach(function(r){x.moveTo(310+r,310);x.arc(310,310,r,0,7)})}else{for(var i=1;i<4;i++){x.moveTo(i*155,0);x.lineTo(i*155,620);x.moveTo(0,i*155);x.lineTo(620,i*155)}}x.stroke()}
  strokes.concat(cur?[cur]:[]).forEach(function(s){rep(s.pts,s.col,s.w)})}
 c.onpointerdown=function(e){c.setPointerCapture(e.pointerId);cur={pts:[pos(c,e)],col:col,w:w}};c.onpointermove=function(e){if(cur){cur.pts.push(pos(c,e));d()}};c.onpointerup=function(){if(cur&&cur.pts.length>1)strokes.push(cur);cur=null;d()};
 P.ctrl.appendChild(lab("نوع التكرار",seg([["rad","دائري"],["grid","شبكي"]],mode,function(v){mode=v;d()})));
 P.ctrl.appendChild(lab("عدد المحاور (الدائري)",seg([[2,"2"],[4,"4"],[6,"6"],[8,"8"],[12,"12"]],fold,function(v){fold=v;d()})));
 P.ctrl.appendChild(lab("الانعكاس (المرآة)",seg([[1,"مفعّل"],[0,"بدون"]],1,function(v){mir=v;d()})));
 P.ctrl.appendChild(lab("لون الخط",colorIn(col,function(v){col=v})));P.ctrl.appendChild(lab("لون الأرضية",colorIn(bg,function(v){bg=v;d()})));
 P.ctrl.appendChild(lab("السماكة",rng(1,18,w,function(v){w=v})));
 P.ctrl.appendChild(lab("خطوط الإرشاد",seg([[1,"ظاهرة"],[0,"مخفية"]],1,function(v){guides=v;d()})));
 P.ctrl.appendChild(row(btn("تراجع",function(){strokes.pop();d()}),btn("مسح",function(){strokes=[];d()}),btn("مثال: نجمة هندسية",function(){mode="rad";fold=8;strokes=[];var p=[];for(var i=0;i<=20;i++)p.push({x:310+i*12,y:310-(i<10?i*6:(20-i)*6)});strokes.push({pts:p,col:C.navy,w:3});var q=[];for(i=0;i<=30;i++){var a=i/30*Math.PI/4;q.push({x:310+Math.cos(a)*200,y:310+Math.sin(a)*200})}strokes.push({pts:q,col:C.terra,w:4});strokes.push({pts:[{x:430,y:310},{x:510,y:280},{x:560,y:310}],col:C.gold,w:5});d()}),btn("حفظ PNG",function(){var g=guides;guides=0;d();save(c,"ornament");guides=g;d()},"on")));
 P.ctrl.appendChild(el('<p class="hint">جرّب: خط قصير قرب المركز يصنع وحدة بسيطة، وعدة خطوط بألوان مختلفة تصنع وحدة زخرفية مركبة.</p>'));
 d();};
/* ---------- abstraction ---------- */
S.abstract=function(root){
 var st=[["الملاحظة","تأمل الشكل العام للورقة، وحدودها الخارجية، والعِرق الوسطي واتجاه العروق الرئيسة."],["التبسيط","تبسيط العروق والتفاصيل الدقيقة، والإبقاء على الخطوط الأساسية المميزة لشكل الورقة."],["التحوير","إعادة صياغة حدود الورقة وخطوطها الداخلية بصورة أكثر انتظامًا وانسيابية، دون تغيير هويتها الأساسية."],["المعالجة الزخرفية","تنظيم الخطوط والمساحات داخل الورقة لتحقيق التوازن والوضوح والبساطة."],["الإخراج النهائي","رسم الوحدة بصورتها النهائية بوصفها وحدة زخرفية نباتية بسيطة مستوحاة من ورقة السّدر."]];
 var p=el('<div class="panel"><h3>مراحل تصميم وحدة زخرفية من ورقة السّدر</h3><p class="hint">مثال الكتاب ص 73–74: من الشكل الطبيعي إلى الوحدة الزخرفية. الصور من الكتاب نفسه.</p><div class="abs-stage"><div class="abs-img"><img id="absI" alt="مرحلة"></div><div><div class="stages" id="absB"></div><input type="range" min="1" max="5" value="1" id="absR" style="margin:14px 0"><h2 id="absT"></h2><p id="absD" style="font-size:1.08em"></p><div class="cta"><a class="btn alt" href="#book/73">ص 73</a><a class="btn alt" href="#book/74">ص 74</a><button class="btn t" id="absP">▶ تشغيل</button></div></div></div></div>');root.appendChild(p);
 var B=p.querySelector("#absB");st.forEach(function(s,i){var b=btn((i+1)+". "+s[0],function(){go(i+1)});B.appendChild(b)});
 function go(k){p.querySelector("#absR").value=k;var im=p.querySelector("#absI");im.style.opacity=0;im.style.transform="scale(.94)";setTimeout(function(){im.src="assets/art/sidr-"+k+".jpg";im.style.opacity=1;im.style.transform="none"},180);p.querySelector("#absT").textContent=k+". "+st[k-1][0];p.querySelector("#absD").textContent=st[k-1][1];[].forEach.call(B.children,function(b,i){b.classList.toggle("on",i===k-1)})}
 p.querySelector("#absR").oninput=function(){go(+this.value)};p.querySelector("#absP").onclick=function(){var k=1;go(k);var t=setInterval(function(){if(++k>5)return clearInterval(t);go(k)},1600)};go(1);
 var q=el('<div class="panel"><h3>التحوير والتجريد</h3><div class="grid g2"><div class="blk def"><b>التحوير (MODULATION):</b> هو إعادة صياغة الشكل الواقعي أو الطبيعي بطريقة فنية مبتكرة مع الحفاظ على السمات الأساسية التي تُعبر عنه.</div><div class="blk def"><b>التجريد (ABSTRACTION):</b> هو تبسيط أو اختصار العناصر المرئية من الطبيعة أو الواقع، والتركيز على العلاقات الشكلية والخطية واللونية بدلاً من التفاصيل.</div></div><figure onclick="document.getElementById(\'lb\').querySelector(\'img\').src=pimg(71);document.getElementById(\'lb\').classList.add(\'on\')"><img src="'+window.pimg(71)+'" alt="نماذج لتجريد العناصر" style="max-height:520px"><figcaption>نماذج لتجريد العناصر — ص 71</figcaption></figure></div>');root.appendChild(q);};
/* ---------- color ---------- */
var RYB=[["أحمر","#E52421",1,"w"],["أحمر برتقالي","#EE5A24",3,"w"],["برتقالي","#F39200",2,"w"],["أصفر برتقالي","#F9B000",3,"w"],["أصفر","#FFE500",1,"w"],["أصفر مخضر (ليموني)","#A8C536",3,"c"],["أخضر","#3AA935",2,"c"],["أخضر مزرق","#009E8E",3,"c"],["أزرق","#2165B0",1,"c"],["أزرق بنفسجي","#3B3B98",3,"c"],["بنفسجي","#6A2C91",2,"c"],["أحمر بنفسجي","#B31F6E",3,"w"]];
function hex2rgb(h){h=h.replace("#","");return [parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function rgb2hex(r){return "#"+r.map(function(v){return Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,"0")}).join("").toUpperCase()}
function mix(a,b,t){var x=hex2rgb(a),y=hex2rgb(b);return rgb2hex(x.map(function(v,i){return v+(y[i]-v)*t}))}
function hsv(h,s,v){var f=function(n){var k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return rgb2hex([f(5)*255,f(3)*255,f(1)*255])}
function sws(list){return '<div class="swatches">'+list.map(function(c){return '<div class="sw" data-c="'+c+'" style="background:'+c+'" title="انسخ">'+c+'</div>'}).join("")+'</div>'}
function bindCopy(r){[].forEach.call(r.querySelectorAll(".sw"),function(s){s.onclick=function(){try{navigator.clipboard.writeText(s.dataset.c)}catch(e){}s.textContent="✓ نُسخ";setTimeout(function(){s.textContent=s.dataset.c},900)}})}
S.color=function(root){
 var P=panel(root,"الدائرة اللونية التفاعلية","اضغط على أي لون في الدائرة. استخدم المرشحات لإظهار الألوان الأساسية والثانوية والثلاثية والدافئة والباردة والمحايدة — ص 86–87.");
 var c=cv(560,560),x=c.x;P.box.appendChild(c);var sel=0,filt="all",harm="comp";
 var info=el('<div><h3 id="cn" style="margin:0"></h3><p class="hint" id="ct"></p><b>التناسق والتباين</b></div>');var pal=el('<div></div>');
 function inF(i){var t=RYB[i];return filt==="all"||(filt==="p"&&t[2]===1)||(filt==="s"&&t[2]===2)||(filt==="t"&&t[2]===3)||(filt==="w"&&t[3]==="w")||(filt==="c"&&t[3]==="c")}
 function d(){x.clearRect(0,0,560,560);var cx=280,cy=280;for(var i=0;i<12;i++){var a0=(i-3.5)*Math.PI/6-Math.PI/12+Math.PI/12,a1=a0+Math.PI/6,ro=250,ri=filt==="n"?150:120;x.globalAlpha=filt==="n"?.25:(inF(i)?1:.12);x.fillStyle=RYB[i][1];x.beginPath();x.arc(cx,cy,i===sel?ro+8:ro,a0,a1);x.arc(cx,cy,ri,a1,a0,true);x.closePath();x.fill();if(i===sel){x.globalAlpha=1;x.lineWidth=4;x.strokeStyle=C.navy;x.stroke()}}
  x.globalAlpha=1;var gs=["#FFFFFF","#D9D9D9","#A6A6A6","#737373","#404040","#000000"];for(var k=0;k<6;k++){x.fillStyle=gs[k];x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,filt==="n"?140:100,k*Math.PI/3,(k+1)*Math.PI/3);x.fill()}x.strokeStyle="#ccc";x.lineWidth=1;x.beginPath();x.arc(cx,cy,filt==="n"?140:100,0,7);x.stroke();
  x.fillStyle=filt==="n"?"#fff":RYB[sel][1];x.beginPath();x.arc(cx,cy,filt==="n"?60:52,0,7);x.fill();
  var t=RYB[sel];info.querySelector("#cn").textContent=filt==="n"?"الألوان المحايدة":t[0]+" "+t[1];info.querySelector("#ct").textContent=filt==="n"?"الأبيض والأسود والدرجات الرمادية الناتجة عن خلطهما، لا تنتمي إلى الدائرة اللونية.":(["","لون أساسي PRIMARY","لون ثانوي SECONDARY (مزج لونين أساسيين)","لون ثلاثي TERTIARY (مزج أساسي مع ثانوي)"][t[2]]+" · "+(t[3]==="w"?"دافئ":"بارد"));
  var b=t[1],L=[];if(harm==="comp")L=[b,RYB[(sel+6)%12][1]];if(harm==="ana")L=[RYB[(sel+11)%12][1],b,RYB[(sel+1)%12][1]];if(harm==="mono")L=[mix(b,"#fff",.7),mix(b,"#fff",.4),b,mix(b,"#000",.3),mix(b,"#000",.6)];if(harm==="tri")L=[b,RYB[(sel+4)%12][1],RYB[(sel+8)%12][1]];if(harm==="wc")L=[b,mix(b,"#fff",.5),RYB[(sel+6)%12][1],mix(RYB[(sel+6)%12][1],"#fff",.5)];if(harm==="bw")L=["#000000","#FFFFFF",b];
  pal.innerHTML=sws(L)+'<p class="hint">'+({comp:"الألوان المتكاملة: متقابلة تماماً في الدائرة وتبرز بعضها البعض (تباين).",ana:"ألوان مرتبطة بأصل واحد ومتقاربة في الدائرة اللونية (تناسق).",mono:"ألوان مرتبطة بأصل واحد تختلف بدرجات الفاتح والقاتم (تناسق).",tri:"ألوان مرتبطة بنفس الترتيب في الدائرة اللونية (تناسق).",wc:"التبادل بين الألوان الدافئة والباردة.",bw:"تباين الأبيض والأسود: التباين في أقصى درجاته."})[harm]+'</p>';bindCopy(pal)}
 c.onpointerdown=function(e){var p=pos(c,e),dx=p.x-280,dy=p.y-280,r=Math.hypot(dx,dy);if(r<115||r>262)return;var a=Math.atan2(dy,dx)+Math.PI/2+Math.PI/12;a=(a+Math.PI*4)%(Math.PI*2);sel=Math.floor(a/(Math.PI/6))%12;if(filt==="n")filt="all";d()};
 P.ctrl.appendChild(lab("المرشحات",seg([["all","الكل"],["p","أساسية"],["s","ثانوية"],["t","ثلاثية"],["w","دافئة"],["c","باردة"],["n","محايدة"]],"all",function(v){filt=v;d()})));
 P.ctrl.appendChild(info);P.ctrl.appendChild(seg([["comp","متكاملة"],["ana","متقاربة"],["mono","لون واحد"],["tri","نفس الترتيب"],["wc","دافئ/بارد"],["bw","أبيض وأسود"]],harm,function(v){harm=v;d()}));P.ctrl.appendChild(pal);d();
 /* properties */
 var H=el('<div class="panel"><h3>خواص اللون: اسم اللون HUE · قيمة اللون VALUE · شدة اللون INTENSITY</h3><p class="hint">ص 85: حرّك المؤشرات وشاهد أثر كل خاصية.</p><div class="studio"><div><div id="big" style="height:180px;border-radius:16px;display:grid;place-items:center;font:800 1.4rem system-ui;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)"></div><p class="out">سلّم القيمة (من الفاتح إلى القاتم)</p><div id="vs"></div><p class="out">سلّم الشدة (من النقي إلى الباهت)</p><div id="is"></div></div><div class="ctrl" id="hc"></div></div></div>');root.appendChild(H);
 var hh=0,vv=95,ii=95;function hd(){var col=hsv(hh,ii/100,vv/100);H.querySelector("#big").style.background=col;H.querySelector("#big").textContent=col;var V=[],I=[];for(var k=0;k<7;k++){V.push(k<3?mix(hsv(hh,1,1),"#fff",(3-k)/3.6):mix(hsv(hh,1,1),"#000",(k-3)/3.6));I.push(mix(hsv(hh,1,1),"#8A8A8A",k/6))}H.querySelector("#vs").innerHTML=sws(V);H.querySelector("#is").innerHTML=sws(I);bindCopy(H)}
 var hc=H.querySelector("#hc");hc.appendChild(lab("اسم اللون HUE",rng(0,359,0,function(v){hh=v;hd()})));hc.appendChild(lab("قيمة اللون VALUE (فاتح/قاتم)",rng(5,100,95,function(v){vv=v;hd()})));hc.appendChild(lab("شدة اللون INTENSITY (نقي/باهت)",rng(0,100,95,function(v){ii=v;hd()})));hc.appendChild(el('<p class="hint">اللون ذو الشدة العالية يكون قوياً، نقياً، مشرقاً، أما اللون ذو الشدّة المنخفضة فيكون باهتاً، رمادياً أو هادئاً.</p>'));hd();
 /* gradient + contrast */
 var G=el('<div class="panel"><h3>مولّد التدرج اللوني وجدول الدرجات</h3><p class="hint">تمرين ص 89: إنتاج تدرجات لونية من لون واحد أو بين لونين. اضغط على أي درجة لنسخ رمزها.</p><div class="studio"><div><div id="gbar" style="height:70px;border-radius:14px;margin-bottom:10px"></div><div id="gsw"></div></div><div class="ctrl" id="gc"></div></div></div>');root.appendChild(G);
 var a="#2165B0",bb="#000000",n=7;function gd(){var L=[];for(var k=0;k<n;k++)L.push(mix(a,bb,k/(n-1)));G.querySelector("#gbar").style.background="linear-gradient(to left,"+a+","+bb+")";G.querySelector("#gsw").innerHTML=sws(L);bindCopy(G)}
 var gc=G.querySelector("#gc");gc.appendChild(lab("اللون الأول",colorIn(a,function(v){a=v;gd()})));gc.appendChild(lab("اللون الثاني",colorIn(bb,function(v){bb=v;gd()})));gc.appendChild(lab("عدد الدرجات",rng(3,12,n,function(v){n=v;gd()})));gc.appendChild(row(btn("نحو الأبيض",function(){bb="#FFFFFF";gc.querySelectorAll("input")[1].value=bb;gd()}),btn("نحو الأسود",function(){bb="#000000";gc.querySelectorAll("input")[1].value=bb;gd()})));gd();
 var K=panel(root,"نشاط ص 91: صمّم لوحة بتباين لوني قوي","لوّن الشكل الرئيسي بلون زاهٍ (HIGH SATURATION) والخلفية بلون قاتم أو محايد (LOW SATURATION)، ولاحظ: هل أصبح الشكل بارزاً؟");
 var k=cv(520,400),kx=k.x;K.box.appendChild(k);var fg="#E52421",bg2="#2B2B2B",shp="flower";
 function kd(){kx.fillStyle=bg2;kx.fillRect(0,0,520,400);kx.fillStyle=fg;kx.save();kx.translate(260,200);if(shp==="flower"){for(var i=0;i<8;i++){kx.rotate(Math.PI/4);kx.beginPath();kx.ellipse(0,-70,32,70,0,0,7);kx.fill()}kx.fillStyle=mix(fg,"#fff",.6);kx.beginPath();kx.arc(0,0,34,0,7);kx.fill()}else{kx.beginPath();kx.moveTo(-70,-80);kx.lineTo(70,-80);kx.lineTo(55,90);kx.lineTo(-55,90);kx.closePath();kx.fill();kx.lineWidth=16;kx.strokeStyle=fg;kx.beginPath();kx.arc(78,0,36,-1.3,1.3);kx.stroke()}kx.restore()}
 K.ctrl.appendChild(lab("الشكل",seg([["flower","زهرة"],["cup","كوب قهوة"]],shp,function(v){shp=v;kd()})));K.ctrl.appendChild(lab("لون الشكل (زاهٍ)",colorIn(fg,function(v){fg=v;kd()})));K.ctrl.appendChild(lab("لون الخلفية (قاتم)",colorIn(bg2,function(v){bg2=v;kd()})));K.ctrl.appendChild(row(btn("تباين ضعيف",function(){bg2=mix(fg,"#888",.25);kd()}),btn("تباين قوي",function(){bg2="#1B1B1B";kd()}),btn("حفظ PNG",function(){save(k,"contrast")},"on")));kd();};
/* ---------- logo ---------- */
S.logo=function(root){
 var P=panel(root,"من الفكرة إلى الأيقونة: تبسيط الشعار","حرّك مؤشر التبسيط أو أطفئ الطبقات واحدة تلو الأخرى حتى تصل إلى علامة هندسية نقية سهلة التذكر — ص 104–106.");
 var c=cv(520,520),x=c.x;P.box.appendChild(c);var lv=1,col=C.navy,acc=C.gold;var Lr={text:1,rays:1,lattice:1,waves:1,frame:0};
 function lvset(v){lv=v;Lr.text=v<2;Lr.rays=v<3;Lr.lattice=v<4;Lr.waves=v<5;Lr.frame=v>=5;syncCb();d()}
 function d(){x.fillStyle="#fff";x.fillRect(0,0,520,520);var cx=260;
  if(Lr.frame){x.fillStyle=col;x.beginPath();x.arc(cx,250,190,0,7);x.fill()}
  var fg=Lr.frame?"#fff":col;
  if(Lr.rays){x.strokeStyle=acc;x.lineWidth=3;for(var i=0;i<16;i++){var a=i*Math.PI/8;x.beginPath();x.moveTo(370+Math.cos(a)*46,130+Math.sin(a)*46);x.lineTo(370+Math.cos(a)*64,130+Math.sin(a)*64);x.stroke()}}
  x.fillStyle=acc;x.beginPath();x.arc(Lr.frame?340:370,Lr.frame?150:130,Lr.frame?28:38,0,7);x.fill();
  function tower(tx,top,base,sp){x.fillStyle=fg;x.beginPath();x.moveTo(tx-6,base);x.lineTo(tx-2,top);x.lineTo(tx+2,top);x.lineTo(tx+6,base);x.fill();sp.forEach(function(s){x.fillStyle=fg;x.beginPath();x.arc(tx,s[0],s[1],0,7);x.fill();if(Lr.lattice){x.save();x.beginPath();x.arc(tx,s[0],s[1],0,7);x.clip();x.strokeStyle=Lr.frame?col:"#fff";x.lineWidth=1.6;for(var k=-s[1];k<s[1];k+=9){x.beginPath();x.moveTo(tx-s[1],s[0]+k);x.lineTo(tx+s[1],s[0]+k+s[1]);x.stroke();x.beginPath();x.moveTo(tx-s[1],s[0]+k+s[1]);x.lineTo(tx+s[1],s[0]+k);x.stroke()}x.restore()}})}
  var base=Lr.frame?380:400;tower(220,90,base,[[200,46],[262,30]]);tower(300,150,base,[[230,32]]);tower(350,220,base,[]);
  if(Lr.waves){x.strokeStyle=C.cer;x.lineWidth=4;for(var j=0;j<3;j++){x.beginPath();for(var t=0;t<=1;t+=.02){var px=70+t*380,py=410+j*16+Math.sin(t*Math.PI*8+j)*5;t?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}}else{x.fillStyle=fg;x.fillRect(Lr.frame?120:90,base,Lr.frame?280:340,8)}
  if(Lr.text){x.fillStyle=col;x.font="800 34px CairoV, Tajawal";x.textAlign="center";x.fillText("الكويت",cx,490);x.textAlign="start"}
  x.fillStyle=C.terra;x.font="700 14px Tajawal";x.fillText("مستوى التبسيط "+lv+" / 5",14,22)}
 var r=rng(1,5,1,function(v){lvset(v)});P.ctrl.appendChild(lab("مؤشر التبسيط (من الفكرة إلى الأيقونة)",r));
 var cbs=el('<div class="seg"></div>');[["text","النص"],["rays","أشعة الشمس"],["lattice","شبكة الكرات"],["waves","أمواج البحر"],["frame","إطار دائري"]].forEach(function(k){var b=btn(k[1],function(){Lr[k[0]]=!Lr[k[0]];syncCb();d()});b.dataset.k=k[0];cbs.appendChild(b)});
 function syncCb(){[].forEach.call(cbs.children,function(b){b.classList.toggle("on",!!Lr[b.dataset.k])})}
 P.ctrl.appendChild(lab("طبقات التفاصيل",cbs));P.ctrl.appendChild(lab("اللون الأساسي",colorIn(col,function(v){col=v;d()})));P.ctrl.appendChild(lab("اللون المساعد",colorIn(acc,function(v){acc=v;d()})));
 P.ctrl.appendChild(row(btn("حفظ PNG",function(){save(c,"logo")},"on")));
 P.ctrl.appendChild(el('<p class="hint">تذكّر: الشعار المؤسسي أو الحكومي يعبّر عن القيم الرسمية والهوية الوطنية، والشعار التجاري يهدف إلى جذب الانتباه والتعبير عن هوية منتج.</p>'));
 syncCb();d();
 root.appendChild(el('<div class="panel"><h3>شعارات المؤسسات والهيئات في دولة الكويت — من الكتاب</h3><div class="grid g3">'+[104,105,106].map(function(p){return '<a href="#book/'+p+'"><img loading="lazy" src="'+window.pimg(p)+'" alt="ص '+p+'" style="border-radius:10px;border:1px solid var(--line)"><span class="pg">ص '+p+'</span></a>'}).join("")+'</div></div>'));};
})();
