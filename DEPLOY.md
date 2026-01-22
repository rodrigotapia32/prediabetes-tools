# 🚀 Guía de Despliegue a Vercel

## Opción 1: Despliegue Directo desde Vercel (MÁS FÁCIL) ⭐

### Paso 1: Crear cuenta en Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en "Sign Up"
3. Elige "Continue with GitHub" (recomendado) o crea cuenta con email

### Paso 2: Instalar Vercel CLI (opcional pero útil)
```bash
npm install -g vercel
```

### Paso 3: Desplegar desde la carpeta del proyecto
```bash
cd my-app
vercel
```

Sigue las instrucciones:
- ¿Set up and deploy? → **Y**
- ¿Which scope? → Tu cuenta
- ¿Link to existing project? → **N**
- ¿What's your project's name? → **prediabetes-tools** (o el nombre que prefieras)
- ¿In which directory is your code located? → **./** (presiona Enter)
- ¿Want to override the settings? → **N**

¡Listo! Tu app estará en `tu-proyecto.vercel.app`

---

## Opción 2: Despliegue desde GitHub (RECOMENDADO) ⭐⭐⭐

### Paso 1: Crear repositorio en GitHub
1. Ve a [github.com](https://github.com) y crea una cuenta si no tienes
2. Haz clic en el botón "+" (arriba derecha) → "New repository"
3. Nombre: `prediabetes-tools` (o el que prefieras)
4. Descripción: "Herramientas para el manejo de prediabetes"
5. Elige **Private** o **Public** (según prefieras)
6. **NO** marques "Add a README file" (ya tenemos uno)
7. Haz clic en "Create repository"

### Paso 2: Subir código a GitHub

**Si tienes Git instalado:**
```bash
cd my-app
git init
git add .
git commit -m "Initial commit: Prediabetes tools app"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/prediabetes-tools.git
git push -u origin main
```

**Si NO tienes Git instalado:**
- Descarga GitHub Desktop desde [desktop.github.com](https://desktop.github.com)
- O usa la interfaz web de GitHub para subir archivos

### Paso 3: Conectar GitHub con Vercel
1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Haz clic en "Add New..." → "Project"
3. Importa tu repositorio de GitHub
4. Vercel detectará automáticamente Next.js
5. Haz clic en "Deploy"

¡Listo! Tu app estará desplegada automáticamente.

---

## 🌐 Configurar Dominio Personalizado (hazteviral.com)

### Paso 1: Agregar dominio en Vercel
1. Ve a tu proyecto en Vercel
2. Ve a "Settings" → "Domains"
3. Agrega tu dominio: `hazteviral.com` o `app.hazteviral.com`
4. Vercel te dará instrucciones de DNS

### Paso 2: Configurar DNS
Vercel te dará registros DNS como:
- Tipo: A
- Nombre: @
- Valor: 76.76.21.21

O:
- Tipo: CNAME
- Nombre: app (si usas subdominio)
- Valor: cname.vercel-dns.com

### Paso 3: Configurar en tu proveedor de dominio
1. Ve a donde compraste el dominio (GoDaddy, Namecheap, etc.)
2. Busca "DNS Settings" o "Manage DNS"
3. Agrega los registros que Vercel te dio
4. Espera 5 minutos a 48 horas (generalmente es rápido)

### Paso 4: Verificar
Una vez configurado, tu app estará disponible en:
- `hazteviral.com` (si usaste dominio raíz)
- `app.hazteviral.com` (si usaste subdominio)
- Y también en `tu-proyecto.vercel.app` (siempre funciona)

---

## ✅ Verificar que todo funciona

1. Visita tu URL de Vercel: `tu-proyecto.vercel.app`
2. Prueba todas las páginas:
   - Dashboard (/)
   - Calculadoras (/calculadora)
   - Interpretación (/interpretacion)
   - Registro (/registro)
   - Progreso (/progreso)
3. Verifica que localStorage funciona (guarda un valor y recarga)

---

## 🔄 Actualizaciones Futuras

Cada vez que hagas cambios:
1. Si usas GitHub: Haz `git push` y Vercel desplegará automáticamente
2. Si usas CLI: Ejecuta `vercel` de nuevo

---

## 🆘 Solución de Problemas

### Error: "Build failed"
- Verifica que `npm run build` funciona localmente
- Revisa los logs en Vercel para ver el error específico

### El dominio no funciona
- Espera hasta 48 horas (puede tardar)
- Verifica que los DNS están configurados correctamente
- Usa herramientas como [whatsmydns.net](https://www.whatsmydns.net) para verificar

### La app no carga
- Verifica que el build fue exitoso en Vercel
- Revisa la consola del navegador para errores
- Asegúrate de que todas las rutas están correctas

---

## 📝 Notas Importantes

- **Gratis**: Vercel es gratis para proyectos personales
- **Automático**: Cada push a GitHub despliega automáticamente
- **SSL**: HTTPS está incluido automáticamente
- **CDN**: Tu app se sirve desde servidores globales (rápido en todo el mundo)

---

¡Listo para desplegar! 🚀
