import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from '../components/Icons';
import { FanMark } from '../components/Fan';
import { ApplicationsSection, PageHero, ProductCard } from '../components/sections';
import { useApi, usePageTitle } from '../hooks';
import { getApplicationAreas, getCompany, getProductCategories } from '../services/api';

const norm = (s: string) => s.toLocaleLowerCase('tr-TR');

export default function Products() {
  usePageTitle('Ürünler');
  const { data: products, loading, error } = useApi(getProductCategories);
  const { data: areas } = useApi(getApplicationAreas);
  const { data: company } = useApi(getCompany);
  const [params, setParams] = useSearchParams();
  const active = params.get('kategori') ?? 'tumu';
  const [q, setQ] = useState('');

  const list = useMemo(() => {
    if (!products) return [];
    const nq = norm(q.trim());
    return products.filter(
      (p) =>
        (active === 'tumu' || p.slug === active) &&
        (!nq || norm(`${p.name} ${p.summary} ${p.description}`).includes(nq)),
    );
  }, [products, active, q]);

  const setCat = (slug: string) => {
    if (slug === 'tumu') params.delete('kategori');
    else params.set('kategori', slug);
    setParams(params, { replace: true });
  };

  return (
    <>
      <PageHero image="images/stock/products-hero.jpg" crumb="Ürünler" eyebrow="Ürün Kataloğu" title={<>1.000+ ürün çeşidi,<br /><span className="o">tek üretici.</span></>}>
        <label className="searchbar">
          <Search width={18} height={18} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ürün adı veya kategori ara…" aria-label="Ürün ara" />
        </label>
      </PageHero>

      <section className="prods">
        <div className="wrap">
          <div className="filters" role="tablist" aria-label="Kategoriler">
            <button className={`chip ${active === 'tumu' ? 'on' : ''}`} onClick={() => setCat('tumu')}>Tümü</button>
            {products?.map((p) => (
              <button key={p.slug} className={`chip ${active === p.slug ? 'on' : ''}`} onClick={() => setCat(p.slug)}>{p.shortName}</button>
            ))}
          </div>

          {loading && <p className="muted">Yükleniyor…</p>}
          {error && <p className="muted">Ürünler yüklenemedi. Lütfen daha sonra tekrar deneyin.</p>}
          {!loading && list.length === 0 && <p className="muted">Aramanıza uygun ürün bulunamadı.</p>}

          <div className="pgrid">
            {list.map((p, i) => (<ProductCard key={p.slug} p={p} index={products!.indexOf(p)} variant={i === 0 && active === 'tumu' && !q ? 'hl' : ''} />))}
          </div>

          {company && (
            <div className="selector">
              <div>
                <h3>Hangi fan size uygun?</h3>
                <p>Debi ve basınç değerlerini girin, Pro Selector ürün seçim aracımız projenize en uygun modeli teknik verileriyle birlikte önersin.</p>
              </div>
              <a className="btn btn-o" href={company.productSelectorUrl} target="_blank" rel="noreferrer">Pro Selector'ı Aç <ArrowRight /></a>
              <div className="selector-fan"><FanMark className="spin-slow" /></div>
            </div>
          )}
        </div>
      </section>

      {areas && <ApplicationsSection areas={areas} />}
    </>
  );
}
