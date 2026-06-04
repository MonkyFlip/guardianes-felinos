// gato.js
// Funciones del juego del gato

// revisa si alguien gano. recibe el tablero de 9 casillas
// y devuelve "O", "X" o null si nadie gana todavia
export function revisarGanador(tablero) {
  const lineas = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lineas.length; i++) {
    const [a, b, c] = lineas[i];
    if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
      return tablero[a]; // "O" o "X"
    }
  }
  return null;
}

// revisa si el tablero esta lleno (empate)
export function estaLleno(tablero) {
  return tablero.every((casilla) => casilla !== null);
}
