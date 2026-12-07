#!/usr/bin/env python3
"""Builds the multi-page Mergen site into docs/ from shared partials."""
import os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "docs")
V = "7"

PAGES = [  # file, kz, ru
    ("index.html", "Басты", "Главная"),
    ("prices.html", "Бағалар", "Цены"),
    ("gift.html", "Сертификат", "Сертификат"),
    ("visit.html", "Байланыс", "Контакты"),
]
LOGO = '<img src="img/mark.webp" alt="Mergen" width="44" height="28">'
WA_SVG = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>'


def head(title, desc, extra=""):
    return f'''<!DOCTYPE html>
<html lang="kk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f1e7d4">
<link rel="icon" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/logo180.png">
<link rel="preload" href="fonts/ibm-plex-sans-cyrillic-ext-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/ibm-plex-sans-cyrillic-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts.css?v={V}">
<link rel="stylesheet" href="assets/site.css?v={V}">
{extra}</head>
<body>
'''


def nav(cur):
    links = "".join(
        f'<a href="{f}"{" class=\"on\"" if f == cur else ""} data-ru="{ru}">{kz}</a>'
        for f, kz, ru in PAGES)
    big = "".join(
        f'<a class="big" href="{f}"><span data-ru="{ru}">{kz}</span><small>0{i+1}</small></a>'
        for i, (f, kz, ru) in enumerate(PAGES))
    return f'''<nav class="nav"><div class="wrap in">
  <a class="logo" href="index.html">{LOGO}MERGEN</a>
  <div class="links">{links}</div>
  <div class="lang"><button data-l="kz">ҚАЗ</button><button data-l="ru">РУС</button></div>
  <a class="btn sm" href="prices.html#book" data-ru="Записаться">Жазылу</a>
  <button class="burger" aria-label="Мәзір"><i></i><i></i></button>
</div></nav>
<div class="mnav"><div>{big}</div>
  <div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div class="lang"><button data-l="kz">ҚАЗ</button><button data-l="ru">РУС</button></div><a class="btn" href="prices.html#book" data-ru="Записаться">Жазылу</a></div>
</div>
'''


def phead(n, kz, ru, lead_kz, lead_ru):
    return f'''<header class="phead"><div class="wrap">
  <div class="rule"></div>
  <h1 class="fit-box"><span class="fit" data-ru="{ru}">{kz}</span></h1>
  <p class="lead rv" data-ru="{lead_ru}">{lead_kz}</p>
</div></header>
'''


def band(kz, ru, bkz="Жазылу", bru="Записаться", href="prices.html#book"):
    return f'''<div class="wrap" style="margin-top:clamp(60px,8vw,110px)"><div class="band rv">
  <h2 class="disp" data-ru-html="{ru}">{kz}</h2>
  <a class="btn" href="{href}" data-ru="{bru} →">{bkz} →</a>
</div></div>
'''


def footer(scripts=""):
    cols = "".join(f'<a href="{f}" data-ru="{ru}">{kz}</a>' for f, kz, ru in PAGES)
    return f'''<footer><div class="wrap">
  <div class="cols">
    <div><img src="img/logo-gold.webp" alt="Mergen" width="120" height="96" style="width:120px;height:auto;margin-bottom:16px"><b>Mergen Archery</b><span data-ru="Клуб традиционной стрельбы из лука в Алматы.">Алматыдағы дәстүрлі садақ ату клубы.</span><br><br><span data-ru="Гоголя 176а · Яссауи 176">Гоголь 176а · Яссауи 176</span></div>
    <div><b data-ru="Страницы">Беттер</b>{cols}</div>
    <div><b data-ru="Связь">Байланыс</b><a data-wa="Сәлеметсіз бе! Сайттан жазып тұрмын.">WhatsApp</a><a href="https://www.instagram.com/mergen_club_/" target="_blank" rel="noopener">Instagram</a><a href="visit.html">2GIS</a></div>
    <div><b data-ru="Часы">Уақыт</b><span>10:00 – 23:00</span><br><span class="mono" style="font-size:11px" data-ru="Вт, Чт с 16:00 · Пт с 15:00">Сс, Бс 16:00-ден · Жм 15:00-ден</span></div>
  </div>
  <div class="fit-box"><span class="fit">MERGEN</span></div>
</div></footer>
<a class="fab" id="fab" target="_blank" rel="noopener" aria-label="WhatsApp">{WA_SVG}</a>
<script src="assets/site.js?v={V}"></script>
{scripts}</body>
</html>
'''


MARQ = '<div class="marq"><div></div></div>\n'

# ---------------------------------------------------------------- index
INDEX = head("Mergen Archery — дәстүрлі садақ ату, Алматы",
             "Mergen Archery — Алматыдағы дәстүрлі садақ ату клубы. 1 сағат — 2 500 ₸. Абонемент, Bala Mergen, туған күн, корпоратив, сыйлық сертификаты.",
             f'<link rel="modulepreload" href="vendor/three.module.min.js">\n<link rel="preload" href="3d/bow.glb" as="fetch" crossorigin>\n') + nav("index.html") + f'''
<section id="hero" class="hero3d" style="padding:0">
 <div class="stick">
  <div class="hwm fit-box"><span class="fit">MERGEN</span></div>
  <img class="fallback photo" src="img/t5.webp" alt="Mergen Archery залы">
  <canvas id="bowcv" aria-label="3D садақ"></canvas>
  <div class="loading mono" data-ru="Натягиваем тетиву…">Кірісті тартып жатырмыз…</div>
  <div class="hud"><div></div>
  <div class="wrap" style="width:100%">
   <div class="caps">
    <div class="cap on" data-a="-1" data-b=".16"><h1 class="t" data-ru-html="Возьми <span class='it'>лук</span> в руки.">Садақты <span class="it">қолға</span> ал.</h1><p data-ru="Mergen — клуб традиционной стрельбы из лука в Алматы. Инструктор, луки и стрелы уже ждут.">Mergen — Алматыдағы дәстүрлі садақ ату клубы. Нұсқаушы, садақ пен жебе дайын.</p></div>
    <div class="cap" data-a=".16" data-b=".5"><span class="t" data-ru-html="Вдох. <span class='it'>Натяни.</span>">Тыныс ал. <span class="it">Тарт.</span></span><p data-ru="Инструктор покажет стойку и хват за 10 минут.">Нұсқаушы тұру мен ұстауды 10 минутта көрсетеді.</p></div>
    <div class="cap" data-a=".5" data-b=".8"><span class="t" data-ru-html="<span class='it'>Отпусти.</span>"><span class="it">Жібер.</span></span><p data-ru="Самое громкое чувство — тишина перед выстрелом.">Ең күшті сезім — оқ алдындағы тыныштық.</p></div>
    <div class="cap" data-a=".8" data-b="2"><span class="t" data-ru-html="Точно <span class='it'>в центр.</span>">Дәл <span class="it">ортаға.</span></span><p data-ru="Первый час — 2 500 ₸. Лук, стрелы и инструктаж включены.">Алғашқы сағат — 2 500 ₸. Садақ, жебе және нұсқау бағаға кіреді.</p>
     <div class="btns"><a class="btn" href="prices.html#book" data-ru="Записаться">Жазылу</a><a class="btn ghost" href="#game" data-ru="Онлайн-тир">Онлайн тир</a></div></div>
   </div>
   <div class="foot mono"><div class="prog"><i></i></div><span class="hint" data-ru="Листайте ↓">Төмен айналдырыңыз ↓</span></div>
  </div></div>
 </div>
</section>
{MARQ}
<section><div class="wrap">
  <p class="lead big rv" data-ru-html="Пространство, где город замолкает на час: <span class='it'>лук, мишень и ваше дыхание.</span> Для новичков, пар, детей и команд.">Қала бір сағатқа тынатын орын: <span class="it">садақ, нысана және өз тынысыңыз.</span> Жаңадан бастаушыларға, жұптарға, балалар мен командаларға.</p>
  <nav class="idx">
   <a href="prices.html" class="rv"><span class="n mono">01</span><b data-ru="Цены и запись">Бағалар мен жазылу</b><span class="d" data-ru="От 2 500 ₸ в час. Онлайн-чек с суммой.">Сағатына 2 500 ₸-ден. Сомасы бар онлайн чек.</span><img src="img/t9.webp" alt=""><i class="ar">→</i></a>
   <a href="gift.html" class="rv"><span class="n mono">02</span><b data-ru="Сертификат">Сыйлық сертификаты</b><span class="d" data-ru="Подарок для того, у кого «всё есть».">«Бәрі бар» адамға сыйлық.</span><img src="img/t2.webp" alt=""><i class="ar">→</i></a>
   <a href="visit.html" class="rv"><span class="n mono">03</span><b data-ru="Как добраться">Қалай жетуге болады</b><span class="d" data-ru="Гоголя 176а и Яссауи 176. Часы и вопросы.">Гоголь 176а және Яссауи 176. Уақыт және сұрақтар.</span><img src="img/t1.webp" alt=""><i class="ar">→</i></a>
  </nav>
</div></section>


<section id="game" style="padding-top:0"><div class="wrap">
  <h2 class="disp h2 rv" data-ru-html="Онлайн-<span class='it'>тир</span>">Онлайн <span class="it">тир</span></h2>
  <p class="sub rv" data-ru="Лук сам качается вверх-вниз. Нажмите в момент, когда он смотрит в центр мишени. 3 стрелы.">Садақ жоғары-төмен тербеледі. Ол нысананың ортасына қараған сәтте басыңыз. 3 жебе.</p>
  <div class="g3 rv" id="g3">
    <canvas id="g3cv" aria-label="3D тир"></canvas>
    <div class="gh"><div class="sc"><div><b id="gs">0</b><small data-ru="очки">ұпай</small></div><div><b id="ga">3</b><small data-ru="стрелы">жебе</small></div><div><b id="gb">0</b><small data-ru="рекорд">рекорд</small></div></div>
      <button class="btn sm dark again" id="gagain" data-ru="Ещё раз">Тағы</button></div>
    <div class="msg" id="gmsg"></div>
  </div>
  <div class="gnote"><span data-ru="В зале всё по-настоящему — и ветра нет.">Залда бәрі шынайы — әрі жел жоқ.</span><a class="btn" href="prices.html#book" data-ru="Попробовать вживую →">Шын өмірде атып көру →</a></div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <h2 class="disp h2 rv" data-ru-html="Три шага до <span class='it'>первого выстрела</span>">Алғашқы оққа дейін <span class="it">үш қадам</span></h2>
  <div class="steps">
    <div class="step rv" style="background:var(--wine)"><b>01</b><div><h3 data-ru="Выберите время">Уақыт таңдаңыз</h3><p data-ru="Запись на сайте — заявка сразу приходит нам в WhatsApp.">Сайтта жазылыңыз — өтінім бірден WhatsApp-қа келеді.</p></div></div>
    <div class="step rv" style="background:var(--teal)"><b>02</b><div><h3 data-ru="10 минут инструктажа">10 минут нұсқау</h3><p data-ru="Стойка, натяжение, безопасность. Лук и стрелы — наши.">Тұру, тарту, қауіпсіздік. Садақ пен жебе — бізден.</p></div></div>
    <div class="step rv" style="background:var(--ink)"><b>03</b><div><h3 data-ru="Стреляйте">Атыңыз</h3><p data-ru="Свой темп и своя дорожка. А потом — турнир с друзьями.">Өз қарқыныңыз, өз жолағыңыз. Сосын — достармен турнир.</p></div></div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <div class="railhead"><div><h2 class="disp h2 rv" style="margin:0" data-ru-html="Для любого <span class='it'>повода</span>">Кез келген <span class="it">жағдайға</span></h2></div>
    <div class="railnav"><button id="pv" aria-label="←">←</button><button id="nx" aria-label="→">→</button></div></div>
  <div class="rail" id="rail">
    <div class="fm"><span class="pill mono">4 000 ₸</span><img class="photo" src="img/t2.webp" alt="" loading="lazy"><div><h3 data-ru="Свидание">Кездесу</h3><p data-ru="Час на двоих. Необычно и красиво.">Екеуге бір сағат. Ерекше әрі әдемі.</p></div></div>
    <div class="fm"><span class="pill mono" data-ru="от 2 500 ₸">2 500 ₸-ден</span><img class="photo" src="img/t3.webp" alt="" loading="lazy"><div><h3 data-ru="С друзьями">Достармен</h3><p data-ru="Турнир: кто ближе к центру?">Турнир: ортаға кім жақын?</p></div></div>
    <div class="fm"><span class="pill mono">6+</span><img class="photo" src="img/t10.webp" alt="" loading="lazy"><div><h3>Bala Mergen</h3><p data-ru="Концентрация и осанка через игру.">Ойын арқылы зейін мен дұрыс тұру.</p></div></div>
    <div class="fm"><span class="pill mono" data-ru="Праздник">Мереке</span><img class="photo" src="img/t4.webp" alt="" loading="lazy"><div><h3 data-ru="День рождения">Туған күн</h3><p data-ru="Праздник, который запомнят все гости.">Барлық қонақ есте сақтайтын мереке.</p></div></div>
    <div class="fm"><span class="pill mono" data-ru="Команда">Команда</span><img class="photo" src="img/t8.webp" alt="" loading="lazy"><div><h3>Корпоратив</h3><p data-ru="Тимбилдинг с турниром по стрельбе.">Садақ ату турнирі бар тимбилдинг.</p></div></div>
    <div class="fm"><span class="pill mono">15 000 ₸</span><img class="photo" src="img/t9.webp" alt="" loading="lazy"><div><h3 data-ru="Тренировки">Жаттығулар</h3><p data-ru="Абонемент и рост от занятия к занятию.">Абонемент және сабақтан сабаққа өсу.</p></div></div>
  </div>
</div></section>
''' + band("Ұмытылмас <span class='it'>тәжірибе</span>", "Незабываемый <span class='it'>опыт</span>") + footer(
    '<script type="importmap">{"imports":{"three":"./vendor/three.module.min.js"}}</script>\n<script type="module" src="assets/hero3d.js?v=' + V + '"></script>\n<script type="module" src="assets/game3d.js?v=' + V + '"></script>\n')

# ---------------------------------------------------------------- prices
PRICES = head("Бағалар мен жазылу — Mergen Archery", "Mergen Archery бағалары: 1 сағат 2 500 ₸, екеуге 4 000 ₸, абонемент 15 000 ₸. Онлайн жазылу.") + nav("prices.html") + phead(
    2, "БАҒАЛАР", "ЦЕНЫ", "Садақ, жебе және нұсқау бағаға кіреді. Тарифті таңдаңыз — төмендегі чек өзі есептейді.", "Лук, стрелы и инструктаж уже включены. Выберите тариф — чек ниже посчитает сам.") + MARQ + '''
<section style="padding-top:clamp(40px,6vw,70px)"><div class="wrap">
  <div class="tix" style="margin-top:0">
    <div class="tk rv"><div class="nm mono" data-ru="1 час">1 сағат</div><div class="pr">2 500<small> ₸</small></div><div class="cut"></div><p data-ru="Одна дорожка, свой темп, инструктор рядом.">Бір жолақ, өз қарқыныңыз, нұсқаушы қасыңызда.</p><button class="btn ghost pick" data-t="0" data-ru="Выбрать">Таңдау</button></div>
    <div class="tk hot rv"><div class="nm mono" data-ru="Вдвоём · 1 час">Екеуге · 1 сағат</div><div class="pr">4 000<small> ₸</small></div><div class="cut"></div><p data-ru="2 человека, 1 дорожка, 1 лук. Самое необычное свидание в Алматы.">2 адам, 1 жолақ, 1 садақ. Алматыдағы ең ерекше кездесу.</p><button class="btn pick" data-t="1" data-ru="Выбрать">Таңдау</button></div>
    <div class="tk rv"><div class="nm mono" data-ru="Абонемент">Абонемент</div><div class="pr">15 000<small> ₸</small></div><div class="cut"></div><p data-ru="8 посещений. Или 12 — за 20 000 ₸. Индивидуально и в группе.">8 рет келу. Немесе 12 рет — 20 000 ₸. Жеке және топтық.</p><button class="btn ghost pick" data-t="2" data-ru="Выбрать">Таңдау</button></div>
  </div>
  <p class="fine" data-ru="Сломанная стрела — 1 000 ₸. Детская группа Bala Mergen — уточняйте в WhatsApp.">Жебе сынса — 1 000 ₸ айыппұл. Bala Mergen балалар тобы — WhatsApp арқылы нақтылаңыз.</p>
</div></section>

<section id="book" style="padding-top:0"><div class="wrap bk">
  <div class="rv">
    <h2 class="disp h2" data-ru-html="Займите <span class='it'>дорожку</span>">Жолақты <span class="it">брондаңыз</span></h2>
    <p class="sub" data-ru="Заполните чек — сумма посчитается сама, а заявка придёт администратору в WhatsApp. Подтвердим за пару минут.">Чекті толтырыңыз — сома өзі есептеледі, өтінім әкімшіге WhatsApp-қа келеді. Бірнеше минутта растаймыз.</p>
    <div class="gal" style="grid-template-columns:1fr 1fr;grid-template-rows:240px;margin-top:30px"><img class="photo" src="img/bows.webp" alt="" style="grid-row:auto"><img class="photo" src="img/t7.webp" alt=""></div>
  </div>
  <div class="rcpt rv">
    <h3>MERGEN</h3>
    <div class="c">ARCHERY CLUB · АЛМАТЫ · <span id="today"></span></div>
    <div class="ln"></div>
    <label data-ru="Адрес">Мекенжай</label><div class="opts" id="br"></div>
    <label data-ru="Тариф">Тариф</label><div class="opts" id="tar"></div>
    <div id="hb"><label data-ru="Часы">Сағат</label><div class="opts" id="hrs"></div></div>
    <div id="pb"><label data-ru="Человек">Адам саны</label><div class="opts" id="ppl"></div></div>
    <label data-ru="Дата">Күні</label><input type="date" id="date">
    <label data-ru="Время">Уақыты</label><select id="time"></select>
    <label data-ru="Имя">Аты</label><input id="name" autocomplete="given-name">
    <div class="ln"></div>
    <div class="tot"><span id="l1"></span><span id="v1"></span></div>
    <div class="tot"><span data-ru="Инструктаж">Нұсқау</span><span data-ru="БЕСПЛАТНО">ТЕГІН</span></div>
    <div class="tot big"><span data-ru="ИТОГО">БАРЛЫҒЫ</span><span id="sum"></span></div>
    <a class="btn" id="go" target="_blank" rel="noopener" data-ru="Отправить в WhatsApp →">WhatsApp-қа жіберу →</a>
    <div class="bar"></div>
  </div>
</div></section>
''' + band("Сыйлыққа <span class='it'>не береміз?</span>", "Не знаете, <span class='it'>что подарить?</span>", "Сертификат", "Сертификат", "gift.html") + footer('''<script>
document.addEventListener("DOMContentLoaded",function(){
var T=[{kz:"1 сағат",ru:"1 час",p:2500,m:"h"},{kz:"Екеуге",ru:"Вдвоём",p:4000,m:"pair"},{kz:"Абонемент 8",ru:"Абонемент 8",p:15000,m:"fix"},{kz:"Абонемент 12",ru:"Абонемент 12",p:20000,m:"fix"}],P=[1,2,3,4,6,8,10];
var B=[{kz:"Гоголь 176а",ru:"Гоголя 176а"},{kz:"Яссауи 176",ru:"Яссауи 176"}];var st={t:0,h:0,n:0,b:0};
var ts=$("time");for(var h=10;h<=22;h++){var o=document.createElement("option");o.textContent=h+":00";ts.appendChild(o)}ts.value="19:00";
var d=new Date();$("today").textContent=d.toLocaleDateString("ru-RU");d.setDate(d.getDate()+1);$("date").value=d.toISOString().slice(0,10);
function opts(id,arr,k,lab){var b=$(id);b.innerHTML="";arr.forEach(function(v,i){var e=document.createElement("button");e.type="button";e.className=st[k]==i?"on":"";e.textContent=lab(v);e.onclick=function(){st[k]=i;render()};b.appendChild(e)})}
function render(){
 opts("br",B,"b",function(v){return v[L]});opts("tar",T,"t",function(v){return v[L]});opts("hrs",[1,2,3],"h",function(v){return v+(L=="kz"?" сағ":" ч")});opts("ppl",P,"n",function(v){return v});
 var t=T[st.t],fix=t.m=="fix",hh=st.h+1,n=P[st.n];$("hb").style.display=fix?"none":"";$("pb").style.display=fix?"none":"";
 var s=fix?t.p:t.m=="pair"?t.p*hh*Math.ceil(n/2):t.p*hh*n;
 $("l1").textContent=fix?t[L]:t[L]+" × "+hh+(L=="kz"?" сағ":" ч")+(t.m=="pair"?" × "+Math.ceil(n/2):" × "+n);$("v1").textContent=fmt(s);$("sum").textContent=fmt(s);
 $("go").href=wa("Сәлеметсіз бе! Сайттан жазылу:\\nМекенжай: "+B[st.b].kz+"\\nТариф: "+t.kz+(fix?"":"\\nСағат: "+hh+"\\nАдам саны: "+n)+"\\nКүні: "+$("date").value+" "+ts.value+"\\nАты: "+($("name").value||"—")+"\\nСомасы: "+fmt(s));
}
["name","date"].forEach(function(i){$(i).oninput=render});ts.onchange=render;
document.querySelectorAll(".pick").forEach(function(b){b.onclick=function(){st.t=+b.dataset.t;if(st.t==1)st.n=1;render();$("book").scrollIntoView({behavior:"smooth"})}});
if(location.hash=="#book")setTimeout(function(){$("book").scrollIntoView()},300);
document.addEventListener("lang",render);render();
});
</script>
''')

# ---------------------------------------------------------------- gift
GIFT = head("Сыйлық сертификаты — Mergen Archery", "Mergen Archery сыйлық сертификаты: 2 500 ₸-ден. Атын жазыңыз — сертификат көз алдыңызда жасалады.") + nav("gift.html") + phead(
    4, "СЫЙЛЫҚ", "ПОДАРОК", "«Бәрі бар» адамға Жаңа жылға ең жақсы сыйлық. Атын жазыңыз — сертификат көз алдыңызда жасалады.", "Лучший подарок на Новый год для того, у кого «всё есть». Впишите имя — сертификат соберётся на глазах.") + '''
<section style="padding-top:clamp(40px,6vw,70px)"><div class="wrap cert">
  <div class="rv">
    <div class="fld"><label class="mono" data-ru="Кому">Кімге</label><input id="cTo" maxlength="22" placeholder="Алушының аты" data-ph-ru="Имя получателя" autocomplete="off"></div>
    <div class="fld"><label class="mono" data-ru="Номинал">Номинал</label><div class="chips" id="cSum"></div></div>
    <div class="fld"><label class="mono" data-ru="От кого">Кімнен</label><input id="cFrom" maxlength="22" placeholder="Сіздің атыңыз" data-ph-ru="Ваше имя" autocomplete="off"></div>
    <a class="btn" id="cGo" target="_blank" rel="noopener" style="margin-top:26px" data-ru="Заказать сертификат →">Сертификатқа тапсырыс →</a>
  </div>
  <div class="card rv">
    <svg class="r" viewBox="0 0 200 200"><g fill="none" stroke="#f0c56d" stroke-width="10"><circle cx="100" cy="100" r="90"/><circle cx="100" cy="100" r="62"/><circle cx="100" cy="100" r="34"/></g><circle cx="100" cy="100" r="10" fill="#f0c56d"/></svg>
    <div class="t"><div><div class="lbl mono" data-ru="Подарочный сертификат">Сыйлық сертификаты</div><div class="lg2">MERGEN ARCHERY</div></div><div class="sm" id="pS"></div></div>
    <div><div class="lbl mono" data-ru="Для">Кімге</div><div class="to" id="pT"></div></div>
    <div class="fr" id="pF"></div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <div class="steps" style="margin-top:20px">
    <div class="step rv" style="background:var(--wine)"><b>01</b><div><h3 data-ru="Соберите">Жинаңыз</h3><p data-ru="Имя, номинал и от кого — прямо на этой странице.">Аты, номинал және кімнен — осы бетте.</p></div></div>
    <div class="step rv" style="background:var(--teal)"><b>02</b><div><h3 data-ru="Оплатите">Төлеңіз</h3><p data-ru="Заявка уходит в WhatsApp, оплата через Kaspi.">Өтінім WhatsApp-қа келеді, төлем Kaspi арқылы.</p></div></div>
    <div class="step rv" style="background:var(--ink)"><b>03</b><div><h3 data-ru="Подарите">Сыйлаңыз</h3><p data-ru="Пришлём красивый сертификат — электронный или печатный.">Әдемі сертификат жібереміз — электронды не басылған.</p></div></div>
  </div>
</div></section>
''' + footer('''<script>
document.addEventListener("DOMContentLoaded",function(){
var CS=[2500,4000,15000,20000],c=1;
function render(){
 var cb=$("cSum");cb.innerHTML="";CS.forEach(function(v,i){var e=document.createElement("button");e.type="button";e.className=c==i?"on":"";e.textContent=fmt(v);e.onclick=function(){c=i;render()};cb.appendChild(e)});
 var to=$("cTo").value.trim(),fr=$("cFrom").value.trim();
 var pT=$("pT");pT.textContent=to||(L=="kz"?"Аты-жөні":"Имя");pT.classList.toggle("empty",!to);
 $("pS").textContent=fmt(CS[c]);$("pF").textContent=fr?(L=="kz"?fr+" атынан · Алматы":"от "+fr+" · Алматы"):"Алматы";
 $("cGo").href=wa("Сәлеметсіз бе! Сыйлық сертификатын алғым келеді:\\nКімге: "+(to||"—")+"\\nНоминал: "+fmt(CS[c])+"\\nКімнен: "+(fr||"—"));
}
["cTo","cFrom"].forEach(function(i){$(i).oninput=render});
document.addEventListener("lang",render);render();
});
</script>
''')

# ---------------------------------------------------------------- visit
VISIT = head("Байланыс — Mergen Archery", "Mergen Archery мекенжайлары: Алматы, Гоголь 176а және Яссауи 176. Жұмыс уақыты, жиі сұрақтар.") + nav("visit.html") + phead(
    5, "БАЙЛАНЫС", "КОНТАКТЫ", "Бізде екі мекенжай бар: Гоголь 176а және Яссауи 176. Келмес бұрын WhatsApp-қа жазсаңыз, жолақты дайындап қоямыз.", "У нас два адреса: Гоголя 176а и Яссауи 176. Напишите в WhatsApp перед визитом — подготовим дорожку.") + '''
<section style="padding-top:clamp(40px,6vw,70px)"><div class="wrap visit">
  <img class="photo rv" src="img/t1.webp" alt="Mergen Archery кіреберісі">
  <div class="vbox rv">
    <h3 data-ru="Два адреса. Ждём вас.">Екі мекенжай. Сізді күтеміз.</h3>
    <div class="addr">
      <a href="https://2gis.kz/almaty/search/%D0%93%D0%BE%D0%B3%D0%BE%D0%BB%D1%8F%20176%D0%B0" target="_blank" rel="noopener"><h3 data-ru="Гоголя, 176а">Гоголь, 176а</h3><small class="mono" data-ru="Открыть в 2GIS →">2GIS-те ашу →</small></a>
      <a href="https://2gis.kz/almaty/search/%D0%AF%D1%81%D1%81%D0%B0%D1%83%D0%B8%20176" target="_blank" rel="noopener"><h3>Яссауи, 176</h3><small class="mono" data-ru="Открыть в 2GIS →">2GIS-те ашу →</small></a>
    </div>
    <div class="hrs" style="margin:22px 0">
      <div data-days="1,3,6,0"><span data-ru="Пн, Ср, Сб, Вс">Дс, Ср, Сн, Жс</span><b>10:00 – 23:00</b></div>
      <div data-days="2,4"><span data-ru="Вт, Чт">Сс, Бс</span><b>16:00 – 23:00</b></div>
      <div data-days="5"><span data-ru="Пт">Жм</span><b>15:00 – 23:00</b></div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn" style="background:#e8c35a;color:var(--ink)" data-wa="Сәлеметсіз бе! Сайттан жазып тұрмын.">WhatsApp</a><a class="btn ghost" style="color:#fff;box-shadow:inset 0 0 0 1.5px #fff" href="https://www.instagram.com/mergen_club_/" target="_blank" rel="noopener">Instagram</a></div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <h2 class="disp h2 rv" data-ru-html="Внутри <span class='it'>клуба</span>">Клуб <span class="it">ішінде</span></h2>
  <div class="gal"><img class="photo rv" src="img/t5.webp" alt="" loading="lazy"><img class="photo rv" src="img/t0.webp" alt="" loading="lazy"><img class="photo rv" src="img/t11.webp" alt="" loading="lazy"><img class="photo rv" src="img/t9.webp" alt="" loading="lazy"><img class="photo rv" src="img/t3.webp" alt="" loading="lazy"></div>
</div></section>

<section style="padding-top:0"><div class="wrap faq">
  <h2 class="disp h2 rv" style="margin-bottom:36px" data-ru-html="Частые <span class='it'>вопросы</span>">Жиі <span class="it">сұрақтар</span></h2>
  <details><summary data-ru="Я ни разу не стрелял — получится?">Бұрын атып көрмедім — шыға ма?</summary><p data-ru="Да. Инструктор покажет стойку и натяжение, первый выстрел — через 10 минут.">Иә. Нұсқаушы тұру мен тартуды көрсетеді, алғашқы оқ — 10 минутта.</p></details>
  <details><summary data-ru="С какого возраста можно?">Неше жастан болады?</summary><p data-ru="Для детей есть Bala Mergen — детские луки и спокойный темп.">Балаларға Bala Mergen бар — балалар садағы және байсалды қарқын.</p></details>
  <details><summary data-ru="Нужно ли своё снаряжение?">Өз жабдығым керек пе?</summary><p data-ru="Нет, луки и стрелы выдаём. Приходите в удобной одежде.">Жоқ, садақ пен жебені береміз. Ыңғайлы киіммен келіңіз.</p></details>
  <details><summary data-ru="Можно закрыть зал на праздник?">Мерекеге залды жабуға бола ма?</summary><p data-ru="Да — для дня рождения или корпоратива. Напишите в WhatsApp, подберём время.">Иә — туған күнге не корпоративке. WhatsApp-қа жазыңыз, уақыт таңдаймыз.</p></details>
  <details><summary data-ru="Что если сломаю стрелу?">Жебені сындырып алсам ше?</summary><p data-ru="Бывает. Сломанная стрела — 1 000 ₸.">Болады. Сынған жебе — 1 000 ₸.</p></details>
</div></section>
''' + band("Келіңіз, <span class='it'>атып көріңіз.</span>", "Приходите <span class='it'>пострелять.</span>") + footer()

for name, html in [("index.html", INDEX), ("prices.html", PRICES), ("gift.html", GIFT), ("visit.html", VISIT)]:
    open(os.path.join(D, name), "w").write(html)
print("built")
