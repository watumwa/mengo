import type { ChamberPhoto } from "./realPhotos";
import { ResponsivePhoto } from "./ResponsivePhoto";
import { PhotoCredit } from "./PhotoCredit";

export function DiscoveryVisual({photo, caption, portrait=false}:{photo:ChamberPhoto;caption?:string;portrait?:boolean}) {
  return <figure className={`mcd-visual${portrait ? " mcd-visual-portrait" : ""}`}>
    <ResponsivePhoto photo={photo} width={960} height={portrait ? 1120 : 640} loading="lazy" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw" />
    <figcaption>{caption ?? photo.alt}<PhotoCredit photo={photo}/></figcaption>
  </figure>;
}
