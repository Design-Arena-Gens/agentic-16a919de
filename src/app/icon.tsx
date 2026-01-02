import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64
};

export const contentType = "image/svg+xml";

export default function Icon() {
  return new ImageResponse(
    (
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gradient" x1="12" y1="8" x2="52" y2="56">
            <stop stopColor="#0062ff" />
            <stop offset="1" stopColor="#4d91ff" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="url(#gradient)" />
        <path
          d="M44.7 21.3c1.4 1.3 2.2 3.1 2.3 5.1 0 3.9-3 7.2-7.2 8.4l-4.5 1.2 1.2 4.5c1.2 4.2-0.7 8.5-4.6 10.4-1.4 0.7-3 0.9-4.5 0.7 3.9-1.1 6.3-5.1 5.2-9l-1.4-5.1-5.1 1.4c-3.9 1.1-7.9-1.3-9-5.2-0.3-1.5 0-3.1 0.7-4.5 1.9-3.9 6.2-5.8 10.4-4.6l4.5 1.2 1.2-4.5c1.2-4.2 4.5-7.2 8.4-7.2 2 0.1 3.8 0.9 5.1 2.3z"
          fill="#fff"
          opacity="0.85"
        />
      </svg>
    )
  );
}
