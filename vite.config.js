import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "0.0.0.0", // Listen on all network interfaces
    port: 3000, // Use port 5173 (this was specified twice)
    open: true, // Opens the browser automatically
    allowedHosts: ["tokentalk.online"], // Allow requests from this host
    watch: {
      ignored: ['**/upload/**'] // Ignore upload directory to reduce file watchers
    }
  },
  optimizeDeps: {
    include: ["@metamask/sdk-react"], // Explicitly include @metamask/sdk-react for optimization
  },
});
