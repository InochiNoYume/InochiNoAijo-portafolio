import Contact from '@/components/Contact';
import PageFrame from '@/components/PageFrame';
import { useLang } from '@/i18n/LangContext';
export default function ContactPage() {
  const { t, lang } = useLang();
  return <PageFrame showHeading={false} index="07" eyebrow={lang === 'es' ? 'CONEXIÓN' : 'CONNECTION'} title={t.contact.title} description={t.contact.subtitle}><Contact /></PageFrame>;
}
