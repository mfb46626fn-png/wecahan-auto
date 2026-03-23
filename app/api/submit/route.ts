import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        
        // 1. Basic Validation
        const requiredFields = ['siteFamily', 'formName', 'fullName', 'workEmail', 'consent'];
        for (const field of requiredFields) {
            if (!body[field]) {
                return NextResponse.json({ ok: false, message: `${field} is required.` }, { status: 400 });
            }
        }

        // 2. Prepare Payload for n8n/Google Sheets
        const payload = {
            timestamp: new Date().toISOString(),
            siteFamily: body.siteFamily,
            sourceUrl: body.sourceUrl || request.headers.get('referer') || 'unknown',
            formName: body.formName,
            fullName: body.fullName,
            workEmail: body.workEmail,
            phone: body.phone || '',
            company: body.company || '',
            country: body.country || '',
            sector: body.sector || '',
            inquiryType: body.inquiryType || '',
            message: body.message || '',
            consent: body.consent ? 'Yes' : 'No',
        };

        // 3. Log for debug (user can see this in server logs)
        console.log('[Form Submission]', payload);

        // 4. Forward to n8n Webhook
        const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
        
        if (n8nWebhookUrl) {
            try {
                const n8nResponse = await fetch(n8nWebhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                });
                
                if (!n8nResponse.ok) {
                    console.error('[n8n-error]', await n8nResponse.text());
                }
            } catch (err) {
                console.error('[n8n-fetch-error]', err);
            }
        } else {
            console.warn('[n8n-warn] N8N_WEBHOOK_URL not set. Data logged but not forwarded.');
        }

        return NextResponse.json({ 
            ok: true, 
            message: 'Submission received successfully.',
            data: payload // Returning data for easy debugging during setup
        });

    } catch (error) {
        console.error('[submit-api-error]', error);
        return NextResponse.json({ ok: false, message: 'Internal Server Error' }, { status: 500 });
    }
}
