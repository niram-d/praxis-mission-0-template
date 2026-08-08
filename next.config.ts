import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empêche `next dev` de générer AGENTS.md et CLAUDE.md à chaque démarrage.
  // Ces fichiers s'adressent aux agents IA ; ici ils ne feraient qu'ajouter
  // des fichiers inattendus dans le `git status` de l'apprenant.
  agentRules: false,
};

export default nextConfig;
