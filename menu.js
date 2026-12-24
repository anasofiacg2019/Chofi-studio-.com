// Crea el botón hamburguesa en las páginas que tengan menú
const menu = document.querySelector(".menu");
const panel = document.querySelector(".menu-derecha");

if (menu && panel) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton-menu";
    boton.textContent = "☰";
    boton.setAttribute("aria-label", "Abrir menú");
    boton.setAttribute("aria-expanded", "false");
    menu.appendChild(boton);

    function cambiarMenu(abierto) {
        panel.classList.toggle("abierto", abierto);
        boton.textContent = abierto ? "✕" : "☰";
        boton.setAttribute("aria-expanded", String(abierto));
    }

    boton.addEventListener("click", () => {
        cambiarMenu(!panel.classList.contains("abierto"));
    });

    panel.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => cambiarMenu(false));
    });
}