import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '42px',
          background: 'linear-gradient(135deg, #14b8a6 0%, #0f766e 55%, #0f4c5c 100%)'
        }}
      >
        <svg width="144" height="144" viewBox="0 0 36 36" fill="none">
          <path
            d="M8.5 11L16 18L8.5 25"
            stroke="#FFFFFF"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 20.5L21 24.5L28 13.5"
            stroke="#99f6e4"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
