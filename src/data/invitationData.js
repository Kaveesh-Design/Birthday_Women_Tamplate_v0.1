/**
 * K&D Moments — Centralized Birthday Invitation Configuration
 * ---------------------------------------------------------
 * Replace any of the placeholder values below with your client's
 * real birthday details, photos, venue address, and music file.
 */

export const invitationData = {
  brandName: 'K&D Moments',

  // Intro Screen
  intro: {
    eyebrow: "You're Cordially Invited",
    title: 'A Little Magic Is Waiting Inside',
    subtitle: 'Tap the wax seal to unveil your birthday surprise...',
    buttonLabel: 'Open Your Invitation',
    cakeHint: 'Turn up your volume for the Happy Birthday melody',
  },

  // Celebrant Details
  celebrant: {
    name: 'Aria Elizabeth', // Replace with [BIRTHDAY NAME]
    shortName: 'Aria',
    age: 25, // Replace with [AGE]
    ageLabel: '25th',
    tagline: "You're Invited to Celebrate!",
    subtitle: 'An Evening of Candlelight, Champagne & Unforgettable Memories',
    portrait: '/images/hero-portrait.jpg',
    portraitAlt: 'Aria smiling in an ivory silk gown under warm candlelit bokeh',
  },

  // Event Date & Countdown Target (ISO 8601 with timezone offset)
  eventDateISO: '2027-01-30T19:00:00+05:30',
  displayDate: 'Saturday, January 30, 2027',
  displayTime: '7:00 PM Onwards',
  rsvpDeadline: 'January 18, 2027',

  // Event Venue & Details
  venue: {
    name: 'The Glasshouse Conservatory',
    addressLine1: '48 Rosewater Terrace, Garden District',
    addressLine2: 'Colombo 07, Sri Lanka',
    fullAddress: '48 Rosewater Terrace, Garden District, Colombo 07, Sri Lanka',
    parkingNote: 'Complimentary valet parking available at the East Courtyard.',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=The+Glasshouse+Conservatory+Colombo+07+Sri+Lanka',
  },

  dressCode: {
    title: 'Pink & White',
    description:
      'Sweet, dreamy, and celebratory — dress in light pink, blush, rose, or crisp white!',
  },

  // Special Birthday Message
  message: {
    eyebrow: 'A Note From The Heart',
    quote:
      'Another year, another beautiful chapter. Let’s celebrate the happiness, laughter and unforgettable memories together!',
    body: 'Surrounding ourselves with the people who make every season brighter is the greatest gift of all. Join us beneath the fairy lights for an intimate soirée filled with warm toasts, music, and sweet surprises.',
    signature: 'With all my love, Aria',
  },

  // Event Detail Cards
  details: [
    {
      id: 'date',
      icon: 'calendar',
      label: 'The Date',
      value: 'Saturday, Jan 30, 2027',
      subtext: 'Please arrive 15 minutes early',
    },
    {
      id: 'time',
      icon: 'clock',
      label: 'Starting Time',
      value: '7:00 PM Onwards',
      subtext: 'Champagne welcome & dinner at 8:00 PM',
    },
    {
      id: 'venue',
      icon: 'mapPin',
      label: 'The Venue',
      value: 'The Glasshouse Conservatory',
      subtext: '48 Rosewater Terrace, Colombo 07',
    },
    {
      id: 'dress',
      icon: 'sparkles',
      label: 'Outfit Vibes',
      value: 'Pink & White',
      subtext: 'Blush pink, rose & crisp white tones',
    },
  ],

  // Evening Highlights / Schedule
  timeline: [
    { time: '7:00 PM', title: 'Welcome Toast', detail: 'Champagne & acoustic prelude' },
    { time: '8:00 PM', title: 'Candlelit Dinner', detail: 'Curated seasonal tasting menu' },
    { time: '9:30 PM', title: 'Make A Wish', detail: 'Cake cutting & golden sparkles' },
    { time: '10:00 PM', title: 'Under The Lights', detail: 'Music, laughter & memories' },
  ],

  // Editorial Photo Gallery (replace with client photos inside /public/images/)
  gallery: [
    {
      id: 'g1',
      src: '/images/gallery-table.jpg',
      alt: 'Candlelit birthday dinner table with blush roses and champagne gold flatware',
      caption: 'Candlelit Evening Setting',
      aspect: 'wide',
    },
    {
      id: 'g2',
      src: '/images/gallery-floral.jpg',
      alt: 'Floral celebration arch with blush roses, ivory orchids, lavender and fairy lights',
      caption: 'Beneath The Garden Lights',
      aspect: 'tall',
    },
    {
      id: 'g3',
      src: '/images/gallery-champagne.jpg',
      alt: 'Crystal champagne coupe glasses with silk ribbon and lavender sprigs',
      caption: 'A Toast To Twenty-Five',
      aspect: 'square',
    },
    {
      id: 'g4',
      src: '/images/gallery-patisserie.jpg',
      alt: 'Blush and ivory macarons dusted with gold leaf on a marble pedestal',
      caption: 'Sweetest Little Moments',
      aspect: 'wide',
    },
  ],

  // Background Music (place your licensed MP3 at public/music/birthday-melody.mp3)
  music: {
    src: '/music/birthday-melody.mp3',
    title: 'Happy Birthday Song',
    artist: 'Celesta Music Box',
    volume: 0.35,
  },
}
