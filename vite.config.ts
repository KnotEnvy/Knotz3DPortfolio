import { readFileSync } from 'node:fs';
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import { projects } from './src/portfolio/catalog';
import { cartridges, projectPage, workCards } from './src/portfolio/pages';
import { discoveryFiles } from './src/portfolio/discovery';
import pkg from './package.json';

const symbolsPath = 'src/portfolio/symbols.html';
const pages = ['index.html', 'signal.html', ...projects.map((item) => 'work/' + item.slug + '.html')];

// Static hosts use the root 404.html file for unknown documents. Mirror that
// locally after Vite resolves its directory indexes and extensionless paths.
function missingPage(server: ViteDevServer | PreviewServer, file: string) {
  return () => {
    server.middlewares.use((req, res, next) => {
      const path = req.url?.split('?')[0].slice(1);
      if (!req.headers.accept?.includes('text/html') || !path || pages.includes(path)) return next();
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(readFileSync(file));
    });
  };
}

export default defineConfig({
  appType: 'mpa',
  plugins: [
    {
      name: 'portfolio-pages',
      generateBundle() {
        for (const [fileName, source] of discoveryFiles) {
          this.emitFile({ type: 'asset', fileName, source });
        }
      },
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const file = req.url?.split('?')[0].slice(1);
          const data = file && discoveryFiles.get(file);
          if (!file || !data || (req.method !== 'GET' && req.method !== 'HEAD')) return next();
          const type = file.endsWith('.txt') ? 'text/plain' : 'application/json';
          res.setHeader('Content-Type', type + '; charset=utf-8');
          res.end(data);
        });
        return missingPage(server, 'public/404.html');
      },
      configurePreviewServer(server) {
        return missingPage(server, 'dist/404.html');
      },
      transformIndexHtml: {
        order: 'pre',
        handler(html, { path }) {
          if (path.endsWith('/signal.html')) return html;
          const symbols = readFileSync(symbolsPath, 'utf8');
          const project = projects.find((item) => path.endsWith('/work/' + item.slug + '.html'));
          if (project) return projectPage(project, html, symbols);
          return html
            .replace('<!-- symbols -->', symbols)
            .replace('<!-- project cards -->', workCards())
            .replace('<!-- cartridges -->', cartridges());
        },
      },
    },
  ],
  // Single source of truth for the version string the terminal prints. It had
  // drifted to a hand-typed "v3.0" against a package.json that said 2.0.0.
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  base: './',
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      input: pages,
      output: {
        // Keep Three's core and renderer cacheable across both entries.
        manualChunks(id) {
          if (id.endsWith('/three/build/three.core.js')) return 'three-core';
          if (id.endsWith('/three/build/three.module.js')) return 'three-renderer';
        },
      },
    },
  },
  server: { host: true, port: 5173 },
});
