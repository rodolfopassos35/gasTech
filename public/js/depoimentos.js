const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 }); // Ativa quando 10% do card aparece

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));