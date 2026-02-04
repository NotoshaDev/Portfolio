import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Code2, Rocket, Award } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import { featuredProjects } from "@/data/projects";

export default function Home() {
  const email = "gustavovillarroel@gmail.com";

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-24 md:pt-32 pb-12 max-w-6xl">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-terminal-green/40 bg-terminal-green/10 text-terminal-green text-sm mb-8">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"></span>
          </span>
          Disponible para nuevos proyectos
        </div>

        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center md:items-start">
          {/* Foto Profile */}
          <div className="flex-shrink-0">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-terminal-green to-terminal-green/50 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative">
                <Image
                  src="/gusblackwhite.png"
                  alt="Gustavo Villarroel"
                  width={280}
                  height={280}
                  className="rounded-full border-2 border-terminal-green/30 hover:border-terminal-green/60 transition-all duration-300"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Contenido del Hero */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
                Gustavo Villarroel
              </h1>
            </div>
            
            <p className="text-2xl md:text-3xl text-terminal-muted mb-6">
              Full-Stack Developer & CyberSecurity Enthusiast
            </p>
            
            <p className="text-lg text-terminal-muted mb-10 max-w-2xl leading-relaxed">
              Especializado en el desarrollo de soluciones digitales integrales con un enfoque en 
              la arquitectura limpia y la seguridad. Transformo problemas complejos en aplicaciones 
              escalables, siempre bajo la premisa de que un buen código debe ser, ante todo, seguro.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link 
                href="/contacto"
                className="inline-flex items-center gap-2 px-6 py-3 bg-terminal-green text-terminal-bg font-medium rounded hover:bg-terminal-green/90 hover:shadow-[0_0_20px_rgba(74,222,128,0.3)] transition-all duration-300"
              >
                <span>Trabajemos juntos</span>
              </Link>
              
              <div className="flex items-center gap-4">
                <Link
                  href="https://github.com/NotoshaDev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terminal-muted hover:text-terminal-green hover:scale-110 transition-all"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/gustavo-ernesto-villarroel-espinoza-4184ab246/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-terminal-muted hover:text-terminal-green hover:scale-110 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="container mx-auto px-4 pt-8 pb-20 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <div className="metric-card group relative text-center p-8 rounded-lg transition-all duration-300">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-terminal-green/10 to-transparent opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="relative">
              <Code2 className="metric-icon w-10 h-10 mx-auto mb-4 transition-all" />
              <div className="metric-number text-4xl md:text-5xl font-bold mb-3 group-hover:scale-110 transition-transform">3+</div>
              <div className="text-sm text-white/70">Años de experiencia</div>
            </div>
          </div>
          <div className="metric-card group relative text-center p-8 rounded-lg transition-all duration-300">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-terminal-green/10 to-transparent opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="relative">
              <Rocket className="metric-icon w-10 h-10 mx-auto mb-4 transition-all" />
              <div className="metric-number text-4xl md:text-5xl font-bold mb-3 group-hover:scale-110 transition-transform">15+</div>
              <div className="text-sm text-white/70">Proyectos completados</div>
            </div>
          </div>
          <div className="metric-card group relative text-center p-8 rounded-lg transition-all duration-300">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-terminal-green/10 to-transparent opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="relative">
              <Award className="metric-icon w-10 h-10 mx-auto mb-4 transition-all" />
              <div className="metric-number text-4xl md:text-5xl font-bold mb-3 group-hover:scale-110 transition-transform">10+</div>
              <div className="text-sm text-white/70">Clientes satisfechos</div>
            </div>
          </div>
          <div className="metric-card group relative text-center p-8 rounded-lg transition-all duration-300">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-terminal-green/10 to-transparent opacity-50 group-hover:opacity-100 transition-all duration-300"></div>
            <div className="relative">
              <div className="metric-number text-4xl md:text-5xl font-bold mb-3 group-hover:scale-110 transition-transform">100%</div>
              <div className="text-sm text-white/70">Compromiso</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="container mx-auto px-4 py-20 max-w-4xl border-t border-terminal-border">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-3">
            Proyectos destacados
          </h2>
          <p className="text-terminal-muted">
            Una selección de mis trabajos más recientes y significativos
          </p>
        </div>
        
        <div className="space-y-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link 
            href="/proyectos" 
            className="inline-flex items-center gap-2 px-6 py-3 border border-terminal-border hover:border-terminal-green rounded transition-colors group"
          >
            <span>Ver todos los proyectos</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-4 py-20 max-w-4xl border-t border-terminal-border">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-3">
            Stack tecnológico
          </h2>
          <p className="text-terminal-muted">
            Herramientas y tecnologías que domino
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-medium text-terminal-green mb-4">Frontend</h3>
            <div className="space-y-2 text-sm text-terminal-muted">
              <div>React / Next.js</div>
              <div>TypeScript</div>
              <div>Tailwind CSS</div>
              <div>Framer Motion</div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-terminal-green mb-4">Backend</h3>
            <div className="space-y-2 text-sm text-terminal-muted">
              <div>Node.js / Express</div>
              <div>PostgreSQL</div>
              <div>MongoDB</div>
              <div>REST APIs</div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-terminal-green mb-4">Herramientas</h3>
            <div className="space-y-2 text-sm text-terminal-muted">
              <div>Git / GitHub</div>
              <div>Docker</div>
              <div>Vercel / AWS</div>
              <div>VS Code</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="container mx-auto px-4 py-20 max-w-4xl border-t border-terminal-border">
        <div className="mb-12">
          <h2 className="text-3xl font-semibold mb-3">
            Cómo trabajo
          </h2>
          <p className="text-terminal-muted">
            Mi proceso para crear soluciones efectivas
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full border border-terminal-green flex items-center justify-center">
              <Code2 size={20} className="text-terminal-green" />
            </div>
            <h3 className="font-medium">Análisis</h3>
            <p className="text-sm text-terminal-muted leading-relaxed">
              Entiendo a fondo tus necesidades y objetivos para crear la solución ideal.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full border border-terminal-green flex items-center justify-center">
              <Rocket size={20} className="text-terminal-green" />
            </div>
            <h3 className="font-medium">Desarrollo</h3>
            <p className="text-sm text-terminal-muted leading-relaxed">
              Implemento soluciones robustas, escalables y siguiendo las mejores prácticas.
            </p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-full border border-terminal-green flex items-center justify-center">
              <Award size={20} className="text-terminal-green" />
            </div>
            <h3 className="font-medium">Entrega</h3>
            <p className="text-sm text-terminal-muted leading-relaxed">
              Lanzo tu proyecto con documentación completa y soporte continuo.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 max-w-4xl border-t border-terminal-border">
        <div className="border border-terminal-border rounded-lg p-12 text-center hover:border-terminal-green/50 transition-colors">
          <h2 className="text-3xl font-semibold mb-4">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="text-terminal-muted mb-8 max-w-2xl mx-auto">
            Estoy disponible para colaboraciones, proyectos freelance y oportunidades laborales. 
            Hablemos sobre cómo puedo ayudarte a hacer realidad tu visión.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link 
              href="/contacto"
              className="px-6 py-3 bg-terminal-green text-terminal-bg font-medium rounded hover:bg-terminal-green/90 transition-colors"
            >
              Iniciar conversación
            </Link>
            <a
              href={`mailto:${email}`}
              className="px-6 py-3 border border-terminal-border rounded hover:border-terminal-green transition-colors"
            >
              Enviar email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
