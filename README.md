# Portafolio Académico: Comprensión Lectora Crítica + TIC

Portafolio digital académico construido con Vite, React y Tailwind CSS a partir del archivo base `ACTIVIDAD #2 PROPUESTA VERSION 2 SIN REFERENCIAS.docx`.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Instalación

```powershell
npm install
```

Si en Windows tu instalación global de `npm` presenta conflictos, puedes usar directamente el binario de Laragon:

```powershell
& 'C:\laragon\bin\nodejs\node-v22\npm.cmd' install
```

## Desarrollo local

```powershell
npm run dev
```

O con el binario de Laragon:

```powershell
& 'C:\laragon\bin\nodejs\node-v22\npm.cmd' run dev
```

## Compilación para producción

```powershell
npm run build
```

O con el binario de Laragon:

```powershell
& 'C:\laragon\bin\nodejs\node-v22\npm.cmd' run build
```

La salida compilada se genera en la carpeta `dist/`.

## Vista previa local del build

```powershell
npm run preview
```

## Despliegue en Vercel

1. Sube el proyecto a un repositorio Git.
2. Crea un nuevo proyecto en Vercel e importa ese repositorio.
3. Usa la configuracion detectada por defecto para Vite:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Despliega.

No se requieren variables de entorno para este proyecto.

## Fuente de contenido

- Documento base: `ACTIVIDAD #2 PROPUESTA VERSION 2 SIN REFERENCIAS.docx`
- Evidencias visuales: extraidas desde las imagenes embebidas del documento y copiadas a `public/`

## Estructura principal

- `src/App.jsx`: composicion general de la landing page
- `src/content.js`: contenido academico organizado por secciones
- `src/components/`: componentes reutilizables
- `public/branding/`: logos institucionales usados en la portada
- `public/evidencias/`: capturas de la encuesta diagnostica
