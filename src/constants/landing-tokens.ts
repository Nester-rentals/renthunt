export const landingTokens = {
  colors: {
    coral: {
      dark: '#664944',
      light: '#E3ABA3',
      cream: '#F6E3D8',
    },
    teal: {
      dark: '#437C97',
      light: '#76B0C5',
    },
    slate: '#4C5154',
  },
  typography: {
    logo: {
      family: 'Playfair Display',
      weight: 800,
      size: '68px',
    },
    tagline: {
      family: 'Miriam Libre',
      weight: 400,
      size: '28px',
    },
    persona: {
      title: {
        family: 'Playfair Display',
        weight: 900,
        size: '27px',
      },
      subtitle: {
        family: 'Miriam Libre',
        weight: 400,
        size: '17px',
      },
    },
    button: {
      family: 'Inter',
      weight: 400,
      size: '17px',
    },
    footer: {
      heading: {
        family: 'Playfair Display',
        weight: 500,
        size: '36px',
      },
      link: {
        family: 'Miriam Libre',
        weight: 400,
        size: '17px',
      },
    },
  },
  gradients: {
    header: 'linear-gradient(98.07deg, rgba(118, 176, 197, 1) 5%, rgba(227, 171, 163, 0.89) 23%, rgba(246, 227, 216, 0.72) 53%, rgba(227, 171, 163, 1) 85%, rgba(67, 124, 151, 1) 95%)',
  },
  layout: {
    headerHeight: '178px',
  },
} as const;
