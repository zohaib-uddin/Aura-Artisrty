import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import {defineConfig, Plugin} from 'vite';

const assetFallbackPlugin = (): Plugin => ({
  name: 'asset-fallback-plugin',
  resolveId(source, importer) {
    if (/\.(png|jpe?g|jfif|svg|webp|gif|avif|ico|bmp|mp4|webm|ogg|wav|mp3)$/i.test(source)) {
      if (importer) {
        const resolvedPath = path.resolve(path.dirname(importer), source);
        if (fs.existsSync(resolvedPath)) {
          return null;
        }
      }
      return `\0virtual:${source}`;
    }
    return null;
  },
  load(id) {
    if (id.startsWith('\0virtual:')) {
      if (/\.(png|jpe?g|jfif|svg|webp|gif|avif|ico|bmp)$/i.test(id)) {
        return 'export default "data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%239333ea\' opacity=\'0.2\'/%3E%3C/svg%3E";';
      }
      if (/\.(mp4|webm|ogg|wav|mp3)$/i.test(id)) {
        return 'export default "";';
      }
    }
    return null;
  }
});

const htaccessContent = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  RewriteCond %{REQUEST_FILENAME} -f [OR]
  RewriteCond %{REQUEST_FILENAME} -d [OR]
  RewriteCond %{REQUEST_FILENAME} -l
  RewriteRule ^ - [L]

  RewriteRule ^index\\.html$ - [L]
  RewriteRule . /index.html [L]
</IfModule>
`;

const htaccessGeneratorPlugin = (): Plugin => ({
  name: 'generate-htaccess-plugin',
  closeBundle() {
    const outDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(outDir)) {
      fs.writeFileSync(path.join(outDir, '.htaccess'), htaccessContent, 'utf-8');
    }
  },
});

export default defineConfig(() => {
  return {
    plugins: [assetFallbackPlugin(), react(), tailwindcss(), htaccessGeneratorPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
