 
const botonBuscar = document.getElementById("botonBuscar");
const campoBuscar = document.getElementById("campoBuscar");

botonBuscar.addEventListener("click", function () {

    campoBuscar.classList.toggle("activo");

    if (campoBuscar.classList.contains("activo")) {
        campoBuscar.focus();
    } else {
        campoBuscar.value = "";
    }

});

campoBuscar.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        const palabra = campoBuscar.value.toLowerCase().trim();

        if (palabra === "") return;

        const elementos = document.querySelectorAll("h1, h2, h3, p");

        let encontrado = false;

        elementos.forEach(elemento => {

            if (!encontrado &&
                elemento.textContent.toLowerCase().includes(palabra)) {

                elemento.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                encontrado = true;
            }

        });

        if (!encontrado) {
            alert("No encontramos resultados.");
        }
    }
});



const botones = document.querySelectorAll(".area-button");

botones.forEach((boton) => {

    boton.addEventListener("click", function(event) {

        event.preventDefault();

        const destino = this.getAttribute("href");

        this.classList.add("is-pressed");

        setTimeout(() => {
            window.location.href = destino;
        }, 180);

    });

});
