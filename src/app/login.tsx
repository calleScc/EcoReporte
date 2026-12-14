import { Link } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';

import Campo from '@/components/Campo';
import { estilosAuth as e } from '@/constants/estilosAuth';
import { useSesion } from '@/context/SesionContext';
import { validarLogin } from '@/seguridad/validacion';

export default function LoginScreen() {
  const { iniciarSesion, bloqueadoHasta } = useSesion();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [ahora, setAhora] = useState(Date.now());

  // Reloj para la cuenta regresiva del bloqueo
  useEffect(() => {
    if (!bloqueadoHasta) return;
    const id = setInterval(() => setAhora(Date.now()), 500);
    return () => clearInterval(id);
  }, [bloqueadoHasta]);

  const faltan = bloqueadoHasta && ahora < bloqueadoHasta ? Math.ceil((bloqueadoHasta - ahora) / 1000) : 0;
  const bloqueado = faltan > 0;

  async function entrar() {
    const problema = validarLogin(correo, contrasena);
    if (problema) {
      setError(problema);
      return;
    }
    setError('');
    setEnviando(true);
    try {
      await iniciarSesion(correo, contrasena);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <ScrollView style={e.pantalla} contentContainerStyle={e.contenido} keyboardShouldPersistTaps="handled">
      <Text style={e.logo}>🌱</Text>
      <Text style={e.titulo}>EcoReporte Cuenca</Text>
      <Text style={e.subtitulo}>Inicia sesión para ver tus reportes</Text>

      <Campo
        etiqueta="Correo"
        value={correo}
        onChangeText={setCorreo}
        placeholder="correo@ejemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <Campo
        etiqueta="Contraseña"
        value={contrasena}
        onChangeText={setContrasena}
        placeholder="Tu contraseña"
        secreto
        autoCapitalize="none"
      />

      {bloqueado ? (
        <Text style={e.error}>Demasiados intentos. Espera {faltan} s.</Text>
      ) : (
        error !== '' && <Text style={e.error}>{error}</Text>
      )}

      <Pressable
        style={[e.boton, (bloqueado || enviando) && e.botonDeshabilitado]}
        onPress={entrar}
        disabled={bloqueado || enviando}
      >
        <Text style={e.textoBoton}>{enviando ? 'Entrando...' : 'Iniciar sesión'}</Text>
      </Pressable>

      <Link href="/registro" style={e.enlace}>
        ¿No tienes cuenta? Regístrate
      </Link>
    </ScrollView>
  );
}