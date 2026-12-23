import LegalPage from '../components/LegalPage';
import legal from '../content/legal.json';

export default function CookiePolicyPage() {
  const d = legal.cookies;
  return (
    <LegalPage
      label={d.label}
      title={d.title}
      updated={d.updated}
      intro={d.intro}
      sections={d.sections}
    />
  );
}
