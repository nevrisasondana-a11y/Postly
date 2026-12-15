import { useEffect, useState } from 'react';

const RAW_LOGO_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-15_at_09.50.30_4001dc4e.jpeg';

/**
 * Loads the exact Image 1 brand asset directly, strips its solid black background
 * on an offscreen canvas using color un-premultiplication so anti-aliased pink
 * edges stay crisp without dark halos, crops tightly with padding, and renders
 * it as a transparent-background <img> with thick white sticker contour shadows.
 */
export function PostlyLogo({ className = '' }: { className?: string }) {
  const [processedSrc, setProcessedSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = RAW_LOGO_SRC;

    img.onload = () => {
      if (!active) return;
      try {
        const srcCanvas = document.createElement('canvas');
        srcCanvas.width = img.naturalWidth;
        srcCanvas.height = img.naturalHeight;
        const srcCtx = srcCanvas.getContext('2d');
        if (!srcCtx) return;

        srcCtx.drawImage(img, 0, 0);
        const imageData = srcCtx.getImageData(0, 0, srcCanvas.width, srcCanvas.height);
        const { data, width, height } = imageData;

        let minX = width;
        let minY = height;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < height; y++) {
          for (let x = 0; x < width; x++) {
            const idx = (y * width + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            const maxChannel = Math.max(r, g, b);

            if (maxChannel <= 16) {
              data[idx + 3] = 0;
            } else {
              // Smooth alpha ramp for anti-aliased edges against pure black
              const alpha = Math.min(1, (maxChannel - 16) / 185);
              // Un-premultiply RGB against black background so edge pixels stay vibrant pink
              data[idx] = Math.min(255, Math.round(r / alpha));
              data[idx + 1] = Math.min(255, Math.round(g / alpha));
              data[idx + 2] = Math.min(255, Math.round(b / alpha));
              data[idx + 3] = Math.round(alpha * 255);

              if (alpha > 0.08) {
                if (x < minX) minX = x;
                if (y < minY) minY = y;
                if (x > maxX) maxX = x;
                if (y > maxY) maxY = y;
              }
            }
          }
        }

        srcCtx.putImageData(imageData, 0, 0);

        if (maxX <= minX || maxY <= minY) return;

        // Generous transparent padding so multi-pass white drop-shadow sticker contour never clips
        const pad = 20;
        const cropW = maxX - minX + 1 + pad * 2;
        const cropH = maxY - minY + 1 + pad * 2;

        const outCanvas = document.createElement('canvas');
        outCanvas.width = cropW;
        outCanvas.height = cropH;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) return;

        outCtx.drawImage(
          srcCanvas,
          minX,
          minY,
          maxX - minX + 1,
          maxY - minY + 1,
          pad,
          pad,
          maxX - minX + 1,
          maxY - minY + 1
        );

        const dataUrl = outCanvas.toDataURL('image/png');
        if (active) {
          setProcessedSrc(dataUrl);
        }
      } catch {
        // Fallback leaves processedSrc null if canvas security blocks pixel read
      }
    };

    return () => {
      active = false;
    };
  }, []);

  if (!processedSrc) {
    return (
      <div
        className={`h-[54px] w-[144px] flex items-center select-none ${className}`}
        aria-label="POSTLY — Think It, Plan It, Post It"
      />
    );
  }

  return (
    <img
      src={processedSrc}
      alt="POSTLY — Think It, Plan It, Post It"
      draggable={false}
      className={`postly-logo-sticker block h-[58px] w-auto object-contain select-none pointer-events-none ${className}`}
    />
  );
}
