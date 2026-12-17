import Status from '@/components/Status';
import PageFrame from '@/components/PageFrame';
import { useLang } from '@/i18n/LangContext';
export default function StatusPage() {
  const { t, lang } = useLang();
  return <PageFrame showHeading={false} index="05" eyebrow={lang === 'es' ? 'EN PROGRESO' : 'IN PROGRESS'} title={t.status.title} description={t.status.subtitle}><Status /></PageFrame>;
}
