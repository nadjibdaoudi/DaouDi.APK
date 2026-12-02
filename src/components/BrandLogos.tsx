import React from 'react';
import { DAOUDI_CONFIG } from '../config/appsConfig';

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Official DaouDi brand mark.
 * Automatically switches to a provided image path if configured in DAOUDI_CONFIG.brand.logoUrl.
 */
export const DaouDiBrandMark: React.FC<LogoProps> = ({ className = '', size = 32 }) => {
  if (DAOUDI_CONFIG.brand.logoUrl) {
    return (
      <img
        src={DAOUDI_CONFIG.brand.logoUrl}
        alt="DaouDi logo"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className={`rounded-lg object-contain shrink-0 ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="40" height="40" rx="10" fill="#13141A" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="9.25"
        stroke="url(#daoudiBorder)"
        strokeWidth="1.5"
      />
      <path
        d="M12.5 11.5H19.5C24.7467 11.5 29 15.3056 29 20C29 24.6944 24.7467 28.5 19.5 28.5H12.5V11.5Z"
        stroke="#F4F4F6"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M17.5 15.8L23.5 20L17.5 24.2V15.8Z" fill="#DC2626" />
      <defs>
        <linearGradient id="daoudiBorder" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DC2626" stopOpacity="0.65" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.12" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const DaouDiMobileIcon: React.FC<LogoProps> = ({ className = '', size = 56 }) => {
  if (DAOUDI_CONFIG.apps.mobile.logoUrl) {
    return (
      <img
        src={DAOUDI_CONFIG.apps.mobile.logoUrl}
        alt="DaouDi Mobile icon"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className={`rounded-2xl object-contain shrink-0 ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="16" fill="url(#mobGrad)" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
      <path
        d="M20 19H31C39.2843 19 46 24.8203 46 32C46 39.1797 39.2843 45 31 45H20V19Z"
        stroke="#FAFAFA"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M27.5 25.5L37 32L27.5 38.5V25.5Z" fill="#EF4444" />
      <defs>
        <linearGradient id="mobGrad" x1="6" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1B1C24" />
          <stop offset="1" stopColor="#0C0C10" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const DaouDiTvIcon: React.FC<LogoProps> = ({ className = '', size = 56 }) => {
  if (DAOUDI_CONFIG.apps.tv.logoUrl) {
    return (
      <img
        src={DAOUDI_CONFIG.apps.tv.logoUrl}
        alt="DaouDi_TV icon"
        width={size}
        height={size}
        referrerPolicy="no-referrer"
        className={`rounded-2xl object-contain shrink-0 ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="16" fill="url(#tvGrad)" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" stroke="rgba(220,38,38,0.35)" strokeWidth="1.5" />
      <rect x="13" y="17" width="38" height="24" rx="4" stroke="#F4F4F6" strokeWidth="2.8" />
      <path d="M28 24.2L37 29L28 33.8V24.2Z" fill="#EF4444" />
      <path d="M23 46.5H41" stroke="#A1A1AA" strokeWidth="2.8" strokeLinecap="round" />
      <defs>
        <linearGradient id="tvGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D1216" />
          <stop offset="1" stopColor="#0B0B0F" />
        </linearGradient>
      </defs>
    </svg>
  );
};
