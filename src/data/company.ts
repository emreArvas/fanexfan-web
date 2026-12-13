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
  productVariantCount: '1.000+',
  // Not: mevcut sitede 50+, 60+ ve 120+ birlikte geçiyor. Doğrulanınca güncelleyin.
  exportCountryCount: '50+',
  customerCount: '10.000+',
  exportRegions: ['Avrupa', 'Orta Doğu', 'Afrika', 'Orta Asya'],
  certificates: [
    { code: 'TSE', title: 'TSE Belgeli', since: "1998'den beri" },
    { code: 'CE', title: 'CE Uygunluk', since: "2017'den beri" },
  ],
  referencesPdfUrl: 'docs/Fanexfan-Referanslar.pdf',
  productSelectorUrl: 'https://fanexfan.proselector.net/',
};

const yearsActive = new Date().getFullYear() - company.foundedYear;

export const headlineStats: Stat[] = [
  { value: yearsActive, suffix: 'yıl', label: "1978'den bu yana sektörde" },
  { value: 10000, suffix: 'm²', label: 'kapalı üretim tesisi' },
  { value: 1000, suffix: '+', label: 'farklı ürün çeşidi' },
  { value: 50, suffix: '+', label: 'ülkeye ihracat' },
  { value: 10000, suffix: '+', label: 'mutlu global müşteri' },
];

export const timeline: TimelineItem[] = [
  { year: 1978, title: 'Kuruluş', text: "Faneks Elektrik Motorları İstanbul'da kuruldu." },
  { year: 1993, title: '50+ ürün modeli', text: "Ürün gamımız 50'den fazla modele ulaştı." },
  { year: 1998, title: 'TSE belgesi', text: 'Üretim süreçlerimiz TSE standartlarında belgelendi.' },
  { year: 2002, title: 'Yurt dışına ilk satış', text: 'İlk yurt dışı satışlarımızla uluslararası pazarlara adım attık.' },
  { year: 2011, title: '10.000 m² tesis', text: '10.000 m² kapalı alanlı yeni tesisimize taşındık.' },
  { year: 2012, title: 'İhracat atağı', text: 'Düzenli ihracat faaliyetlerine başladık; ilk pazarlarımız Irak ve Cezayir oldu.' },
  { year: 2015, title: 'Üretimde büyüme', text: 'Üretim kapasitemizi genişlettik; aksiyel, salyangoz, hücreli fan ve ısı geri kazanım cihazı üretimine başladık.' },
  { year: 2016, title: 'İlk yurt dışı fuarı', text: 'İlk uluslararası fuarımıza katıldık.' },
  { year: 2017, title: 'CE belgesi', text: 'Ürünlerimiz CE uygunluk belgesi aldı.' },
  { year: 2018, title: '100+ kişilik ekip', text: "Ekibimiz 100 kişiyi aştı." },
  { year: 2020, title: '50+ ülke', text: "İhracat yaptığımız ülke sayısı 50'yi geçti." },
  { year: 2026, title: 'F300 sertifikası', text: "Duman tahliye fanlarımız, 300 °C'ye dayanımı belgeleyen F300 sertifikasını aldı." },
];

/** Ana sayfadaki kısa tarihçe için seçilen yıllar */
export const timelineHighlights = [1978, 1998, 2002, 2011, 2017, 2020, 2026];

export const applicationAreas: ApplicationArea[] = [
  {
    id: 1, title: 'Endüstriyel Tesisler', image: 'images/apps/endustriyel.jpg', tags: ['Industrial', 'Acidic Environment'],
    description: 'Fabrika egzozu; ısı, toz ve gaz tahliyesi. Asidik ve korozif ortamlar için özel çözümler.',
    productSlugs: ['radyal', 'aksiyel', 'hucreli'],
  },
  {
    id: 2, title: 'Konut & Banyo', image: 'images/apps/konut.jpg', tags: ['Residential', 'Bathroom', 'Wall & Window'],
    description: 'Mutfak ve banyo egzozu, duvar tipi fanlar, merkezi havalandırma.',
    productSlugs: ['kanal', 'aksiyel'],
  },
  {
    id: 3, title: 'Otel, Restoran & Kafe', image: 'images/apps/horeca.jpg', tags: ['HoReCa'],
    description: 'Mutfak davlumbaz egzozu, salon havalandırması, enerji tasarruflu taze hava.',
    productSlugs: ['hucreli', 'isi', 'santral'],
  },
  {
    id: 4, title: 'Otopark', image: 'images/apps/otopark.jpg', tags: ['Parking'],
    description: 'CO ve duman tahliyesi, jet fanlı kanalsız sistemler.',
    productSlugs: ['jet', 'duman', 'hucreli'],
  },
  {
    id: 5, title: 'Merdiven & Sığınak', image: 'images/apps/merdiven.jpg', tags: ['Staircase', 'Shelter'],
    description: 'Merdiven basınçlandırma, sığınak havalandırması, F300 belgeli duman tahliyesi.',
    productSlugs: ['duman', 'aksiyel'],
  },
  {
    id: 6, title: 'Çatı & Kanal Sistemleri', image: 'images/apps/cati.jpg', tags: ['Roof', 'Duct'],
    description: 'Çatıdan egzoz, kanal içi hava taşıma ve uzun kanal hatlarında yüksek basınçlı hava transferi.',
    productSlugs: ['cati', 'kanal', 'radyal'],
  },
  {
    id: 7, title: 'Sera & Tarım', image: 'images/apps/sera.jpg', tags: ['Greenhouse'],
    description: 'Sera iklimlendirme, geniş alanlarda hava sirkülasyonu, hayvan barınakları.',
    productSlugs: ['aksiyel', 'vantilator'],
  },
  {
    id: 8, title: 'Ticari Binalar & HVAC', image: 'images/apps/ticari.jpg', tags: ['Commercial', 'HVAC'],
    description: 'AVM, ofis, hastane ve okullarda klima santrali ve ısı geri kazanımlı havalandırma.',
    productSlugs: ['santral', 'isi', 'cati'],
  },
];

export const contact: ContactInfo = {
  companyName: 'FANEKS ELEKTRİK MOTORLARI SAN. TİC. A.Ş.',
  addressLines: [
    'Beylikdüzü OSB, Bakırcılar ve Pirinçciler San. Sit.',
    'Açelya Cad. No:25, 34520 Beylikdüzü / İstanbul',
  ],
  phone: '+90 212 697 48 30',
  phoneHref: 'tel:+902126974830',
  email: 'export@fanexfan.com',
  whatsapp: '+90 507 464 44 01',
  whatsappHref: 'https://wa.me/905074644401',
  workingHours: undefined, // Mevcut sitede yok; doğrulanınca ekleyin.
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Faneks+Elektrik+Motorlar%C4%B1%2C+A%C3%A7elya+Cad.+No%3A25%2C+Bak%C4%B1rc%C4%B1lar+ve+Pirin%C3%A7%C3%A7iler+Sanayi+Sitesi%2C+Beylikd%C3%BCz%C3%BC+OSB%2C+34520+Beylikd%C3%BCz%C3%BC%2F%C4%B0stanbul',
  // Mevcut sitedeki sosyal medya bağlantıları boş (#). Gerçek adresleri ekleyin.
  social: [],
};
