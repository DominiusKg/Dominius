let lang = localStorage.getItem("lang") || "ru";

const texts = {
    ru: {
        title: "Регистрация и создание компаний",
        desc: "Юридическое сопровождение бизнеса: открытие компаний, регистрация юридических лиц и консультации.",
        more: "Подробнее",
        contacts: "Контакты",
        about: "О нас",
        footer: "© 2026 Dominius. Все права защищены."
    },
    en: {
        title: "Company Registration and Formation",
        desc: "Legal support for business: company formation, legal entity registration and consulting.",
        more: "Learn more",
        contacts: "Contacts",
        about: "About us",
        footer: "© 2026 Dominius. All rights reserved."
    }
};

function setLanguage(l) {
    document.getElementById("title").innerText = texts[l].title;
    document.getElementById("desc").innerText = texts[l].desc;
    document.getElementById("btnMore").innerText = texts[l].more;
    document.getElementById("btnContacts").innerText = texts[l].contacts;
    document.getElementById("btnAbout").innerText = texts[l].about;
    document.getElementById("footerText").innerText = texts[l].footer;

    document.getElementById("langBtn").innerText = l === "ru" ? "EN" : "RU";
}

document.getElementById("langBtn").onclick = () => {
    lang = lang === "ru" ? "en" : "ru";
    localStorage.setItem("lang", lang);
    setLanguage(lang);
};

setLanguage(lang);
