import { Link } from 'react-router-dom';
import { FanMark } from '../components/Fan';
import { usePageTitle } from '../hooks';

export default function NotFound() {
  usePageTitle('Sayfa bulunamadı');
  return (
    <section className="notfound">
      <div className="wrap">
        <FanMark className="nf-fan" />
        <h1>404</h1>
        <p className="lead">Aradığınız sayfa havaya karışmış gibi görünüyor.</p>
        <Link to="/" className="btn btn-o">Ana sayfaya dön</Link>
      </div>
    </section>
  );
}
