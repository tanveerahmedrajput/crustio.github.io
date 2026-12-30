(function(){
"use strict";
/* =====================================================================
   CRUSTIO - menu data, branches and hours. Edit prices/details here.
   ===================================================================== */
var F="images/food/";
var PIZZAS=[
 {n:"Chicken Tikka",d:"Tikka Chicken, Sauce, Onion, Tomato & Cheese",p:[400,750,1050],i:"chicken-tikka"},
 {n:"Chicken Fajita",d:"Fajita Chicken, Sauce, Onion, Capsicum & Cheese",p:[400,750,1050],i:"chicken-fajita"},
 {n:"Malai Boti",d:"Malai Chicken, Sauce, Onion, Olives & Cheese",p:[500,950,1250],i:"malai-boti"},
 {n:"Peri Peri",d:"Peri Peri Chicken, Sauce, Onion, Tomato, Capsicum & Cheese",p:[500,950,1250],i:"peri-peri-veg-lover"},
 {n:"Shahi",d:"Shahi Chicken, Shahi Sauce, Onion, Capsicum, Jalapeno & Cheese",p:[500,950,1250],i:"shahi"},
 {n:"BBQ Special",d:"BBQ Sauce, Smoked Chicken, Onion, Capsicum, Jalapeno & Cheese",p:[500,950,1250],i:"bbq-special"},
 {n:"Supreme",d:"Special Chicken, Sauce, Onion, Tomato, Olives & Cheese",p:[500,950,1250],i:"supreme"},
 {n:"Cheese Lover",d:"Special Chicken, Shahi Sauce & Extra Cheese",p:[500,950,1250],i:"cheese-lover"},
 {n:"Veg. Lover",d:"Special Chicken, Shahi Sauce, Onion, Capsicum, Tomato & Extra Cheese",p:[500,950,1250],i:"peri-peri-veg-lover"},
 {n:"Crown Crust",d:"Special Chicken & Sauce, Kabab, Onion, Tomato, Capsicum, Olives, Jalapeno & Cheese",p:[null,1050,1350],i:"crown-crust"},
 {n:"Bihari Kabab",d:"Bihari Kabab, Sauce, Kabab, Onion, Capsicum, Jalapeno & Cheese",p:[null,1050,1350],i:"bihari-kabab"},
 {n:"Crustio Special",d:"Special Chicken, Sauce, Onion, Tomato, Capsicum, Olives, Jalapeno & Cheese",p:[null,1050,1350],i:"crustio-special-extreme"},
 {n:"Extreme Special",d:"Double Layer Special Chicken & Sauce, Onion, Tomato, Capsicum, Olives, Jalapeno & Cheese",p:[null,1450,1900],i:"crustio-special-extreme"},
 {n:"Peri Peri Extreme",d:"Double Layer Special Chicken, Peri Peri Sauce, Onion, Tomato, Capsicum, Olives & Cheese",p:[null,1450,1900],i:"peri-peri-extreme"},
 {n:"Kabab Crust",d:"Double Layer Special Chicken, Sauce, Kabab, Onion, Capsicum, Jalapeno & Cheese",p:[null,1450,1900],i:"kabab-crust"}
];
var BURGERS=[
 ["Double Decker","Double Crispy Chicken Boneless Thai, Cheese Slice, Lettuce, Sauce",500,"double-decker"],
 ["Tower Burger","Crispy Chicken Boneless Thai, Chicken Patty, Cheese Slice, Lettuce, Sauce",450,"tower-burger"],
 ["Zinger Burger","Crispy Chicken Boneless Thai, Lettuce, Sauce",350,"zinger-burger"],
 ["Crustio Special Burger","Special Chicken, Shahi Sauce, Cheese, Olives, Capsicum, Onion",300,"crustio-special-burger"],
 ["Junior Zinger","Junior Crispy Chicken Boneless Thai, Lettuce, Sauce",300,"junior-zinger"],
 ["Chicken Patty Burger","Chicken Patty, Lettuce, Sauce",250,"chicken-patty-burger"]
];
var PASTA=[["Crispy Pasta","Macaroni, Crispy Chicken, Special Sauce, Olives, Capsicum & Cheese",400,600,"crispy-pasta"],["Special Pasta","Macaroni, Special Chicken, Special Sauce, Olives, Capsicum & Cheese",450,650,"special-pasta"]];
var SANDS=[["Signature Sandwich","Special Chicken, Shahi Sauce, Onion, Capsicum & Cheese",650,"signature-sandwich"],["Mexican Sandwich","Malai Chicken, Shahi Sauce, Onion, Olives, Capsicum & Cheese",700,"mexican-sandwich"]];
var APPS=[["French Fries","",200,300,"french-fries"],["Loaded Fries","",400,600,"loaded-fries"],["Nuggets","6 pcs",250,0,"nuggets"],["Crispy Wings","6 pcs",300,0,"crispy-wings"],["Oven Baked Wings","6 pcs",350,0,"oven-baked-wings"],["Tortilla Wrap","12 inch",400,0,"tortilla-wrap"]];
var DEALS=[
 {g:"Wow Deals",items:[["Wow Deal 1",["1 small pizza","1 drink"],450,"wow1"],["Wow Deal 2",["1 medium pizza","2 drinks"],850,"wow2"],["Wow Deal 3",["1 large pizza","1 litre drink"],1150,"wow3"]]},
 {g:"Double Trouble",items:[["Double Trouble 1",["2 small pizzas"],750,"double1"],["Double Trouble 2",["2 medium pizzas"],1400,"double2"],["Double Trouble 3",["2 large pizzas"],2000,"double3"]]},
 {g:"Crustio Deals",note:"Available flavours in deals: Chicken Tikka & Chicken Fajita.",items:[["Crustio Deal 1",["1 zinger burger","1 × 300 ml drink"],400,"crustio1"],["Crustio Deal 2",["1 small pizza","1 zinger burger","2 × 300 ml drinks"],850,"crustio2"],["Crustio Deal 3",["2 junior burgers","1 medium pizza","1 litre drink"],1350,"crustio3"]]},
 {g:"Family Deals",note:"Available flavours in deals: Chicken Tikka & Chicken Fajita.",items:[["Family Deal 1",["1 large pizza","1 medium pizza","1 small pizza","1.5 litre drink"],2250,"family1"],["Family Deal 2",["1 large pizza","4 junior burgers","1.5 litre drink"],2250,"family2"]]},
 {g:"Birthday Deal",note:"Available flavours in deals: Chicken Tikka & Chicken Fajita.",items:[["Birthday Deal",["2 large pizzas","6 junior burgers","1 pound cake","2 × 1.5 litre drinks","Free decor"],5000,"birthday"]]}
];
/* Limited Time Deals: [price, items]. Deal number = position in the list. */
var LTD=[
 [1000,["1 Junior Zinger", "1 Half Loaded Fries", "1 Crispy Wings (6 pcs)"]],
 [1000,["1 Tortilla Wrap", "1 Zinger Burger", "1 Nuggets (6 pcs)"]],
 [1000,["1 Signature Sandwich", "1 Zinger Burger"]],
 [1000,["2 Tortilla Wraps", "1 Half French Fries"]],
 [1000,["12 Crispy Wings", "1 Half Loaded Fries"]],
 [1000,["1 Full Crispy Pasta", "1 Half Loaded Fries"]],
 [1000,["1 Small Malai Boti Pizza", "1 Small Peri Peri Pizza"]],
 [1000,["12 Crispy Wings", "1 Tortilla Wrap"]],
 [1000,["2 Zinger Burgers", "1 Full French Fries"]],
 [1000,["2 Junior Zingers", "1 Half Loaded Fries"]],
 [1000,["1 Full Loaded Fries", "1 Tortilla Wrap"]],
 [1000,["4 Chicken Patty Burgers"]],
 [1000,["2 Double Decker Burgers"]],
 [1020,["1 Tortilla Wrap", "1 Crispy Wings (6 pcs)", "1 Nuggets (6 pcs)", "1 Buddy Drink"]],
 [1020,["1 Zinger Burger", "1 Full Crispy Pasta", "1 Buddy Drink"]],
 [1020,["1 Mexican Sandwich", "1 Chicken Patty Burger", "1 Buddy Drink"]],
 [1020,["1 Mexican Sandwich", "1 Nuggets (6 pcs)", "1 Buddy Drink"]],
 [1030,["1 Double Decker Burger", "1 Half Crispy Pasta", "1 Liter Drink"]],
 [1030,["1 Tower Burger", "1 Half Special Pasta", "1 Liter Drink"]],
 [1030,["1 Full Loaded Fries", "1 Crispy Wings (6 pcs)", "1 Liter Drink"]],
 [1030,["1 Oven Baked Wings (6 pcs)", "1 Nuggets (6 pcs)", "1 Full French Fries", "1 Liter Drink"]],
 [1030,["1 Tortilla Wrap", "1 Chicken Patty Burger", "1 Nuggets (6 pcs)", "1 Liter Drink"]],
 [1030,["3 Junior Burgers", "1 Liter Drink"]],
 [1030,["2 Tower Burgers", "1 Liter Drink"]],
 [1030,["3 CRUSTIO Special Burgers", "1 Liter Drink"]],
 [1030,["2 Oven Baked Wings (6 pcs each)", "1 Half French Fries", "1 Liter Drink"]],
 [1050,["1 Signature Sandwich", "1 Half Loaded Fries"]],
 [1050,["3 Zinger Burgers"]],
 [1050,["1 Small Malai Boti Pizza", "1 Zinger Burger", "1 Half French Fries"]],
 [1050,["1 Tower Burger", "1 Tortilla Wrap", "1 Half French Fries"]],
 [1080,["1 Medium Malai Boti Pizza", "1 Liter Drink"]],
 [1100,["1 Medium Chicken Tikka/Fajita Pizza", "1 Zinger Burger"]],
 [1100,["1 Small Malai Boti Pizza", "1 Full Crispy Pasta"]],
 [1100,["1 Small Supreme Pizza", "1 Full Loaded Fries"]],
 [1100,["1 Double Decker Burger", "1 Tortilla Wrap", "1 Half French Fries"]],
 [1150,["1 Medium Chicken Tikka/Fajita Pizza", "1 Tortilla Wrap"]],
 [1150,["1 Tortilla Wrap", "1 Nuggets (6 pcs)", "1 Crispy Wings (6 pcs)", "1 Half French Fries"]],
 [1200,["3 Small Chicken Tikka/Fajita Pizzas"]],
 [1200,["3 Tortilla Wraps"]],
 [1200,["12 Crispy Wings", "1 Half Loaded Fries"]]
];
/* Beverages: each size is [label, price, image]. */
var DRINKS=[
 ["Cola Next","Chilled soft drink",[["Buddy (300 ml)",70,"cola-300"],["1 Liter",130,"cola-1l"],["1.5 Liter",160,"cola-15l"]]],
 ["Mineral Water","Bottled drinking water",[["Half Liter",50,"water-half"],["1.5 Liter",100,"water-15l"]]]
];
/* Branches. map = Google Maps directions link (opens the route from the visitor's location). */
function dir(q){return "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination="+encodeURIComponent(q)}
var BRANCHES=[
 {no:"1",short:"Samejabad",name:"Near Sabzi Mandi, Samejabad",tel:"0308-7383000",wa:"923087383000",map:"https://maps.app.goo.gl/e3BCYRkVrWeVV4Ne7"},
 {no:"2",short:"Bahawalpur Bypass",name:"Opposite Total Pump, Near Bahawalpur Bypass Chowk",tel:"0309-7383000",wa:"923097383000",map:"https://maps.app.goo.gl/Jae9ncKZv852qaFm6"},
 {no:"3",short:"Hassan Parwana",name:"Opposite Zaib-un-Nisa Park, Hassan Parwana Road",tel:"0304-7383000",wa:"923047383000",map:"https://maps.app.goo.gl/UdBwJZTQN4MfhG5B6"}
];
var SOCIAL=[["Facebook","https://www.facebook.com/crustioofficial"],["Instagram","https://www.instagram.com/crustioofficial"],["TikTok","https://www.tiktok.com/@crustioofficial"],["Snapchat","https://snapchat.com/t/s0azxFFi"]];
/* Order timing: 4:00 PM to 1:00 AM (Pakistan time). Set ENFORCE to false to allow orders at any hour. */
var OPEN_H=16,CLOSE_H=1,ENFORCE=true,HRS="4:00 PM – 1:00 AM";
var POP=["Crown Crust","Malai Boti","Double Decker","Tortilla Wrap"];
/* Estimated times shown to the customer. Edit the text here. */
var ETA={"Delivery":"35–45 min","Pick-Up":"20–25 min"};
var DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
/* Extras (add-ons). p = fixed price, or a price per pizza size. */
var EX_PIZZA=[{n:"Extra Topping (Chicken & Cheese)",p:{Small:100,Medium:150,Large:200}}];
var EX_BURGER=[{n:"Cheese Slice",p:50},{n:"Dip Sauce",p:50},{n:"Zinger Fillet",p:200}];

/* ===== helpers ===== */
var B=BRANCHES;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var rs=function(n){return"Rs "+n.toLocaleString("en-US")};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var ST=function(k,v,s){try{var o=s?sessionStorage:localStorage;if(v==null)return o.getItem(k);o.setItem(k,v)}catch(e){return null}};
var IC={plus:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M5 12h14"/></svg>',trash:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',arrow:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',x:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 6l12 12M18 6L6 18"/></svg>',pin:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'};
function rngf(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* white drip edge on the footer */
(function(){var W=1600,R=rngf(11),x=-10,h=64,out='<rect width="'+W+'" height="12"/>';while(x<W){var w=14+R()*16,len=Math.max(w+6,12+R()*(h-26)*(R()>.55?1:.4));out+='<rect x="'+x.toFixed(1)+'" y="0" width="'+w.toFixed(1)+'" height="'+len.toFixed(1)+'" rx="'+(w/2).toFixed(1)+'"/>';x+=w+8+R()*30}
$$("[data-drip]").forEach(function(s){s.setAttribute("viewBox","0 0 1600 64");s.setAttribute("preserveAspectRatio","xMidYMin slice");s.innerHTML=out})})();

/* ===== order timing ===== */
function karachiHour(){try{var h=parseInt(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",hour12:false}).format(new Date()),10);return h%24}catch(e){return new Date().getHours()}}
function isOpen(){var h=karachiHour();return h>=OPEN_H||h<CLOSE_H}
function dayIdx(){var i=-1;try{i=DAYS.indexOf(new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Karachi",weekday:"long"}).format(new Date()))}catch(e){}if(i<0)i=(new Date().getDay()+6)%7;if(karachiHour()<CLOSE_H)i=(i+6)%7;return i}
function timing(){var t=dayIdx(),o=isOpen();$("#tm").innerHTML=DAYS.map(function(d,i){return'<div class="tm'+(i===t?" today":"")+'"><span>'+d+(i===t?(o?" · Open now":" · Today"):"")+"</span><span>"+HRS+"</span></div>"}).join("")+'<p class="tmn">Delivery: about '+ETA["Delivery"]+" · Pick-Up: about "+ETA["Pick-Up"]+"</p>"}
function hoursBar(){var o=isOpen();timing();$("#hrs").innerHTML='Order timing: <b>'+HRS+'</b> daily<span class="st'+(o?"":" off")+'">'+(o?"Open now":"Closed now")+"</span>"}

/* ===== build items ===== */
var CAT=[["pizzas","Pizzas","Love at first slice",F+"chicken-tikka.webp",[F+"crown-crust.webp",F+"chicken-tikka.webp"]],
 ["burgers","Burgers","Crispy, stacked, saucy",F+"double-decker.webp",[F+"double-decker.webp",F+"zinger-burger.webp"]],
 ["pasta","Pasta","Eat pasta, run fasta",F+"crispy-pasta.webp",[F+"crispy-pasta.webp",F+"special-pasta.webp"]],
 ["sandwiches","Sandwiches","Stacked to share",F+"signature-sandwich.webp",[F+"signature-sandwich.webp",F+"mexican-sandwich.webp"]],
 ["appetizers","Appetizers","Sides and snacks",F+"french-fries.webp",[F+"french-fries.webp",F+"tortilla-wrap.webp"]],
 ["beverages","Beverages","Stay chilled","images/drinks/cola-300.webp",["images/drinks/cola-15l.webp","images/drinks/water-15l.webp"]],
 ["limited","Limited Time Deals","40 deals from Rs 1,000",F+"zinger-burger.webp",[F+"tortilla-wrap.webp",F+"crispy-wings.webp"]],
 ["deals","Deals","Better together",F+"zinger-burger.webp",[F+"zinger-burger.webp",F+"chicken-fajita.webp"]]];
var SZ=["Small","Medium","Large"],items=[],one=function(p){return[{l:"",p:p}]};
function add1(c,n,d,o,img,x){var it={id:items.length,cat:c,name:n,desc:d||"",opts:o,img:img};for(var k in x)it[k]=x[k];items.push(it)}
PIZZAS.forEach(function(p){add1("pizzas",p.n,p.d,p.p.map(function(v,j){return v?{l:SZ[j],p:v}:null}).filter(Boolean),F+p.i+".webp",{ex:EX_PIZZA,si:1})});
BURGERS.forEach(function(b){add1("burgers",b[0],b[1],one(b[2]),F+b[3]+".webp",{ex:EX_BURGER,si:1})});
PASTA.forEach(function(b){add1("pasta",b[0],b[1],[{l:"Half",p:b[2]},{l:"Full",p:b[3]}],F+b[4]+".webp")});
SANDS.forEach(function(b){add1("sandwiches",b[0],b[1],one(b[2]),F+b[3]+".webp")});
APPS.forEach(function(b){add1("appetizers",b[0],b[1],b[3]?[{l:"Half",p:b[2]},{l:"Full",p:b[3]}]:one(b[2]),F+b[4]+".webp")});
DEALS.forEach(function(g){g.items.forEach(function(d){var di=d[3]?"images/deals/"+d[3]+".webp":"";add1("deals",d[0],d[1].join(", "),one(d[2]),di||"images/logo.webp",{grp:g.g,note:g.note,lines:d[1],dimg:di})})});
LTD.forEach(function(d,i){var pz=d[1].join(" ").indexOf("Tikka/Fajita")>-1;add1("limited","Deal "+(i+1),d[1].join(", "),pz?[{l:"Chicken Tikka",p:d[0]},{l:"Fajita",p:d[0]}]:one(d[0]),"images/logo.webp",{lines:d[1],ltd:1,si:1,same:1})});
DRINKS.forEach(function(b){add1("beverages",b[0],b[1],b[2].map(function(s){return{l:s[0],p:s[1],img:"images/drinks/"+s[2]+".webp"}}),"images/drinks/"+b[2][0][2]+".webp",{drink:1})});
items.forEach(function(it){it.pop=POP.indexOf(it.name)>-1});
var minP=function(it){return Math.min.apply(0,it.opts.map(function(o){return o.p}))};
function media(it,oi){if(it.ltd)return'<div class="dealbox ltd"><b>'+esc(it.name)+'</b><span>Rs '+it.opts[0].p.toLocaleString("en-US")+'</span></div>';if(it.drink)return'<img class="drink" src="'+it.opts[oi||0].img+'" alt="'+esc(it.name)+'" width="640" height="640" loading="lazy">';if(it.dimg)return'<img src="'+it.dimg+'" alt="'+esc(it.name+" - "+it.desc)+'" width="900" height="900" loading="lazy">';if(it.lines)return'<div class="dealbox"><b>'+esc(it.name)+'</b><ul>'+it.lines.map(function(l){return"<li>"+esc(l)+"</li>"}).join("")+"</ul></div>";return'<img src="'+it.img+'" alt="'+esc(it.name)+'" width="640" height="640" loading="lazy">'}
function card(it,rv){return'<article class="card'+(rv?" rv":"")+(it.ltd?" ltdc":"")+'" data-id="'+it.id+'" tabindex="0"><div class="ph">'+(it.pop?'<span class="tag">POPULAR</span>':"")+media(it)+'<button class="plus" aria-label="Add '+esc(it.name)+' to cart">'+IC.plus+'</button></div><h3>'+esc(it.name)+'</h3><p class="d">'+esc(it.desc)+'</p><div class="pr">'+(it.opts.length>1&&!it.same?"From ":"")+rs(minP(it))+"</div></article>"}

/* ===== render menu ===== */
$("#pg").innerHTML=POP.map(function(n){return card(items.filter(function(i){return i.name===n})[0])}).join("");
var h="";CAT.forEach(function(c){var list=items.filter(function(i){return i.cat===c[0]}),b;
 if(c[0]==="deals"){var gs=[],seen={};list.forEach(function(i){if(!seen[i.grp]){seen[i.grp]=1;gs.push(i.grp)}});b=gs.map(function(g){var m=list.filter(function(i){return i.grp===g});return'<div class="dg"><h3>'+esc(g)+"</h3>"+(m[0].note?"<p>"+esc(m[0].note)+"</p>":"")+'</div><div class="grid">'+m.map(function(i){return card(i,1)}).join("")+"</div>"}).join("")}
 else b='<div class="grid">'+list.map(function(i){return card(i,1)}).join("")+"</div>";
 var nt=c[0]==="pizzas"?"Crown, Bihari, Special and Extreme are medium and large only. Tap a pizza to choose extra topping or add special instructions.":c[0]==="burgers"?"Tap a burger to choose add ons or add special instructions.":"";
 h+='<section class="cat" id="c-'+c[0]+'" data-c="'+c[0]+'"><div class="ban"><div class="c"><img src="'+c[4][0]+'" alt="" loading="lazy"></div><div><h2>'+c[1]+'</h2><span class="tg">'+c[2]+'</span></div><div class="c"><img src="'+c[4][1]+'" alt="" loading="lazy"></div></div>'+(nt?'<p class="note">'+nt+"</p>":"")+b+"</section>"});
$("#mn").innerHTML=h;
$("#cbar").innerHTML=CAT.map(function(c){return'<button data-go="'+c[0]+'"><img src="'+c[3]+'" alt="" width="78" height="78">'+c[1]+"</button>"}).join("");
$("#stabs .wrap").innerHTML=CAT.map(function(c){return'<button data-go="'+c[0]+'">'+c[1]+"</button>"}).join("");

/* ===== tabs, spy, reveal, scroll ===== */
function jump(c){var el=$("#c-"+c);if(el){var y=el.getBoundingClientRect().top+scrollY-64;scrollTo({top:y,behavior:"smooth"})}}
function active(c){$$("[data-go]").forEach(function(b){if(b.tagName==="BUTTON"){var on=b.dataset.go===c;b.classList.toggle("on",on);if(on&&b.parentNode.id!=="cbar"&&b.parentNode.parentNode.id==="stabs")b.parentNode.scrollTo({left:b.offsetLeft-70,behavior:"smooth"})}})}
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)active(e.target.dataset.c)})},{rootMargin:"-25% 0px -65% 0px"});$$(".cat").forEach(function(s){spy.observe(s)});
new IntersectionObserver(function(e){$("#stabs").classList.toggle("show",!e[0].isIntersecting&&e[0].boundingClientRect.bottom<0)}).observe($(".cwrap"));
var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;rv.unobserve(t);if(t.classList.contains("ban"))t.classList.add("in");else{var d=Math.min($$(".card",t.parentNode).indexOf(t),7)*70;setTimeout(function(){t.classList.add("in");setTimeout(function(){t.classList.remove("rv","in")},800)},d)}})},{rootMargin:"0px 0px -6% 0px"});
$$(".ban,.card.rv").forEach(function(e){rv.observe(e)});
$("#cnx").onclick=function(){$("#cbar").scrollBy({left:260,behavior:"smooth"})};
addEventListener("scroll",function(){$("#tp").classList.toggle("on",scrollY>700)},{passive:true});
$("#tp").onclick=function(){scrollTo({top:0,behavior:"smooth"})};

/* ===== search ===== */
$("#q").oninput=function(){var q=this.value.trim().toLowerCase();$$(".card").forEach(function(c){var it=items[c.dataset.id];c.hidden=!!q&&(it.name+" "+it.desc).toLowerCase().indexOf(q)<0});$$(".cat").forEach(function(s){s.hidden=!!q&&!$$(".card:not([hidden])",s).length});$("#pop").hidden=!!q;$("#none").hidden=!q||!!$$("#mn .card:not([hidden])").length;$$(".dg").forEach(function(g){var n=g.nextElementSibling;g.hidden=n&&!$$(".card:not([hidden])",n).length})};
$("#qg").onclick=function(){var c=$("#mn .card:not([hidden])");if(c)scrollTo({top:c.getBoundingClientRect().top+scrollY-120,behavior:"smooth"})};

(function(){var H=["Zinger","Fajita","Pasta","Malai Boti","Tortilla Wrap","Deals","Cola Next"],i=0,s=$("#qhs"),q=$("#q");function set(){s.textContent="Search for "+H[i]}set();
 s.addEventListener("animationiteration",function(){i=(i+1)%H.length;set()});
 q.addEventListener("input",function(){$("#qh").hidden=!!q.value})})();

/* ===== toast, overlays ===== */
var tt;function toast(m){var t=$("#ts");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("on")},1400)}
function lock(){document.body.classList.toggle("lock",!!$$(".ov.show,.dr.show").length)}
function openOv(id){$(id).classList.add("show");lock()}function closeOv(id){$(id).classList.remove("show");lock()}

/* ===== step 1: order type + branch (asked when the visitor enters) ===== */
var mode="Delivery",br=0;
var saved=ST("cr_ot",null,1);if(saved){var sp=saved.split("|");mode=sp[0];br=Math.min(+sp[1]||0,B.length-1)}
function brs(){$("#brs").innerHTML=B.map(function(b,i){return'<button class="br'+(i===br?" on":"")+'" data-b="'+i+'"><i>'+IC.pin+'</i><span><b>Branch '+b.no+" · "+esc(b.short)+"</b><small>"+esc(b.name)+" · "+esc(b.tel)+"</small></span></button>"}).join("");$$("#seg button").forEach(function(s){s.classList.toggle("on",s.dataset.t===mode)});$("#otq").textContent=mode==="Delivery"?"Which branch should deliver your order?":"Which branch would you like to pick up from?";$("#eta").textContent=etaText()}
function etaText(){return(mode==="Delivery"?"Estimated delivery time: ":"Estimated pick-up time: ")+ETA[mode]}
function top(){$("#pm").textContent=mode;$("#pb").textContent=B[br].short;$("#pt").textContent=B[br].tel;$("#ph").href="tel:"+B[br].tel.replace(/-/g,"");footBranch();if(cart)sync()}
$("#seg").onclick=function(e){if(e.target.dataset.t){mode=e.target.dataset.t;brs()}};
$("#brs").onclick=function(e){var b=e.target.closest("[data-b]");if(b){br=+b.dataset.b;brs()}};
$("#otgo").onclick=function(){ST("cr_ot",mode+"|"+br,1);closeOv("#ot");top();promo()};
/* giveaway pop-up: once each time the website opens, after branch selection */
var promoDone=0;function promo(){if(!promoDone){promoDone=1;openOv("#promo")}}
$("#promo").onclick=function(e){if(e.target===this||e.target.closest("#promox"))closeOv("#promo")};
$("#pbr").onclick=function(){brs();openOv("#ot")};

/* ===== item sheet ===== */
var sel={};
function exP(it,e,oi){return typeof e.p==="number"?e.p:(e.p[it.opts[oi].l]||0)}
function exSum(it,oi,ex){return(ex||[]).reduce(function(a,i){return a+exP(it,it.ex[i],oi)},0)}
function sheet(){var it=items[sel.id],o=it.opts[sel.oi],u=o.p+exSum(it,sel.oi,sel.ex),sc=$("#shm").scrollTop;
 $("#shm").innerHTML='<button class="x" data-close aria-label="Close">'+IC.x+'</button><div class="shi'+(it.dimg?" sq":"")+'">'+media(it,sel.oi)+'</div><div class="shb"><h3>'+esc(it.name)+"</h3>"+(it.ltd?'<ul class="ltdl">'+it.lines.map(function(l){return"<li>"+esc(l)+"</li>"}).join("")+"</ul>":it.lines&&!it.dimg?"":"<p>"+esc(it.desc)+"</p>")
 +(it.opts.length>1?'<div class="opts" role="radiogroup">'+it.opts.map(function(x,i){return'<button class="opt'+(i===sel.oi?" on":"")+'" role="radio" aria-checked="'+(i===sel.oi)+'" data-o="'+i+'">'+x.l+"<small>"+rs(x.p)+"</small></button>"}).join("")+"</div>":"")
 +(it.ex?'<div class="xg"><div class="xh"><b>Add Ons</b><span>Optional</span></div>'+it.ex.map(function(e,i){var on=sel.ex.indexOf(i)>-1;return'<button class="xo'+(on?" on":"")+'" role="checkbox" aria-checked="'+on+'" data-x="'+i+'"><i></i><span>'+esc(e.n)+"</span><b>+"+rs(exP(it,e,sel.oi))+"</b></button>"}).join("")+"</div>":"")
 +(it.si?'<div class="si"><label for="spi">Special Instructions</label><textarea id="spi" maxlength="500" rows="3" placeholder="Please enter instructions about this item">'+esc(sel.sp)+'</textarea><small id="spc">'+sel.sp.length+"/500</small></div>":"")
 +'<div class="shf"><div class="q"><button data-s="-1" aria-label="Less">'+IC.minus+"</button><b>"+sel.q+'</b><button data-s="1" aria-label="More">'+IC.plus.replace(/20/g,"16")+'</button></div><button class="addb" data-addsel>Add to cart · '+rs(u*sel.q)+"</button></div></div>";
 $("#shm").scrollTop=sc}
function it0(id){var o=items[id].opts;return o.length>2&&!items[id].drink?1:0}
function openSheet(id){sel={id:id,oi:it0(id),q:1,ex:[],sp:""};sheet();$("#shm").scrollTop=0;openOv("#sht")}
$("#sht").onclick=function(e){var t=e.target;if(t===this||t.closest("[data-close]"))return closeOv("#sht");var o=t.closest("[data-o]"),s=t.closest("[data-s]"),x=t.closest("[data-x]");if(o){sel.oi=+o.dataset.o;sheet()}else if(x){var k=+x.dataset.x,pos=sel.ex.indexOf(k);if(pos<0)sel.ex.push(k);else sel.ex.splice(pos,1);sheet()}else if(s){sel.q=Math.max(1,sel.q+ +s.dataset.s);sheet()}else if(t.closest("[data-addsel]")){add(sel.id,sel.oi,sel.q,sel.ex,sel.sp);closeOv("#sht")}};
$("#sht").addEventListener("input",function(e){if(e.target.id==="spi"){sel.sp=e.target.value;$("#spc").textContent=sel.sp.length+"/500"}});

/* ===== cart ===== */
var cart=[],step="cart",info={n:"",a:"",cb:-1};
function add(id,oi,q,ex,sp){ex=(ex||[]).slice().sort(function(a,b){return a-b});sp=(sp||"").trim();var key=ex.join(","),k=cart.filter(function(c){return c.id===id&&c.oi===oi&&c.ex.join(",")===key&&c.sp===sp})[0];if(k)k.q+=q;else cart.push({id:id,oi:oi,q:q,ex:ex,sp:sp});step="cart";sync();toast("Added to cart")}
function unit(c){var it=items[c.id];return it.opts[c.oi].p+exSum(it,c.oi,c.ex)}
function exNames(c){var it=items[c.id];return c.ex.map(function(i){return it.ex[i].n})}
function total(){return cart.reduce(function(a,c){return a+unit(c)*c.q},0)}
function count(){return cart.reduce(function(a,c){return a+c.q},0)}
function thumb(it,oi){return'<img src="'+(it.opts[oi].img||it.img)+'" alt="" width="56" height="56">'}
var UP=items.filter(function(i){return i.cat==="appetizers"});
function sync(){var n=count(),t=total();if(!cart.length)step="cart";$("#cc").textContent=n;$("#cc").classList.toggle("on",n>0);$("#vn").textContent=n;$("#vt").firstChild.nodeValue=rs(t)+" ";$("#vc").classList.toggle("on",n>0);
 $("#db").innerHTML=(cart.length?cart.map(function(c,i){var it=items[c.id],o=it.opts[c.oi];return'<div class="ci"><div class="th">'+thumb(it,c.oi)+'</div><div class="in2"><b>'+esc(it.name)+"</b><small>"+(o.l?o.l+" · ":"")+rs(unit(c))+'</small>'+(c.ex.length?'<small class="xl">+ '+esc(exNames(c).join(", "))+"</small>":"")+(c.sp?'<small class="xl">Note: '+esc(c.sp)+"</small>":"")+'</div><div class="q"><button data-q="'+i+'" data-d="-1" aria-label="'+(c.q===1?"Remove":"Less")+'" '+(c.q===1?'class="tr2"':"")+">"+(c.q===1?IC.trash:IC.minus)+"</button><b>"+c.q+'</b><button data-q="'+i+'" data-d="1" aria-label="More">'+IC.plus.replace(/20/g,"16")+"</button></div></div>"}).join(""):'<p style="text-align:center;color:#999;padding:30px 0">Your cart is empty.</p>')+'<button class="more" data-more>+ Add more items</button><div class="uph"><span>Popular with your order</span><span class="upn"><button data-u="-1" aria-label="Previous">‹</button><button data-u="1" aria-label="Next">›</button></span></div><div class="up" id="up">'+UP.map(function(i){return'<div class="u" data-up="'+i.id+'" role="button" tabindex="0"><div class="t"><img src="'+i.img+'" alt=""><i>'+IC.plus.replace(/20/g,"12")+"</i></div>"+esc(i.name)+"<b>"+rs(minP(i))+"</b></div>"}).join("")+"</div>";
 var f="";
 if(cart.length){
  if(step==="branch"){
   f='<div class="cb"><h5>Which branch is this order for?</h5><div class="cbn" id="cbn">'+B.map(function(b,i){return'<button class="cbo'+(i===info.cb?" on":"")+'" data-cb="'+i+'"><i></i><span><b>Branch '+b.no+" · "+esc(b.short)+"</b><small>"+esc(b.name)+" · "+esc(b.tel)+"</small></span></button>"}).join("")+'</div></div><div class="tot"><span>Grand Total</span><b>'+rs(t)+'</b></div><button class="go" id="send">Confirm &amp; send to Branch '+(info.cb>=0?B[info.cb].no:"")+' on WhatsApp '+IC.arrow+'</button><button class="back" id="bk2">Back to cart</button>';
  }else{
   f=(ENFORCE&&!isOpen()?'<div class="closed">We are closed right now. Order timing is <b>'+HRS+'</b> daily. You can fill your cart and order when we open.</div>':"")+'<div class="eta2">'+etaText()+'</div>'+'<div class="fld"><input id="fn" placeholder="Your name" autocomplete="name" value="'+esc(info.n)+'">'+(mode==="Delivery"?'<input id="fa" placeholder="Delivery address" autocomplete="street-address" value="'+esc(info.a)+'">':"")+'</div><div class="tot"><span>Grand Total</span><b>'+rs(t)+'</b></div><button class="go" id="go">Checkout '+IC.arrow+"</button>";
  }
 }
 $("#df").innerHTML=f}
function openCart(){step="cart";sync();$("#dc").classList.add("show");$("#dc").setAttribute("aria-hidden","false");openOv("#bk")}
function closeCart(){$("#dc").classList.remove("show");$("#dc").setAttribute("aria-hidden","true");closeOv("#bk")}
$("#cb").onclick=$("#vc").onclick=openCart;$("#dx").onclick=$("#bk").onclick=closeCart;
$("#df").addEventListener("input",function(e){if(e.target.id==="fn")info.n=e.target.value;if(e.target.id==="fa")info.a=e.target.value});
$("#dc").onclick=function(e){var t=e.target,q=t.closest("[data-q]"),u=t.closest("[data-up]"),s=t.closest("[data-u]"),cb=t.closest("[data-cb]");
 if(q){var c=cart[+q.dataset.q];c.q+=+q.dataset.d;if(c.q<1)cart.splice(+q.dataset.q,1);sync()}
 else if(u){add(+u.dataset.up,0,1)}else if(s){$("#up").scrollBy({left:s.dataset.u*210,behavior:"smooth"})}
 else if(t.closest("[data-more]")){closeCart();jump("pizzas")}
 else if(cb){info.cb=+cb.dataset.cb;sync()}
 else if(t.closest("#bk2")){step="cart";sync()}
 /* step 2: checkout -> ask the branch again */
 else if(t.closest("#go")){var nm=$("#fn"),ad=$("#fa"),bad=0;info.n=nm.value;info.a=ad?ad.value:"";
  [nm,ad].forEach(function(f){if(f){f.classList.toggle("bad",!f.value.trim());if(!f.value.trim()&&!bad){bad=1;f.focus()}}});if(bad)return;
  if(ENFORCE&&!isOpen()){hoursBar();toast("We are closed. Orders: "+HRS);return}
  step="branch";info.cb=br;sync()}
 /* step 3: send to the chosen branch's WhatsApp number only */
 else if(t.closest("#send")){if(info.cb<0)return;var bb=B[info.cb];
  if(ENFORCE&&!isOpen()){hoursBar();toast("We are closed. Orders: "+HRS);return}
  br=info.cb;ST("cr_ot",mode+"|"+br,1);top();
  var m="Hello CRUSTIO, I would like to place an order ("+mode+" - Branch "+bb.no+", "+bb.short+"):\n"+cart.map(function(c){var it=items[c.id],o=it.opts[c.oi];return c.q+" x "+it.name+(o.l?" ("+o.l+")":"")+(c.ex.length?" + "+exNames(c).join(", "):"")+" - "+rs(unit(c)*c.q)+(c.sp?"\n    Note: "+c.sp:"")}).join("\n")+"\nTotal: "+rs(total())+"\nName: "+info.n.trim()+(mode==="Delivery"?"\nAddress: "+info.a.trim():"");
  window.open("https://wa.me/"+bb.wa+"?text="+encodeURIComponent(m),"_blank","noopener")}};

/* ===== global clicks ===== */
document.addEventListener("click",function(e){var t=e.target,pl=t.closest(".plus"),cd=t.closest(".card"),g=t.closest("[data-go]");
 if(pl){var it=items[+cd.dataset.id];if(it.opts.length>1||it.ex)openSheet(it.id);else{add(it.id,0,1);pl.classList.remove("pop");void pl.offsetWidth;pl.classList.add("pop")}}
 else if(cd&&!t.closest("#shm"))openSheet(+cd.dataset.id);
 else if(g){e.preventDefault();jump(g.dataset.go)}});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){if($("#promo").classList.contains("show"))closeOv("#promo");else if($("#dc").classList.contains("show"))closeCart();else if($("#sht").classList.contains("show"))closeOv("#sht");else if(ST("cr_ot",null,1))closeOv("#ot")}
 if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".card,.u")){e.preventDefault();e.target.click()}});

/* ===== branches section + footer ===== */
$("#bg").innerHTML=B.map(function(b){return'<div class="bc"><small>Branch '+b.no+'</small><h3>'+esc(b.short)+'</h3><p>'+esc(b.name)+'</p><a class="ph2" href="tel:'+b.tel.replace(/-/g,"")+'">'+b.tel+'</a><div class="ba"><a class="p" href="'+b.map+'" target="_blank" rel="noopener">Map</a><a href="tel:'+b.tel.replace(/-/g,"")+'">Call</a><a href="https://wa.me/'+b.wa+'" target="_blank" rel="noopener">WhatsApp</a></div></div>'}).join("");
var SI={"Facebook": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8z\"/></svg>", "Instagram": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.2\" cy=\"6.8\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/></svg>", "TikTok": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg>", "Snapchat": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z\"/></svg>"};
$("#soc").innerHTML=SOCIAL.map(function(s){return'<a class="soc" href="'+s[1]+'" target="_blank" rel="noopener" aria-label="'+s[0]+'" title="'+s[0]+'">'+SI[s[0]]+"</a>"}).join("");
function footBranch(){var b=B[br],t=b.tel.replace(/-/g,"");$("#fb").innerHTML='<p><b class="bn">Branch '+b.no+" · "+esc(b.short)+"</b><br>"+esc(b.name)+'<br><a href="tel:'+t+'">'+b.tel+'</a> · <a href="https://wa.me/'+b.wa+'" target="_blank" rel="noopener">WhatsApp</a> · <a class="dirs" href="'+b.map+'" target="_blank" rel="noopener">Map</a></p><button class="chg" id="chg">Change branch</button>'}
$("#fb").onclick=function(e){if(e.target.closest("#chg")){brs();openOv("#ot")}};

/* ===== theme + skeleton ===== */
var th=ST("cr_theme");if(th)document.documentElement.setAttribute("data-theme",th);
$("#thm").onclick=function(){var d=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",d);ST("cr_theme",d)};
var hide=function(){var s=$("#sk");s.classList.add("out");setTimeout(function(){s.remove()},600)};
if(document.readyState==="complete")setTimeout(hide,500);else addEventListener("load",function(){setTimeout(hide,500)});

/* ===== banner slider ===== */
(function(){var s=$$(".hsl"),d=$("#hd"),cur=0,tm;
 d.innerHTML=s.map(function(_,i){return'<b data-i="'+i+'"'+(i?"":' class="on"')+"></b>"}).join("");
 function show(n){cur=(n+s.length)%s.length;s.forEach(function(e,i){e.classList.toggle("on",i===cur)});$$("#hd b").forEach(function(e,i){e.classList.toggle("on",i===cur)})}
 function auto(){clearInterval(tm);tm=setInterval(function(){show(cur+1)},5000)}
 $("#hp").onclick=function(){show(cur-1);auto()};$("#hn").onclick=function(){show(cur+1);auto()};
 d.onclick=function(e){if(e.target.dataset.i){show(+e.target.dataset.i);auto()}};
 var x=0,h=$("#hero");h.addEventListener("touchstart",function(e){x=e.touches[0].clientX},{passive:true});
 h.addEventListener("touchend",function(e){var m=e.changedTouches[0].clientX-x;if(Math.abs(m)>40){show(cur+(m<0?1:-1));auto()}});
 h.addEventListener("mouseenter",function(){clearInterval(tm)});h.addEventListener("mouseleave",auto);
 auto();})();

/* ===== start ===== */
var lastOpen=isOpen();hoursBar();setInterval(function(){hoursBar();var o=isOpen();if(o!==lastOpen){lastOpen=o;if(step==="cart")sync()}},60000);
brs();top();sync();if(!saved)openOv("#ot");else promo();
})();
