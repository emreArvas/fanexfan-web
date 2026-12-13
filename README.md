# Fanexfan Web (React)

Fanexfan kurumsal sitesinin yeni frontend'i. Vite, React 19, TypeScript ve React Router ile yazıldı. Şimdilik backend yok.

## Çalıştırma

Node.js 20 veya üstü gerekir.

```bash
npm install
npm run dev       # geliştirme sunucusu: http://localhost:5173
npm run build     # üretim derlemesi: dist/ klasörüne
npm run preview   # derlenmiş siteyi yerelde açar
```

## Sayfalar

| Adres | Sayfa |
|---|---|
| `/` | Ana sayfa |
| `/hakkimizda` | Kurumsal, tarihçe, faaliyet haritası, tesis |
| `/urunler` | Ürün kataloğu (`?kategori=aksiyel` ile filtrelenebilir) |
| `/urunler/:slug` | Ürün grubu detayı |
| `/iletisim` | İletişim ve teklif formu (`?urun=jet` ile ürün önceden seçilir) |

## Klasör yapısı

```
src/
  types/        Veri tipleri (C# DTO sözleşmesi olarak kullanılabilir)
  data/         Şimdilik tüm içerik burada: ürünler, şirket bilgisi, tarihçe, iletişim
  services/     api.ts: verinin tek giriş noktası (yerel veri veya API)
  hooks/        useApi, sayaç, parallax, ekrana girince belirme
  components/   Menü, footer, fan animasyonları, ortak bölümler
  pages/        Sayfalar
  styles/       global.css
public/images/  Ürün, stok ve uygulama alanı fotoğrafları
```

## İleride C# backend eklemek

Sayfalar veriyi doğrudan `src/data`'dan değil, `src/services/api.ts` üzerinden alır.
API hazır olduğunda `.env` dosyasına `VITE_API_URL=...` yazmak yeterlidir. Beklenen uç noktalar:

| Metot | Uç nokta | Dönen tip |
|---|---|---|
| GET | `/api/products/categories` | `ProductCategory[]` |
| GET | `/api/products/categories/{slug}` | `ProductCategory` |
| GET | `/api/company` | `CompanyInfo` |
| GET | `/api/company/stats` | `Stat[]` |
| GET | `/api/company/timeline` | `TimelineItem[]` |
| GET | `/api/application-areas` | `ApplicationArea[]` |
| GET | `/api/contact` | `ContactInfo` |
| POST | `/api/contact-requests` | gövde: `ContactRequest` |

Tipler `src/types/index.ts` içindedir. Şu an iletişim formu doğrulama yapar ama mesajı hiçbir yere göndermez.

## Yapılacaklar / doğrulanacak içerik

- İhracat yapılan ülke sayısı (eski sitede 50+, 60+ ve 120+ birlikte geçiyor). Şu an 50+ kullanılıyor: `src/data/company.ts`.
- Çalışma saatleri ve sosyal medya hesapları eski sitede yok. Varsa `src/data/company.ts` içine ekleyin.
- Tanıtım filmi: `public/videos/tanitim.mp4` ekleyip `Home.tsx` içindeki `VideoModal`'a `src` verin. Ana sayfa arka plan videosu için `Home.tsx` içinde yorum satırı olarak hazır bir `<video>` etiketi var.
- Üretim tesisi fotoğrafı geçicidir: `public/images/company/tesis-gecici.jpg`.
- Dekoratif fanlar ve yedek parçalar için ürün fotoğrafı yok, şimdilik çizim gösteriliyor.
- Ürün açıklamaları genel tanıtım metinleridir. Teknik değerler katalogdan eklenmelidir.
- İngilizce sürüm (TR · EN düğmesi şimdilik pasif).
- Gizlilik ve KVKK sayfaları.

## Görseller

- Ürün ve uygulama alanı fotoğrafları: mevcut fanexfan.com sitesinden.
- Stok fotoğraflar: Pexels (Pexels Lisansı, ücretsiz ticari kullanım). Kaynaklar:
  apps/horeca 21661595, apps/sera 2886937, apps/merdiven 4230833, apps/cati 7396978,
  hero-blades 25285744, video-poster 15817655, story-fan 1374448, band-grille 36285830,
  apps/endustriyel 32032996, cta-turbine 16160818, about-hero 19716542, products-hero 39835128,
  contact-hero 37913513 (`https://www.pexels.com/photo/<numara>/`).

## Yayına alma

`npm run build` ile oluşan `dist/` klasörü herhangi bir statik barındırmaya yüklenebilir.
React Router kullanıldığı için sunucunun bilinmeyen adresleri `index.html`'e yönlendirmesi gerekir (Netlify/Vercel'de otomatik, IIS'te URL Rewrite kuralı).

## Önizleme derlemesi (alt klasör / dosya barındırma)

Sunucuda yönlendirme kuralı ayarlayamıyorsanız adresleri `#/urunler` biçiminde kullanan bir derleme alabilirsiniz:

```bash
VITE_ROUTER=hash npx vite build --base ./
```
