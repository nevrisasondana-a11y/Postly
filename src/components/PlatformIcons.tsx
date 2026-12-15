import { Platform } from '../types';

export function PlatformIcon({
  platform,
  size = 19,
}: {
  platform: Platform;
  size?: number;
}) {
  if (platform === 'instagram') {
    return (
      <span
        className="inline-flex items-center justify-center rounded-[5.5px] shrink-0 shadow-xs"
        style={{
          width: size,
          height: size,
          background:
            'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
        }}
        title="Instagram"
        aria-label="Instagram"
      >
        <svg
          width={size * 0.68}
          height={size * 0.68}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </span>
    );
  }

  if (platform === 'tiktok') {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full bg-[#111111] shrink-0 shadow-xs"
        style={{ width: size, height: size }}
        title="TikTok"
        aria-label="TikTok"
      >
        <svg
          width={size * 0.62}
          height={size * 0.62}
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.18 8.18 0 0 0 4.76 1.52V6.89a4.85 4.85 0 0 1-1-.2z"
            fill="#ffffff"
          />
        </svg>
      </span>
    );
  }

  if (platform === 'linkedin') {
    return (
      <span
        className="inline-flex items-center justify-center rounded-[5px] bg-[#0A66C2] text-white font-bold shrink-0 shadow-xs"
        style={{ width: size, height: size, fontSize: size * 0.56 }}
        title="LinkedIn"
        aria-label="LinkedIn"
      >
        in
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center justify-center shrink-0 text-[#14171A]"
      style={{ width: size, height: size }}
      title="X"
      aria-label="X"
    >
      <svg
        width={size * 0.84}
        height={size * 0.84}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    </span>
  );
}
