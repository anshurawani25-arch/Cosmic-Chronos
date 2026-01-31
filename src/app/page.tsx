import { EventCard } from '@/components/event-card';
import { events } from '@/lib/events';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const upcomingEvents = events.sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  return (
    <div className="container mx-auto">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-secondary">
          Cosmic Chronos
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your portal to the wonders of the universe.
        </p>
      </header>
      
      <section>
        <h2 className="font-headline text-3xl font-bold mb-8 border-b border-border/50 pb-2">
          Upcoming Events
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event) => {
            const image = PlaceHolderImages.find(img => img.id === event.imageId);
            return <EventCard key={event.id} event={event} image={image} />;
          })}
        </div>
      </section>
    </div>
  );
}
