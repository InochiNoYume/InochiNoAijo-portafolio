import Stack from '@/components/Stack';
import PageFrame from '@/components/PageFrame';
import { useLang } from '@/i18n/LangContext';
export default function StackPage() {
  const { t, lang } = useLang();
  return <PageFrame showHeading={false} index="02" eyebrow={lang === 'es' ? 'DISCIPLINAS' : 'DISCIPLINES'} title={t.stack.title} description={t.stack.subtitle}><Stack /></PageFrame>;
}
