// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  env: {
    schema: {
      API_URL: envField.string({
        context: "client",
        access: "public",
        default: "example"
      }),
      PORT: envField.number({
        context: "client",
        access: "public",
        optional: true
      }),
      API_SECRET: envField.string({
        context: "server",
        access: "secret"
      })
    }
  }
});
