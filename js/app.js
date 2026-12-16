
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var app=$("#app");
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pimg(n){return "assets/book/p-"+String(n).padStart(3,"0")+".jpg"}
window.pimg=pimg;
var U=ART.units, LS=ART.lessons;
var STUDIOS=[
 {id:"lines",t:"استوديو الخطوط والشبكة",ic:"〰",c:"#2563EB",d:"ارسم الخطوط البسيطة والمركبة وابنِ وحدات شبكة ص 60 خطوة بخطوة.",p:[47,57,60]},
 {id:"space",t:"مختبر المساحة وتدفق العين",ic:"◐",c:"#0891B2",d:"اقلب المساحة الموجبة والسالبة، وتتبّع مسار العين، وحوّل الشكل المسطح إلى مجسم.",p:[45,49,51]},
 {id:"rhythm",t:"استوديو الإيقاع والاتزان",ic:"⚖",c:"#EA580C",d:"أنواع الإيقاع الأربعة، واختبار الاتزان المحوري والمركزي بمؤشر حي.",p:[55,56]},
 {id:"ornament",t:"صانع الوحدات الزخرفية",ic:"✺",c:"#E11D74",d:"تماثل وتكرار دائري وشبكي لإنشاء وحدات زخرفية بسيطة ومركبة وحفظها PNG.",p:[66,70]},
 {id:"abstract",t:"مسرح التحوير والتجريد",ic:"❦",c:"#059669",d:"مراحل التصميم الخمس لورقة السّدر بصور الكتاب ص 73–74.",p:[71,73,74]},
 {id:"color",t:"استوديو الدائرة اللونية",ic:"◉",c:"#7C3AED",d:"دائرة لونية تفاعلية، خواص اللون، التناسق والتباين، ومولد التدرج.",p:[85,91]},
 {id:"logo",t:"تبسيط الشعار الرقمي",ic:"◆",c:"#4F46E5",d:"من الفكرة إلى الأيقونة: أزل طبقات التفاصيل حتى تصل لعلامة هندسية نقية.",p:[103,104,106]}];
window.STUDIOS=STUDIOS;
var NAV=[["home","الرئيسية"],["units","الوحدات"],["studio","الاستوديو"],["activities","الأنشطة"],["glossary","المعجم"],["book/1","الكتاب"],["teacher","ركن المعلمة"]];
function nav(){var h=location.hash.slice(1)||"home",k=h.split("/")[0];
 $("#nav").innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'" class="'+(n[0].split("/")[0]===k||(k==="lesson"&&n[0]==="units")||(k==="unit"&&n[0]==="units")?"on":"")+'">'+n[1]+'</a>'}).join("");
 $("#drawer").innerHTML=$("#nav").innerHTML;}
function unitOf(n){return U[n-1]}
function lessonsOf(n){return LS.filter(function(l){return l.u===n})}
function reveal(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08});
 $$(".reveal",app).forEach(function(el,i){el.style.transitionDelay=Math.min(i%6,5)*60+"ms";io.observe(el)});}


var UART={1:'<svg viewBox="0 0 200 120" class="vsvg"><path class="dr" d="M10 90 C40 20 70 20 100 70 S160 110 190 30" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="60" cy="40" r="16" fill="#FDE047"/><rect x="130" y="60" width="34" height="34" rx="6" fill="#fff" opacity=".85"/></svg>',2:'<img src="assets/cut/geo-star.png" alt="">',3:'<svg viewBox="0 0 200 200" class="vsvg spin">'+[0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){var c=["#FDE047","#F59E0B","#F97316","#EF4444","#E11D74","#A21CAF","#7C3AED","#4F46E5","#2563EB","#0891B2","#10B981","#84CC16"][i];return '<circle cx="'+(100+62*Math.cos(i*Math.PI/6)).toFixed(1)+'" cy="'+(100+62*Math.sin(i*Math.PI/6)).toFixed(1)+'" r="22" fill="'+c+'"/>'}).join("")+'</svg>',4:'<svg viewBox="0 0 200 120" class="vsvg"><rect x="40" y="14" width="120" height="80" rx="10" fill="#fff"/><circle cx="100" cy="54" r="24" fill="none" stroke="#F59E0B" stroke-width="6"/><rect x="95" y="34" width="8" height="40" fill="#7C3AED"/><rect x="80" y="98" width="40" height="8" rx="4" fill="#fff"/></svg>'};
var SART={lines:'<svg viewBox="0 0 200 90" class="vsvg"><path class="dr" d="M10 70 L50 20 L90 70 L130 20 L170 70" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',space:'<svg viewBox="0 0 200 90" class="vsvg"><rect x="20" y="10" width="80" height="70" fill="#fff"/><circle cx="100" cy="45" r="30" fill="#0E7490" stroke="#fff" stroke-width="4"/></svg>',rhythm:'<svg viewBox="0 0 200 90" class="vsvg">'+[0,1,2,3,4,5].map(function(i){return '<circle cx="'+(20+i*32)+'" cy="45" r="'+(6+i*3)+'" fill="#fff"/>'}).join("")+'</svg>',ornament:'<img src="assets/cut/rosettes.png" alt="">',abstract:'<img src="assets/cut/sidr-3.png" alt="">',color:'<svg viewBox="0 0 200 90" class="vsvg">'+["#FDE047","#F97316","#EF4444","#E11D74","#7C3AED","#2563EB","#0891B2","#10B981"].map(function(c,i){return '<rect x="'+(8+i*23.5)+'" y="18" width="20" height="54" rx="10" fill="'+c+'" stroke="#fff" stroke-width="2"/>'}).join("")+'</svg>',logo:'<svg viewBox="0 0 200 90" class="vsvg"><circle cx="100" cy="45" r="32" fill="none" stroke="#fff" stroke-width="7"/><rect x="95" y="20" width="10" height="50" fill="#FDE047"/></svg>'};
function unitCard(u){var ls=lessonsOf(u.n);return '<a class="card unit-card reveal" style="--c:'+u.c+';--c2:'+u.c2+'" href="#unit/'+u.n+'"><div class="uart">'+UART[u.n]+'</div><div class="ub"><span class="unum">'+(u.n<4?"الوحدة "+["","الأولى","الثانية","الثالثة"][u.n]:"اختيارية")+'</span> <span class="en">'+u.en+'</span><h3>'+u.t.split("– ")[1]+'</h3><p class="pg sub1">'+u.d+'</p><p class="pg">'+ls.length+' درساً · ص '+u.pages[0]+'–'+u.pages[1]+'</p></div></a>'}
function studioCard(s){return '<a class="card studio-card reveal" style="--c:'+s.c+'" href="#studio/'+s.id+'"><div class="sart" style="background:linear-gradient(135deg,'+s.c+',color-mix(in srgb,'+s.c+' 55%,#fff))">'+SART[s.id]+'<span class="ic">'+s.ic+'</span></div><div class="sb"><h3 style="margin:0">'+s.t+'</h3><span class="pg sub1">'+s.d+'</span></div></a>'}
function home(){
 app.innerHTML='<section class="hero"><div class="hero-scene" aria-hidden="true"><img class="hs towers" src="assets/scene/towers.png" alt=""><img class="hs jacc" src="assets/scene/jacc.png" alt=""><img class="hs mosque" src="assets/scene/mosque.png" alt=""><div class="hs hwater"></div></div><div class="wrap"><div class="reveal hero-txt"><span class="kicker"><i></i>ART101 · الفصل الأول · نظام المسارات</span><h1>فن التصميم <span class="hl">مبتدئ</span></h1><p class="lead">منصة الكتاب الرسمي للتربية الفنية للمرحلة التأسيسية المشتركة: دروس الوحدات الأربع بنصوص مختارة من الكتاب (والنص الكامل في عارض الصفحات)، واستوديو تصميم تفاعلي من سبع أدوات، وأنشطة عملية من الكتاب، وعارض كامل لصفحات الكتاب الـ 128.</p><div class="cta"><a class="btn y" href="#studio">ادخل الاستوديو</a><a class="btn pu" href="#units">ابدأ الدروس</a><a class="btn w" href="#book/1">تصفّح الكتاب</a></div><div class="stats"><span class="stat"><b>4</b>وحدات</span><span class="stat"><b>'+LS.length+'</b>درساً</span><span class="stat"><b>7</b>استوديوهات</span><span class="stat"><b>128</b>صفحة</span></div></div></div></section>'+
 '<div class="wrap"><div class="sec-h reveal"><div><span class="kicker"><i></i>المنهج</span><h2>الوحدات الأربع</h2></div><p>كل درس مرتبط بصفحاته في الكتاب.</p></div><div class="grid g4">'+U.map(unitCard).join("")+'</div>'+
 '<div class="sec-h reveal"><div><span class="kicker"><i></i>الاستوديو</span><h2>سبعة استوديوهات تفاعلية</h2></div><p>ارسم، اقلب، لوّن، واحفظ عملك PNG.</p></div><div class="grid g3">'+STUDIOS.map(studioCard).join("")+'</div>'+
 '<div class="sec-h reveal"><div><span class="kicker"><i></i>من الكتاب</span><h2>تدريبات عملية</h2></div><a href="#activities">كل الأنشطة ←</a></div><div class="grid g3">'+PRACT.slice(0,3).map(practCard).join("")+'</div></div>';
 VIS.bind(app,lb);reveal();}
var PRACT=[
 ["تمرين الإحماء WARM-UP",57,"lines","تتبّع الخطوط المستقيمة والمنحنية ورسم الدوائر والأشكال المتكررة ببطء ثم بسرعة."],
 ["لوحة تجريدية بالخطوط والأشكال",59,"lines","تنويع الخطوط (المستقيمة، المنحنية، المتقطعة) مع الأشكال الهندسية والطبيعية لتكوين عمل متوازن بصريًا."],
 ["إيقاع لوني بالحبر",59,"rhythm","تكرار أشكال بسيطة (خطوط متموجة، دوائر، نقاط، أنصاف دوائر) وتوزيعها بتوازن بصري وإيقاع منتظم."],
 ["تمرين تقسيم المربعات",60,"lines","بناء الشكل النهائي على شبكة المربعات في ست مراحل."],
 ["المساحة في العمل الفني: أبراج الكويت",49,"space","استكشاف الشكل الموجب والسالب في تكوين أبراج الكويت."],
 ["تدفق العين: 3 عناصر ومساحة فارغة",45,"space","صمّم عملاً فنياً بسيطاً بثلاثة عناصر بأحجام وألوان مختلفة مع ترك مساحة فارغة، واشرح مسار النظر."],
 ["وحدة زخرفية من ورقة السّدر",74,"abstract","الملاحظة، التبسيط، التحوير، المعالجة الزخرفية، الإخراج النهائي."],
 ["ابتكار وحدة هندسية مستلهمة من الفن الإسلامي",80,"ornament","صمّم وحدة هندسية وكررها لتكوين زخرفة."],
 ["تلوين الدائرة اللونية",90,"color","تعرّف أنواع الألوان وتصنيفاتها ونفّذها على نموذج الدائرة اللونية."],
 ["صمّم لوحة بتباين لوني قوي",91,"color","شكل رئيسي بألوان زاهية HIGH SATURATION على خلفية قاتمة LOW SATURATION."],
 ["جدول التدرجات اللونية",89,"color","إنتاج تدرجات لونية من لون واحد تنقل العين بسلاسة بين الدرجات."],
 ["من الفكرة إلى الأيقونة",104,"logo","اختر رموزاً وألواناً تُظهر جمال الكويت ثم بسّطها إلى شعار."]];
function practCard(p){return '<div class="card reveal"><span class="unum" style="--c:var(--terra)">ص '+p[1]+'</span><h3 style="margin-top:8px">'+p[0]+'</h3><p class="pg">'+p[3]+'</p><div class="cta"><a class="btn t" href="#studio/'+p[2]+'">نفّذ في الاستوديو</a><a class="btn alt" href="#book/'+p[1]+'">صفحة الكتاب</a></div></div>'}
function units(){app.innerHTML='<div class="wrap"><div class="sec-h reveal"><div><span class="kicker"><i></i>فن التصميم – مبتدئ</span><h1>الوحدات والدروس</h1></div></div>'+U.map(function(u){return '<section class="reveal" style="margin-bottom:26px"><h2 style="color:'+u.c+'">'+u.t+' <span class="pg">ص '+u.pages[0]+'–'+u.pages[1]+'</span></h2><div class="grid g3">'+lessonsOf(u.n).map(lcard).join("")+'</div></section>'}).join("")+'</div>';reveal();}
function lcard(l){var u=unitOf(l.u);return '<a class="card reveal" href="#lesson/'+l.id+'" style="border-top:4px solid '+u.c+'"><span class="pg">ص '+l.pages.join("، ")+'</span>'+(l.practice?' <span class="chip">تدريب عملي</span>':'')+'<h3 style="margin:.3em 0">'+l.t+'</h3>'+(l.en?'<span class="en">'+l.en+'</span>':'')+'</a>'}
function unit(n){var u=unitOf(n);if(!u)return home();app.innerHTML='<div class="wrap"><div class="crumb"><a href="#units">الوحدات</a> / '+u.t+'</div><div class="lesson-head reveal" style="--c:'+u.c+';--c2:'+u.c2+'"><span class="en">'+u.en+'</span><h1>'+u.t+'</h1><p>'+u.d+'</p><div class="cta"><a class="btn" href="#lesson/'+lessonsOf(n)[0].id+'">ابدأ أول درس</a><a class="btn alt" href="#book/'+u.pages[0]+'">افتح الوحدة في الكتاب</a></div></div><div class="grid g3" style="margin-top:18px">'+lessonsOf(n).map(lcard).join("")+'</div></div>';reveal();}
function blk(b,l){var k=b[0];
 if(k==="h")return '<h3 class="blk vh"><i></i>'+esc(b[1])+'</h3>';
 if(k==="def")return '<div class="blk def reveal"><span class="dl">تعريف من الكتاب</span><b>'+esc(b[1])+'</b><p>'+esc(b[2])+'</p></div>';
 if(k==="note")return '<div class="blk note reveal"><b>💡 '+esc(b[1])+'</b><p>'+esc(b[2])+'</p></div>';
 if(k==="act")return '<div class="blk act reveal"><b>✎ '+esc(b[1])+'</b><p>'+esc(b[2])+'</p></div>';
 if(k==="chips")return VIS.chips(b[1],l.id);
 if(k==="grid")return VIS.grid(b[1],l.id);
 if(k==="fig"){var f=VIS.figFor(b[1]);return (f?'<div class="vdoors">'+f.map(function(x){return VIS.cut(x[0],x[1])}).join("")+'</div>':'')+'<a class="chip pgchip" href="#book/'+b[1]+'">📖 ص '+b[1]+' · '+esc(b[2])+'</a>';}
 if(k==="pagelink")return '<a class="chip pgchip" href="#book/'+b[1]+'">📖 '+esc(b[2])+'</a>';
 return "";}
function textBlk(b){if(b[0]==="p")return '<p>'+esc(b[1])+'</p>';return '<ul>'+b[1].split("|").map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>'}
function body(l){var out="",buf=[],n=0;function flush(){if(!buf.length)return;var short=buf.length===1&&buf[0][0]==="p"&&buf[0][1].length<150;out+=short?'<p class="blk lead2">'+esc(buf[0][1])+'</p>':'<details class="blk full"><summary>📖 اقرأ النص الكامل من الكتاب</summary>'+buf.map(textBlk).join("")+'</details>';buf=[]}
 l.blocks.forEach(function(b){if(b[0]==="p"||b[0]==="list"){buf.push(b);return}flush();if(b[0]==="h"){n++;out+='<h3 class="blk vh"><i>'+n+'</i>'+esc(b[1])+'</h3>';return}out+=blk(b,l)});flush();return out}
function lesson(id){var i=LS.findIndex(function(l){return l.id===id});if(i<0)return units();var l=LS[i],u=unitOf(l.u),st=l.studio&&STUDIOS.find(function(s){return s.id===l.studio});
 var sh=VIS.show(l.id);
 app.innerHTML='<div class="wrap"><div class="crumb"><a href="#units">الوحدات</a> / <a href="#unit/'+u.n+'">'+u.t+'</a></div><div class="lesson-head reveal" style="--c:'+u.c+';--c2:'+u.c2+'">'+(l.en?'<span class="en">'+l.en+'</span>':'')+'<h1>'+l.t+'</h1><div>'+l.pages.map(function(p){return '<a class="chip" href="#book/'+p+'">📖 ص '+p+'</a>'}).join("")+'</div></div>'+(sh?'<section class="vshow reveal" style="--c:'+u.c+'">'+sh+'</section>':'')+'<div class="lesson-grid"><article>'+body(l)+'</article><aside class="side">'+(st?'<a class="card" href="#studio/'+st.id+'" style="--sc:'+st.c+';background:'+st.c+';color:#fff"><b style="font-size:1.4rem">'+st.ic+'</b><h3 style="color:#fff;margin:.2em 0">'+st.t+'</h3><span>طبّق الدرس في الاستوديو ←</span></a>':'')+'<div class="card"><h3>صفحات الكتاب</h3><div>'+l.pages.map(function(p){return '<a class="chip" href="#book/'+p+'">📖 ص '+p+'</a>'}).join("")+'</div></div><div class="card"><h3>دروس '+u.t.split("– ")[1]+'</h3>'+lessonsOf(u.n).map(function(x){return '<div><a href="#lesson/'+x.id+'" style="'+(x.id===id?"font-weight:800;color:var(--terra)":"")+'">'+x.t+'</a></div>'}).join("")+'</div></aside></div><div class="pager">'+(i>0?'<a class="btn alt" href="#lesson/'+LS[i-1].id+'">→ '+LS[i-1].t+'</a>':'<span></span>')+(i<LS.length-1?'<a class="btn" href="#lesson/'+LS[i+1].id+'">'+LS[i+1].t+' ←</a>':'')+'</div></div>';
 VIS.bind(app,lb);reveal();}
function lb(src){var b=$("#lb");b.querySelector("img").src=src;b.classList.add("on")}
function studio(id){var s=STUDIOS.find(function(x){return x.id===id});
 app.innerHTML='<div class="wrap"><div class="sec-h"><div><span class="kicker"><i></i>استوديو فن التصميم</span><h1 style="margin-bottom:0">'+(s?s.t:"الاستوديو التفاعلي")+'</h1></div>'+(s?'<div>'+s.p.map(function(p){return '<a class="chip" href="#book/'+p+'">📖 ص '+p+'</a>'}).join("")+'</div>':'')+'</div><nav class="st-tabs">'+STUDIOS.map(function(x){return '<a class="'+(s&&x.id===s.id?"on":"")+'" href="#studio/'+x.id+'">'+x.ic+' '+x.t+'</a>'}).join("")+'</nav><div id="stage"></div></div>';
 if(!s){$("#stage").innerHTML='<div class="grid g3" style="margin-top:16px">'+STUDIOS.map(studioCard).join("")+'</div>';reveal();return}
 window.STUDIO[s.id]($("#stage"));}
function activities(){app.innerHTML='<div class="wrap"><div class="sec-h reveal"><div><span class="kicker"><i></i>تعلّم بالممارسة</span><h1>الأنشطة والتدريبات العملية</h1></div><p>تدريبات من الكتاب وأنشطة اكتشاف بصرية.</p></div><h2 class="reveal">تدريبات عملية من الكتاب</h2><div class="grid g3">'+PRACT.map(practCard).join("")+'</div><h2 class="reveal" style="margin-top:30px">أنشطة اكتشاف تفاعلية</h2><div class="grid g2" id="acts"></div></div>';reveal();window.ACTS($("#acts"));}
function glossary(){app.innerHTML='<div class="wrap"><div class="sec-h reveal"><div><span class="kicker"><i></i>مصطلحات الكتاب</span><h1>المعجم الفني</h1></div><p>'+ART.glossary.length+' مصطلحاً</p></div><input class="search" id="gq" placeholder="ابحث عن مصطلح…"><div class="gl" id="gl" style="margin-top:14px"></div></div>';
 function draw(q){$("#gl").innerHTML=ART.glossary.filter(function(g){return !q||(g[0]+g[1]).indexOf(q)>=0}).map(function(g){return '<div class="card"><b>'+esc(g[0])+'</b><p style="margin:.3em 0">'+esc(g[1])+'</p><a class="pg" href="#book/'+g[2]+'">📖 ص '+g[2]+'</a></div>'}).join("")}
 draw("");$("#gq").oninput=function(){draw(this.value.trim())};}
var zoom=100;
function book(n){n=Math.max(1,Math.min(128,parseInt(n)||1));
 var tabs=[["الغلاف والمقدمة",1],["المحتوى",11],["الوحدة الأولى",39],["الوحدة الثانية",61],["الوحدة الثالثة",81],["الاختيارية",95],["التحضير",108],["التقييم",116],["STEAM",120],["المراجع",126]];
 app.innerHTML='<div class="wrap"><div class="sec-h"><div><span class="kicker"><i></i>الكتاب الرسمي · 128 صفحة</span><h1 style="margin:0">عارض كتاب فن التصميم</h1></div></div><div class="st-tabs">'+tabs.map(function(t){return '<a href="#book/'+t[1]+'">'+t[0]+'</a>'}).join("")+'</div><div class="book" style="margin-top:12px"><div><div class="bbar"><a class="tbtn" href="#book/'+Math.max(1,n-1)+'">→ السابقة</a><input id="bp" type="number" min="1" max="128" value="'+n+'"><span class="pg">/ 128</span><a class="tbtn" href="#book/'+Math.min(128,n+1)+'">التالية ←</a><button class="tbtn" id="zo">−</button><button class="tbtn" id="zi">+</button><button class="tbtn" id="zf">ملء</button></div><div class="bview" id="bv" style="--z:'+zoom+'%"><img src="'+pimg(n)+'" alt="صفحة '+n+'"></div></div><div class="thumbs" id="th"></div></div></div>';
 var th=$("#th"),h="";for(var i=1;i<=128;i++)h+='<a href="#book/'+i+'" class="'+(i===n?"on":"")+'"><img loading="lazy" src="'+pimg(i)+'" alt="">'+i+'</a>';th.innerHTML=h;
 var on=th.querySelector(".on");if(on)th.scrollTop=on.offsetTop-th.offsetTop-80;
 $("#bp").onchange=function(){location.hash="#book/"+this.value};
 function z(v){zoom=Math.max(50,Math.min(300,v));$("#bv").style.setProperty("--z",zoom+"%")}
 $("#zi").onclick=function(){z(zoom+25)};$("#zo").onclick=function(){z(zoom-25)};$("#zf").onclick=function(){z(100)};}
function planHTML(){var P=ART.plan;if(!P)return "";function li(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>'}
var meta='<div class="plan-meta"><span><b>العام الدراسي:</b> '+P.year+'</span><span><b>الفصل الدراسي:</b> '+P.term+'</span><span><b>الصف:</b> '+P.grade+'</span><span><b>الجزء:</b> '+P.part+'</span><span><b>'+P.code+'</b></span></div>';
var rows=P.rows.map(function(r){return '<tr><td data-l="الأسبوع"><b>'+r.from+'</b><br><b>'+r.to+'</b><div class="plan-f">'+P.field+'</div></td>'
+'<td data-l="الدرس / المفاهيم الأساسية"><div class="plan-h">'+r.head+'</div><b>'+r.lesson+'</b><div>'+r.unit+'</div><div class="plan-d">المجال الفني: '+P.domain+'</div><div class="plan-s">معيار التعلم:</div>'+li(r.std)+'</td>'
+'<td data-l="عدد الحصص" class="plan-n">'+r.periods+'</td>'
+'<td data-l="الملاحظات">'+(r.notes.length?'<b>'+r.notes.join(" ")+'</b>':"")+'<ul>'+r.notesItems.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul><div class="plan-r">'+r.ref+'</div><div class="plan-r">'+P.optNote+'</div></td></tr>'}).join("");
return '<h3>خطة توزيع المنهج '+P.year.replace(" - "," / ")+' (ART101)</h3><p class="plan-t">'+P.title+' — الخطة الرسمية من التوجيه الفني المختص.</p>'+meta
+'<div class="plan-wrap"><table class="plan-tbl"><thead><tr><th>الأسبوع</th><th>الدرس / المفاهيم الأساسية</th><th>عدد الحصص</th><th>الملاحظات</th></tr></thead><tbody>'+rows
+'<tr class="plan-total"><td colspan="2" data-l="">'+P.totalLabel+'</td><td data-l="المجموع" class="plan-n">'+P.total+'</td><td data-l="">حصة</td></tr></tbody></table></div>'
+'<div class="plan-g"><b>ملاحظات:</b>'+li(P.general)+'</div>';}
function teacher(){app.innerHTML='<div class="wrap"><div class="sec-h reveal"><div><span class="kicker"><i></i>للمعلمة</span><h1>ركن المعلمة</h1></div><p>صفحات الدليل من الكتاب نفسه.</p></div><div class="grid g3">'+ART.teacher.map(function(t){var ps=[];for(var p=t[1];p<=t[2];p++)ps.push(p);return '<div class="card reveal"><h3>'+t[0]+'</h3><p class="pg">ص '+t[1]+(t[2]>t[1]?'–'+t[2]:'')+'</p><a href="#book/'+t[1]+'"><img loading="lazy" src="'+pimg(t[1]+(t[1]===108||t[1]===116||t[1]===120?2:0))+'" alt="'+t[0]+'" style="border-radius:10px;border:1px solid var(--line);max-height:260px;margin:0 auto"></a><div style="margin-top:8px">'+ps.map(function(p){return '<a class="chip" href="#book/'+p+'">'+p+'</a>'}).join("")+'</div></div>'}).join("")+'</div><div class="card reveal plan" id="plan" style="margin-top:18px">'+planHTML()+'</div></div>';reveal();}
function route(){var h=location.hash.slice(1)||"home",p=h.split("/");nav();$("#drawer").classList.remove("on");
 if(window.STOPSTUDIO)window.STOPSTUDIO();
 ({home:home,units:units,unit:function(){unit(+p[1])},lesson:function(){lesson(p[1])},studio:function(){studio(p[1])},activities:activities,glossary:glossary,book:function(){book(p[1])},teacher:teacher}[p[0]]||home)();
 window.scrollTo(0,0);}
window.addEventListener("hashchange",route);
window.addEventListener("scroll",function(){var d=document.documentElement,s=d.scrollTop/(d.scrollHeight-d.clientHeight||1);$("#prog").style.width=(s*100)+"%";},{passive:true});
$("#menuBtn").onclick=function(){$("#drawer").classList.toggle("on")};
$("#bigBtn").onclick=function(){document.body.classList.toggle("big");this.classList.toggle("on")};
$("#boardBtn").onclick=function(){document.body.classList.toggle("board");this.classList.toggle("on")};
$("#lb").onclick=function(){this.classList.remove("on")};
route();
})();
