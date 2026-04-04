const backToTopButton = document.querySelector("#backToTop");

window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) { // Aparece após rolar 300px
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth" // Rolagem suave
    });
});