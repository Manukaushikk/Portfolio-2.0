import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

/** Serves api/contact.ts during `npm run dev`; in production Vercel runs it. */
export function contactApi(mode: string): Plugin {
  return {
    name: "contact-api",
    apply: "serve",
    configureServer(server) {
      const env = loadEnv(mode, server.config.root, "");
      // Set only real values: an empty one would hide a key added later, because Vite restarts in the same process.
      for (const key of ["RESEND_API_KEY", "CONTACT_FROM"]) if (env[key]) process.env[key] ??= env[key];

      server.middlewares.use("/api/contact", async (req, res, next) => {
        if (req.method !== "POST") {
          res.writeHead(405, { Allow: "POST" }).end();
          return;
        }
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const { POST } = await server.ssrLoadModule("/api/contact.ts");
          const response: Response = await POST(new Request(`http://${req.headers.host}/api/contact`, {
            method: "POST",
            headers: req.headers as Record<string, string>,
            body: Buffer.concat(chunks).toString(),
          }));
          res.writeHead(response.status, Object.fromEntries(response.headers)).end(await response.text());
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), contactApi(mode)],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/react/") || id.includes("/node_modules/react-dom/") || id.includes("/node_modules/scheduler/")) {
            return "react-vendor";
          }
          if (id.includes("/node_modules/@astryxdesign/")) return "astryx-vendor";
          if (id.includes("/node_modules/@stylexjs/")) return "stylex-vendor";
        },
      },
    },
  },
}));
