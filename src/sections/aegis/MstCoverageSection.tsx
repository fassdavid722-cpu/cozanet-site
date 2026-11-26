import SectionHeader from '../../components/SectionHeader';
import ScrollReveal from '../../components/ScrollReveal';
import {
  africaCoverage,
  africaCoverageCounts,
  DISPUTED_NOTE,
  MST_COVERAGE_NOTE,
} from '../../data/africaCoverage';

export default function MstCoverageSection() {
  return (
    <section className="bg-coz-black py-section">
      <div className="max-w-content mx-auto px-6">
        <SectionHeader
          label="Cross-border settlement"
          headline="MST Blockchain and cross-border settlement."
          description="MST Blockchain is an AEGIS settlement rail with two jobs: it holds and moves MSTC in your wallet like any other network, and it carries inter-country settlement."
        />

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <ScrollReveal delay={0.1}>
            <div className="bg-coz-charcoal border border-coz-charcoal-light rounded-card p-6 md:p-8 h-full">
              <h4 className="text-h4 text-white mb-3">When bank and mobile-money payouts cannot reach</h4>
              <p className="text-[1rem] text-coz-slate-light leading-relaxed">
                When no licensed bank or mobile-money payout partner can reach the destination, AEGIS
                settles the value over MST instead of failing the transfer. That covers corridors with
                no local receiving account, no approved partner, or a partner that is temporarily
                unavailable.
              </p>
              <p className="text-[1rem] text-coz-slate-light leading-relaxed mt-4">
                MST is EVM-compatible (chain 4646) and shares your BNB Smart Chain key, so your address
                is identical on both chains. Only ever send MSTC on the MST network.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="bg-coz-charcoal border border-coz-charcoal-light rounded-card p-6 md:p-8 h-full">
              <h4 className="text-h4 text-white mb-3">Coverage is switched on corridor by corridor</h4>
              <p className="text-[1rem] text-coz-slate-light leading-relaxed">{MST_COVERAGE_NOTE}</p>
              <div className="flex gap-8 mt-6">
                <div>
                  <div className="text-3xl font-semibold text-white">{africaCoverageCounts.memberStates}</div>
                  <div className="text-sm text-coz-slate-light">AU member states</div>
                </div>
                <div>
                  <div className="text-3xl font-semibold text-white">{africaCoverageCounts.total}</div>
                  <div className="text-sm text-coz-slate-light">entries incl. disputed</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-16">
          <h3 className="text-h4 text-white mb-2">Africa coverage list</h3>
          <p className="text-sm text-coz-slate-light mb-6 max-w-[70ch]">{DISPUTED_NOTE}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
            {africaCoverage.map((c) => (
              <div key={c.name} className="flex items-start gap-2 py-1">
                <span
                  className={
                    c.status === 'disputed'
                      ? 'mt-1.5 h-1.5 w-1.5 rounded-full bg-coz-gold shrink-0'
                      : 'mt-1.5 h-1.5 w-1.5 rounded-full bg-coz-slate shrink-0'
                  }
                />
                <span className="text-[0.95rem] text-coz-slate-light leading-snug">
                  {c.name}
                  {c.status === 'disputed' && (
                    <span className="ml-2 text-[0.7rem] uppercase tracking-wide text-coz-gold border border-coz-gold/40 rounded px-1.5 py-0.5 align-middle">
                      Disputed
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
