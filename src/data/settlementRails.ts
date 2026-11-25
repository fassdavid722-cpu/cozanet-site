/**
 * Settlement Rails — Static Configuration
 *
 * This data structure defines the settlement rails that AEGIS supports
 * or is developing. It is intentionally static for now — no fake backend
 * or simulated functionality is attached.
 *
 * Architecture is designed so that future integrations can connect to
 * the actual AEGIS backend without requiring a major frontend redesign.
 *
 * Interface boundary (conceptual):
 *
 *   AEGIS
 *     |
 *   Smart Router
 *     |
 *     +-- BNB Provider           (live)
 *     +-- MST Provider           (live, mainnet)
 *     +-- Stellar Provider       (wallet support kept; not in the router)
 *     +-- Circle Arc / USDC Provider (planned)
 *     +-- Future Payment Provider (planned)
 */

export type RailStatus = 'live' | 'integration_in_progress' | 'planned';

export interface SettlementRail {
  name: string;
  shortName: string;
  status: RailStatus;
  statusLabel: string;
  description: string;
}

export const settlementRails: SettlementRail[] = [
  {
    name: 'BNB Smart Chain',
    shortName: 'BNB',
    status: 'live',
    statusLabel: 'Live',
    description: 'AEGIS runs on BNB Chain and MST Blockchain. BNB Smart Chain remains the primary settlement environment for supported digital-asset flows.',
  },
  {
    name: 'MST Blockchain',
    shortName: 'MST',
    status: 'live',
    statusLabel: 'Live',
    description: 'MST rail live on mainnet. Dollar settlement on MST uses USDC.e, a bridged USDC issued by Onestable Limited — not native Circle USDC.',
  },
  {
    name: 'Stellar',
    shortName: 'Stellar',
    status: 'integration_in_progress',
    statusLabel: 'Wallets only',
    description: 'Stellar wallet support is kept: deterministic derivation and in-memory signing through the Protected Wallet Service. Settlement routing currently runs on BNB Chain and MST Blockchain.',
  },
  {
    name: 'Circle Arc / USDC',
    shortName: 'Circle Arc',
    status: 'planned',
    statusLabel: 'Planned',
    description: 'A regulated digital-dollar settlement and liquidity rail. Architecture-defined in AEGIS v3 as a hybrid-path and automatic-failover option alongside BNB Smart Chain and MST Blockchain — not yet a live production flow.',
  },
  {
    name: 'Additional Payment Rails',
    shortName: 'Future',
    status: 'planned',
    statusLabel: 'Planned',
    description: 'Future payment and settlement rail integrations to expand AEGIS multi-rail architecture.',
  },
];
