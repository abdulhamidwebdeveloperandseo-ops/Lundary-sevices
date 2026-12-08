interface AbstractMarkProps {
  className?: string;
  variant?: 'dark' | 'light';
}

export function AbstractMark({ className = 'w-10 h-10', variant = 'dark' }: AbstractMarkProps) {
  const strokePrimary = variant === 'dark' ? '#0C1B2E' : '#FAF8F5';
  const accentStroke = '#0EA5A4';
  const champagneStroke = variant === 'dark' ? '#C2A87E' : '#D8C5A5';

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="12"
        stroke={champagneStroke}
        strokeWidth="1.25"
        strokeOpacity="0.55"
      />
      {/* Stylized abstract hanger hook and gentle textile wave */}
      <path
        d="M22 10.5C22 9.11929 23.1193 8 24.5 8C25.8807 8 27 9.11929 27 10.5C27 11.75 25.95 12.6 24.4 13.3L22 14.4"
        stroke={strokePrimary}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 14.4L10.5 22.8C9.8 23.3 10.15 24.4 11 24.4H33C33.85 24.4 34.2 23.3 33.5 22.8L22 14.4Z"
        stroke={strokePrimary}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Delicate turquoise water/steam arc */}
      <path
        d="M12.5 29.5C15.5 31.8 18.6 31.8 22 29.5C25.4 27.2 28.5 27.2 31.5 29.5"
        stroke={accentStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M15.5 34C17.8 35.4 20.1 35.4 22 34C23.9 32.6 26.2 32.6 28.5 34"
        stroke={champagneStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
