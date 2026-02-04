import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "1",
    title: "Proyecto Ejemplo 1",
    description: "Descripción breve de tu proyecto destacado",
    longDescription: "Descripción completa del proyecto, explicando el problema que resuelve, las tecnologías utilizadas y el impacto.",
    image: "/projects/project-1.jpg",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/tuusuario/proyecto1",
    liveUrl: "https://proyecto1.vercel.app",
    featured: true,
  },
  {
    id: "2",
    title: "Proyecto Ejemplo 2",
    description: "Otro proyecto interesante que has desarrollado",
    image: "/projects/project-2.jpg",
    tags: ["React", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/tuusuario/proyecto2",
    featured: true,
  },
  // Agrega más proyectos aquí
];

export const featuredProjects = projects.filter((p) => p.featured);
