import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { rmSync } from "node:fs";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "omit-original-portrait",
      writeBundle({ dir }) {
        if (dir)
          for (const file of ["media/faith.jpg", "faith.jpg"])
            rmSync(resolve(dir, file), { force: true });
      },
    },
  ],
});
