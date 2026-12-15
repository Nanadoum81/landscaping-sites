/* E'Clips Salon — shared behaviour. Honest preview: no CRM, no fake booking, no fake call. */
(function(){
"use strict";
var PHONE="(602) 471-0227", PHONE_HREF="tel:+16024710227";
var VAGARO="https://www.vagaro.com/eclips/about";
var ADDRESS="7171 E Cave Creek Rd #2e, Carefree, AZ 85377";
/* hours by JS day: 0 Sun .. 6 Sat, [openHour, closeHour] or null */
var HOURS=[null,[9,18],[9,18],[9,18],[9,18],[9,18],[9,14]];
var DAYNAMES=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

function phoenixNow(){
  try{return new Date(new Date().toLocaleString("en-US",{timeZone:"America/Phoenix"}));}
  catch(e){return new Date();}
}
function fmtHour(h){return (h>12?h-12:h)+" "+(h>=12?"PM":"AM");}
function openStatus(){
  var now=phoenixNow(),d=now.getDay(),h=now.getHours()+now.getMinutes()/60,today=HOURS[d];
  if(today&&h>=today[0]&&h<today[1])return{open:true,text:"Open now · closes "+fmtHour(today[1])+" today"};
  for(var i=0;i<7;i++){
    var nd=(d+i)%7,nh=HOURS[nd];
    if(!nh)continue;
    if(i===0&&h<nh[0])return{open:false,text:"Closed now · opens "+fmtHour(nh[0])+" today"};
    if(i>0)return{open:false,text:"Closed now · opens "+fmtHour(nh[0])+" "+(i===1?"tomorrow":DAYNAMES[nd])};
  }
  return{open:false,text:"Call for hours"};
}

/* photos (real salon photos, embedded in photos.js so they always load) */
document.querySelectorAll("img[data-photo]").forEach(function(img){
  var key=img.getAttribute("data-photo");
  if(window.ECLIPS_PHOTOS&&window.ECLIPS_PHOTOS[key])img.src=window.ECLIPS_PHOTOS[key];
});

/* mobile nav */
var burger=document.querySelector(".burger"),nav=document.querySelector("nav");
if(burger&&nav)burger.addEventListener("click",function(){
  var on=nav.classList.toggle("on");
  burger.setAttribute("aria-expanded",on?"true":"false");
});

/* dynamic footer + status spots */
var st=openStatus();
document.querySelectorAll("[data-open-status]").forEach(function(el){
  el.innerHTML='<span class="open-dot'+(st.open?"":" closed")+'"></span>'+st.text;
});
document.querySelectorAll("[data-year]").forEach(function(el){el.textContent=new Date().getFullYear();});
document.querySelectorAll("[data-today-hours]").forEach(function(el){
  var d=phoenixNow().getDay(),t=HOURS[d];
  el.textContent=t?("Today ("+DAYNAMES[d]+"): "+fmtHour(t[0])+" – "+fmtHour(t[1])):("Today ("+DAYNAMES[d]+"): Closed");
});
document.querySelectorAll(".hours [data-day]").forEach(function(row){
  if(+row.getAttribute("data-day")===phoenixNow().getDay())row.classList.add("today");
});

/* ---------- Veda, AI receptionist (honest preview panel) ---------- */
var KB=[
 {k:["hour","open","close","when"],a:"We're open Monday to Friday, 9 AM to 6 PM, and Saturday 9 AM to 2 PM. We're closed on Sundays. Right now: "+st.text+"."},
 {k:["where","address","located","direction","find"],a:"You'll find us at "+ADDRESS+". Tap “Visit” for directions."},
 {k:["book","appointment","schedule","reserve"],a:"Booking is on Vagaro, or call us at "+PHONE+" and we'll take care of you. You can also use the Book page here to put your request together first — it hands you off to Vagaro or the phone, nothing is booked until you confirm there."},
 {k:["price","cost","how much","charge"],a:"I don't quote prices — they depend on your hair and the service. Call "+PHONE+" and we'll give you an honest answer for exactly what you need."},
 {k:["color","colour","goldwell","highlight","balayage"],a:"We use Goldwell color — oil-based, ammonia-free and fade resistant, for the most natural-looking color we know. Erica and Cindy are our colorists."},
 {k:["extension"],a:"Cindy Semilia is our extensions pro. Call "+PHONE+" to talk through length, match and timing."},
 {k:["smooth","keratin","perm","hydration","treatment"],a:"Cindy offers smoothing treatments, and the salon also does perms and hydration treatments. Call "+PHONE+" for details."},
 {k:["cut","trim","style","haircut"],a:"Haircuts are what we do every day — trims to a whole new look. Book on Vagaro or call "+PHONE+"."},
 {k:["erica","owner"],a:"Erica Meshinsky is our owner — a San Francisco native and a stylist for decades, still excited to perform her craft."},
 {k:["cindy"],a:"Cindy Semilia is a talented colorist, a pro at extension services, and offers smoothing treatments."},
 {k:["lisa"],a:"Lisa Mayhew is one of our stylists — not short on talent, and you'll be instantly comfortable in her presence."},
 {k:["kerri","reception"],a:"Kerri Long is our receptionist. Her warm spirit makes everyone who comes through our door feel right at home."},
 {k:["phone","call","number","contact"],a:"Call us at "+PHONE+" during salon hours."},
 {k:["nail","massage","wax","facial"],a:"We're a hair salon — cuts, Goldwell color, highlights, extensions, smoothing, perms and hydration treatments. For anything else, call "+PHONE+" and ask."},
 {k:["hello","hi","hey"],a:"Hi, I'm Veda, E'Clips' AI receptionist. Ask me about hours, services, our stylists, or how to book."}
];
function vedaAnswer(q){
  var s=q.toLowerCase();
  for(var i=0;i<KB.length;i++)for(var j=0;j<KB[i].k.length;j++)
    if(s.indexOf(KB[i].k[j])>-1)return KB[i].a;
  return "I don't want to guess on that one. Call the salon at "+PHONE+" during hours, or book on Vagaro, and a real person will help.";
}

var fab=document.createElement("button");
fab.className="veda-fab";fab.type="button";
fab.innerHTML="Ask <em>Veda</em> · AI receptionist";
fab.setAttribute("aria-haspopup","dialog");
var panel=document.createElement("div");
panel.className="veda-panel";panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Veda, AI receptionist preview");
panel.innerHTML=
 '<div class="veda-head"><button class="veda-close" type="button" aria-label="Close">×</button>'+
 '<h3>Meet <em>Veda</em></h3><p>E\'Clips\' AI receptionist — preview panel.<br>She answers everyday questions here; booking is by Vagaro or phone.</p></div>'+
 '<div class="veda-log" aria-live="polite"><div class="msg bot">Hi, I\'m Veda. Ask me about hours, Goldwell color, our stylists, or how to book.</div></div>'+
 '<div class="veda-chips">'+
 ["What are your hours?","How do I book?","What color do you use?","Where are you?"].map(function(q){
   return '<button type="button">'+q+'</button>';}).join("")+'</div>'+
 '<form class="veda-form"><input type="text" placeholder="Ask Veda…" aria-label="Ask Veda"><button type="submit">Ask</button></form>';
document.body.appendChild(fab);document.body.appendChild(panel);
var log=panel.querySelector(".veda-log");
function say(text,me){
  var d=document.createElement("div");d.className="msg "+(me?"me":"bot");d.textContent=text;
  log.appendChild(d);log.scrollTop=log.scrollHeight;
}
function ask(q){if(!q.trim())return;say(q,true);setTimeout(function(){say(vedaAnswer(q),false);},280);}
fab.addEventListener("click",function(){panel.classList.add("on");fab.style.display="none";panel.querySelector("input").focus();});
panel.querySelector(".veda-close").addEventListener("click",function(){panel.classList.remove("on");fab.style.display="";});
panel.querySelectorAll(".veda-chips button").forEach(function(b){
  b.addEventListener("click",function(){ask(b.textContent);});
});
panel.querySelector(".veda-form").addEventListener("submit",function(e){
  e.preventDefault();var inp=panel.querySelector("input");ask(inp.value);inp.value="";
});
})();
