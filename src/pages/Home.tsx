import { Link } from 'react-router-dom';
import { FlowLines } from '../components/Fan';
import { ArrowRight, Bulb, Factory, Flask, Globe, Play, Wrench } from '../components/Icons';
import { ApplicationsSection, CtaSection, ProductCard, QuoteBand, VideoModal, WorldMapSection, useVideoModal } from '../components/sections';
import { Eyebrow, Reveal, StatsBar } from '../components/ui';
import { timelineHighlights } from '../data/company';
import { useApi, usePageTitle } from '../hooks';
import { getApplicationAreas, getCompany, getProductCategories, getStats, getTimeline } from '../services/api';
import { asset } from '../utils/asset';

const CHAIN = [
  { Icon: Bulb, title: 'Ar-Ge & Tasarım', text: 'Projeye özel mühendislik ve enerji verimli tasarım' },
  { Icon: Factory, title: 'Üretim', text: '10.000 m² kapalı alanda kendi tesisimizde' },
  { Icon: Flask, title: 'Kalite & Test', text: 'TSE ve CE standartlarında kontrol' },
  { Icon: Globe, title: 'Satış & İhracat', text: "81 il ve 50'den fazla ülkeye teslimat" },
  { Icon: Wrench, title: 'Satış Sonrası', text: 'Teknik destek ve yedek parça hizmeti' },
];

export default function Home() {
  usePageTitle('');
  const video = useVideoModal();
  const { data: stats } = useApi(getStats);
  const { data: company } = useApi(getCompany);
  const { data: products } = useApi(getProductCategories);
  const { data: areas } = useApi(getApplicationAreas);
  const { data: timeline } = useApi(getTimeline);

  return (
    <>
      {/* HERO */}
      <section className="hero photo">
        {/* Video hazır olduğunda: <video className="hbg-video" src="/videos/hero.mp4" autoPlay muted loop playsInline poster="/images/stock/hero-blades.jpg" /> */}
        <div className="hbg"><img src={asset('images/stock/hero-blades.jpg')} alt="" fetchPriority="high" /></div>
        <div className="hshade" />
        <FlowLines />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <span className="badge"><i>1978</i> Yarım asırlık havalandırma mühendisliği</span>
            <h1>Your <span className="o">Clean Air</span><br />All What We care<br /><span className="thin">Since 1978.</span></h1>
            <p className="lead">
              Fanexfan; Ar-Ge'den üretime, satıştan satış sonrası desteğe kadar her aşamayı kendi bünyesinde yöneten bir Türk
              fan üreticisi. İstanbul'daki 10.000 m² tesisimizde ürettiğimiz fanlar bugün 50'den fazla ülkede çalışıyor.
            </p>
            <div className="ctas">
              <Link to="/hakkimizda" className="btn btn-o">Hikayemizi Keşfedin <ArrowRight /></Link>
              <Link to="/urunler" className="btn btn-g">Ürün Kataloğu</Link>
            </div>
          </div>
          <div className="hside">
            <button className="vidcard" onClick={video.show} aria-label="Tanıtım filmini izle">
              <img src={asset('images/stock/video-poster.jpg')} alt="" />
              <span className="live"><b />VİDEO</span>
              <span className="cap"><b>Fanexfan tanıtım filmi</b>1978’den bugüne, 60 saniyede</span>
              <span className="play"><Play width={18} height={18} /></span>
            </button>
            <div className="tag t1"><b>{company?.exportCountryCount ?? '50+'}</b>ülkeye ihracat</div>
            <div className="tag t2"><b>{company?.productVariantCount ?? '1.000+'}</b>ürün çeşidi</div>
          </div>
        </div>
        <div className="scroll">KAYDIR<span /></div>
      </section>
      <VideoModal open={video.open} onClose={video.hide} />

      {/* STATS */}
      <section className="stats"><div className="wrap">{stats && <StatsBar stats={stats} />}</div></section>

      {/* STORY */}
      <section className="story">
        <div className="wrap">
          <div className="grid">
            <Reveal>
              <Eyebrow>Biz Kimiz</Eyebrow>
              <div className="year">1978<small>KURULUŞ YILIMIZ</small></div>
              <h2 className="story-h">Küçük bir atölyeden <em>global</em> bir havalandırma markasına.</h2>
              <p className="lead">{company?.intro}</p>
              <div className="quote">“{company?.tagline}”</div>
            </Reveal>
            <Reveal className="photo" delay={150}>
              <img className="kb" src={asset('images/stock/story-fan.jpg')} alt="Metal fan pervanesi yakın çekim" loading="lazy" />
              <div className="phshade" />
              <div className="photo-foot">
                <span className="badge dark"><i>TSE</i> <i>CE</i> Sertifikalı üretim</span>
                <span>Beylikdüzü OSB · İstanbul</span>
              </div>
            </Reveal>
          </div>
          <div className="chain">
            {CHAIN.map(({ Icon, title, text }, i) => (
              <Reveal className="s" key={title} delay={i * 90}>
                <div className="ic"><Icon /></div>
                <div><h4>{title}</h4><p>{text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <QuoteBand />

      {company && <WorldMapSection regions={company.exportRegions} />}

      {/* TIMELINE */}
      <section className="tl">
        <div className="wrap">
          <Reveal>
            <Eyebrow>Tarihçe</Eyebrow>
            <h2>Yarım asrın <em>kilometre taşları</em></h2>
          </Reveal>
          <div className="track">
            {timeline?.filter((t) => timelineHighlights.includes(t.year)).map((t, i, arr) => (
              <Reveal key={t.year} className={`it ${i === arr.length - 1 ? 'now' : ''}`} delay={i * 90}>
                <b>{t.year}</b>{t.title && <h4>{t.title}</h4>}<p>{t.text}</p>
              </Reveal>
            ))}
          </div>
          <Link to="/hakkimizda#tarihce" className="link-more">Tüm tarihçe <ArrowRight width={16} height={16} /></Link>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="prods">
        <div className="wrap">
          <Reveal className="head">
            <div>
              <Eyebrow>Ürün Grupları</Eyebrow>
              <h2>Her ihtiyaca bir <em>hava çözümü</em></h2>
              <p className="lead">1.000'den fazla ürün çeşidiyle; endüstriden konuta, otoparktan tünele kadar tüm havalandırma ihtiyaçlarınız için.</p>
            </div>
            <Link to="/urunler" className="btn btn-dark">Tüm Ürünler <ArrowRight /></Link>
          </Reveal>
          <div className="pgrid">
            {products?.slice(0, 9).map((p, i) => (<ProductCard key={p.slug} p={p} index={i} variant={i === 0 ? 'big hl' : ''} />))}
          </div>
        </div>
      </section>

      {areas && <ApplicationsSection areas={areas} />}

      {/* TRUST */}
      <section className="trust">
        <div className="wrap">
          <span className="lbl">Kalitemiz uluslararası standartlarla belgelenmiştir.</span>
          {company?.certificates.map((c) => (
            <div className="cert" key={c.code}><span className="c">{c.code}</span><div>{c.title}<small>{c.since}</small></div></div>
          ))}
          <div className="cert"><span className="c o">100+</span><div>Uzman Çalışan<small>2018 itibarıyla</small></div></div>
          {company && <a className="btn btn-g" href={asset(company.referencesPdfUrl)} target="_blank" rel="noreferrer">Referanslarımız (PDF) <ArrowRight /></a>}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
