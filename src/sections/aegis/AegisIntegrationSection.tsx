import { Network, Route, Code2, Layers } from 'lucide-react';
import SectionHeader from '../../components/SectionHeader';
import ScrollReveal from '../../components/ScrollReveal';

const integrations = [
  {
    icon: <Network size={22} />,
    title: 'Cozanet Ecosystem',
    desc: 'Native integration with all Cozanet products. Share data, automate workflows, and leverage AI across the entire platform.',
  },
  {
    icon: <Route size={22} />,
    title: 'Multi-Rail Settlement',
    desc: 'AEGIS routes supported transactions through appropriate settlement rails. BNB Smart Chain and MST Blockchain are live in production — MST on mainnet, chain ID 4646. Stellar wallet support is retained but Stellar is not in the Smart Router. Circle Arc / USDC is architecture-defined and planned; additional rails are planned.',
  },
  {
    icon: <Layers size={22} />,
    title: 'Settlement Router Architecture',
    desc: 'Designed with a clear interface boundary between AEGIS and individual settlement providers, so new rails can be added without major frontend redesign.',
  },
  {
    icon: <Code2 size={22} />,
    title: 'Developer APIs',
    desc: 'Build on AEGIS with APIs for transaction construction, authorization, settlement orchestration and wallet operations. Developer documentation available.',
  },
];

export default function AegisIntegrationSection() {
  return (
    <section className="bg-white py-section">
      <div className="max-w-content mx-auto px-6">
        <SectionHeader
          label="Integration"
          headline="Connected to the Cozanet ecosystem."
          description="AEGIS integrates with the Cozanet platform and is designed to connect to multiple settlement rails through a unified architecture."
        />
        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {integrations.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.1}>
              <div className="group bg-white border border-coz-border rounded-card p-6 md:p-8 transition-all hover:shadow-card-hover hover:-translate-y-1 h-full">
                <div className="w-12 h-12 rounded-xl bg-coz-purple-surface flex items-center justify-center mb-5 text-coz-purple">
                  {item.icon}
                </div>
                <h4 className="text-h4 text-coz-black mb-2">{item.title}</h4>
                <p className="text-[1rem] text-coz-slate leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
