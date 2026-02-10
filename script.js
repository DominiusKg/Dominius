// Появление блоков при скролле
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', checkSections);

function checkSections() {
    const triggerBottom = window.innerHeight * 0.9;
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < triggerBottom){
            section.classList.add('visible');
        }
    });
}

// Запускаем проверку сразу
checkSections();
