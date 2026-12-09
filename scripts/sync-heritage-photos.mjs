// Download licensed heritage photos into the project so browser requests do not depend on Commons.
import { mkdir, writeFile, readFile, rename } from "node:fs/promises";
import { join } from "node:path";
const photos = JSON.parse(await readFile(new URL("../app/kingdom/culture-tourism/heritage-photos.json", import.meta.url), "utf8"));
const dir = join(process.cwd(), "public", "images", "heritage");
await mkdir(dir, { recursive: true });
let errors = 0;
for (const photo of photos) {
  let saved = false;
  for (const url of [photo.thumbnail, photo.original]) {
    try {
      const response = await fetch(url, { headers: { "User-Agent": "MengoChamberHeritagePhotoSync/1.0 (https://github.com/watumwa/mengo)" }, signal: AbortSignal.timeout(30000) });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("image/jpeg")) throw new Error("HTTP " + response.status + " or unexpected content type");
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.length < 1024 || buffer[0] !== 255 || buffer[1] !== 216) throw new Error("Not a valid JPEG");
      const destination = join(dir, photo.id + ".jpeg");
      await writeFile(destination + ".tmp", buffer);
      await rename(destination + ".tmp", destination);
      console.log("Saved " + photo.id + " (" + Math.round(buffer.length / 1024) + " KB)");
      saved = true;
      break;
    } catch (error) { console.warn(photo.id + ": " + error.message); }
  }
  if (!saved) { errors++; console.error("Could not download " + photo.id); }
  await new Promise(resolve => setTimeout(resolve, 1000));
}
if (errors) { console.error(errors + " photo(s) could not be downloaded; rerun the command."); process.exitCode = 1; }
