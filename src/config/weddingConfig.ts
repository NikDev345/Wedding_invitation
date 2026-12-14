export interface DayEventItem {
  name: string
  time?: string
  dress?: string
}

export interface DaySchedule {
  id: string
  dayNumber: string
  monthYear: string
  weekday: string
  cardImage: string
  featuredPhoto: string
  photos: string[]
  dressTheme: {
    label: string
    primaryHex: string
    secondaryHex: string
  }
  events: DayEventItem[]
}

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  category: 'Temple Portraits' | 'Sacred Rituals' | 'Family & Joy'
  caption: string
  aspect: 'portrait' | 'landscape'
}

export const weddingConfig = {
  blessingInvocation: '॥ श्री गणेशाय नमः ॥',
  almightyLine: 'With the blessings of the Almighty',
  familiesLine: 'Together with their families',
  bride: {
    name: 'Akshata',
    parents: 'Daughter of Shri. Shankar Bakale & Smt. Keshari Bakale',
  },
  groom: {
    name: 'Vivek',
    parents: 'Son of Shri. Ravi Rangarej & Smt. Shobha Rangarej',
  },
  inviteLine: 'Joyfully invite you to celebrate their wedding',
  dateDisplay: 'Monday, 28 December 2026',
  timeDisplay: 'Muhurat · 8:20 AM & 12:24 PM',
  isoDateTime: '2026-12-28T08:20:00+05:30',
  venue: {
    name: 'Shri Charantimath Kalyan Mantap',
    address: 'APMC Yard, Navanagar, Bagalkot, Karnataka – 587103',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Shri+Charantimath+Kalyan+Mantap+APMC+Yard+Navanagar+Bagalkot+Karnataka+587103',
  },
  scheduleDays: [
    {
      id: 'dec-24',
      dayNumber: '24',
      monthYear: 'December 2026',
      weekday: 'Thursday',
      cardImage: '/images/cards/day-24.jpg',
      featuredPhoto: '/images/gallery/photo-10.jpg',
      photos: [
        '/images/gallery/photo-10.jpg',
        '/images/gallery/photo-01.jpg',
        '/images/gallery/photo-04.jpg',
      ],
      dressTheme: {
        label: 'Crimson',
        primaryHex: '#A61B2B',
        secondaryHex: '#6F0F1B',
      },
      events: [
        { name: 'Lakshmi Pooja' },
        { name: 'Halagamba Pooja' },
        { name: 'Jati Pooja' },
        { name: 'Ganpati Pooja' },
        { name: 'Bangle Ceremony', dress: 'Crimson' },
      ],
    },
    {
      id: 'dec-25',
      dayNumber: '25',
      monthYear: 'December 2026',
      weekday: 'Friday',
      cardImage: '/images/cards/day-25.jpg',
      featuredPhoto: '/images/gallery/photo-08.jpg',
      photos: [
        '/images/gallery/photo-08.jpg',
        '/images/gallery/photo-09.jpg',
        '/images/gallery/photo-13.jpg',
      ],
      dressTheme: {
        label: 'Emerald',
        primaryHex: '#1F5E3B',
        secondaryHex: '#123D25',
      },
      events: [{ name: 'Gundal Pooja', dress: 'Emerald' }],
    },
    {
      id: 'dec-26',
      dayNumber: '26',
      monthYear: 'December 2026',
      weekday: 'Saturday',
      cardImage: '/images/cards/day-26.jpg',
      featuredPhoto: '/images/gallery/photo-15.jpg',
      photos: [
        '/images/gallery/photo-15.jpg',
        '/images/gallery/photo-16.jpg',
        '/images/gallery/photo-20.jpg',
      ],
      dressTheme: {
        label: 'Rose & Midnight',
        primaryHex: '#B83B6E',
        secondaryHex: '#2E3B4E',
      },
      events: [
        { name: 'Mehendi Ceremony', dress: 'Rose' },
        { name: "Groom's Party", dress: 'Midnight' },
      ],
    },
    {
      id: 'dec-27',
      dayNumber: '27',
      monthYear: 'December 2026',
      weekday: 'Sunday',
      cardImage: '/images/cards/day-27.jpg',
      featuredPhoto: '/images/gallery/photo-19.jpg',
      photos: [
        '/images/gallery/photo-19.jpg',
        '/images/gallery/photo-05.jpg',
        '/images/gallery/photo-06.jpg',
      ],
      dressTheme: {
        label: 'Turmeric Yellow',
        primaryHex: '#E5A922',
        secondaryHex: '#C27D0E',
      },
      events: [
        {
          name: 'Haldi Ceremony and Suragi Pani',
          time: '12:00 PM',
          dress: 'Turmeric Yellow',
        },
        { name: 'Procession (Baraat)', time: 'Night' },
        { name: 'Musical Night' },
        { name: 'Haldi Ceremony' },
        { name: 'Gundal Pooja' },
      ],
    },
    {
      id: 'dec-28',
      dayNumber: '28',
      monthYear: 'December 2026',
      weekday: 'Monday',
      cardImage: '/images/cards/day-28.jpg',
      featuredPhoto: '/images/gallery/photo-21.jpg',
      photos: [
        '/images/gallery/photo-21.jpg',
        '/images/gallery/photo-22.jpg',
        '/images/gallery/photo-23.jpg',
      ],
      dressTheme: {
        label: 'Ivory & Gold',
        primaryHex: '#E8D5B2',
        secondaryHex: '#B68934',
      },
      events: [
        { name: 'Devara Akkikalu Ceremony', time: '8:20 AM' },
        { name: 'Akkikalu Ceremony', time: '12:24 PM' },
      ],
    },
    {
      id: 'dec-29',
      dayNumber: '29',
      monthYear: 'December 2026',
      weekday: 'Tuesday',
      cardImage: '/images/cards/day-29.jpg',
      featuredPhoto: '/images/gallery/photo-12.jpg',
      photos: [
        '/images/gallery/photo-12.jpg',
        '/images/gallery/photo-02.jpg',
        '/images/gallery/photo-17.jpg',
      ],
      dressTheme: {
        label: 'Saffron & Gold',
        primaryHex: '#D87A2B',
        secondaryHex: '#9C4B16',
      },
      events: [{ name: 'Visit to Shri Renuka Devi (Yellamma) Temple' }],
    },
    {
      id: 'dec-30',
      dayNumber: '30',
      monthYear: 'December 2026',
      weekday: 'Wednesday',
      cardImage: '/images/cards/day-30.jpg',
      featuredPhoto: '/images/gallery/photo-11.jpg',
      photos: [
        '/images/gallery/photo-11.jpg',
        '/images/gallery/photo-14.jpg',
        '/images/gallery/photo-18.jpg',
      ],
      dressTheme: {
        label: 'Pearl & Gold',
        primaryHex: '#F3E7CC',
        secondaryHex: '#B68934',
      },
      events: [{ name: 'Shri Satyanarayan Pooja' }],
    },
  ] as DaySchedule[],
  galleryPhotos: [
    {
      id: 'p01',
      src: '/images/gallery/photo-01.jpg',
      alt: 'Vivek kissing Akshata on the forehead during engagement',
      category: 'Sacred Rituals',
      caption: 'A quiet blessing before the vows',
      aspect: 'portrait',
    },
    {
      id: 'p02',
      src: '/images/gallery/photo-02.jpg',
      alt: 'Akshata and Vivek standing beside carved temple pillars',
      category: 'Temple Portraits',
      caption: 'Among ancient stone pillars',
      aspect: 'portrait',
    },
    {
      id: 'p03',
      src: '/images/gallery/photo-03.jpg',
      alt: 'Akshata and Vivek smiling together on a boat outing',
      category: 'Family & Joy',
      caption: 'Sunlit smiles together',
      aspect: 'landscape',
    },
    {
      id: 'p04',
      src: '/images/gallery/photo-04.jpg',
      alt: 'Family gathering portrait at home',
      category: 'Family & Joy',
      caption: 'Blessed by elders and family',
      aspect: 'landscape',
    },
    {
      id: 'p05',
      src: '/images/gallery/photo-05.jpg',
      alt: 'Akshata sharing celebration cake with Vivek',
      category: 'Family & Joy',
      caption: 'Sweet beginnings at home',
      aspect: 'portrait',
    },
    {
      id: 'p06',
      src: '/images/gallery/photo-06.jpg',
      alt: 'Akshata feeding cake to Vivek with family',
      category: 'Family & Joy',
      caption: 'Laughter and warm wishes',
      aspect: 'portrait',
    },
    {
      id: 'p07',
      src: '/images/gallery/photo-07.jpg',
      alt: 'Akshata and Vivek seated together at celebration',
      category: 'Family & Joy',
      caption: 'Together in celebration',
      aspect: 'portrait',
    },
    {
      id: 'p08',
      src: '/images/gallery/photo-08.jpg',
      alt: 'Vivek and Akshata at the decorated doorway with bouquet',
      category: 'Sacred Rituals',
      caption: 'Welcome at the threshold',
      aspect: 'portrait',
    },
    {
      id: 'p09',
      src: '/images/gallery/photo-09.jpg',
      alt: 'Vivek holding bouquet with Akshata at home entrance',
      category: 'Family & Joy',
      caption: 'Flowers and warm welcomes',
      aspect: 'portrait',
    },
    {
      id: 'p10',
      src: '/images/gallery/photo-10.jpg',
      alt: 'Akshata and Vivek seated during traditional ceremony',
      category: 'Sacred Rituals',
      caption: 'Traditional ceremonial blessings',
      aspect: 'landscape',
    },
    {
      id: 'p11',
      src: '/images/gallery/photo-11.jpg',
      alt: 'Akshata and Vivek garlanded with family',
      category: 'Sacred Rituals',
      caption: 'Garlanded with family joy',
      aspect: 'landscape',
    },
    {
      id: 'p12',
      src: '/images/gallery/photo-12.jpg',
      alt: 'Akshata and Vivek in front of South Indian stone temple mandap',
      category: 'Temple Portraits',
      caption: 'Heritage stone temple sanctum',
      aspect: 'portrait',
    },
    {
      id: 'p13',
      src: '/images/gallery/photo-13.jpg',
      alt: 'Family welcoming Vivek and Akshata at decorated entrance',
      category: 'Family & Joy',
      caption: 'Flower petals at the doorway',
      aspect: 'portrait',
    },
    {
      id: 'p14',
      src: '/images/gallery/photo-14.jpg',
      alt: 'Akshata in pink saree and Vivek in mint kurta on garden bench',
      category: 'Family & Joy',
      caption: 'Golden afternoon conversation',
      aspect: 'portrait',
    },
    {
      id: 'p15',
      src: '/images/gallery/photo-15.jpg',
      alt: 'Vivek and Akshata standing beneath green canopy',
      category: 'Family & Joy',
      caption: 'Quiet moment beneath the trees',
      aspect: 'portrait',
    },
    {
      id: 'p16',
      src: '/images/gallery/photo-16.jpg',
      alt: 'Close portrait of Vivek and Akshata looking at each other',
      category: 'Family & Joy',
      caption: 'Eyes full of promise',
      aspect: 'portrait',
    },
    {
      id: 'p17',
      src: '/images/gallery/photo-17.jpg',
      alt: 'Vivek and Akshata walking outdoors with family and dog',
      category: 'Family & Joy',
      caption: 'Candid morning walk',
      aspect: 'portrait',
    },
    {
      id: 'p18',
      src: '/images/gallery/photo-18.jpg',
      alt: 'Akshata smiling at Vivek on park bench',
      category: 'Family & Joy',
      caption: 'Joyful glances',
      aspect: 'portrait',
    },
    {
      id: 'p19',
      src: '/images/gallery/photo-19.jpg',
      alt: 'Akshata and Vivek performing sacred pooja ritual',
      category: 'Sacred Rituals',
      caption: 'Sacred pooja & offerings',
      aspect: 'portrait',
    },
    {
      id: 'p20',
      src: '/images/gallery/photo-20.jpg',
      alt: 'Akshata in red saree and Vivek standing on balcony',
      category: 'Family & Joy',
      caption: 'Evening portraits',
      aspect: 'portrait',
    },
    {
      id: 'p21',
      src: '/images/gallery/photo-21.jpg',
      alt: 'Akshata and Vivek seated on carved temple steps',
      category: 'Temple Portraits',
      caption: 'Timeless temple steps',
      aspect: 'portrait',
    },
    {
      id: 'p22',
      src: '/images/gallery/photo-22.jpg',
      alt: 'Akshata and Vivek seated looking at each other in temple',
      category: 'Temple Portraits',
      caption: 'Grace in carved stone',
      aspect: 'portrait',
    },
    {
      id: 'p23',
      src: '/images/gallery/photo-23.jpg',
      alt: 'Vivek with arm around Akshata on temple stone steps',
      category: 'Temple Portraits',
      caption: 'Stepping into forever',
      aspect: 'portrait',
    },
  ] as GalleryPhoto[],
  closingBlessing:
    '“May the sacred fire witness your union, and may harmony, grace, and abundance dwell in your home forever.”',
}
