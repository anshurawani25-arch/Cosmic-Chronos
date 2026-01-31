'use client';
import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { events as allEvents, SpaceEvent } from '@/lib/events';
import { format, isSameDay } from 'date-fns';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EventIcon } from '@/components/event-icon';
import Link from 'next/link';

export default function CalendarPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const eventDays = allEvents.map(event => new Date(event.date));

  const selectedEvents = date 
    ? allEvents.filter(event => isSameDay(new Date(event.date), date))
    : [];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="lg:w-1/2">
        <Card>
            <CardContent className="p-2">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="p-0"
                    modifiers={{
                        event: eventDays
                    }}
                    modifiersStyles={{
                        event: {
                            color: 'hsl(var(--primary-foreground))',
                            backgroundColor: 'hsl(var(--primary))',
                        }
                    }}
                />
            </CardContent>
        </Card>
      </div>
      <div className="lg:w-1/2">
        <h2 className="font-headline text-2xl font-bold mb-4">
          Events for {date ? format(date, 'MMMM d, yyyy') : 'selected date'}
        </h2>
        <div className="space-y-4">
          {selectedEvents.length > 0 ? (
            selectedEvents.map((event: SpaceEvent) => (
                <Link key={event.id} href={`/events/${event.id}`} className="block group">
                    <Card className="transition-colors hover:border-primary">
                        <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <EventIcon type={event.type} className="w-5 h-5 text-primary"/>
                                    <CardTitle className="text-lg font-headline">{event.title}</CardTitle>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    {format(new Date(event.date), 'h:mm a')}
                                </p>
                            </div>
                            <Badge variant="secondary" className="capitalize">{event.type.replace('-', ' ')}</Badge>
                        </div>
                        </CardHeader>
                    </Card>
              </Link>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">No events scheduled for this day.</p>
          )}
        </div>
      </div>
    </div>
  );
}
