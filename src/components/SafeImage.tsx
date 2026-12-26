import React, { useState } from 'react';
import { BatteryCharging } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Enerzonic Power Solutions',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF1EF] to-[#DCE1DE] text-[#43504B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BatteryCharging className="w-8 h-8 mb-2 text-[#0F6A4A]" aria-hidden="true" />
        <span className="text-sm font-medium">{fallbackTitle}</span>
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
};
