const translations = {
ru: {
navHome:"Главная",navProjects:"Проекты",navSocials:"Социальные сети",navContact:"Контакты",navDonate:"Поддержать",
kicker:"ПЕРСОНАЛЬНЫЙ САЙТ",hello:"ПРИВЕТ, Я",intro:"Создаю медиа, развиваю проекты и исследую мир автомобильных технологий.",
sectionLabel:"НАПРАВЛЕНИЯ",projectsTitle:"Проекты",projectsNote:"Идеи, которые становятся реальными проектами.",
evDesc:"Электромобили и технологии будущего.",motorsDesc:"Покупка и продажа автомобилей.",
socialTitle:"Социальные сети",socialNote:"Следите за обновлениями и новыми публикациями.",
contactTitle:"Контакты",contactNote:"Для сотрудничества, предложений и деловых запросов.",contactPrompt:"Есть идея или предложение?",
emailPlaceholder:"Электронная почта будет добавлена",contactFoot:"Открыт к интересным проектам и сотрудничеству.",
donateTitle:"Поддержать",donateText:"Если вам близко то, что я делаю, вы можете поддержать развитие проектов. Любая поддержка полностью добровольна и очень ценна.",
donatePending:"Платёжные ссылки будут добавлены после проверки доступности и настройки.",backTop:"НАВЕРХ ↑"
},
uz: {
navHome:"Bosh sahifa",navProjects:"Loyihalar",navSocials:"Ijtimoiy tarmoqlar",navContact:"Aloqa",navDonate:"Qo‘llab-quvvatlash",
kicker:"SHAXSIY SAYT",hello:"SALOM, MEN",intro:"Media yarataman, loyihalarni rivojlantiraman va avtomobil texnologiyalari olamini o‘rganaman.",
sectionLabel:"YO‘NALISHLAR",projectsTitle:"Loyihalar",projectsNote:"Haqiqiy loyihalarga aylanayotgan g‘oyalar.",
evDesc:"Elektromobillar va kelajak texnologiyalari.",motorsDesc:"Avtomobillarni sotib olish va sotish.",
socialTitle:"Ijtimoiy tarmoqlar",socialNote:"Yangiliklar va yangi nashrlarni kuzatib boring.",
contactTitle:"Aloqa",contactNote:"Hamkorlik, takliflar va ish yuzasidan murojaatlar uchun.",contactPrompt:"G‘oya yoki taklifingiz bormi?",
emailPlaceholder:"Elektron pochta manzili keyin qo‘shiladi",contactFoot:"Qiziqarli loyihalar va hamkorlik uchun ochiqman.",
donateTitle:"Qo‘llab-quvvatlash",donateText:"Faoliyatim sizga ma’qul bo‘lsa, loyihalar rivojini qo‘llab-quvvatlashingiz mumkin. Har qanday yordam ixtiyoriy va juda qadrlanadi.",
donatePending:"To‘lov havolalari imkoniyatlar tekshirilgach va sozlangach qo‘shiladi.",backTop:"YUQORIGA ↑"
},
en: {
navHome:"Home",navProjects:"Projects",navSocials:"Socials",navContact:"Contact",navDonate:"Support",
kicker:"PERSONAL WEBSITE",hello:"HELLO, I'M",intro:"I create media, build projects and explore the world of automotive technology.",
sectionLabel:"FOCUS AREAS",projectsTitle:"Projects",projectsNote:"Ideas turning into real projects.",
evDesc:"Electric vehicles and future technologies.",motorsDesc:"Car buying and selling.",
socialTitle:"Socials",socialNote:"Follow updates and new publications.",
contactTitle:"Contact",contactNote:"For collaborations, proposals and business enquiries.",contactPrompt:"Have an idea or a proposal?",
emailPlaceholder:"Email address to be added",contactFoot:"Open to interesting projects and collaborations.",
donateTitle:"Support",donateText:"If you enjoy what I do, you can support the growth of these projects. Every contribution is entirely voluntary and appreciated.",
donatePending:"Payment links will be added after availability checks and setup.",backTop:"BACK TO TOP ↑"
}
};
const langButtons = document.querySelectorAll(".lang");
function setLanguage(lang){
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(dict[key]) el.textContent=dict[key];
  });
  langButtons.forEach(btn=>btn.classList.toggle("active",btn.dataset.lang===lang));
  try{localStorage.setItem("ashrafov-language",lang)}catch(e){}
}
langButtons.forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));
try{setLanguage(localStorage.getItem("ashrafov-language")||"ru")}catch(e){setLanguage("ru")}
const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".desktop-nav");
toggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");
}));
