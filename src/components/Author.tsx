import React from 'react';
import { Github, Linkedin } from 'lucide-react';

export default function Author() {
  return (
    <main className="aca author">
      <a href="https://github.com/backendNodejs">
        <Github aria-hidden />
        GitHub
      </a>
      <a href="https://www.linkedin.com/in/yuriy-kim-6b732916b">
        <Linkedin aria-hidden />
        LinkedIn
      </a>
    </main>
  );
}
