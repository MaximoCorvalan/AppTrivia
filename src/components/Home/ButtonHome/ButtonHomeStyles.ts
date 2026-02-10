import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#4198e4',
    paddingVertical: 10,
    borderRadius: 12,
    width:270,
    elevation: 4, // sombra Android
  },
  botonPresionado: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  texto: {
    textAlign:'center',
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
export { styles };
