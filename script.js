
/* ==========================================
   NOIR STUDIO — INTERACTION ENGINE
   HTML + CSS + VANILLA JAVASCRIPT
========================================== */

/* ==========================================
   01. PERSONAL SETTINGS
   ADD YOUR REAL DETAILS HERE LATER
========================================== */

const CONFIG = {
  name: "Your Name",

  // International format, digits only.
  // Example format: country code + phone number.
  // Leave empty until you have your number.
  whatsapp: "",

  email: "",

  socials: {
    instagram: "",
    github: "",
    linkedin: ""
  }
};


/* ==========================================
   02. LANGUAGE CONTENT
========================================== */

const translations = {

  en: {
    navHome: "Home",
    navWork: "Work",
    navAbout: "About",
    navServices: "Services",
    navContact: "Contact",
    navCta: "Start a project ↗",

    availability: "Available for new projects",
    heroEyebrow: "INDEPENDENT DIGITAL CREATOR",
    heroTitle: 'Building digital experiences that <span>matter.</span>',
    heroDescription: "I design and develop modern websites that combine beautiful visuals, thoughtful experiences and powerful functionality.",
    heroWork: "Explore my work ↗",
    heroContact: "Let's talk",
    heroFooterLeft: "DESIGN · DEVELOPMENT · CREATIVITY",
    heroFooterRight: "DISCOVER MORE ↓",

    introEyebrow: "A DIFFERENT APPROACH",
    introText: "Great digital work is more than appearance. It's the perfect balance between <strong>design, performance and experience.</strong>",

    workEyebrow: "01 / SELECTED WORK",
    workTitle: 'A few things I\'ve <span>created.</span>',
    workDescription: "A curated selection of digital concepts and creative projects.",
    filterAll: "All work",
    filterWeb: "Websites",
    filterDashboard: "Dashboards",
    filterBrand: "Branding",
    demoNote: "Featured visuals are demonstration concepts. Replace them with your actual projects before publishing.",

    aboutEyebrow: "02 / ABOUT ME",
    aboutTitle: 'Thoughtful design. <span>Meaningful results.</span>',
    aboutText: "I'm a digital creator passionate about turning ideas into practical and beautiful digital experiences. I care about every detail, from the first sketch to the final interaction.",
    aboutLink: "Let's create something together ↗",
    factOne: "Creative mindset",
    factTwo: "Clean development",
    factThree: "User-focused design",

    skillsEyebrow: "03 / MY TOOLKIT",
    skillsTitle: 'Skills & <span>expertise.</span>',
    skillsDescription: "The technologies and creative disciplines behind my work.",

    servicesEyebrow: "04 / WHAT I OFFER",
    servicesTitle: 'Services that <span>make a difference.</span>',
    serviceOne: "Website Design",
    serviceOneDesc: "Modern, elegant and user-friendly websites.",
    serviceTwo: "Website Development",
    serviceTwoDesc: "Fast and responsive websites built with modern standards.",
    serviceThree: "Business Websites",
    serviceThreeDesc: "Professional websites that present your business clearly.",
    serviceFour: "Dashboard Interfaces",
    serviceFourDesc: "Organized interfaces for business and data management.",

    processEyebrow: "05 / HOW I WORK",
    processTitle: 'From idea to <span>reality.</span>',
    processOne: "Discovery",
    processOneDesc: "Understanding your goals and project requirements.",
    processTwo: "Planning",
    processTwoDesc: "Creating the structure and experience.",
    processThree: "Development",
    processThreeDesc: "Building and refining every detail.",
    processFour: "Delivery",
    processFourDesc: "Testing, final adjustments and handover.",

    reviewsEyebrow: "06 / CLIENT EXPERIENCE",
    reviewsTitle: 'Built on <span>good experiences.</span>',
    reviewsPlaceholder: "Your next client's words could be here.",
    reviewsDesc: "Add genuine feedback from clients after completing real projects.",

    faqEyebrow: "07 / FAQ",
    faqTitle: 'A few things you might <span>wonder.</span>',
    faqOne: "What kind of websites can you build?",
    faqOneAnswer: "Business websites, portfolios, landing pages and dashboard interfaces.",
    faqTwo: "Will my website work on mobile?",
    faqTwoAnswer: "Yes. Responsive design is part of the development process.",
    faqThree: "Can I request custom features?",
    faqThreeAnswer: "Yes. Share your requirements through the project request form.",
    faqFour: "How can I start a project?",
    faqFourAnswer: "Complete the project form below and send your request through WhatsApp.",

    contactEyebrow: "08 / LET'S WORK TOGETHER",
    contactTitle: 'Have an idea? <span>Let\'s build it.</span>',
    contactDescription: "Tell me about your project. Let's make something meaningful.",
    labelName: "Your name *",
    labelEmail: "Email address *",
    labelType: "Project type *",
    labelBudget: "Estimated budget",
    labelDetails: "Tell me about your project *",
    selectType: "Select a service",
    submitButton: "Send project request",
    formNote: "Your request will be prepared as a WhatsApp message. No data is stored by this demo form.",
    directContact: "DIRECT CONTACT",
    contactSidebarTitle: "Let's talk about your next project.",
    contactAvailable: "Open to interesting projects",

    footerText: "Thoughtfully designed. Carefully developed."
  },

  ar: {
    navHome: "الرئيسية",
    navWork: "أعمالي",
    navAbout: "من أنا",
    navServices: "الخدمات",
    navContact: "تواصل معي",
    navCta: "ابدأ مشروعك ↗",

    availability: "متاح لاستقبال مشاريع جديدة",
    heroEyebrow: "مطور ومصمم رقمي مستقل",
    heroTitle: 'أبني تجارب رقمية <span>تستحق التميز.</span>',
    heroDescription: "أصمم وأطور مواقع عصرية تجمع بين جمال التصميم وسهولة الاستخدام والقوة التقنية.",
    heroWork: "استكشف أعمالي ↗",
    heroContact: "تواصل معي",
    heroFooterLeft: "تصميم · تطوير · إبداع",
    heroFooterRight: "اكتشف المزيد ↓",

    introEyebrow: "رؤية مختلفة",
    introText: "العمل الرقمي المميز لا يعتمد على المظهر فقط، بل على التوازن بين <strong>التصميم والأداء وتجربة المستخدم.</strong>",

    workEyebrow: "01 / أعمال مختارة",
    workTitle: 'بعض الأعمال التي <span>أبدعتها.</span>',
    workDescription: "مجموعة مختارة من الأفكار والمشاريع والتجارب الرقمية.",
    filterAll: "كل الأعمال",
    filterWeb: "مواقع إلكترونية",
    filterDashboard: "لوحات التحكم",
    filterBrand: "الهوية البصرية",
    demoNote: "الصور والمشاريع المعروضة نماذج تجريبية. استبدلها بأعمالك الحقيقية قبل النشر.",

    aboutEyebrow: "02 / نبذة عني",
    aboutTitle: 'تصميم مدروس. <span>نتائج مؤثرة.</span>',
    aboutText: "أنا مطور ومبدع رقمي أهتم بتحويل الأفكار إلى تجارب رقمية عملية وجميلة. أهتم بكل التفاصيل من أول فكرة وحتى التفاعل النهائي.",
    aboutLink: "لنبنِ شيئاً مميزاً معاً ↗",
    factOne: "تفكير إبداعي",
    factTwo: "تطوير منظم",
    factThree: "الاهتمام بالمستخدم",

    skillsEyebrow: "03 / مهاراتي",
    skillsTitle: 'المهارات و<span>الخبرات.</span>',
    skillsDescription: "التقنيات والمجالات الإبداعية التي أعتمد عليها في عملي.",

    servicesEyebrow: "04 / ماذا أقدم؟",
    servicesTitle: 'خدمات تصنع <span>الفرق.</span>',
    serviceOne: "تصميم المواقع",
    serviceOneDesc: "مواقع عصرية وأنيقة وسهلة الاستخدام.",
    serviceTwo: "تطوير المواقع",
    serviceTwoDesc: "مواقع سريعة ومتجاوبة وفق المعايير الحديثة.",
    serviceThree: "مواقع الشركات",
    serviceThreeDesc: "مواقع احترافية تعرض نشاطك التجاري بصورة مميزة.",
    serviceFour: "واجهات لوحات التحكم",
    serviceFourDesc: "واجهات منظمة لإدارة الأعمال والبيانات.",

    processEyebrow: "05 / طريقة العمل",
    processTitle: 'من الفكرة إلى <span>التنفيذ.</span>',
    processOne: "فهم المشروع",
    processOneDesc: "فهم أهدافك ومتطلبات المشروع.",
    processTwo: "التخطيط",
    processTwoDesc: "تحديد الهيكل وتجربة المستخدم.",
    processThree: "التطوير",
    processThreeDesc: "بناء الموقع وتحسين جميع التفاصيل.",
    processFour: "التسليم",
    processFourDesc: "الاختبار والتعديلات النهائية والتسليم.",

    reviewsEyebrow: "06 / تجربة العملاء",
    reviewsTitle: 'نبني على <span>تجارب مميزة.</span>',
    reviewsPlaceholder: "هنا يمكن عرض آراء عملائك القادمين.",
    reviewsDesc: "أضف آراء حقيقية من عملائك بعد إنجاز المشاريع الفعلية.",

    faqEyebrow: "07 / الأسئلة الشائعة",
    faqTitle: 'بعض الأسئلة التي <span>قد تخطر ببالك.</span>',
    faqOne: "ما أنواع المواقع التي يمكنك تطويرها؟",
    faqOneAnswer: "مواقع الشركات والبورتفوليو والصفحات التسويقية ولوحات التحكم.",
    faqTwo: "هل سيعمل الموقع على الجوال؟",
    faqTwoAnswer: "نعم، التصميم المتجاوب جزء أساسي من عملية التطوير.",
    faqThree: "هل يمكن طلب خصائص مخصصة؟",
    faqThreeAnswer: "نعم، يمكنك توضيح جميع المتطلبات من خلال نموذج المشروع.",
    faqFour: "كيف أبدأ مشروعاً جديداً؟",
    faqFourAnswer: "املأ نموذج المشروع الموجود بالأسفل وأرسل طلبك عبر واتساب.",

    contactEyebrow: "08 / لنعمل معاً",
    contactTitle: 'لديك فكرة؟ <span>دعنا ننفذها.</span>',
    contactDescription: "حدثني عن مشروعك ولنبدأ بتحويل فكرتك إلى واقع.",
    labelName: "اسمك *",
    labelEmail: "البريد الإلكتروني *",
    labelType: "نوع المشروع *",
    labelBudget: "الميزانية المتوقعة",
    labelDetails: "حدثني عن مشروعك *",
    selectType: "اختر الخدمة",
    submitButton: "إرسال طلب المشروع",
    formNote: "سيتم تجهيز طلبك كرسالة واتساب. هذا النموذج التجريبي لا يخزن البيانات.",
    directContact: "تواصل مباشر",
    contactSidebarTitle: "دعنا نتحدث عن مشروعك القادم.",
    contactAvailable: "متاح للمشاريع المميزة",

    footerText: "تصميم مدروس. تطوير متقن."
  }

};


/* ==========================================
   03. LANGUAGE ENGINE
========================================== */

const languageBtn = document.getElementById("languageBtn");

function setLanguage(language) {

  const lang = language === "ar" ? "ar" : "en";

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.body.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;
    const translated = translations[lang][key];

    if (translated !== undefined) {
      element.innerHTML = translated;
    }

  });

  if (languageBtn) {
    languageBtn.textContent = lang === "ar" ? "English" : "عربي";
  }

  localStorage.setItem("noir-language", lang);

}

const savedLanguage = localStorage.getItem("noir-language") || "en";

setLanguage(savedLanguage);

languageBtn?.addEventListener("click", () => {

  const current = document.documentElement.lang;

  setLanguage(current === "en" ? "ar" : "en");

});


/* ==========================================
   04. PRELOADER
========================================== */

window.addEventListener("load", () => {

  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader?.classList.add("hide");
  }, 400);

});


/* ==========================================
   05. MOBILE NAVIGATION
========================================== */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn?.addEventListener("click", () => {

  const opened = nav.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", String(opened));

});

document.querySelectorAll(".nav a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");

  });

});


/* ==========================================
   06. HEADER SCROLL
========================================== */

const header = document.getElementById("header");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

  const position = window.scrollY;

  header?.classList.toggle("scrolled", position > 30);
  backTop?.classList.toggle("show", position > 500);

}, { passive: true });

backTop?.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* ==========================================
   07. SCROLL REVEAL
========================================== */

const revealObserver = new IntersectionObserver((entries, observer) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");
      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12,
  rootMargin: "0px 0px -30px 0px"
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


/* ==========================================
   08. PROJECT FILTERS
========================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    projectCards.forEach(card => {

      const matches =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("hidden", !matches);

    });

  });

});


/* ==========================================
   09. ACTIVE NAVIGATION
========================================== */

const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

const activeObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    navLinks.forEach(link => {

      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + entry.target.id
      );

    });

  });

}, {
  rootMargin: "-35% 0px -55% 0px"
});

pageSections.forEach(section => {
  activeObserver.observe(section);
});


/* ==========================================
   10. WHATSAPP PROJECT FORM
========================================== */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm?.addEventListener("submit", event => {

  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  if (!CONFIG.whatsapp) {

    formStatus.textContent =
      document.documentElement.lang === "ar"
        ? "أضف رقم واتساب الخاص بك في إعدادات CONFIG داخل ملف JavaScript أولاً."
        : "Please add your WhatsApp number in the CONFIG settings first.";

    return;
  }

  const formData = new FormData(contactForm);

  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const type = formData.get("type");
  const budget = formData.get("budget");
  const details = formData.get("details").trim();

  const isArabic = document.documentElement.lang === "ar";

  const message = isArabic
    ? `طلب مشروع جديد\n\nالاسم: ${name}\nالبريد: ${email}\nنوع المشروع: ${type}\nالميزانية: ${budget}\n\nتفاصيل المشروع:\n${details}`
    : `NEW PROJECT REQUEST\n\nName: ${name}\nEmail: ${email}\nProject type: ${type}\nBudget: ${budget}\n\nProject details:\n${details}`;

  const whatsappURL =
    "https://wa.me/" +
    CONFIG.whatsapp.replace(/\D/g, "") +
    "?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

});


/* ==========================================
   11. SOCIAL LINKS
========================================== */

document.querySelectorAll("[data-social]").forEach(link => {

  const platform = link.dataset.social;
  const url = CONFIG.socials[platform];

  if (url) {

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

  } else {

    link.href = "#";
    link.addEventListener("click", event => {
      event.preventDefault();
    });

  }

});


/* ==========================================
   12. CONTACT SHORTCUTS
========================================== */

document.querySelectorAll("[data-contact]").forEach(button => {

  button.addEventListener("click", async () => {

    const type = button.dataset.contact;

    const value = type === "whatsapp"
      ? CONFIG.whatsapp
      : CONFIG.email;

    if (!value) {

      const message =
        document.documentElement.lang === "ar"
          ? "أضف بيانات التواصل في إعدادات CONFIG أولاً."
          : "Add your contact details in CONFIG first.";

      if (formStatus) formStatus.textContent = message;

      return;
    }

    if (type === "whatsapp") {

      window.open(
        "https://wa.me/" + value.replace(/\D/g, ""),
        "_blank",
        "noopener,noreferrer"
      );

    } else {

      window.location.href = "mailto:" + value;

    }

  });

});


/* ==========================================
   13. DYNAMIC COPYRIGHT
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   14. ACCESSIBILITY / KEYBOARD
========================================== */

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {

    nav?.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");

  }

});


/* ==========================================
   15. BRAND CONSOLE
========================================== */

console.log(
  "%c NOIR® STUDIO ",
  "background:#315fbd;color:white;padding:12px;font-size:17px;font-weight:bold;"
);

console.log(
  "%c Thoughtfully designed. Carefully developed.",
  "color:#315fbd;font-size:12px;"
);
