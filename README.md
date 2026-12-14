## Diagramas del flujo de autenticación

Para que cada flujo se lea bien, se divide en cuatro diagramas: apertura de la app, registro, inicio de sesión y cierre de sesión.

**Leyenda**

```mermaid
flowchart LR
    classDef seg fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef err fill:#fee2e2,stroke:#dc2626,stroke-width:2px,color:#7f1d1d
    classDef pant fill:#ede9fe,stroke:#2B1B4A,stroke-width:2px,color:#2B1B4A
    L1["🔒 Paso de seguridad"]:::seg
    L2["Error o rechazo"]:::err
    L3{"Decisión"}
    L4(["Pantalla"]):::pant
```

### 1. Abrir la app

```mermaid
flowchart LR
    classDef seg fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef pant fill:#ede9fe,stroke:#2B1B4A,stroke-width:2px,color:#2B1B4A
    classDef ini fill:#2B1B4A,stroke:#2B1B4A,color:#ffffff

    A1(["Abrir la app"]):::ini --> A2["🔒 Leer token de SecureStore"]:::seg --> A3{"¿Hay token?"}
    A3 -- "No" --> LOGIN(["Pantalla de login"]):::pant
    A3 -- "Sí" --> A4{"¿Sigue vigente en la tabla sesiones?"}
    A4 -- "Sí" --> TABS(["Pestañas: Reportes y Mi perfil"]):::pant
    A4 -- "No" --> A5["🔒 Borrar token vencido"]:::seg --> LOGIN
```

### 2. Registro

```mermaid
flowchart TD
    classDef seg fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef err fill:#fee2e2,stroke:#dc2626,stroke-width:2px,color:#7f1d1d
    classDef pant fill:#ede9fe,stroke:#2B1B4A,stroke-width:2px,color:#2B1B4A

    R0(["Pantalla de registro"]):::pant --> R1["Escribir nombre, correo, barrio y contraseña"]
    R1 --> R2{"¿Nombre válido?"}
    R2 -- "No" --> RE1["Mostrar error del campo"]:::err
    R2 -- "Sí" --> R3{"¿Correo válido?"}
    R3 -- "No" --> RE1
    R3 -- "Sí" --> R4{"¿Contraseña válida y confirmada?"}
    R4 -- "No" --> RE1
    R4 -- "Sí" --> R5{"¿Correo ya registrado?"}
    R5 -- "Sí" --> RE2["Ese correo ya está registrado"]:::err
    R5 -- "No" --> R6["🔒 Generar sal y calcular hash"]:::seg
    R6 --> R7["🔒 Guardar usuario: hash y sal, nunca la contraseña"]:::seg
    R7 --> R8["🔒 Crear token y guardarlo en sesiones y SecureStore"]:::seg
    R8 --> TABS(["Pestañas: Reportes y Mi perfil"]):::pant
    RE1 --> R1
    RE2 --> R1
```

### 3. Inicio de sesión

```mermaid
flowchart TD
    classDef seg fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef err fill:#fee2e2,stroke:#dc2626,stroke-width:2px,color:#7f1d1d
    classDef pant fill:#ede9fe,stroke:#2B1B4A,stroke-width:2px,color:#2B1B4A

    L0(["Pantalla de login"]):::pant --> L1{"¿Correo y contraseña con formato válido?"}
    L1 -- "No" --> LE1["Pedir correo válido y contraseña"]:::err
    L1 -- "Sí" --> L2{"¿Login bloqueado?"}
    L2 -- "Sí" --> LE2["Demasiados intentos, espera 30 s"]:::err
    L2 -- "No" --> L3["🔒 Buscar usuario, calcular hash con su sal y comparar"]:::seg
    L3 --> L4{"¿Credenciales correctas?"}
    L4 -- "Sí" --> L5["🔒 Crear token y guardarlo en sesiones y SecureStore"]:::seg
    L5 --> TABS(["Pestañas: Reportes y Mi perfil"]):::pant
    L4 -- "No" --> L6["🔒 Sumar 1 intento fallido"]:::seg
    L6 --> L7{"¿Llegó a 3 intentos?"}
    L7 -- "Sí" --> L8["🔒 Bloquear el login 30 s"]:::seg --> LE2
    L7 -- "No" --> LE3["🔒 Mensaje genérico: Correo o contraseña incorrectos"]:::err
    LE1 --> L0
    LE2 --> L0
    LE3 --> L0
```

### 4. Cierre de sesión

```mermaid
flowchart LR
    classDef seg fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef pant fill:#ede9fe,stroke:#2B1B4A,stroke-width:2px,color:#2B1B4A

    T(["Pestañas: Reportes y Mi perfil"]):::pant -- "Toca Cerrar sesión" --> D1["🔒 Eliminar el token de la tabla sesiones"]:::seg
    D1 --> D2["🔒 Borrar el token de SecureStore"]:::seg
    D2 --> D3["Quitar al usuario de la memoria"]
    D3 --> LOGIN(["Pantalla de login"]):::pant
```