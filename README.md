# Herramientas para Tu Prediabetes

Aplicación web moderna para el manejo de prediabetes, enfocada en dar valor inmediato a través de calculadoras útiles, interpretación de valores e insights automáticos.

## 🚀 Características

- **Calculadora HOMA-IR**: Cálculo en tiempo real del índice de resistencia a la insulina
- **Interpretador de Valores**: Interpreta glucosa en ayunas y hemoglobina glicosilada (HbA1c)
- **Registro Simple**: Registro minimalista de valores de glucosa
- **Progreso e Insights**: Gráficos y análisis automático de tendencias
- **Exportar/Importar**: Gestiona tus datos con exportación e importación en JSON

## 🛠️ Tecnologías

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Hook Form** + **Zod** (validación de formularios)
- **Recharts** (gráficos)
- **Lucide React** (iconos)
- **date-fns** (manejo de fechas)

## 📦 Instalación

1. Clona el repositorio o navega al directorio del proyecto:
```bash
cd my-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Estructura del Proyecto

```
my-app/
├── app/                    # Páginas de Next.js (App Router)
│   ├── page.tsx           # Página principal (Dashboard)
│   ├── calculadora/
│   │   └── homa-ir/       # Calculadora HOMA-IR
│   ├── interpretacion/    # Interpretador de valores
│   ├── registro/          # Registro de glucosa
│   ├── progreso/          # Progreso e insights
│   ├── ayuda/             # FAQ y consejos
│   └── exportar/          # Exportar/importar datos
├── components/
│   └── ui/                # Componentes reutilizables
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       ├── Badge.tsx
│       └── Alert.tsx
├── lib/
│   ├── storage.ts         # Utilidades de localStorage
│   ├── utils.ts           # Funciones de cálculo y formateo
│   └── cn.ts              # Utilidad para clases CSS
└── types/
    └── index.ts           # Tipos TypeScript
```

## 📱 Páginas

### Dashboard (/)
Página principal con acceso rápido a todas las herramientas y insight principal si hay datos.

### Calculadora HOMA-IR (/calculadora/homa-ir)
Calcula el índice de resistencia a la insulina en tiempo real mientras escribes.

### Interpretación (/interpretacion)
Interpreta valores de glucosa en ayunas y hemoglobina glicosilada con colores y mensajes contextuales.

### Registro (/registro)
Registro simple y minimalista de valores de glucosa con tabla de últimos registros.

### Progreso (/progreso)
Gráficos de tendencia, estadísticas rápidas e insights automáticos basados en tus datos.

### Ayuda (/ayuda)
FAQ breve y consejos de uso de la aplicación.

### Exportar (/exportar)
Exporta tus datos a JSON o impórtalos desde un archivo previamente exportado.

## 💾 Almacenamiento

Todos los datos se guardan localmente en el navegador usando `localStorage`. Los datos incluyen:
- Registros de glucosa (fecha, valor, nota)
- Resultados de HOMA-IR (fecha, glucosa, insulina, resultado)

## 🎨 Diseño

- **Colores principales:**
  - Azul: `#2c5f8d` (primary)
  - Verde: `#51cf66` (normal/success)
  - Amarillo: `#ffc107` (prediabetes/warning)
  - Rojo: `#ff6b6b` (diabetes/danger)
  - Gris claro: `#f8f9fa` (background)

- **Tipografía:** Inter (Google Fonts)
- **Iconos:** Lucide React
- **Enfoque:** Mobile-first, diseño limpio y minimalista

## 🔒 Privacidad

Todos los datos se almacenan localmente en tu navegador. No se envían a ningún servidor. Tú tienes control total sobre tus datos.

## ⚠️ Importante

Esta herramienta es solo para referencia y seguimiento. **No reemplaza la consulta médica.** Siempre consulta con un profesional de la salud para diagnóstico y tratamiento adecuado.

## 🚀 Despliegue

Para desplegar en Vercel:

1. Conecta tu repositorio a Vercel
2. Vercel detectará automáticamente Next.js
3. El despliegue se realizará automáticamente

O manualmente:

```bash
npm run build
npm start
```

## 📝 Scripts Disponibles

- `npm run dev` - Ejecuta el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Ejecuta la aplicación en modo producción
- `npm run lint` - Ejecuta el linter

## 🤝 Contribuciones

Este es un proyecto personal, pero las sugerencias y mejoras son bienvenidas.

## 📄 Licencia

Este proyecto es de uso personal.

---

**Desarrollado con ❤️ para ayudar en el manejo de prediabetes**
