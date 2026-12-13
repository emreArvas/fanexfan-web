import type { TeamGroup, TeamMember } from '../types';

// Kaynak: Fanexfan'ın paylaştığı ekip fotoğrafları ve unvanlar (Aralık 2026).

export const teamGroups: TeamGroup[] = [
  { key: 'yonetim', name: 'Yönetim', description: 'Şirketin yönünü belirleyen ve büyümesine liderlik eden ekip.' },
  { key: 'teknik', name: 'Teknik & Üretim', description: 'Tasarımdan üretim hattına kadar her fanın arkasındaki mühendislik.' },
  { key: 'yurtici', name: 'Yurt İçi Satış', description: "81 ildeki müşterilerimizin projelerine çözüm üreten ekip." },
  { key: 'ihracat', name: 'İhracat', description: "Fanexfan'ı 50'den fazla ülkeye ulaştıran ekip." },
];

export const teamMembers: TeamMember[] = [
  { id: 1, name: 'Rıdvan Kara', title: 'CEO', titleEn: 'CEO', group: 'yonetim', photo: 'images/team/ridvan-kara.jpg' },
  { id: 2, name: 'Burhan Çetin', title: 'Genel Müdür', titleEn: 'General Manager', group: 'yonetim', photo: 'images/team/burhan-cetin.jpg' },
  { id: 10, name: 'Yasin Doğan', title: 'Genel Müdür Yardımcısı', titleEn: 'Deputy General Manager', group: 'yonetim', photo: 'images/team/yasin-dogan.jpg' },
  { id: 3, name: 'Behçet Şallı', title: 'Teknik Müdür', titleEn: 'Technical Manager', group: 'teknik', photo: 'images/team/behcet-salli.jpg' },
  { id: 4, name: 'Arzu Karabacak', title: 'Teknik Departman, Mühendis', titleEn: 'Technical Department, Engineer', group: 'teknik', photo: 'images/team/arzu-karabacak.jpg' },
  { id: 11, name: 'Hüseyin Altın', title: 'Üretim Müdürü', titleEn: 'Production Manager', group: 'teknik', photo: 'images/team/huseyin-altin.jpg' },
  { id: 5, name: 'Dilek Kılıç', title: 'Yurt İçi Satış', titleEn: 'Domestic Sales', group: 'yurtici', photo: 'images/team/dilek-kilic.jpg' },
  { id: 6, name: 'Burak Çetin', title: 'Yurt İçi Satış', titleEn: 'Domestic Sales', group: 'yurtici', photo: 'images/team/burak-cetin.jpg' },
  { id: 7, name: 'Akif Kara', title: 'Yurt İçi Satış', titleEn: 'Domestic Sales', group: 'yurtici', photo: 'images/team/akif-kara.jpg' },
  { id: 8, name: 'Muhammed Halıcı', title: 'İhracat Operasyonları', titleEn: 'Export Operations', group: 'ihracat', photo: 'images/team/muhammed-halici.jpg' },
  { id: 9, name: 'Yalçın Memmedli', title: 'İhracat Sorumlusu', titleEn: 'Export Executive', group: 'ihracat', photo: 'images/team/yalcin-memmedli.jpg' },
];
