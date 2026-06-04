/* =========================
   HEADER SCROLL
========================= */

window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});




/* =========================
   FORMULARIO
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Formulario enviado correctamente");

        this.reset();

    });

}


/* =========================
   BOTÓN WHATSAPP
========================= */

const waButton = document.querySelector(".whatsapp-studio");

if (waButton) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 450) {
            waButton.classList.add("show");
        } else {
            waButton.classList.remove("show");
        }

    });

}


/* =========================
   MENÚ HAMBURGUESA
========================= */

cconst menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if(menuToggle && navMenu){

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active");

    });

}
}