/**
 * Presentation-only adaptation of the official client-supplied raster lockup.
 * Separate the dark-blue line work from the gold details without redrawing
 * the shield, royal emblem, globe or lettering. The source file stays intact.
 */
export function BrandColorFilter() {
  return (
    <svg className="bp-brand-filter-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        {/* The light masthead uses a conservative, display-only sharpening
            pass. Its unit-sum kernel preserves flat colours and the supplied
            off-white canvas; no details of the original artwork are redrawn. */}
        <filter id="mengo-brand-light-sharp" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feConvolveMatrix
            in="SourceGraphic"
            order="3"
            kernelMatrix="0 -0.18 0 -0.18 1.72 -0.18 0 -0.18 0"
            divisor="1"
            edgeMode="duplicate"
            preserveAlpha="true"
            result="sharp"
          />
          <feColorMatrix in="sharp" type="saturate" values="1.18" />
        </filter>
        <filter id="mengo-brand-on-navy" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="0 0 0 0 .98  0 0 0 0 .97  0 0 0 0 .95  -1.8 0 0 0 1.65"
            result="ivory"
          />
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="0 0 0 0 .91  0 0 0 0 .73  0 0 0 0 .32  5.5 0 -5.5 0 -.12"
            result="gold"
          />
          <feMerge>
            <feMergeNode in="ivory" />
            <feMergeNode in="gold" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
