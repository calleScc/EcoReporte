import { Alert, Platform } from 'react-native';

/** Pide confirmación en celular (Alert) y en web (window.confirm). */
export function confirmar(titulo: string, mensaje: string, textoConfirmar: string, alAceptar: () => void) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${titulo}\n${mensaje}`)) alAceptar();
    return;
  }
  Alert.alert(titulo, mensaje, [
    { text: 'Cancelar', style: 'cancel' },
    { text: textoConfirmar, style: 'destructive', onPress: alAceptar },
  ]);
}