interface BrandLogoProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'sm', className = '' }: BrandLogoProps) {
  const isLarge = size === 'lg';

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={isLarge ? 'w-9 h-9 shrink-0' : 'w-7 h-7 shrink-0'}
      >
        {/* Top toasted bun */}
        <path
          d="M6 15.5C6 9.97715 11.3726 6 18 6C24.6274 6 30 9.97715 30 15.5C30 16.3284 29.3284 17 28.5 17H7.5C6.67157 17 6 16.3284 6 15.5Z"
          fill="#C88935"
        />
        {/* Sesame accents */}
        <ellipse cx="14" cy="11" rx="1.2" ry="0.7" fill="#FFF1D9" />
        <ellipse cx="18.5" cy="9.5" rx="1.2" ry="0.7" fill="#FFF1D9" />
        <ellipse cx="22.5" cy="11.5" rx="1.2" ry="0.7" fill="#FFF1D9" />
        {/* Melted cheese wave */}
        <path
          d="M5.5 19.5H30.5L26 22.5L21 19.5L16.5 22.5L11.5 19.5L5.5 19.5Z"
          fill="#E87924"
        />
        {/* Grilled patty */}
        <rect x="5" y="21.5" width="26" height="4.2" rx="2.1" fill="#59351F" />
        {/* Bottom toasted bun */}
        <path
          d="M6.5 27.5H29.5C29.5 29.9853 27.4853 31.5 24.5 31.5H11.5C8.51472 31.5 6.5 29.9853 6.5 27.5Z"
          fill="#C88935"
        />
      </svg>
      <span
        className={`font-display font-extrabold tracking-tight text-[#FFF1D9] ${
          isLarge ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
        }`}
      >
        COMEL<span className="text-[#E87924]">Â</span>NDIA
      </span>
    </span>
  );
}
