document.addEventListener("DOMContentLoaded", function () {

    const langBtn = document.getElementById("langBtn");
    let currentLang = "ru";

    langBtn.addEventListener("click", function () {

        currentLang = currentLang === "ru" ? "en" : "ru";
        langBtn.textContent = currentLang === "ru" ? "EN" : "RU";

        document.documentElement.lang = currentLang;

        document.querySelectorAll("[data-ru]").forEach(function (el) {
            el.textContent = el.getAttribute("data-" + currentLang);
        });

    });

});
