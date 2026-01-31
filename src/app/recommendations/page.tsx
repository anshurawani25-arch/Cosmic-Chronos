'use client';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getPersonalizedRecommendations } from '@/ai/flows/personalized-event-recommendations';
import { allEventsAsString } from '@/lib/events';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Wand2 } from 'lucide-react';
import LoadingStars from '@/components/loading-stars';

async function getRecommendationsAction(
  prevState: any,
  formData: FormData
) {
  const userHistory = formData.get('userHistory') as string;
  if (!userHistory || userHistory.trim().length < 10) {
    return { recommendations: '', error: 'Please tell us a bit more about your interests.' };
  }

  try {
    const result = await getPersonalizedRecommendations({
      userHistory,
      allEvents: allEventsAsString,
    });
    return { recommendations: result.recommendations, error: null };
  } catch (error) {
    console.error(error);
    return { recommendations: '', error: 'Sorry, we couldn\'t generate recommendations at this time. Please try again later.' };
  }
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Generating...' : <> <Wand2 className="mr-2 h-4 w-4" /> Generate Recommendations</>}
    </Button>
  );
}

export default function RecommendationsPage() {
  const [state, formAction] = useActionState(getRecommendationsAction, { recommendations: '', error: null });
  const { pending } = useFormStatus();

  return (
    <div className="max-w-2xl mx-auto">
      <header className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold mb-2 flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-primary" />
            Personalized Recommendations
        </h1>
        <p className="text-muted-foreground">Let our AI suggest events you might love!</p>
      </header>
      
      <Card className="mb-8">
        <CardHeader>
            <CardTitle>Your Interests</CardTitle>
            <CardDescription>
                Describe what you like to see. For example: "I love watching rocket launches, especially from SpaceX. I'm also interested in planets and astrophotography."
            </CardDescription>
        </CardHeader>
        <CardContent>
            <form action={formAction}>
                <div className="grid w-full gap-2">
                    <Label htmlFor="userHistory" className="sr-only">Your Interests</Label>
                    <Textarea 
                        id="userHistory"
                        name="userHistory" 
                        placeholder="Tell us about your space interests..." 
                        rows={4}
                        required
                    />
                    <SubmitButton />
                    {state.error && <p className="text-sm text-destructive mt-2">{state.error}</p>}
                </div>
            </form>
        </CardContent>
      </Card>

      {pending && <LoadingStars />}
      
      {state.recommendations && (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Here are your recommendations:
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="prose prose-invert max-w-none text-foreground/90 whitespace-pre-wrap">
                    {state.recommendations}
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
