
(function(){
function el(h){var d=document.createElement("div");d.innerHTML=h;return d.firstElementChild}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function card(t,p,sub){return el('<div class="card reveal in"><span class="unum" style="--c:var(--cer)">ص '+p+'</span><h3 style="margin-top:8px">'+t+'</h3><p class="hint">'+sub+'</p><div class="body"></div><div class="cta"><span class="stars"></span><button class="tbtn again">↻ من جديد</button></div></div>')}
function match(root,t,p,pairs){var c=card(t,p,"اختر بطاقة من اليمين ثم ما يطابقها من اليسار.");root.appendChild(c);
 function run(){var b=c.querySelector(".body"),done=0,sel=null;b.innerHTML='<div class="match"><div class="L" style="display:grid;gap:8px"></div><div class="R" style="display:grid;gap:8px"></div></div>';
  shuf(pairs).forEach(function(pr,i){var x=el('<button class="mi">'+pr[0]+'</button>');x.dataset.k=pairs.indexOf(pr);x.onclick=function(){if(x.classList.contains("ok"))return;[].forEach.call(b.querySelectorAll(".L .mi"),function(y){y.classList.remove("sel")});x.classList.add("sel");sel=x};b.querySelector(".L").appendChild(x)});
  shuf(pairs).forEach(function(pr){var y=el('<button class="mi" style="font-weight:500">'+pr[1]+'</button>');y.dataset.k=pairs.indexOf(pr);y.onclick=function(){if(!sel||y.classList.contains("ok"))return;if(sel.dataset.k===y.dataset.k){sel.classList.remove("sel");sel.classList.add("ok");y.classList.add("ok");sel=null;done++;c.querySelector(".stars").textContent="★".repeat(done)+(done===pairs.length?" أحسنت!":"")}else{y.classList.add("bad");setTimeout(function(){y.classList.remove("bad")},400)}};b.querySelector(".R").appendChild(y)});
  c.querySelector(".stars").textContent=""}
 c.querySelector(".again").onclick=run;run()}
function sort(root,t,p,bins,items){var c=card(t,p,"اختر البطاقة ثم اضغط على المجموعة المناسبة.");root.appendChild(c);
 function run(){var b=c.querySelector(".body"),sel=null,done=0;b.innerHTML='<div class="seg pool" style="margin-bottom:10px"></div><div class="bins">'+bins.map(function(x,i){return '<div class="bin" data-i="'+i+'"><h4>'+x+'</h4></div>'}).join("")+'</div>';
  shuf(items).forEach(function(it){var x=el('<button class="mi" style="min-height:0">'+it[0]+'</button>');x.dataset.i=it[1];x.onclick=function(){[].forEach.call(b.querySelectorAll(".pool .mi"),function(y){y.classList.remove("sel")});x.classList.add("sel");sel=x};b.querySelector(".pool").appendChild(x)});
  [].forEach.call(b.querySelectorAll(".bin"),function(bn){bn.onclick=function(){if(!sel)return;if(sel.dataset.i===bn.dataset.i){sel.classList.remove("sel");sel.classList.add("ok");sel.onclick=null;bn.appendChild(sel);sel=null;done++;c.querySelector(".stars").textContent="★ "+done+" / "+items.length+(done===items.length?" ممتاز!":"")}else{sel.classList.add("bad");var s=sel;setTimeout(function(){s.classList.remove("bad")},400)}}});c.querySelector(".stars").textContent=""}
 c.querySelector(".again").onclick=run;run()}
function order(root,t,p,steps){var c=card(t,p,"اضغط على المراحل بالترتيب الصحيح.");root.appendChild(c);
 function run(){var b=c.querySelector(".body"),k=0;b.innerHTML='<ol class="done" style="margin:0 0 8px"></ol><div class="seg pool"></div>';
  shuf(steps).forEach(function(s){var x=el('<button class="mi" style="min-height:0">'+s+'</button>');x.onclick=function(){if(s===steps[k]){x.remove();b.querySelector(".done").appendChild(el('<li><b>'+s+'</b></li>'));k++;c.querySelector(".stars").textContent="★".repeat(k)+(k===steps.length?" رائع!":"")}else{x.classList.add("bad");setTimeout(function(){x.classList.remove("bad")},400)}};b.querySelector(".pool").appendChild(x)});c.querySelector(".stars").textContent=""}
 c.querySelector(".again").onclick=run;run()}
function mixer(root){var c=card("تحدي الدائرة اللونية: امزج لونين أساسيين",86,"أي لون ثانوي ينتج من مزج اللونين؟");root.appendChild(c);var R=[["الأحمر","#E52421"],["الأصفر","#FFE500"],["الأزرق","#2165B0"]],S={"01":["برتقالي","#F39200"],"12":["أخضر","#3AA935"],"02":["بنفسجي","#6A2C91"]},score=0,round=0;
 function run(){score=0;round=0;next()}
 function next(){var b=c.querySelector(".body");if(round===6){b.innerHTML='<p class="out">أنهيت 6 جولات!</p>';return}var pr=shuf([0,1,2]).slice(0,2).sort(),key=pr.join(""),ans=S[key];
  b.innerHTML='<div style="display:flex;align-items:center;gap:10px;justify-content:center;margin:8px 0"><div class="sw" style="background:'+R[pr[0]][1]+';max-width:90px">'+R[pr[0]][0]+'</div><b style="font-size:1.6rem">+</b><div class="sw" style="background:'+R[pr[1]][1]+';max-width:90px">'+R[pr[1]][0]+'</div><b style="font-size:1.6rem">=</b><b style="font-size:1.6rem">؟</b></div><div class="swatches opts"></div>';
  shuf(["01","12","02"]).forEach(function(k){var o=el('<div class="sw" style="background:'+S[k][1]+'">'+S[k][0]+'</div>');o.onclick=function(){if(k===key){score++;round++;c.querySelector(".stars").textContent="★ "+score;setTimeout(next,450);o.textContent="✓"}else{o.classList.add("bad")}};b.querySelector(".opts").appendChild(o)})}
 c.querySelector(".again").onclick=run;run()}
function rhythmSpot(root){var c=card("اكتشف نوع الإيقاع والاتزان",55,"انظر إلى التكوين واختر اسمه.");root.appendChild(c);var T=[["منتظم","reg"],["غير منتظم","irr"],["حر","free"],["حركي","kin"],["اتزان محوري","ax"],["اتزان مركزي","ce"]],score=0;
 function draw(cv,t){var x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,300,200);x.fillStyle="#0F172A";var i,j;
  if(t==="reg")for(i=0;i<10;i++)for(j=0;j<6;j++)if((i+j)%2===0)x.fillRect(i*30,j*33,30,33);
  if(t==="irr")for(i=0;i<8;i++){var h=20+((i*37)%7)*22;x.fillRect(20+i*34,190-h,22,h)}
  if(t==="free")for(i=0;i<26;i++){x.beginPath();x.arc(Math.random()*300,Math.random()*200,4+Math.random()*16,0,7);x.fill()}
  if(t==="kin")for(i=0;i<36;i++){var a=i*0.35,r=6+i*2.4;x.save();x.translate(150+Math.cos(a)*r,100+Math.sin(a)*r);x.rotate(a);x.fillRect(-2,-8,4+i/6,16);x.restore()}
  if(t==="ax"){x.fillStyle="#E11D74";[[60,60,40],[90,140,26]].forEach(function(s){x.beginPath();x.arc(s[0],s[1],s[2],0,7);x.arc(300-s[0],s[1],s[2],0,7);x.fill()});x.strokeStyle="#999";x.setLineDash([5,5]);x.beginPath();x.moveTo(150,0);x.lineTo(150,200);x.stroke();x.setLineDash([])}
  if(t==="ce"){x.fillStyle="#2563EB";for(i=0;i<8;i++){var b=i*Math.PI/4;x.beginPath();x.arc(150+Math.cos(b)*70,100+Math.sin(b)*70,14,0,7);x.fill()}x.beginPath();x.arc(150,100,24,0,7);x.fill()}}
 function next(){var b=c.querySelector(".body"),q=T[Math.floor(Math.random()*T.length)];b.innerHTML='<canvas width="300" height="200" style="max-width:300px;margin:0 auto;border:1px solid var(--line)"></canvas><div class="seg opts" style="justify-content:center;margin-top:8px"></div>';draw(b.querySelector("canvas"),q[1]);
  T.forEach(function(o){var bt=el('<button class="mi" style="min-height:0">'+o[0]+'</button>');bt.onclick=function(){if(o===q){score++;c.querySelector(".stars").textContent="★ "+score;bt.classList.add("ok");setTimeout(next,500)}else{bt.classList.add("bad");setTimeout(function(){bt.classList.remove("bad")},400)}};b.querySelector(".opts").appendChild(bt)})}
 c.querySelector(".again").onclick=function(){score=0;c.querySelector(".stars").textContent="";next()};next()}
window.ACTS=function(root){
 match(root,"مطابقة خواص اللون",85,[["اسم اللون HUE","الطريقة التي يظهر بها اللون مثل: أحمر، أزرق، أصفر"],["قيمة اللون VALUE","مقدار قرب اللون من الأبيض أو الأسود"],["شدة اللون INTENSITY","درجة نقاء اللون ووضوحه، أو مدى سطوعه أو بهتانه"],["الألوان المحايدة","الأبيض والأسود والدرجات الرمادية"],["الألوان المتكاملة","ألوان متقابلة تماماً في عجلة الألوان"]]);
 sort(root,"تصنيف عناصر وأسس التصميم",46,["عناصر التصميم (الجوانب المادية)","أسس التصميم (الجوانب الحسية)"],[["الخط",0],["المساحة",0],["الشكل",0],["الملمس",0],["اللون",0],["الوحدة والترابط",1],["الإيقاع",1],["الاتزان",1]]);
 order(root,"مراحل التحوير بالترتيب (ورقة السّدر)",73,["الملاحظة","التبسيط","التحوير","المعالجة الزخرفية","الإخراج النهائي"]);
 mixer(root);rhythmSpot(root);
 sort(root,"الألوان الدافئة والباردة",87,["الألوان الدافئة","الألوان الباردة"],[["الأحمر",0],["البرتقالي",0],["الأصفر",0],["الأزرق",1],["الأخضر",1],["البنفسجي",1]]);
 match(root,"أنواع الخطوط",47,[["الخطوط المستقيمة","الأفقي - الرأسي - المائل"],["الخطوط غير المستقيمة","المنحني - المقوس - الانسيابي"],["الخطوط المركبة","المنكسر - المتعرج - الحلزوني أو المموج"]]);
};
})();
