// screens/Juego.js
import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { revisarGanador, estaLleno } from '../gato';

const TIEMPO_TURNO = 15; // segundos por turno

export default function Juego({ navigation }) {
  // tablero de 9 casillas, empieza vacio
  const [tablero, setTablero] = useState(Array(9).fill(null));
  // de quien es el turno: "O" (jugador 1) o "X" (jugador 2)
  const [turno, setTurno] = useState('O');

  // marcador de rondas ganadas
  const [puntosJ1, setPuntosJ1] = useState(0);
  const [puntosJ2, setPuntosJ2] = useState(0);

  // vidas de cada jugador
  const [vidasJ1, setVidasJ1] = useState(3);
  const [vidasJ2, setVidasJ2] = useState(3);

  // numero de ronda (de 1 a 5)
  const [ronda, setRonda] = useState(1);

  // tiempo que queda en el turno
  const [tiempo, setTiempo] = useState(TIEMPO_TURNO);

  // cuando termina la partida completa
  const [terminado, setTerminado] = useState(false);

  // ---- TEMPORIZADOR ----
  // baja el tiempo cada segundo. si llega a 0, ese jugador pierde una vida
  useEffect(() => {
    if (terminado) return;

    const intervalo = setInterval(() => {
      setTiempo((t) => {
        if (t <= 1) {
          seAcaboElTiempo();
          return TIEMPO_TURNO;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(intervalo);
  }, [turno, terminado]);

  // cuando se acaba el tiempo: el jugador en turno pierde una vida y pasa el turno
  function seAcaboElTiempo() {
    if (turno === 'O') {
      const nuevas = vidasJ1 - 1;
      setVidasJ1(nuevas);
      if (nuevas <= 0) {
        ganaLaPartida('Jugador 2');
        return;
      }
    } else {
      const nuevas = vidasJ2 - 1;
      setVidasJ2(nuevas);
      if (nuevas <= 0) {
        ganaLaPartida('Jugador 1');
        return;
      }
    }
    cambiarTurno();
  }

  function cambiarTurno() {
    setTurno((t) => (t === 'O' ? 'X' : 'O'));
    setTiempo(TIEMPO_TURNO);
  }

  // ---- CUANDO TOCAS UNA CASILLA ----
  function tocarCasilla(i) {
    if (terminado) return;
    if (tablero[i] !== null) return; // casilla ocupada

    const nuevo = [...tablero];
    nuevo[i] = turno;
    setTablero(nuevo);

    const ganador = revisarGanador(nuevo);
    if (ganador) {
      ganarRonda(ganador);
    } else if (estaLleno(nuevo)) {
      Alert.alert('Empate', 'Nadie gano esta ronda');
      siguienteRonda();
    } else {
      cambiarTurno();
    }
  }

  // ---- ALGUIEN GANA LA RONDA ----
  function ganarRonda(ganador) {
    if (ganador === 'O') {
      const puntos = puntosJ1 + 1;
      setPuntosJ1(puntos);
      // el que pierde la ronda pierde una vida
      const vidas = vidasJ2 - 1;
      setVidasJ2(vidas);

      if (puntos >= 3) return ganaLaPartida('Jugador 1');
      if (vidas <= 0) return ganaLaPartida('Jugador 1');
    } else {
      const puntos = puntosJ2 + 1;
      setPuntosJ2(puntos);
      const vidas = vidasJ1 - 1;
      setVidasJ1(vidas);

      if (puntos >= 3) return ganaLaPartida('Jugador 2');
      if (vidas <= 0) return ganaLaPartida('Jugador 2');
    }

    Alert.alert('Ronda ganada', ganador === 'O' ? 'Gano el Jugador 1 ⭕' : 'Gano el Jugador 2 ❌');
    siguienteRonda();
  }

  // ---- PASAR A LA SIGUIENTE RONDA ----
  function siguienteRonda() {
    if (ronda >= 5) {
      // se acabaron las rondas, gana el que tenga mas puntos
      if (puntosJ1 > puntosJ2) ganaLaPartida('Jugador 1');
      else if (puntosJ2 > puntosJ1) ganaLaPartida('Jugador 2');
      else ganaLaPartida('Nadie (empate)');
      return;
    }
    setRonda(ronda + 1);
    setTablero(Array(9).fill(null));
    setTurno('O');
    setTiempo(TIEMPO_TURNO);
  }

  // ---- FIN DE LA PARTIDA ----
  function ganaLaPartida(quien) {
    setTerminado(true);
    Alert.alert('¡Fin del juego!', 'Ganador: ' + quien, [
      { text: 'Jugar otra vez', onPress: reiniciar },
      { text: 'Salir', onPress: () => navigation.goBack() },
    ]);
  }

  function reiniciar() {
    setTablero(Array(9).fill(null));
    setTurno('O');
    setPuntosJ1(0);
    setPuntosJ2(0);
    setVidasJ1(3);
    setVidasJ2(3);
    setRonda(1);
    setTiempo(TIEMPO_TURNO);
    setTerminado(false);
  }

  // dibuja los corazones segun las vidas
  function corazones(vidas) {
    let texto = '';
    for (let i = 0; i < 3; i++) texto += i < vidas ? '❤️' : '🤍';
    return texto;
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.ronda}>Ronda {ronda} de 5</Text>

      {/* marcador de los dos jugadores */}
      <View style={styles.marcador}>
        <View style={[styles.jugador, turno === 'O' && styles.jugadorActivo]}>
          <Text style={styles.jugadorTitulo}>Jugador 1 ⭕</Text>
          <Text style={styles.puntos}>{puntosJ1}</Text>
          <Text style={styles.vidas}>{corazones(vidasJ1)}</Text>
        </View>

        <View style={[styles.jugador, turno === 'X' && styles.jugadorActivo]}>
          <Text style={styles.jugadorTitulo}>Jugador 2 ❌</Text>
          <Text style={styles.puntos}>{puntosJ2}</Text>
          <Text style={styles.vidas}>{corazones(vidasJ2)}</Text>
        </View>
      </View>

      {/* timer */}
      <Text style={[styles.tiempo, tiempo <= 5 && styles.tiempoRojo]}>
        ⏱️ {tiempo}s
      </Text>
      <Text style={styles.turnoTexto}>
        Turno de: {turno === 'O' ? 'Jugador 1 ⭕' : 'Jugador 2 ❌'}
      </Text>

      {/* tablero */}
      <View style={styles.tablero}>
        {tablero.map((casilla, i) => (
          <TouchableOpacity
            key={i}
            style={styles.casilla}
            onPress={() => tocarCasilla(i)}
          >
            <Text
              style={[
                styles.simbolo,
                casilla === 'O' ? styles.circulo : styles.cruz,
              ]}
            >
              {casilla === 'O' ? '⭕' : casilla === 'X' ? '❌' : ''}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.botonReinicio} onPress={reiniciar}>
        <Text style={styles.botonReinicioTexto}>Reiniciar todo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#1a1330',
    alignItems: 'center',
    paddingTop: 50,
  },
  ronda: { color: '#f7c948', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  marcador: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginBottom: 20,
  },
  jugador: {
    backgroundColor: '#2a2147',
    borderRadius: 12,
    padding: 12,
    width: '47%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  jugadorActivo: { borderColor: '#f7c948' },
  jugadorTitulo: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  puntos: { color: '#f7c948', fontSize: 30, fontWeight: 'bold' },
  vidas: { fontSize: 16 },
  tiempo: { color: '#fff', fontSize: 26, fontWeight: 'bold', marginBottom: 4 },
  tiempoRojo: { color: '#ff5a5a' },
  turnoTexto: { color: '#cccccc', fontSize: 16, marginBottom: 20 },
  tablero: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 300,
    justifyContent: 'center',
  },
  casilla: {
    width: 95,
    height: 95,
    backgroundColor: '#2a2147',
    margin: 2.5,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simbolo: { fontSize: 45 },
  circulo: {},
  cruz: {},
  botonReinicio: {
    marginTop: 25,
    backgroundColor: '#3a2f5c',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  botonReinicioTexto: { color: '#fff', fontSize: 15 },
});
