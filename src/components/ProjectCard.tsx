import Link from "next/link";
import { Project } from "@/types";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group border border-terminal-border rounded-lg p-6 hover:border-terminal-green transition-colors">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-medium mb-2 group-hover:text-terminal-green transition-colors">
            {project.title}
          </h3>
          <p className="text-terminal-muted leading-relaxed">
            {project.description}
          </p>
        </div>
        
        <div className="flex gap-3 text-sm md:flex-col md:items-end">
          {project.githubUrl && (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-terminal-muted hover:text-terminal-green transition-colors"
            >
              <Github size={16} />
              <span>Código</span>
            </Link>
          )}
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-terminal-muted hover:text-terminal-green transition-colors"
            >
              <ExternalLink size={16} />
              <span>Demo</span>
            </Link>
          )}
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 text-xs">
        {project.tags.map((tag) => (
          <span 
            key={tag}
            className="px-2 py-1 border border-terminal-border rounded text-terminal-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
