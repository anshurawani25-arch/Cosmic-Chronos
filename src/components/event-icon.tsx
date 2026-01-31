import { Rocket, Star, Satellite, Eclipse, Telescope, Globe } from 'lucide-react';
import type { EventType } from '@/lib/events';

export function EventIcon({ type, className }: { type: EventType, className?: string }) {
    switch (type) {
        case 'launch':
            return <Rocket className={className} />;
        case 'meteor-shower':
            return <Star className={className} />;
        case 'satellite':
            return <Satellite className={className} />;
        case 'eclipse':
            return <Eclipse className={className} />;
        case 'telescope':
            return <Telescope className={className} />;
        case 'planetary':
            return <Globe className={className} />;
        default:
            return null;
    }
}
