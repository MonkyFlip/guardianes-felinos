# Guardianes Felinos 🐱

Juego del gato (tic-tac-toe) hecho en React Native con Expo. Proyecto de clase.

## Qué hace

- Jugador 1 usa ⭕ y Jugador 2 usa ❌
- Se juega al mejor de 5 rondas, gana el primero que llegue a 3
- Cada jugador tiene 3 vidas ❤️ (pierdes una si pierdes la ronda o si se te acaba el tiempo)
- Temporizador de 15 segundos por turno
- Pantalla de inicio con las reglas

Se juega en un solo teléfono, los dos jugadores se van pasando el celular por turnos.

## Cómo correrlo

```bash
npm install
npx expo start
```

Después escanea el código QR con la app de **Expo Go** en tu teléfono
(se descarga gratis de la Play Store / App Store).

## Archivos

- `App.js` - navegación entre pantallas
- `screens/Inicio.js` - pantalla de inicio
- `screens/Juego.js` - el juego (tablero, vidas, marcador, timer)
- `gato.js` - funciones para revisar quién gana
