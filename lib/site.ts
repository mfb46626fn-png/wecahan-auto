export const SITE_URL = 'https://auto.wecahan.com'
export const MAIL = 'info@wecahan.com'
export const WHATSAPP = 'https://wa.me/905422176903'
export const WHATSAPP_GORUNEN = '0542 217 69 03'
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID_CENTER || 'G-TPYGPBQ09T'
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID_CENTER || 'w1szy8gv36'

// Kuruluş fiyatından yararlanan firma sayısı. Her satışta 1 artırın: 3 olunca site kendiliğinden normal fiyata geçer.
export const KURULUS_YERI = 3
export const DOLAN_YER: number = 0
export const KURULUS_ACIK = DOLAN_YER < KURULUS_YERI
