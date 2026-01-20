# 🌐 Despliegue en Internet

Esta guía te ayudará a publicar la aplicación en internet para que cualquiera pueda acceder sin necesidad de tenerla en local.

## 📋 Opción 1: Vercel (RECOMENDADO - 5 minutos)

### Paso 1: Preparar el repositorio en GitHub

1. Abre PowerShell en la carpeta del proyecto
2. Inicializa Git (si no está inicializado):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. Crea un repositorio en GitHub:
   - Ve a https://github.com/new
   - Nombre: `ejercicios-pronombres-ingles`
   - Clic en "Create repository"

4. Conecta tu repositorio local con GitHub:
   ```bash
   git branch -M main
   git remote add origin https://github.com/vicenteizquierdo87-hash/ejercicios-pronombres-ingles.git
   git push -u origin main
   ```

### Paso 2: Desplegar en Vercel

1. Ve a https://vercel.com
2. Clic en "Sign Up" o "Log In"
3. Selecciona "GitHub" como opción de autenticación
4. Autoriza Vercel a acceder a tus repositorios
5. Clic en "Import Project"
6. Selecciona tu repositorio `ejercicios-pronombres-ingles`
7. Vercel detectará automáticamente que es un proyecto Vite
8. Clic en "Deploy"
9. ¡Listo! En 1-2 minutos tendrás tu aplicación en línea

**Tu URL será algo como:** `https://ejercicios-pronombres-ingles.vercel.app`

### Actualizaciones automáticas:
- Cada vez que hagas `git push` a GitHub, Vercel desplegará automáticamente los cambios

---

## 📋 Opción 2: Netlify (También excelente)

1. Ve a https://app.netlify.com
2. Clic en "Sign up" (preferentemente con GitHub)
3. Conecta tu repositorio de GitHub
4. Configuración:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Clic en "Deploy site"

**Tu URL será algo como:** `https://ejercicios-pronombres.netlify.app`

---

## 📋 Opción 3: GitHub Pages (Gratis, sin servidor)

### Paso 1: Configura vite.config.js

Edita `vite.config.js` y cambia a:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/ejercicios-pronombres-ingles/',
})
```

### Paso 2: Construye y sube

```bash
npm run build
git add .
git commit -m "Build para GitHub Pages"
git push
```

### Paso 3: Configura en GitHub

1. Ve a tu repositorio en GitHub
2. Settings → Pages
3. Source: `Deploy from a branch`
4. Branch: `main` y carpeta: `/root`
5. Espera 2 minutos

**Tu URL será:** `https://vicenteizquierdo87-hash.github.io/ejercicios-pronombres-ingles/`

---

## 🔄 Flujo de trabajo después de desplegar

**Para desarrollo local:**
```bash
npm run dev
```

**Para actualizar la versión en línea:**
```bash
git add .
git commit -m "Descripción de cambios"
git push
```

---

## ✅ Checklist antes de desplegar

- [ ] `npm install` ejecutado correctamente
- [ ] `npm run dev` funciona sin errores
- [ ] `npm run build` construye sin errores
- [ ] Imágenes cargan correctamente
- [ ] Las respuestas funcionan como se espera
- [ ] Repositorio creado en GitHub
- [ ] Git inicializado y conectado

---

## 🆘 Solución de problemas

### Las imágenes no cargan en la versión desplegada

Si usas GitHub Pages, asegúrate de que la URL base en `vite.config.js` sea correcta:

```javascript
base: '/ejercicios-pronombres-ingles/',
```

### El sitio muestra error 404

- Vercel y Netlify: Generalmente funcionan sin configuración extra
- GitHub Pages: Revisa que la rama y carpeta sean correctas en Settings

### Necesito cambios frecuentes

Vercel y Netlify son mejores porque despliegan automáticamente con cada push a GitHub.

---

**Recomendación final:** Usa **Vercel** (opción 1) - es la más sencilla y rápida. 🚀
