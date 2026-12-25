# We CaHan Auto

auto.wecahan.com kodu. Next.js, Vercel'de yayınlanır (`main` dalına gönderilen her değişiklik canlıya çıkar).

- Sayfa metinleri, fiyatlar ve sorular: `app/page.tsx`
- WhatsApp, e-posta, demo adresi: `lib/site.ts`
- Bekleme tahtası (girişteki saat): `components/BeklemeTahtasi.tsx`
- Form gönderimi: `app/api/submit/route.ts`. `N8N_WEBHOOK_URL` Vercel'de tanımlı olmalı; n8n cevap vermezse form ziyaretçiye hata gösterir.
- tr. ve global. yönlendirmeleri, eski sayfa adresleri: `next.config.ts`

Çalıştırma: `npm install`, `npm run dev`, http://localhost:3000
