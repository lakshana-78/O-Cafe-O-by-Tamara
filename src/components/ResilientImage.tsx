import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  caption?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  caption,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E5E0D7] to-[#D8D2C7] text-[#2B2A28] p-6 text-center ${className}`}
      >
        <Utensils className="w-6 h-6 text-[#9A7B4F] mb-3" strokeWidth={1.5} />
        <p className="font-serif text-lg font-medium text-[#141413]">
          {caption || 'O Café — O by Tamara, Coimbatore'}
        </p>
        <p className="text-xs text-[#6B6965] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
