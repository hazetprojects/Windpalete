const textNav = document.getElementById ("text-nav");
const menuIcon = document.getElementById ("menu-icon");


menuIcon.addEventListener("click", () => {
    textNav.classList.toggle("hidden") ;
}) ;