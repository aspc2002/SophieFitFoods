// Turns every photo in /photos into responsive WebP files in /public/images
// and records its size in src/content/image-manifest.json.
// To replace a picture: drop a new .jpg in /photos with the same name, then run `npm run images`.
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "photos";
const OUT = "public/images";
const WIDTHS = [480, 800, 1200, 1600];

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();
const manifest = {};

await Promise.all(
  files.map(async (file) => {
    const name = path.parse(file).name;
    const { data, info } = await sharp(path.join(SRC, file))
      .rotate()
      .toBuffer({ resolveWithObject: true });
    const widths = [...new Set([...WIDTHS.filter((w) => w < info.width), Math.min(info.width, 1600)])];
    await Promise.all(
      widths.map((w) =>
        sharp(data).resize({ width: w }).webp({ quality: 80 }).toFile(path.join(OUT, `${name}-${w}.webp`)),
      ),
    );
    manifest[name] = { width: info.width, height: info.height, widths };
  }),
);

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile("src/content/image-manifest.json", JSON.stringify(sorted, null, 2) + "\n");
console.log(`Prepared ${files.length} photos.`);
