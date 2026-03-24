import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    react(),
    babel({
      presets: [reactCompilerPreset()],
      plugins: ['@babel/plugin-transform-react-display-name'],
    }),
    tailwindcss(),
  ],
  build: {
    sourcemap: true,
    minify: 'terser',
    terserOptions: {
      keep_fnames: true,
      keep_classnames: true,
      compress: {
        keep_fnames: true,
        keep_classnames: true,
        drop_console: true,
      },
    },
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      onwarn(warning, warn) {
        // Suppress sourcemap warnings from plugins that don't generate sourcemaps
        // This is expected for @tailwindcss/vite plugin which doesn't support sourcemaps yet
        if (
          warning.code === 'SOURCEMAP_ERROR' ||
          (warning.message &&
            (warning.message.includes('Sourcemap is likely to be incorrect') ||
              warning.message.includes('@tailwindcss/vite')))
        ) {
          return;
        }
        warn(warning);
      },
    },
  },
});
