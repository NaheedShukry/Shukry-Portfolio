import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // If deploying to GitHub Pages as a project repository (e.g. https://<username>.github.io/<repo-name>/)
  // set 'base' to '/<repo-name>/'. If using a custom domain or user page (https://<username>.github.io/), leave it as '/' or uncomment below:
  // base: '/your-repository-name/',
  base: './', // Using relative paths ensures assets are resolved correctly regardless of repo name or domain structure.
});
