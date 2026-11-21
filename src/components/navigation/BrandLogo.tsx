import React from 'react';
import { useBranding } from '../../context/BrandingContext';

interface BrandLogoProps {
  isMaster: boolean;
  variant?: 'topbar' | 'drawer';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  isMaster,
  variant = 'topbar',
}) => {
  const { branding } = useBranding();
  const logoSrc = isMaster
    ? '/justi-logo.svg'
    : branding.logoUrl || '/justi-logo.svg';
  const title = isMaster
    ? 'JustiMobile Master'
    : branding.companyName || 'JustiMobile POS';

  const imgClass =
    variant === 'drawer'
      ? 'h-8 w-8 object-contain drop-shadow'
      : 'h-7 w-7 object-contain drop-shadow-sm';

  const textClass =
    variant === 'drawer'
      ? 'text-lg font-black tracking-tight flex items-center gap-1.5'
      : 'font-extrabold text-sm sm:text-base tracking-tight text-white drop-shadow-sm flex items-center gap-1.5';

  const badgeClass =
    variant === 'drawer'
      ? 'rounded bg-amber-400 text-slate-900 text-[9px] font-black px-1.5 py-0.5 tracking-wider uppercase shadow-xs'
      : 'hidden xl:inline-block rounded bg-amber-400 text-slate-900 text-[9px] font-black px-1.5 py-0.5 tracking-wider uppercase shadow-xs';

  return (
    <>
      <img src={logoSrc} alt={title} className={imgClass} />
      <span className={textClass}>
        <span>{title}</span>
        {isMaster && <span className={badgeClass}>SaaS</span>}
      </span>
    </>
  );
};
