var WA="77004312008";
var L=(function(){try{return localStorage.getItem("ml")||"kz"}catch(e){return"kz"}})();
function $(i){return document.getElementById(i)}
function fmt(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")+" ₸"}
function wa(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
var I18N=[];
function fitAll(){document.querySelectorAll(".fit").forEach(function(el){var box=el.parentNode;el.style.fontSize="100px";var w=el.getBoundingClientRect().width;if(!w)return;el.style.fontSize=(100*box.clientWidth/w*.995)+"px"})}
var MQ={kz:["1 сағат — 2 500 ₸","Екеуге — 4 000 ₸","Абонемент — 15 000 ₸","Bala Mergen","Туған күн","Корпоратив","Гоголь 176","Сыйлық сертификаты"],ru:["1 час — 2 500 ₸","Вдвоём — 4 000 ₸","Абонемент — 15 000 ₸","Bala Mergen","Дни рождения","Корпоративы","Гоголя 176","Подарочные сертификаты"]};
function setLang(l){L=l;try{localStorage.setItem("ml",l)}catch(e){}
 document.documentElement.lang=l=="kz"?"kk":"ru";
 I18N.forEach(function(e){e.innerHTML=l=="kz"?e.dataset.kz:(e.dataset.ruHtml||e.dataset.ru)});
 document.querySelectorAll("[data-ph-ru]").forEach(function(e){if(!e.dataset.phKz)e.dataset.phKz=e.placeholder;e.placeholder=l=="kz"?e.dataset.phKz:e.dataset.phRu});
 document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)});
 var m=document.querySelector(".marq div");if(m){var s=MQ[l].map(function(x){return"<span>"+x+"</span><i>✦</i>"}).join("");m.innerHTML=s+s}
 fitAll();document.dispatchEvent(new CustomEvent("lang"));}
document.addEventListener("DOMContentLoaded",function(){
 I18N=[].slice.call(document.querySelectorAll("[data-ru],[data-ru-html]"));I18N.forEach(function(e){e.dataset.kz=e.innerHTML});
 document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
 var nav=document.querySelector(".nav");function sc(){nav.classList.toggle("solid",scrollY>30)}addEventListener("scroll",sc,{passive:true});sc();
 var bg=document.querySelector(".burger");if(bg)bg.onclick=function(){document.body.classList.toggle("menu-open")};
 document.querySelectorAll(".mnav a").forEach(function(a){a.addEventListener("click",function(){document.body.classList.remove("menu-open")})});
 var fab=$("fab");if(fab)fab.href=wa("Сәлеметсіз бе! Сайттан жазып тұрмын.");
 document.querySelectorAll("[data-wa]").forEach(function(a){a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
 var r=$("rail");if(r){$("pv").onclick=function(){r.scrollBy({left:-340,behavior:"smooth"})};$("nx").onclick=function(){r.scrollBy({left:340,behavior:"smooth"})}}
 var d=new Date().getDay();document.querySelectorAll(".hrs [data-days]").forEach(function(e){if(e.dataset.days.split(",").indexOf(""+d)>-1)e.classList.add("today")});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1});
 document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
 setLang(L);
 if(document.fonts)document.fonts.ready.then(fitAll);
 var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(fitAll,80)});
});
