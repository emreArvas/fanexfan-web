import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import worldMapSvg from './world-map.svg?raw';
import { FanMark, FlowLines } from './Fan';
import { ArrowRight, Close, Play, productLineIcons } from './Icons';
import { Eyebrow, ParallaxImage, Reveal } from './ui';
import { contact } from '../data/company';
import { productCategories } from '../data/products';
import type { ApplicationArea, ProductCategory } from '../types';
import { asset } from '../utils/asset';

/** İç sayfaların fotoğraflı üst alanı */
export function PageHero({ image, crumb, eyebrow, title, children }: {
  image: string; crumb: string; eyebrow: string; title: ReactNode; children?: ReactNode;
}) {
  return (
    <section className="phero photo">
      <div className="hbg"><img src={asset(image)} alt="" /></div>
      <div className="hshade" />
      <FlowLines h={600} />
      <div className="wrap phero-inner">
        <div className="crumb"><Link to="/">Ana Sayfa</Link> / {crumb}</div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}

export function ProductCard({ p, index, variant = '' }: { p: ProductCategory; index: number; variant?: string }) {
  const Icon = productLineIcons[p.slug];
  return (
    <Link to={`/urunler/${p.slug}`} className={`pc ${variant}`}>
      <div className="img">
        <span className="no">{String(index + 1).padStart(2, '0')}</span>
        {p.image ? <img src={asset(p.image)} alt={p.name} loading="lazy" /> : Icon ? <Icon className="line-icon" /> : null}
      </div>
      <div className="bd">
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
      </div>
      <span className="go"><ArrowRight width={18} height={18} /></span>
    </Link>
  );
}

export function WorldMapSection({ regions, id }: { regions: string[]; id?: string }) {
  return (
    <section className="world" id={id}>
      <div className="wrap">
        <Reveal className="head">
          <div>
            <Eyebrow>Faaliyet Haritamız</Eyebrow>
            <h2>İstanbul'da üretilir,<br /><em>dünyada</em> çalışır.</h2>
          </div>
          <p className="lead">
            2012'de Irak ve Cezayir'e yaptığımız ilk ihracattan bugüne; {regions.join(', ').replace(/, ([^,]*)$/, ' ve $1')} başta
            olmak üzere 50'den fazla ülkede projelere fan sağlıyoruz.
          </p>
        </Reveal>
        <Reveal className="mapbox">
          <div className="map-svg" dangerouslySetInnerHTML={{ __html: worldMapSvg }} />
          <div className="hqcard">Merkez & Fabrika<small>İstanbul, Türkiye</small></div>
          <div className="regions">{regions.map((r) => (<span key={r}><b>●</b>{r}</span>))}</div>
          <div className="legend">
            <span><i className="lg-hq" />Merkez: İstanbul</span>
            <span><i className="lg-hi" />Başlıca ihracat bölgeleri</span>
            <span><i className="lg-ot" />Diğer pazarlar</span>
          </div>
        </Reveal>
        <div className="rlist">{regions.map((r) => (<span key={r}>{r}</span>))}</div>
      </div>
    </section>
  );
}

export function ApplicationsSection({ areas }: { areas: ApplicationArea[] }) {
  return (
    <section className="apps" id="uygulama-alanlari">
      <div className="wrap">
        <Reveal>
          <Eyebrow>Uygulama Alanları</Eyebrow>
          <h2>Havanın hareket ettiği <em>her yerde</em></h2>
        </Reveal>
        <div className="agrid">
          {areas.map((a, i) => (
            <Reveal key={a.id} className="ac" delay={i * 80}>
              <img className="art" src={asset(a.image)} alt="" loading="lazy" />
              <span className="n">{String(i + 1).padStart(2, '0')}</span>
              <h4>{a.title}</h4>
              <p>{a.description}</p>
              <div className="ac-tags">
                {a.productSlugs.map((s) => productCategories.find((pc) => pc.slug === s)).filter((pc) => pc !== undefined).map((pc) => (
                  <Link key={pc.slug} to={`/urunler/${pc.slug}`}>{pc.name}</Link>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteBand() {
  return (
    <section className="band">
      <ParallaxImage src={asset('images/stock/band-grille.jpg')} speed={0.18} />
      <div className="bshade" />
      <div className="wrap">
        <Reveal>
          <Eyebrow>Fanexfan Mühendisliği</Eyebrow>
          <p className="big">Yarım asırdır<br /><em>havayı hareket ettiren</em> güç.</p>
          <div className="bstats">
            <span><b>1978</b>kuruluş</span>
            <span><b>10.000 m²</b>üretim alanı</span>
            <span><b>100+</b>çalışan</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section className="cta">
      <div className="wrap">
        <Reveal className="box">
          <img className="ctabg" src={asset('images/stock/cta-turbine.jpg')} alt="" loading="lazy" />
          <div className="bgfan"><FanMark color="#111" className="" /></div>
          <div>
            <h2>Projeniz için doğru fanı birlikte seçelim.</h2>
            <p>Mühendislerimiz debi, basınç ve ses ihtiyaçlarınıza göre en verimli çözümü önersin.</p>
          </div>
          <div className="act">
            <span className="act-lbl">Hemen arayın</span>
            <a className="ph" href={contact.phoneHref}>{contact.phone}</a>
            <Link to="/iletisim" className="btn btn-d">Teklif Formu <ArrowRight /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Tanıtım filmi penceresi.
 * Film hazır olduğunda public/videos/tanitim.mp4 olarak ekleyin ya da src'yi YouTube/Vimeo adresiyle değiştirin.
 */
export function VideoModal({ open, onClose, src }: { open: boolean; onClose: () => void; src?: string }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Tanıtım filmi" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Kapat"><Close /></button>
        {src ? (
          <video src={src} controls autoPlay playsInline />
        ) : (
          <div className="video-soon" style={{ background: `center/cover url(${asset('images/stock/video-poster.jpg')})` }}>
            <Play width={40} height={40} />
            <h3>Tanıtım filmi yakında</h3>
            <p>Fabrikamızı ve üretim sürecimizi anlatan film hazırlanıyor.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function useVideoModal() {
  const [open, setOpen] = useState(false);
  return { open, show: () => setOpen(true), hide: () => setOpen(false) };
}
