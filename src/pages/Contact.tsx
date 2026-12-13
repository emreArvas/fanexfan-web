import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, Clock, Mail, Phone, Pin, WhatsApp } from '../components/Icons';
import { FanMark } from '../components/Fan';
import { PageHero } from '../components/sections';
import { useApi, usePageTitle } from '../hooks';
import { getContact, getProductCategories, sendContactRequest } from '../services/api';
import type { ContactRequest } from '../types';
import { asset } from '../utils/asset';

type Errors = Partial<Record<keyof ContactRequest, string>>;
const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export default function Contact() {
  usePageTitle('İletişim');
  const { data: contact } = useApi(getContact);
  const { data: products } = useApi(getProductCategories);
  const [params] = useSearchParams();
  const [form, setForm] = useState<ContactRequest>({
    fullName: '', company: '', email: '', phone: '', country: 'Türkiye', productSlug: params.get('urun') ?? '', message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const set = (k: keyof ContactRequest) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.fullName.trim().length < 2) e.fullName = 'Lütfen adınızı yazın.';
    if (!emailOk(form.email)) e.email = 'Geçerli bir e-posta adresi yazın.';
    if (form.message.trim().length < 10) e.message = 'Mesajınız en az 10 karakter olmalı.';
    return e;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus('sending');
    try {
      await sendContactRequest(form);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <PageHero image="images/stock/contact-hero.jpg" crumb="İletişim" eyebrow="İletişim" title={<>Projenizi <span className="o">konuşalım.</span></>}>
        <p className="lead" style={{ maxWidth: 600 }}>Teklif, teknik destek veya bayilik talepleriniz için ekibimiz size en kısa sürede dönüş yapar.</p>
      </PageHero>

      <section>
        <div className="wrap">
          <div className="cgrid">
            {contact && (
              <div className="cinfo">
                <div className="ci"><span className="ico"><Pin /></span><div><h4>Merkez & Fabrika</h4><p>{contact.companyName}<br />{contact.addressLines.join(' ')}</p></div></div>
                <a className="ci" href={contact.phoneHref}><span className="ico"><Phone /></span><div><h4>Telefon</h4><p>{contact.phone}</p></div></a>
                <a className="ci wa" href={contact.whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp ile yazın"><span className="ico"><WhatsApp /></span><div><h4>WhatsApp</h4><p>{contact.whatsapp}</p><small className="wa-cta">Sohbeti başlatın ↗</small></div></a>
                <a className="ci" href={`mailto:${contact.email}`}><span className="ico"><Mail /></span><div><h4>E-posta</h4><p>{contact.email}</p></div></a>
                {contact.workingHours && (
                  <div className="ci"><span className="ico"><Clock /></span><div><h4>Çalışma Saatleri</h4><p>{contact.workingHours}</p></div></div>
                )}
              </div>
            )}

            <form className="form" onSubmit={submit} noValidate>
              {status === 'sent' ? (
                <div className="sent">
                  <span className="sent-ic"><Check width={28} height={28} /></span>
                  <h3>Teşekkürler!</h3>
                  <p>Mesajınız alındı. Satış ekibimiz en kısa sürede sizinle iletişime geçecek.</p>
                </div>
              ) : (
                <>
                  <h3>Teklif / Bilgi Formu</h3>
                  <p className="form-sub">Formu doldurun, satış ekibimiz sizinle iletişime geçsin.</p>
                  <div className="frow">
                    <Field label="Ad Soyad *" error={errors.fullName}><input value={form.fullName} onChange={set('fullName')} placeholder="Adınız" autoComplete="name" /></Field>
                    <Field label="Firma"><input value={form.company} onChange={set('company')} placeholder="Firma adı" autoComplete="organization" /></Field>
                  </div>
                  <div className="frow">
                    <Field label="E-posta *" error={errors.email}><input type="email" value={form.email} onChange={set('email')} placeholder="ornek@firma.com" autoComplete="email" /></Field>
                    <Field label="Telefon"><input type="tel" value={form.phone} onChange={set('phone')} placeholder="+90" autoComplete="tel" /></Field>
                  </div>
                  <div className="frow">
                    <Field label="Ülke"><input value={form.country} onChange={set('country')} autoComplete="country-name" /></Field>
                    <Field label="İlgilendiğiniz Ürün">
                      <select value={form.productSlug} onChange={set('productSlug')}>
                        <option value="">Seçiniz</option>
                        {products?.map((p) => (<option key={p.slug} value={p.slug}>{p.name}</option>))}
                      </select>
                    </Field>
                  </div>
                  <Field label="Mesajınız *" error={errors.message} className="ta">
                    <textarea value={form.message} onChange={set('message')} placeholder="Proje detayları, debi / basınç ihtiyacı…" rows={4} />
                  </Field>
                  {status === 'error' && <p className="err">Mesaj gönderilemedi. Lütfen telefonla ulaşın.</p>}
                  <button className="btn btn-o" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Gönderiliyor…' : <>Gönder <ArrowRight /></>}
                  </button>
                </>
              )}
            </form>
          </div>

          {contact && (
            <div className="mapbox">
            <a className="mapwrap" href={contact.mapUrl} target="_blank" rel="noreferrer" aria-label="Haritada aç">
              <MapArt />
              <div className="pulse" />
              <div className="pin">
                <div className="p"><span><FanMark color="#111" className="pin-fan" /></span></div>
                <div className="card">Fanexfan Fabrika<small>Beylikdüzü OSB, İstanbul · Haritada aç ↗</small></div>
              </div>
            </a>
            <div className="qr-card">
              <img src={asset('images/qr-konum.svg')} alt="Fabrika konumu için QR kod" width={112} height={112} />
              <div>
                <b>Konumu telefonunuza alın</b>
                <span>Kameranızla okutun, fabrikamızın yeri Google Haritalar'da açılsın.</span>
                <a href={contact.mapUrl} target="_blank" rel="noreferrer">Yol tarifi al ↗</a>
              </div>
            </div>
            </div>
          )}
          <div style={{ height: 120 }} />
        </div>
      </section>
    </>
  );
}

function Field({ label, error, children, className = '' }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`fi ${error ? 'has-err' : ''} ${className}`}>
      <span className="fl">{label}</span>
      {children}
      {error && <span className="fe">{error}</span>}
    </label>
  );
}

function MapArt() {
  const rnd = (n: number) => { const x = Math.sin(n * 99.7) * 10000; return x - Math.floor(x); };
  return (
    <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="420" fill="#0f151c" />
      {Array.from({ length: 14 }, (_, i) => (<path key={`h${i}`} d={`M-20 ${i * 34 + rnd(i) * 20} L820 ${i * 30 + rnd(i + 3) * 40}`} stroke="#1c2530" strokeWidth={i % 4 ? 2 : 6} />))}
      {Array.from({ length: 12 }, (_, i) => (<path key={`v${i}`} d={`M${i * 72 + rnd(i + 7) * 30} -20 L${i * 66 + rnd(i + 9) * 60} 440`} stroke="#1c2530" strokeWidth={i % 3 ? 2 : 7} />))}
      <path d="M-20 300 C200 260 400 330 820 250" stroke="#2a3542" strokeWidth="12" fill="none" />
      <text x="560" y="250" fill="#4b5a6a" fontSize="12" fontFamily="Inter">E-5 / D100</text>
    </svg>
  );
}
