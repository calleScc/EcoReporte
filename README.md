# EcoReporte Cuenca V1

App móvil hecha con Expo y React Native para reportar problemas ambientales en Cuenca. **Reto elegido:** filtro por categoría con `WHERE categoria = ?`.

## 1. Qué guarda la app, dónde y por qué

| Dato | Dónde | Por qué |
|------|-------|---------|
| Perfil (nombre, barrio, correo) | AsyncStorage | Son pocos datos en un solo objeto. Solo se leen y se escriben, sin búsquedas (React Native Async Storage, s. f.). |
| Reportes ambientales | SQLite | Son muchos registros que se ordenan, cuentan y filtran con consultas SQL (Expo, s. f.; SQLite, s. f.). |

## 2. Código de guardado explicado

```ts
export async function crearReporte(db: SQLiteDatabase, datos: NuevoReporte) {
  const error = validarReporte(datos);
  if (error) throw new Error(error);
  const resultado = await db.runAsync(
    'INSERT INTO reportes (titulo, categoria, barrio, creado_en) VALUES (?, ?, ?, ?)',
    datos.titulo.trim(), datos.categoria, datos.barrio.trim(),
    new Date().toISOString()
  );
  return resultado.lastInsertRowId;
}
```

- `async function crearReporte`: guarda un reporte; es `async` porque escribir en el disco toma tiempo.
- `validarReporte(datos)`: revisa que título, categoría y barrio sean válidos.
- `if (error) throw ...`: si hay error, no guarda nada.
- `db.runAsync('INSERT ... (?, ?, ?, ?)')`: inserta la fila. Los `?` separan el SQL de los valores, lo que evita la inyección SQL.
- `trim()` y `datos.categoria`: son los valores de cada `?`, en orden.
- `new Date().toISOString()`: guarda la fecha y hora de creación.
- `return lastInsertRowId`: devuelve el id del reporte nuevo.

**Mi reto:** `listarReportesPorCategoria` (en `src/db/reportes.ts`) usa `SELECT * FROM reportes WHERE categoria = ?`. Al tocar un chip, la pantalla cambia el filtro y vuelve a leer SQLite con esa función.

## 3. Capturas

**Perfil guardado**

![Perfil guardado](capturas/perfil.png)

**Lista de reportes con filtro**

![Lista de reportes](capturas/lista.png)

**App cerrada y reabierta (los datos siguen ahí)**

![App reabierta](capturas/lista%20despues%20de%20cerrar.png)

## 4. Utilidad de la persistencia local en Cuenca

En zonas rurales de Azuay y sectores de montaña la señal de internet no siempre es estable. Con persistencia local, un reporte ambiental (basura, fuga de agua) se guarda en el teléfono al instante y no se pierde si se cierra la app o falla la red. Además, la app abre más rápido porque lee del propio dispositivo, y los datos personales quedan en el teléfono. A futuro, los reportes podrían sincronizarse con un servidor municipal cuando haya conexión.

## 5. Declaración de IA

Use Claude para entender la guía, obtener el código de las pantallas y del filtro, y resolver errores de Expo Go. Yo creé los archivos, probé la app en mi celular, corregí los errores, tomé las capturas, comprobé que los datos persisten al cerrar la app y redacté este informe.

## 6. Trazabilidad

| N.º | Prompt que escribiste | Qué respondió la IA | Qué verifiqué o cambié |
|-----|-----------------------|---------------------|------------------------|
| 1 | Pegué el enunciado de la tarea | Propuso el reto del filtro y organizó las partes A, B y C | Elegí el reto 1 |
| 2 | Pegué la guía y pedí paso a paso con códigos | Dio el código de las pantallas y del filtro | Creé los archivos y los comparé con las diapositivas |
| 3 | Pregunté cómo probar en mi iPhone | Explicó Expo Go, QR y pruebas | Instalé Expo Go y probé |
| 4 | Pegué errores de login y archivos faltantes | Indicó `npx expo login` y crear `colores.ts` | Inicié sesión y creé el archivo |
| 5 | Pegué errores de `SQLiteProvider` y `undefined` | Indicó corregir `_layout.tsx`, `reportes.ts` y `perfil.ts` | Pegué el código completo y la app abrió |
| 6 | Pedí el README resumido | Entregó este informe | Tomé las capturas y reescribí con mis palabras |

## Referencias

Expo. (s. f.). *SQLite*. Expo Documentation. https://docs.expo.dev/versions/latest/sdk/sqlite/

React Native Async Storage. (s. f.). *Introduction*. https://react-native-async-storage.github.io/async-storage/

SQLite. (s. f.). *SQL as understood by SQLite*. https://www.sqlite.org/lang.html