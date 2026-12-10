(function () {
  "use strict";
  var C = window.WEDDING, R = C.nikah, B = C.bride, G = C.groom;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; };
  var names = function (w) { return w.parentsLine.replace(/^(Daughter|Son) of /, ""); };
  var lines = function (a) { return a.map(function (l) { return "<span>" + esc(l) + "</span>"; }).join(""); };
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var div = '<div class="dv rv"><span></span><i></i><span></span></div>';
  var medal = '<img class="medal" src="assets/img/monogram.webp" alt="F &amp; A monogram" width="96" height="96">';
  var ICON = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    rings: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="12" cy="19" r="6.5"/><circle cx="20" cy="19" r="6.5"/><path d="M9.5 9.5l2.5-3.5 2.5 3.5-2.5 2.2z"/></svg>',
    star: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.1"><rect x="7" y="7" width="18" height="18"/><rect x="7" y="7" width="18" height="18" transform="rotate(45 16 16)"/><circle cx="16" cy="16" r="3.2"/></svg>'
  };
  var opened = false;
  document.title = C.siteTitle;

  /* ---------- Gate ---------- */
  $("#gNames").innerHTML = esc(B.first) + " <em>&amp;</em> " + esc(G.first);
  $("#gAr").textContent = B.arabic + " و " + G.arabic;
  $("#gDate").textContent = "Nikah · " + R.dateLong.replace(/^\w+, /, "");
  var gateItems = $$("#gate .rv");
  gateItems.forEach(function (el, i) { el.style.setProperty("--d", (0.2 + i * 0.18) + "s"); });
  window.addEventListener("load", function () { requestAnimationFrame(function () { gateItems.forEach(function (e) { e.classList.add("in"); }); setTimeout(function () { gateItems.forEach(function (e) { e.style.removeProperty("--d"); }); }, 3500); }); });

  /* ---------- Content ---------- */
  function calendar() {
    var d = new Date(R.dateISO + "T00:00:00"), first = new Date(d.getFullYear(), d.getMonth(), 1).getDay(),
        n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), h = "";
    var ar = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], en = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    en.forEach(function (x, i) { h += '<div class="h">' + x + "<span>" + ar[i] + "</span></div>"; });
    for (var i = 0; i < first; i++) h += "<div></div>";
    for (var k = 1; k <= n; k++) h += '<div class="d' + (k === d.getDate() ? " on" : "") + '">' + k + "</div>";
    return '<div class="calc rv"><div class="hd"><div><h3>' + d.toLocaleString("en", { month: "long" }) + '</h3><div class="ar">يناير</div></div><div class="yr">' + d.getFullYear() + '</div></div>' +
      '<div class="gridw"><div class="grid">' + h + '</div></div>' +
      '<div class="ft"><span>Sun, ' + d.getDate() + " " + d.toLocaleString("en", { month: "short" }) + "</span><i>" + esc(B.first) + " &amp; " + esc(G.first) + "</i><span>Nikah</span></div></div>";
  }
  function calLink() {
    var t = encodeURIComponent(B.first + " & " + G.first + " — Nikah"), l = encodeURIComponent(R.venue + ", " + R.location),
        dt = encodeURIComponent("With the blessings of Allah, we invite you to the Nikah of " + B.first + " & " + G.first + ". Directions: " + R.mapsUrl);
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + t + "&dates=" + R.dateISO.replace(/-/g, "") + "/" + new Date(Date.parse(R.dateISO + "T00:00:00Z") + 864e5).toISOString().slice(0, 10).replace(/-/g, "") + "&details=" + dt + "&location=" + l;
  }
  function grand(w) { return '<div class="grand">' + w.grand.map(function (g) { return '<div><small>' + esc(g.label) + "</small>" + g.lines.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>"; }).join("") + "</div>"; }
  function fact(en, ar, main, sub, cls) { return '<div class="fact"><h4>' + en + "<span>" + ar + "</span></h4><p" + (cls ? ' class="' + cls + '"' : "") + ">" + main + (sub ? "<small>" + sub + "</small>" : "") + "</p></div>"; }

  function render() {
    $("#content").innerHTML =
    '<section class="sec" id="invitation"><div class="card">' + medal +
      '<p class="eyebrow rv">In the name of Allah, the Most Gracious, the Most Merciful</p>' +
      '<figure class="ayah rv"><p class="arabic" lang="ar" dir="rtl">' + C.ayahArabic + "</p><blockquote>" + esc(C.ayahEnglish) + "</blockquote><figcaption>" + esc(C.ayahRef) + "</figcaption></figure>" +
      '<div class="blessbox rv"><p class="arabic" lang="ar" dir="rtl">بَارَكَ ٱللَّٰهُ لَهُمَا</p><p class="names">' + esc(B.parentsShort) + " &amp; " + esc(G.parentsShort) + '</p>' +
        '<p class="ann">With the grace and blessings of Almighty Allah, <strong style="font-weight:400">' + esc(names(B)) + '</strong> are delighted to announce the forthcoming wedding of their <b>beloved daughter</b>.</p></div>' +
      '<div class="person rv"><h2>' + esc(B.name) + '</h2><p class="ar">' + esc(B.arabic) + '</p><p class="parents">' + esc(B.parentsLine) + "</p><address>" + lines(B.address) + "</address>" + grand(B) + "</div>" +
      '<div class="amp rv">&amp;</div>' +
      '<div class="person rv" style="margin-top:1.2rem"><h3>' + esc(G.name) + '</h3><p class="ar">' + esc(G.arabic) + '</p><p class="parents">' + esc(G.parentsLine) + "</p><address>" + lines(G.address) + "</address>" + grand(G) + "</div>" + div +
      '<p class="ann rv">With the blessings of Allah, you are warmly invited to the Nikah ceremony</p>' +
      '<div class="pill rv"><small>' + esc(R.dayName) + '</small><span class="d"><b>17</b><small>January 2027</small></span><small>Nikah</small></div>' +
      '<p class="venue rv">' + esc(R.venue) + '</p><p class="place rv">' + esc(R.location) + "</p>" +
      '<a class="link rv" target="_blank" rel="noopener" href="' + R.mapsUrl + '">View Location' + arrow + "</a>" +
    "</div></section>" +

    '<section class="sec" id="celebration"><div class="stdate">' +
      '<div><p class="arabic big rv" lang="ar" dir="rtl">احفظوا الموعد</p><h2 class="rv">Save the Date</h2><p class="sub rv">Mark the blessed day</p>' +
        '<p class="when rv">' + esc(R.dateLong) + '<br>The Nikah Ceremony</p><p class="isa rv">In Sha Allah</p>' +
        '<a class="cta rv" target="_blank" rel="noopener" href="' + calLink() + '">Save to Google Calendar</a></div>' +
      calendar() + "</div></section>" +

    '<section class="band" id="countdown">' +
      '<p class="arabic rv" lang="ar" dir="rtl">' + C.ayahArabic + "</p><blockquote class=\"rv\">" + esc(C.ayahEnglish) + '</blockquote><p class="ref rv">' + esc(C.ayahRef) + "</p>" +
      '<div class="rule rv"><img src="assets/img/monogram.webp" alt="" width="84" height="84"></div>' +
      '<h2 class="rv">Counting the Days</h2>' +
      '<div class="cd rv" id="cd"><div><b id="cD">0</b><small>Days<span>أيام</span></small></div><div><b id="cH">0</b><small>Hours<span>ساعات</span></small></div><div><b id="cM">0</b><small>Minutes<span>دقائق</span></small></div><div><b id="cS">0</b><small>Seconds<span>ثوانٍ</span></small></div></div>' +
      '<p class="foot rv">' + esc(C.closingDate) + " · IN SHA ALLAH</p></section>" +

    '<section class="sec celeb" id="ceremony"><span class="arpill rv" lang="ar" dir="rtl">عقد النكاح</span><h2 class="t rv">The Nikah Ceremony</h2>' +
      '<p class="celeb-sub rv">Join us as we begin this blessed journey</p>' +
      '<div class="evs"><article class="ev feat rv"><span class="ico">' + ICON.rings + '</span><h3>Nikah</h3><div class="rule2"><i></i></div>' +
        '<div class="bigdate"><small>' + esc(R.dayName) + '</small><b>17</b><small>January 2027</small></div>' +
        '<div class="row"><span class="ri">' + ICON.pin + '</span><div><small>Venue <em lang="ar" dir="rtl">المكان</em></small><p>' + esc(R.venue) + '</p><span class="loc">' + esc(R.location) + '</span></div></div>' +
        '<a class="cta" target="_blank" rel="noopener" href="' + R.mapsUrl + '">Get Directions</a>' +
        '<a class="link" target="_blank" rel="noopener" href="' + calLink() + '">Add to Calendar' + arrow + '</a>' +
      '</article>' +
      '<div class="evmid" aria-hidden="true"><span></span><i></i><span></span></div>' +
      '<article class="ev recep rv"><h3>Reception</h3><div class="rule2"><i></i></div>' +
        '<p class="rdate">' + esc(C.reception.dateLong) + '</p>' +
        '<div class="row"><span class="ri">' + ICON.pin + '</span><div><small>Venue <em lang="ar" dir="rtl">المكان</em></small><p>' + esc(C.reception.venue) + '</p><span class="loc">' + esc(C.reception.location) + '</span></div></div>' +
      '</article></div></section>' +

    '<section class="sec memories" id="memories"><h2 class="mt rv">' + esc(C.memories.title) + '</h2><p class="celeb-sub rv">' + esc(C.memories.sub) + '</p>' +
      '<div class="mem"><figure class="m1 rv"><img src="' + C.memories.portrait + '" alt="Abidh and Farzeena as children" loading="lazy" width="1092" height="953"></figure>' +
      '<figure class="m2 rv"><img src="' + C.memories.polaroid + '" alt="Abidh and Farzeena as children in festive attire" loading="lazy" width="1121" height="1403"></figure>' +
      '<figure class="m3 rv"><img src="' + C.memories.proposal + '" alt="Abidh offering Farzeena a bouquet, illustrated keepsake" loading="lazy" width="941" height="756"></figure></div></section>' +

    '<section class="sec" id="blessings"><div class="reg">' +
      '<p class="ann rv">' + esc(C.closingMessage) + "</p>" + div +
      '<p class="nogift rv">' + esc(C.noGiftNote) + '</p><div class="dv rv"><span></span><i></i><span></span></div><p class="invite-line rv">' + esc(C.inviteLine) + '</p><p class="dua rv">' + esc(C.dua) + "</p>" +
      '<p class="regards-t rv">With Warm Regards</p>' +
      C.regards.map(function (r) { return '<div class="from rv"><small>' + esc(r.label) + '</small>' + r.names.map(function (n) { return '<p class="pp">' + esc(n) + "</p>"; }).join("") + "</div>"; }).join("") +
      '<p class="end rv"><img class="end-medal" src="assets/img/monogram.webp" alt="" width="70" height="70"><br>' + esc(C.closingDate) + "</p></div></section>";
    watch(); tick();
  }

  /* ---------- Reveal, countdown ---------- */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
  function watch() { $$("#content .rv").forEach(function (el) { io.observe(el); }); }
  var target = new Date(R.countdownTarget).getTime(), timer;
  function tick() {
    var box = $("#cd"); if (!box) return;
    var diff = target - Date.now(), p = function (n) { return String(n).padStart(2, "0"); };
    if (diff <= 0) { box.className = "cd done rv in"; box.textContent = Date.now() - target < 864e5 ? "Today we celebrate" : "With gratitude for your prayers"; clearInterval(timer); return; }
    $("#cD").textContent = Math.floor(diff / 864e5); $("#cH").textContent = p(Math.floor(diff % 864e5 / 36e5));
    $("#cM").textContent = p(Math.floor(diff % 36e5 / 6e4)); $("#cS").textContent = p(Math.floor(diff % 6e4 / 1e3));
  }
  timer = setInterval(tick, 1000);

  /* ---------- Open ---------- */
  $("#openBtn").addEventListener("click", function () {
    if (opened) return; opened = true; render();
    var g = $("#gate"); g.style.transition = "opacity .9s"; g.style.opacity = 0; playMusic();
    setTimeout(function () {
      $("#content").hidden = false; g.style.display = "none";
      document.body.classList.remove("locked"); document.body.classList.add("opened"); window.scrollTo(0, 0); watch();
    }, 900);
  });

  /* ---------- Music ---------- */
  var audio = $("#bgm"), mb = $("#musicBtn"), ok = false;
  if (C.music && C.music.src) {
    audio.src = C.music.src; audio.volume = C.music.volume || .35; audio.preload = "metadata";
    audio.addEventListener("loadedmetadata", function () { ok = true; mb.hidden = false; }, { once: true });
  }
  function setP(p) { mb.classList.toggle("playing", p); mb.setAttribute("aria-label", p ? "Pause music" : "Play music"); }
  function playMusic() { if (!ok) return; var r = audio.play(); if (r && r.then) r.then(function () { setP(true); }, function () { setP(false); }); }
  mb.addEventListener("click", function () { if (audio.paused) playMusic(); else { audio.pause(); setP(false); } });

  /* ---------- Share ---------- */
  var te = $("#toast"), tt;
  function toast(m) { te.textContent = m; te.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { te.classList.remove("show"); }, 2400); }
  $("#shareBtn").addEventListener("click", function () {
    var u = location.origin + location.pathname, d = { title: C.siteTitle, text: C.shareText, url: u };
    if (navigator.share) { navigator.share(d).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { toast("Invitation link copied"); }, function () { toast(u); }); else toast(u);
  });
})();
