import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { designs, work } from "../lib/site"

const missing = (files: (string | undefined)[]) =>
  files.filter((f): f is string => !!f).filter((f) => !existsSync(path.join(__dirname, "..", "public", f)))

describe("images the pages point to", () => {
  it("has every project screenshot, light and dark", () => {
    expect(missing(work.flatMap((w) => [w.image, w.imageDark]))).toEqual([])
  })

  it("has every design image", () => {
    expect(missing(designs.map((d) => d.image))).toEqual([])
  })
})
