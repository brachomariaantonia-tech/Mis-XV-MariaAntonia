// =========================
// BOTÓN ABRIR INVITACIÓN
// =========================

const boton = document.getElementById("abrir");

if (boton) {

    boton.addEventListener("click", () => {

        document.getElementById("bienvenida").scrollIntoView({
            behavior: "smooth"
        });

    });

}

// =========================
// CONTADOR
// =========================

const fechaEvento = new Date("2026-12-19T21:00:00").getTime();

function actualizarContador() {

    const ahora = new Date().getTime();

    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {

        document.getElementById("dias").textContent = "0";
        document.getElementById("horas").textContent = "0";
        document.getElementById("minutos").textContent = "0";
        document.getElementById("segundos").textContent = "0";

        return;

    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;

}

actualizarContador();

setInterval(actualizarContador, 1000);

// =========================
// COPIAR ALIAS
// =========================

const botonAlias = document.getElementById("copiarAlias");

if (botonAlias) {

    botonAlias.addEventListener("click", () => {

        const alias = document.getElementById("alias").textContent;

        const mensaje = document.getElementById("mensajeCopiado");

        navigator.clipboard.writeText(alias).then(() => {

            mensaje.textContent = "✅ ¡Alias copiado!";

            setTimeout(() => {

                mensaje.textContent = "";

            }, 2000);

        }).catch(() => {

            mensaje.textContent = "❌ No se pudo copiar.";

        });

    });

}

// =========================
// WHATSAPP
// =========================

const botonWhatsapp = document.getElementById("whatsapp");

if (botonWhatsapp) {

    botonWhatsapp.addEventListener("click", () => {

        const telefono = "5491140737009"; // CAMBIAR POR TU NÚMERO

        const mensaje = encodeURIComponent(
            "¡Hola! Quiero confirmar mi asistencia a tus XV. ❤️"
        );

        window.open(
            `https://wa.me/${telefono}?text=${mensaje}`,
            "_blank"
        );

    });

}
// =========================
// ANIMACIONES
// =========================

const secciones = document.querySelectorAll("section");

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if(entrada.isIntersecting){

            entrada.target.classList.add("visible");

        }

    });

},{
    threshold:0.2
});

secciones.forEach((seccion)=>{

    if(seccion.id !== "inicio"){

        seccion.classList.add("oculto");

    }

    observador.observe(seccion);

});