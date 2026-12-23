import LegalPage from '../components/LegalPage';
import legal from '../content/legal.json';

export default function TermsOfServicePage() {
  const d = legal.terms;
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
