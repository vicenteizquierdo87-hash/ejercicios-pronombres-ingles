# Ejercicios de Pronombres en Inglés

Aplicación web interactiva para realizar ejercicios de pronombres en inglés con imágenes.

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior)
  - Puedes descargarlo desde: https://nodejs.org/
  - Para verificar si lo tienes instalado, abre PowerShell o CMD y ejecuta:
    ```bash
    node --version
    ```

- **npm** (viene incluido con Node.js)
  - Para verificar si lo tienes instalado:
    ```bash
    npm --version
    ```

## 🚀 Cómo Ver la Web en Local

### Paso 1: Abrir la Carpeta del Proyecto

1. Abre PowerShell o CMD
2. Navega a la carpeta del proyecto:
   ```bash
   cd "C:\Users\Vicen\Desktop\Proyecto Profesora Daira"
   ```

### Paso 2: Instalar las Dependencias

Ejecuta el siguiente comando para instalar todas las dependencias necesarias:

```bash
npm install
```

**Nota:** Este paso solo necesitas hacerlo la primera vez, o cuando se agreguen nuevas dependencias al proyecto.

### Paso 3: Iniciar el Servidor de Desarrollo

Ejecuta el siguiente comando para iniciar el servidor:

```bash
npm run dev
```

Verás una salida similar a esta:

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Paso 4: Abrir en el Navegador

1. Copia la URL que aparece en la consola (normalmente `http://localhost:5173`)
2. Abre tu navegador web (Chrome, Firefox, Edge, etc.)
3. Pega la URL en la barra de direcciones y presiona Enter

¡Listo! Ya deberías ver la aplicación funcionando.

## 🛑 Detener el Servidor

Para detener el servidor de desarrollo:

1. Ve a la ventana de PowerShell/CMD donde está corriendo
2. Presiona `Ctrl + C`
3. Confirma presionando `Y` y Enter (si te lo pide)

## 📝 Comandos Disponibles

- `npm install` - Instala las dependencias del proyecto
- `npm run dev` - Inicia el servidor de desarrollo (modo desarrollo)
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la versión de producción

## 🎯 Características de la Aplicación

- ✅ Ejercicios interactivos de pronombres (He, She, It, They)
- ✅ Imágenes para cada ejercicio
- ✅ Retroalimentación inmediata
- ✅ Sistema de puntuación
- ✅ Barra de progreso
- ✅ Diseño responsive (funciona en móvil y escritorio)

## ⚠️ Solución de Problemas

### El servidor no inicia

- Verifica que Node.js esté instalado correctamente
- Asegúrate de estar en la carpeta correcta del proyecto
- Intenta eliminar la carpeta `node_modules` y ejecutar `npm install` de nuevo

### La página se ve en blanco

- Abre la consola del navegador (F12) y revisa si hay errores
- Verifica que el servidor esté corriendo en la terminal
- Intenta recargar la página con `Ctrl + F5` (recarga forzada)

### El puerto 5173 está ocupado

- Cierra otras aplicaciones que puedan estar usando ese puerto
- O modifica el puerto en `vite.config.js` si es necesario

## 📞 Ayuda

Si tienes problemas, verifica:

1. Que Node.js esté instalado: `node --version`
2. Que npm esté instalado: `npm --version`
3. Que estés en la carpeta correcta del proyecto
4. Que hayas ejecutado `npm install` antes de `npm run dev`

---

**Desarrollado para ejercicios de gramática en inglés**
