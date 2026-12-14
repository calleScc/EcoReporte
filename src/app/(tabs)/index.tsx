import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import ReporteItem from '@/components/ReporteItem';
import { Colores } from '@/constants/colores';
import { useSesion } from '@/context/SesionContext';
import {
  CATEGORIAS,
  cambiarEstado,
  contarPendientes,
  crearReporte,
  eliminarReporte,
  listarReportes,
  listarReportesPorCategoria,
  validarReporte,
  type Categoria,
  type Reporte,
} from '@/db/reportes';
import { obtenerPerfil } from '@/storage/perfil';
import { confirmar } from '@/utils/confirmar';

export default function ReportesScreen() {
  const db = useSQLiteContext();
  const { usuario } = useSesion();
  const usuarioId = usuario?.id ?? -1;

  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [barrio, setBarrio] = useState('');
  const [mensajeError, setMensajeError] = useState('');

  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [pendientes, setPendientes] = useState(0);
  const [filtro, setFiltro] = useState<Categoria | null>(null);

  const cargar = useCallback(async () => {
    if (usuarioId < 0) return;
    const lista = filtro
      ? await listarReportesPorCategoria(db, usuarioId, filtro)
      : await listarReportes(db, usuarioId);
    setReportes(lista);
    setPendientes(await contarPendientes(db, usuarioId));
  }, [db, usuarioId, filtro]);

  useFocusEffect(
    useCallback(() => {
      cargar();
    }, [cargar])
  );

  // Precarga el barrio del perfil del usuario
  useFocusEffect(
    useCallback(() => {
      if (usuarioId < 0) return;
      obtenerPerfil(usuarioId).then((p) => {
        if (p.barrio.trim() !== '') setBarrio(p.barrio);
      });
    }, [usuarioId])
  );

  async function guardar() {
    const datos = { titulo, categoria: categoria as Categoria, barrio };
    const error = validarReporte(datos);
    if (error) {
      setMensajeError(error);
      return;
    }
    setMensajeError('');
    await crearReporte(db, usuarioId, datos); // 1. guardar en el disco
    setTitulo('');
    setCategoria(null);
    await cargar(); // 2. refrescar el estado
  }

  async function alternar(r: Reporte) {
    await cambiarEstado(db, usuarioId, r.id, !r.resuelto);
    await cargar();
  }

  function confirmarEliminar(r: Reporte) {
    confirmar('Eliminar reporte', `¿Eliminar "${r.titulo}"?`, 'Eliminar', async () => {
      await eliminarReporte(db, usuarioId, r.id);
      await cargar();
    });
  }

  const encabezado = (
    <View>
      <Text style={estilos.seccion}>Nuevo reporte</Text>

      <TextInput
        style={estilos.input}
        value={titulo}
        onChangeText={setTitulo}
        placeholder="Título del reporte"
        placeholderTextColor={Colores.textoSuave}
      />
      <TextInput
        style={estilos.input}
        value={barrio}
        onChangeText={setBarrio}
        placeholder="Barrio"
        placeholderTextColor={Colores.textoSuave}
      />

      <View style={estilos.fila}>
        {CATEGORIAS.map((c) => (
          <Pressable
            key={c.valor}
            style={[estilos.chip, categoria === c.valor && estilos.chipActivo]}
            onPress={() => setCategoria(c.valor)}
          >
            <Text style={[estilos.textoChip, categoria === c.valor && estilos.textoChipActivo]}>
              {c.icono} {c.etiqueta}
            </Text>
          </Pressable>
        ))}
      </View>

      {mensajeError !== '' && <Text style={estilos.error}>{mensajeError}</Text>}

      <Pressable style={estilos.botonGuardar} onPress={guardar}>
        <Text style={estilos.textoBoton}>Guardar reporte</Text>
      </Pressable>

      <Text style={estilos.seccion}>Filtrar por categoría</Text>
      <View style={estilos.fila}>
        <Pressable style={[estilos.chip, filtro === null && estilos.chipActivo]} onPress={() => setFiltro(null)}>
          <Text style={[estilos.textoChip, filtro === null && estilos.textoChipActivo]}>Todas</Text>
        </Pressable>
        {CATEGORIAS.map((c) => (
          <Pressable
            key={c.valor}
            style={[estilos.chip, filtro === c.valor && estilos.chipActivo]}
            onPress={() => setFiltro(c.valor)}
          >
            <Text style={[estilos.textoChip, filtro === c.valor && estilos.textoChipActivo]}>
              {c.icono} {c.etiqueta}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={estilos.contador}>
        {reportes.length} reportes · {pendientes} pendientes
      </Text>
    </View>
  );

  return (
    <FlatList
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenido}
      data={reportes}
      keyExtractor={(r) => String(r.id)}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={encabezado}
      ListEmptyComponent={<Text style={estilos.vacio}>No hay reportes todavía.</Text>}
      renderItem={({ item }) => (
        <ReporteItem reporte={item} onAlternar={alternar} onEliminar={confirmarEliminar} />
      )}
    />
  );
}

const estilos = StyleSheet.create({
  pantalla: { flex: 1, backgroundColor: Colores.fondo },
  contenido: { padding: 16 },
  seccion: { fontSize: 16, fontWeight: '700', color: Colores.texto, marginTop: 8, marginBottom: 8 },
  input: {
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: Colores.texto,
    marginBottom: 10,
  },
  fila: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colores.borde,
    backgroundColor: Colores.tarjeta,
  },
  chipActivo: { backgroundColor: Colores.primario, borderColor: Colores.primario },
  textoChip: { color: Colores.texto, fontSize: 14 },
  textoChipActivo: { color: '#FFFFFF', fontWeight: '700' },
  error: { color: Colores.error, fontWeight: '600', marginBottom: 8 },
  botonGuardar: {
    backgroundColor: Colores.primario,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  textoBoton: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
  contador: { color: Colores.textoSuave, marginBottom: 10, fontWeight: '600' },
  vacio: { textAlign: 'center', color: Colores.textoSuave, marginTop: 20 },
});