var maximo, medio, barra, progreso, play, bucle;
var reiniciar, retrasar, adelantar, silenciar, menosVolumen, masVolumen;

function redimensionaBarra() {
  if (!medio.ended) {
    var total = parseInt(medio.currentTime * maximo / medio.duration, 10);
    progreso.style.width = total + 'px';
  } else {
    progreso.style.width = '0px';
    play.value = '\u25BA';
    window.clearInterval(bucle);
  }
}

function desplazarMedio(e) {
  if (!medio.paused && !medio.ended) {
    var rect = barra.getBoundingClientRect();
    var ratonX = e.clientX - rect.left;
    if (ratonX < 0) ratonX = 0;
    if (ratonX > maximo) ratonX = maximo;
    var nuevoTiempo = ratonX * medio.duration / maximo;
    medio.currentTime = nuevoTiempo;
    progreso.style.width = ratonX + 'px';
  }
}

function accionPlay() {
  if (!medio.paused && !medio.ended) {
    medio.pause();
    play.value = '\u25BA';
    window.clearInterval(bucle);
  } else {
    medio.play();
    play.value = '||';
    bucle = window.setInterval(redimensionaBarra, 1000);
  }
}

function accionReiniciar() {
  medio.currentTime = 0;
  progreso.style.width = '0px';
  medio.play();
  play.value = '||';
  window.clearInterval(bucle);
  bucle = window.setInterval(redimensionaBarra, 1000);
}

function accionRetrasar() {
  medio.currentTime = Math.max(0, medio.currentTime - 5);
}

function accionAdelantar() {
  if (!isNaN(medio.duration)) {
    medio.currentTime = Math.min(medio.duration, medio.currentTime + 5);
  }
}

function accionSilenciar() {
  medio.muted = !medio.muted;
  silenciar.value = medio.muted ? 'escuchar' : 'silenciar';
}

function bajarVolumen() {
  if (medio.volume > 0.05) {
    medio.volume = Math.max(0, +(medio.volume - 0.1).toFixed(1));
  }
}

function subirVolumen() {
  if (medio.volume < 0.95) {
    medio.volume = Math.min(1, +(medio.volume + 0.1).toFixed(1));
  }
}

function iniciar() {
  medio = document.getElementById('medio');
  barra = document.getElementById('barra');
  progreso = document.getElementById('progreso');
  play = document.getElementById('play');
  reiniciar = document.getElementById('reiniciar');
  retrasar = document.getElementById('retrasar');
  adelantar = document.getElementById('adelantar');
  silenciar = document.getElementById('silenciar');
  menosVolumen = document.getElementById('menosVolumen');
  masVolumen = document.getElementById('masVolumen');

  maximo = barra.clientWidth - 4;

  play.addEventListener('click', accionPlay, false);
  reiniciar.addEventListener('click', accionReiniciar, false);
  retrasar.addEventListener('click', accionRetrasar, false);
  adelantar.addEventListener('click', accionAdelantar, false);
  silenciar.addEventListener('click', accionSilenciar, false);
  menosVolumen.addEventListener('click', bajarVolumen, false);
  masVolumen.addEventListener('click', subirVolumen, false);
  barra.addEventListener('click', desplazarMedio, false);
}

window.addEventListener('load', iniciar, false);