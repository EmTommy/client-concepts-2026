import React, { useState } from 'react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackTheme?: 'greendream' | 'chapeau' | 'bluestar';
  fallbackRender?: React.ReactNode;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  fallbackTheme = 'chapeau',
  fallbackRender,
}) => {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    if (fallbackRender) {
      return <div className={`relative overflow-hidden ${className}`}>{fallbackRender}</div>;
    }

    const themeClasses =
      fallbackTheme === 'greendream'
        ? 'bg-gradient-to-br from-[#1E3D2F] via-[#2A533F] to-[#3A2E25] text-[#FAF7F0]'
        : fallbackTheme === 'bluestar'
          ? 'bg-gradient-to-br from-[#0B2545] via-[#133B6E] to-[#1F5FBF] text-white'
          : 'bg-gradient-to-br from-[#0E0F12] via-[#1B1E24] to-[#272B33] text-[#F4F1EA]';

    return (
      <div
        className={`relative overflow-hidden flex flex-col justify-between p-5 ${themeClasses} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between opacity-70 text-xs font-mono-code">
          <span>{fallbackSubtitle || 'Verified Portfolio Media'}</span>
          <span>HD</span>
        </div>
        <div className="my-auto py-3">
          <p className="font-semibold text-base leading-snug tracking-tight">
            {fallbackTitle || alt}
          </p>
        </div>
        <div className="text-[11px] opacity-65 truncate">{alt}</div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
