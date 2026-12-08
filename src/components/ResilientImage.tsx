import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F4EFE6] via-[#FAF8F5] to-[#E8DFD1] text-[#0C1B2E] p-6 text-center"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#0C1B2E]/5 border border-[#0C1B2E]/10 flex items-center justify-center text-[#0D8B8A]">
          <Sparkles className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-[#0C1B2E]/80 max-w-xs leading-relaxed">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
