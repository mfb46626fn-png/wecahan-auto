// Yeni sektör eklemek için: buraya bir kayıt, public/demo/<yol> altına demo, public/img/sektor altına iki görüntü.
export type Sektor = {
  yol: string
  ad: string
  firma: string
  secim: string
  baslik: string
  giris: string
  aciklama: string
  satirlar: Array<[string, string]>
  talepler: [string, string][]
}

export const SEKTORLER: Sektor[] = [
  {
    yol: 'makine',
    ad: 'Makine',
    firma: 'Doltar',
    secim: 'Alıcı makineyi ve saatlik kapasitesini yazar',
    baslik: 'Makine teklifi, kapasite sormadan başlasın',
    giris: 'Alıcı ürününü, modeli ve saatlik kapasitesini siteden yazar. Talep size eksiksiz gelir, siz fiyata geçersiniz.',
    aciklama: 'Gıda işleme, paketleme, dolum, değirmen ve tarım makinesi üreticilerine katalog sitesi ve teklif takip paneli.',
    satirlar: [
      ['Alıcı neyi seçer', 'Makineyi, modeli, adedi ve saatlik kapasiteyi'],
      ['Teklif belgesinde ne olur', 'Birim fiyat, iskonto, teslim şekli, geçerlilik ve üretim süresi, alıcının dilinde'],
      ['Siz ne görürsünüz', 'Kimin ne istediğini, kaç saattir beklediğini ve hangi teklifin pazarlıkta olduğunu'],
    ],
    talepler: [['Al Rafidain Foods', 'Irak'], ['Tirana Mills', 'Arnavutluk'], ['Harran Bakliyat', 'Şanlıurfa']],
  },
  {
    yol: 'endustriyel-mutfak',
    ad: 'Endüstriyel mutfak',
    firma: 'Kuzinay',
    secim: 'Alıcı ekipman listesini ve tezgâh ölçüsünü gönderir',
    baslik: 'Mutfak projesinin listesi tek talepte gelsin',
    giris: 'Otel, restoran ya da bayi ekipmanı ve ölçüyü siteden seçer. Parça parça gelen mesajlar yerine tek bir liste görürsünüz.',
    aciklama: 'Endüstriyel mutfak, otel ve restoran ekipmanı üreticilerine katalog sitesi ve teklif takip paneli.',
    satirlar: [
      ['Alıcı neyi seçer', 'Ekipmanı, ölçüyü, adedi ve özel tezgâh boyunu'],
      ['Teklif belgesinde ne olur', 'Kalem kalem fiyat, iskonto, teslim şekli ve üretim süresi, alıcının dilinde'],
      ['Siz ne görürsünüz', 'Hangi projenin beklediğini, hangisinin karar aşamasında olduğunu ve toplam tutarını'],
    ],
    talepler: [['Baghdad Grand Hotel', 'Irak'], ['Skopje Catering', 'Kuzey Makedonya'], ['Sahil Restoran', 'İskenderun']],
  },
  {
    yol: 'plastik-ambalaj',
    ad: 'Plastik ve ambalaj',
    firma: 'Bidora',
    secim: 'Alıcı litreyi, adedi ve baskısını seçer',
    baslik: 'Litre, adet ve baskı tek formda gelsin',
    giris: 'Alıcı boyu ve adedi seçer, markasını ürünün üstünde dener. Siz birim fiyatı yazarsınız, teklif belgesi hazırlanır.',
    aciklama: 'Bidon, kova, varil, kasa, şişe ve ambalaj üreticilerine katalog sitesi ve teklif takip paneli.',
    satirlar: [
      ['Alıcı neyi seçer', 'Ürünü, litreyi ya da ölçüyü, adedi ve gövdeye basılacak markayı'],
      ['Teklif belgesinde ne olur', 'Birim fiyat, toplam, iskonto, teslim şekli ve üretim süresi, alıcının dilinde'],
      ['Siz ne görürsünüz', 'Bekleyen talepleri, en çok istenen ürünü ve taleplerin hangi ülkeden geldiğini'],
    ],
    talepler: [['Basra Chemicals', 'Irak'], ['Olive Grove Tunis', 'Tunus'], ['Amanos Temizlik', 'Osmaniye']],
  },
  {
    yol: 'yapi-prefabrik',
    ad: 'Yapı ve prefabrik',
    firma: 'Konarev',
    secim: 'Alıcı ölçüyü, metrekareyi ve teslim yerini yazar',
    baslik: 'Konteyner ve panel talebi sırada kaybolmasın',
    giris: 'Alıcı ölçüyü ve metrekareyi siteden yazar, isterse Arapça. Siz Türkçe yönetirsiniz, geciken talepte telefonunuza uyarı gelir.',
    aciklama: 'Konteyner, prefabrik, sandviç panel, profil ve yapı malzemesi üreticilerine katalog sitesi ve teklif takip paneli.',
    satirlar: [
      ['Alıcı neyi seçer', 'Ürünü, ölçüyü, adet ya da metrekareyi ve teslim yerini'],
      ['Teklif belgesinde ne olur', 'Birim fiyat, toplam, iskonto, teslim şekli ve üretim süresi, alıcının dilinde'],
      ['Siz ne görürsünüz', 'Hangi talebin beklediğini, hangi işin pazarlıkta olduğunu ve toplam tutarını'],
    ],
    talepler: [['Sham Contracting', 'Suriye'], ['Kosova Build', 'Kosova'], ['Asi İnşaat', 'Antakya']],
  },
  {
    yol: 'mutfak-esyasi',
    ad: 'Çelik mutfak eşyası',
    firma: 'Harlı',
    secim: 'Toptancı boy ve adet seçer, markasını tencerede dener',
    baslik: 'Toptancının talebi cevapsız kalmasın',
    giris: 'Toptancı model, boy ve adedi siteden seçer, isterse kendi markasını tencerenin üstünde görür. Talep panelinize düşer.',
    aciklama: 'Çelik tencere, çaydanlık, tepsi ve mutfak eşyası üreticilerine katalog sitesi ve teklif takip paneli.',
    satirlar: [
      ['Alıcı neyi seçer', 'Modeli, boyu, adedi ve ürüne basılacak markayı'],
      ['Teklif belgesinde ne olur', 'Birim fiyat, toplam, iskonto, teslim şekli ve üretim süresi, alıcının dilinde'],
      ['Siz ne görürsünüz', 'Bekleyen talepleri, en çok istenen modeli ve taleplerin hangi ülkeden geldiğini'],
    ],
    talepler: [['Al Noor Home', 'Irak'], ['Casa Forno', 'Romanya'], ['Yıldız Züccaciye', 'Mersin']],
  },
]

export const sektorBul = (yol: string) => SEKTORLER.find((s) => s.yol === yol)
export const demoYolu = (yol: string) => `/demo/${yol}`
