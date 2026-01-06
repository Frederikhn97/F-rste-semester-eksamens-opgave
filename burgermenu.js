document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const menu = document.getElementById("mainmenu");

  if (!burger || !menu) return;

  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";

    burger.setAttribute("aria-expanded", !isOpen);
    menu.classList.toggle("menu--open", !isOpen);
    burger.classList.toggle("burger--open", !isOpen);
  });
});
