import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from 'react-native';

import { Colores } from '@/constants/colores';

type Props = {
  etiqueta: string;
  value: string;
  onChangeText: (texto: string) => void;
  placeholder?: string;
  secreto?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

export default function Campo({
  etiqueta,
  value,
  onChangeText,
  placeholder,
  secreto = false,
  keyboardType,
  autoCapitalize = 'sentences',
}: Props) {
  const [oculto, setOculto] = useState(secreto);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <View style={estilos.caja}>
        <TextInput
          style={estilos.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Colores.textoSuave}
          secureTextEntry={oculto}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />
        {secreto && (
          <Pressable onPress={() => setOculto(!oculto)} hitSlop={8}>
            <Text style={estilos.mostrar}>{oculto ? 'Mostrar' : 'Ocultar'}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { marginBottom: 12 },
  etiqueta: { fontSize: 14, fontWeight: '600', color: Colores.texto, marginBottom: 4 },
  caja: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colores.tarjeta,
    borderColor: Colores.borde,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  input: { flex: 1, paddingVertical: 12, fontSize: 16, color: Colores.texto },
  mostrar: { color: Colores.primario, fontWeight: '700', fontSize: 13 },
});