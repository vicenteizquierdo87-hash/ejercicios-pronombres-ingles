# 🚀 GUÍA RÁPIDA: Desplegar en 5 minutos con Vercel

## Requisitos previos
- Tener Git instalado: https://git-scm.com/
- Cuenta en GitHub: https://github.com (gratis)
- Cuenta en Vercel: https://vercel.com (gratis, usa tu cuenta de GitHub)

---

## PASO A PASO

### 1️⃣ Abre PowerShell en la carpeta del proyecto

```powershell
cd "C:\Users\Vicen\Desktop\Proyecto Profesora Daira"
```

### 2️⃣ Inicializa Git (primera vez)

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@gmail.com"
```

```bash
git init
git add .
git commit -m "Versión inicial"
```

### 3️⃣ Crea un repositorio en GitHub

1. Ve a https://github.com/new
2. Nombre: `ejercicios-pronombres-ingles`
3. Descripción: `Ejercicios interactivos de pronombres en inglés`
4. Clic en "Create repository" (sin inicializar con README)

### 4️⃣ Conecta tu repositorio local con GitHub

Copia estos comandos después de crear el repo y pégalos en PowerShell:

```bash
git branch -M main
git remote add origin https://github.com/vicenteizquierdo87-hash/ejercicios-pronombres-ingles.git
git push -u origin main
```

### 5️⃣ Desplega en Vercel

1. Ve a https://vercel.com
2. Clic en "Sign Up"
3. Selecciona "Continue with GitHub"
4. Autoriza a Vercel
5. Clic en "Add New..." → "Project"
6. Selecciona tu repositorio `ejercicios-pronombres-ingles`
7. **Importante:** 
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
8. Clic en "Deploy"

### 6️⃣ ¡Listo! 🎉

Tu app estará disponible en una URL como:
```
https://ejercicios-pronombres-ingles.vercel.app
```

---

## 📱 Ventajas

✅ **Acceso desde cualquier lugar** - Solo necesitas la URL  
✅ **Acceso desde cualquier dispositivo** - Móvil, tablet, PC  
✅ **Sin necesidad de Node.js instalado** - Los usuarios no necesitan nada  
✅ **Actualizaciones automáticas** - Cada push a GitHub se despliega automáticamente  
✅ **GRATIS** - Vercel es totalmente gratuito para proyectos públicos  

---

## 🔄 Después de desplegar: Cómo hacer cambios

### Para actualizar la app en línea:

1. Haz los cambios que quieras en el código
2. Abre PowerShell en la carpeta del proyecto
3. Ejecuta:
   ```bash
   git add .
   git commit -m "Descripción breve del cambio"
   git push
   ```
4. Espera 1-2 minutos y recarga la web en el navegador

---

## ❓ Preguntas frecuentes

**¿Puedo seguir usando `npm run dev` localmente?**  
Sí, eso no cambia. Sigues desarrollando en local igual.

**¿Qué pasa si hay un error en producción?**  
Haz un commit revertiendo los cambios y vuelve a hacer push.

**¿Puedo compartir el link con estudiantes?**  
Sí, es público. Cópialo y comparte el link.

**¿Cuánto cuesta?**  
GRATIS para proyectos públicos. Vercel cobra si necesitas funcionalidades avanzadas.

---

## 🆘 Si algo falla

**"fatal: origin already exists":**
```bash
git remote remove origin
git remote add origin https://github.com/vicenteizquierdo87-hash/ejercicios-pronombres-ingles.git
```

**"Las imágenes no cargan en Vercel":**
Vercel maneja esto automáticamente. Si no carga, verifica que la ruta sea correcta en el código.

**"Necesito más ayuda":**
- Documentación de Vercel: https://vercel.com/docs
- Documentación de Vite: https://vitejs.dev

---

✨ **Siguiente paso:** Sigue los pasos 1-6 arriba y ¡en 5 minutos estarás en línea!
