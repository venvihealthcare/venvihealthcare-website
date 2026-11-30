import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const CSS = readFileSync(join(process.cwd(), "src/fonts.css"), "utf-8");

const faces = [...CSS.matchAll(/url\("([^"]+)"\)/g)].map((m) => m[1]);
const families = [
  ...new Set(
    [...CSS.matchAll(/font-family:\s*"([^"]+)"/g)].map((m) => m[1]),
  ),
];

describe("self-hosted fonts", () => {
  it("declares at least one face", () => {
    expect(faces.length).toBeGreaterThan(0);
    expect(families.length).toBeGreaterThan(0);
  });

  it("has the actual file for every url it points at", () => {
    for (const href of faces) {
      const path = join(process.cwd(), "public", href.replace(/^\//, ""));
      expect(existsSync(path), `missing font file for ${href}`).toBe(true);
    }
  });

  it("ships a licence beside every family", () => {
    for (const family of families) {
      const slug = family.replace(/\s+/g, "");
      const path = join(process.cwd(), "public/fonts", `${slug}-LICENSE.txt`);
      expect(existsSync(path), `no licence for ${family}`).toBe(true);
    }
  });

  it("covers every weight the style pack asks for", () => {
    for (const family of families) {
      const blocks = CSS.split("@font-face").filter((b) =>
        b.includes(`"${family}"`),
      );
      const covered = (weight: number) =>
        blocks.some((b) => {
          const m = b.match(/font-weight:\s*(\d+)(?:\s+(\d+))?\s*;/);
          if (!m) return false;
          const from = Number(m[1]);
          const to = m[2] ? Number(m[2]) : from;
          return weight >= from && weight <= to;
        });

      for (const weight of [300, 400, 500, 600, 700]) {
        expect(
          covered(weight),
          `${family} has no face for weight ${weight}`,
        ).toBe(true);
      }
    }
  });
});
