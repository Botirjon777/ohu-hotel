// One-off: convert uploaded Ohu JPGs in public/images/hotel/general to .webp + -mobile.webp
import sharp from "sharp";
import fs from "fs/promises";
import path from "path";

const DIR = path.resolve(process.cwd(), "public/images/hotel/general");
const QUALITY = 80;

const files = (await fs.readdir(DIR)).filter((f) => f.toLowerCase().endsWith(".jpg"));

for (const file of files) {
  const base = path.basename(file, path.extname(file));
  const buf = await fs.readFile(path.join(DIR, file));
  const meta = await sharp(buf).metadata();

  await sharp(buf).webp({ quality: QUALITY }).toFile(path.join(DIR, `${base}.webp`));
  await sharp(buf)
    .resize({ width: Math.min(768, meta.width ?? 768) })
    .webp({ quality: QUALITY })
    .toFile(path.join(DIR, `${base}-mobile.webp`));

  console.log(`${file} -> ${base}.webp + ${base}-mobile.webp (${meta.width}x${meta.height})`);
}
