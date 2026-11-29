import React from 'react';

interface ZLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function ZLogo({ variant = 'light', size = 'md', showTagline = false }: ZLogoProps) {
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 46 : 36;
  const textColor = variant === 'light' ? '#F3EDE0' : '#101D2B';
  const subColor = variant === 'light' ? '#9FB0C2' : '#5C5349';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Octagonal IC / PCB Substrate Frame */}
        <path
          d="M14 4H34L44 14V34L34 44H14L4 34V14L14 4Z"
          stroke="#A86C3B"
          strokeWidth="1.6"
          fill={variant === 'light' ? '#101D2B' : '#F3EDE0'}
        />
        {/* Corner Copper Vias */}
        <circle cx="15" cy="10" r="1.6" fill="#A86C3B" />
        <circle cx="33" cy="38" r="1.6" fill="#A86C3B" />
        {/* Precision PCB Trace Z Monogram */}
        <path
          d="M14 15H33L15 33H34"
          stroke={variant === 'light' ? '#F3EDE0' : '#101D2B'}
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Electric Cyan Signal Node */}
        <circle cx="33" cy="15" r="2.8" fill="#00A6C7" />
        <circle cx="15" cy="33" r="2.8" fill="#00A6C7" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-semibold tracking-[0.14em] uppercase"
          style={{ color: textColor, fontSize: size === 'sm' ? '13px' : '15px' }}
        >
          Z-ELECTRONICS
        </span>
        {showTagline && (
          <span
            className="text-[10px] tracking-[0.18em] uppercase mt-1"
            style={{ color: subColor }}
          >
            From Components To Creations.
          </span>
        )}
      </span>
    </span>
  );
}
