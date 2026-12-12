(function(){
var R=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var s=document.createElement("div");s.id="scene";s.setAttribute("aria-hidden","true");
s.innerHTML='<img class="amb a-towers" src="assets/scene/towers.png" alt=""><img class="amb a-mosque" src="assets/scene/mosque.png" alt=""><img class="amb a-jacc" src="assets/scene/jacc.png" alt=""><div class="wave w1"></div><div class="wave w2"></div><img class="dhow" src="assets/scene/dhow.png" alt="">';
document.body.appendChild(s);
var f=document.querySelector("footer");if(f&&!f.querySelector(".horizon")){var h=document.createElement("div");h.className="horizon";h.setAttribute("aria-hidden","true");h.innerHTML='<img class="hz-t" src="assets/scene/towers.png" alt=""><img class="hz-j" src="assets/scene/jacc.png" alt=""><img class="hz-m" src="assets/scene/mosque.png" alt=""><img class="hz-d" src="assets/scene/dhow.png" alt=""><div class="hz-w"></div>';f.insertBefore(h,f.firstChild)}
var q=function(c){return s.querySelector(c)},T=q(".a-towers"),M=q(".a-mosque"),J=q(".a-jacc"),D=q(".dhow"),W1=q(".w1"),W2=q(".w2");
var y=0,ty=0,t0=performance.now();
function frame(now){var t=(now-t0)/1000;ty+=(window.scrollY-ty)*(R?1:.12);y=ty;
 var d=document.documentElement,max=Math.max(1,d.scrollHeight-innerHeight),p=Math.min(1,Math.max(0,y/max)),vw=innerWidth,vh=innerHeight,mob=vw<760;
 var hero=document.querySelector(".hero-scene");
 if(hero){var hs=hero.children,cl=function(v,m){return Math.max(-m,Math.min(m,v))};hs[0].style.transform="translate3d("+cl(y*.012,8).toFixed(2)+"px,0,0)";hs[1].style.transform="translate3d("+cl(-y*.015,12).toFixed(2)+"px,0,0)";hs[2].style.transform="translate3d("+cl(y*.012,10).toFixed(2)+"px,0,0)";hs[3].style.backgroundPosition=(-y*.6+(R?0:t*18))+"px bottom, "+(y*.4-(R?0:t*10))+"px bottom"}
 var after=Math.min(1,Math.max(0,(y-vh*.55)/(vh*.5))),endf=Math.min(1,Math.max(0,(p-.86)/.12)),amb=after*(1-endf);
 T.style.opacity=(amb*.2).toFixed(3);T.style.transform="translate3d(0,"+(-(p*120))+"px,0)";
 M.style.opacity=(amb*.17).toFixed(3);M.style.transform="translate3d(0,"+(Math.sin(p*Math.PI)*-60)+"px,0)";
 J.style.opacity=(amb*.15).toFixed(3);J.style.transform="translate3d(0,"+(60-p*140)+"px,0)";
 var dw=D.offsetWidth||110,x=(1-p)*(vw+dw)-dw,bob=R?0:Math.sin(t*1.6);
 D.style.transform="translate3d("+x.toFixed(1)+"px,"+(bob*3).toFixed(1)+"px,0) rotate("+(bob*2.5).toFixed(2)+"deg)";
 var fo=Math.min(1,Math.max(0,(window.scrollY-180)/200));W1.style.opacity=(fo*.55).toFixed(3);W2.style.opacity=(fo*.8).toFixed(3);D.style.opacity=fo.toFixed(3);var sh=R?0:t*24;W1.style.backgroundPositionX=(-y*.5-sh)+"px";W2.style.backgroundPositionX=(y*.35+sh*.7)+"px";
 if(!R||Math.abs(window.scrollY-ty)>.5)requestAnimationFrame(frame);else setTimeout(function(){requestAnimationFrame(frame)},200);}
requestAnimationFrame(frame);
})();