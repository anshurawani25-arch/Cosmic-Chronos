export type Planet = {
  id: string;
  name: string;
  description: string;
  distanceFromSun: number; // in AU
  diameter: number; // in km
  orbitalPeriod: number; // in Earth days
  color: string;
  distanceFromEarth: string; // descriptive string
  moons: string;
};

export const planets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    description: 'The smallest planet in our solar system and nearest to the Sun, Mercury is only slightly larger than Earth\'s Moon.',
    distanceFromSun: 0.4,
    diameter: 4879,
    orbitalPeriod: 88,
    color: 'bg-gray-400',
    distanceFromEarth: '77 million km',
    moons: '0'
  },
  {
    id: 'venus',
    name: 'Venus',
    description: 'Venus spins slowly in the opposite direction from most planets. A thick atmosphere traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.',
    distanceFromSun: 0.7,
    diameter: 12104,
    orbitalPeriod: 225,
    color: 'bg-yellow-200',
    distanceFromEarth: '40 million km',
    moons: '0'
  },
  {
    id: 'earth',
    name: 'Earth',
    description: 'Our home planet is the only place we know of so far that’s inhabited by living things. It\'s also the only planet in our solar system with liquid water on the surface.',
    distanceFromSun: 1,
    diameter: 12742,
    orbitalPeriod: 365,
    color: 'bg-blue-500',
    distanceFromEarth: '0 km',
    moons: '1'
  },
  {
    id: 'mars',
    name: 'Mars',
    description: 'Mars is a dusty, cold, desert world with a very thin atmosphere. There is strong evidence Mars was—billions of years ago—wetter and warmer, with a thicker atmosphere.',
    distanceFromSun: 1.5,
    diameter: 6779,
    orbitalPeriod: 687,
    color: 'bg-red-500',
    distanceFromEarth: '54.6 million km',
    moons: '2'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    description: 'Jupiter is more than twice as massive than the other planets of our solar system combined. The giant planet\'s Great Red spot is a centuries-old storm bigger than Earth.',
    distanceFromSun: 5.2,
    diameter: 139822,
    orbitalPeriod: 4333,
    color: 'bg-orange-300',
    distanceFromEarth: '588 million km',
    moons: '95'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    description: 'Adorned with a dazzling, complex system of icy rings, Saturn is unique in our solar system. The other giant planets have rings, but none are as spectacular as Saturn\'s.',
    distanceFromSun: 9.5,
    diameter: 116464,
    orbitalPeriod: 10759,
    color: 'bg-yellow-400',
    distanceFromEarth: '1.2 billion km',
    moons: '146'
  },
  {
    id: 'uranus',
    name: 'Uranus',
    description: 'Uranus—seventh planet from the Sun—rotates at a nearly 90-degree angle from the plane of its orbit. This unique tilt makes Uranus appear to spin on its side.',
    distanceFromSun: 19.2,
    diameter: 50724,
    orbitalPeriod: 30687,
    color: 'bg-teal-300',
    distanceFromEarth: '2.6 billion km',
    moons: '27'
  },
  {
    id: 'neptune',
    name: 'Neptune',
    description: 'Neptune—the eighth and most distant major planet orbiting our Sun—is dark, cold, and whipped by supersonic winds. It was the first planet located through mathematical calculation.',
    distanceFromSun: 30.1,
    diameter: 49244,
    orbitalPeriod: 60190,
    color: 'bg-blue-800',
    distanceFromEarth: '4.3 billion km',
    moons: '14'
  },
  {
    id: 'pluto',
    name: 'Pluto',
    description: 'Once considered the ninth planet, Pluto is a dwarf planet in the Kuiper Belt, a ring of bodies beyond Neptune. It is a world of ice mountains and frozen plains.',
    distanceFromSun: 39.5,
    diameter: 2376,
    orbitalPeriod: 90560,
    color: 'bg-gray-300',
    distanceFromEarth: '4.28 billion km',
    moons: '5'
  }
];
