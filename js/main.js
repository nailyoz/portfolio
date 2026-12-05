(function () {
  var EN = {
    "nav.about": "About", "nav.exp": "Experience", "nav.projects": "Projects", "nav.edu": "Education",
    "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.lead": "Front-end and mobile developer. I design and build the product, from architecture to interface.",
    "hero.cta1": "See projects", "hero.cta2": "Get in touch",
    "about.k": "About", "about.t": "Design and code on the same team.",
    "about.p1": "I build web and mobile applications since 2021, working with development, design and business teams.",
    "about.p2": "I have a degree in Digital Design and I'm pursuing a postgraduate degree in Software Engineering. That lets me take part in defining the product and the whole system: architecture, design and code.",
    "exp.k": "Experience", "exp.t": "Where I've worked.", "exp.now": "Present",
    "exp.nepen.role": "Software Developer",
    "exp.nepen.1": "I build web systems for energy and IoT projects, mainly with LoRaWAN devices, and help manage those systems.",
    "exp.nepen.2": "I design the screens and structure of the systems, from information architecture to interface (UI).",
    "exp.dm.role": "Software Development Analyst",
    "exp.dm.1": "I identified errors and usability issues in systems of banking, telecom and retail clients, in Brazil and abroad.",
    "exp.dm.2": "I supported the design and development teams in fixing those issues, with a gain of about 70% in conversion.",
    "exp.dm.3": "I used GlassBox to analyze user behavior and back the improvements.",
    "proj.k": "Projects", "proj.t": "Selected work.", "proj.soon": "Coming soon", "proj.name": "Project",
    "proj.desc": "Short description, technologies and result.",
    "edu.k": "Education", "edu.t": "Studies.",
    "edu.pg": "Postgraduate degree in Software Engineering",
    "edu.pg.d": "In progress, expected to finish in July 2027.",
    "edu.gr": "Bachelor's degree in Digital Design", "edu.gr.d": "Completed.",
    "lang.k": "Languages", "lang.t": "Languages.", "lang.pt": "Portuguese", "lang.en": "English", "lang.es": "Spanish",
    "lang.native": "native", "lang.adv": "advanced", "lang.basic": "basic",
    "sk.k": "Skills", "sk.t": "Technical skills.", "sk.langs": "Languages", "sk.fw": "Frameworks and libraries",
    "sk.tools": "Tools and practices", "sk.agile": "Agile methods", "sk.pm": "Project management",
    "sk.design": "Design tools", "sk.team": "Teamwork",
    "sk.team.d": "Collaboration with multidisciplinary teams: design, back-end, QA and marketing.",
    "ct.k": "Contact", "ct.t": "Let's talk.", "ct.p": "Have a project, a job or an idea? Write to me."
  };

  var nodes = document.querySelectorAll("[data-i18n]");
  var PT = {};
  nodes.forEach(function (n) { PT[n.dataset.i18n] = n.innerHTML; });

  var btn = document.getElementById("lang");
  function apply(lang) {
    var dict = lang === "en" ? EN : PT;
    nodes.forEach(function (n) { var v = dict[n.dataset.i18n]; if (v != null) n.innerHTML = v; });
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    btn.textContent = lang === "en" ? "PT" : "EN";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  btn.addEventListener("click", function () {
    apply(document.documentElement.lang === "en" ? "pt" : "en");
  });
  var saved; try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "en" || (!saved && /^en/i.test(navigator.language))) apply("en");

  var menu = document.getElementById("menu"), mb = document.getElementById("menu-btn");
  mb.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    mb.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { menu.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
