import Hours from '@/components/Hours';
import PageFrame from '@/components/PageFrame';
import { useLang } from '@/i18n/LangContext';
export default function HoursPage() {
  const { t, lang } = useLang();
  return <PageFrame showHeading={false} index="06" eyebrow={lang === 'es' ? 'DISPONIBILIDAD' : 'AVAILABILITY'} title={t.hours.title} description={t.hours.subtitle}><Hours /></PageFrame>;
}
