import { getDailyUpdate } from '@/ai/flows/daily-update';
import { events as allEvents } from '@/lib/events';
import { isToday } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Newspaper } from 'lucide-react';
import LoadingStars from '@/components/loading-stars';
import { Suspense } from 'react';

async function DailyUpdate() {
    const todaysEvents = allEvents.filter(event => isToday(new Date(event.date)));

    const eventsString = todaysEvents.length > 0
        ? todaysEvents.map(e => `${e.title}: ${e.description}`).join('\n')
        : 'No events scheduled for today.';

    const result = await getDailyUpdate({
        eventsForToday: eventsString,
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-primary" />
                    Today's Cosmic Briefing
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose prose-invert max-w-none text-foreground/90 whitespace-pre-wrap">
                    {result.dailyUpdate}
                </div>
            </CardContent>
        </Card>
    );
}


export default function DailyUpdatePage() {
  return (
    <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
            <h1 className="font-headline text-4xl font-bold mb-2 flex items-center justify-center gap-3">
                <Newspaper className="w-8 h-8 text-primary" />
                Daily Update
            </h1>
            <p className="text-muted-foreground">Your daily download of cosmic events.</p>
        </header>

        <Suspense fallback={<LoadingStars />}>
            <DailyUpdate />
        </Suspense>
    </div>
  );
}
