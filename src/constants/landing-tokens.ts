export const landingTokens = {
  colors: {
    text: {
      white: '#FFFFFF',
      slate: '#4C5154',
      tealPrimary: 'rgba(25, 97, 130, 0.84)',
    },
    teal: {
      dark: 'rgba(19, 103, 143, 0.8)',
      medium: 'rgba(56, 95, 140, 0.8)',
      light: 'rgba(118, 176, 197, 0.8)',
      pale: 'rgba(178, 211, 222, 0.62)',
      button: 'rgba(162, 225, 255, 0.76)',
      buttonBorder: 'rgba(118, 176, 197, 0.93)',
    },
    renter: {
      buttonBg: 'rgba(25, 97, 130, 0.84)',
      buttonBorder: '#FCF8F7',
      buttonText: '#FCF8F7',
    },
    shadow: {
      titleDark: 'rgba(23, 81, 108, 0.88)',
      subtitleLight: 'rgba(131, 200, 233, 0.85)',
      subtitleMedium: 'rgba(131, 200, 233, 0.88)',
      buttonInset: 'rgba(23, 81, 108, 0.88)',
    },
  },
  typography: {
    logo: {
      family: 'Playfair Display',
      weight: 800,
      size: {
        desktop: '4.25rem',
        mobile: '2.375rem',
      },
    },
    tagline: {
      family: 'Miriam Libre',
      weight: 400,
      size: {
        desktop: '1.75rem',
        mobile: '0.8125rem',
      },
    },
    persona: {
      title: {
        family: 'Playfair Display',
        weightBlack: 900,
        weightExtraBold: 800,
        size: '1.6875rem',
      },
      subtitle: {
        family: 'Miriam Libre',
        weightRegular: 400,
        weightMedium: 500,
        size: '1.0625rem',
      },
    },
    button: {
      family: 'Inter',
      weight: 400,
      size: '1.0625rem',
    },
    footer: {
      heading: {
        family: 'Playfair Display',
        weight: 500,
        size: '2.25rem',
      },
      link: {
        family: 'Miriam Libre',
        weight: 400,
        size: '1.0625rem',
      },
    },
  },
  spacing: {
    header: {
      paddingTop: '0.9375rem',
      paddingBottom: '0.9375rem',
      paddingLeft: '1.25rem',
      paddingRight: '3.125rem',
    },
    persona: {
      paddingTop: '5.625rem',
      paddingX: '0.625rem',
      contentPaddingY: '1.25rem', // Bottom padding mostly
      contentGap: '0.75rem',
      textGap: '0.25rem', // Tighter title-subtitle gap
      textPaddingX: '11.25rem',
      renterPaddingTop: '0.75rem',
      renterPaddingBottom: '1.875rem',
      renterTextPadding: '1.25rem',
    },
    button: {
      paddingX: '1.25rem',
      paddingY: '0.625rem',
      borderRadius: '0.625rem',
    },
    footer: {
      paddingTop: '1.875rem',
      paddingBottom: '2.5rem',
      paddingLeft: '4.375rem',
      gap: '1.25rem',
    },
    languageToggle: {
      gap: '0.9375rem',
      dividerHeight: '2.8125rem',
    },
  },
  gradients: {
    header: 'linear-gradient(98.07deg, rgba(56, 95, 140, 0.8) 5.04%, rgba(118, 176, 197, 0.8) 22.95%, rgba(178, 211, 222, 0.62) 36.54%, rgba(255, 255, 255, 0.39) 63.52%, rgba(19, 103, 143, 0.8) 92.54%)',
  },
  layout: {
    headerHeight: {
      desktop: '11.125rem',
      mobile: '7.375rem',
    },
  },
} as const;
