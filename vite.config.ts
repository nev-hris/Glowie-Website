import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // GitHub Pages serves the site from https://nev-hris.github.io/Glowie-Website/
  // so every file path has to start with the repository name.
  // If you rename the repository, change this to "/<new-name>/".
  base: "/Glowie-Website/",
});
