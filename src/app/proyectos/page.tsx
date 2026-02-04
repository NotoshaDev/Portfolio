import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos - Tu Nombre",
  description: "Explora mis proyectos de desarrollo web y aplicaciones",
};

export default function ProyectosPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl font-bold mb-4">Proyectos</h1>
        <p className="text-xl text-muted-foreground">
          Una colección de proyectos en los que he trabajado. Desde aplicaciones web 
          completas hasta componentes y herramientas útiles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
