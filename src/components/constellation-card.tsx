import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import type { Constellation } from '@/lib/constellations';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Calendar, BookOpen } from 'lucide-react';

type ConstellationCardProps = {
  constellation: Constellation;
  image?: ImagePlaceholder;
};

export function ConstellationCard({ constellation, image }: ConstellationCardProps) {
  return (
    <Card className="h-full flex flex-col transition-all duration-300 ease-in-out hover:border-primary hover:shadow-2xl hover:shadow-primary/25">
      {image && (
        <CardHeader className="p-0">
            <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>
        </CardHeader>
      )}
      <CardContent className="flex-1 p-4 bg-card">
        <CardTitle className="font-headline text-xl mb-2">{constellation.name}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-3">{constellation.description}</p>
        <div className="mt-4 text-xs text-muted-foreground space-y-2">
            <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span>Best seen: {constellation.bestVisible}</span>
            </div>
            <div className="flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-primary mt-0.5" />
                <span>{constellation.mythology}</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
