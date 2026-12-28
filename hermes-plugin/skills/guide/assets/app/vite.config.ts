import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The app is served under its own address in Helpovi, so every file it loads is named relative to
// the page: keep `base` as it is. Tailwind builds the classes Helpovi's controls and the app use.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "dist", sourcemap: false },
});
