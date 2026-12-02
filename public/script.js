const translations = {
  en: {
    navLabel:"Main navigation",languageLabel:"Choose language",navHome:"HOME",navSocials:"SOCIALS",navContact:"CONTACT",navSupport:"SUPPORT",
    kicker:"OFFICIAL WEBSITE",heroSubtitle:"A personal space for my work, platforms and connections.",scroll:"SCROLL TO EXPLORE",
    section01:"01 / CONNECT",socialTitle:"Find me online.",socialIntro:"Follow my work and stay connected across platforms.",groupSocial:"SOCIAL MEDIA",groupVideo:"YOUTUBE & STREAMING",groupOther:"ENTERTAINMENT & GAMING",mainChannel:"Main",musicChannel:"Music",gamingChannel:"Gaming",
    section02:"02 / CONTACT",contactTitle:"Let's get in touch.",contactIntro:"For conversations, questions and business inquiries.",personalContact:"PERSONAL",businessContact:"BUSINESS INQUIRIES",
    section03:"03 / SUPPORT",supportTitle:"Support my work.",supportIntro:"If you enjoy what I do, you can support me. Every contribution is entirely voluntary and comes with no obligations.",openPlatform:"OPEN PLATFORM ↗",copyAddress:"COPY ADDRESS",networkWarning:"Send USDT only through the TRON (TRC20) network. Using another network may result in permanent loss of funds.",
    footerCredit:"Designed & developed with assistance from ChatGPT.",backTop:"BACK TO TOP ↑",copied:"Address copied.",copyFailed:"Unable to copy. Please select the address manually."
  },
  ru: {
    navLabel:"Основная навигация",languageLabel:"Выбрать язык",navHome:"ГЛАВНАЯ",navSocials:"СОЦСЕТИ",navContact:"КОНТАКТЫ",navSupport:"ПОДДЕРЖКА",
    kicker:"ОФИЦИАЛЬНЫЙ САЙТ",heroSubtitle:"Личное пространство о моей деятельности, платформах и способах связи.",scroll:"ЛИСТАЙТЕ ДАЛЬШЕ",
    section01:"01 / СВЯЗЬ",socialTitle:"Я в интернете.",socialIntro:"Следите за моей деятельностью и оставайтесь на связи на разных платформах.",groupSocial:"СОЦИАЛЬНЫЕ СЕТИ",groupVideo:"YOUTUBE И СТРИМИНГ",groupOther:"РАЗВЛЕЧЕНИЯ И ИГРЫ",mainChannel:"Основной",musicChannel:"Музыка",gamingChannel:"Игры",
    section02:"02 / КОНТАКТЫ",contactTitle:"Давайте будем на связи.",contactIntro:"Для общения, вопросов и деловых предложений.",personalContact:"ЛИЧНАЯ СВЯЗЬ",businessContact:"ДЕЛОВЫЕ ПРЕДЛОЖЕНИЯ",
    section03:"03 / ПОДДЕРЖКА",supportTitle:"Поддержать мою деятельность.",supportIntro:"Если тебе нравится то, что я делаю, ты можешь поддержать меня. Любая поддержка исключительно добровольная и не предполагает никаких обязательств.",openPlatform:"ОТКРЫТЬ ПЛАТФОРМУ ↗",copyAddress:"СКОПИРОВАТЬ АДРЕС",networkWarning:"Отправляйте USDT только через сеть TRON (TRC20). Использование другой сети может привести к безвозвратной потере средств.",
    footerCredit:"Разработано при содействии ChatGPT.",backTop:"НАВЕРХ ↑",copied:"Адрес скопирован.",copyFailed:"Не удалось скопировать. Пожалуйста, выделите адрес вручную."
  },
  uz: {
    navLabel:"Asosiy navigatsiya",languageLabel:"Tilni tanlash",navHome:"BOSH SAHIFA",navSocials:"IJTIMOIY TARMOQLAR",navContact:"ALOQA",navSupport:"QO‘LLAB-QUVVATLASH",
    kicker:"RASMIY VEB-SAYT",heroSubtitle:"Faoliyatim, platformalarim va aloqa uchun shaxsiy makon.",scroll:"DAVOM ETISH UCHUN PASTGA",
    section01:"01 / ALOQA",socialTitle:"Internetda meni toping.",socialIntro:"Faoliyatimni kuzatib boring va turli platformalarda aloqada bo‘ling.",groupSocial:"IJTIMOIY TARMOQLAR",groupVideo:"YOUTUBE VA STRIMING",groupOther:"KO‘NGILOCHAR VA O‘YINLAR",mainChannel:"Asosiy",musicChannel:"Musiqa",gamingChannel:"O‘yinlar",
    section02:"02 / ALOQA",contactTitle:"Bog‘lanamiz.",contactIntro:"Muloqot, savollar va hamkorlik takliflari uchun.",personalContact:"SHAXSIY ALOQA",businessContact:"HAMKORLIK BO‘YICHA",
    section03:"03 / QO‘LLAB-QUVVATLASH",supportTitle:"Faoliyatimni qo‘llab-quvvatlang.",supportIntro:"Agar qilayotgan ishlarim sizga yoqsa, meni qo‘llab-quvvatlashingiz mumkin. Har qanday yordam mutlaqo ixtiyoriy va hech qanday majburiyat yuklamaydi.",openPlatform:"PLATFORMANI OCHISH ↗",copyAddress:"MANZILNI NUSXALASH",networkWarning:"USDT’ni faqat TRON (TRC20) tarmog‘i orqali yuboring. Boshqa tarmoqdan foydalanish mablag‘ning butunlay yo‘qolishiga olib kelishi mumkin.",
    footerCredit:"ChatGPT ko‘magida ishlab chiqilgan.",backTop:"YUQORIGA ↑",copied:"Manzil nusxalandi.",copyFailed:"Nusxalab bo‘lmadi. Iltimos, manzilni qo‘lda belgilang."
  }
};
const browserLang = (navigator.language || "en").toLowerCase();
const detected = browserLang.startsWith("ru") ? "ru" : browserLang.startsWith("uz") ? "uz" : "en";
let currentLang = localStorage.getItem("ashrafov-language") || detected;
if (!translations[currentLang]) currentLang = "en";
function setLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem("ashrafov-language", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.dataset.i18nAria;
    if (translations[lang][key]) el.setAttribute("aria-label", translations[lang][key]);
  });
  document.querySelectorAll("[data-lang]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
  const titles = {
    en:["Amir Ashrafov — Official Website","The official website of Amir Ashrafov. Social media, contact and voluntary support."],
    ru:["Амир Ашрафов — официальный сайт","Официальный сайт Амира Ашрафова. Социальные сети, контакты и добровольная поддержка."],
    uz:["Amir Ashrafov — rasmiy veb-sayt","Amir Ashrafovning rasmiy veb-sayti. Ijtimoiy tarmoqlar, aloqa va ixtiyoriy yordam."]
  };
  document.title = titles[lang][0];
  document.querySelector('meta[name="description"]').content = titles[lang][1];
  document.querySelector('meta[property="og:title"]').content = titles[lang][0];
  document.querySelector('meta[property="og:description"]').content = titles[lang][1];
}
document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
setLanguage(currentLang);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const copyButton = document.getElementById("copy-wallet");
copyButton.addEventListener("click", async () => {
  const address = document.getElementById("wallet").textContent.trim();
  const status = document.getElementById("copy-status");
  try {
    await navigator.clipboard.writeText(address);
    status.textContent = translations[currentLang].copied;
  } catch {
    status.textContent = translations[currentLang].copyFailed;
  }
});
