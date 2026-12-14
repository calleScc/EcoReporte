import { StyleSheet } from 'react-native';

import { Colores } from '@/constants/colores';

export const estilosAuth = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: Colores.fondo },
  contenido: { padding: 20, paddingTop: 60 },
  logo: { fontSize: 48, textAlign: 'center' },
  titulo: { fontSize: 26, fontWeight: '700', color: Colores.texto, textAlign: 'center', marginTop: 8 },
  subtitulo: { fontSize: 14, color: Colores.textoSuave, textAlign: 'center', marginBottom: 24 },
  boton: { marginTop: 16, padding: 14, borderRadius: 10, alignItems: 'center', backgroundColor: Colores.primario },
  botonDeshabilitado: { opacity: 0.5 },
  textoBoton: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  error: { color: Colores.error, fontWeight: '600', marginTop: 12 },
  enlace: { color: Colores.primario, fontWeight: '700', textAlign: 'center', marginTop: 20 },
});