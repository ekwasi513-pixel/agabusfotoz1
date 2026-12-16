/* ===== Agabus Fotoz – site script ===== */
const WA_NUMBER = "233540413454";      // 0540413454 in international format
const EMAIL = "Agabusfotoz@gmail.com";

/* ---------- Photo library (put files in /images) ---------- */
const IMG = f => `url("images/${f}")`;

const SERVICES = [
  { id:"event",    name:"Event Coverage",        cat:"Event",
    desc:"Worship nights, birthdays, conferences and celebrations — every key moment documented.",
    pics:["event-1.jpg","event-2.jpg"] },
  { id:"studio",   name:"Studio Session",        cat:"Studio Session",
    desc:"Clean, dramatic studio lighting for portraits, branding and creative concepts.",
    pics:["studio-1.jpg","studio-2.jpg","studio-3.jpg","studio-4.jpg","studio-5.jpg","studio-6.jpg"] },
  { id:"wedding",  name:"Wedding & Engagement",  cat:"Wedding & Engagement",
    desc:"From traditional engagement to white wedding, we tell your love story beautifully.",
    pics:["wedding-1.jpg","wedding-6.jpg","wedding-2.jpg","engagement-1.jpg","wedding-5.jpg","wedding-4.jpg","wedding-3.jpg"] },
  { id:"outdoor",  name:"Outdoor Shoot",         cat:"Outdoor",
    desc:"Natural light, lush locations and vibrant colours for birthdays, lifestyle and fashion.",
    pics:["outdoor-1.jpg","outdoor-2.jpg","outdoor-3.jpg","outdoor-4.jpg"] },
  { id:"kids",     name:"Kids Photoshoot",       cat:"Kids",
    desc:"Playful, adorable portraits that freeze those precious early years.",
    pics:["kids-1.jpg","kids-2.jpg","kids-3.jpg","kids-4.jpg"] },
  { id:"model",    name:"Model Shoot",           cat:"Model",
    desc:"Editorial and fashion-forward shoots to build a standout portfolio.",
    pics:["model-1.jpg","model-4.jpg","model-2.jpg","model-3.jpg","model-5.jpg","model-6.jpg","model-7.jpg","model-8.jpg"] },
  { id:"graduation", name:"Graduation",          cat:"Graduation",
    desc:"Cap, gown and kente — celebrate your hard-earned achievement in style.",
    pics:["graduation-1.jpg","graduation-2.jpg","graduation-3.jpg","graduation-4.jpg","graduation-5.jpg"] },
  { id:"maternity", name:"Maternity Shoot",     cat:"Maternity",
    desc:"Elegant, glowing portraits that celebrate the beauty of motherhood-to-be.",
    pics:["maternity-1.jpg","maternity-2.jpg","maternity-3.jpg"] }
];

/* Hero slides, shown one after another */
const HERO = [
  ["event-1.jpg","Event Coverage"],
  ["studio-1.jpg","Studio Session"],
  ["wedding-1.jpg","Wedding & Engagement"],
  ["outdoor-3.jpg","Outdoor Shoot"],
  ["kids-2.jpg","Kids Photoshoot"],
  ["model-1.jpg","Model Shoot"],
  ["graduation-1.jpg","Graduation"],
  ["maternity-1.jpg","Maternity Shoot"]
];

/* Gallery list */
const GALLERY = [];
SERVICES.forEach(s => s.pics.forEach(p => GALLERY.push({ file:p, cat:s.cat })));
const GALLERY_ALL = GALLERY.filter((g, n) => GALLERY.findIndex(x => x.file === g.file) === n);

/* ---------- Pricing (from the price guide) ---------- */
const PRICING = {
  event: {
    label:"Events", express:0, hasVideo:true, deposit:0.7,
    packs:[
      { name:"Funeral · Pack 1", p:1500, pv:2500, items:["1 Day","Pen drive"] },
      { name:"Funeral · Pack 2", p:2000, pv:4000, items:["2 Days","Pen drive"], pop:true },
      { name:"Funeral · Pack 3", p:2000, pv:6000, items:["2 Days","Pen drive","Drone service"] },
      { name:"Thanksgiving Service", p:1500, items:["50 Edited softcopies","5 Retouch softcopies","Pen drive","16×20 Picture frame"] }
    ],
    notes:["Church programs and other events will be communicated.",
      "70% payment required to secure your booking; balance before or on the event day.",
      "All projects are delivered within 1 week.",
      "Cancelling within 24 hours: 10% of the amount paid is deducted as a penalty.",
      "All items are released after final payment.",
      "Money paid is not refundable."]
  },
  studio: {
    label:"Studio", express:100, deposit:0.5,
    packs:[
      { name:"Pack 1", price:250, items:["2 Outfits", "6 Pictures"] },
      { name:"Pack 2", price:450, items:["3 Outfits", "10 Pictures"], pop:true },
      { name:"Pack 3", price:550, items:["4 Outfits", "12 Pictures"] }
    ],
    notes:[
      "50% upfront payment required to secure a slot.",
      "Book at least 4 days in advance (3 days editing process).",
      "Express shoot (1, 2 or 3 days to the event/birthday): extra GH₵ 100.",
      "Clients receive their work a day before their birthday.",
      "Money paid is not refundable."]
  },
  wedding: {
    label:"Wedding & Engagement", express:0, hasVideo:true, deposit:0.7,
    packs:[
      { name:"Pack 1", p:1500, pv:2500, items:["1 Day","1 × 16×20 Picture Frame","50 Edited Softcopies","5 Retouch Softcopies","Pen drive","Thank you flyer"] },
      { name:"Pack 2", p:2000, pv:3000, items:["2 Days","1 × 16×20 Picture Frame","80 Edited Softcopies","10 Retouch Softcopies","Pen drive","Thank you flyer"] },
      { name:"Pack 3", p:2500, pv:3800, pop:true, items:["3 Days","5 Free Pre-Wedding Shoots","1 × 16×20 + 1 × 12×16 Frame","100 Edited Softcopies","15 Retouch Softcopies","2 Minute Trailer","Pen drive","Thank you flyer"] },
      { name:"Pack 4", p:4500, pv:6500, items:["3 Days","5 Free Pre-Wedding Shoots","2 × 16×20 Picture Frames","200 Edited Softcopies","20 Retouch Softcopies","Photobook","3 Minute Trailer","Drone Services","Pen drive","Thank you flyer"] }
    ],
    notes:["70% payment required to secure your booking; balance before or on the event day.",
      "Retouched pictures: 3 days. Full project: 3 weeks.",
      "Cancelling within 24 hours: 10% of the amount paid is deducted as a penalty.",
      "All items are released after final payment.",
      "Money paid is not refundable."]
  },
  outdoor: {
    label:"Outdoor", express:100, deposit:0.5,
    packs:[
      { name:"Pack 1", price:300, items:["2 Outfits", "6 Pictures"] },
      { name:"Pack 2", price:500, items:["3 Outfits", "10 Pictures"], pop:true },
      { name:"Pack 3", price:600, items:["4 Outfits", "12 Pictures"] }
    ],
    notes:[
      "50% upfront payment required to secure a slot.",
      "Book at least 4 days in advance (3 days editing process).",
      "Express shoot (1, 2 or 3 days to the event/birthday): extra GH₵ 100.",
      "Clients receive their work a day before their birthday.",
      "Money paid is not refundable."]
  },
  kids: {
    label:"Kids", express:150, deposit:0.5,
    packs:[
      { name:"Pack 1", price:350, items:["2 Outfits", "6 Pictures"] },
      { name:"Pack 2", price:550, items:["3 Outfits", "10 Pictures"], pop:true },
      { name:"Pack 3", price:650, items:["4 Outfits", "12 Pictures"] }
    ],
    notes:[
      "50% upfront payment required to secure a slot.",
      "Book at least 4 days in advance (3 days editing process).",
      "Express shoot (1, 2 or 3 days to the event/birthday): extra GH₵ 150.",
      "Clients receive their work a day before their birthday.",
      "Money paid is not refundable."]
  },
  model: {
    label:"Model", express:100, deposit:0.5,
    packs:[
      { name:"Pack 1", price:400, items:["2 Outfits", "6 Pictures"] },
      { name:"Pack 2", price:650, items:["3 Outfits", "10 Pictures"], pop:true }
    ],
    notes:[
      "50% upfront payment required to secure a slot.",
      "Book at least 4 days in advance (3 days editing process).",
      "Express shoot (1, 2 or 3 days to the event/birthday): extra GH₵ 100.",
      "Clients receive their work a day before their birthday.",
      "Money paid is not refundable."]
  },
  graduation: {
    label:"Graduation", express:0, deposit:0.5,
    packs:[
      { name:"Basic Pack",  price:200, items:["2 Retouch","3 Edited Pictures"] },
      { name:"Silver Pack", price:350, items:["3 Retouch","4 Edited Pictures"], pop:true },
      { name:"Gold Pack",   price:450, items:["4 Retouch","6 Edited Pictures"] }
    ],
    notes:["50% upfront payment required to secure a slot.","Money paid is not refundable."]
  },
  maternity: {
    label:"Maternity", express:100, deposit:0.5,
    packs:[
      { name:"Pack 1", price:350, items:["2 Outfits", "6 Pictures"] },
      { name:"Pack 2", price:550, items:["3 Outfits", "10 Pictures"], pop:true },
      { name:"Pack 3", price:650, items:["4 Outfits", "12 Pictures"] }
    ],
    notes:[
      "50% upfront payment required to secure a slot.",
      "Book at least 4 days in advance (3 days editing process).",
      "Express shoot (1, 2 or 3 days to the event/birthday): extra GH₵ 100.",
      "Clients receive their work a day before their birthday.",
      "Money paid is not refundable."]
  }
};
const cedi = n => "GH₵ " + n.toLocaleString("en-GH");
const $ = s => document.querySelector(s);

/* ---------- Nav ---------- */
const nav = $("#nav"), burger = $("#burger"), menu = $("#menu"), toTop = $("#toTop");
addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", scrollY > 60);
  toTop.classList.toggle("show", scrollY > 700);
});
burger.onclick = () => { burger.classList.toggle("open"); menu.classList.toggle("open"); };
menu.querySelectorAll("a").forEach(a => a.onclick = () => { burger.classList.remove("open"); menu.classList.remove("open"); });
$("#yr").textContent = new Date().getFullYear();

/* ---------- Hero slideshow ---------- */
(function hero(){
  const wrap = $("#heroSlides"), dots = $("#heroDots"), tag = $("#slideTag");
  let i = 0, timer;
  HERO.forEach(([f], n) => {
    const s = document.createElement("div");
    s.className = "slide"; s.style.setProperty("--img", IMG(f));
    wrap.appendChild(s);
    const d = document.createElement("button");
    d.setAttribute("aria-label", "Slide " + (n+1));
    d.onclick = () => { go(n); restart(); };
    dots.appendChild(d);
  });
  const slides = wrap.children, dts = dots.children;
  function go(n){
    slides[i].classList.remove("active"); dts[i].classList.remove("active");
    i = (n + HERO.length) % HERO.length;
    slides[i].classList.add("active"); dts[i].classList.add("active");
    tag.style.opacity = 0;
    setTimeout(() => { tag.textContent = HERO[i][1]; tag.style.opacity = 1; }, 300);
  }
  const restart = () => { clearInterval(timer); timer = setInterval(() => go(i+1), 5500); };
  go(0); restart();
})();

/* ---------- Service cards ---------- */
(function services(){
  const grid = $("#serviceGrid");
  SERVICES.forEach((s, n) => {
    const c = document.createElement("article");
    c.className = "card reveal"; c.tabIndex = 0;
    c.innerHTML = `<div class="bg"></div><span class="num">0${n+1}</span>
      <div class="info"><h3>${s.name}</h3><p>${s.desc}</p><span class="link">Book this service →</span></div>`;
    const bg = c.querySelector(".bg");
    let k = 0;
    bg.style.setProperty("--img", IMG(s.pics[0]));
    if (s.pics.length > 1) setInterval(() => { k = (k+1) % s.pics.length; bg.style.setProperty("--img", IMG(s.pics[k])); }, 4200 + n*400);
    const pick = () => { $("#fService").value = s.id; fillPackages(); updateEstimate(); location.hash = "booking"; };
    c.onclick = pick; c.onkeydown = e => { if (e.key === "Enter") pick(); };
    grid.appendChild(c);
  });
})();

/* ---------- Gallery carousel ---------- */
(function gallery(){
  const stage = $("#stage"), thumbs = $("#thumbs"), cap = $("#stageCat"), filters = $("#filters");
  let list = GALLERY_ALL, i = 0, timer, filter = "All";

  ["All", ...SERVICES.map(s => s.cat)].forEach(c => {
    const b = document.createElement("button");
    b.className = "chip" + (c === "All" ? " active" : ""); b.textContent = c;
    b.onclick = () => {
      filter = c;
      filters.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
      list = c === "All" ? GALLERY_ALL : GALLERY.filter(g => g.cat === c);
      build();
    };
    filters.appendChild(b);
  });

  function build(){
    stage.innerHTML = ""; thumbs.innerHTML = "";
    list.forEach((g, n) => {
      const p = document.createElement("div");
      p.className = "pic"; p.style.setProperty("--img", IMG(g.file));
      p.onclick = () => openLightbox(g.file);
      stage.appendChild(p);
      const t = document.createElement("button");
      t.style.setProperty("--img", IMG(g.file)); t.setAttribute("aria-label", g.cat);
      t.onclick = () => { show(n); restart(); };
      thumbs.appendChild(t);
    });
    i = 0; show(0); restart();
  }
  function show(n){
    i = (n + list.length) % list.length;
    [...stage.children].forEach((e, k) => e.classList.toggle("active", k === i));
    [...thumbs.children].forEach((e, k) => e.classList.toggle("active", k === i));
    cap.textContent = list[i].cat;
    const t = thumbs.children[i]; if (t) thumbs.scrollTo({ left: t.offsetLeft - 120, behavior:"smooth" });
  }
  const restart = () => { clearInterval(timer); if (list.length > 1) timer = setInterval(() => show(i+1), 4200); };
  $("#prev").onclick = () => { show(i-1); restart(); };
  $("#next").onclick = () => { show(i+1); restart(); };
  build();
})();

/* Lightbox */
function openLightbox(f){ $("#lbImg").src = "images/" + f; $("#lightbox").hidden = false; }
$("#lbClose").onclick = () => $("#lightbox").hidden = true;
$("#lightbox").onclick = e => { if (e.target.id === "lightbox") e.currentTarget.hidden = true; };
addEventListener("keydown", e => { if (e.key === "Escape") $("#lightbox").hidden = true; });

/* ---------- Pricing tabs ---------- */
(function pricing(){
  const tabs = $("#priceTabs"), cards = $("#priceCards"), notes = $("#priceNotes"), tog = $("#wedToggle");
  let cur = Object.keys(PRICING)[0], mode = "p";
  Object.entries(PRICING).forEach(([k, v]) => {
    const b = document.createElement("button");
    b.className = "chip" + (k === cur ? " active" : ""); b.textContent = v.label;
    b.onclick = () => { cur = k; tabs.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b)); render(); };
    tabs.appendChild(b);
  });
  tog.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    mode = b.dataset.mode;
    tog.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b)); render();
  });
  function render(){
    const d = PRICING[cur];
    tog.hidden = !d.hasVideo;
    cards.innerHTML = d.packs.map((p, n) => `
      <div class="price ${p.pop ? "pop" : ""}" style="animation-delay:${n*.08}s">
        <h3>${p.name}</h3>
        <div class="amt">${cedi(d.hasVideo ? ((mode === "pv" && p.pv) ? p.pv : p.p) : p.price)}${d.hasVideo ? `<br><small>${(mode === "pv" && p.pv) ? "Pictures & videos" : "Pictures only"}</small>` : ""}</div>
        <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
        <a href="#booking" class="btn btn-sm" data-svc="${cur}" data-pack="${n}">Book ${p.name}</a>
      </div>`).join("");
    cards.querySelectorAll("a[data-svc]").forEach(a => a.onclick = () => {
      $("#fService").value = a.dataset.svc; fillPackages();
      const opts = [...$("#fPackage").options].filter(o => o.dataset.idx === a.dataset.pack);
      const want = (d.hasVideo && mode === "pv" && opts.find(o => o.dataset.vid === "1")) || opts.find(o => o.dataset.vid !== "1");
      if (want) $("#fPackage").value = want.value;
      updateEstimate();
    });
    notes.innerHTML = d.notes.map(n => `<li>${n}</li>`).join("");
  }
  render();
})();

/* ---------- Booking form ---------- */
const fService = $("#fService"), fPackage = $("#fPackage"), fDate = $("#fDate"), est = $("#estimate"), err = $("#formError");

SERVICES.forEach(s => fService.add(new Option(s.name, s.id)));
fDate.min = new Date().toISOString().split("T")[0];

function fillPackages(){
  const id = fService.value, d = PRICING[id];
  fPackage.innerHTML = "";
  if (!d){ fPackage.add(new Option("Custom quote – let's discuss", "custom")); return; }
  d.packs.forEach((p, n) => {
    if (d.hasVideo){
      const a = new Option(`${p.name} – Pictures only (${cedi(p.p)})`, `${p.name} Pictures only|${p.p}`); a.dataset.idx = n; fPackage.add(a);
      if (p.pv){ const b = new Option(`${p.name} – Pictures & Videos (${cedi(p.pv)})`, `${p.name} Pictures & Videos|${p.pv}`); b.dataset.idx = n; b.dataset.vid = "1"; fPackage.add(b); }
    } else {
      const o = new Option(`${p.name} – ${p.items.join(", ")} (${cedi(p.price)})`, `${p.name}|${p.price}`); o.dataset.idx = n; fPackage.add(o);
    }
  });
}
function estimate(){
  const d = PRICING[fService.value];
  if (!d || fPackage.value === "custom") return null;
  const base = +fPackage.value.split("|")[1];
  const extra = $("#fExpress").value === "Yes" ? d.express : 0;
  const dep = d.deposit || 0.5;
  return { base, extra, total: base + extra, deposit: Math.round((base + extra) * dep), pct: dep * 100 };
}
function updateEstimate(){
  const e = estimate();
  est.classList.toggle("show", !!e);
  if (e) est.innerHTML = `Estimated total: <b>${cedi(e.total)}</b>${e.extra ? ` (includes ${cedi(e.extra)} express fee)` : ""} · Deposit to secure slot (${e.pct}%): <b>${cedi(e.deposit)}</b>`;
}
fService.onchange = () => { fillPackages(); updateEstimate(); };
fPackage.onchange = updateEstimate;
$("#fExpress").onchange = updateEstimate;
fillPackages();

function buildMessage(){
  const g = id => $(id).value.trim();
  const svc = SERVICES.find(s => s.id === fService.value).name;
  const pkgText = fPackage.selectedOptions[0].text;
  const e = estimate();
  return [
    "Hello Agabus Fotoz, I'd like to make a booking.", "",
    `Name: ${g("#fName")}`,
    `Phone: ${g("#fPhone")}`,
    g("#fEmail") && `Email: ${g("#fEmail")}`,
    `Service: ${svc}`,
    `Package: ${pkgText}`,
    `Date: ${g("#fDate")}${g("#fTime") ? " at " + g("#fTime") : ""}`,
    `Express: ${$("#fExpress").value}`,
    e && `Estimated total: ${cedi(e.total)}`,
    g("#fMsg") && `Details: ${g("#fMsg")}`
  ].filter(x => x !== false && x !== "" && x !== undefined && x !== null).join("\n");
}
function valid(){
  const bad = [];
  if (!$("#fName").value.trim()) bad.push("your name");
  if (!/^[+\d][\d\s-]{7,}$/.test($("#fPhone").value.trim())) bad.push("a valid phone number");
  if (!fDate.value) bad.push("a preferred date");
  err.hidden = !bad.length;
  if (bad.length) err.textContent = "Please provide " + bad.join(", ") + ".";
  return !bad.length;
}
/* ---- Save booking to Supabase (if configured), then open WhatsApp / email ---- */
const saveMsg = $("#saveMsg");
function dbClient(){
  const c = window.SUPABASE_CONFIG;
  if (!c || !c.url || !c.anonKey || c.url.includes("YOUR_") || !window.supabase) return null;
  return window.supabase.createClient(c.url, c.anonKey);
}
async function saveBooking(){
  const db = dbClient();
  if (!db) return "skipped";
  const g = id => $(id).value.trim();
  const e = estimate();
  const row = {
    name: g("#fName").slice(0,120), phone: g("#fPhone").slice(0,30),
    email: g("#fEmail") || null,
    service: SERVICES.find(s => s.id === fService.value).name,
    package: fPackage.selectedOptions[0].text.slice(0,200),
    preferred_date: g("#fDate") || null, preferred_time: g("#fTime") || null,
    express: $("#fExpress").value === "Yes",
    estimated_total: e ? e.total : null,
    message: g("#fMsg") ? g("#fMsg").slice(0,1000) : null
  };
  try{
    const res = await Promise.race([
      db.from("bookings").insert(row),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 6000))
    ]);
    return res.error ? "failed" : "saved";
  }catch(_){ return "failed"; }
}
function showSave(state){
  saveMsg.hidden = state === "skipped";
  saveMsg.classList.toggle("warn", state === "failed");
  saveMsg.textContent = state === "saved" ? "✓ Your booking request has been recorded."
    : state === "failed" ? "We couldn't record it online, but your message will still go to us directly." : "";
}
$("#bookForm").onsubmit = async ev => {
  ev.preventDefault();
  if (!valid()) return;
  const win = window.open("", "_blank");          // open now so pop-up blockers allow it
  const btn = ev.submitter; if (btn){ btn.disabled = true; btn.textContent = "Sending…"; }
  const state = await saveBooking(); showSave(state);
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
  if (win) win.location = url; else location.href = url;
  if (btn){ btn.disabled = false; btn.textContent = "Send via WhatsApp"; }
};
$("#mailBtn").onclick = async () => {
  if (!valid()) return;
  showSave(await saveBooking());
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Booking Request – " + $("#fName").value.trim())}&body=${encodeURIComponent(buildMessage())}`;
};

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold:.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- 3-second loading screen ---------- */
(function loader(){
  const el = $("#loader"), bar = $("#loadBar"), pct = $("#loadPct"), DUR = 3000, t0 = performance.now();
  function tick(now){
    const p = Math.min((now - t0) / DUR, 1);
    bar.style.width = (p * 100) + "%"; pct.textContent = Math.round(p * 100);
    if (p < 1) return requestAnimationFrame(tick);
    el.classList.add("hide"); document.body.classList.remove("loading");
    setTimeout(() => el.remove(), 900);
  }
  requestAnimationFrame(tick);
})();
