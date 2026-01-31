export type EventType = 'launch' | 'meteor-shower' | 'satellite' | 'eclipse' | 'telescope' | 'planetary';

export type SpaceEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  type: EventType;
  location: string;
  visibility: string;
  imageId: string;
  details: string;
};

export const events: SpaceEvent[] = [
  {
    id: '1',
    title: 'Starship Orbital Test Flight',
    description: 'Fourth test flight of SpaceX\'s Starship, the largest rocket ever built.',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 6, 14, 0).toISOString(),
    type: 'launch',
    location: 'Boca Chica, TX',
    visibility: 'Webcast',
    imageId: 'event-1',
    details: 'This ambitious test flight aims to achieve orbit and perform a controlled landing of both the booster and the ship. It is a critical step towards reusable interplanetary travel.'
  },
  {
    id: '2',
    title: 'Perseid Meteor Shower Peak',
    description: 'One of the best meteor showers of the year, known for its bright and frequent meteors.',
    date: new Date(new Date().getFullYear(), 7, 12, 21, 0).toISOString(),
    type: 'meteor-shower',
    location: 'Northern Hemisphere',
    visibility: 'Naked eye, best after midnight in dark locations.',
    imageId: 'event-2',
    details: 'The Perseids are caused by debris from the comet Swift-Tuttle. During its peak, viewers can expect to see up to 60-100 meteors per hour under optimal conditions. Find a spot away from city lights for the best experience.'
  },
  {
    id: '3',
    title: 'ISS Viewing Opportunity',
    description: 'A bright, visible pass of the International Space Station over North America.',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 28, 20, 30).toISOString(),
    type: 'satellite',
    location: 'Varies by location',
    visibility: 'Naked eye',
    imageId: 'event-3',
    details: 'The ISS will appear as a fast-moving, bright, non-twinkling star. Check local listings for the exact time and path for your city. It will travel from west to east and be visible for several minutes.'
  },
  {
    id: '4',
    title: 'Annular Solar Eclipse',
    description: 'The Moon passes in front of the Sun, creating a "ring of fire" effect.',
    date: new Date(new Date().getFullYear(), 9, 14, 16, 30).toISOString(),
    type: 'eclipse',
    location: 'Western United States, Central/South America',
    visibility: 'Requires certified eclipse glasses or solar viewers.',
    imageId: 'event-4',
    details: 'During an annular eclipse, the Moon is at a point in its orbit where it appears smaller than the Sun, so it doesn\'t completely block it out. This creates a stunning ring of sunlight. Never look directly at the Sun without proper eye protection.'
  },
  {
    id: '5',
    title: 'JWST Captures New Deep Field',
    description: 'Release of new, groundbreaking images from the James Webb Space Telescope.',
    date: new Date(new Date().getFullYear(), new Date().getMonth() + 2, 10, 10, 0).toISOString(),
    type: 'telescope',
    location: 'Online (NASA/ESA/CSA websites)',
    visibility: 'Web',
    imageId: 'event-5',
    details: 'Continuing its mission to unfold the infrared universe, the JWST team will release a new set of images targeting a previously unexplored region of space, promising to reveal some of the earliest galaxies ever formed.'
  },
  {
    id: '6',
    title: 'Jupiter at Opposition',
    description: 'The gas giant will be at its closest and brightest to Earth.',
    date: new Date(new Date().getFullYear(), 10, 3, 5, 0).toISOString(),
    type: 'planetary',
    location: 'Night Sky',
    visibility: 'Excellent with binoculars or a small telescope.',
    imageId: 'event-6',
    details: 'Opposition is the best time to view and photograph Jupiter and its moons. The planet will be visible for much of the night, rising in the east as the Sun sets in the west. Even with modest equipment, you can spot its four largest moons: Io, Europa, Ganymede, and Callisto.'
  },
];

export const allEventsAsString = events.map(e => `${e.title}: ${e.description}`).join('\n');
