(function () {
  var EN = {
    "nav.about": "About", "nav.exp": "Experience", "nav.projects": "Projects", "nav.edu": "Education",
    "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.lead": "Web and mobile developer. I design and build the product, from architecture to interface.",
    "hero.cta1": "See projects", "hero.cta2": "Get in touch",
    "about.k": "About", "about.t": "Design and code on the same team.",
    "about.p1": "I build web and mobile applications since 2021, working with development, design and business teams.",
    "about.p2": "I have a degree in Digital Design and I'm pursuing a postgraduate degree in Software Engineering. I work from defining the screens to the interface in code, in dialogue with all the teams involved.",
    "exp.k": "Experience", "exp.t": "Where I've worked.", "exp.now": "Present",
    "exp.nepen.role": "Software Development",
    "exp.nepen.1": "I build web systems for energy and IoT projects, mainly with LoRaWAN devices, and help manage those systems.",
    "exp.nepen.2": "I design the screens and structure of the systems, from information architecture to interface (UI).",
    "exp.nepen.3": "I gather requirements for the systems and build complete solutions.",
    "exp.nepen.5": "Recently, I started working with back-end development and data manipulation.",
    "exp.nepen.4": "I work with monitoring systems, dashboards and data visualization for the devices.",
    "exp.dm.role": "Software Development Analyst",
    "exp.dm.1": "I kept direct contact with banking, telecom and retail clients, in Brazil and abroad, to understand their main concerns.",
    "exp.dm.2": "I used GlassBox (session replay, error and friction analysis, funnels, interaction maps, alerts and mobile analytics) to collect user behavior data and identify errors, usability issues and problems that went unnoticed.",
    "exp.dm.3": "I synthesized and interpreted the data in reports and created correction guides to support the design and development teams.",
    "exp.dm.4": "I supported the fixes, with a gain of about 70% in conversion.",
    "proj.k": "Projects", "proj.t": "Selected work.", "proj.soon": "Coming soon", "proj.name": "Project",
    "proj.desc": "Short description, technologies and result.",
    "edu.k": "Education", "edu.t": "Studies.",
    "edu.pg": "Postgraduate degree in Software Engineering",
    "edu.pg.d": "In progress, expected to finish in July 2027.",
    "edu.gr": "Bachelor's degree in Digital Design", "edu.gr.d": "Completed.",
    "lang.k": "Languages", "lang.t": "Communication in three languages.", "lang.pt": "Portuguese", "lang.en": "English", "lang.es": "Spanish",
    "lang.native": "native level", "lang.adv": "advanced level", "lang.basic": "basic level",
    "sk.k": "Skills", "sk.t": "What I build with.", "sk.langs": "Languages", "sk.fw": "Frameworks and libraries",
    "sk.tools": "Tools and practices", "sk.friction": "Error and friction analysis", "sk.alerts": "Alerts and monitoring", "sk.mobile": "Mobile analytics", "sk.behavior": "User behavior analysis", "sk.reports": "Reports and data analysis", "sk.agile": "Agile methods", "sk.pm": "Project management",
    "sk.design": "Design tools", "sk.team": "Teamwork",
    "sk.team.d": "Collaboration with multidisciplinary teams: design, back-end, QA and marketing.",
    "ct.k": "Contact", "ct.t": "Let's talk.", "ct.p": "Have a project, a job or an idea? Write to me."
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var PT = {};
  nodes.forEach(function (n) { PT[n.dataset.i18n] = n.innerHTML; });

  var btn = document.getElementById("lang");
  var list = document.getElementById("lang-list");
  var options = list.querySelectorAll("button[data-lang]");
  function apply(lang) {
    var dict = lang === "en" ? EN : PT;
    nodes.forEach(function (n) { var v = dict[n.dataset.i18n]; if (v != null) n.innerHTML = v; });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    options.forEach(function (o) { o.setAttribute("aria-current", o.dataset.lang === lang ? "true" : "false"); });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  function toggle(open) {
    list.hidden = !open;
    btn.setAttribute("aria-expanded", open);
  }
  btn.addEventListener("click", function (e) { e.stopPropagation(); toggle(list.hidden); });
  options.forEach(function (o) {
    o.addEventListener("click", function () { apply(o.dataset.lang); toggle(false); btn.focus(); });
  });
  document.addEventListener("click", function (e) { if (!list.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !list.hidden) { toggle(false); btn.focus(); } });
  var saved; try { saved = localStorage.getItem("lang"); } catch (e) {}
  var initial = saved === "en" || saved === "pt" ? saved : (/^en/i.test(navigator.language) ? "en" : "pt");
  apply(initial);

  var menu = document.getElementById("menu"), mb = document.getElementById("menu-btn");
  mb.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    mb.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { menu.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }
  });

  // Barra de progresso e entrada ao rolar
  var bar = document.getElementById("progress");
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var targets = document.querySelectorAll(".section-name, .section-sub, .about p, .card, .chip, .lang-list li, .skills-group, .contact .btn");
  var counts = new Map();
  targets.forEach(function (el) {
    el.classList.add("reveal");
    var n = counts.get(el.parentNode) || 0;
    counts.set(el.parentNode, n + 1);
    el.style.setProperty("--d", Math.min(n, 6) * 0.07 + "s");
  });
  if ("IntersectionObserver" in window && document.documentElement.classList.contains("js")) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }

  // Copiar e-mail ao clicar
  var mail = document.getElementById("copy-email");
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      ok ? resolve() : reject();
    });
  }
  mail.addEventListener("click", function () {
    var en = document.documentElement.lang === "en";
    copyText(mail.dataset.email).then(function () {
      showToast(en ? "Email copied!" : "E-mail copiado!");
    }, function () {
      showToast(en ? "Could not copy the email." : "Não foi possível copiar o e-mail.");
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
