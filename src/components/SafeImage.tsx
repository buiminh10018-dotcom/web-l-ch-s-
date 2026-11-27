import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSource?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackSource
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#14213D] text-[#F7F3EB] p-6 text-center border border-[#B48A3E]/40 ${className}`}
      >
        <ImageOff className="w-8 h-8 text-[#D4AF37] mb-2 opacity-80" />
        <p className="text-sm font-medium leading-snug">{alt}</p>
        {fallbackSource && (
          <p className="text-xs text-[#D4AF37]/80 mt-1">Nguồn lưu trữ: {fallbackSource}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
