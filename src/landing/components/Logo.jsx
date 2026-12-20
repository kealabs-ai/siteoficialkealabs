import React from 'react';

// Marca Kealabs (símbolo + texto), igual ao protótipo
export default function Logo({ className = '' }) {
  return (
    <span className={`flex min-h-[44px] items-center gap-[9px] text-[21px] tracking-[-0.02em] text-kl-navy ${className}`}>
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="h-7 w-7">
        <rect x="3" y="4" width="4" height="24" rx="1.5" fill="#0A2540" />
        <path d="M8 18 L17 27" stroke="#FF7A1A" strokeWidth="4" strokeLinecap="round" />
        <rect x="13" y="13" width="3.5" height="7" rx="1" fill="#2459E0" />
        <rect x="18.5" y="9" width="3.5" height="11" rx="1" fill="#12B886" />
        <rect x="24" y="5" width="3.5" height="15" rx="1" fill="#12B886" />
      </svg>
      <span className="leading-none">
        <b className="font-extrabold">KEA</b>
        <span className="font-medium text-[#4A6480]">LABS</span>
      </span>
    </span>
  );
}
