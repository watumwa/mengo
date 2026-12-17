import type { ChamberPhoto } from "./realPhotos";

export function PhotoCredit({ photo }: { photo: ChamberPhoto }) {
  if (!photo.credit) {
    if (!photo.sourceCredit) return null;
    return <span className="mc-photo-credit"> · <a href={photo.sourceCredit.href} target="_blank" rel="noopener noreferrer">{photo.sourceCredit.label}</a></span>;
  }
  return <span className="mc-photo-credit"> · <a href={photo.credit.source} target="_blank" rel="noopener noreferrer">{photo.credit.author}</a> · <a href={photo.credit.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.credit.license}</a> · cropped for display when applicable</span>;
}

