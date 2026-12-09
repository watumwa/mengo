import { existsSync } from "node:fs";
import { join } from "node:path";
import manifest from "./heritage-photos.json";

export function heritagePhotoSources(file: string): string[] {
  const photo = manifest.find(item => item.file === file);
  if (!photo) return [];
  const local = "/images/heritage/" + photo.id + ".webp";
  const localJpg = "/images/heritage/" + photo.id + ".jpeg";
  const result: string[] = [];
  for (const path of [local, localJpg]) {
    if (existsSync(join(process.cwd(), "public", path.slice(1)))) result.push(path);
  }
  return [...result, photo.thumbnail, photo.original, "https://commons.wikimedia.org/wiki/Special:Redirect/file/" + encodeURIComponent(photo.file.replaceAll(" ", "_")) + "?width=1280"];
}
