//tenemos que generar un numero aleatorio del 1 al 3
//obtener numero del jugador
//cuenta atrás de 5 seg dcon setinterval. una promesa para esperar 5seg
//comparar numero del jugador con el del pc
//mostrar resultado en la pantalla
//reiniciar el juego
// console.log('script funciona');

//elementos del DOM
const userNumber = document.getElementById('userInput');
const resultadoPantalla = document.getElementById('result');
const cuentaAtras = document.getElementById('countdown');
const restartButton = document.getElementById('restart');

// juego
function playGame() {
  cuentaAtras.innerText = '';  // Limpiamos resultados anteriores
  resultadoPantalla.innerText = '';
  userNumber.value = '';
  const bomba = Math.floor(Math.random() * 3) + 1;  // Nmero aleatorio del pc
  console.log('numero secreto pc', bomba); // comprobar

  function cuentaRegresiva(segundos) { // cuenta atrás de 5 segundos con promesa
    return new Promise((resolve) => {
      let actual = segundos;
      cuentaAtras.innerText = `Cuenta atrás: ${actual} segundos`;  // muestra el primer número
      const intervalo = setInterval(() => { 
        actual--; // Restamos 1
        cuentaAtras.innerText = actual;  // actualiza en pantalla
        if (actual<= 0) {
          clearInterval(intervalo);    // parar intervalo
          resolve();         // promesa se cumple cuando termina la cuenta atrás
        }
      }, 1000);  //cada segundo
    });
  }
  cuentaRegresiva(5).then(() => {   // llama a la cuenta atrás de 5 segundos
    const numeroUsuario = parseInt(userNumber.value);  // numero entero introducido por el usuario
    if (numeroUsuario === bomba) {
      resultadoPantalla.innerText = `¡Has salvado el mundo de la bomba atómica! Número tuyo: ${numeroUsuario}, Número del PC: ${bomba}`;
    } else {
      resultadoPantalla.innerText = `¡La bomba ha explotado! Morimos todos Nooo! Número tuyo: ${numeroUsuario}, Número del PC: ${bomba}`;
    }
  });
}
playGame(); //llamammos a inciar el juego

restartButton.addEventListener('click', () => {
  playGame();
});