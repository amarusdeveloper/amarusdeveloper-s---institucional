import React from 'react';

interface SwaliLogoProps {
  variant?: 'full' | 'symbol' | 'compact';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SwaliLogo: React.FC<SwaliLogoProps> = ({
  variant = 'compact',
  className = '',
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 42 : 34;
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="swaliBg" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#17284B" />
            <stop offset="100%" stopColor="#080D1B" />
          </linearGradient>
          <linearGradient id="swaliStroke" x1="11" y1="10" x2="29" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF7628" />
            <stop offset="55%" stopColor="#FF9152" />
            <stop offset="100%" stopColor="#245BFF" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill="url(#swaliBg)"
          stroke="rgba(243,245,248,0.14)"
          strokeWidth="1"
        />
        <path
          d="M27.5 12H16C13.7909 12 12 13.7909 12 16V16.5C12 18.7091 13.7909 20.5 16 20.5H24C26.2091 20.5 28 22.2909 28 24.5V25C28 27.2091 26.2091 29 24 29H12.5"
          stroke="url(#swaliStroke)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27.5" cy="12" r="2.2" fill="#FF7628" />
        <circle cx="12.5" cy="29" r="2.2" fill="#245BFF" />
      </svg>

      {variant !== 'symbol' && (
        <span className={`font-display font-extrabold tracking-tight text-[#F3F5F8] leading-none ${textSize}`}>
          SWALI
        </span>
      )}
    </span>
  );
};
