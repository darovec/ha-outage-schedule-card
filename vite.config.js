import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/outage-schedule-card.js",
      formats: ["es"],
      fileName: () => "outage-schedule-card.js",
    },
  },
});
