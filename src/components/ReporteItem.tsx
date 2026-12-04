import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colores } from '@/constants/colores';
import { CATEGORIAS, type Reporte } from '@/db/reportes';

type Props = {
  reporte: Reporte;
  onAlternar: (reporte: Reporte) => void;
  onEliminar: (reporte: Reporte) => void;
};

export default function ReporteItem({ reporte, onAlternar, onEliminar }: Props) {
  const icono = CATEGORIAS.find((c) => c.valor === reporte.categoria)?.icono ?? '📌';

  return (
    <View style={[estilos.tarjeta, reporte.resuelto && estilos.resuelta]}>
      <Text style={estilos.icono}>{icono}</Text>

      <View style={estilos.info}>
        <Text style={[estilos.titulo, reporte.resuelto && estilos.tachado]}>
          {reporte.titulo}
        </Text>
        <Text style={estilos.detalle}>
          {reporte.barrio} · {new Date(reporte.creado_en).toLocaleDateString('es-EC')}
        </Text>
      </View>

      <Pressable
        style={[estilos.boton, { backgroundColor: Colores.exito }]}
        onPress={() => onAlternar(reporte)}
      >
        <Text style={estilos.textoBoton}>{reporte.resuelto ? '↩' : '✓'}</Text>
      </Pressable>

      <Pressable
        style={[estilos.boton, { backgroundColor: Colores.error }]}
        onPress={() => onEliminar(reporte)}
      >
        <Text style={estilos.textoBoton}>✕</Text>
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    gap: 10,
  },
  resuelta: { opacity: 0.6 },
  icono: { fontSize: 26 },
  info: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: '600', color: Colores.texto },
  tachado: { textDecorationLine: 'line-through', color: Colores.textoSuave },
  detalle: { fontSize: 12, color: Colores.textoSuave, marginTop: 2 },
  boton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBoton: { color: '#FFFFFF', fontWeight: '700', fontSize: 16 },
});