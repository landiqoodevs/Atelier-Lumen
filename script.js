/* ===== CONFIG (placeholders – replace before launch) ===== */
const SITE={name:"Atelier Lumen",tag:"A fictional demo studio. All names, text and contact details are placeholders.",
whatsapp:"910000000000",phone:"+910000000000",email:"hello@example.com",instagram:"https://instagram.com/",address:"Studio address placeholder, City, India"};
/* ===== DATA ===== */
const CATS={wed:"Weddings",pre:"Pre-Weddings",fash:"Fashion",port:"Portraits",fam:"Maternity & Family",evt:"Events",com:"Commercial"};
const SERVICES=[
["Wedding Photography","wed","Unhurried, candid coverage of ceremonies, families and the in-between moments.",["Full-day coverage","Candid and portrait mix","Curated online gallery","Album design on request"]],
["Pre-Wedding Photography","pre","Relaxed sessions in places that mean something to the two of you.",["Location planning","Styling guidance","Golden-hour scheduling","Edited selects"]],
["Fashion & Editorial","fash","Considered, magazine-style imagery for models, designers and brands.",["Concept and mood board","Studio or location","Retouched selects","Usage licensing"]],
["Portrait Photography","port","Honest portraits for individuals, creatives and professionals.",["Guided posing","Wardrobe advice","Natural or studio light","Retouched selects"]],
["Maternity & Family","fam","Gentle, warm sessions that hold a season of life still.",["Home or outdoor","Multi-generation groups","Newborn-friendly pacing","Printed keepsakes"]],
["Events & Celebrations","evt","Reportage coverage of launches, birthdays and gatherings.",["Flexible hours","Fast-turnaround highlights","Group portraits","Full gallery"]],
["Commercial & Product","com","Clean, deliberate imagery for catalogues, campaigns and brands.",["Shot list planning","Studio lighting","Lifestyle styling","Web-ready exports"]],
["Cinematic Films","wed","Short films that carry sound, movement and feeling.",["Highlight film","Teaser cut","Licensed music","Social-ready edits"]]];
const PROJ=[
["Aarav & Meera","wed","Udaipur","A three-day celebration told through light, colour and quiet in-between glances.",30],
["Saffron Hour","pre","Jaipur","An evening session among old walls as the sun went down.",24],
["Studio No. 4","fash","Mumbai","An editorial series on texture, drape and stillness.",345],
["The Quiet Portrait","port","Delhi","Simple light, a window and a patient conversation.",18],
["Four Generations","fam","Chandigarh","A family gathered in a courtyard, at their own pace.",38],
["Waiting for Her","fam","Pune","A maternity session in soft morning light.",12],
["Diwali Soirée","evt","Bengaluru","An evening of lamps, laughter and long tables.",42],
["Clay & Brass","com","Ahmedabad","Handmade homeware shot for a product catalogue.",28],
["Sangeet Night","wed","Lucknow","Dance, music and a very loud family.",350],
["Terrace Light","pre","Goa","A couple, a rooftop and a sea breeze.",8]].map((p,i)=>({id:"p"+(i+1),title:p[0],cat:p[1],loc:p[2]+" (placeholder)",desc:p[3],hue:p[4]}));
const TESTI=[["“They noticed the moments we would have missed. Opening the gallery felt like reliving the day.”","Client Name Placeholder","Wedding"],["“Easy, calm and unfussy. We looked like ourselves.”","Client Name Placeholder","Family"],["“Exactly the campaign look we described, delivered on time.”","Brand Placeholder","Commercial"]];
/* ===== HELPERS ===== */
const $=s=>document.querySelector(s),app=$("#app");
const ph=(h,i=0,l="Demo image")=>{const a=h+i*17;return `<div class="ph" style="background:linear-gradient(${150+i*35}deg,hsl(${a%360} 22% ${58+(i%3)*8}%),hsl(${(a+25)%360} 28% ${30+(i%4)*7}%))" role="img" aria-label="${l}"><b>Demo photo</b></div>`};
const wa=t=>`https://wa.me/${SITE.whatsapp}${t?"?text="+encodeURIComponent(t):""}`;
const isPh=()=>/^91?0+$/.test(SITE.whatsapp)||SITE.whatsapp==="910000000000";
const cta=`<a class="btn p" href="#contact">Book a Session</a>`;
const waBtn=(t="Hello! I would like to enquire about a photography session.")=>`<a class="btn" href="${wa(t)}" target="_blank" rel="noopener">WhatsApp Us</a>`;
const ratios=["4/5","3/4","1/1","4/5","5/4","4/5"];
const tile=(p,cls="",i=0)=>`<a class="tile rev ${cls}" href="#${p.id}" style="--r:${ratios[i%6]}"><div class="fr">${ph(p.hue,i,p.title+" cover (demo)")}</div><div class="cap"><span><strong>${p.title}</strong>${CATS[p.cat]} · ${p.loc}</span><span class="link" style="align-self:end">View Story</span></div></a>`;
/* ===== PAGES ===== */
const pages={
home(){const f=PROJ.slice(0,5);return `
<section class="hero"><div class="bg">${ph(30,0,"Hero photograph (demo)")}</div><div class="wrap"><span class="eyebrow" style="color:#eee">${SITE.name} · Editorial Photography</span><h1>Every Frame<br><em>Holds a Story.</em></h1><p>Thoughtfully captured moments, beautifully told through photography and film.</p><a class="btn" href="#work">Explore Portfolio</a> ${cta}</div><span class="scroll">Scroll</span></section>
<section><div class="wrap"><span class="eyebrow">Selected work</span><h2 style="margin:10px 0 50px">Recent stories</h2><div class="grid">${tile(f[0],"c-a",0)}${tile(f[1],"c-b",1)}${tile(f[2],"c-c",2)}${tile(f[3],"c-d",3)}${tile(f[4],"c-e",4)}</div><p style="margin-top:50px"><a class="link" href="#work">All work</a></p></div></section>
<section class="alt"><div class="wrap split"><div class="rev"><span class="eyebrow">The studio</span><h2 style="margin:10px 0 22px">Quiet confidence,<br>honest light.</h2><p>We photograph people the way they actually are. Our approach is patient and unposed, built on conversation before the camera comes out. (Demo copy: replace with your own studio story.)</p><p><a class="link" href="#about">Discover Our Story</a></p></div><div class="fr rev">${ph(40,2,"Studio behind the scenes (demo)")}</div></div></section>
<section><div class="wrap"><span class="eyebrow">Services</span><h2 style="margin:10px 0 40px">What we photograph</h2><div class="svc">${SERVICES.map((s,i)=>`<a href="#services"><small>0${i+1}</small><h3>${s[0]}</h3><p>${s[2]}</p><span class="link">Explore Service</span></a>`).join("")}</div></div></section>
<section class="white"><div class="wrap"><span class="demo">Demo content</span><div style="margin-top:30px;display:grid;gap:60px">${TESTI.slice(0,1).map(t=>`<div><p class="quote">${t[0]}</p><p class="eyebrow">${t[1]} — ${t[2]}</p></div>`).join("")}</div></div></section>
<section><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:16px;margin-bottom:30px"><div><span class="eyebrow">Instagram</span><h2>Follow our journey</h2></div><a class="btn" href="${SITE.instagram}" target="_blank" rel="noopener">Follow on Instagram</a></div><div class="ig">${[0,1,2,3,4,5].map(i=>`<div>${ph(PROJ[i].hue,i+1,"Instagram preview (demo)")}</div>`).join("")}</div></div></section>
<section class="alt" style="text-align:center"><div class="wrap"><h2 style="max-width:760px;margin:0 auto 34px">Let’s Create Something Worth Remembering.</h2>${cta} ${waBtn()} <a class="btn" href="tel:${SITE.phone}">Call the Studio</a></div></section>`},
work(){return `<section class="page-top"><div class="wrap"><span class="eyebrow">Portfolio</span><h1 style="font-size:clamp(2.6rem,7vw,5rem)">Selected work</h1><div class="filters" role="group" aria-label="Filter portfolio"><button class="on" data-f="all">All Work</button>${Object.entries(CATS).map(([k,v])=>`<button data-f="${k}">${v}</button>`).join("")}</div><div class="mas" id="pg"></div></div></section>`},
services(){return `<section class="page-top"><div class="wrap"><span class="eyebrow">Services</span><h1 style="font-size:clamp(2.6rem,7vw,5rem)">How we can help</h1>${SERVICES.map((s,i)=>`<div class="svcrow split" id="s${i}"><div class="fr" style="aspect-ratio:3/2;order:${i%2}">${ph(PROJ[i].hue,i,s[0]+" (demo)")}</div><div><h2>${s[0]}</h2><p>${s[2]}</p><ul class="inc">${s[3].map(x=>`<li>${x}</li>`).join("")}</ul><a class="btn p" href="${wa("Hello! I would like a quote for: "+s[0])}" target="_blank" rel="noopener">Request a Quote</a> <a class="link" href="#work" style="margin-left:14px">See projects</a></div></div>`).join("")}</div></section>`},
about(){return `<section class="page-top"><div class="wrap"><span class="eyebrow">About</span><h1 style="font-size:clamp(2.6rem,7vw,5rem)">Photographs that feel like you.</h1><div class="split" style="margin-top:60px"><div class="fr">${ph(30,1,"Studio portrait (demo)")}</div><div><h2>Our philosophy</h2><p style="margin-top:18px">We believe good photographs come from trust. We spend time understanding the people, place and mood before shooting, then step back and let moments happen. (Demo copy.)</p><h3 style="margin-top:34px">Creative approach</h3><p>Natural light where possible, deliberate composition, restrained editing.</p></div></div><h2 style="margin:90px 0 30px">The team <span class="demo">Demo data</span></h2><div class="grid">${["Lead Photographer","Cinematographer","Studio Manager"].map((r,i)=>`<div class="rev" style="grid-column:span 4"><div style="aspect-ratio:4/5">${ph(20+i*30,i+2,r+" placeholder")}</div><p><strong style="font:400 1.4rem var(--serif)">Name Placeholder</strong><br><span class="eyebrow">${r}</span></p></div>`).join("")}</div><p style="margin-top:60px">${cta}</p></div></section>`},
contact(){return `<section class="page-top"><div class="wrap split" style="align-items:start"><div><span class="eyebrow">Contact · Booking</span><h1 style="font-size:clamp(2.6rem,7vw,4.5rem);margin:10px 0 24px">Tell us about your day.</h1><p>Prefer to talk? ${waBtn()} <a class="btn" href="tel:${SITE.phone}">Call</a></p><p class="eyebrow">${SITE.email}<br>${SITE.address}</p><div class="note">This is a frontend demo. Submitting opens WhatsApp with your details pre-filled; <b>you must press Send there</b>. Nothing is stored or emailed by this website.${isPh()?"<br><br><b>Studio number is a placeholder</b>, so WhatsApp will not reach a real studio until it is configured.":""}</div></div>
<form id="fm" novalidate><div class="hp"><label>Leave blank<input id="hp" tabindex="-1" autocomplete="off"></label></div>
<div><label for="n">Full name *</label><input id="n" autocomplete="name"><div class="err" id="e-n"></div></div>
<div class="row"><div><label for="ph">Phone *</label><input id="ph" type="tel" inputmode="tel" autocomplete="tel"><div class="err" id="e-ph"></div></div><div><label for="em">Email (optional)</label><input id="em" type="email" autocomplete="email"><div class="err" id="e-em"></div></div></div>
<div class="row"><div><label for="sv">Service *</label><select id="sv"><option value="">Select…</option>${SERVICES.map(s=>`<option>${s[0]}</option>`).join("")}</select><div class="err" id="e-sv"></div></div><div><label for="dt">Event / shoot date</label><input id="dt" type="date"></div></div>
<div><label for="lo">Location *</label><input id="lo"><div class="err" id="e-lo"></div></div>
<div><label for="ms">Message</label><textarea id="ms" rows="4"></textarea></div>
<button class="btn p" type="submit">Continue on WhatsApp</button><div id="res" role="status" aria-live="polite"></div></form></div></section>`}};
function project(id){const i=PROJ.findIndex(p=>p.id===id);if(i<0)return null;const p=PROJ[i],pv=PROJ[(i+PROJ.length-1)%PROJ.length],nx=PROJ[(i+1)%PROJ.length],rel=PROJ.filter(x=>x.cat===p.cat&&x.id!==id).concat(PROJ.filter(x=>x.cat!==p.cat)).slice(0,3);
return `<section class="page-top"><div class="wrap"><a class="link" href="#work">← Portfolio</a><h1 style="font-size:clamp(2.6rem,7vw,5rem);margin:30px 0 10px">${p.title}</h1><p class="eyebrow">${CATS[p.cat]} · ${p.loc}</p><p style="max-width:560px;color:var(--grey)">${p.desc}</p><p>${waBtn("Hello! I loved the project “"+p.title+"” and would like to enquire about a similar session.")}</p>
<div class="gal" style="margin-top:40px">${[0,1,2,3,4,5].map(k=>`<button data-i="${k}" aria-label="Open image ${k+1}" style="aspect-ratio:${["4/5","1/1","5/4","3/4","4/5","1/1"][k]}">${ph(p.hue,k,p.title+" photograph "+(k+1)+" (demo)")}</button>`).join("")}</div>
<div class="pn"><a class="link" href="#${pv.id}">← ${pv.title}</a><a class="link" href="#${nx.id}">${nx.title} →</a></div></div></section>
<section class="alt"><div class="wrap"><h2 style="margin-bottom:34px">Related projects</h2><div class="grid">${rel.map((r,k)=>tile(r,"c-c",k)).join("")}</div></div></section>`}
/* ===== CHROME ===== */
const NAV=[["home","Home"],["work","Portfolio"],["services","Services"],["about","About"],["contact","Contact"]];
$("#logo").textContent=SITE.name;
$("#mn").innerHTML=NAV.map(n=>`<a href="#${n[0]}" data-n="${n[0]}">${n[1]}</a>`).join("")+`<a class="btn p" href="#contact">Book a Session</a>`;
$("#ft").innerHTML=`<div class="wrap"><div class="fg"><div><div class="logo" style="color:#fff">${SITE.name}</div><p style="font-size:.9rem;max-width:300px">${SITE.tag}</p></div><div><h4>Explore</h4><ul>${NAV.map(n=>`<li><a href="#${n[0]}">${n[1]}</a></li>`).join("")}</ul></div><div><h4>Services</h4><ul>${SERVICES.slice(0,5).map(s=>`<li><a href="#services">${s[0]}</a></li>`).join("")}</ul></div><div><h4>Contact</h4><ul><li><a href="tel:${SITE.phone}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a></li><li>${SITE.address}</li></ul></div></div><p style="margin-top:40px;font-size:.78rem;color:#9a958c">© ${new Date().getFullYear()} ${SITE.name}. Demo site with placeholder content.</p></div>`;
const mn=$("#mn"),bg=$("#bg");const closeM=()=>{mn.classList.remove("open");bg.setAttribute("aria-expanded","false")};
bg.onclick=()=>{const o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
addEventListener("scroll",()=>$("#hd").classList.toggle("s",scrollY>40),{passive:true});
/* ===== ROUTER ===== */
let io;function observe(){io&&io.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".rev").forEach(el=>io.observe(el))}
function route(){closeM();let h=location.hash.slice(1)||"home",html,key=h;
if(/^p\d+$/.test(h)){html=project(h);if(!html){h="home"}}
if(!html){if(!pages[h])h="home";html=pages[h]();}
app.innerHTML=`<div class="view">${html}</div>`;scrollTo(0,0);
document.querySelectorAll("[data-n]").forEach(a=>a.classList.toggle("on",a.dataset.n===(key.startsWith("p")&&/^p\d+$/.test(key)?"work":h)));
const t={home:"Editorial Photography Studio",work:"Portfolio",services:"Services",about:"About",contact:"Contact & Booking"};const pr=PROJ.find(p=>p.id===h);
document.title=(pr?pr.title:t[h])+" — "+SITE.name+" (Demo)";
if(h==="work")initWork();if(pr)initGallery(pr);if(h==="contact")initForm();observe()}
addEventListener("hashchange",route);
function initWork(){const g=$("#pg");const draw=f=>{const l=PROJ.filter(p=>f==="all"||p.cat===f);g.innerHTML=l.length?l.map((p,i)=>tile(p,"",i)).join(""):"<p>No projects in this category yet.</p>";observe()};draw("all");
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.toggle("on",x===b));draw(b.dataset.f)})}
/* ===== LIGHTBOX ===== */
let cur=0,P=null;const lb=$("#lb");
function show(){$("#lbi").innerHTML=ph(P.hue,cur,P.title+" photograph "+(cur+1)+" (demo)");$("#lct").textContent=(cur+1)+" / 6"}
function initGallery(p){P=p;document.querySelectorAll(".gal button").forEach(b=>b.onclick=()=>{cur=+b.dataset.i;show();lb.classList.add("open");lb.querySelector(".x").focus()})}
const step=d=>{cur=(cur+d+6)%6;show()},closeL=()=>lb.classList.remove("open");
lb.querySelector(".x").onclick=closeL;lb.querySelector(".pv").onclick=()=>step(-1);lb.querySelector(".nx").onclick=()=>step(1);
lb.onclick=e=>{if(e.target===lb)closeL()};
addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return;if(e.key==="Escape")closeL();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});
let sx=0;lb.addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d>0?-1:1)});
/* ===== FORM ===== */
function initForm(){const f=$("#fm");f.onsubmit=e=>{e.preventDefault();const v=id=>$("#"+id).value.trim(),er={};
if($("#hp").value)return;
if(v("n").length<2)er.n="Please enter your name.";
const d=v("ph").replace(/[\s\-()]/g,"");if(!/^\+?\d{8,15}$/.test(d))er.ph="Enter a valid phone number (8–15 digits).";
if(v("em")&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("em")))er.em="Enter a valid email or leave blank.";
if(!v("sv"))er.sv="Please choose a service.";if(v("lo").length<2)er.lo="Please enter a location.";
["n","ph","em","sv","lo"].forEach(k=>$("#e-"+k).textContent=er[k]||"");if(Object.keys(er).length)return;
const m=`Hello! I would like to enquire about a photography session.\n\nName: ${v("n")}\nPhone: ${d}\nEmail: ${v("em")||"-"}\nService: ${v("sv")}\nDate: ${v("dt")||"-"}\nLocation: ${v("lo")}\nMessage: ${v("ms")||"-"}`;
const url=wa(m);const w=open(url,"_blank","noopener");
$("#res").innerHTML=`<div class="note">${w?"WhatsApp should now be open with your message ready. Press <b>Send</b> there to complete your enquiry.":"Your browser blocked the pop-up."} If nothing opened, <a class="link" href="${url}" target="_blank" rel="noopener">open WhatsApp</a> or copy your message: <button type="button" class="link" id="cp" style="background:none;border-width:0 0 1px;cursor:pointer">Copy message</button></div>`;
$("#cp").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(m).then(()=>$("#cp").textContent="Copied")}}}
route();
