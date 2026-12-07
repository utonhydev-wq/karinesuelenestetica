import { useState } from 'react';
import { CLINIC_INFO } from '../data/clinic';

interface ClinicLogoProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function ClinicLogo({ size = 'sm', className = '' }: ClinicLogoProps) {
  const [hasError, setHasError] = useState(false);

  const dimensions =
    size === 'lg'
      ? 'w-28 h-28 sm:w-32 sm:h-32'
      : 'w-10 h-10';

  return (
    <div
      className={`relative aspect-square rounded-full overflow-hidden bg-white border border-[#8B5E47]/25 shadow-[0_6px_20px_-6px_rgba(35,30,27,0.12)] shrink-0 flex items-center justify-center ${dimensions} ${className}`}
    >
      {!hasError ? (
        <img
          src={CLINIC_INFO.logoUrl}
          alt={CLINIC_INFO.name}
          referrerPolicy="no-referrer"
          loading={size === 'lg' ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover rounded-full"
        />
      ) : (
        <span
          className={`font-serif font-semibold tracking-tight text-[#8B5E47] select-none ${
            size === 'lg' ? 'text-3xl' : 'text-sm'
          }`}
        >
          KS
        </span>
      )}
    </div>
  );
}
