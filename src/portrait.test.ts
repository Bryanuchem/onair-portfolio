import { it, expect } from "vitest";
import sharp from "sharp";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

it.each(["public", "public/media"])(
  "converts a JPG in %s without changing the source",
  async (dir) => {
    const cwd = mkdtempSync(join(tmpdir(), "portrait-"));
    try {
      mkdirSync(join(cwd, dir), { recursive: true });
      const path = join(cwd, dir, "faith.jpg");
      await sharp({
        create: { width: 12, height: 20, channels: 3, background: "blue" },
      })
        .jpeg()
        .toFile(path);
      const original = readFileSync(path);
      execFileSync(process.execPath, [resolve("scripts/portrait.mjs")], {
        cwd,
      });
      expect(readFileSync(path)).toEqual(original);
      expect(
        await sharp(join(cwd, "public/media/faith.webp")).metadata(),
      ).toMatchObject({ format: "webp", width: 12, height: 20 });
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  },
);
