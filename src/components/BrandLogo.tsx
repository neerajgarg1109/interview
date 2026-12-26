import React from 'react';

export function BrandLogo({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="tir-brand-grad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="55%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#0f4c5c" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="9" fill="url(#tir-brand-grad)" />
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="8.25" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
      <path
        d="M9.5 11.5L16.5 18L9.5 24.5"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 20.5L21 24L27.5 14"
        stroke="#99f6e4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
