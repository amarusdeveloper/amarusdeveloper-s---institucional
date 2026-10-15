import React from 'react';

interface SwaliLogoProps {
  variant?: 'full' | 'symbol' | 'horizontal';
  className?: string;
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export const SwaliLogo: React.FC<SwaliLogoProps> = ({
  variant = 'full',
  className = '',
  theme = 'dark',
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 44 : 36;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const textColor = theme === 'light' ? 'text-[#211A2C]' : 'text-[#F7F3EB]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Geometric Symbol: Interlocking geometric polygons representing building, refactoring & structure */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform group-hover:scale-105 duration-200"
        aria-hidden="true"
      >
        {/* Outer structural rounded square */}
        <rect width="40" height="40" rx="9" fill="#29272E" stroke="#3D3A44" strokeWidth="1" />
        
        {/* Geometric S-shaped faceted glyph in brand Orange and Lavender */}
        <path
          d="M28 12H16C13.7909 12 12 13.7909 12 16V17C12 19.2091 13.7909 21 16 21H24C26.2091 21 28 22.7909 28 25V26C28 28.2091 26.2091 30 24 30H12"
          stroke="#FF6B35"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Lavender architectural accent node */}
        <circle cx="28" cy="12" r="2.5" fill="#B7A5FF" />
        <circle cx="12" cy="30" r="2.5" fill="#B7A5FF" />
      </svg>

      {/* Typographic Wordmark */}
      {variant !== 'symbol' && (
        <div className="flex flex-col">
          <span className={`font-extrabold tracking-tight font-display ${textSize} ${textColor} leading-none`}>
            SWALI
          </span>
          <span className="text-[10px] tracking-wider uppercase font-mono text-[#B7A5FF] opacity-90 mt-1">
            Tecnologia
          </span>
        </div>
      )}
    </div>
  );
};
