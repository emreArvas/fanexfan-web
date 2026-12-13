// Veri erişim katmanı.
//
// Şu an tüm veriler src/data altındaki yerel dosyalardan gelir.
// İleride C# (ASP.NET Core) API hazır olduğunda .env dosyasına
//   VITE_API_URL=https://api.fanexfan.com
// yazmanız yeterli: aşağıdaki fonksiyonlar otomatik olarak API'den okumaya başlar.
// Beklenen uç noktalar her fonksiyonun yanında yazılıdır.

import { productCategories } from '../data/products';
import { teamGroups, teamMembers } from '../data/team';
import { applicationAreas, company, contact, headlineStats, timeline } from '../data/company';
import type {
  ApplicationArea,
  CompanyInfo,
  ContactInfo,
  ContactRequest,
  ProductCategory,
  Stat,
  TeamGroup,
  TeamMember,
  TimelineItem,
} from '../types';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '');

async function get<T>(path: string, fallback: T): Promise<T> {
  if (!API_URL) return fallback;
  const res = await fetch(`${API_URL}${path}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`API hatası ${res.status}: ${path}`);
  return (await res.json()) as T;
}

/** GET /api/products/categories */
export const getProductCategories = (): Promise<ProductCategory[]> =>
  get('/api/products/categories', productCategories);

/** GET /api/products/categories/{slug} */
export const getProductCategory = async (slug: string): Promise<ProductCategory | undefined> =>
  API_URL
    ? get<ProductCategory | undefined>(`/api/products/categories/${encodeURIComponent(slug)}`, undefined)
    : productCategories.find((c) => c.slug === slug);

/** GET /api/company */
export const getCompany = (): Promise<CompanyInfo> => get('/api/company', company);

/** GET /api/company/stats */
export const getStats = (): Promise<Stat[]> => get('/api/company/stats', headlineStats);

/** GET /api/company/timeline */
export const getTimeline = (): Promise<TimelineItem[]> => get('/api/company/timeline', timeline);

/** GET /api/application-areas */
export const getApplicationAreas = (): Promise<ApplicationArea[]> =>
  get('/api/application-areas', applicationAreas);

/** GET /api/team */
export const getTeam = (): Promise<TeamMember[]> => get('/api/team', teamMembers);

/** GET /api/team/groups */
export const getTeamGroups = (): Promise<TeamGroup[]> => get('/api/team/groups', teamGroups);

/** GET /api/contact */
export const getContact = (): Promise<ContactInfo> => get('/api/contact', contact);

/**
 * POST /api/contact-requests
 * Backend yokken form gönderimi yalnızca doğrulama yapar ve başarılı sayılır.
 */
export async function sendContactRequest(req: ContactRequest): Promise<{ ok: true }> {
  if (!API_URL) {
    console.info('[Fanexfan] Backend bağlı değil; form verisi gönderilmedi:', req);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: true };
  }
  const res = await fetch(`${API_URL}/api/contact-requests`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error(`Form gönderilemedi (${res.status})`);
  return { ok: true };
}
