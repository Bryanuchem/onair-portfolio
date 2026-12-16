import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const input = ["public/media/faith.jpg", "public/faith.jpg"].find((file) =>
  existsSync(file),
);
const output = "public/media/faith.webp";
if (input) {
  const image = await sharp(input).rotate().webp({ quality: 90 }).toBuffer();
  await mkdir("public/media", { recursive: true });
  if (!existsSync(output) || !image.equals(await readFile(output)))
    await writeFile(output, image);
  console.log(input + " → " + output);
} else if (!existsSync(output)) {
  throw new Error("Add faith.jpg to public/media or public before starting.");
}
