import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { CtaSection, PageHero } from '../components/sections';
import { Eyebrow, Reveal } from '../components/ui';
import { useApi, usePageTitle } from '../hooks';
import { getTeam, getTeamGroups } from '../services/api';
import { asset } from '../utils/asset';
import type { TeamMember } from '../types';

function MemberCard({ m, large = false, delay = 0 }: { m: TeamMember; large?: boolean; delay?: number }) {
  return (
    <Reveal className={`tm ${large ? 'lg' : ''}`} delay={delay}>
      <div className="tm-img"><img src={asset(m.photo)} alt={m.name} loading="lazy" /></div>
      <div className="tm-bd">
        <h3>{m.name}</h3>
        <span className="tm-title">{m.title}</span>
      </div>
    </Reveal>
  );
}

export default function Team() {
  usePageTitle('Ekibimiz');
  const { data: members } = useApi(getTeam);
  const { data: groups } = useApi(getTeamGroups);
  const lead = members?.filter((m) => m.group === 'yonetim') ?? [];

  return (
    <>
      <PageHero
        image="images/team/ekip-toplu.jpg"
        crumb="Ekibimiz"
        eyebrow="Ekibimiz"
        title={<>Fanexfan'ı büyüten<br /><span className="o">insanlar.</span></>}
      >
        <p className="lead" style={{ maxWidth: 620 }}>
          1978'den bu yana tasarımdan üretime, yurt içi satıştan ihracata kadar her adımda aynı ekip ruhuyla çalışıyoruz.
        </p>
      </PageHero>

      <section className="team">
        <div className="wrap">
          {groups && (
            <>
              <Reveal className="team-head">
                <Eyebrow>{groups[0].name}</Eyebrow>
                <h2>Liderlik <em>ekibimiz</em></h2>
                <p className="lead">{groups[0].description}</p>
              </Reveal>
              <div className="tm-grid lead3">
                {lead.map((m, i) => (<MemberCard key={m.id} m={m} large delay={i * 90} />))}
              </div>

              {groups.slice(1).map((g) => {
                const list = members?.filter((m) => m.group === g.key) ?? [];
                return (
                  <div className="tgroup" key={g.key}>
                    <Reveal className="tg-side">
                      <Eyebrow>{g.name}</Eyebrow>
                      <p>{g.description}</p>
                      <span className="tg-count">{list.length} kişi</span>
                    </Reveal>
                    <div className="tm-grid">
                      {list.map((m, i) => (<MemberCard key={m.id} m={m} delay={i * 90} />))}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </section>

      <section className="team-photo">
        <div className="wrap">
          <Reveal className="tp-box">
            <img src={asset('images/team/ekip-toplu.jpg')} alt="Fanexfan ekibi fabrika binasının önünde" loading="lazy" />
            <div className="tp-cap">
              <b>Tüm ekibimizle</b>
              <span>Beylikdüzü'ndeki fabrikamızın önünde</span>
            </div>
          </Reveal>
          <div className="tp-foot">
            <p className="lead">Projeniz için doğru kişiyle görüşmek ister misiniz?</p>
            <Link to="/iletisim" className="btn btn-o">Bize ulaşın <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
