const texto = "BIENVENIDO A GLOCK SKIN";
const velocidad = 100; // milisegundos por letra
let i = 0;

function escribirTexto() {
  if (i < texto.length) {
    document.getElementById("titulo-elite").innerHTML += texto.charAt(i);
    i++;
    setTimeout(escribirTexto, velocidad);
  }
}

// Inicia el efecto cuando carga la página
window.onload = escribirTexto;
