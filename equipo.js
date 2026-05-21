
const formConsulta = document.getElementById("formConsulta");
const mensajeResultado = document.getElementById("mensaje");

if (formConsulta) {
    formConsulta.addEventListener("submit", function (e) {
        e.preventDefault(); // Evita que la página se recargue

        const nombre = formConsulta.querySelector('input[type="text"]').value.trim();

        mensajeResultado.textContent = "✅ Gracias, " + nombre + ". Recibimos tu consulta. Nos comunicaremos pronto.";
        mensajeResultado.style.color = "#0b1f3a";
        mensajeResultado.style.marginTop = "15px";
        mensajeResultado.style.fontWeight = "bold";

        setTimeout(function () {
            formConsulta.reset();
            mensajeResultado.textContent = "";
        }, 3000);
    });
}

const enlaces = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
    let posicionActual = window.scrollY + 100;

    enlaces.forEach(function (enlace) {
        const href = enlace.getAttribute("href");

        // Solo aplica a enlaces de sección (anclas locales)
        if (href && href.startsWith("#")) {
            const seccion = document.querySelector(href);
            if (seccion) {
                const inicio = seccion.offsetTop;
                const fin = inicio + seccion.offsetHeight;

                if (posicionActual >= inicio && posicionActual < fin) {
                    enlace.style.color = "#d4af37";
                } else {
                    enlace.style.color = "white";
                }
            }
        }
    });
});

const footerTexto = document.querySelector("footer p");

if (footerTexto) {
    const anioActual = new Date().getFullYear();
    footerTexto.textContent = footerTexto.textContent.replace(/\d{4}/, anioActual);
}

console.log("✅ scripts.js cargado correctamente — SORJUSTI ASOCIADOS");
