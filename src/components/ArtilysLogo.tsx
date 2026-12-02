import React from 'react';

interface ArtilysLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const ArtilysLogo: React.FC<ArtilysLogoProps> = ({
  variant = 'light',
  size = 'md',
  showWordmark = true,
}) => {
  const iconDim =
    size === 'lg' ? 'w-16 h-16' : size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize =
    size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-lg' : 'text-2xl';

  const primaryStroke = variant === 'dark' ? '#F37141' : '#C84B20';
  const secondaryStroke = variant === 'dark' ? '#FAF9F7' : '#2D251F';
  const wordSecond = variant === 'dark' ? 'text-[#FAF9F7]' : 'text-[#1B1815]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 80 80"
        className={`${iconDim} shrink-0`}
        fill="none"
        aria-hidden="true"
      >
        {/* Outer framing hands / circle */}
        <path
          d="M14 44 C12 28, 22 14, 38 12"
          stroke={secondaryStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M44 12 C58 14, 68 27, 67 42"
          stroke={primaryStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M66 46 C63 60, 50 69, 36 68"
          stroke={primaryStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M32 67 C20 64, 13 54, 14 44"
          stroke={secondaryStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Hand accents */}
        <path
          d="M27 17 C31 15, 35 16, 38 19"
          stroke={secondaryStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M42 63 C46 61, 51 60, 55 58"
          stroke={secondaryStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Central paintbrush-lily */}
        <path
          d="M40 18 C45 26, 46 36, 40 48 C34 36, 35 26, 40 18 Z"
          stroke={secondaryStroke}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M37 26 C40 24, 43 26, 43 30"
          stroke={primaryStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="40"
          y1="48"
          x2="40"
          y2="63"
          stroke={secondaryStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Lily petals & flowing artisan thread */}
        <path
          d="M35 42 C25 38, 20 31, 24 25 C29 29, 33 34, 36 40"
          stroke={primaryStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M45 42 C55 38, 60 31, 56 25 C51 29, 47 34, 44 40"
          stroke={primaryStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M22 45 C26 39, 32 42, 37 47 C43 42, 50 38, 56 44 C59 47, 56 52, 52 50"
          stroke={primaryStroke}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Leaves */}
        <path
          d="M40 56 C35 53, 31 54, 30 58 C34 59, 37 58, 40 56 Z"
          stroke={secondaryStroke}
          strokeWidth="1.8"
        />
        <path
          d="M40 56 C45 53, 49 54, 50 58 C46 59, 43 58, 40 56 Z"
          stroke={secondaryStroke}
          strokeWidth="1.8"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight leading-none ${textSize}`}
        >
          <span style={{ color: primaryStroke }}>Arti</span>
          <span className={wordSecond}>lys</span>
        </span>
      )}
    </span>
  );
};
