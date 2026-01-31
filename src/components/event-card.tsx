import Link from 'next/link';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { SpaceEvent } from '@/lib/events';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { EventIcon } from './event-icon';
import { format } from 'date-fns';

type EventCardProps = {
  event: SpaceEvent;
  image?: ImagePlaceholder;
};

export function EventCard({ event, image }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`} className="group [perspective:1000px]">
      <Card className="h-full flex flex-col transition-all duration-300 ease-in-out group-hover:border-primary group-hover:shadow-2xl group-hover:shadow-primary/25 [transform-style:preserve-3d] group-hover:[transform:rotateY(-8deg)_rotateX(4deg)]">
        <CardHeader className="p-0">
          {image && (
            <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          )}
        </CardHeader>
        <CardContent className="flex-1 p-4 bg-card">
          <div className="flex justify-between items-center mb-2">
            <Badge variant="secondary" className="capitalize">
              {event.type.replace('-', ' ')}
            </Badge>
            <EventIcon type={event.type} className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="font-headline text-xl mb-2">{event.title}</CardTitle>
          <p className="text-muted-foreground line-clamp-2">{event.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 bg-card rounded-b-lg">
            <p className="text-sm text-muted-foreground font-medium">
                {format(new Date(event.date), 'EEE, MMM d, yyyy \'at\' h:mm a')}
            </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
