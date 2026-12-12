(function(){
var V={};window.VIS=V;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var C=["#FDE047","#F59E0B","#F97316","#EF4444","#E11D74","#A21CAF","#7C3AED","#4F46E5","#2563EB","#0891B2","#10B981","#84CC16"];
function svg(vb,inner,cls){return '<svg class="vsvg '+(cls||"")+'" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+inner+'</svg>'}
function draw(d,c,w,extra){return '<path class="dr" d="'+d+'" fill="none" stroke="'+(c||"#6D28D9")+'" stroke-width="'+(w||5)+'" stroke-linecap="round" stroke-linejoin="round" '+(extra||"")+'/>'}
var LINES={
 "مستقيم":"M10 50 L190 50","أفقي":"M10 50 L190 50","رأسي":"M100 8 L100 92","مائل":"M20 90 L180 10",
 "منحني":"M10 80 Q100 -20 190 80","متموج":"M10 50 C35 10 60 10 85 50 S135 90 160 50 S185 20 195 40",
 "منكسر":"M10 80 L50 20 L90 80 L130 20 L170 80 L195 40","متعرج":"M10 80 L50 20 L90 80 L130 20 L170 80 L195 40",
 "حلزوني":"M100 50 m0 0 a6 6 0 1 1 12 0 a12 12 0 1 1 -24 0 a18 18 0 1 1 36 0 a26 26 0 1 1 -52 0 a34 34 0 1 1 68 0",
 "متقطع":"M10 50 L190 50","دائري":"M100 10 a40 40 0 1 1 -0.1 0"};
V.line=function(name,col){var k=Object.keys(LINES).find(function(x){return name.indexOf(x)>=0})||"منحني";
 return svg("0 0 200 100",draw(LINES[k],col,6,k==="متقطع"?'stroke-dasharray="14 12"':""),"lineSpec")};
V.lineGallery=function(){var t=[["مستقيم","#6D28D9"],["مائل","#2563EB"],["منحني","#0891B2"],["متموج","#10B981"],["منكسر","#F59E0B"],["حلزوني","#E11D74"],["متقطع","#7C3AED"],["دائري","#EA580C"]];
 return '<div class="vgal">'+t.map(function(x){return '<button class="vtile" data-redraw>'+V.line(x[0],x[1])+'<span>خط '+x[0]+'</span></button>'}).join("")+'</div><p class="vhint">المس أي خط ليُرسم من جديد</p>'};
function tex(n){var m={"خشب":"repeating-linear-gradient(90deg,#B45309 0 6px,#D97706 6px 9px,#92400E 9px 14px)","عشب":"repeating-linear-gradient(80deg,#15803D 0 3px,#22C55E 3px 6px,#166534 6px 8px)","أرض":"repeating-conic-gradient(from 10deg,#A16207 0 8%,#CA8A04 8% 13%,#854D0E 13% 20%)","صخر":"radial-gradient(circle at 30% 30%,#9CA3AF 0 18%,transparent 19%),radial-gradient(circle at 70% 60%,#6B7280 0 22%,transparent 23%),#D1D5DB","ماء":"repeating-radial-gradient(circle at 50% 120%,#22D3EE 0 6px,#0891B2 6px 10px)","رمل":"radial-gradient(#D97706 1px,transparent 1.5px) 0 0/7px 7px,#FDE68A","قواقع":"repeating-radial-gradient(circle at 0 100%,#FBCFE8 0 6px,#F9A8D4 6px 9px,#FDF2F8 9px 12px)","جلد":"radial-gradient(circle,#78350F 2px,transparent 2.5px) 0 0/10px 10px,#B45309","رخام":"linear-gradient(115deg,transparent 40%,#CBD5E1 42%,transparent 45%),linear-gradient(35deg,transparent 60%,#94A3B8 61%,transparent 63%),#F8FAFC","ورق":"repeating-linear-gradient(0deg,#FEF3C7 0 3px,#FDE68A 3px 4px)"};
 var k=Object.keys(m).find(function(x){return n.indexOf(x)>=0});return m[k]||"linear-gradient(135deg,#EDE9FE,#C4B5FD)"}
V.texture=function(n){return '<div class="vtex" style="background:'+tex(n)+'"></div>'};
function shapes(){return svg("0 0 200 100",'<rect class="pop" x="12" y="25" width="50" height="50" rx="4" fill="#7C3AED"/><circle class="pop" cx="100" cy="50" r="27" fill="#F59E0B"/><polygon class="pop" points="160,22 190,78 130,78" fill="#0891B2"/>')}
function organic(){return svg("0 0 200 100",'<path class="pop" d="M40 70 C10 60 20 20 50 25 C70 5 100 30 90 50 C110 75 70 90 40 70Z" fill="#10B981"/><path class="pop" d="M130 30 C150 5 190 25 180 50 C195 80 150 95 135 75 C110 70 115 40 130 30Z" fill="#E11D74"/>')}
function posneg(){return '<button class="vposneg" data-toggle="neg">'+svg("0 0 200 120",'<rect class="pnbg" width="200" height="120" rx="10"/><path class="pnfg" d="M100 10 C70 10 70 40 85 50 C60 60 75 80 90 85 L80 110 L120 110 L110 85 C125 80 140 60 115 50 C130 40 130 10 100 10Z"/>')+'<span>المس لقلب الموجب والسالب</span></button>'}
V.flow=function(){return '<div class="vflow">'+svg("0 0 320 180",'<rect width="320" height="180" rx="14" fill="#FAF9FF"/><circle cx="90" cy="70" r="46" fill="#7C3AED"/><circle cx="215" cy="55" r="18" fill="#F59E0B"/><rect x="190" y="115" width="80" height="30" rx="6" fill="#0891B2"/>'+draw("M90 70 Q160 20 215 55 Q260 90 230 130","#E11D74",3,'stroke-dasharray="6 6" class="dr flowpath"')+'<circle r="7" fill="#E11D74" class="eye"><animateMotion dur="3.6s" repeatCount="indefinite" path="M90 70 Q160 20 215 55 Q260 90 230 130"/></circle><text x="90" y="76" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">1</text><text x="215" y="61" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">2</text><text x="230" y="136" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">3</text>')+'<p class="vhint">العين تبدأ بالأكبر ثم تنتقل للأبرز ثم للأصغر</p></div>'};
function factor(n){
 if(n.indexOf("الحجم")>=0)return svg("0 0 200 100",'<circle class="pop" cx="60" cy="50" r="38" fill="#7C3AED"/><circle class="pop" cx="140" cy="60" r="14" fill="#C4B5FD"/><circle class="pop" cx="175" cy="35" r="8" fill="#C4B5FD"/>');
 if(n.indexOf("اللون")>=0)return svg("0 0 200 100",[30,70,110,150].map(function(x,i){return '<circle class="pop" cx="'+(x+10)+'" cy="50" r="16" fill="'+(i===2?"#EF4444":"#CBD5E1")+'"/>'}).join(""));
 if(n.indexOf("الخط")>=0)return svg("0 0 200 100",draw("M15 85 L120 50","#0891B2",4)+draw("M15 15 L120 50","#0891B2",4)+'<circle class="pop" cx="150" cy="50" r="20" fill="#F59E0B"/>');
 if(n.indexOf("الموقع")>=0)return svg("0 0 200 100",'<rect x="2" y="2" width="196" height="96" rx="8" fill="none" stroke="#DDD6FE" stroke-width="3"/><circle class="pop" cx="100" cy="50" r="18" fill="#E11D74"/><circle cx="25" cy="22" r="7" fill="#DDD6FE"/><circle cx="175" cy="80" r="7" fill="#DDD6FE"/>');
 if(n.indexOf("التكرار")>=0||n.indexOf("حرك")>=0)return svg("0 0 200 100",[0,1,2,3,4].map(function(i){return '<circle class="pop" style="animation-delay:'+(i*.12)+'s" cx="'+(20+i*40)+'" cy="'+(70-i*10)+'" r="'+(6+i*3)+'" fill="#10B981"/>'}).join(""));
 if(n.indexOf("الشكل")>=0)return shapes();
 return null}
function rhythm(n){var g="";
 if(n.indexOf("غير منتظم")>=0){[[14,8],[40,16],[80,10],[118,20],[166,12]].forEach(function(p,i){g+='<circle class="pop" style="animation-delay:'+(i*.1)+'s" cx="'+(p[0]+10)+'" cy="50" r="'+p[1]+'" fill="#F59E0B"/>'})}
 else if(n.indexOf("منتظم")>=0){for(var i=0;i<6;i++)g+='<circle class="pop" style="animation-delay:'+(i*.1)+'s" cx="'+(20+i*32)+'" cy="50" r="11" fill="#7C3AED"/>'}
 else if(n.indexOf("حر")>=0&&n.indexOf("حركي")<0){[[20,30,9,"#E11D74"],[60,70,14,"#F59E0B"],[95,25,7,"#0891B2"],[130,60,12,"#10B981"],[170,35,10,"#7C3AED"]].forEach(function(p,i){g+='<circle class="pop" style="animation-delay:'+(i*.1)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" fill="'+p[3]+'"/>'})}
 else if(n.indexOf("حركي")>=0){for(var j=0;j<6;j++)g+='<circle class="pop kin" style="animation-delay:'+(j*.15)+'s" cx="'+(18+j*33)+'" cy="'+(50+Math.sin(j)*22)+'" r="'+(5+j*2)+'" fill="#0891B2"/>'}
 else return null;return svg("0 0 200 100",g)}
function balance(n){if(n.indexOf("محوري")>=0)return '<button class="vbal" data-toggle="tilt">'+svg("0 0 200 110",'<line x1="100" y1="5" x2="100" y2="105" stroke="#C4B5FD" stroke-dasharray="5 5" stroke-width="2"/><g class="bl"><rect x="40" y="35" width="40" height="40" rx="6" fill="#7C3AED"/></g><g class="br"><rect x="120" y="35" width="40" height="40" rx="6" fill="#7C3AED"/></g>')+'<span>محور في المنتصف وتماثل على الجانبين</span></button>';
 if(n.indexOf("مركزي")>=0)return svg("0 0 200 110",'<g class="spin" style="transform-origin:100px 55px">'+[0,60,120,180,240,300].map(function(a){return '<ellipse cx="100" cy="25" rx="10" ry="22" fill="#F59E0B" transform="rotate('+a+' 100 55)"/>'}).join("")+'</g><circle cx="100" cy="55" r="10" fill="#7C3AED"/>');return null}
function swatch(c,l){return '<span class="vsw" style="--s:'+c+'"><i></i>'+(l||"")+'</span>'}
function colorItem(n){
 if(n.indexOf("الأزرق")>=0)return '<div class="vbig" style="background:#2563EB"></div>';
 if(n.indexOf("الأحمر")>=0)return '<div class="vbig" style="background:#DC2626"></div>';
 if(n.indexOf("الأخضر")>=0)return '<div class="vmix">'+swatch("#2563EB")+'+'+swatch("#FACC15")+'='+swatch("#16A34A")+'</div>';
 if(n.indexOf("البرتقالي")>=0)return '<div class="vmix">'+swatch("#DC2626")+'+'+swatch("#FACC15")+'='+swatch("#F97316")+'</div>';
 if(n.indexOf("PRIMARY")>=0||n.indexOf("الأساسية")>=0)return '<div class="vmix">'+swatch("#DC2626","أحمر")+swatch("#FACC15","أصفر")+swatch("#2563EB","أزرق")+'</div>';
 if(n.indexOf("SECONDARY")>=0)return '<div class="vmix">'+swatch("#F97316","برتقالي")+swatch("#16A34A","أخضر")+swatch("#7C3AED","بنفسجي")+'</div>';
 if(n.indexOf("TERTIARY")>=0)return '<div class="vmix">'+["#F59E0B","#EA580C","#DB2777","#6D28D9","#0891B2","#65A30D"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("الباردة")>=0)return '<div class="vmix">'+["#2563EB","#0891B2","#10B981","#7C3AED"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("الدافئة")>=0)return '<div class="vmix">'+["#DC2626","#F97316","#F59E0B","#FACC15"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("المعتدلة")>=0||n.indexOf("المحايدة")>=0)return '<div class="vmix">'+["#FFFFFF","#D1D5DB","#6B7280","#111827"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("HUE")>=0)return '<label class="vrange"><span class="vbig sm" data-hsl="h" style="background:hsl(270,80%,55%)"></span><input type="range" min="0" max="360" value="270" data-hsl="h" aria-label="HUE"></label>';
 if(n.indexOf("VALUE")>=0)return '<label class="vrange"><span class="vbig sm" style="background:hsl(270,80%,55%)"></span><input type="range" min="10" max="90" value="55" data-hsl="l" aria-label="VALUE"></label>';
 if(n.indexOf("INTENSITY")>=0)return '<label class="vrange"><span class="vbig sm" style="background:hsl(270,80%,55%)"></span><input type="range" min="0" max="100" value="80" data-hsl="s" aria-label="INTENSITY"></label>';
 if(n.indexOf("متقاربة")>=0)return '<div class="vmix">'+["#FACC15","#F59E0B","#F97316","#EA580C"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("بأصل واحد")>=0||n.indexOf("أصل واحد")>=0)return '<div class="vgrad" style="background:linear-gradient(90deg,#EDE9FE,#A78BFA,#6D28D9,#2E1065)"></div>';
 if(n.indexOf("نفس الترتيب")>=0)return '<div class="vmix">'+["#FCA5A5","#FDE68A","#A7F3D0","#BFDBFE"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("التبادل")>=0)return '<div class="vmix">'+["#F97316","#2563EB","#FACC15","#7C3AED"].map(function(c){return swatch(c)}).join("")+'</div>';
 if(n.indexOf("المتكاملة")>=0)return '<button class="vcomp" data-comp>'+swatch("#7C3AED")+swatch("#FACC15")+'<span>المس لتبديل الزوج</span></button>';
 if(n.indexOf("الأبيض والأسود")>=0)return '<div class="vbw"><span></span><span></span></div>';
 return null}
function unity(n){if(n.indexOf("الشكل")>=0)return svg("0 0 200 100",["#7C3AED","#F59E0B","#0891B2","#E11D74"].map(function(c,i){return '<circle class="pop" style="animation-delay:'+(i*.1)+'s" cx="'+(30+i*46)+'" cy="50" r="18" fill="'+c+'"/>'}).join(""));
 if(n.indexOf("الفكرة")>=0)return '<div class="vemo">🐟 🐚 ⛵ 🌊</div>';
 if(n.indexOf("الأسلوب")>=0)return svg("0 0 200 100",'<rect x="15" y="30" width="40" height="40" fill="none" stroke="#6D28D9" stroke-width="4" stroke-dasharray="7 5"/><circle cx="100" cy="50" r="22" fill="none" stroke="#6D28D9" stroke-width="4" stroke-dasharray="7 5"/><polygon points="165,28 188,72 142,72" fill="none" stroke="#6D28D9" stroke-width="4" stroke-dasharray="7 5"/>');return null}
V.cut=function(src,cap,cls){return '<figure class="vcut '+(cls||"")+'" data-zoom="'+src+'"><img loading="lazy" src="'+src+'" alt="'+esc(cap)+'"><figcaption>'+esc(cap)+'</figcaption></figure>'};
function itemVisual(n,lid){
 var r;
 if(lid==="u1-elements"){if(n==="الخط")return V.line("متموج");if(n==="المساحة")return posneg();if(n==="الشكل")return shapes();if(n==="الملمس")return V.texture("خشب");if(n==="اللون")return '<div class="vmix">'+C.slice(0,6).map(function(c){return swatch(c)}).join("")+'</div>'}
 if(lid==="u1-unity"&&(r=unity(n)))return r;
 if(n.indexOf("هندسية (")>=0)return shapes();if(n.indexOf("عضوية")>=0)return organic();if(n.indexOf("موجبة وسالبة")>=0)return posneg();
 if(n.indexOf("الوحدة والترابط")>=0)return unity("الشكل");if(n.indexOf("2- الإيقاع")>=0)return rhythm("منتظم");if(n.indexOf("3- الاتزان")>=0)return balance("محوري");
 if((r=rhythm(n))&&lid==="u1-rhythm")return r;if(r=balance(n))return r;
 if(lid&&lid.indexOf("u3")===0||lid==="u1-colour"){if(r=colorItem(n))return r}
 if(lid==="u1-flow"||lid==="u1-space"){if(r=factor(n))return r}
 if(n.indexOf("تمرين")===0)return V.line(n.indexOf("1")>=0?"مستقيم":n.indexOf("2")>=0?"متموج":"حلزوني");
 if(n.indexOf("بسيطة")>=0&&lid==="u2-concept")return svg("0 0 200 100",'<ellipse class="pop" cx="100" cy="50" rx="16" ry="38" fill="#E11D74"/>');
 if(n.indexOf("مركبة")>=0&&lid==="u2-concept")return '<img class="vimg" src="assets/cut/rosettes.png" alt="">';
 if(lid==="u2-sidr"){var st=["الملاحظة","التبسيط","التحوير","المعالجة","الإخراج"].findIndex(function(x){return n.indexOf(x)>=0});if(st>=0)return '<img class="vimg leaf" src="assets/cut/sidr-'+(st+1)+'.png" alt="">'}
 if(lid==="u2-practice"){if(n.indexOf("(1)")>=0)return '<img class="vimg" src="assets/cut/bird.png" alt="">';if(n.indexOf("(2)")>=0)return '<img class="vimg" src="assets/cut/geo-tiles.png" alt="">';if(n.indexOf("(3)")>=0)return svg("0 0 200 100",'<text x="100" y="66" text-anchor="middle" font-size="46" font-weight="900" fill="#6D28D9" font-family="Cairo">سلوى</text>')}
 if(lid==="u3-practice"){var ic=["🎒","🤫","🌈","⏰","🧽","✨"],k=parseInt(n);if(k)return '<div class="vemo big">'+ic[k-1]+'</div>'}
 return null}
var CHIPV={"الهواتف الذكية":"📱","الأثاث":"🛋️","الإعلانات":"📢","التطبيقات":"🧩","الملابس":"👗","المنتجات":"🧴","المباني":"🏢","واجهات المتاجر":"🏬","سمكة الهامور":"🐟","سمكة الزبيدي":"🐠","قوقعة بحرية":"🐚","الكعبة المشرفة":"🕋","مظلات المسجد النبوي الشريف":"⛱️","شعار تلفزيون دولة الكويت":"📺","مركز الشيخ عبدالله السالم الثقافي":"🏛️"};
V.chips=function(s,lid){var a=s.split("|");
 if(lid==="u1-texture")return '<div class="vgal tex">'+a.map(function(x){return '<div class="vtile">'+V.texture(x)+'<span>'+esc(x)+'</span></div>'}).join("")+'</div>';
 if(lid==="u4-tools")return '<div class="vgal apps">'+a.map(function(x,i){return '<div class="vtile"><b class="app" style="background:'+C[(i*2+6)%12]+'">'+esc(x.charAt(0))+'</b><span dir="ltr">'+esc(x)+'</span></div>'}).join("")+'</div>';
 if(a.every(function(x){return CHIPV[x]}))return '<div class="vgal emo">'+a.map(function(x){return '<div class="vtile"><b>'+CHIPV[x]+'</b><span>'+esc(x)+'</span></div>'}).join("")+'</div>';
 return '<div class="blk">'+a.map(function(x){return '<span class="chip">'+esc(x)+'</span>'}).join("")+'</div>'};
V.grid=function(s,lid){return '<div class="vtiles">'+s.split("|").map(function(x,i){var p=x.split("::"),v=itemVisual(p[0],lid);return '<div class="vt reveal">'+(v?'<div class="vt-art">'+v+'</div>':'<div class="vt-art num"><b>'+(i+1)+'</b></div>')+'<div class="vt-b"><b class="term">'+esc(p[0])+'</b>'+(p[1]?'<p>'+esc(p[1])+'</p>':'')+'</div></div>'}).join("")+'</div>'};
/* page cutouts replacing scanned pages */
V.figFor=function(p){var m={46:[["assets/cut/rosettes.png","وحدات من الكتاب"]],60:[["assets/art/grid-final1.jpg","تمرين تقسيم المربعات ص 60"]],70:[["assets/cut/geo-construct.png","بناء الوحدة الهندسية"],["assets/cut/geo-star.png","زخرفة هندسية نجمية"],["assets/cut/borders.png","أشرطة زخرفية"]],69:[["assets/cut/rosettes.png","تطوّر الوحدة الهندسية"]],71:[["assets/cut/bird.png","من الطبيعة إلى التصميم"]],74:[["assets/cut/sidr-tree.jpg","شجرة السّدر"],["assets/cut/sidr-tiles.jpg","المعالجة الزخرفية لورقة السّدر"]],76:[["assets/cut/door-1.jpg","باب كويتي تراثي"],["assets/cut/door-3.jpg","زخارف الباب الخشبي"],["assets/cut/door-flowers.png","وحدات زخرفية من الباب"]]};return m[p]||null};
/* showcase per lesson */
function wheel(){var s="";for(var i=0;i<12;i++){var a0=(i*30-105)*Math.PI/180,a1=((i+1)*30-105)*Math.PI/180;s+='<path data-i="'+i+'" d="M100 100 L'+(100+90*Math.cos(a0)).toFixed(1)+' '+(100+90*Math.sin(a0)).toFixed(1)+' A90 90 0 0 1 '+(100+90*Math.cos(a1)).toFixed(1)+' '+(100+90*Math.sin(a1)).toFixed(1)+'Z" fill="'+C[i]+'"/>'}return svg("0 0 200 200",s+'<circle cx="100" cy="100" r="34" fill="#fff"/>',"wheel")}
V.wheelBox=function(){return '<div class="vwheel">'+wheel()+'<div class="vwbtn"><button data-wf="all" class="on">الكل</button><button data-wf="p">أساسية</button><button data-wf="s">ثانوية</button><button data-wf="t">ثلاثية</button><button data-wf="w">دافئة</button><button data-wf="c">باردة</button><button data-wf="comp">متكاملة</button><button data-wf="ana">متقاربة</button></div></div>'};
V.hvi=function(){return '<div class="vhvi"><div class="vbig" id="hviOut" style="background:hsl(270,80%,55%)"></div><label>HUE <input type="range" min="0" max="360" value="270" data-v="h"></label><label>VALUE <input type="range" min="10" max="90" value="55" data-v="l"></label><label>INTENSITY <input type="range" min="0" max="100" value="80" data-v="s"></label></div>'};
V.sidr=function(){var n=["الملاحظة","التبسيط","التحوير","المعالجة الزخرفية","الإخراج النهائي"];return '<div class="vsidr"><div class="vs-stage">'+n.map(function(x,i){return '<img src="assets/cut/sidr-'+(i+1)+'.png" alt="'+x+'" class="'+(i?"":"on")+'">'}).join("")+'</div><div class="vs-steps">'+n.map(function(x,i){return '<button data-st="'+i+'" class="'+(i?"":"on")+'"><b>'+(i+1)+'</b>'+x+'</button>'}).join("")+'</div></div>'};
V.abstr=function(){return '<div class="vabs"><img src="assets/cut/bird.png" alt="طائر من الطبيعة" id="absImg"><input type="range" min="0" max="3" value="0" step="1" id="absR" aria-label="مراحل"><div class="vabs-l"><span>الطبيعة</span><span>التبسيط</span><span>التحوير</span><span>التجريد</span></div></div>'};
V.dim=function(){return '<button class="vdim" data-toggle="d3"><span class="sq"></span><span class="ci"></span><b>المس للتحويل بين 2D و 3D</b></button>'};
V.logo=function(){return '<div class="vlogo">'+svg("0 0 220 160",'<g class="L1"><rect x="20" y="20" width="180" height="120" rx="18" fill="#EDE9FE"/><path d="M30 120 Q70 90 110 120 T190 120" stroke="#0891B2" stroke-width="6" fill="none"/></g><g class="L2"><rect x="88" y="40" width="10" height="70" fill="#7C3AED"/><circle cx="93" cy="50" r="13" fill="#7C3AED"/><rect x="124" y="56" width="8" height="54" fill="#A78BFA"/><circle cx="128" cy="66" r="10" fill="#A78BFA"/></g><g class="L3"><circle cx="110" cy="80" r="44" fill="none" stroke="#F59E0B" stroke-width="6"/></g>')+'<input type="range" min="1" max="3" value="3" id="logoR" aria-label="التبسيط"><p class="vhint">حرّك المؤشر لإزالة الطبقات والوصول للعلامة البسيطة</p></div>'};
V.doors=function(){return '<div class="vdoors">'+[["door-1.jpg","باب كويتي"],["door-2.jpg","باب تراثي"],["door-3.jpg","تفاصيل الحفر"],["door-khokha.jpg","الخوخة"]].map(function(d){return V.cut("assets/cut/"+d[0],d[1],"ph")}).join("")+V.cut("assets/cut/door-flowers.png","وحدات زخرفية من الباب","tall")+'</div>'};
V.sat=function(){return '<button class="vsat" data-toggle="hi"><span class="bg"></span><span class="fg"></span><b>المس لرفع التشبع</b></button>'};
var SHOW={"u1-intro":function(){return V.cut("assets/cut/geo-star.png","التصميم: تنظيم العناصر في عمل فني","big")},"u1-importance":function(){return V.chips("الهواتف الذكية|الأثاث|الإعلانات|التطبيقات|الملابس|المنتجات|المباني|واجهات المتاجر")},"u1-flow":V.flow,"u1-elements":function(){return V.grid("الخط|المساحة|الشكل|الملمس|اللون","u1-elements")},"u1-line":V.lineGallery,"u1-space":posneg,"u1-texture":function(){return V.chips("خشب|عشب|ماء|رمل|رخام|جلد","u1-texture")},"u1-shape":V.dim,"u1-colour":V.wheelBox,"u1-principles":function(){return V.grid("1- الوحدة والترابط|2- الإيقاع|3- الاتزان","x")},"u1-unity":function(){return V.grid("وحدة الشكل|وحدة الفكرة|وحدة الأسلوب","u1-unity")},"u1-rhythm":function(){return V.grid("إيقاع منتظم|إيقاع غير منتظم|إيقاع حر|إيقاع حركي","u1-rhythm")},"u1-balance":function(){return V.grid("الاتزان محوري|الاتزان مركزي","u1-balance")},"u1-warmup":V.lineGallery,"u1-practice":function(){return V.cut("assets/art/grid-final1.jpg","تمرين تقسيم المربعات","big")},"u2-intro":function(){return V.cut("assets/cut/rosettes.png","الوحدات الزخرفية","wide")},"u2-concept":function(){return V.cut("assets/cut/rosettes.png","من البسيطة إلى المركبة","wide")},"u2-natural":V.abstr,"u2-geometric":function(){return '<div class="vdoors">'+V.cut("assets/cut/geo-construct.png","بناء الوحدة الهندسية")+V.cut("assets/cut/geo-tiles.png","وحدات هندسية")+V.cut("assets/cut/geo-star.png","التكرار الهندسي")+'</div>'},"u2-abstraction":V.abstr,"u2-sidr":V.sidr,"u2-folk":V.doors,"u2-practice":function(){return V.cut("assets/cut/borders.png","أشرطة زخرفية هندسية","big")},"u3-properties":V.hvi,"u3-wheel":V.wheelBox,"u3-harmony":V.wheelBox,"u3-contrast":V.sat,"u3-practice":V.wheelBox,"u3-whycontrast":V.sat,"u3-didyouknow":V.hvi,"u4-concept":V.logo,"u4-education":V.logo,"u4-tools":function(){return V.chips("Canva|Procreate|Adobe Illustrator|Amaziograph|Adobe Photoshop|Mental Canvas","u4-tools")},"u4-logo":V.logo};
V.show=function(id){var f=SHOW[id];return f?f():""};
V.has=function(id){return !!SHOW[id]};
/* bind interactions */
V.bind=function(root,lb){
 root.querySelectorAll("[data-redraw]").forEach(function(b){b.onclick=function(){var p=b.querySelector(".dr");p.classList.remove("go");void p.getBoundingClientRect();p.classList.add("go")}});
 root.querySelectorAll("[data-toggle]").forEach(function(b){b.onclick=function(){b.classList.toggle(b.dataset.toggle)}});
 root.querySelectorAll("[data-comp]").forEach(function(b){var pr=[["#7C3AED","#FACC15"],["#2563EB","#F97316"],["#DC2626","#16A34A"]],k=0;b.onclick=function(){k=(k+1)%3;var s=b.querySelectorAll(".vsw");s[0].style.setProperty("--s",pr[k][0]);s[1].style.setProperty("--s",pr[k][1])}});
 root.querySelectorAll(".vrange input").forEach(function(r){var sw=r.parentNode.querySelector(".vbig");r.oninput=function(){var h=270,s=80,l=55;h=r.dataset.hsl==="h"?r.value:h;s=r.dataset.hsl==="s"?r.value:s;l=r.dataset.hsl==="l"?r.value:l;sw.style.background="hsl("+h+","+s+"%,"+l+"%)"}});
 root.querySelectorAll(".vhvi").forEach(function(w){var o=w.querySelector(".vbig"),ins=w.querySelectorAll("input");function u(){o.style.background="hsl("+ins[0].value+","+ins[2].value+"%,"+ins[1].value+"%)"}ins.forEach(function(i){i.oninput=u})});
 root.querySelectorAll(".vwheel").forEach(function(w){var ps=w.querySelectorAll("path"),bs=w.querySelectorAll("button"),sel=0;
  var F={all:[0,1,2,3,4,5,6,7,8,9,10,11],p:[0,4,8].map(function(x){return x}),s:[2,6,10],t:[1,3,5,7,9,11],w:[0,1,2,3],c:[7,8,9,10],comp:null,ana:null},cur="all";
  F.p=[0,3,8];F.s=[2,6,10];
  function ap(){var on=cur==="comp"?[sel,(sel+6)%12]:cur==="ana"?[(sel+11)%12,sel,(sel+1)%12]:F[cur];ps.forEach(function(p,i){p.style.opacity=on.indexOf(i)>=0?1:.15;p.style.transform=on.indexOf(i)>=0&&cur!=="all"?"scale(1.04)":""})}
  bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove("on")});b.classList.add("on");cur=b.dataset.wf;ap()}});
  ps.forEach(function(p,i){p.onclick=function(){sel=i;if(cur==="all"){cur="comp";bs.forEach(function(x){x.classList.toggle("on",x.dataset.wf==="comp")})}ap()}})});
 root.querySelectorAll(".vsidr").forEach(function(w){var im=w.querySelectorAll("img"),bs=w.querySelectorAll("button");bs.forEach(function(b,i){b.onclick=function(){im.forEach(function(x,j){x.classList.toggle("on",j===i)});bs.forEach(function(x,j){x.classList.toggle("on",j===i)})}})});
 root.querySelectorAll(".vabs").forEach(function(w){var im=w.querySelector("img"),r=w.querySelector("input"),f=["none","saturate(.4) contrast(1.4)","saturate(0) contrast(3) brightness(1.1)","brightness(0) drop-shadow(0 0 0 #6D28D9)"];r.oninput=function(){im.style.filter=f[r.value]}});
 root.querySelectorAll(".vlogo").forEach(function(w){var r=w.querySelector("input");r.oninput=function(){w.querySelector(".L1").style.opacity=r.value>=3?1:0;w.querySelector(".L3").style.opacity=r.value>=2?1:0}});
 root.querySelectorAll("[data-zoom]").forEach(function(f){f.onclick=function(){lb(f.dataset.zoom)}});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll(".dr").forEach(function(p){p.classList.add("go")});e.target.classList.add("live");io.unobserve(e.target)}})},{threshold:.2});
 root.querySelectorAll(".vsvg,.vt,.vshow").forEach(function(x){io.observe(x)});
};
})();