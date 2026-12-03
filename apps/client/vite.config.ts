import react from "@vitejs/plugin-react";
import * as dotenv from "dotenv";
import path, { join } from 'path';
import { defineConfig } from "vite";
import tailwindcss from '@tailwindcss/vite'

import { mockApiPlugin } from './mocks/mock-api-plugin.ts';

const pathToEnv = join(__dirname, '../../.env');
dotenv.config({ path: pathToEnv });

export default defineConfig(({ mode }) => {
    // `vite --mode mock` serves /api from in-memory fixtures instead of proxying to the backend.
    const useMocks = mode === 'mock';

    return {
        envDir: pathToEnv,
        plugins: [react(), tailwindcss(), useMocks && mockApiPlugin()],
        resolve: {
            tsconfigPaths: true,
            dedupe: ['react', 'react-dom'],
        },
        base: process.env.VITE_ENVIRONMENT === 'TEST' ? '' : '/client/',
        build: {
            outDir: './../server/public/client',
            emptyOutDir: true,
            sourcemap: true,
        },
        server: {
            port: Number(process.env.FRONTEND_PORT) || 5173,
            strictPort: true,
            proxy: useMocks
                ? undefined
                : {
                    "/api": {
                        target: process.env.VITE_BACKEND_URL,
                        changeOrigin: true,
                    },
                    "/images": {
                        target: process.env.VITE_BACKEND_URL,
                        changeOrigin: true,
                    },
                },
        },
    };
});
