(function () {
  "use strict";
  const S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    link: '<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    tiktok: '<path d="M14 3v11a4 4 0 1 1-4-4"/><path d="M14 3c.5 3 2.5 5 5.5 5"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
    x: '<path d="M4 4l16 16M20 4 4 20"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    facebook: '<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
    whatsapp: '<path d="M4 20l1.5-4.5A8 8 0 1 1 9 19z"/><path d="M9.5 9.5c.4 2 2.3 3.8 4.3 4.3l1-1.3 1.8.9-.4 1.4c-3 0-6.4-3.4-6.4-6.4L11.2 8l.9 1.8z"/>',
    snapchat: '<path d="M12 3c3 0 5 2.2 5 5v3l2 1-2 1c.5 1.5 2 2.5 3 3-1.5.5-2.5.3-3 1.5-.3.8-2 0-3 .5-1 .6-1.5 2-2 2s-1-1.4-2-2c-1-.5-2.7.3-3-.5-.5-1.2-1.5-1-3-1.5 1-.5 2.5-1.5 3-3l-2-1 2-1V8c0-2.8 2-5 5-5z"/>',
    spotify: '<circle cx="12" cy="12" r="9"/><path d="M7.5 9.5c3-1 6.5-.7 9 .8M8 12.6c2.5-.7 5.2-.4 7.3.8M8.6 15.5c2-.5 4-.3 5.6.6"/>',
    shop: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    news: '<path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    github: '<path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-6.5a5 5 0 0 0-1.5-3.5 4.5 4.5 0 0 0-.1-3.5s-1.2-.3-3.9 1.5a13 13 0 0 0-7 0C4.8 1.2 3.6 1.5 3.6 1.5a4.5 4.5 0 0 0-.1 3.5A5 5 0 0 0 2 8.5c0 5 3 6.5 6 6.5a3 3 0 0 0-1 2.5V21"/>',
    threads: '<path d="M16.5 11.2c-.2-2.6-1.8-4-4.3-4-1.6 0-2.9.7-3.6 1.9"/><path d="M8.6 14.6c.2 1.4 1.5 2.3 3.3 2.2 2.1-.1 3.3-1.4 3.3-3.4 0-1.7-1.5-2.6-3.7-2.4-1.6.1-2.6.9-2.9 1.9"/><path d="M15.5 13.2c2.6.7 4 2.3 3.5 4.6C18.4 20.4 15.7 22 12 22c-5.3 0-8-3.7-8-10S6.7 2 12 2c4.2 0 6.9 2.1 7.8 5.8"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  };
  const svg = (n, s = 20) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" ${S}>${ICONS[n] || ICONS.link}</svg>`;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function safeUrl(u) {
    u = String(u || "").trim();
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u) || !u) return "#";
    return "https://" + u;
  }
  const safeImg = (u) => /^[\w\-./]+\.(png|jpe?g|webp|gif)$/i.test(u) || /^https:\/\/[^\s"'()<>]+$/.test(u) ? u : "";

  const KICKER = `<div class="kicker" id="kicker" aria-hidden="true"><svg viewBox="0 0 66 96">
    <g class="body">
      <g class="leg-b"><path d="M35 60 L38 84" stroke="#f1c7a0" stroke-width="6.5" stroke-linecap="round"/><path d="M36.6 72 L38 84" stroke="#fff" stroke-width="7" stroke-linecap="round"/><ellipse cx="36" cy="87" rx="6.5" ry="3.4" fill="#111"/></g>
      <g class="arm-b"><path d="M41 31 L47 46" stroke="#f1c7a0" stroke-width="5" stroke-linecap="round"/></g>
      <rect x="22" y="25" width="22" height="27" rx="7" fill="var(--accent)"/>
      <path d="M22 33 h22" stroke="rgba(255,255,255,.55)" stroke-width="3"/>
      <text x="33" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" font-family="Inter, sans-serif">10</text>
      <rect x="23" y="50" width="20" height="11" rx="3" fill="#1e1b4b"/>
      <g class="leg-a"><path d="M30 60 L27 84" stroke="#f1c7a0" stroke-width="6.5" stroke-linecap="round"/><path d="M28.4 72 L27 84" stroke="#fff" stroke-width="7" stroke-linecap="round"/><ellipse cx="24" cy="87" rx="6.5" ry="3.4" fill="#111"/></g>
      <g class="arm-a"><path d="M24 31 L17 45" stroke="#f1c7a0" stroke-width="5" stroke-linecap="round"/></g>
      <circle cx="32" cy="14" r="10" fill="#f1c7a0"/>
      <path d="M22 13 a10 10 0 0 1 20 -2 q-6 -4 -12 -2 q-4 1 -8 4z" fill="#2b1a10"/>
      <circle cx="27" cy="15" r="1.4" fill="#1f1f1f"/>
      <path d="M25 19.5 q2.5 1.8 5 0" stroke="#7a3b2e" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    </g>
  </svg></div>`;
  const SPARK = `<svg class="spark" id="spark" viewBox="0 0 46 46" aria-hidden="true"><g fill="currentColor"><path d="M23 0l3 17 17-6-13 12 13 12-17-6-3 17-3-17-17 6 13-12L3 11l17 6z"/></g></svg>`;

  document.title = PAGE.name;
  document.documentElement.style.setProperty("--accent", /^#[0-9a-f]{6}$/i.test(PAGE.accent) ? PAGE.accent : "#ff4f9a");
  const photo = safeImg(PAGE.photo || "");
  let h = `<header>
    <div class="av-stage"><div class="av-kick" id="avKick"><button type="button" class="av-btn" id="avBtn" aria-label="Bounce my photo and call the footballer"><div class="avatar">${photo ? `<img src="${esc(photo)}" alt="${esc(PAGE.name)}">` : `<span aria-hidden="true">${esc(PAGE.initials)}</span>`}</div></button></div>${PAGE.kicker === false ? "" : KICKER + SPARK}</div>
    <h1 aria-label="${esc(PAGE.name)}"><span aria-hidden="true">${[...String(PAGE.name)].map((ch, k) => `<span class="wl" style="--k:${k}">${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("")}</span></h1>
    ${PAGE.bio ? `<p class="bio">${esc(PAGE.bio)}</p>` : ""}
  </header>`;
  let i = 0;
  for (const l of PAGE.links || []) {
    if (l.section) { h += `<h2>${esc(l.section)}</h2>`; continue; }
    const url = safeUrl(l.url);
    const ext = /^https?:/i.test(url);
    h += `<a class="link${l.highlight ? " hi" : ""}" style="--i:${i++}" href="${esc(url)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${svg(l.icon)}<span>${esc(l.title)}</span><svg class="chev" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" ${S}><path d="m9 6 6 6-6 6"/></svg></a>`;
  }
  if (PAGE.madeBy && PAGE.madeBy.text) {
    const mu = safeUrl(PAGE.madeBy.url);
    h += `<a class="made" style="--i:${i++}" href="${esc(mu)}"${/^https?:/i.test(mu) ? ' target="_blank" rel="noopener noreferrer"' : ""}><svg class="spark" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>${esc(PAGE.madeBy.text)}</a>`;
  }
  h += `<footer>© ${new Date().getFullYear()} ${esc(PAGE.name)}</footer>`;
  document.getElementById("main").innerHTML = h;

  const kicker = document.getElementById("kicker");
  const canKick = !!kicker && !!kicker.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  let kicking = false;
  async function runKick() {
    if (!canKick || kicking) return;
    kicking = true;
    const avKick = document.getElementById("avKick");
    const legA = kicker.querySelector(".leg-a");
    const spark = document.getElementById("spark");
    const pause = (ms) => new Promise((r) => setTimeout(r, ms));
    [kicker, legA, avKick].forEach((el) => el.getAnimations().forEach((an) => { if (!(window.CSSAnimation && an instanceof CSSAnimation)) an.cancel(); }));
    try {
      kicker.classList.remove("leaving");
      kicker.style.visibility = "visible";
      kicker.classList.add("running");
      await kicker.animate([{ transform: "translateX(70vw)" }, { transform: "translateX(0)" }], { duration: 1000, easing: "ease-out", fill: "forwards" }).finished;
      kicker.classList.remove("running");
      await legA.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(-45deg)" }], { duration: 230, easing: "ease-out", fill: "forwards" }).finished;
      await legA.animate([{ transform: "rotate(-45deg)" }, { transform: "rotate(78deg)" }], { duration: 120, easing: "ease-in", fill: "forwards" }).finished;
      spark.animate([{ opacity: 1, transform: "scale(.3) rotate(0deg)" }, { opacity: 0, transform: "scale(1.5) rotate(40deg)" }], { duration: 420, easing: "ease-out" });
      legA.animate([{ transform: "rotate(78deg)" }, { transform: "rotate(0deg)" }], { duration: 320, delay: 160, easing: "ease-out", fill: "forwards" });
      await avKick.animate([
        { transform: "translate(0, 0) rotate(0deg)" },
        { transform: "translate(-95px, -34px) rotate(-200deg)", offset: 0.3, easing: "ease-in" },
        { transform: "translate(-105px, 0) rotate(-250deg)", offset: 0.45, easing: "ease-out" },
        { transform: "translate(-110px, -10px) rotate(-265deg)", offset: 0.55, easing: "ease-in" },
        { transform: "translate(12px, 0) rotate(20deg)", offset: 0.88, easing: "ease-out" },
        { transform: "translate(0, 0) rotate(0deg)" },
      ], { duration: 1700 }).finished;
      await pause(150);
      kicker.classList.add("leaving", "running");
      await kicker.animate([{ transform: "translateX(0)" }, { transform: "translateX(70vw)" }], { duration: 900, easing: "ease-in", fill: "forwards" }).finished;
    } catch (e) {}
    kicker.style.visibility = "hidden";
    kicker.classList.remove("leaving", "running");
    kicker.getAnimations().forEach((an) => { if (!(window.CSSAnimation && an instanceof CSSAnimation)) an.cancel(); });
    kicking = false;
  }
  if (canKick) setTimeout(runKick, 2700);

  const avBtn = document.getElementById("avBtn");
  avBtn.addEventListener("click", () => {
    avBtn.classList.remove("boing");
    void avBtn.offsetWidth;
    avBtn.classList.add("boing");
    if (!kicking) setTimeout(runKick, 700);
  });
  avBtn.addEventListener("animationend", (e) => { if (e.animationName === "boing") avBtn.classList.remove("boing"); });

  let seed = 7;
  const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const bg = document.getElementById("bg");
  let b = "";
  for (let k = 0; k < 90; k++) {
    const z = (r() * 2 + 1).toFixed(1);
    b += `<span class="star" style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;width:${z}px;height:${z}px;animation-delay:-${(r() * 3).toFixed(2)}s;animation-duration:${(2 + r() * 3).toFixed(2)}s"></span>`;
  }
  if (PAGE.planets) b += `
    <div class="planet" style="left:7%;top:22%;width:34px;height:34px;background:radial-gradient(circle at 35% 30%,#f1f1f6,#9b9bb3 70%,#6b6b85)"></div>
    <div class="planet" style="left:-40px;top:70%;width:120px;height:120px;animation-delay:-3s;background:radial-gradient(circle at 35% 30%,#7cc0ff,#2f6fd6 55%,#173a8a);box-shadow:0 0 50px rgba(80,150,255,.35)"></div>
    <div class="planet" style="right:6%;top:10%;width:80px;height:80px;animation-delay:-5s;background:radial-gradient(circle at 35% 30%,#ff9a8b,#c0445a 60%,#7a1f3d);box-shadow:0 0 40px rgba(255,120,120,.35)"><div class="ring"></div></div>`;
  const ufo = (w, beam, dome, rim, top, lt) => `<svg width="${w}" viewBox="0 0 110 90">${beam ? `<polygon class="beam" points="38,40 72,40 98,90 12,90" fill="${beam}"/>` : ""}<ellipse cx="55" cy="24" rx="18" ry="16" fill="${dome}" opacity=".85"/><ellipse cx="55" cy="34" rx="50" ry="12" fill="${rim}"/><ellipse cx="55" cy="31" rx="50" ry="8" fill="${top}"/><circle class="light" cx="25" cy="36" r="3" fill="${lt}"/><circle class="light" cx="55" cy="40" r="3" fill="#f472b6" style="animation-delay:-.5s"/><circle class="light" cx="85" cy="36" r="3" fill="${lt}"/></svg>`;
  if (PAGE.ufos) b += `
    <div class="ufo" style="top:14%;animation-duration:26s"><div class="bob">${ufo(110, "#a5f3fc", "#bae6fd", "#94a3b8", "#cbd5e1", "#fde047")}</div></div>
    <div class="ufo" style="top:58%;animation-name:ub;animation-duration:34s;animation-delay:-10s;opacity:.8"><div class="bob" style="animation-duration:3.2s">${ufo(80, "#f0abfc", "#a5f3fc", "#7c6fa8", "#b8b0d8", "#67e8f9")}</div></div>
    <div class="ufo" style="top:86%;animation-duration:40s;animation-delay:-22s;opacity:.6"><div class="bob" style="animation-duration:2.2s">${ufo(60, "", "#bae6fd", "#94a3b8", "#cbd5e1", "#fde047")}</div></div>`;
  bg.insertAdjacentHTML("beforeend", b);

  if (PAGE.explosion) {
    const colors = ["#ffffff", "#fde68a", "#f9a8d4", "#c4b5fd", "#a5f3fc", "#fb923c"];
    let p = '<div class="flash"></div><div class="wave"></div><div class="wave w2"></div>';
    seed = 42;
    for (let k = 0; k < 160; k++) {
      const a = r() * Math.PI * 2, d = 20 + r() * 70, st = r() < .35, s = st ? 8 + r() * 12 : 2 + r() * 5, c = colors[Math.floor(r() * colors.length)];
      p += `<span class="p ${st ? "s4" : "dot"}" style="--dx:${(Math.cos(a) * d).toFixed(1)}vmax;--dy:${(Math.sin(a) * d).toFixed(1)}vmax;--r:${Math.round(r() * 540 - 270)}deg;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;background:${c};box-shadow:0 0 ${Math.round(s * 2)}px ${c};animation-duration:${(1.3 + r() * 1.4).toFixed(2)}s;animation-delay:${(r() * .25).toFixed(2)}s"></span>`;
    }
    const el = document.createElement("div");
    el.className = "burst";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = p;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  const pageUrl = location.protocol === "file:" ? location.href : location.origin + location.pathname.replace(/index\.html$/, "");
  const wrap = document.getElementById("sheetWrap");
  const input = document.getElementById("shareUrl");
  const copyBtn = document.getElementById("copyBtn");
  const shareBtn = document.getElementById("share");
  input.value = pageUrl;
  const text = `${PAGE.name}: all my links`;
  const enc = encodeURIComponent;
  const APPS = [
    ["WhatsApp", `https://wa.me/?text=${enc(text + " " + pageUrl)}`, '<path d="M4 20l1.5-4.5A8 8 0 1 1 9 19z"/>'],
    ["Messages", `sms:?&body=${enc(text + " " + pageUrl)}`, '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>'],
    ["Email", `mailto:?subject=${enc(text)}&body=${enc(pageUrl)}`, '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'],
    ["X", `https://x.com/intent/post?text=${enc(text)}&url=${enc(pageUrl)}`, '<path d="M4 4l16 16M20 4 4 20"/>'],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${enc(pageUrl)}`, '<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>'],
  ];
  let apps = APPS.map(([n, href, path]) => `<a class="app" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${`<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" ${S}>${path}</svg>`}${n}</a>`).join("");
  if (navigator.share) apps += `<button class="app" id="moreApps" type="button"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" ${S}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>More apps</button>`;
  document.getElementById("apps").innerHTML = apps;

  function openSheet() {
    wrap.classList.add("open");
    copyBtn.textContent = "Copy link";
    setTimeout(() => copyBtn.focus(), 50);
  }
  function closeSheet() {
    wrap.classList.remove("open");
    shareBtn.focus();
  }
  async function copy() {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(pageUrl); ok = true; }
    } catch (e) {}
    if (!ok) {
      input.focus();
      input.select();
      input.setSelectionRange(0, pageUrl.length);
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    }
    copyBtn.textContent = ok ? "Copied!" : "Press and hold to copy";
    if (!ok) { input.focus(); input.select(); }
    if (ok) setTimeout(() => (copyBtn.textContent = "Copy link"), 2000);
  }

  shareBtn.addEventListener("click", openSheet);
  copyBtn.addEventListener("click", copy);
  input.addEventListener("focus", () => input.select());
  document.getElementById("sheetClose").addEventListener("click", closeSheet);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) closeSheet(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("open")) closeSheet(); });
  const more = document.getElementById("moreApps");
  if (more) more.addEventListener("click", async () => {
    try { await navigator.share({ title: PAGE.name, text, url: pageUrl }); closeSheet(); } catch (e) {}
  });
})();
