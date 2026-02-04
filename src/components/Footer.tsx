import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-terminal-border bg-terminal-bg">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-terminal-muted">
            <span className="text-terminal-green">©</span> {currentYear} Gustavo Villarroel. Todos los derechos reservados.
          </p>
          
          <div className="flex gap-4">
            <Link
              href="https://github.com/tuusuario"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </Link>
            <Link
              href="https://linkedin.com/in/tuusuario"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </Link>
            <Link
              href="https://twitter.com/tuusuario"
              target="_blank"
              rel="noopener noreferrer"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={20} />
            </Link>
            <Link
              href="mailto:gustavovillarroel@gmail.com"
              className="text-terminal-muted hover:text-terminal-green transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
