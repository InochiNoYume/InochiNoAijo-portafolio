import About from '@/components/About';
import PageFrame from '@/components/PageFrame';
import { useLang } from '@/i18n/LangContext';
export default function AboutPage() {
  const { t, lang } = useLang();
  return <PageFrame showHeading={false} index="01" eyebrow={lang === 'es' ? 'IDENTIDAD' : 'IDENTITY'} title={t.about.title} description={t.about.subtitle}><About /></PageFrame>;
}
