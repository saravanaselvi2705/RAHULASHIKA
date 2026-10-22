/**
 * WEDDING INVITATION CONFIGURATION
 * --------------------------------
 * Grape Brown & Off-White Royal Kerala Theme
 * All content, photos, dates, names, venue info, and audio tracks.
 */

export const weddingConfig = {
  // BRIDE DETAILS
  bride: {
    firstName: "Shivashika",
    fullName: "Shivashika",
    parents: "Mr. [Father Name] & Mrs. [Mother Name]",
    address: "Idukki Dist., Kerala",
    grandparents: "Granddaughter of [Grandparents Names]",
  },

  // GROOM DETAILS
  groom: {
    firstName: "Rahul",
    fullName: "Rahul",
    parents: "Mr. [Father Name] & Mrs. [Mother Name]",
    address: "Munnar, Kerala",
    grandparents: "Grandson of [Grandparents Names]",
  },

  // GENERAL CEREMONY INFO
  general: {
    weddingDate: "Monday, 8 February 2027",
    heroDateLine: "08 · 02 · 2027 — MUNNAR, KERALA",
    place: "Munnar, Kerala",
    targetCountdownDate: "2027-02-08T09:30:00+05:30",
    pageTitle: "Shivashika & Rahul – Royal Wedding Invitation",
  },

  // SECTION 1: HERO CONFIG
  hero: {
    eyebrow: "A CELEBRATION OF LOVE",
    coupleImage: "/images/couple.jpeg",
    proposalImage: "/images/og-preview.jpeg",
    bouquetImage: "/images/garland.jpeg",
    enableKenBurnsZoom: true,
  },

  // AUDIO BACKGROUND MUSIC CONFIG
  audio: {
    musicSrc: "/audio/wedding_music.mp3",
    desktopPrompt: "♫ PLAY MUSIC",
    mobilePrompt: "♫ PLAY MUSIC",
    playingText: "♫ MUSIC ON",
    pausedDesktopPrompt: "♫ RESUME MUSIC",
    pausedMobilePrompt: "♫ RESUME MUSIC",
  },

  // SECTION 2: COUNTDOWN
  countdown: {
    eyebrow: "COUNTING DOWN TO",
    title: "Counting every heartbeat",
    subtitle: "Until two souls unite as one forever",
    completedMessage: "Today is the Auspicious Day! 🙏",
  },

  // SECTION 3: WAX SEAL INVITATION KEEPSAKE
  waxSealCard: {
    badge: "Save the date",
    title: "A day written in the stars",
    subtitle: "Tap the royal seal to unveil our sacred invitation",
    blessingText: "With the divine grace of the Almighty & blessings of our elders",
    leadText: "We cordially invite you to join us in celebrating the holy wedding ceremony of",
    withDividerText: "WITH",
  },

  // SECTION 4: LOVE STORY / TWO PATHS
  loveStory: {
    eyebrow: "A celebration of love",
    title: "Two paths, one forever",
    quote: "As sacred rivers meet the eternal sea, two souls destined to meet now intertwine their lives in holy matrimony. Guided by cherished traditions, blessed by parents, and surrounded by the warmth of those we love most.",
    signatures: "Shivashika & Rahul",
  },

  // SECTION 5: TRADITION SPOTLIGHT (Photos in public)
  spotlight: {
    eyebrow: "Cherished in tradition",
    title: "Before forever begins",
    description: "Every sacred ritual and cherished moment, weaving memories that will illuminate a lifetime together.",
  },

  // SECTION 6: WEDDING FESTIVITIES (Sacred Muhurtham Only)
  celebrations: {
    heading: "Wedding Muhurtham",
    subheading: "The divine moment when two hearts become one forever",
    events: [
      {
        id: "wedding-ceremony",
        badge: "SACRED MUHURTHAM",
        title: "The Sacred Muhurtham",
        description: "The tying of the sacred knot (Thaali), sapthapadi steps around the holy fire, and divine wedding blessings.",
        date: "Monday, 8 February 2027",
        time: "9:30 AM – 10:30 AM onwards",
        venueName: "KDHP Club Munnar",
        venueAddress: "Munnar, Kerala",
        mapUrl: "https://maps.google.com/?q=Munnar,+Kerala",
        isHighlight: true, // Special gold-highlighted card
        calendarEvent: {
          title: "Wedding Muhurtham of Shivashika & Rahul",
          description: "Sacred Muhurtham ceremony of Shivashika and Rahul in Munnar, Kerala.",
          location: "KDHP Club, Munnar, Kerala",
          startDate: "2027-02-08T09:30:00+05:30",
          endDate: "2027-02-08T13:00:00+05:30",
        },
      },
    ],
  },

  // SECTION 7: VENUE & LOCATION
  venue: {
    eyebrow: "Celebration Venue",
    title: "KDHP Club",
    city: "Munnar, Kerala",
    address: "Munnar, Kerala 685612",
    mapQuery: "Munnar,+Kerala",
    googleMapsUrl: "https://maps.google.com/?q=Munnar,+Kerala",
  },

  // SECTION 8: BLESSINGS & FOOTER
  blessings: {
    buttonText: "✨ SHOWER BLESSINGS",
    toastTitle: "Divine Blessings Received",
    toastMessage: "Thank you for gracing Shivashika & Rahul with your warm love and prayers!",
    initialCount: 1248,
  },

  footer: {
    eyebrow: "WITH BEST COMPLIMENTS FROM",
    complimentsFrom: "Family, Friends & Well-Wishers",
    phoneNumber: "PH: +91 98765 43210",
    phoneTel: "+919876543210",
    quote: "Two souls bound by love, blessed by the divine, beginning their journey of a thousand smiles.",
  },

  // EXTRA FEATURES
  features: {
    showEnvelopeLoader: true,
    showFallingPetals: true,
  },
};

export default weddingConfig;
