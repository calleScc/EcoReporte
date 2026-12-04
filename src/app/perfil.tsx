import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

import { Colores } from '@/constants/colores';
import {
  PERFIL_VACIO,
  borrarPerfil,
  guardarPerfil,
  obtenerPerfil,
  validarPerfil,
  type Perfil,
} from '@/storage/perfil';

export default function PerfilScreen() {
  const [perfil, setPerfil] = useState<Perfil>(PERFIL_VACIO);
  const [mensaje, setMensaje] = useState('');
  const [hayError, setHayError] = useState(false);

  // Al abrir la pantalla, leemos el perfil guardado en el teléfono
  useEffect(() => {
    obtenerPerfil().then(setPerfil);
  }, []);

  async function guardar() {
    const error = validarPerfil(perfil);
    if (error) {
      setHayError(true);
      setMensaje(error);
      return;
    }
    await guardarPerfil(perfil); // 1. guardar en el disco
    setHayError(false);
    setMensaje('Perfil guardado en el teléfono'); // 2. refrescar el estado
  }

  async function borrar() {
    await borrarPerfil();
    setPerfil(PERFIL_VACIO);
    setHayError(false);
    setMensaje('Perfil borrado');
  }

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenido}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={estilos.saludo}>
        {perfil.nombre.trim() ? `Hola, ${perfil.nombre.trim()} 👋` : 'Crea tu perfil'}
      </Text>

      <Text style={estilos.etiqueta}>Nombre</Text>
      <TextInput
        style={estilos.input}
        value={perfil.nombre}
        onChangeText={(t) => setPerfil({ ...perfil, nombre: t })}
        placeholder="Tu nombre"
        placeholderTextColor={Colores.textoSuave}
      />

      <Text style={estilos.etiqueta}>Barrio</Text>
      <TextInput
        style={estilos.input}
        value={perfil.barrio}
        onChangeText={(t) => setPerfil({ ...perfil, barrio: t })}
        placeholder="Ej: El Vergel"
        placeholderTextColor={Colores.textoSuave}
      />

      <Text style={estilos.etiqueta}>Correo (opcional)</Text>
      <TextInput
        style={estilos.input}
        value={perfil.correo}
        onChangeText={(t) => setPerfil({ ...perfil, correo: t })}
        placeholder="correo@ejemplo.com"
        placeholderTextColor={Colores.textoSuave}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {mensaje !== '' && (
        <Text style={[estilos.mensaje, { color: hayError ? Colores.error : Colores.exito }]}>
          {mensaje}
        </Text>
      )}

      <Pressable style={[estilos.boton, { backgroundColor: Colores.primario }]} onPress={guardar}>
        <Text style={estilos.textoBoton}>Guardar perfil</Text>
      </Pressable>

      <Pressable style={[estilos.boton, { backgroundColor: Colores.error }]} onPress={borrar}>
        <Text style={estilos.textoBoton}>Borrar perfil</Text>
      </Pressable>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: Colores.fondo },
  contenido: { padding: 16 },
  saludo: { fontSize: 22, fontWeight: '700', color: Colores.texto, marginBottom: 16 },
  etiqueta: { fontSize: 14, fontWeight: '600', color: Colores.texto, marginTop: 12, marginBottom: 4 },
  input: {
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: Colores.texto,
  },
  mensaje: { marginTop: 14, fontSize: 14, fontWeight: '600' },
  boton: { marginTop: 14, padding: 14, borderRadius: 10, alignItems: 'center' },
  textoBoton: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});