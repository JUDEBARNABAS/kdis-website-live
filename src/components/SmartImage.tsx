import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  invertOnFallback?: boolean;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'school',
  invertOnFallback = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/15 via-surface-container to-secondary-fixed/20 text-primary p-4 text-center ${
          invertOnFallback ? 'bg-inverse-surface text-secondary-fixed' : ''
        } ${className}`}
      >
        <span className="material-symbols-outlined text-3xl opacity-80">{fallbackIcon}</span>
        {fallbackLabel && (
          <span className="text-xs font-semibold tracking-wider uppercase opacity-80 max-w-[20ch]">
            {fallbackLabel}
          </span>
        )}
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
};
