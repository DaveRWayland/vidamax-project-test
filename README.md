# 🧪 Nuevo Vidamax - Seguros Azteca

Aplicación web responsiva para el producto "Nuevo Vidamax" de Seguros Azteca, desarrollada con React, TypeScript, Webpack y SCSS.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Arquitectura](#arquitectura)
- [Instalación](#instalación)
- [Scripts Disponibles](#scripts-disponibles)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Decisiones Técnicas](#decisiones-técnicas)
- [Mejores Prácticas Implementadas](#mejores-prácticas-implementadas)

## ✨ Características

- ✅ **Navegación dinámica** entre diferentes secciones del producto
- ✅ **Diseño responsivo** optimizado para desktop y mobile
- ✅ **Componentes reutilizables** y modulares
- ✅ **Lazy loading** de imágenes para optimización
- ✅ **Accordion** para preguntas frecuentes
- ✅ **Animaciones suaves** y transiciones
- ✅ **TypeScript** para type safety
- ✅ **SCSS** con variables, mixins y nesting
- ✅ **Webpack** configurado manualmente

## 🛠 Tecnologías

- **React 18.2** - Librería de UI con hooks y componentes funcionales
- **TypeScript 5.2** - Superset de JavaScript con tipado estático
- **Webpack 5** - Module bundler configurado manualmente
- **SCSS** - Preprocesador CSS con características avanzadas
- **ESLint** - Linter para mantener código consistente
- **Prettier** - Formateador de código

## 🏗 Arquitectura

El proyecto sigue una arquitectura modular y escalable:

```
src/
├── components/       # Componentes reutilizables
├── views/           # Vistas/páginas específicas
├── styles/          # Estilos globales y configuración SCSS
├── assets/          # Recursos estáticos (imágenes)
├── hooks/           # Custom hooks de React
├── types/           # Definiciones de tipos TypeScript
├── utils/           # Funciones auxiliares y constantes
├── App.tsx          # Componente principal
└── index.tsx        # Punto de entrada
```

### Principios Arquitectónicos

1. **Separación de Responsabilidades**: Cada componente tiene una única responsabilidad
2. **Composición**: Los componentes complejos se construyen combinando componentes simples
3. **Reutilización**: Los componentes están diseñados para ser reutilizables
4. **Tipado Fuerte**: Uso exhaustivo de TypeScript para prevenir errores
5. **Mobile First**: Diseño responsivo desde el inicio

## 📦 Instalación

### Prerrequisitos

- Node.js >= 16.x
- npm >= 8.x o yarn >= 1.22

### Pasos

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd nuevo-vidamax
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Iniciar el servidor de desarrollo**

```bash
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

## 🚀 Scripts Disponibles

```bash
# Iniciar servidor de desarrollo
npm start

# Construir para producción
npm run build

# Construir para desarrollo
npm run build:dev

# Ejecutar linter
npm run lint

# Corregir problemas de linting automáticamente
npm run lint:fix

# Formatear código con Prettier
npm run format

# Verificar tipos TypeScript sin compilar
npm run type-check
```

## 📁 Estructura del Proyecto

```
nuevo-vidamax/
├── public/
│   ├── index.html           # Template HTML
│   └── favicon.ico          # Favicon
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar/
│   │   │   ├── Navbar.tsx
│   │   │   └── Navbar.scss
│   │   ├── Banner/
│   │   │   ├── Banner.tsx
│   │   │   └── Banner.scss
│   │   ├── Subnav/
│   │   │   ├── Subnav.tsx
│   │   │   └── Subnav.scss
│   │   ├── Accordion/
│   │   │   ├── Accordion.tsx
│   │   │   └── Accordion.scss
│   │   └── Button/
│   │       ├── Button.tsx
│   │       └── Button.scss
│   ├── views/               # Vistas específicas
│   │   ├── Descripcion/
│   │   │   ├── Descripcion.tsx
│   │   │   └── Descripcion.scss
│   │   ├── Planes/
│   │   │   ├── Planes.tsx
│   │   │   └── Planes.scss
│   │   ├── Siniestro/
│   │   │   ├── Siniestro.tsx
│   │   │   └── Siniestro.scss
│   │   └── Condiciones/
│   │       ├── Condiciones.tsx
│   │       └── Condiciones.scss
│   ├── styles/              # Estilos globales
│   │   ├── variables.scss  # Variables SCSS
│   │   ├── mixins.scss     # Mixins reutilizables
│   │   ├── _reset.scss      # Reset CSS
│   │   └── global.scss      # Estilos globales
│   ├── assets/
│   │   └── images/          # Imágenes
│   ├── hooks/
│   │   └── useActiveSection.ts  # Custom hooks
│   ├── types/
│   │   └── @ty.ts         # Definiciones de tipos
│   ├── utils/
│   │   └── constants.ts     # Constantes y datos
│   ├── App.tsx              # Componente raíz
│   └── index.tsx            # Punto de entrada
├── webpack.config.js        # Configuración de Webpack
├── tsconfig.json           # Configuración de TypeScript
├── .eslintrc.json          # Configuración de ESLint
├── .prettierrc             # Configuración de Prettier
├── package.json            # Dependencias y scripts
└── README.md               # Este archivo
```

## 💡 Decisiones Técnicas

### 1. **Webpack Manual vs Create React App**

Se optó por configurar Webpack manualmente para:

- Mayor control sobre el proceso de build
- Optimización personalizada
- Mejor comprensión del tooling
- Configuración específica para alias de rutas

### 2. **TypeScript Estricto**

Se configuró TypeScript en modo estricto para:

- Detectar errores en tiempo de desarrollo
- Mejorar la experiencia de desarrollo con autocompletado
- Documentación implícita del código
- Facilitar el mantenimiento a largo plazo

### 3. **SCSS con Arquitectura Modular**

Se eligió SCSS sobre CSS vanilla por:

- Variables para mantener consistencia visual
- Mixins para reutilizar patrones de estilo
- Nesting para mejor organización
- Funciones y operaciones matemáticas

### 4. **Hooks sobre Class Components**

Se utilizan exclusivamente hooks funcionales porque:

- Código más limpio y legible
- Mejor reutilización de lógica (custom hooks)
- Menos boilerplate
- Alineado con las mejores prácticas actuales de React

### 5. **Mobile First Design**

El diseño responsive sigue el enfoque mobile-first:

- Mejor rendimiento en dispositivos móviles
- Progresive enhancement
- Código más limpio (menos overrides)

## 🎯 Mejores Prácticas Implementadas

### React

- ✅ Componentes funcionales con hooks
- ✅ Custom hooks para lógica reutilizable
- ✅ Props typing con TypeScript
- ✅ Key props en listas
- ✅ Lazy loading de imágenes
- ✅ Accesibilidad (ARIA labels, semantic HTML)

### TypeScript

- ✅ Interfaces y types bien definidos
- ✅ Type safety en todos los componentes
- ✅ Evitar uso de `any`
- ✅ Enums para valores constantes
- ✅ Generics donde sea apropiado

### SCSS

- ✅ Variables para colores, spacing, etc.
- ✅ Mixins para código reutilizable
- ✅ Nesting organizado (máx 3 niveles)
- ✅ BEM naming convention
- ✅ Responsive con mixins

### Webpack

- ✅ Source maps para debugging
- ✅ Hot module replacement
- ✅ Code splitting
- ✅ Asset optimization
- ✅ Path aliases

### Performance

- ✅ Lazy loading de imágenes
- ✅ CSS minificado en producción
- ✅ Tree shaking
- ✅ Bundle optimization
- ✅ Debouncing en resize events

### Accesibilidad

- ✅ Semantic HTML
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Focus visible states
- ✅ Alt text en imágenes

## 🎨 Paleta de Colores

- Verde oscuro: `#006341`
- Verde claro: `#CFE7C5`
- Gris oscuro: `#393939`
- Blanco: `#FFFFFF`
- Rosa: `#EF3C9A`

## 📱 Responsive Breakpoints

- Mobile: < 576px
- Tablet: 576px - 768px
- Desktop: 768px - 992px
- Large Desktop: > 992px

## 🚀 Optimizaciones

1. **Lazy Loading**: Todas las imágenes usan `loading="lazy"`
2. **Code Splitting**: Webpack divide el bundle automáticamente
3. **CSS Optimization**: Estilos minificados en producción
4. **Tree Shaking**: Eliminación de código no utilizado
5. **Caching**: Uso de content hash en nombres de archivos

## 📄 Licencia

@author David Raygoza

MIT

---

Desarrollado con ❤️ para Seguros Azteca
