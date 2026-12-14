// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv, type ConfigEnv } from "vite";

const config = defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});

export default (env: ConfigEnv) => {
  if (env.command === "serve") {
    const contactVariables = ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "RESEND_FROM_EMAIL"];
    const localEnv = loadEnv(env.mode, process.cwd(), contactVariables);
    for (const name of contactVariables) {
      const value = localEnv[name];
      if (value) process.env[name] ??= value;
    }
  }

  return config(env);
};
