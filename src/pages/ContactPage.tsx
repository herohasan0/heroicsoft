import { useState } from 'react';
import { ArrowUpRight, Check, Mail, Send } from 'lucide-react';
import { useTranslations } from '@/i18n';
import Layout from '@/components/Layout';
import { socials } from '@/components/Footer';
import { btnSpark, container, LINKS } from '@/components/site';

const fields = ['name', 'email', 'subject'] as const;

export default function ContactPage() {
  const t = useTranslations('contact');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      // EmailJS: client-side email sending (no backend needed)
      const emailjs = (await import('@emailjs/browser')).default;
      const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
        throw new Error('EmailJS is not configured. Please set up your EmailJS credentials in .env file.');
      }
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email,
        },
        PUBLIC_KEY,
      );
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const input =
    'w-full rounded-[8px] border border-line bg-paper px-4 py-3 text-[16px] text-ink placeholder:text-ink-muted/70 transition-colors focus:border-forge focus:outline-none focus:ring-2 focus:ring-forge/25';

  return (
    <Layout>
      <section className={`${container} grid gap-12 pb-24 pt-12 md:pt-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
        <div>
          <h1 className="max-w-[16ch] text-[40px] font-bold leading-[1.05] tracking-[-0.025em] sm:text-[56px]">{t('title')}</h1>
          <p className="mt-6 max-w-[52ch] text-[18px] leading-[29px] text-ink-muted">{t('subtitle')}</p>

          <h2 className="label mt-12 font-mono text-ink-muted">{t('info.email')}</h2>
          <a href={`mailto:${LINKS.email}`} className="mt-2 inline-flex items-center gap-2 font-mono text-[18px] text-ink underline decoration-line underline-offset-4 hover:decoration-spark">
            <Mail className="h-5 w-5" /> {LINKS.email}
          </a>

          <h2 className="label mt-10 font-mono text-ink-muted">{t('info.elsewhere')}</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map(({ key, href, Icon }) => (
              <li key={key}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-raised px-4 py-2 text-[15px] font-medium hover:bg-line">
                  <Icon className="h-4 w-4" /> {key} <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[16px] bg-raised p-6 sm:p-9">
          <h2 className="text-[26px] font-bold">{t('form.title')}</h2>
          {status === 'success' ? (
            <p role="status" className="mt-6 flex items-start gap-3 rounded-[10px] bg-forge px-5 py-4 text-on-forge">
              <Check className="mt-0.5 h-5 w-5 shrink-0" /> {t('form.success')}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5" noValidate={false}>
              <div className="grid gap-5 sm:grid-cols-2">
                {fields.map((f) => (
                  <label key={f} className={`flex flex-col gap-2 ${f === 'subject' ? 'sm:col-span-2' : ''}`}>
                    <span className="text-[14px] font-medium">{t(`form.${f}.label`)}</span>
                    <input
                      name={f}
                      type={f === 'email' ? 'email' : 'text'}
                      autoComplete={f === 'name' ? 'name' : f === 'email' ? 'email' : 'organization'}
                      required={f !== 'subject'}
                      value={formData[f]}
                      onChange={handleChange}
                      placeholder={t(`form.${f}.placeholder`)}
                      className={input}
                    />
                  </label>
                ))}
              </div>
              <label className="flex flex-col gap-2">
                <span className="text-[14px] font-medium">{t('form.message.label')}</span>
                <textarea name="message" required rows={6} value={formData.message} onChange={handleChange} placeholder={t('form.message.placeholder')} className={`${input} resize-y`} />
              </label>
              {status === 'error' && (
                <p role="alert" className="rounded-[8px] bg-spark-soft px-4 py-3 text-[15px] text-ink">{t('form.error')}</p>
              )}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                <button type="submit" disabled={status === 'loading'} className={`${btnSpark} disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0`}>
                  {status === 'loading' ? t('form.sending') : t('form.submit')} <Send className="h-4 w-4" />
                </button>
                <span className="text-[13px] text-ink-muted">{t('form.response')}</span>
              </div>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}
