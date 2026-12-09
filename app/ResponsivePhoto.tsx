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
  if (photo.fallbackSources?.length) return <ResilientPhoto sources={[photo.src, ...photo.fallbackSources]} alt={photo.alt} width={width} height={height} sizes={sizes} loading={loading} decoding="async" data-photo-fit={photo.fit ?? "cover"} style={{ objectPosition: photo.position, objectFit: photo.fit, ...style }} {...props} />;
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
