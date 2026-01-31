import { events } from '@/lib/events';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, MapPin, Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { EventIcon } from '@/components/event-icon';
import { format } from 'date-fns';

export default function EventDetailsPage({ params }: { params: { id: string } }) {
  const event = events.find((e) => e.id === params.id);

  if (!event) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === event.imageId);

  return (
    <div className="max-w-4xl mx-auto">
        <Button asChild variant="ghost" className="mb-8">
            <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to all events
            </Link>
        </Button>

        <article>
            {image && (
            <div className="relative h-96 w-full overflow-hidden rounded-lg mb-8">
                <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
                />
            </div>
            )}
            
            <div className="flex items-center gap-4 mb-4">
                <EventIcon type={event.type} className="w-8 h-8 text-primary" />
                <Badge variant="outline" className="text-sm capitalize">{event.type.replace('-', ' ')}</Badge>
            </div>
            
            <h1 className="font-headline text-4xl font-bold mb-4">{event.title}</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{format(new Date(event.date), 'MMM d, yyyy, h:mm a')}</span>
                </div>
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-primary" />
                    <span>{event.visibility}</span>
                </div>
            </div>

            <div className="prose prose-invert max-w-none text-foreground/90">
                <p className="lead text-xl mb-6">{event.description}</p>
                <p>{event.details}</p>
            </div>
        </article>
    </div>
  );
}
