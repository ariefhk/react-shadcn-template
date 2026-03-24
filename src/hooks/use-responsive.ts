import { useEffect, useState } from 'react';

const RESPONSIVE_BREAKPOINT = {
  SMALL_MOBILE: 375,
  MOBILE: 390,
  TABLET: 768,
  TABLET_LANDSCAPE: 1024,
  LAPTOP: 1280,
  DESKTOP: 1920,
  MONITOR_2K: 2560,
  MONITOR_4K: 3840,
};

type TDeviceType =
  | 'small-mobile'
  | 'mobile'
  | 'tablet'
  | 'tablet-landscape'
  | 'laptop'
  | 'desktop'
  | 'monitor-2k'
  | 'monitor-4k';

function getDeviceType(width: number): TDeviceType {
  if (width < RESPONSIVE_BREAKPOINT.SMALL_MOBILE) return 'small-mobile';
  if (width < RESPONSIVE_BREAKPOINT.MOBILE) return 'small-mobile';
  if (width < RESPONSIVE_BREAKPOINT.TABLET) return 'mobile';
  if (width < RESPONSIVE_BREAKPOINT.TABLET_LANDSCAPE) return 'tablet';
  if (width < RESPONSIVE_BREAKPOINT.LAPTOP) return 'tablet-landscape';
  if (width < RESPONSIVE_BREAKPOINT.DESKTOP) return 'laptop';
  if (width < RESPONSIVE_BREAKPOINT.MONITOR_2K) return 'desktop';
  if (width < RESPONSIVE_BREAKPOINT.MONITOR_4K) return 'monitor-2k';
  return 'monitor-4k';
}

function isSmallMobile(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'small-mobile';
}

function isMobile(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'mobile';
}

function isAnyMobile(width?: number) {
  if (!width) return false;
  return (
    getDeviceType(width) === 'small-mobile' || getDeviceType(width) === 'mobile'
  );
}

function isTablet(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'tablet';
}

function isTabletLandscape(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'tablet-landscape';
}

function isAnyTablet(width?: number) {
  if (!width) return false;
  return (
    getDeviceType(width) === 'tablet' ||
    getDeviceType(width) === 'tablet-landscape'
  );
}

function isLaptop(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'laptop';
}

function isDesktop(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'desktop';
}

function isMonitor2k(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'monitor-2k';
}

function isMonitor4k(width?: number) {
  if (!width) return false;
  return getDeviceType(width) === 'monitor-4k';
}

function getDimensions(): { width: number; height: number } {
  if (typeof window === 'undefined') {
    return { width: 0, height: 0 };
  }
  return { width: window.innerWidth, height: window.innerHeight };
}

export function useResponsive() {
  const [dimensions, setDimensions] = useState(getDimensions);
  const { width, height } = dimensions;

  useEffect(() => {
    const handleResize = () => setDimensions(getDimensions());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    width,
    height,
    dimensions: { width, height },
    deviceType: getDeviceType(width) as TDeviceType,
    isSmallMobile: isSmallMobile(width),
    isMobile: isMobile(width),
    isAnyMobile: isAnyMobile(width),
    isTablet: isTablet(width),
    isTabletLandscape: isTabletLandscape(width),
    isAnyTablet: isAnyTablet(width),
    isLaptop: isLaptop(width),
    isDesktop: isDesktop(width),
    isMonitor2k: isMonitor2k(width),
    isMonitor4k: isMonitor4k(width),
  };
}
