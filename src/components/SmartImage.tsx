import { Trophy } from 'lucide-react';
import { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-container/20 via-surface-container to-secondary-container/30 dark:from-midas-amber/20 dark:via-midas-elevated dark:to-midas-card text-primary dark:text-midas-amber ${className}`}
        role="img"
        aria-label={alt}
      >
        <Trophy className="w-6 h-6 opacity-80" />
        {fallbackLabel && (
          <span className="mt-1 px-2 text-center text-[11px] font-medium text-on-surface-variant dark:text-slate-300 truncate max-w-full">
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
