import type { CSSProperties, ImgHTMLAttributes } from "react";
import type { ChamberPhoto } from "./realPhotos";
import { ResilientPhoto } from "./ResilientPhoto";

type ResponsivePhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  photo: ChamberPhoto;
  width: number;
  height: number;
  sizes?: string;
  style?: CSSProperties;
};

export function ResponsivePhoto({
  photo,
  width,
  height,
  sizes,
  style,
  loading = "lazy",
  ...props
}: ResponsivePhotoProps) {
  const commonsOriginal = photo.src.match(/^https:\/\/(?:upload|thumb)\.wikimedia\.org\/wikipedia\/commons\/thumb\/(.+)\/\d+px-[^/]+$/)?.[1];
  const sources = [...new Set([photo.src, ...(photo.fallbackSources ?? []), ...(commonsOriginal ? [`https://upload.wikimedia.org/wikipedia/commons/${commonsOriginal}`] : [])])];
  if (sources.length > 1 || photo.src.startsWith("https://")) return <ResilientPhoto sources={sources} alt={photo.alt} width={width} height={height} sizes={sizes} loading={loading} decoding="async" data-photo-fit={photo.fit ?? "cover"} style={{ objectPosition: photo.position, objectFit: photo.fit, ...style }} {...props} />;
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={loading}
      decoding="async"
      data-photo-fit={photo.fit ?? "cover"}
      style={{ objectPosition: photo.position, objectFit: photo.fit, ...style }}
      {...props}
    />
  );
}
