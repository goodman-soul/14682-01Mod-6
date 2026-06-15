import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const envFromFile = loadEnv(mode, process.cwd());
  const clientId = process.env.VITE_CLIENT_ID || envFromFile.VITE_CLIENT_ID || 'default';

  console.log(`Building for client: ${clientId} (mode: ${mode})`);

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: {
      outDir: `dist/${clientId}`,
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes('node_modules')) {
              return 'vendor';
            }
          },
        },
      },
    },
    define: {
      __CLIENT_ID__: JSON.stringify(clientId),
    },
  };
});
