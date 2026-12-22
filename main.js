(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const link = (a, t) => { a.href = `https://wa.me/5519986067334?text=${encodeURIComponent(t)}`; a.target = "_blank"; a.rel = "noopener"; };
  $$("[data-wa]").forEach((a) => link(a, "Olá! Vim pelo site e quero conhecer a Brothers."));
  $$("[data-mod]").forEach((a) => link(a, `Olá! Vim pelo site e quero saber mais sobre ${a.dataset.mod}.`));
  $("[data-year]").textContent = new Date().getFullYear();
  setTimeout(() => document.body.classList.add("ready"), 100);
  const nav = $(".nav"), bg = $(".nav__burger"), menu = (o) => { nav.classList.toggle("open", o); bg.setAttribute("aria-expanded", o); };
  bg.onclick = () => menu(!nav.classList.contains("open"));
  $$(".nav__mobile a").forEach((a) => a.addEventListener("click", () => menu(false)));
  let q = false;
  const sc = () => { q = false; nav.classList.toggle("solid", scrollY > innerHeight * 0.4); };
  addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(sc); } }, { passive: true }); sc();
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add("in"); $$("[data-count]", e.target).forEach(count); }), { threshold: 0.2 });
  $$(".rv").forEach((el) => { const i = [...el.parentElement.children].filter((x) => x.classList.contains("rv")).indexOf(el); el.style.setProperty("--dl", i * 0.08 + "s"); io.observe(el); });
  function count(el) {
    if (reduce) return;
    const to = +el.dataset.count, d = +(el.dataset.dec || 0), t0 = performance.now();
    const go = (t) => { const p = Math.min(1, Math.max(0, (t - t0) / 1300)); el.textContent = (to * (1 - (1 - p) ** 4)).toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }); if (p < 1) requestAnimationFrame(go); };
    requestAnimationFrame(go);
  }
  // "Aberta agora" e a anilha de hoje, na hora de Piracicaba
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const U = [5.5, 22], S = [null, U, U, U, U, U, [9, 13]], N = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const hh = (n) => Math.floor(n) + "h" + (n % 1 ? "30" : "");
  function clock() {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map((v) => [v.type, v.value])), d = N.indexOf(p.weekday), t = +p.hour + p.minute / 60, o = S[d], n = S[(d + 1) % 7];
    const on = !!o && t >= o[0] && t < o[1];
    $("[data-status]").textContent = on ? `Aberta agora, até as ${hh(o[1])}` : o && t < o[0] ? `Fechada agora, abre hoje às ${hh(o[0])}` : n ? `Fechada agora, abre amanhã às ${hh(n[0])}` : "Fechada agora, abre segunda às 5h30";
    $(".hor__s").classList.toggle("on", on);
    $$("[data-d]").forEach((e) => e.classList.toggle("hoje", +e.dataset.d === d));
  }
  clock(); setInterval(clock, 30000);
})();
