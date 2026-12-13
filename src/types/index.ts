// Ortak veri tipleri.
// İleride C# (ASP.NET Core) API eklendiğinde bu tipler DTO sözleşmesi olarak kullanılabilir.

export type ProductCategorySlug =
  | 'hucreli'
  | 'santral'
  | 'radyal'
  | 'duman'
  | 'isi'
  | 'kanal'
  | 'cati'
  | 'aksiyel'
  | 'vantilator'
  | 'jet'
  | 'dekoratif'
  | 'yedek';

export interface ProductCategory {
  id: number;
  slug: ProductCategorySlug;
  name: string;
  /** Filtre çiplerinde kullanılan kısa ad */
  shortName: string;
  summary: string;
  description: string;
  /** Kategori görseli; yoksa çizim ikonu gösterilir */
  image?: string;
  /** Mevcut sitedeki filtre anahtarı (fanexfan.com/projects-2.html?filter=...) */
  legacyFilter: string;
  features: string[];
  applications: string[];
}

export interface Stat {
  value: number;
  /** Binlik ayraç gibi biçimlendirme ve son ek */
  suffix: string;
  label: string;
}

export interface TimelineItem {
  year: number;
  title?: string;
  text: string;
}

export interface ApplicationArea {
  id: number;
  title: string;
  description: string;
  image: string;
  /** Dosyadaki "Categories by applications" karşılıkları (EN) */
  tags?: string[];
  /** Bu alanda kullanılan ürün gruplarının slug'ları (src/data/products.ts ile aynı) */
  productSlugs: string[];
}

export interface CompanyInfo {
  legalName: string;
  brand: string;
  foundedYear: number;
  tagline: string;
  intro: string;
  mission: string;
  vision: string;
  values: { title: string; text: string; icon: 'spark' | 'shield' | 'bolt' | 'gear' }[];
  facilityAreaM2: number;
  employeeCount: string;
  productVariantCount: string;
  exportCountryCount: string;
  customerCount: string;
  exportRegions: string[];
  certificates: { code: string; title: string; since: string }[];
  referencesPdfUrl: string;
  productSelectorUrl: string;
}

export interface ContactInfo {
  companyName: string;
  addressLines: string[];
  phone: string;
  phoneHref: string;
  email: string;
  whatsapp: string;
  whatsappHref: string;
  /** Doğrulanmadı: mevcut sitede çalışma saati yok */
  workingHours?: string;
  mapUrl: string;
  social: { name: string; url: string }[];
}

export interface ContactRequest {
  fullName: string;
  company?: string;
  email: string;
  phone?: string;
  country?: string;
  productSlug?: string;
  message: string;
}

export type TeamGroupKey = 'yonetim' | 'teknik' | 'yurtici' | 'ihracat';

export interface TeamMember {
  id: number;
  name: string;
  /** Türkçe unvan */
  title: string;
  /** İngilizce unvan (EN sürüm için) */
  titleEn: string;
  group: TeamGroupKey;
  photo: string;
}

export interface TeamGroup {
  key: TeamGroupKey;
  name: string;
  description: string;
}
