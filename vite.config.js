import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'url';

export default defineConfig(({ isSsrBuild }) => ({
    plugins: [react()],
    publicDir: 'static',
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    server: {
        open: true,
        port: 5173,
    },
    build: {
        copyPublicDir: !isSsrBuild,
        rollupOptions: {
            output: {
                manualChunks: isSsrBuild ? undefined : { react: ['react', 'react-dom'] },
            },
        },
    },
}));
