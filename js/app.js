(function(){
"use strict";
/* ===== menu data: edit prices and descriptions here ===== */
var PIZZAS=[
 {n:"Chicken Tikka",d:"Fajita Chicken, Sauce, Onion, Tomato & Cheese",p:[400,750,1050],f:{c:["#b4501f","#d27a38"],on:1,tom:1}},
 {n:"Chicken Fajita",d:"Tikka Chicken, Sauce, Onion, Capsicum & Cheese",p:[400,750,1050],f:{c:["#d9a35c","#c78a45"],on:1,cap:1}},
 {n:"Malai Boti",d:"Malai Chicken, Sauce, Onion, Olives & Cheese",p:[500,950,1250],f:{c:["#f3dcae","#e4c488"],on:1,ol:1}},
 {n:"Peri Peri",d:"Peri Peri Chicken, Sauce, Onion, Tomato, Capsicum & Cheese",p:[500,950,1250],f:{c:["#c2401a","#de6a2c"],on:1,tom:1,cap:1}},
 {n:"Shahi",d:"Shahi Chicken, Shahi Sauce, Onion, Capsicum, Jalapeno & Cheese",p:[500,950,1250],f:{c:["#ecc77a","#d9a94d"],on:1,cap:1,jal:1}},
 {n:"BBQ Special",d:"BBQ Sauce, Smoked Chicken, Onion, Capsicum, Jalapeno & Cheese",p:[500,950,1250],f:{c:["#6e3a1c","#8d5128"],on:1,cap:1,jal:1,drz:1}},
 {n:"Supreme",d:"Special Chicken, Sauce, Onion, Tomato, Olives & Cheese",p:[500,950,1250],f:{c:["#c98642","#b46c2e"],on:1,tom:1,ol:1}},
 {n:"Cheese Lover",d:"Special Chicken, Shahi Sauce & Extra Cheese",p:[500,950,1250],f:{c:["#d9a35c","#c78a45"],n:10,ch:1}},
 {n:"Veg. Lover",d:"Special Chicken, Shahi Sauce, Onion, Capsicum, Tomato & Extra Cheese",p:[500,950,1250],f:{c:["#d9a35c","#c78a45"],n:10,on:1,cap:1,tom:1,ch:1}},
 {n:"Crown Crust",d:"Special Chicken & Sauce, Kabab, Onion, Tomato, Capsicum, Olives, Jalapeno & Cheese",p:[null,1050,1350],f:{c:["#c98642","#b46c2e"],on:1,tom:1,cap:1,ol:1,jal:1,kab:1,crown:1,drz:1}},
 {n:"Bihari Kabab",d:"Bihari Chicken, Sauce, Kabab, Onion, Capsicum, Jalapeno & Cheese",p:[null,1050,1350],f:{c:["#9b4a1f","#bd6a30"],on:1,cap:1,jal:1,kab:1}},
 {n:"Crustio Special",d:"Special Chicken, Sauce, Onion, Tomato, Capsicum, Olives, Jalapeno & Cheese",p:[null,1050,1350],f:{c:["#c98642","#b46c2e"],on:1,tom:1,cap:1,ol:1,jal:1,drz:1}},
 {n:"Extreme Special",d:"Double Layer Special Chicken & Sauce, Onion, Tomato, Capsicum, Olives, Jalapeno & Cheese",p:[null,1450,1900],f:{c:["#c98642","#b46c2e"],k:1.6,on:1,tom:1,cap:1,ol:1,jal:1}},
 {n:"Peri Peri Extreme",d:"Double Layer Special Chicken, Peri Peri Sauce, Onion, Tomato, Capsicum, Olives & Cheese",p:[null,1450,1900],f:{c:["#c2401a","#de6a2c"],k:1.6,on:1,tom:1,cap:1,ol:1}},
 {n:"Kabab Crust",d:"Double Layer Special Chicken, Sauce, Kabab, Onion, Capsicum, Jalapeno & Cheese",p:[null,1450,1900],f:{c:["#b46c2e","#9b4a1f"],k:1.6,on:1,cap:1,jal:1,kab:1,drz:1}}
];
var BURGERS=[
 ["Double Decker","Double Crispy Chicken Boneless Thai, Cheese Slice, Lettuce, Sauce",500],
 ["Tower Burger","Crispy Chicken Boneless Thai, Chicken Patty, Cheese Slice, Lettuce, Sauce",450],
 ["Zinger Burger","Crispy Chicken Boneless Thai, Lettuce, Sauce",350],
 ["Crustio Special Burger","Special Chicken, Shahi Sauce, Cheese, Olives, Capsicum, Onion",300],
 ["Junior Zinger","Junior Crispy Chicken Boneless Thai, Lettuce, Sauce",300],
 ["Chicken Patty Burger","Chicken Patty, Lettuce, Sauce",250]
];
var PASTA=[["Crispy Pasta","Macaroni, Crispy Chicken, Special Sauce, Olives, Capsicum & Cheese",400,600],["Special Pasta","Macaroni, Special Chicken, Special Sauce, Olives, Capsicum & Cheese",450,650]];
var SANDS=[["Signature Sandwich","Special Chicken, Shahi Sauce, Capsicum, Onion",650],["Mexican Sandwich","Malai Chicken, Shahi Sauce, Onion, Olives, Capsicum & Cheese",700]];
var APPS=[["French Fries","",200,300],["Loaded Fries","",400,600],["Nuggets","6 pcs",250],["Crispy Wings","6 pcs",300],["Oven Baked Wings","6 pcs",350],["Tortilla Wrap","12 inch",400]];
var DEALS=[
 {g:"Wow Deals",items:[["1 Small Pizza with 1 Drink",["1 small pizza","1 drink"],450],["1 Medium Pizza with 2 Drinks",["1 medium pizza","2 drinks"],850],["1 Large Pizza with 1 Ltr Drink",["1 large pizza","1 litre drink"],1150]]},
 {g:"Double Trouble",items:[["2 Small Pizzas",["2 small pizzas"],750],["2 Medium Pizzas",["2 medium pizzas"],1400],["2 Large Pizzas",["2 large pizzas"],2000]]},
 {g:"Crustio Deals",note:"Available flavours in deals: Chicken Tikka & Chicken Fajita.",items:[["Crustio Deal 1",["1 zinger burger","1 × 300 ml drink"],400],["Crustio Deal 2",["1 small pizza","1 zinger burger","2 × 300 ml drinks"],850],["Crustio Deal 3",["2 junior burgers","1 medium pizza","1 litre drink"],1350]]},
 {g:"Family Deals",items:[["Family Deal 1",["1 large pizza","1 medium pizza","1 small pizza","1.5 litre drink"],2250],["Family Deal 2",["1 large pizza","4 junior burgers","1.5 litre drink"],2250]]},
 {g:"Birthday Deal",items:[["Birthday Deal",["2 large pizzas","6 junior burgers","1 pound cake","2 × 1.5 litre drinks","Free decor"],5000]]}
];
var BRANCHES=[
 {no:"1",name:"Near Sabzi Mandi, Samejabad, Multan",tel:"0308-7383000",wa:"923087383000",map:"https://www.google.com/maps/search/?api=1&query=Near+Sabzi+Mandi+Samejabad+Multan"},
 {no:"2",name:"Opposite Total Pump, Near Bahawalpur Bypass Chowk, Multan",tel:"0309-7383000",wa:"923097383000",map:"https://www.google.com/maps/search/?api=1&query=Total+Pump+Bahawalpur+Bypass+Chowk+Multan"}
];
var SOCIAL=[["Facebook","https://www.facebook.com/crustioofficial"],["Instagram","https://www.instagram.com/crustioofficial"],["TikTok","https://www.tiktok.com/@crustioofficial"],["Snapchat","https://snapchat.com/t/s0azxFFi"]];
/* ===== pizza drawing ===== */
function rngf(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function drawPizza(cv,f,seed){
 var S=cv.width=cv.height=520,c=cv.getContext("2d"),R=rngf(seed),cx=S/2,k=f.k||1,g,i,a,r,x,y;
 function pos(m){a=R()*6.2832;r=Math.sqrt(R())*(m||.34)*S;return[cx+Math.cos(a)*r,cx+Math.sin(a)*r]}
 function disc(px,py,rad,fill){c.fillStyle=fill;c.beginPath();c.arc(px,py,rad,0,6.2832);c.fill()}
 g=c.createRadialGradient(cx-S*.1,cx-S*.1,S*.08,cx,cx,S*.49);g.addColorStop(0,"#efc17c");g.addColorStop(1,"#c0792f");disc(cx,cx,S*.49,g);
 for(i=0;i<140;i++){a=R()*6.2832;r=(.41+R()*.07)*S;disc(cx+Math.cos(a)*r,cx+Math.sin(a)*r,2+R()*6,"rgba(140,72,22,.32)")}
 if(f.crown){for(i=0;i<22;i++){a=i/22*6.2832;x=cx+Math.cos(a)*S*.445;y=cx+Math.sin(a)*S*.445;g=c.createRadialGradient(x-3,y-3,1,x,y,S*.034);g.addColorStop(0,"#fffbea");g.addColorStop(1,"#e8cf8a");disc(x,y,S*.034,g)}}
 disc(cx,cx,S*.405,"#b8381a");
 g=c.createRadialGradient(cx-S*.08,cx-S*.08,S*.05,cx,cx,S*.39);g.addColorStop(0,"#fbdc7e");g.addColorStop(1,"#eeb940");disc(cx,cx,S*.39,g);
 for(i=0;i<(f.ch?95:60);i++){var p=pos(.37);disc(p[0],p[1],7+R()*16,"rgba(255,236,160,.5)")}
 for(i=0;i<22;i++){var q=pos(.37);disc(q[0],q[1],3+R()*7,"rgba(200,125,35,.32)")}
 var n=Math.round((f.n!=null?f.n:30)*k);
 for(i=0;i<n;i++){var pc=pos(.35);c.save();c.translate(pc[0],pc[1]);c.rotate(R()*6.28);c.fillStyle=f.c[i%2];c.beginPath();c.ellipse(0,0,13+R()*9,8+R()*5,0,0,6.2832);c.fill();c.fillStyle="rgba(255,255,255,.14)";c.beginPath();c.ellipse(-3,-2,6,3,0,0,6.2832);c.fill();c.restore()}
 if(f.kab)for(i=0;i<Math.round(9*k);i++){var pk=pos(.33);disc(pk[0],pk[1],13+R()*4,"#6f3519");disc(pk[0]-2,pk[1]-2,6,"#8b4a26")}
 if(f.tom)for(i=0;i<Math.round(8*k);i++){var pt=pos(.34);disc(pt[0],pt[1],12,"#cf2f1b");disc(pt[0]-2,pt[1]-2,6,"#e2543a")}
 if(f.on){c.lineWidth=3;c.strokeStyle="rgba(240,226,238,.92)";for(i=0;i<Math.round(14*k);i++){var po=pos(.35),s0=R()*6.28;c.beginPath();c.arc(po[0],po[1],8+R()*7,s0,s0+2.4+R()*2);c.stroke()}}
 if(f.cap){c.lineWidth=5;c.strokeStyle="#3a9a31";c.lineCap="round";for(i=0;i<Math.round(14*k);i++){var pp=pos(.35),s1=R()*6.28;c.beginPath();c.arc(pp[0],pp[1],9+R()*8,s1,s1+1.6+R()*1.4);c.stroke()}}
 if(f.ol)for(i=0;i<Math.round(11*k);i++){var pl=pos(.34);c.lineWidth=5;c.strokeStyle="#1a1918";c.beginPath();c.arc(pl[0],pl[1],7,0,6.2832);c.stroke()}
 if(f.jal)for(i=0;i<Math.round(9*k);i++){var pj=pos(.34);disc(pj[0],pj[1],8,"#7fae2a");disc(pj[0],pj[1],3.5,"#c7dd7e")}
 if(f.drz){c.save();c.lineWidth=3.2;c.strokeStyle="rgba(255,249,232,.95)";c.shadowColor="rgba(0,0,0,.35)";c.shadowBlur=3;c.beginPath();for(i=0;i<=420;i++){var tt=i/420,an=tt*6.2832*6.5,rr=(.03+tt*.33+Math.sin(tt*70)*.012)*S;x=cx+Math.cos(an)*rr;y=cx+Math.sin(an)*rr;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}
 c.strokeStyle="rgba(90,40,10,.35)";c.lineWidth=1.4;for(i=0;i<4;i++){a=i*Math.PI/4;c.beginPath();c.moveTo(cx+Math.cos(a)*S*.4,cx+Math.sin(a)*S*.4);c.lineTo(cx-Math.cos(a)*S*.4,cx-Math.sin(a)*S*.4);c.stroke()}
 g=c.createRadialGradient(cx-S*.2,cx-S*.25,10,cx,cx,S*.5);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(1,"rgba(255,255,255,0)");disc(cx,cx,S*.49,g);
}

var D={PIZZAS:PIZZAS,BURGERS:BURGERS,PASTA:PASTA,SANDS:SANDS,APPS:APPS,DEALS:DEALS,BRANCHES:BRANCHES,SOCIAL:SOCIAL,drawPizza:drawPizza};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var rs=function(n){return"Rs "+n.toLocaleString("en-US")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var ST=function(k,v,s){try{var o=s?sessionStorage:localStorage;if(v==null)return o.getItem(k);o.setItem(k,v)}catch(e){return null}};
var IC={plus:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12h14"/></svg>',trash:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',arrow:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',x:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 6l12 12M18 6L6 18"/></svg>',pin:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'};

(function(){var W=1600,R=rngf(11),x=-10,h=64,out='<rect width="'+W+'" height="12"/>';while(x<W){var w=14+R()*16,len=Math.max(w+6,12+R()*(h-26)*(R()>.55?1:.4));out+='<rect x="'+x.toFixed(1)+'" y="0" width="'+w.toFixed(1)+'" height="'+len.toFixed(1)+'" rx="'+(w/2).toFixed(1)+'"/>';x+=w+8+R()*30}
$$("[data-drip]").forEach(function(s){s.setAttribute("viewBox","0 0 1600 64");s.setAttribute("preserveAspectRatio","xMidYMin slice");s.innerHTML=out})})();
/* ---- data ---- */
var CAT=[["pizzas","Pizzas","Small, medium and large","images/pizza2.jpg",["images/crown.jpg","images/pizza2.jpg"]],["burgers","Burgers","Crispy, stacked, saucy","images/burger.jpg",["images/burger.jpg","images/burger.jpg"]],["pasta","Pasta","Half or full","images/bake.jpg",["images/bake.jpg","images/bake.jpg"]],["sandwiches","Sandwiches","Stacked to share","images/wrap.jpg",["images/wrap.jpg","images/wrap.jpg"]],["appetizers","Appetizers","Sides and snacks","images/fries.jpg",["images/fries.jpg","images/wrap.jpg"]],["deals","Deals","Better together","images/store.jpg",["images/crown.jpg","images/store.jpg"]]];
var IMG={};/* optional per-item photos, e.g. IMG["Zinger Burger"]="images/zinger.jpg" */
var SHORT=["Samejabad","Bahawalpur Bypass"],HRS="To be confirmed",POP=["Crown Crust","Crustio Special","Double Decker","Chicken Tikka"];
var SZ=["Small","Medium","Large"],items=[],one=function(p){return[{l:"",p:p}]};
function add1(c,n,d,o,x){var it={id:items.length,cat:c,name:n,desc:d||"",opts:o};for(var k in x)it[k]=x[k];items.push(it)}
D.PIZZAS.forEach(function(p,i){add1("pizzas",p.n,p.d,p.p.map(function(v,j){return v?{l:SZ[j],p:v}:null}).filter(Boolean),{pz:i})});
D.BURGERS.forEach(function(b){add1("burgers",b[0],b[1],one(b[2]))});
D.PASTA.forEach(function(b){add1("pasta",b[0],b[1],[{l:"Half",p:b[2]},{l:"Full",p:b[3]}])});
D.SANDS.forEach(function(b){add1("sandwiches",b[0],b[1],one(b[2]))});
D.APPS.forEach(function(b){add1("appetizers",b[0],b[1],b[3]?[{l:"Half",p:b[2]},{l:"Full",p:b[3]}]:one(b[2]))});
D.DEALS.forEach(function(g){g.items.forEach(function(d){add1("deals",d[0],d[1].join(", "),one(d[2]),{grp:g.g,note:g.note,lines:d[1]})})});
items.forEach(function(it){it.pop=POP.indexOf(it.name)>-1});
var imgOf=function(it){return IMG[it.name]||(it.cat==="deals"?"images/crown.jpg":CAT.filter(function(c){return c[0]===it.cat})[0][3])};
var minP=function(it){return Math.min.apply(0,it.opts.map(function(o){return o.p}))};
function media(it){if(it.pz!=null)return'<canvas data-pz="'+it.pz+'"></canvas>';if(it.lines)return'<div class="dealbox"><b>'+esc(it.name)+'</b><ul>'+it.lines.map(function(l){return"<li>"+esc(l)+"</li>"}).join("")+"</ul></div>";return'<img src="'+imgOf(it)+'" alt="'+esc(it.name)+'" loading="lazy">'}
function paint(root){$$("canvas[data-pz]",root).forEach(function(cv){var i=+cv.getAttribute("data-pz");D.drawPizza(cv,D.PIZZAS[i].f,101+i*17)})}
function card(it,rv){return'<article class="card'+(rv?" rv":"")+'" data-id="'+it.id+'" tabindex="0"><div class="ph">'+(it.pop?'<span class="tag">POPULAR</span>':"")+media(it)+'<button class="plus" aria-label="Add '+esc(it.name)+' to cart">'+IC.plus+'</button></div><h3>'+esc(it.name)+'</h3><p class="d">'+esc(it.desc)+'</p><div class="pr">'+(it.opts.length>1?"From ":"")+rs(minP(it))+"</div></article>"}

/* ---- render menu ---- */
$("#pg").innerHTML=POP.map(function(n){return card(items.filter(function(i){return i.name===n})[0])}).join("");
var h="";CAT.forEach(function(c){var list=items.filter(function(i){return i.cat===c[0]}),b;
 if(c[0]==="deals"){var gs=[],seen={};list.forEach(function(i){if(!seen[i.grp]){seen[i.grp]=1;gs.push(i.grp)}});b=gs.map(function(g){var m=list.filter(function(i){return i.grp===g});return'<div class="dg"><h3>'+esc(g)+"</h3>"+(m[0].note?"<p>"+esc(m[0].note)+"</p>":"")+'</div><div class="grid">'+m.map(function(i){return card(i,1)}).join("")+"</div>"}).join("")}
 else b='<div class="grid">'+list.map(function(i){return card(i,1)}).join("")+"</div>";
 var nt=c[0]==="pizzas"?"Crown, Bihari, Special and Extreme are medium and large only.":c[0]==="burgers"?"Add ons: Cheese slice Rs 50 · Dip sauce Rs 50 · Zinger fillet Rs 200":"";
 h+='<section class="cat" id="c-'+c[0]+'" data-c="'+c[0]+'"><div class="ban"><div class="c"><img src="'+c[4][0]+'" alt=""></div><div><h2>'+c[1]+'</h2><span class="tg">'+c[2]+'</span></div><div class="c"><img src="'+c[4][1]+'" alt=""></div></div>'+(nt?'<p class="note">'+nt+"</p>":"")+b+"</section>"});
$("#mn").innerHTML=h;
$("#cbar").innerHTML=CAT.map(function(c){return'<button data-go="'+c[0]+'"><img src="'+c[3]+'" alt="">'+c[1]+"</button>"}).join("");
$("#stabs .wrap").innerHTML=CAT.map(function(c){return'<button data-go="'+c[0]+'">'+c[1]+"</button>"}).join("");
paint(document);

/* ---- hero slider ---- */
var dmin=Math.min.apply(0,items.filter(function(i){return i.cat==="deals"}).map(minP));
var SL=[["Crown","Crust","Special chicken, kabab and a crust ring filled with cheese.","images/crown.jpg","pizzas"],["Double","Decker","Double crispy chicken boneless thai, cheese slice, lettuce and sauce.","images/burger.jpg","burgers"],["Wow","Deals","Pizza, burgers and drinks together. Deals from "+rs(dmin)+".","images/pizza2.jpg","deals"]],cur=0,tm;
$("#sls").innerHTML=SL.map(function(s,i){return'<div class="sl'+(i?"":" on")+'"><div><h2><span>'+s[0]+"</span><span>"+s[1]+"</span></h2><p>"+s[2]+'</p><a class="cta" href="#c-'+s[4]+'" data-go="'+s[4]+'">Order now</a></div><div class="fig"><img src="'+s[3]+'" alt="'+s[0]+" "+s[1]+'"></div></div>'}).join("");
$("#dots").innerHTML=SL.map(function(s,i){return'<b data-d="'+i+'"'+(i?"":' class="on"')+"></b>"}).join("");
function show(n){cur=(n+SL.length)%SL.length;$$(".sl").forEach(function(s,i){s.classList.toggle("on",i===cur)});$$("#dots b").forEach(function(d,i){d.classList.toggle("on",i===cur)});var p=$(".prog i");p.style.animation="none";void p.offsetWidth;p.style.animation=""}
function auto(){clearInterval(tm);tm=setInterval(function(){show(cur+1)},5500)}
$("#hp").onclick=function(){show(cur-1);auto()};$("#hn").onclick=function(){show(cur+1);auto()};
$("#dots").onclick=function(e){if(e.target.dataset.d){show(+e.target.dataset.d);auto()}};
$("#hero").addEventListener("mouseenter",function(){clearInterval(tm)});$("#hero").addEventListener("mouseleave",function(){show(cur);auto()});
var tx=0;$("#hero").addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});$("#hero").addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40){show(cur+(d<0?1:-1));auto()}});
auto();

/* ---- tabs, spy, reveal, scroll ---- */
function jump(c){var el=$("#c-"+c);if(el){var y=el.getBoundingClientRect().top+scrollY-64;scrollTo({top:y,behavior:"smooth"})}}
function active(c){$$("[data-go]").forEach(function(b){if(b.tagName==="BUTTON"){var on=b.dataset.go===c;b.classList.toggle("on",on);if(on&&b.parentNode.id!=="cbar"&&b.parentNode.parentNode.id==="stabs")b.parentNode.scrollTo({left:b.offsetLeft-70,behavior:"smooth"})}})}
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)active(e.target.dataset.c)})},{rootMargin:"-25% 0px -65% 0px"});$$(".cat").forEach(function(s){spy.observe(s)});
new IntersectionObserver(function(e){$("#stabs").classList.toggle("show",!e[0].isIntersecting&&e[0].boundingClientRect.bottom<0)}).observe($(".cwrap"));
var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;rv.unobserve(t);if(t.classList.contains("ban"))t.classList.add("in");else{var d=Math.min($$(".card",t.parentNode).indexOf(t),7)*70;setTimeout(function(){t.classList.add("in");setTimeout(function(){t.classList.remove("rv","in")},800)},d)}})},{rootMargin:"0px 0px -6% 0px"});
$$(".ban,.card.rv").forEach(function(e){rv.observe(e)});
$("#cnx").onclick=function(){$("#cbar").scrollBy({left:260,behavior:"smooth"})};
addEventListener("scroll",function(){$("#tp").classList.toggle("on",scrollY>700)},{passive:true});
$("#tp").onclick=function(){scrollTo({top:0,behavior:"smooth"})};

/* ---- search ---- */
$("#q").oninput=function(){var q=this.value.trim().toLowerCase();$$(".card").forEach(function(c){var it=items[c.dataset.id];c.hidden=!!q&&(it.name+" "+it.desc).toLowerCase().indexOf(q)<0});$$(".cat").forEach(function(s){s.hidden=!!q&&!$$(".card:not([hidden])",s).length});$("#pop").hidden=!!q;$("#none").hidden=!q||!!$$("#mn .card:not([hidden])").length;$$(".dg").forEach(function(g){var n=g.nextElementSibling;g.hidden=n&&!$$(".card:not([hidden])",n).length})};
$("#qg").onclick=function(){var c=$("#mn .card:not([hidden])");if(c)scrollTo({top:c.getBoundingClientRect().top+scrollY-120,behavior:"smooth"})};

/* ---- toast, overlays ---- */
var tt;function toast(m){var t=$("#ts");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("on")},1400)}
function lock(){document.body.classList.toggle("lock",!!$$(".ov.show,.dr.show").length)}
function openOv(id){$(id).classList.add("show");lock()}function closeOv(id){$(id).classList.remove("show");lock()}

/* ---- order type / branch ---- */
var mode="Delivery",br=0,B=D.BRANCHES;
var saved=ST("cr_ot",null,1);if(saved){var sp=saved.split("|");mode=sp[0];br=+sp[1]||0}
function brs(){$("#brs").innerHTML=B.map(function(b,i){return'<button class="br'+(i===br?" on":"")+'" data-b="'+i+'"><i>'+IC.pin+'</i><span><b>'+SHORT[i]+"</b><small>"+esc(b.name)+" · "+esc(b.tel)+"</small></span></button>"}).join("");$$("#seg button").forEach(function(s){s.classList.toggle("on",s.dataset.t===mode)});$("#otq").textContent=mode==="Delivery"?"Which branch should deliver your order?":"Which branch would you like to pick up from?"}
function top(){$("#pm").textContent=mode;$("#pb").textContent=SHORT[br];$("#pt").textContent=B[br].tel;$("#ph").href="tel:"+B[br].tel.replace(/-/g,"");if(cart)sync()}
$("#seg").onclick=function(e){if(e.target.dataset.t){mode=e.target.dataset.t;brs()}};
$("#brs").onclick=function(e){var b=e.target.closest("[data-b]");if(b){br=+b.dataset.b;brs()}};
$("#otgo").onclick=function(){ST("cr_ot",mode+"|"+br,1);closeOv("#ot");top()};
$("#pbr").onclick=function(){brs();openOv("#ot")};
brs();top();if(!saved)openOv("#ot");

/* ---- item sheet ---- */
var sel={};
function sheet(){var it=items[sel.id],o=it.opts[sel.oi];$("#shm").innerHTML='<button class="x" data-close aria-label="Close">'+IC.x+'</button><div class="shi">'+media(it)+'</div><div class="shb"><h3>'+esc(it.name)+"</h3>"+(it.lines?"":"<p>"+esc(it.desc)+"</p>")+(it.opts.length>1?'<div class="opts" role="radiogroup">'+it.opts.map(function(x,i){return'<button class="opt'+(i===sel.oi?" on":"")+'" role="radio" aria-checked="'+(i===sel.oi)+'" data-o="'+i+'">'+x.l+"<small>"+rs(x.p)+"</small></button>"}).join("")+"</div>":"")+'<div class="shf"><div class="q"><button data-s="-1" aria-label="Less">'+IC.minus+"</button><b>"+sel.q+'</b><button data-s="1" aria-label="More">'+IC.plus.replace(/20/g,"16")+'</button></div><button class="addb" data-addsel>Add to cart · '+rs(o.p*sel.q)+"</button></div></div>";paint($("#shm"))}
function openSheet(id){sel={id:id,oi:it0(id),q:1};sheet();openOv("#sht")}
function it0(id){var o=items[id].opts;return o.length>2?1:0}
$("#sht").onclick=function(e){var t=e.target;if(t===this||t.closest("[data-close]"))return closeOv("#sht");var o=t.closest("[data-o]"),s=t.closest("[data-s]");if(o){sel.oi=+o.dataset.o;sheet()}else if(s){sel.q=Math.max(1,sel.q+ +s.dataset.s);sheet()}else if(t.closest("[data-addsel]")){add(sel.id,sel.oi,sel.q);closeOv("#sht")}};

/* ---- cart ---- */
var cart=[];
function add(id,oi,q){var k=cart.filter(function(c){return c.id===id&&c.oi===oi})[0];if(k)k.q+=q;else cart.push({id:id,oi:oi,q:q});sync();toast("Added to cart")}
function total(){return cart.reduce(function(a,c){return a+items[c.id].opts[c.oi].p*c.q},0)}
function count(){return cart.reduce(function(a,c){return a+c.q},0)}
function thumb(it){return it.pz!=null?'<canvas data-pz="'+it.pz+'"></canvas>':'<img src="'+imgOf(it)+'" alt="">'}
var UP=items.filter(function(i){return i.cat==="appetizers"});
function sync(){var fnv=$("#fn")?$("#fn").value:"",fav=$("#fa")?$("#fa").value:"";var n=count(),t=total();$("#cc").textContent=n;$("#cc").classList.toggle("on",n>0);$("#vn").textContent=n;$("#vt").firstChild.nodeValue=rs(t)+" ";$("#vc").classList.toggle("on",n>0);
 $("#db").innerHTML=(cart.length?cart.map(function(c,i){var it=items[c.id],o=it.opts[c.oi];return'<div class="ci"><div class="th">'+thumb(it)+'</div><div class="in2"><b>'+esc(it.name)+"</b><small>"+(o.l?o.l+" · ":"")+rs(o.p)+'</small></div><div class="q"><button data-q="'+i+'" data-d="-1" aria-label="'+(c.q===1?"Remove":"Less")+'" '+(c.q===1?'class="tr2"':"")+">"+(c.q===1?IC.trash:IC.minus)+"</button><b>"+c.q+'</b><button data-q="'+i+'" data-d="1" aria-label="More">'+IC.plus.replace(/20/g,"16")+"</button></div></div>"}).join(""):'<p style="text-align:center;color:#999;padding:30px 0">Your cart is empty.</p>')+'<button class="more" data-more>+ Add more items</button><div class="uph"><span>Popular with your order</span><span class="upn"><button data-u="-1" aria-label="Previous">‹</button><button data-u="1" aria-label="Next">›</button></span></div><div class="up" id="up">'+UP.map(function(i){return'<div class="u" data-up="'+i.id+'" role="button" tabindex="0"><div class="t"><img src="'+imgOf(i)+'" alt=""><i>'+IC.plus.replace(/20/g,"12")+"</i></div>"+esc(i.name)+"<b>"+rs(minP(i))+"</b></div>"}).join("")+"</div>";
 $("#df").innerHTML=cart.length?'<div class="fld"><input id="fn" placeholder="Your name" autocomplete="name">'+(mode==="Delivery"?'<input id="fa" placeholder="Delivery address" autocomplete="street-address">':"")+'</div><div class="tot"><span>Grand Total</span><b>'+rs(t)+'</b></div><button class="go" id="go">Order on WhatsApp '+IC.arrow+"</button>":"";
 if($("#fn"))$("#fn").value=fnv;if($("#fa"))$("#fa").value=fav;paint($("#db"))}
function openCart(){sync();$("#dc").classList.add("show");$("#dc").setAttribute("aria-hidden","false");openOv("#bk")}
function closeCart(){$("#dc").classList.remove("show");$("#dc").setAttribute("aria-hidden","true");closeOv("#bk")}
$("#cb").onclick=$("#vc").onclick=openCart;$("#dx").onclick=$("#bk").onclick=closeCart;
$("#dc").onclick=function(e){var t=e.target,q=t.closest("[data-q]"),u=t.closest("[data-up]"),s=t.closest("[data-u]");
 if(q){var c=cart[+q.dataset.q];c.q+=+q.dataset.d;if(c.q<1)cart.splice(+q.dataset.q,1);sync()}
 else if(u){add(+u.dataset.up,0,1)}else if(s){$("#up").scrollBy({left:s.dataset.u*210,behavior:"smooth"})}
 else if(t.closest("[data-more]")){closeCart();jump("pizzas")}
 else if(t.closest("#go")){var nm=$("#fn"),ad=$("#fa"),bad=0;[nm,ad].forEach(function(f){if(f){f.classList.toggle("bad",!f.value.trim());if(!f.value.trim()&&!bad){bad=1;f.focus()}}});if(bad)return;
  var m="Hello CRUSTIO, I would like to place an order ("+mode+" - "+SHORT[br]+"):\n"+cart.map(function(c){var it=items[c.id],o=it.opts[c.oi];return c.q+" x "+it.name+(o.l?" ("+o.l+")":"")+" - "+rs(o.p*c.q)}).join("\n")+"\nTotal: "+rs(total())+"\nName: "+nm.value.trim()+(ad?"\nAddress: "+ad.value.trim():"");
  window.open("https://wa.me/"+B[br].wa+"?text="+encodeURIComponent(m),"_blank","noopener")}};

sync();
/* ---- global clicks ---- */
document.addEventListener("click",function(e){var t=e.target,pl=t.closest(".plus"),cd=t.closest(".card"),g=t.closest("[data-go]");
 if(pl){var it=items[+cd.dataset.id];if(it.opts.length>1)openSheet(it.id);else{add(it.id,0,1);pl.classList.remove("pop");void pl.offsetWidth;pl.classList.add("pop")}}
 else if(cd&&!t.closest("#shm"))openSheet(+cd.dataset.id);
 else if(g){e.preventDefault();jump(g.dataset.go)}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if($("#dc").classList.contains("show"))closeCart();else if($("#sht").classList.contains("show"))closeOv("#sht");else if(saved||ST("cr_ot",null,1))closeOv("#ot")}
 if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".card,.u")){e.preventDefault();e.target.click()}});

/* ---- footer ---- */
$("#soc").innerHTML=D.SOCIAL.map(function(s){return'<a class="soc" href="'+s[1]+'" target="_blank" rel="noopener" aria-label="'+s[0]+'">'+s[0][0]+"</a>"}).join("");
$("#fb").innerHTML=B.map(function(b,i){return'<p style="margin-bottom:10px"><b style="color:#fff">'+SHORT[i]+"</b><br>"+esc(b.name)+'<br><a href="tel:'+b.tel.replace(/-/g,"")+'">'+b.tel+'</a> · <a href="https://wa.me/'+b.wa+'" target="_blank" rel="noopener">WhatsApp</a> · <a href="'+b.map+'" target="_blank" rel="noopener">Map</a></p>'}).join("");
$("#tm").innerHTML=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(function(d){return'<div class="tm"><span>'+d+"</span><span>"+HRS+"</span></div>"}).join("");

/* ---- theme + skeleton ---- */
var th=ST("cr_theme");if(th)document.documentElement.setAttribute("data-theme",th);
$("#thm").onclick=function(){var d=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",d);ST("cr_theme",d)};
var hide=function(){var s=$("#sk");s.classList.add("out");setTimeout(function(){s.remove()},600)};
if(document.readyState==="complete")setTimeout(hide,500);else addEventListener("load",function(){setTimeout(hide,500)});
})();
