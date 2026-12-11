import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { enforceViewportBreakpoints } from "./breakpointGuard";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    enforceViewportBreakpoints(),
    react({
      include: "**/*.{ts,tsx}",
    }),
  ],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000", // Your Backend URL
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
