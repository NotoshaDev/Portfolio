"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { skills } from "@/data/skills";

export default function SobreMiPage() {
  const skillsByCategory = {
    frontend: skills.filter(s => s.category === "frontend"),
    backend: skills.filter(s => s.category === "backend"),
    tools: skills.filter(s => s.category === "tools"),
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="text-4xl font-bold mb-8">Sobre mí</h1>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4 text-lg text-muted-foreground">
            <p>
              Soy un desarrollador Full Stack con pasión por crear aplicaciones web 
              modernas y eficientes. Me encanta aprender nuevas tecnologías y 
              aplicarlas para resolver problemas reales.
            </p>
            <p>
              Mi experiencia abarca desde el desarrollo frontend con React y Next.js, 
              hasta la construcción de APIs robustas con Node.js y bases de datos. 
              Siempre busco escribir código limpio, mantenible y bien documentado.
            </p>
            <p>
              Cuando no estoy programando, me gusta contribuir a proyectos open source, 
              leer sobre nuevas tecnologías y compartir conocimientos con la comunidad.
            </p>
          </div>

          <div className="relative h-64 md:h-auto rounded-lg overflow-hidden bg-muted">
            {/* Placeholder para tu foto */}
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Tu Foto
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Habilidades Frontend</h2>
            <div className="flex flex-wrap gap-3">
              {skillsByCategory.frontend.map((skill) => (
                <span
                  key={skill.name}
                  className="px-4 py-2 border rounded-lg hover:border-primary transition-colors"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Habilidades Backend</h2>
            <div className="flex flex-wrap gap-3">
              {skillsByCategory.backend.map((skill) => (
                <span
                  key={skill.name}
                  className="px-4 py-2 border rounded-lg hover:border-primary transition-colors"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Herramientas</h2>
            <div className="flex flex-wrap gap-3">
              {skillsByCategory.tools.map((skill) => (
                <span
                  key={skill.name}
                  className="px-4 py-2 border rounded-lg hover:border-primary transition-colors"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Section (opcional) */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Experiencia</h2>
          <div className="space-y-6">
            <div className="border-l-2 border-primary pl-4">
              <h3 className="text-xl font-semibold">Título del Puesto</h3>
              <p className="text-primary mb-2">Empresa • 2023 - Presente</p>
              <p className="text-muted-foreground">
                Descripción de tus responsabilidades y logros en esta posición.
              </p>
            </div>
            
            <div className="border-l-2 pl-4">
              <h3 className="text-xl font-semibold">Título del Puesto Anterior</h3>
              <p className="text-muted-foreground mb-2">Empresa Anterior • 2021 - 2023</p>
              <p className="text-muted-foreground">
                Descripción de tus responsabilidades y logros en esta posición.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
