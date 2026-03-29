'use client';

import { useEffect } from 'react';
import { trackEvent } from '../../lib/analytics/ga4';

interface EventTrackerProps {
    eventName: string;
    params?: Record<string, any>;
}

/**
 * A lightweight client component to trigger GA4 events on mount.
 * Useful for tracking page views or specific section views in Server Components.
 */
export function EventTracker({ eventName, params }: EventTrackerProps) {
    useEffect(() => {
        trackEvent(eventName, params);
    }, [eventName, params]);

    return null;
}
