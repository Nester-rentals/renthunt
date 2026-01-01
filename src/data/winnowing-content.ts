export const winnowingContent = {
  en: {
    landlord: {
      title: "The Eligibility Check",
      subtitle: "See if your property qualifies for our Free Full-Service Pilot.",
      steps: {
        location: {
          question: "Where is your property located?",
          placeholder: "Enter city or neighborhood",
          helper: "We are currently launching in select areas."
        },
        details: {
          question: "Property Details",
          bedrooms: "Bedrooms",
          bathrooms: "Bathrooms",
          size: "Size (sqm)"
        },
        status: {
          question: "What is the current status?",
          options: [
            { label: "Vacant / Ready now", value: "vacant" },
            { label: "Tenanted (Lease ending soon)", value: "ending_soon" },
            { label: "Under renovation", value: "renovation" }
          ]
        },
        success: {
          title: "Property Qualified",
          message: "Your property matches our pilot criteria. Unlock full-service management for 0% fees.",
          cta: "Apply for Pilot"
        }
      }
    },
    realtor: {
      title: "Professional Assessment",
      subtitle: "Check your fit for the Nester Founding Team.",
      steps: {
        experience: {
          question: "Years of Experience",
          helper: "We value deep market knowledge."
        },
        volume: {
          question: "Deal Volume (Last 12 months)",
          options: [
            { label: "0-5 deals", value: "low" },
            { label: "5-15 deals", value: "mid" },
            { label: "15+ deals", value: "high" }
          ]
        },
        mindset: {
          question: "What drives you?",
          options: [
            { label: "Closing the deal (Sales)", value: "sales" },
            { label: "Finding the perfect match (Service)", value: "service" }
          ]
        },
        success: {
          title: "Profile Match",
          message: "You fit the profile we're looking for. Secure your interview slot.",
          cta: "Submit Application"
        }
      }
    },
    renter: {
      title: "The Launchpad",
      subtitle: "Don't waste time on launch day. Build your Match Profile now.",
      steps: {
        email: {
          question: "Join the Queue",
          placeholder: "Enter your email",
          helper: "We'll notify you when supply unlocks."
        },
        success: {
          title: "You're on the list",
          message: "Position secured. We'll match you as soon as we go live.",
          cta: "Share"
        }
      }
    }
  },
  he: {
    landlord: {
      title: "בדיקת זכאות",
      subtitle: "בדקו אם הנכס שלכם מתאים לתוכנית הפיילוט (ניהול מלא בחינם).",
      steps: {
        location: {
          question: "איפה הנכס ממוקם?",
          placeholder: "הכנס עיר או שכונה",
          helper: "אנחנו משיקים באזורים נבחרים כרגע."
        },
        details: {
          question: "פרטי הנכס",
          bedrooms: "חדרים",
          bathrooms: "מקלחות",
          size: "גודל (מ״ר)"
        },
        status: {
          question: "מה סטטוס הנכס כרגע?",
          options: [
            { label: "ריק / מוכן לכניסה", value: "vacant" },
            { label: "מושכר (חוזה מסתיים בקרוב)", value: "ending_soon" },
            { label: "בשיפוצים", value: "renovation" }
          ]
        },
        success: {
          title: "הנכס נמצא מתאים",
          message: "הנכס שלך עומד בקריטריונים. פתחו גישה לניהול מלא ב-0% עמלה.",
          cta: "הגש מועמדות לפיילוט"
        }
      }
    },
    realtor: {
      title: "התאמה מקצועית",
      subtitle: "בדקו התאמה להצטרפות לנבחרת המייסדת של Nester.",
      steps: {
        experience: {
          question: "שנות ניסיון",
          helper: "אנחנו מעריכים היכרות עמוקה עם השוק."
        },
        volume: {
          question: "היקף עסקאות (12 חודשים אחרונים)",
          options: [
            { label: "0-5 עסקאות", value: "low" },
            { label: "5-15 עסקאות", value: "mid" },
            { label: "15+ עסקאות", value: "high" }
          ]
        },
        mindset: {
          question: "מה מניע אותך?",
          options: [
            { label: "לסגור את העסקה (מכירות)", value: "sales" },
            { label: "למצוא את ההתאמה המושלמת (שירות)", value: "service" }
          ]
        },
        success: {
          title: "נמצאה התאמה",
          message: "הפרופיל שלך מתאים למה שאנחנו מחפשים. שריין ראיון עכשיו.",
          cta: "הגש מועמדות"
        }
      }
    },
    renter: {
      title: "רשימת ההמתנה",
      subtitle: "אל תבזבזו זמן ביום ההשקה. בנו את פרופיל ההתאמה עכשיו.",
      steps: {
        email: {
          question: "הצטרפו לתור",
          placeholder: "הכנס אימייל",
          helper: "נודיע לך כשנפתח את המאגר."
        },
        success: {
          title: "אתם ברשימה",
          message: "המקום משוריין. נבצע התאמה ברגע שנעלה לאוויר.",
          cta: "שתף"
        }
      }
    }
  }
} as const;
