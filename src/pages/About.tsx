import { valueIcons } from '../components/Icons';
import { CtaSection, PageHero, QuoteBand, WorldMapSection } from '../components/sections';
import { Eyebrow, Reveal, StatsBar } from '../components/ui';
import { useApi, usePageTitle } from '../hooks';
import { getCompany, getStats, getTimeline } from '../services/api';
import { asset } from '../utils/asset';

export default function About() {
  usePageTitle('Hakkımızda');
  const { data: company } = useApi(getCompany);
  const { data: stats } = useApi(getStats);
  const { data: timeline } = useApi(getTimeline);

  return (
    <>
      <PageHero
        image="images/stock/about-hero.jpg"
        crumb="Hakkımızda"
        eyebrow="Kurumsal"
        title={<>Yarım asırlık güç,<br /><span className="o">global</span> havalandırma çözümleri.</>}
      >
        <p className="lead" style={{ maxWidth: 640 }}>
          1978'den bu yana fan ve havalandırma sistemlerini tasarlıyor, üretiyor ve dünyanın dört bir yanına ulaştırıyoruz.
          Üretimden satışa, zincirin her halkası bizde.
        </p>
      </PageHero>

      <section className="mv">
        <div className="wrap">
          {stats && <StatsBar stats={stats} className="standalone" />}
          {company && (
            <>
              <div className="mv-grid">
                <Reveal className="mvc"><span className="big">01</span><Eyebrow>Misyonumuz</Eyebrow><h3>Daha sağlıklı yaşam ve çalışma alanları</h3><p>{company.mission}</p></Reveal>
                <Reveal className="mvc" delay={120}><span className="big">02</span><Eyebrow>Vizyonumuz</Eyebrow><h3>Dünyanın önde gelen havalandırma markalarından biri olmak</h3><p>{company.vision}</p></Reveal>
              </div>
              <div className="values">
                {company.values.map((v, i) => {
                  const Icon = valueIcons[v.icon];
                  return (<Reveal className="val" key={v.title} delay={i * 80}><Icon /><h4>{v.title}</h4><p>{v.text}</p></Reveal>);
                })}
              </div>
            </>
          )}
        </div>
      </section>

      <QuoteBand />

      <section className="vtl" id="tarihce">
        <div className="wrap">
          <Reveal className="center-head">
            <Eyebrow center>Tarihçemiz</Eyebrow>
            <h2>1978'den bugüne</h2>
            <p className="lead">Her yıl biraz daha büyüyen bir hikâye.</p>
          </Reveal>
          <div className="vt">
            {timeline?.map((t, i, arr) => (
              <Reveal key={t.year} className={`vrow ${i % 2 ? 'r' : 'l'} ${i === arr.length - 1 ? 'now' : ''}`}>
                <div className="card"><b>{t.year}</b>{t.title && <h4>{t.title}</h4>}<p>{t.text}</p></div>
                <div className="dot" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {company && <WorldMapSection regions={company.exportRegions} id="faaliyet-haritasi" />}

      <section className="facility">
        <div className="wrap">
          <div className="grid">
            <Reveal className="fbox">
              {/* TODO: Gerçek fabrika fotoğrafı veya drone videosu ile değiştirin */}
              <img className="kb" src={asset('images/company/tesis-gecici.jpg')} alt="Üretim ve depo alanı" loading="lazy" />
              <div className="phshade" />
            </Reveal>
            <Reveal delay={120}>
              <Eyebrow>Üretim Tesisimiz</Eyebrow>
              <h2>Her fan, <em>kendi çatımız</em> altında üretilir.</h2>
              <p className="lead">
                İstanbul Beylikdüzü OSB'deki tesisimizde motor, pervane ve gövde üretiminden montaj ve teste kadar tüm süreçleri
                kendimiz yönetiyoruz.
              </p>
              <div className="flist">
                <div><b>10.000 m²</b><span>Kapalı üretim alanı</span></div>
                <div><b>{company?.employeeCount}</b><span>Çalışan</span></div>
                <div><b>{company?.productVariantCount}</b><span>Ürün çeşidi</span></div>
                <div><b>TSE · CE</b><span>Belgeli üretim</span></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
