import './globals.css'
import { Suspense, type ReactNode } from 'react'
import { headers, cookies } from 'next/headers'
import { detectSiteFamily } from '../lib/site/detect-site-family'
import { getGAId } from '../lib/analytics/ga4'
import { getClarityId } from '../lib/analytics/clarity'
import GoogleAnalytics from '../components/analytics/GoogleAnalytics'
import MicrosoftClarity from '../components/analytics/MicrosoftClarity'

function normalizeHostname(value: string | null | undefined): string {
    if (!value) return '';
    const firstValue = value.split(',')[0]?.trim() ?? '';
    return firstValue.split(':')[0]?.trim()?.toLowerCase() ?? '';
}

export default async function RootLayout({ children }: { children: ReactNode }) {
    const headerStore = await headers();
    const cookieStore = await cookies();
    
    const forwardedHost = headerStore.get('x-forwarded-host');
    const host = headerStore.get('host');
    const hostname = normalizeHostname(forwardedHost ?? host);
    
    const siteFamily = detectSiteFamily(hostname);
    const gaId = getGAId(siteFamily);
    const clarityId = getClarityId(siteFamily);
    
    // Determine language
    let lang = 'en';
    if (siteFamily === 'tr') {
        lang = 'tr';
    } else if (siteFamily === 'center') {
        const localeCookie = cookieStore.get('NEXT_LOCALE')?.value;
        lang = localeCookie === 'tr' ? 'tr' : 'en';
    }

    return (
        <html lang={lang}>
            <body>
                <Suspense fallback={null}>
                    {gaId && <GoogleAnalytics gaId={gaId} />}
                    {clarityId && <MicrosoftClarity clarityId={clarityId} />}
                </Suspense>
                {children}
            </body>
        </html>
    )
}