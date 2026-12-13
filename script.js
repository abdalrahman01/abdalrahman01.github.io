const EMAIL = "abdalrahman.atieh@gmail.com";

const translations = {
  en: {
    pageTitle: "Abd Alrahman Atieh — Software Engineer",
    skipLink: "Skip to main content",
    brandName: "Abd Alrahman Atieh",
    navServices: "Services",
    navWork: "Work",
    navExperience: "Experience",
    navContact: "Contact",
    langButton: "العربية",
    langButtonLabel: "Switch language to Arabic",
    statusPill: "Available for Remote & Project Work",
    heroTitle: "Software Engineer building automation, internal tools & programmatic video.",
    heroLead:
      "B.Sc. in Computer Science & Engineering (Sweden). Former engineering intern at HMS Industrial Networks and Field Application Support Engineer at Nohau Solutions. I turn repetitive workflows and product stories into clean, reliable software.",
    ctaEmail: "Email Me",
    ctaCopy: "Copy Email",
    ctaGithub: "GitHub",
    copiedMsg: "Email copied to clipboard.",
    copyFailMsg: "Copy failed — please use abdalrahman.atieh@gmail.com",

    servicesEyebrow: "Services",
    servicesTitle: "How I can help your team",
    servicesLead:
      "Focused engineering and production services built for startups, SaaS teams, and remote engineering organizations.",

    s1Title: "Programmatic Video & SaaS Demos",
    s1Desc:
      "Short, sharp product demos and explainer videos engineered with GSAP, Remotion, and FFmpeg. Template-driven pipelines that stay consistent and fast to iterate.",
    s2Title: "Automation & Internal Tools",
    s2Desc:
      "Custom dashboards, document/data automation pipelines (Python, openpyxl, python-docx, pypdf), Google Apps Script workflows, and Dockerized utilities that eliminate manual overhead.",
    s3Title: "Part-Time Remote Engineering",
    s3Desc:
      "Flexible remote support (10–15 hrs/week) for European and international teams: QA automation, internal scripting, embedded Linux / C / C++, and technical application support.",

    workEyebrow: "Selected Work",
    workTitle: "Engineering projects & case studies",
    workLead:
      "A curated selection of systems, automation tools, and R&D engineering work.",

    p1Cat: "Programmatic Video · Open Source",
    p1Title: "Programmatic Motion-Graphics Video Engine",
    p1Desc:
      "A JSON-driven deterministic GSAP motion-graphics engine with a web-based RTL visual editor, token-based theming, schema validation, and a frame-accurate Playwright + FFmpeg MP4 renderer supporting 1080×1920 and 16:9 formats.",
    p1Link: "View repository →",

    p2Cat: "Automation & Dashboards",
    p2Title: "Operations & Reporting Dashboards",
    p2Desc:
      "Production scheduling and supervisor reporting dashboards built with TypeScript, JavaScript, and Google Apps Script to replace error-prone manual spreadsheets with automated reporting workflows.",
    p2Link: "View public dashboard repo →",

    p3Cat: "B.Sc. Thesis · Halmstad University",
    p3Title: "Text-to-CAD Generation with LLMs",
    p3Desc:
      "Evaluated and built an automated pipeline generating 3D CAD geometry from natural-language prompts using CodeLlama and the Blender Python API, benchmarked against ChatGPT and GitHub Copilot.",
    p3Link: "Read published thesis (DiVA) →",

    p4Cat: "Industrial R&D · HMS Industrial Networks",
    p4Title: "Embedded Linux, AI & Networking Prototypes",
    p4Desc:
      "Over one year of R&D prototyping and product testing across AI edge inference, embedded Linux networking, and industrial protocols:",
    p4b1: "Edge Human Detector: TensorFlow Lite object detection on Raspberry Pi with a Django web UI.",
    p4b2: "VPN Web Interface: Embedded Linux C/CGI web UI for configuring VPN clients on HMS routers.",
    p4b3: "Modbus TCP Distance Plotter: Python & JupyterLab telemetry tool deployed via Docker.",
    p4b4: "SPI Sensor Interface: Cross-compiled C++ sensor integration running on industrial routers.",

    p5Cat: "Systems & Embedded",
    p5Title: "Real-Time Microkernel & FreeRTOS on STM32F4",
    p5Desc:
      "Built a real-time microprocessor microkernel from scratch in C, alongside FreeRTOS integration on STM32F4 using STM32CubeMX, Keil uVision, and Percepio Tracealyzer.",
    p5Link1: "FreeRTOS repo →",
    p5Link2: "Microkernel repo →",

    expEyebrow: "Background",
    expTitle: "Experience & technical stack",
    e1Role: "Engineering Intern — AI, Embedded & Networking",
    e1Period: "1+ Year · Sweden",
    e1Org: "HMS Industrial Networks",
    e1Desc:
      "Tested and prototyped industrial products spanning Embedded Linux, C/C++, Python, Docker, computer vision (TFLite), and 5G/networking.",
    e2Role: "Field Application Support Engineer",
    e2Period: "Sweden",
    e2Org: "Nohau Solutions",
    e2Desc:
      "Provided technical application support, debugging assistance, and engineering solutions for embedded software tooling customers.",
    e3Role: "B.Sc. in Computer Science & Engineering",
    e3Period: "Graduated ~2025 · Sweden",
    e3Org: "Halmstad University",
    e3Desc:
      "Focused on systems engineering, real-time embedded systems, machine learning, and software architecture.",

    stack1Title: "Languages & Web",
    stack2Title: "Automation & Programmatic Video",
    stack3Title: "Systems, AI & Security",

    contactEyebrow: "Contact",
    contactTitle: "Let’s build something useful",
    contactLead:
      "Looking for a SaaS product demo, an automation/dashboard tool, or a reliable part-time remote engineer? Send a short brief by email and I’ll get back to you promptly.",
    footerCopy: "Abd Alrahman Atieh. Built with clean HTML & CSS.",
    footerTop: "Back to top ↑"
  },
  ar: {
    pageTitle: "عبدالرحمن عطية — مهندس برمجيات",
    skipLink: "الانتقال إلى المحتوى الرئيسي",
    brandName: "عبدالرحمن عطية",
    navServices: "الخدمات",
    navWork: "الأعمال",
    navExperience: "الخبرة",
    navContact: "التواصل",
    langButton: "English",
    langButtonLabel: "التبديل إلى اللغة الإنجليزية",
    statusPill: "متاح للعمل عن بُعد والمشاريع التجارية",
    heroTitle: "مهندس برمجيات أبني الأتمتة، الأدوات الداخلية، والفيديو البرمجي.",
    heroLead:
      "بكالوريوس علوم وهندسة الحاسوب من السويد، وخبرة سابقة في شركتي HMS Industrial Networks وNohau Solutions. أحوّل الأعمال المتكررة وقصص المنتجات إلى برمجيات نظيفة وقوالب عملية عالية الدقة.",
    ctaEmail: "راسلني عبر البريد",
    ctaCopy: "نسخ البريد",
    ctaGithub: "GitHub",
    copiedMsg: "تم نسخ البريد الإلكتروني بنجاح.",
    copyFailMsg: "تعذر النسخ — استخدم abdalrahman.atieh@gmail.com",

    servicesEyebrow: "الخدمات",
    servicesTitle: "كيف أساعد فريقك أو مشروعك",
    servicesLead:
      "خدمات هندسية وتقنية مركّزة للشركات الناشئة، فرق SaaS، وفرق التطوير العاملة عن بُعد.",

    s1Title: "فيديوهات تعريفية وموشن غرافيكس برمجي",
    s1Desc:
      "إنتاج فيديوهات قصيرة واحترافية لشرح التطبيقات والمنتجات باستخدام GSAP وRemotion وFFmpeg، عبر قوالب برمجية سريعة التعديل ومتسقة بصرياً.",
    s2Title: "الأتمتة والأدوات الداخلية ولوحات التحكم",
    s2Desc:
      "بناء لوحات تحكم، أتمتة مستندات وبيانات بـ Python وGoogle Apps Script، وأدوات داخلية تعمل عبر Docker لتقليص العمل اليدوي الروتيني.",
    s3Title: "عمل هندسي جزئي عن بُعد",
    s3Desc:
      "دعم تقني وهندسي مرن (10–15 ساعة أسبوعياً) للشركات الأوروبية والدولية: أتمتة الاختبارات، السكربتات الداخلية، الأنظمة المدمجة (Embedded Linux / C / C++)، والدعم الفني للتطبيقات.",

    workEyebrow: "أعمال مختارة",
    workTitle: "مشاريع هندسية ونماذج عمل",
    workLead:
      "مختارات من الأنظمة والأدوات البرمجية وأعمال البحث والتطوير.",

    p1Cat: "فيديو برمجي · مفتوح المصدر",
    p1Title: "محرك قوالب موشن غرافيكس برمجي",
    p1Desc:
      "محرك رسوم متحركة حتمي يعتمد على GSAP وملفات JSON مع محرر ويب مرئي يدعم العربية (RTL)، ونظام ثيمات متكامل، وتصدير MP4 دقيق بالإطار عبر Playwright وFFmpeg بدقتي 1080×1920 و16:9.",
    p1Link: "عرض المستودع ←",

    p2Cat: "الأتمتة ولوحات التحكم",
    p2Title: "لوحات تحكم وتقارير تشغيلية",
    p2Desc:
      "لوحات تحكم للجداول والتقارير مبنية بـ TypeScript وJavaScript وGoogle Apps Script لاستبدال جداول البيانات اليدوية بمسارات عمل مؤتمتة ودقيقة.",
    p2Link: "عرض مستودع اللوحة العام ←",

    p3Cat: "مشروع تخرج · جامعة هالمستاد",
    p3Title: "توليد نماذج CAD من النصوص باستخدام الذكاء الاصطناعي",
    p3Desc:
      "تصميم واختبار مسار برمجي لتوليد نماذج ثلاثية الأبعاد من وصف نصي عبر CodeLlama وBlender Python API ومقارنة النتائج مع ChatGPT وGitHub Copilot.",
    p3Link: "قراءة البحث المنشور (DiVA) ←",

    p4Cat: "بحث وتطوير صناعي · HMS Industrial Networks",
    p4Title: "نماذج أنظمة مدمجة وذكاء اصطناعي وشبكات",
    p4Desc:
      "أكثر من عام في البحث والتطوير واختبار المنتجات الصناعية في مجالات الذكاء الاصطناعي الطرفي، Embedded Linux، والشبكات:",
    p4b1: "كاشف أشخاص طرفي: نموذج TensorFlow Lite على Raspberry Pi مع واجهة Django.",
    p4b2: "واجهة ويب لـ VPN: تحكم بعملاء VPN على أجهزة HMS عبر C وCGI وJavaScript.",
    p4b3: "راسم بيانات حساس المسافة (Modbus TCP): أداة Python وJupyterLab داخل Docker.",
    p4b4: "ربط حساسات عبر SPI: برنامج C++ مترجم للأنظمة المدمجة الصناعية.",

    p5Cat: "أنظمة مدمجة ونواة وقت حقيقي",
    p5Title: "نواة وقت حقيقي (Microkernel) وFreeRTOS على STM32F4",
    p5Desc:
      "بناء نواة وقت حقيقي من الصفر بلغة C، وتنفيذ FreeRTOS على متحكم STM32F4 مع تحليل الأداء عبر Tracealyzer.",
    p5Link1: "مستودع FreeRTOS ←",
    p5Link2: "مستودع النواة ←",

    expEyebrow: "الخلفية المهنية",
    expTitle: "الخبرة والمكدس التقني",
    e1Role: "متدرب هندسة — الذكاء الاصطناعي والأنظمة المدمجة والشبكات",
    e1Period: "أكثر من عام · السويد",
    e1Org: "HMS Industrial Networks",
    e1Desc:
      "تطوير واختبار نماذج صناعية في Embedded Linux، C/C++، Python، Docker، الرؤية الحاسوبية (TFLite)، وشبكات 5G.",
    e2Role: "مهندس دعم تطبيقات ميداني",
    e2Period: "السويد",
    e2Org: "Nohau Solutions",
    e2Desc:
      "تقديم الدعم الفني والحلول الهندسية لعملاء أدوات تطوير الأنظمة المدمجة.",
    e3Role: "بكالوريوس علوم وهندسة الحاسوب",
    e3Period: "تخرج ~2025 · السويد",
    e3Org: "جامعة هالمستاد (Halmstad University)",
    e3Desc:
      "تركيز على هندسة الأنظمة، الأنظمة المدمجة في الوقت الحقيقي، تعلم الآلة، وهندسة البرمجيات.",

    stack1Title: "اللغات وتطوير الويب",
    stack2Title: "الأتمتة والفيديو البرمجي",
    stack3Title: "الأنظمة والذكاء الاصطناعي والأمن",

    contactEyebrow: "التواصل",
    contactTitle: "لنبني شيئاً عملياً معاً",
    contactLead:
      "تحتاج فيديو تعريفي لمنتجك، أداة أتمتة أو لوحة تحكم، أو مهندساً موثوقاً لعمل جزئي عن بُعد؟ أرسل لي نبذة مختصرة عبر البريد وسأرد عليك سريعاً.",
    footerCopy: "عبدالرحمن عطية. مبني بـ HTML وCSS نظيف.",
    footerTop: "العودة للأعلى ↑"
  }
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.en;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = dict.langButton;
    toggleBtn.setAttribute("aria-label", dict.langButtonLabel);
  }

  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let initialLang = "en";
  try {
    const saved = localStorage.getItem("portfolio-lang");
    if (saved === "ar" || saved === "en") {
      initialLang = saved;
    }
  } catch {
    // Default to English
  }
  applyLanguage(initialLang);

  const toggleBtn = document.getElementById("lang-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const next = document.documentElement.lang === "ar" ? "en" : "ar";
      applyLanguage(next);
    });
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const lang = document.documentElement.lang === "ar" ? "ar" : "en";
      const feedbackId = btn.getAttribute("data-feedback");
      const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;

      try {
        await navigator.clipboard.writeText(EMAIL);
        if (feedbackEl) {
          feedbackEl.textContent = translations[lang].copiedMsg;
          window.setTimeout(() => {
            feedbackEl.textContent = "";
          }, 3000);
        }
      } catch {
        if (feedbackEl) {
          feedbackEl.textContent = translations[lang].copyFailMsg;
        }
      }
    });
  });
});
