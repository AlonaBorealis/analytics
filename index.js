const btnToToggleMenuVisibility = document.querySelector(".header__burger-menu");
const header = document.querySelector(".header");

btnToToggleMenuVisibility.addEventListener("click", () => {
	header.classList.toggle("mobile-menu--open");
});
