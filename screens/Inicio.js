// screens/Inicio.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Inicio({ navigation }) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.gato}>🐱</Text>
      <Text style={styles.titulo}>Guardianes Felinos</Text>
      <Text style={styles.subtitulo}>El juego del gato</Text>

      <View style={styles.reglas}>
        <Text style={styles.reglaTexto}>Jugador 1 = ⭕    Jugador 2 = ❌</Text>
        <Text style={styles.reglaTexto}>Gana el primero que llegue a 3 rondas</Text>
        <Text style={styles.reglaTexto}>Máximo 5 partidas</Text>
        <Text style={styles.reglaTexto}>Cada jugador tiene 3 vidas ❤️</Text>
        <Text style={styles.reglaTexto}>15 segundos por turno ⏱️</Text>
      </View>

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate('Juego')}
      >
        <Text style={styles.botonTexto}>JUGAR</Text>
      </TouchableOpacity>

      <Text style={styles.creditos}>Proyecto de clase</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#1a1330',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  gato: { fontSize: 90, marginBottom: 10 },
  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#f7c948',
    textAlign: 'center',
  },
  subtitulo: { fontSize: 18, color: '#cccccc', marginBottom: 30 },
  reglas: {
    backgroundColor: '#2a2147',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    marginBottom: 30,
  },
  reglaTexto: {
    color: '#ffffff',
    fontSize: 15,
    marginBottom: 8,
    textAlign: 'center',
  },
  boton: {
    backgroundColor: '#f7c948',
    paddingVertical: 16,
    paddingHorizontal: 70,
    borderRadius: 30,
  },
  botonTexto: { color: '#1a1330', fontSize: 20, fontWeight: 'bold' },
  creditos: { color: '#777', marginTop: 30, fontSize: 13 },
});
