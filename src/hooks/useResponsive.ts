'use client';

import { useMediaQuery } from '@mantine/hooks';

export function useResponsive() {
  const isMobile = useMediaQuery('(max-width: 576px)');
  const isTablet = useMediaQuery('(min-width: 577px) and (max-width: 992px)');
  const isDesktop = useMediaQuery('(min-width: 993px)');
  
  return {
    isMobile,
    isTablet,
    isDesktop,
    // Utility for conditional rendering
    screen: {
      mobile: isMobile,
      tablet: isTablet,
      desktop: isDesktop,
    },
    // Utility for responsive spacing
    spacing: {
      xs: isMobile ? 4 : 8,
      sm: isMobile ? 8 : 12,
      md: isMobile ? 12 : 16,
      lg: isMobile ? 16 : 24,
      xl: isMobile ? 24 : 32,
    }
  };
}
