
// ==========================================
// CUENTA REGRESIVA AL AÑO NUEVO 2027
// ==========================================

const fechaObjetivo = new Date(
    "2027-01-01T00:00:00-05:00"
).getTime();

function actualizarContador() {

    const ahora = Date.now();

    const diferencia = fechaObjetivo - ahora;

    if (diferencia <= 0) {

        document.querySelector("h1").textContent =
            "¡Feliz Año Nuevo 2027! 🎆";

        ["dias", "horas", "minutos", "segundos"].forEach(id => {

            document.getElementById(id).textContent = "00";

        });

        iniciarFuegos();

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

    document.getElementById("dias").textContent = dias;

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");

}

actualizarContador();

setInterval(actualizarContador, 1000);


// ==========================================
// MÚSICA AUTOMÁTICA
// ==========================================

const musica = document.getElementById("musica");

const botonMusica = document.getElementById("botonMusica");

musica.volume = 0.5;

// Intentar reproducir al cargar la página

window.addEventListener("load", async () => {

    try {

        await musica.play();

        botonMusica.textContent = "⏸ Pausar música";

    } catch (error) {

        console.log("Reproducción automática bloqueada por el navegador.");

        botonMusica.textContent = "🎵 Activar música";

    }

});

// Control del botón

async function controlarMusica() {

    if (musica.paused) {

        try {

            await musica.play();

            botonMusica.textContent = "⏸ Pausar música";

        } catch (error) {

            alert("No se pudo reproducir la música. Revisa el archivo musica.mp3.");

        }

    } else {

        musica.pause();

        botonMusica.textContent = "🎵 Reproducir música";

    }

}


// ==========================================
// GENERAR NIEVE
// ==========================================

const contenedorNieve = document.getElementById("nieve");

for (let i = 0; i < 60; i++) {

    const copo = document.createElement("span");

    copo.className = "copo";

    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "%";

    copo.style.fontSize =
        (Math.random() * 12 + 8) + "px";

    copo.style.animationDuration =
        (Math.random() * 8 + 5) + "s";

    copo.style.animationDelay =
        Math.random() * 10 + "s";

    contenedorNieve.appendChild(copo);

}


// ==========================================
// FUEGOS ARTIFICIALES
// ==========================================

const canvas = document.getElementById("fuegos");

const ctx = canvas.getContext("2d");

let particulas = [];

let fuegosIniciados = false;


// Ajustar tamaño del canvas

function ajustarCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

ajustarCanvas();

window.addEventListener("resize", ajustarCanvas);


// Crear explosiones

function crearFuego() {

    const x = Math.random() * canvas.width;

    const y = Math.random() * canvas.height * 0.6;

    for (let i = 0; i < 45; i++) {

        const angulo = Math.PI * 2 * i / 45;

        const velocidad = Math.random() * 4 + 2;

        particulas.push({

            x: x,

            y: y,

            vx: Math.cos(angulo) * velocidad,

            vy: Math.sin(angulo) * velocidad,

            vida: 80,

            color: `hsl(${Math.random() * 360}, 100%, 65%)`

        });

    }

}


// Animar fuegos artificiales

function animarFuegos() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particulas.length - 1; i >= 0; i--) {

        const p = particulas[i];

        p.x += p.vx;

        p.y += p.vy;

        p.vy += 0.025;

        p.vida--;

        ctx.globalAlpha = Math.max(0, p.vida / 80);

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);

        ctx.fill();

        if (p.vida <= 0) {

            particulas.splice(i, 1);

        }

    }

    ctx.globalAlpha = 1;

    requestAnimationFrame(animarFuegos);

}

animarFuegos();


// Iniciar celebración

function iniciarFuegos() {

    if (fuegosIniciados) return;

    fuegosIniciados = true;

    crearFuego();

    setInterval(crearFuego, 400);

}
