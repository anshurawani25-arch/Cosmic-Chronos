'use client';
import { useState } from 'react';
import { planets, Planet } from '@/lib/planets';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Orbit, Diameter, ArrowRightLeft, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

// Visually pleasing but not scientifically accurate orbit and size parameters
const visualParams = [
    { id: 'mercury', orbit: 80, size: 8, speed: 20 },
    { id: 'venus', orbit: 120, size: 14, speed: 35 },
    { id: 'earth', orbit: 170, size: 15, speed: 50 },
    { id: 'mars', orbit: 220, size: 10, speed: 95 },
    { id: 'jupiter', orbit: 320, size: 30, speed: 200 },
    { id: 'saturn', orbit: 450, size: 26, speed: 350 },
    { id: 'uranus', orbit: 560, size: 20, speed: 450 },
    { id: 'neptune', orbit: 650, size: 19, speed: 550 },
    { id: 'pluto', orbit: 720, size: 6, speed: 650 },
];

export default function SolarSystemPage() {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(planets[2]); // Default to Earth

  const maxOrbitSize = Math.max(...visualParams.map(p => p.orbit));
  const containerSize = maxOrbitSize + 50;

  return (
    <div className="flex flex-col xl:flex-row gap-8 items-start w-full">
      <div 
        className="relative flex items-center justify-center w-full min-h-[400px] md:min-h-[750px]"
        style={{
            height: `${containerSize}px`
        }}
      >
        {/* Sun */}
        <div className="w-16 h-16 bg-yellow-400 rounded-full shadow-[0_0_50px_10px_#fef08a] z-10 flex items-center justify-center text-black font-bold">
            Sun
        </div>

        {planets.map((planet) => {
          const params = visualParams.find(p => p.id === planet.id);
          if (!params) return null;

          const { orbit, size, speed } = params;

          return (
            <div
              key={planet.id}
              className="absolute border border-dashed border-white/20 rounded-full"
              style={{
                width: `${orbit}px`,
                height: `${orbit}px`,
                animation: `spin ${speed}s linear infinite`,
              }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2 cursor-pointer group"
                style={{
                  left: `-${size / 2}px`,
                }}
                onClick={() => setSelectedPlanet(planet)}
              >
                <div
                    className={cn(
                        "rounded-full transition-all duration-300",
                        planet.color,
                    )}
                    style={{
                        width: `${size}px`,
                        height: `${size}px`,
                        animation: `spin-reverse ${speed}s linear infinite`,
                        boxShadow: selectedPlanet?.id === planet.id ? `0 0 15px 3px hsl(var(--primary))` : 'none'
                    }}
                />
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 text-xs bg-card border border-border rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    {planet.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="w-full xl:w-1/3 xl:sticky xl:top-24">
        {selectedPlanet ? (
          <Card className="bg-card/70 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-3xl font-headline flex items-center gap-3">
                <div className={cn('w-6 h-6 rounded-full', selectedPlanet.color)} />
                {selectedPlanet.name}
              </CardTitle>
              <CardDescription>{selectedPlanet.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><Sun className="w-4 h-4 text-primary" /> Distance from Sun</div>
                    <span className="font-medium">{selectedPlanet.distanceFromSun} AU</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><Orbit className="w-4 h-4 text-primary" /> Orbital Period</div>
                    <span className="font-medium">{selectedPlanet.orbitalPeriod.toLocaleString()} Earth days</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><Diameter className="w-4 h-4 text-primary" /> Diameter</div>
                    <span className="font-medium">{selectedPlanet.diameter.toLocaleString()} km</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><ArrowRightLeft className="w-4 h-4 text-primary" /> Distance from Earth</div>
                    <span className="font-medium">{selectedPlanet.distanceFromEarth}</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground"><Moon className="w-4 h-4 text-primary" /> Moons</div>
                    <span className="font-medium">{selectedPlanet.moons}</span>
                </div>
            </CardContent>
          </Card>
        ) : (
            <Card className="flex items-center justify-center h-64 border-dashed">
                <p className="text-muted-foreground">Select a planet to see its details.</p>
            </Card>
        )}
      </div>
    </div>
  );
}
