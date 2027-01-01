/**
 * Asset tests: every image and the CV that content points at must exist under public/.
 */

import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { degree, person, work, designs } from "../content"

/** Paths from content that are not on disk under public/. */
const missing = (files: (string | undefined)[]) =>
  files.filter((f): f is string => !!f).filter((f) => !existsSync(path.join(__dirname, "..", "public", f)))

describe("images the pages point to", () => {
  it("has every project screenshot, light and dark", () => {
    expect(missing(work.flatMap((w) => [w.image, w.imageDark]))).toEqual([])
  })

  it("has every design image", () => {
    expect(missing(designs.map((d) => d.image))).toEqual([])
  })

  it("keeps the downloadable CV at the public URL", () => {
    expect(existsSync(path.join(__dirname, "..", "public", person.cv))).toBe(true)
  })

  it("shows the degree years without expected or a GPA", () => {
    expect(degree.dates).toBe("2022 – 2027")
    expect(degree.dates.toLowerCase()).not.toContain("expected")
    expect(JSON.stringify(degree).toLowerCase()).not.toContain("gpa")
  })
})
