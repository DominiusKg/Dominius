const langBtn = document.getElementById("langBtn");

const translations = {
    ru: {
        title: "Регистрация и создание компаний",
        desc: "Юридическое сопровождение бизнеса: открытие компаний, регистрация юридических лиц и консультации.",
        btnMore: "Подробнее",
        btnContacts: "Контакты",
        btnAbout: "О нас",
        footer: "© 2026 Dominius. Все права защищены."
    },
    en: {
        title: "Company Registration and Formation",
        desc: "Legal support for business: company formation, legal entity registration and consulting.",
        btnMore: "Services",
        btnContacts: "Contacts",
        btnAbout: "About us",
        footer: "© 2026 Dominius. All rights reserved."
    }
};

// текущий язык
let currentLang = localStorage.getItem("lang") || "ru";

function applyLang(lang) {
    if (document.getElementById("title"))
        document.getElementById("title").textContent = translations[lang].title;

    if (document.getElementById("desc"))
        document.getElementById("desc").textContent = translations[lang].desc;

    if (document.getElementById("btnMore"))
        document.getElementById("btnMore").textContent = translations[lang].btnMore;

    if (document.getElementById("btnContacts"))
        document.getElementById("btnContacts").textContent = translations[lang].btnContacts;

    if (document.getElementById("btnAbout"))
        document.getElementById("btnAbout").textContent = translations[lang].btnAbout;

    if (document.getElementById("footerText"))
        document.getElementById("footerText").textContent = translations[lang].footer;

    if (langBtn)
        langBtn.textContent = lang === "ru" ? "EN" : "RU";
}

// применяем язык при загрузке
applyLang(currentLang);

// переключение
if (langBtn) {
    langBtn.addEventListener("click", () => {
        currentLang = currentLang === "ru" ? "en" : "ru";
        localStorage.setItem("lang", currentLang);
        applyLang(currentLang);
    });
}

