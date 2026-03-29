import type { SiteFamily } from '../../types/site';

/**
 * GA4 Measurement IDs for each site family.
 * These are sourced from environment variables for flexibility and security.
 */
export const GA_MEASUREMENT_IDS: Record<SiteFamily, string | undefined> = {
    center: process.env.NEXT_PUBLIC_GA_ID_CENTER || 'G-TPYGPBQ09T',
    tr: process.env.NEXT_PUBLIC_GA_ID_TR || 'G-MCH9ZZQ89Y',
    global: process.env.NEXT_PUBLIC_GA_ID_GLOBAL || 'G-S325QQ4BS3',
};

/**
 * Returns the GA4 Measurement ID for a given site family.
 */
export function getGAId(siteFamily: SiteFamily): string | undefined {
    return GA_MEASUREMENT_IDS[siteFamily];
}

/**
 * Helper to track custom GA4 events.
 * Safe to use on the client side.
 * 
 * @param eventName - The name of the event (e.g., 'click_whatsapp', 'submit_contact_form')
 * @param params - Optional event parameters
 */
export function trackEvent(eventName: string, params?: Record<string, any>) {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', eventName, params || {});
    } else {
        // Fallback for development if gtag is not available yet
        if (process.env.NODE_ENV === 'development') {
            console.log(`[GA4 Event] ${eventName}`, params);
        }
    }
}
