import { ConstellationCard } from '@/components/constellation-card';
import { constellations } from '@/lib/constellations';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Shapes } from 'lucide-react';

export default function ConstellationsPage() {
  return (
    <div className="container mx-auto">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <Shapes className="w-8 h-8 text-primary" />
            Constellations
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Explore the patterns in the stars.
        </p>
      </header>
      
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {constellations.map((constellation) => {
            const image = PlaceHolderImages.find(img => img.id === constellation.imageId);
            return <ConstellationCard key={constellation.id} constellation={constellation} image={image} />;
          })}
        </div>
      </section>
    </div>
  );
}
