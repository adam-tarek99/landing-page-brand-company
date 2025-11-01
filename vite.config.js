import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["erinn-interregional-jared.ngrok-free.dev"],
    port: 3000,
  },
});
