const navBtn = document.querySelector(".nav__btn")
const navMenu = document.querySelector(".mobile")


let navOpen = false;
navBtn.addEventListener("click", function () {
    if (navOpen) {
        navBtn.classList.remove("nav__btn--open")
        navMenu.classList.remove("mobile--open")

        navOpen = false
    } else {
        navBtn.classList.add("nav__btn--open")
        navMenu.classList.add("mobile--open")
        navOpen = true
    }
})