// --- DATOS DEL JUEGO: FRASES ENFOCADAS EN EL CUIDADO DEL AGUA ---
const FRASES_ECOLOGICAS = [
    "Cerrar la llave al cepillarse",
    "Duchas cortas ahorran litros",
    "Gota a gota, el agua se agota",
    "Usa un balde para lavar el carro",
    "Reutilizar agua de la lluvia",
    "La mejor herencia es el agua limpia",
    "Cerrar la llave es abrir la conciencia",
    "El agua es vida. ¡Cuídala!",
    "Reduce el consumo diario",
    "El agua es un recurso finito",
    "Revisar goteras del grifo",
    "Cada gota cuenta",
    "Sin agua, no hay futuro",
    "Ahorra agua hoy, asegura el mañana",
    "Un pequeño cambio, un gran impacto",
    "Un pequeño cambio, un gran impacto",
    "Nunca tirar aceite al desagüe"
];

// 🟢 Tiempo máximo de 15 segundos.
const MAX_TIEMPO = 15; 
let puntuacion = 0;
let tiempoRestante = MAX_TIEMPO;
let fraseActual = "";
let timerInterval;

// --- REFERENCIAS DEL DOM ---
const puntuacionEl = document.getElementById('puntuacion');
const tiempoRestanteEl = document.getElementById('tiempo-restante');
const fraseObjetivoEl = document.getElementById('frase-objetivo');
const campoEscrituraEl = document.getElementById('campo-escritura');
const feedbackMensajeEl = document.getElementById('feedback-mensaje');
const iniciarJuegoBtn = document.getElementById('iniciar-juego');
const botonVerificar = document.getElementById('boton-verificar');


// --- FUNCIONES DEL TIEMPO ---

function iniciarTimer() {
    tiempoRestante = MAX_TIEMPO;
    tiempoRestanteEl.textContent = tiempoRestante;

    timerInterval = setInterval(() => {
        tiempoRestante--;
        tiempoRestanteEl.textContent = tiempoRestante;

        if (tiempoRestante <= 0) {
            clearInterval(timerInterval);
            finalizarRonda(false); 
        }
    }, 1000);
}

// --- LÓGICA DEL JUEGO ---

function cargarNuevaFrase() {
    if (timerInterval) clearInterval(timerInterval);

    // Seleccionar una frase al azar
    const indice = Math.floor(Math.random() * FRASES_ECOLOGICAS.length);
    fraseActual = FRASES_ECOLOGICAS[indice];
    
    fraseObjetivoEl.textContent = fraseActual;
    campoEscrituraEl.value = "";
    campoEscrituraEl.disabled = false;
    botonVerificar.disabled = false;
    campoEscrituraEl.focus(); 
    feedbackMensajeEl.textContent = "¡Escribe rápido y presiona VERIFICAR!";
    
    iniciarTimer();
}

function verificarRespuesta() {
    clearInterval(timerInterval);
    campoEscrituraEl.disabled = true;
    botonVerificar.disabled = true;

    const textoIngresado = campoEscrituraEl.value.trim();
    
    if (textoIngresado.toLowerCase() === fraseActual.toLowerCase()) {
        finalizarRonda(true);
    } else {
        finalizarRonda(false, "❌ ¡Error de escritura!");
    }
}


function finalizarRonda(exito, mensajePersonalizado = "") {
    if (exito) {
        const puntosGanados = 10 + (tiempoRestante * 2); 
        puntuacion += puntosGanados;
        puntuacionEl.textContent = puntuacion;
        feedbackMensajeEl.textContent = `✅ ¡Correcto! Ganaste ${puntosGanados} puntos.`;

        setTimeout(cargarNuevaFrase, 1500);

    } else {
        const mensaje = mensajePersonalizado || "❌ ¡Tiempo agotado! Juego terminado.";
        feedbackMensajeEl.className = 'game-over-text';
        feedbackMensajeEl.textContent = mensaje + ` Tu puntuación final es: ${puntuacion}.`;

        iniciarJuegoBtn.textContent = "Jugar de Nuevo";
        iniciarJuegoBtn.style.display = 'block';
    }
}


function iniciarJuego() {
    puntuacion = 0;
    puntuacionEl.textContent = 0;
    feedbackMensajeEl.className = '';
    
    iniciarJuegoBtn.style.display = 'none';

    // Función auxiliar para que la tecla Enter también funcione
    campoEscrituraEl.removeEventListener('keydown', verificarEnter); 
    campoEscrituraEl.addEventListener('keydown', verificarEnter); 
    
    botonVerificar.onclick = verificarRespuesta; 

    cargarNuevaFrase();
}

function verificarEnter(e) {
    if (e.key === 'Enter') {
        e.preventDefault(); 
        if (!campoEscrituraEl.disabled) { 
            verificarRespuesta();
        }
    }
}


// --- INICIO AL CARGAR ---
document.addEventListener('DOMContentLoaded', () => {
    iniciarJuegoBtn.onclick = iniciarJuego;
});