document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".nav-menu .nav-link");
    const menuOpenButton = document.querySelector("#menu-open-button");
    const menuCloseButton = document.querySelector("#menu-close-button");

    if (menuOpenButton) {
        menuOpenButton.addEventListener("click", () => {
            document.body.classList.add("show-mobile-menu");
        });
    }

    if (menuCloseButton) {
        menuCloseButton.addEventListener("click", () => {
            document.body.classList.remove("show-mobile-menu");
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            document.body.classList.remove("show-mobile-menu");
        });
    });

});

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
}

const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");

// Open / Close by bag icon
cartIcon.addEventListener("click", () => {
    cartTab.classList.toggle("active");
});

// Close button
closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    cartTab.classList.remove("active");
});