import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { FanMark } from './Fan';
import { asset } from '../utils/asset';
import { ArrowRight, Close, Menu } from './Icons';
import { company, contact } from '../data/company';
import { productCategories } from '../data/products';

const NAV = [
  { to: '/', label: 'Ana Sayfa', end: true },
  { to: '/hakkimizda', label: 'Hakkımızda' },
  { to: '/ekibimiz', label: 'Ekibimiz' },
  { to: '/urunler', label: 'Ürünler' },
  { to: '/#uygulama-alanlari', label: 'Uygulama Alanları', hash: true },
  { to: asset(company.referencesPdfUrl), label: 'Referanslar', external: true },
  { to: '/iletisim', label: 'İletişim' },
];

export function Logo({ full = false }: { full?: boolean }) {
  return (
    <Link to="/" className={`logo${full ? ' logo-full' : ''}`} aria-label="Fanexfan ana sayfa">
      <FanMark color="#e26216" />
      <img
        className="logo-img"
        src={asset(full ? 'images/brand/logo-full.png' : 'images/brand/logo.png')}
        alt="Fanexfan"
      />
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const links = NAV.map((n) =>
    n.external ? (
      <a key={n.label} href={n.to} target="_blank" rel="noreferrer">{n.label}</a>
    ) : n.hash ? (
      <Link key={n.label} to={n.to}>{n.label}</Link>
    ) : (
      <NavLink key={n.label} to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'on' : '')}>{n.label}</NavLink>
    ),
  );

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      <div className="wrap">
        <Logo />
        <nav className="menu" aria-label="Ana menü">{links}</nav>
        <div className="tools">
          <span className="lang" title="İngilizce sürüm yakında">TR · EN</span>
          <Link to="/iletisim" className="btn btn-o">Teklif Al <ArrowRight /></Link>
        </div>
        <button className="burger" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <Close /> : <Menu />}
        </button>
      </div>
      <div className="drawer" hidden={!open} onClick={(e) => (e.target as HTMLElement).closest('a') && setOpen(false)}>
        <nav aria-label="Mobil menü">{links}</nav>
        <Link to="/iletisim" className="btn btn-o">Teklif Al <ArrowRight /></Link>
        <a className="drawer-phone" href={contact.phoneHref}>{contact.phone}</a>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="grid">
          <div>
            <Logo full />
            <p style={{ marginTop: 20, maxWidth: 320 }}>
              {company.legalName} {company.foundedYear}'den bu yana endüstriyel havalandırma ve fan sistemleri üretiyor.
            </p>
            {contact.social.length > 0 && (
              <div className="soc">{contact.social.map((s) => (<a key={s.name} href={s.url} target="_blank" rel="noreferrer">{s.name}</a>))}</div>
            )}
          </div>
          <div>
            <h5>Kurumsal</h5>
            <ul>
              <li><Link to="/hakkimizda">Hakkımızda</Link></li>
              <li><Link to="/ekibimiz">Ekibimiz</Link></li>
              <li><Link to="/hakkimizda#tarihce">Tarihçemiz</Link></li>
              <li><Link to="/hakkimizda#faaliyet-haritasi">Faaliyet Haritamız</Link></li>
              <li><a href={asset(company.referencesPdfUrl)} target="_blank" rel="noreferrer">Referanslar (PDF)</a></li>
            </ul>
          </div>
          <div>
            <h5>Ürünler</h5>
            <ul>
              {productCategories.slice(0, 5).map((c) => (<li key={c.slug}><Link to={`/urunler/${c.slug}`}>{c.name}</Link></li>))}
              <li><Link to="/urunler">Tüm Ürünler →</Link></li>
            </ul>
          </div>
          <div>
            <h5>İletişim</h5>
            <p>{contact.addressLines.map((l) => (<span key={l} style={{ display: 'block' }}>{l}</span>))}</p>
            <p className="foot-contact">
              <a href={contact.phoneHref}>{contact.phone}</a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
        </div>
        <div className="bot">
          <span>© {new Date().getFullYear()} {company.legalName}</span>
          <span>Gizlilik · Kullanım Koşulları · KVKK</span>
        </div>
      </div>
    </footer>
  );
}

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    // Bölüm veriler yüklendikten sonra oluşuyor; hazır olana kadar kısa aralıklarla dene.
    let tries = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        window.clearInterval(timer);
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (++tries > 40) {
        window.clearInterval(timer);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [pathname, hash, key]);
  return null;
}

export default function Layout() {
  return (
    <>
      <ScrollManager />
      <a href="#main" className="skip">İçeriğe geç</a>
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}
