# 🚀 Portafolio Profesional

Un portafolio moderno y profesional construido con Next.js 15, TypeScript y Tailwind CSS. Diseñado para mostrar proyectos, habilidades y experiencia de desarrollo.

## ✨ Características

- ⚡ **Next.js 15** con App Router y Turbopack
- 🎨 **Tailwind CSS** para estilos modernos y responsivos
- 🎭 **Framer Motion** para animaciones fluidas
- 🧩 **Shadcn/ui** componentes accesibles y customizables
- 📱 **Diseño Responsive** optimizado para todos los dispositivos
- 🎯 **TypeScript** para código tipo-seguro
- 🌐 **SEO optimizado** con metadata correcta

## 📄 Páginas Incluidas

1. **Inicio** - Hero section, proyectos destacados, tecnologías y CTA
2. **Proyectos** - Grid completo de todos tus proyectos
3. **Sobre mí** - Biografía, habilidades y experiencia
4. **Contacto** - Formulario de contacto e información

## 🚀 Inicio Rápido

### Requisitos Previos

- Node.js 18.17 o superior
- npm, pnpm, yarn o bun

### Instalación

```bash
# Clonar el repositorio (si aplica)
git clone <tu-repo>

# Navegar al directorio
cd portafolio

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS
- **Animaciones:** Framer Motion
- **Componentes:** Shadcn/ui
- **Iconos:** Lucide React
- **Fuentes:** Inter (Google Fonts)

## 📝 Personalización

### 1. Información Personal

Edita los siguientes archivos con tu información:

- `src/app/layout.tsx` - Metadata del sitio (título, descripción)
- `src/components/Navbar.tsx` - Tu nombre en el navbar
- `src/components/Footer.tsx` - Enlaces a redes sociales
- `src/app/page.tsx` - Información del hero section

### 2. Proyectos

Agrega tus proyectos en `src/data/projects.ts`:

```typescript
{
  id: "1",
  title: "Nombre del Proyecto",
  description: "Descripción breve",
  longDescription: "Descripción detallada",
  image: "/projects/tu-proyecto.jpg",
  tags: ["React", "Node.js", "MongoDB"],
  githubUrl: "https://github.com/tu-usuario/proyecto",
  liveUrl: "https://tu-proyecto.com",
  featured: true,
}
```

### 3. Habilidades

Actualiza tus habilidades en `src/data/skills.ts`:

```typescript
{ name: "Tu Tecnología", category: "frontend" | "backend" | "tools" }
```

### 4. Imágenes

Coloca las imágenes de tus proyectos en `public/projects/`

### 5. Redes Sociales

Actualiza los enlaces en:
- `src/components/Footer.tsx`
- `src/app/page.tsx`
- `src/app/contacto/page.tsx`

## 📦 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Compilar para producción
npm run build

# Iniciar producción
npm start

# Linter
npm run lint
```

## 🚀 Despliegue

### Vercel (Recomendado)

1. Push tu código a GitHub
2. Conecta tu repositorio en [Vercel](https://vercel.com)
3. Despliega con un click

### Otros Proveedores

También puedes desplegar en:
- Netlify
- Railway
- Render
- AWS Amplify

## 📱 Responsive Design

El portafolio está optimizado para:
- 📱 Móviles (< 768px)
- 📱 Tablets (768px - 1024px)
- 💻 Desktop (> 1024px)

## 🎨 Temas

El portafolio utiliza las variables CSS de Shadcn/ui para fácil personalización de colores. Edita `src/app/globals.css` para cambiar la paleta de colores.

## 🤝 Contribuir

Si encuentras algún problema o tienes sugerencias:

1. Crea un issue
2. Fork el proyecto
3. Crea tu feature branch (`git checkout -b feature/AmazingFeature`)
4. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
5. Push al branch (`git push origin feature/AmazingFeature`)
6. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Shadcn/ui](https://ui.shadcn.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

---

Hecho con ❤️ por [Tu Nombre]
