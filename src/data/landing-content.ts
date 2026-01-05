export const landingContent = {
  en: {
    nav: {
      brand: "Nester",
      tagline: "Find an apartment, make it a Home.",
      cta: "Get Started"
    },
    hero: {
      landlord: {
        title: "Own an apartment someone can make a Home?",
        subtitle: "List for free. Zero fees, forever.",
        cta: "List Your Property",
        tagline: "The Supply Door"
      },
      realtor: {
        title: "Good at finding apartments for people to make a Home?",
        subtitle: "Join the team. Stable salary, real impact.",
        cta: "See Open Roles",
        tagline: "The Ops Door"
      },
      renter: {
        title: "Finding an apartment just got easier.",
        subtitle: "Making it a Home just got fairer.",
        cta: "Get Early Access",
        tagline: "The Demand Door"
      }
    },
    footer: {
      about: "About",
      whoWeAre: "Who are we?",
      whatWeDo: "What are we trying to do?"
    }
  },
  he: {
    nav: {
      brand: "Nester",
      tagline: "למצוא דירה, לעשות ממנה בית",
      cta: "התחל כאן"
    },
    hero: {
      landlord: {
        title: "יש לכם דירה שמישהו יכול להפוך לבית?",
        subtitle: "פרסמו בחינם. ללא עמלות, לתמיד.",
        cta: "העלו את הנכס",
        tagline: "דלת הנכסים"
      },
      realtor: {
        title: "יודעים לחבר בין אנשים לבית שלהם?",
        subtitle: "הצטרפו לנבחרת. משכורת יציבה, השפעה אמיתית.",
        cta: "למשרות פתוחות",
        tagline: "דלת המקצוענים"
      },
      renter: {
        title: "למצוא דירה הולך להיות הרבה יותר קל.",
        subtitle: "להרגיש בבית הולך להיות הרבה יותר הוגן.",
        cta: "קבלו גישה מוקדמת",
        tagline: "דלת הדיירים"
      }
    },
    footer: {
      about: "אודות",
      whoWeAre: "מי אנחנו?",
      whatWeDo: "מה אנחנו מנסים לעשות?"
    }
  }
} as const;

export type Translation = typeof landingContent.en;
