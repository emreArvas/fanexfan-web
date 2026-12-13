import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useCountUp, useInView, useParallax } from '../hooks';
import type { Stat } from '../types';
import { asset } from '../utils/asset';

/** Ekrana girince yumuşakça beliren sarmalayıcı */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '', style }: {
  children: ReactNode; delay?: number; as?: ElementType; className?: string; style?: CSSProperties;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ ...style, transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return <div className={`eyebrow ${center ? 'center' : ''}`}>{children}</div>;
}

const fmt = (n: number) => n.toLocaleString('tr-TR');

function StatItem({ stat, start }: { stat: Stat; start: boolean }) {
  const v = useCountUp(stat.value, start);
  return (
    <div className="stat">
      <b>{fmt(v)}<sup>{stat.suffix}</sup></b>
      <span>{stat.label}</span>
    </div>
  );
}

/** Sayaçlı rakam şeridi */
export function StatsBar({ stats, className = '' }: { stats: Stat[]; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className={`stats-grid ${className}`}>
      {stats.map((s) => (<StatItem key={s.label} stat={s} start={inView} />))}
    </div>
  );
}

/** Kaydırınca yavaş hareket eden arka plan fotoğrafı */
export function ParallaxImage({ src, alt = '', speed = 0.2, className = '' }: { src: string; alt?: string; speed?: number; className?: string }) {
  const { ref, offset } = useParallax<HTMLDivElement>(speed);
  return (
    <div ref={ref} className={`parallax ${className}`} aria-hidden={alt ? undefined : true}>
      <img src={asset(src)} alt={alt} style={{ transform: `translate3d(0, ${offset}px, 0) scale(1.15)` }} loading="lazy" />
    </div>
  );
}
