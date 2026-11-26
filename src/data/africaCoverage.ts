/**
 * Africa coverage list.
 *
 * 55 entries: the 54 African Union member states, plus Western Sahara.
 * Coverage is not a claim of a live corridor - a corridor goes live only when its
 * settlement partner is approved; see MST_COVERAGE_NOTE.
 */

export const MST_COVERAGE_NOTE =
  'MST Blockchain carries inter-country settlement when no licensed bank or mobile-money payout partner can reach the destination. Corridors are switched on one at a time as each settlement partner is approved, so a country appearing on this list does not mean its corridor is live.';

export const AFRICA_COVERAGE_SUMMARY =
  '54 African Union member states, plus Western Sahara.';

export const africaCoverage: string[] = [
  'Algeria',
  'Angola',
  'Benin',
  'Botswana',
  'Burkina Faso',
  'Burundi',
  'Cabo Verde',
  'Cameroon',
  'Central African Republic',
  'Chad',
  'Comoros',
  'Democratic Republic of the Congo',
  'Republic of the Congo',
  "Côte d'Ivoire",
  'Djibouti',
  'Egypt',
  'Equatorial Guinea',
  'Eritrea',
  'Eswatini',
  'Ethiopia',
  'Gabon',
  'The Gambia',
  'Ghana',
  'Guinea',
  'Guinea-Bissau',
  'Kenya',
  'Lesotho',
  'Liberia',
  'Libya',
  'Madagascar',
  'Malawi',
  'Mali',
  'Mauritania',
  'Mauritius',
  'Morocco',
  'Mozambique',
  'Namibia',
  'Niger',
  'Nigeria',
  'Rwanda',
  'Sahrawi Arab Democratic Republic (Western Sahara)',
  'São Tomé and Príncipe',
  'Senegal',
  'Seychelles',
  'Sierra Leone',
  'Somalia',
  'South Africa',
  'South Sudan',
  'Sudan',
  'Tanzania',
  'Togo',
  'Tunisia',
  'Uganda',
  'Zambia',
  'Zimbabwe',
];

export const africaCoverageCounts = {
  memberStates: 54,
  plusOne: 1,
  total: africaCoverage.length,
};
