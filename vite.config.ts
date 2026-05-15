import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import compression from "vite-plugin-compression";

export default defineConfig({
  plugins: [
    react(),
    // Gzip for all text assets — Cloudflare Workers serves pre-compressed files automatically
    compression({ algorithm: "gzip", ext: ".gz" }),
    // Brotli is smaller and supported by all modern browsers
    compression({ algorithm: "brotliCompress", ext: ".br" }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Warn when any chunk exceeds 400KB — keeps us honest
    chunkSizeWarningLimit: 400,
    rollupOptions: {
      output: {
        manualChunks: {
          // React runtime in its own long-lived chunk — changes rarely, caches forever
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          // UI primitives separate from app code
          "vendor-ui": ["lucide-react", "@radix-ui/react-accordion", "@radix-ui/react-slot", "class-variance-authority", "clsx", "tailwind-merge"],
        },
      },
    },
  },
});
