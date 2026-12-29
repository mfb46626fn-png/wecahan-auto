// Ürün satmayan, talebi keşif ya da başvuruyla ilerleyen sektörler. Ayrı demoları yok; sayfa app/[sektor]/page.tsx içinde.
export type Hizmet = {
  yol: string
  ad: string
  ozet: string
  title: string
  baslik: string
  giris: string
  aciklama: string
  satirlar: [string, string][]
  adimBaslik: string
  adimlar: [string, string][]
  talepler: [string, string][]
  not?: string
}

export const HIZMETLER: Hizmet[] = [
  {
    yol: 'gunes-enerjisi',
    ad: 'Güneş enerjisi',
    ozet: 'Çatı, arazi ve sulama GES’i kuran firmalar. Kim keşif bekliyor, hangi teklif cevapsız kaldı, tek listede.',
    title: 'Güneş enerjisi firmaları için keşif ve teklif takibi',
    baslik: 'Keşif isteyen müşteri sırada unutulmasın',
    giris: 'Talep geldiğinde fatura tutarı, çatı tipi ve şehir yazılı olur. Kimin keşif beklediğini, hangi teklife haftalardır dönülmediğini tek listede görürsünüz.',
    aciklama: 'Çatı, arazi ve tarımsal sulama GES’i kuran firmalar için keşif ve teklif takip paneli. 2 saat cevapsız kalan talepte uyarı gelir.',
    satirlar: [
      ['Müşteri ne yazar', 'İli, çatı mı arazi mi sulama mı olduğunu, aylık fatura tutarını ve telefonunu'],
      ['Siz ne görürsünüz', 'Keşif bekleyenleri, teklif gidenleri, kararını erteleyenleri ve hepsinin toplam tutarını'],
      ['Ne zaman uyarı gelir', 'Yeni talebe 2 saat dönülmediğinde. Süreyi panelden değiştirebilirsiniz'],
    ],
    adimBaslik: 'Talepten kuruluma kadar aynı kayıt',
    adimlar: [
      ['Talep listeye düşer', 'Siteden gelen kendiliğinden eklenir. Telefon ve WhatsApp’tan geleni siz eklersiniz.'],
      ['Keşif günü yazılır', 'Kimin gideceği ve hangi gün gidileceği kayıtta durur.'],
      ['Teklif gönderilir', 'Kalemleri ve fiyatı girersiniz, teklif belgesi hazır olur, panelden e-postayla gider.'],
      ['Cevapsız teklif görünür', 'Müşteri haftalar sonra dönse de ne konuştuğunuz ve ne fiyat verdiğiniz kayıtlıdır.'],
    ],
    talepler: [['Çatı GES keşfi', 'Konya'], ['Tarımsal sulama', 'Şanlıurfa'], ['Fabrika çatısı', 'Bursa']],
  },
  {
    yol: 'sarj-istasyonu',
    ad: 'Şarj istasyonu kurulumu',
    ozet: 'Ev, site ve işyerine elektrikli araç şarjı kuran firmalar. Site yönetiminin kararı uzasa da talep kaybolmaz.',
    title: 'Şarj istasyonu kuran firmalar için keşif ve teklif takibi',
    baslik: 'Site yönetimi karar verene kadar teklifiniz takipte kalsın',
    giris: 'Ev tipi talep aynı gün cevap ister, site ve işyeri talebi haftalarca sürebilir. İkisini aynı listede, ayrı aşamalarda izlersiniz.',
    aciklama: 'Ev, site ve işyerine elektrikli araç şarj istasyonu kuran firmalar için keşif ve teklif takip paneli. 2 saat cevapsız kalan talepte uyarı gelir.',
    satirlar: [
      ['Müşteri ne yazar', 'Ev, site ya da işyeri olduğunu, araç sayısını, panoya uzaklığı ve adresini'],
      ['Siz ne görürsünüz', 'Bugün aranacakları, keşif bekleyenleri ve yönetim kararı beklenen teklifleri'],
      ['Ne zaman uyarı gelir', 'Yeni talebe 2 saat dönülmediğinde. Süreyi panelden değiştirebilirsiniz'],
    ],
    adimBaslik: 'Kısa iş de uzun iş de aynı listede',
    adimlar: [
      ['Talep listeye düşer', 'Siteden gelen kendiliğinden eklenir. Telefon ve WhatsApp’tan geleni siz eklersiniz.'],
      ['Keşif günü yazılır', 'Adres, pano bilgisi ve gidecek kişi aynı kayıtta durur.'],
      ['Teklif gönderilir', 'Cihazı, kabloyu ve işçiliği girersiniz, teklif belgesi hazır olur, panelden e-postayla gider.'],
      ['Bekleyen karar görünür', 'Hangi site yönetiminin kaç gündür karar vermediğini listeden görürsünüz.'],
    ],
    talepler: [['Ev tipi şarj', 'İzmir'], ['Site otoparkı', 'Ankara'], ['Otel otoparkı', 'Antalya']],
  },
  {
    yol: 'klinik',
    ad: 'Yurt dışından hasta alan klinikler',
    ozet: 'Diş, saç ekimi ve estetik klinikleri. Farklı ülkelerden gelen başvurular dil ve ülkeye göre tek listede.',
    title: 'Yurt dışından hasta alan klinikler için başvuru takibi',
    baslik: 'Yurt dışından gelen başvuru cevapsız kalmasın',
    giris: 'Başvuru gece de gelse sabah listede ülkesi, dili ve ne zamandır beklediğiyle durur. 2 saat dönülmezse sorumlu kişiye uyarı gider.',
    aciklama: 'Yurt dışından hasta alan diş, saç ekimi ve estetik klinikleri için başvuru takip paneli. 2 saat cevapsız kalan başvuruda uyarı gelir.',
    satirlar: [
      ['Başvuran ne yazar', 'Ülkesini, dilini, hangi işlemi sorduğunu ve gelmeyi düşündüğü tarihi'],
      ['Siz ne görürsünüz', 'İlk cevabı bekleyenleri, fiyat verilenleri ve tarih konuşulanları'],
      ['Panelde ne tutulmaz', 'Fotoğraf, röntgen ve tıbbi belge. Onlar kliniğinizin kendi sisteminde kalır'],
    ],
    adimBaslik: 'İlk mesajdan geliş tarihine kadar',
    adimlar: [
      ['Başvuru listeye düşer', 'Siteden gelen kendiliğinden eklenir. Telefon ve WhatsApp’tan geleni siz eklersiniz.'],
      ['Sorumlusu belli olur', 'Kimin ilgilendiği ve hangi dilde yazılacağı kayıtta görünür.'],
      ['Fiyat bilgisi gönderilir', 'Verdiğiniz fiyat ve tarih kayda yazılır, bir sonraki konuşmada elinizin altında olur.'],
      ['Sessiz kalan görünür', 'Fiyat verip cevap alamadığınız başvurular ayrı listelenir.'],
    ],
    talepler: [['Diş başvurusu', 'Almanya'], ['Saç ekimi başvurusu', 'İngiltere'], ['Diş başvurusu', 'Fransa']],
    not: 'Panel tanıtım yapmaz ve randevu programının yerine geçmez, yalnızca gelen başvuruların takibini tutar.',
  },
]

export const hizmetBul = (yol: string) => HIZMETLER.find((h) => h.yol === yol)
