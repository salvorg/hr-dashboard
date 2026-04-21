/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process';
import path from 'path'

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd());

    return {
        plugins: [react()],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
            },
        },
        server: {
            port: 3000,
            proxy: {},
        },
        test: {
            globals: true,
            environment: 'jsdom',
            setupFiles: './src/tests/setup.ts',
            coverage: {
                provider: 'v8',
                reporter: ['text', 'json', 'html'],
                exclude: ['src/utils/mokData/**', '**/node_modules/**', 'src/main.tsx'],
            },
        },
    }
})
