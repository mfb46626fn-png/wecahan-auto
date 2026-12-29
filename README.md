# We CaHan Auto

auto.wecahan.com kodu. Next.js, Vercel'de yayınlanır (`main` dalına gönderilen her değişiklik canlıya çıkar).

- Ana sayfa: `app/page.tsx`. Sektör sayfaları (`/makine` gibi): `app/[sektor]/page.tsx`
- Üretici sektörlerinin metinleri: `lib/sektorler.ts`
- Güneş enerjisi, şarj istasyonu ve klinik sayfaları (demosuz): `lib/hizmetler.ts`, görünüm `components/HizmetSayfasi.tsx`
- Paketler, fiyatlar, sorular, iletişim: `components/Bolumler.tsx`
- WhatsApp, e-posta, dolan kuruluş yeri: `lib/site.ts`. Her satışta `DOLAN_YER` 1 artar, 3 olunca site normal fiyata geçer.
- Form gönderimi: `app/api/submit/route.ts`. Talep Gmail üzerinden `lib/site.ts` içindeki `MAIL` adresine ve gönderen hesaba mail olur. Vercel'de iki değişken gerekir: `GMAIL_USER` (gönderen Gmail adresi) ve `GMAIL_APP_PASSWORD` (o hesabın uygulama şifresi). Mail gitmezse form ziyaretçiye hata gösterir. `N8N_WEBHOOK_URL` artık kullanılmıyor.
- tr. ve global. yönlendirmeleri, eski sayfa adresleri, demo adresleri: `next.config.ts`

## Demolar

Yayındaki dosyalar `public/demo/<sektör>`, adresleri `/demo/<sektör>`. `index.html` dosyalarını elle değiştirmeyin: metinler `demo-kaynak/sektor.py`, ortak ekranlar `demo-kaynak/sablon.html` içinde. Değişiklikten sonra `python3 demo-kaynak/build.py` çalıştırın. Ürün görselleri Blender ile `demo-kaynak/3d` içindeki kodlardan üretildi (`pip install bpy`).

Yeni sektör: `sektor.py`'ye kayıt, `public/demo/<sektör>/img` altına görseller, `lib/sektorler.ts`'e kayıt, `public/img/sektor` altına dört ekran görüntüsü.

Çalıştırma: `npm install`, `npm run dev`, http://localhost:3000
