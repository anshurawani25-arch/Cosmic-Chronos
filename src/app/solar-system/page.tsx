'use client';
import { useState } from 'react';
import { planets, Planet } from '@/lib/planets';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Orbit, Diameter, ArrowRightLeft, Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SolarSystemPage() {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(planets[2]); // Default to Earth

  const maxOrbit = 320; // max radius in pixels for the largest orbit
  const visualScalePower = 0.2; // Adjusted for better visual separation of inner planets
  const maxDistance = Math.max(...planets.map(p => Math.pow(p.distanceFromSun, visualScalePower)));

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      <div className="relative w-full lg:w-2/3 h-[500px] lg:h-[700px] flex items-center justify-center">
        {/* Sun */}
        <div className="w-16 h-16 bg-yellow-400 rounded-full shadow-[0_0_50px_10px_#fef08a] z-10 flex items-center justify-center text-black font-bold">
            Sun
        </div>

        {planets.map((planet, index) => {
          const orbitSize = (Math.pow(planet.distanceFromSun, visualScalePower) / maxDistance) * maxOrbit * 2;
          const planetSize = Math.max(10, Math.log2(planet.diameter / 1000) * 5);
          const animationDuration = planet.orbitalPeriod / 50; // Slowed down for better visualization

          return (
            <div
              key={planet.id}
              className="absolute border border-dashed border-white/20 rounded-full"
              style={{
                width: `${orbitSize}px`,
                height: `${orbitSize}px`,
                animation: `spin ${animationDuration}s linear infinite`,
              }}
            >
              <div
                className="absolute top-1/2 -translate-y-1/2 cursor-pointer group"
                style={{
                  left: `-${planetSize / 2}px`,
                }}
                onClick={() => setSelectedPlanet(planet)}
              >
                <div
                    className={cn(
                        "rounded-full transition-all duration-300",
                        planet.color,
                    )}
                    style={{
                        width: `${planetSize}px`,
                        height: `${planetSize}px`,
                        animation: `spin-reverse ${animationDuration}s linear infinite`,
                        boxShadow: selectedPlanet?.id === planet.id ? `0 0 15px 3px hsl(var(--primary))` : 'none'
                    }}
                />
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2 py-1 text-xs bg-card border border-border rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {planet.name}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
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
