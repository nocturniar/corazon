const boton = document.getElementById("boton");
const dedicatoria = document.getElementById("dedicatoria");
const musica = document.getElementById("musica");

boton.addEventListener("click", () => {

    // Mostrar la dedicatoria
    dedicatoria.classList.remove("oculto");

    // Cambiar el texto del botón
    boton.textContent = "Espero que te guste ❤️";

    // Reproducir la música
    musica.play().catch(error => {
        console.log("No se pudo reproducir la música:", error);
    });

    // Ocultar el botón
    boton.style.display = "none";

});