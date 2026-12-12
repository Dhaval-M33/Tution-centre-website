import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE } from '../data/siteContent';

interface BrandMarkProps {
  className?: string;
  tileBg?: string;
  glyphColor?: string;
  dotColor?: string;
}

export function BrandMark({
  className = 'w-9 h-9',
  tileBg = '#C8F26B',
  glyphColor = '#0F2A22',
  dotColor = '#0F2A22',
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill={tileBg} />
      <path
        d="M11 9.5h8.5a5 5 0 0 1 3.3 8.75A5.25 5.25 0 0 1 20 26.5H11V9.5Zm4.5 3.75v3.5h3.75a1.75 1.75 0 1 0 0-3.5H15.5Zm0 6.75v3.75h4.25a1.875 1.875 0 1 0 0-3.75H15.5Z"
        fill={glyphColor}
      />
      <circle cx="26.5" cy="10" r="2.5" fill={dotColor} />
    </svg>
  );
}

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ tone = 'light', size = 'md' }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-[#F4F2EC]' : 'text-[#0F2A22]';
  const markSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <BrandMark
        className={markSize}
        tileBg={tone === 'light' ? '#C8F26B' : '#0F2A22'}
        glyphColor={tone === 'light' ? '#0F2A22' : '#C8F26B'}
        dotColor={tone === 'light' ? '#0F2A22' : '#C8F26B'}
      />
      <span
        className={`font-display font-bold tracking-[-0.03em] leading-none ${textSize} ${textColor}`}
      >
        {SITE.businessName}
      </span>
    </span>
  );
}

interface BookingButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export function BookingButton({
  label = SITE.ctaLabel,
  size = 'md',
  fullWidth = false,
  className = '',
}: BookingButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm min-h-[40px]'
      : size === 'lg'
        ? 'px-7 py-4 text-base sm:text-lg min-h-[54px]'
        : 'px-6 py-3.5 text-base min-h-[48px]';

  return (
    <motion.a
      href={SITE.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#C8F26B] text-[#0F2A22] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#BCEB55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] transition-colors ${sizeClasses} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.25} aria-hidden="true" />
    </motion.a>
  );
}
