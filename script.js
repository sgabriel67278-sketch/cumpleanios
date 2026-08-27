// ========================================
// ABRIR SORPRESA
// ========================================

function abrirSorpresa() {

    document.getElementById("inicio").style.display = "none";

    document.getElementById("contenido").style.display = "block";

    lanzarConfeti();

}


// ========================================
// MENSAJE FINAL
// ========================================

function mostrarMensaje() {

    const mensaje = document.getElementById("mensajeFinal");

    mensaje.classList.remove("oculto");

    lanzarConfeti();

}


// ========================================
// CUENTA REGRESIVA
// ========================================

// CAMBIA ESTA FECHA
const fechaCumpleanos = new Date("2026-08-27T00:00:00").getTime();


function actualizarContador() {

    const ahora = new Date().getTime();

    const diferencia = fechaCumpleanos - ahora;


    if (diferencia <= 0) {

        document.getElementById("dias").innerText = "00";
        document.getElementById("horas").innerText = "00";
        document.getElementById("minutos").innerText = "00";
        document.getElementById("segundos").innerText = "00";

        return;

    }


    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );

    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );

    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );


    document.getElementById("dias").innerText =
        String(dias).padStart(2, "0");

    document.getElementById("horas").innerText =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").innerText =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").innerText =
        String(segundos).padStart(2, "0");

}


setInterval(actualizarContador, 1000);

actualizarContador();


// ========================================
// CONFETI
// ========================================

function lanzarConfeti() {

    for (let i = 0; i < 80; i++) {

        const confeti = document.createElement("div");

        confeti.innerHTML = "🎉";

        confeti.style.position = "fixed";

        confeti.style.left =
            Math.random() * 100 + "%";

        confeti.style.top = "-50px";

        confeti.style.fontSize =
            Math.random() * 20 + 15 + "px";

        confeti.style.zIndex = "999";

        confeti.style.transition =
            "transform 3s linear, opacity 3s";

        document.body.appendChild(confeti);


        setTimeout(() => {

            confeti.style.transform =
                `translateY(${window.innerHeight + 100}px) rotate(720deg)`;

            confeti.style.opacity = "0";

        }, 100);


        setTimeout(() => {

            confeti.remove();

        }, 3500);

    }

}