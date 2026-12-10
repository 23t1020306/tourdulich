import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'HUE TRAVEL',
  fallbackIcon = 'account_balance',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-imperial-green text-light-on-primary-container p-4 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-royal-gold mb-1.5" style={{ fontSize: '28px' }} aria-hidden="true">
          {fallbackIcon}
        </span>
        <span className="font-display text-sm font-semibold text-warm-cream leading-tight line-clamp-2">
          {fallbackLabel}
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
    />
  );
}
