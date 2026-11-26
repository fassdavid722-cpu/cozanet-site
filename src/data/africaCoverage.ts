/**
 * Africa coverage list — African Union membership.
 *
 * 55 entries: the 54 UN member states of the African Union plus Western Sahara
 * (Sahrawi Arab Democratic Republic), which is marked as a DISPUTED territory and is
 * deliberately NOT treated as equivalent to the 54 member states (owner decision,
 * 2026-11-26).
 *
 * Coverage is not a claim of a live corridor. A corridor goes live only when its
 * settlement partner is approved; see MST_COVERAGE_NOTE.
 */

export type CoverageStatus = 'member_state' | 'disputed';

export interface CoverageEntry {
  name: string;
  status: CoverageStatus;
}

export const MST_COVERAGE_NOTE =
  'MST Blockchain carries inter-country settlement when no licensed bank or mobile-money payout partner can reach the destination. Corridors are switched on one at a time as each settlement partner is approved, so a country appearing on this list does not mean its corridor is live.';

export const DISPUTED_NOTE =
  'Western Sahara (Sahrawi Arab Democratic Republic) is listed as a disputed territory. Its status is not treated as equivalent to the 54 UN member states of the African Union.';

export const africaCoverage: CoverageEntry[] = [
  { name: 'Algeria', status: 'member_state' },
  { name: 'Angola', status: 'member_state' },
  { name: 'Benin', status: 'member_state' },
  { name: 'Botswana', status: 'member_state' },
  { name: 'Burkina Faso', status: 'member_state' },
  { name: 'Burundi', status: 'member_state' },
  { name: 'Cabo Verde', status: 'member_state' },
  { name: 'Cameroon', status: 'member_state' },
  { name: 'Central African Republic', status: 'member_state' },
  { name: 'Chad', status: 'member_state' },
  { name: 'Comoros', status: 'member_state' },
  { name: 'Democratic Republic of the Congo', status: 'member_state' },
  { name: 'Republic of the Congo', status: 'member_state' },
  { name: "Côte d'Ivoire", status: 'member_state' },
  { name: 'Djibouti', status: 'member_state' },
  { name: 'Egypt', status: 'member_state' },
  { name: 'Equatorial Guinea', status: 'member_state' },
  { name: 'Eritrea', status: 'member_state' },
  { name: 'Eswatini', status: 'member_state' },
  { name: 'Ethiopia', status: 'member_state' },
  { name: 'Gabon', status: 'member_state' },
  { name: 'The Gambia', status: 'member_state' },
  { name: 'Ghana', status: 'member_state' },
  { name: 'Guinea', status: 'member_state' },
  { name: 'Guinea-Bissau', status: 'member_state' },
  { name: 'Kenya', status: 'member_state' },
  { name: 'Lesotho', status: 'member_state' },
  { name: 'Liberia', status: 'member_state' },
  { name: 'Libya', status: 'member_state' },
  { name: 'Madagascar', status: 'member_state' },
  { name: 'Malawi', status: 'member_state' },
  { name: 'Mali', status: 'member_state' },
  { name: 'Mauritania', status: 'member_state' },
  { name: 'Mauritius', status: 'member_state' },
  { name: 'Morocco', status: 'member_state' },
  { name: 'Mozambique', status: 'member_state' },
  { name: 'Namibia', status: 'member_state' },
  { name: 'Niger', status: 'member_state' },
  { name: 'Nigeria', status: 'member_state' },
  { name: 'Rwanda', status: 'member_state' },
  { name: 'Sahrawi Arab Democratic Republic (Western Sahara)', status: 'disputed' },
  { name: 'São Tomé and Príncipe', status: 'member_state' },
  { name: 'Senegal', status: 'member_state' },
  { name: 'Seychelles', status: 'member_state' },
  { name: 'Sierra Leone', status: 'member_state' },
  { name: 'Somalia', status: 'member_state' },
  { name: 'South Africa', status: 'member_state' },
  { name: 'South Sudan', status: 'member_state' },
  { name: 'Sudan', status: 'member_state' },
  { name: 'Tanzania', status: 'member_state' },
  { name: 'Togo', status: 'member_state' },
  { name: 'Tunisia', status: 'member_state' },
  { name: 'Uganda', status: 'member_state' },
  { name: 'Zambia', status: 'member_state' },
  { name: 'Zimbabwe', status: 'member_state' },
];

export const africaCoverageCounts = {
  total: africaCoverage.length,
  memberStates: africaCoverage.filter((c) => c.status === 'member_state').length,
  disputed: africaCoverage.filter((c) => c.status === 'disputed').length,
};
