import AsyncStorage from '@react-native-async-storage/async-storage';

// Cada usuario tiene su propio perfil: la clave lleva el id del usuario.
const clavePerfil = (usuarioId: number) => `@ecoreporte/perfil/${usuarioId}`;

export type Perfil = {
  barrio: string;
};

export const PERFIL_VACIO: Perfil = { barrio: '' };

export async function guardarPerfil(usuarioId: number, perfil: Perfil): Promise<void> {
  // Solo se puede guardar texto: convertimos el objeto a JSON
  await AsyncStorage.setItem(clavePerfil(usuarioId), JSON.stringify(perfil));
}

export async function obtenerPerfil(usuarioId: number): Promise<Perfil> {
  const texto = await AsyncStorage.getItem(clavePerfil(usuarioId));
  if (texto === null) return PERFIL_VACIO; // primera vez: no hay nada guardado
  try {
    return { ...PERFIL_VACIO, ...JSON.parse(texto) };
  } catch {
    return PERFIL_VACIO; // dato corrupto: no rompemos la app
  }
}

export async function borrarPerfil(usuarioId: number): Promise<void> {
  await AsyncStorage.removeItem(clavePerfil(usuarioId));
}