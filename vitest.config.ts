/**
 * Vitest setup: resolve the @/ alias and run every file under tests/.
 */

import path from "node:path"
import { defineConfig } from "vitest/config"

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname) } },
  test: { include: ["tests/**/*.test.ts"] },
})
