export type Constellation = {
  id: string;
  name: string;
  description: string;
  bestVisible: string;
  mythology: string;
  imageId: string;
};

export const constellations: Constellation[] = [
  {
    id: 'orion',
    name: 'Orion',
    description: 'Orion, the Hunter, is one of the most recognizable constellations in the night sky, visible throughout the world.',
    bestVisible: 'Winter (Northern Hemisphere)',
    mythology: 'In Greek mythology, Orion was a giant hunter whom Zeus placed among the stars.',
    imageId: 'constellation-orion',
  },
  {
    id: 'ursa-major',
    name: 'Ursa Major',
    description: 'Ursa Major, the Great Bear, is famous for containing the Big Dipper asterism, which is often used as a pointer to find Polaris, the North Star.',
    bestVisible: 'Spring (Northern Hemisphere)',
    mythology: 'Associated with a bear in many cultures, one Greek myth links it to Callisto, a nymph turned into a bear by a jealous Hera.',
    imageId: 'constellation-ursa-major',
  },
  {
    id: 'cassiopeia',
    name: 'Cassiopeia',
    description: 'Known for its distinctive "W" shape, Cassiopeia is a prominent constellation in the northern sky.',
    bestVisible: 'Autumn (Northern Hemisphere)',
    mythology: 'Named after the vain queen Cassiopeia in Greek mythology, who boasted about her unrivaled beauty.',
    imageId: 'constellation-cassiopeia',
  },
  {
    id: 'scorpius',
    name: 'Scorpius',
    description: 'A large constellation in the Southern Hemisphere, Scorpius is easily identifiable by its J-shape and the bright red star Antares.',
    bestVisible: 'Summer (Northern Hemisphere)',
    mythology: 'Represents the scorpion that killed Orion in Greek mythology. The two constellations are placed on opposite sides of the sky.',
    imageId: 'constellation-scorpius',
  }
];
