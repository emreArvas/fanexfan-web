import type { ApplicationArea, CompanyInfo, ContactInfo, Stat, TimelineItem } from '../types';

// Kaynak: mevcut fanexfan.com (about.html, timeline.html, references.html, contact.html)

export const company: CompanyInfo = {
  legalName: 'Faneks Elektrik Motorları San. Tic. A.Ş.',
  brand: 'FANEXFAN',
  foundedYear: 1978,
  tagline: 'Yarım asırlık güç, global havalandırma çözümlerinde.',
  intro:
    "Faneks Elektrik Motorları, 1978'de İstanbul'da elektrik motorları üreterek yola çıktı. Bugün endüstriyel tesislerden konutlara, AVM'lerden hastanelere kadar her ölçekte havalandırma çözümünü tasarlıyor, üretiyor ve dünyaya satıyoruz.",
  mission:
    'Farklı sektörler için yüksek kaliteli ve enerji verimli havalandırma çözümleri geliştirerek insanların daha sağlıklı, güvenli ve konforlu ortamlarda yaşamasını ve çalışmasını sağlamak.',
  vision:
    'Yenilikçilik, kalite ve müşteri memnuniyetiyle tanınan; global ölçekte tercih edilen bir havalandırma markası olmak.',
  values: [
    { title: 'Yenilikçilik', text: "Sürekli Ar-Ge ile yeni nesil, verimli fan tasarımları.", icon: 'spark' },
    { title: 'Güvenilirlik', text: 'Yarım asırlık tecrübe ve belgelenmiş üretim kalitesi.', icon: 'shield' },
    { title: 'Verimlilik', text: 'Düşük enerji tüketimi, yüksek performans.', icon: 'bolt' },
    { title: 'Mühendislik', text: 'Projeye özel çözümler ve teknik danışmanlık.', icon: 'gear' },
  ],
  facilityAreaM2: 10000,
  employeeCount: '100+',
  productVariantCount: '600+',
  // Not: mevcut sitede 50+, 60+ ve 120+ birlikte geçiyor. Doğrulanınca güncelleyin.
  exportCountryCount: '50+',
  customerCount: '5.000+',
  exportRegions: ['Avrupa', 'Orta Doğu', 'Afrika', 'Orta Asya'],
  certificates: [
    { code: 'TSE', title: 'TSE Belgeli', since: "1998'den beri" },
    { code: 'CE', title: 'CE Uygunluk', since: "2017'den beri" },
  ],
  referencesPdfUrl: 'https://www.fanexfan.com/assets/img/FANEXFAN_REFERANSLAR.pdf',
  productSelectorUrl: 'https://fanexfan.proselector.net/',
};

const yearsActive = new Date().getFullYear() - company.foundedYear;

export const headlineStats: Stat[] = [
  { value: yearsActive, suffix: 'yıl', label: "1978'den bu yana sektörde" },
  { value: 10000, suffix: 'm²', label: 'kapalı üretim tesisi' },
  { value: 600, suffix: '+', label: 'farklı ürün çeşidi' },
  { value: 50, suffix: '+', label: 'ülkeye ihracat' },
  { value: 5000, suffix: '+', label: '81 ilde mutlu müşteri' },
];

export const timeline: TimelineItem[] = [
  { year: 1978, text: 'Faneks Elektrik Motorları kuruldu.' },
  { year: 1993, text: 'Ürün yelpazesi 50 çeşide ulaştı.' },
  { year: 1998, text: 'Üretim süreçleri TSE standartlarında belgelendi.' },
  { year: 2002, text: 'İhracat kayıtlı satışlarla yurt dışı pazarlara açıldık.' },
  { year: 2011, text: '10.000 m² kapalı alanlı yeni tesisimize taşındık.' },
  { year: 2012, text: "İlk ihracatımızı Irak ve Cezayir'e gerçekleştirdik." },
  { year: 2015, text: 'Aksiyel, salyangoz, hücreli fan ve ısı geri kazanım üretimine başladık.' },
  { year: 2016, text: 'İlk uluslararası fuarımıza katıldık.' },
  { year: 2017, text: 'CE belgemizi aldık.' },
  { year: 2018, text: "Çalışan sayımız 100'ü aştı." },
  { year: 2020, text: "İhracat yaptığımız ülke sayısı 50'yi geçti." },
];

/** Ana sayfadaki kısa tarihçe için seçilen yıllar */
export const timelineHighlights = [1978, 1998, 2011, 2012, 2017, 2020];

export const applicationAreas: ApplicationArea[] = [
  { id: 1, title: 'Endüstriyel Tesisler', description: 'Fabrika egzozu, ısı, duman ve toz tahliyesi, solvent ve gaz emişi.', image: '/images/apps/endustriyel.jpg' },
  { id: 2, title: 'Konut Projeleri', description: 'Mutfak ve banyo egzozu, merkezi havalandırma, kazan dairesi.', image: '/images/apps/konut.jpg' },
  { id: 3, title: 'Ticari Binalar', description: 'AVM, otel, hastane ve okullarda HVAC hava sirkülasyonu.', image: '/images/apps/ticari.jpg' },
  { id: 4, title: 'Otopark & Ulaşım', description: 'Otoparklarda CO tahliyesi, metro ve tünel havalandırması.', image: '/images/apps/otopark.jpg' },
  { id: 5, title: 'Soğutma & İklim', description: 'Veri merkezleri, seralar, hayvan barınakları ve maden havalandırması.', image: '/images/apps/sogutma.jpg' },
];

export const contact: ContactInfo = {
  companyName: 'FANEKS ELEKTRİK MOTORLARI SAN. TİC. A.Ş.',
  addressLines: [
    'Beylikdüzü OSB, Bakırcılar ve Pirinçciler San. Sit.',
    'Açelya Cad. No:25, 34520 Beylikdüzü / İstanbul',
  ],
  phone: '+90 212 697 48 30',
  phoneHref: 'tel:+902126974830',
  email: 'info@fanexfan.com',
  workingHours: undefined, // Mevcut sitede yok; doğrulanınca ekleyin.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Faneks+Elektrik+Motorlar%C4%B1+Beylikd%C3%BCz%C3%BC',
  // Mevcut sitedeki sosyal medya bağlantıları boş (#). Gerçek adresleri ekleyin.
  social: [],
};
