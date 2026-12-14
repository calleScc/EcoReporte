import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import Campo from '@/components/Campo';
import { Colores } from '@/constants/colores';
import { estilosAuth as e } from '@/constants/estilosAuth';
import { useSesion } from '@/context/SesionContext';
import { REGLAS_CONTRASENA, validarRegistro } from '@/seguridad/validacion';

export default function RegistroScreen() {
  const { registrar } = useSesion();
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [barrio, setBarrio] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [confirmacion, setConfirmacion] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function crearCuenta() {
    const datos = { nombre, correo, contrasena, confirmacion };
    const problema = validarRegistro(datos);
    if (problema) {
      setError(problema);
      return;
    }
    setError('');
    setEnviando(true);
    try {
      await registrar(datos, barrio);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear la cuenta.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <ScrollView style={e.pantalla} contentContainerStyle={e.contenido} keyboardShouldPersistTaps="handled">
      <Text style={e.titulo}>Crear cuenta</Text>
      <Text style={e.subtitulo}>Tus reportes quedarán asociados a tu cuenta</Text>

      <Campo etiqueta="Nombre" value={nombre} onChangeText={setNombre} placeholder="Tu nombre" autoCapitalize="words" />
      <Campo
        etiqueta="Correo"
        value={correo}
        onChangeText={setCorreo}
        placeholder="correo@ejemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Campo etiqueta="Barrio (opcional)" value={barrio} onChangeText={setBarrio} placeholder="Ej: El Vergel" />
      <Campo
        etiqueta="Contraseña"
        value={contrasena}
        onChangeText={setContrasena}
        placeholder="Mínimo 8 caracteres"
        secreto
        autoCapitalize="none"
      />

      {/* Requisitos en vivo */}
      <View style={estilos.reglas}>
        {REGLAS_CONTRASENA.map((r) => {
          const ok = r.cumple(contrasena);
          return (
            <Text key={r.texto} style={[estilos.regla, ok && estilos.reglaOk]}>
              {ok ? '✓' : '○'} {r.texto}
            </Text>
          );
        })}
      </View>

      <Campo
        etiqueta="Confirmar contraseña"
        value={confirmacion}
        onChangeText={setConfirmacion}
        placeholder="Repite la contraseña"
        secreto
        autoCapitalize="none"
      />

      {error !== '' && <Text style={e.error}>{error}</Text>}

      <Pressable style={[e.boton, enviando && e.botonDeshabilitado]} onPress={crearCuenta} disabled={enviando}>
        <Text style={e.textoBoton}>{enviando ? 'Creando...' : 'Registrarme'}</Text>
      </Pressable>

      <Link href="/login" style={e.enlace}>
        ¿Ya tienes cuenta? Inicia sesión
      </Link>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  reglas: { marginBottom: 12 },
  regla: { color: Colores.textoSuave, fontSize: 13, marginBottom: 2 },
  reglaOk: { color: Colores.exito, fontWeight: '600' },
});