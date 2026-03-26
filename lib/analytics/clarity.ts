import type { SiteFamily } from '../../types/site';

/**
 * Microsoft Clarity Project IDs for each site family.
 */
export const CLARITY_PROJECT_IDS: Record<SiteFamily, string | undefined> = {
    center: process.env.NEXT_PUBLIC_CLARITY_ID_CENTER || 'w1szy8gv36',
    global: process.env.NEXT_PUBLIC_CLARITY_ID_GLOBAL || 'w1sztk5h42',
    tr: process.env.NEXT_PUBLIC_CLARITY_ID_TR || 'w1szijhhxu',
};

/**
 * Returns the Microsoft Clarity Project ID for a given site family.
 */
export function getClarityId(siteFamily: SiteFamily): string | undefined {
    return CLARITY_PROJECT_IDS[siteFamily];
}
