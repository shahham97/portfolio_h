import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import 'dotenv/config';

/**
 * Serves Vercel-style serverless handlers from /api/* during local Vite development
 * so local preview and Vercel production run the exact same code path.
 */
function localApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const rawBody = Buffer.concat(chunks).toString('utf8');
          if (rawBody) {
            try {
              req.body = JSON.parse(rawBody);
            } catch {
              req.body = {};
            }
          } else {
            req.body = {};
          }

          res.status = (code) => {
            res.statusCode = code;
            return res;
          };
          res.json = (payload) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(payload));
            return res;
          };

          const moduleUrl = `${pathToFileURL(path.resolve(process.cwd(), 'api/contact.js')).href}?t=${Date.now()}`;
          const { default: handler } = await import(moduleUrl);
          await handler(req, res);
        } catch (err) {
          console.error('[local-api] Error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, error: 'Internal server error' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
