import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, productLineIcons } from '../components/Icons';
import { CtaSection, ProductCard } from '../components/sections';
import { Eyebrow } from '../components/ui';
import { useApi, usePageTitle } from '../hooks';
import { getProductCategories, getProductCategory } from '../services/api';
import NotFound from './NotFound';
import { applicationAreas } from '../data/company';
import { asset } from '../utils/asset';

export default function ProductDetail() {
  const { slug = '' } = useParams();
  const { data: p, loading } = useApi(() => getProductCategory(slug), [slug]);
  const { data: all } = useApi(getProductCategories);
  usePageTitle(p?.name ?? 'Ürün');

  if (loading) return <div className="page-pad"><div className="wrap muted">Yükleniyor…</div></div>;
  if (!p) return <NotFound />;

  const Icon = productLineIcons[p.slug];
  // Uygulama Alanları bölümüyle aynı eşleşme: bu ürünün kullanıldığı alanlar
  const areas = applicationAreas.filter((a) => a.productSlugs.includes(p.slug));
  const others = all?.filter((o) => o.slug !== p.slug).slice(0, 4) ?? [];

  return (
    <>
      <section className="pdetail">
        <div className="wrap">
          <div className="crumb"><Link to="/">Ana Sayfa</Link> / <Link to="/urunler">Ürünler</Link> / {p.name}</div>
          <div className="pd-grid">
            <div className="pd-img">{p.image ? <img src={asset(p.image)} alt={p.name} /> : Icon ? <Icon className="line-icon" /> : null}</div>
            <div>
              <Eyebrow>Ürün Grubu</Eyebrow>
              <h1>{p.name}</h1>
              <p className="lead">{p.description}</p>
              <h4>Öne çıkan özellikler</h4>
              <ul className="checks">{p.features.map((f) => (<li key={f}><Check width={18} height={18} />{f}</li>))}</ul>
              <h4>Kullanım alanları</h4>
              <div className="tags">
                {areas.length > 0
                  ? areas.map((a) => (<Link key={a.id} to="/#uygulama-alanlari">{a.title}</Link>))
                  : p.applications.map((a) => (<span key={a}>{a}</span>))}
              </div>
              <div className="ctas">
                <Link to={`/iletisim?urun=${p.slug}`} className="btn btn-o">Bu ürün için teklif al <ArrowRight /></Link>
                <a className="btn btn-g" href="https://fanexfan.proselector.net/" target="_blank" rel="noreferrer">Teknik seçim aracı</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="prods compact">
        <div className="wrap">
          <h2 className="h-sm">Diğer ürün grupları</h2>
          <div className="pgrid">{others.map((o) => (<ProductCard key={o.slug} p={o} index={all!.indexOf(o)} />))}</div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
