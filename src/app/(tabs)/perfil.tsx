import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import Campo from '@/components/Campo';
import { Colores } from '@/constants/colores';
import { useSesion } from '@/context/SesionContext';
import { guardarPerfil, obtenerPerfil } from '@/storage/perfil';

export default function PerfilScreen() {
  const { usuario, cerrarSesion } = useSesion();
  const usuarioId = usuario?.id ?? -1;
  const [barrio, setBarrio] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    if (usuarioId < 0) return;
    obtenerPerfil(usuarioId).then((p) => setBarrio(p.barrio));
  }, [usuarioId]);

  async function guardar() {
    await guardarPerfil(usuarioId, { barrio: barrio.trim() });
    setMensaje('Barrio guardado en el teléfono');
  }

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
      <Text style={estilos.saludo}>Hola, {usuario?.nombre} 👋</Text>
      <Text style={estilos.correo}>{usuario?.correo}</Text>

      <Campo etiqueta="Barrio" value={barrio} onChangeText={setBarrio} placeholder="Ej: El Vergel" />

      {mensaje !== '' && <Text style={estilos.mensaje}>{mensaje}</Text>}

      <Pressable style={[estilos.boton, { backgroundColor: Colores.primario }]} onPress={guardar}>
        <Text style={estilos.textoBoton}>Guardar barrio</Text>
      </Pressable>

      <Pressable style={[estilos.boton, { backgroundColor: Colores.error }]} onPress={cerrarSesion}>
        <Text style={estilos.textoBoton}>Cerrar sesión</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: Colores.fondo },
  contenido: { padding: 16 },
  saludo: { fontSize: 22, fontWeight: '700', color: Colores.texto },
  correo: { fontSize: 14, color: Colores.textoSuave, marginBottom: 16 },
  mensaje: { color: Colores.exito, fontWeight: '600', marginTop: 8 },
  boton: { marginTop: 14, padding: 14, borderRadius: 10, alignItems: 'center' },
  textoBoton: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});