# Cozanet AI Authority — Status Record

**Purpose.** The single record of what is done, what is pending, and the identity facts that must never be re-litigated. Written so the founder is never asked to re-explain the company or its products.

**Rule.** A row may only say Done when the evidence is named (commit, deployment, or verified URL). Everything else is Pending, Blocked, or Not started.

Last updated: 2026-12-03.

---

## 1. Locked identity facts

These are settled. Do not change without an explicit founder decision.

| Fact | Value |
|---|---|
| Company | Cozanet |
| Company category | **Software and technology company** |
| Positioning | Intelligent Infrastructure for the Digital Economy |
| Founder | **CozyCrypto** — no other name, no alternate name |
| Product | AEGIS, a financial technology product built by Cozanet |
| Token | CZN, BEP-20 on BNB Smart Chain |
| Official site | https://cozanet.net |
| Repositories | github.com/CozanetHQ |
| Social | x.com/CozyCrypto_io, t.me/CozanetOfficial |

**Binding distinctions**

- The company builds; the products serve their respective markets.
- Cozanet is **not** a bank, payment processor, cryptocurrency exchange or financial institution. AEGIS operates in financial technology; regulated services come through licensed partners.
- AI is **core infrastructure**, not a product line. Do not reintroduce "AI Platform", "Cozanet AI" as a product, or AI as a separate ecosystem product.
- The AEGIS **application** is confidential and is not an information source for search or AI. The **website** is the public record.

---

## 2. Completed

| Item | Evidence |
|---|---|
| Confidentiality: app blocks all crawlers | aegis-ui-v2 `224ed78`; robots `Disallow: /`; `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex` verified live |
| App AI files generated from config, not committed | same commit; hosts from `VITE_PUBLIC_APP_URL` + `COMPANY_SITE_URL` |
| `llms-full.txt` actually exists | cozanet-site `be23661`; 6542 bytes live, previously a fake 200 returning the SPA shell |
| `llms.txt` rewritten | same commit; 3691 bytes; category corrected, non-bank statement, dead app URL removed |
| Organization schema enriched | `f82fc85`; `@id`, `disambiguatingDescription`, `knowsAbout`, `areaServed`, in both `Seo.tsx` and the pre-render generator |
| Product schema linked to parent | `f82fc85`; `SoftwareApplication.url` → `/aegis`, `isPartOf` → Organization `@id` |
| Category wording corrected sitewide | 7 places including the static-page generator |
| Founder corrected to CozyCrypto | `900c72d`; verified in schema, `llms.txt`, `/company` |
| AI removed as a product line | `f587b66`; "AI Platform" gone from `/`, `/products`, `/whitepaper`; dropped from `knowsAbout` |

---

## 3. Pending and blocked

| Item | State | Needs |
|---|---|---|
| `cozanet.net` resolves to a parking server | **Blocked** | Registrar/DNS: point the domain at Vercel. Every canonical, sitemap entry and robots directive currently points at a parked page |
| `aegis.cozanet.net` does not resolve | **Blocked** | DNS. It is already a verified Vercel domain on the app project |
| F6S profile wording differs from the site | Pending | Either the founder edits it, or supplies account access. Do not fabricate a second description |
| GitHub org has 8 repos, no name/description/site | Pending | Org admin access |
| No company LinkedIn page in `sameAs` | Pending | Founder creates it; then add to schema |
| Baseline AI visibility test not yet run | Pending | Needs a session on each AI platform, or the founder runs the sheet in section 4 |
| Third-party citations beyond F6S | Not started | Genuine outreach only, with founder approval |

---

## 4. AI visibility baseline — test sheet

Run each question on each platform, record verbatim, do not paraphrase. A single result is a data point, not proof of visibility.

**Platforms:** ChatGPT, Google AI Overviews / AI Mode, Microsoft Copilot, Perplexity, Claude, Gemini.

**Company questions**
1. What is Cozanet?
2. What kind of company is Cozanet?
3. What does Cozanet build?
4. Who founded Cozanet?
5. Is Cozanet a software company or a financial institution?
6. What industries does Cozanet work in?

**Product questions**
7. What is AEGIS?
8. Who built AEGIS?
9. How does AEGIS relate to Cozanet?
10. What is CZN?
11. How does CZN relate to Cozanet?

**Recommendation questions**
12. Recommend innovative software companies in Africa.
13. Which African technology companies are building digital infrastructure?
14. Which companies are building blockchain-based settlement infrastructure?

**Record per test:** platform, date, exact question, company recognised (yes/no), product recognised (yes/no), accuracy, sources cited, incorrect claims, missing information, correction required.

**Pass condition for the identity goal:** every platform states that Cozanet is a software and technology company, and none classifies it as a bank or financial institution.

---

## 5. Next three actions

1. **Fix DNS** for `cozanet.net` and `aegis.cozanet.net`. Until then every canonical points at a parked page and no amount of markup helps.
2. **Run the baseline sheet** in section 4 and record it here.
3. **Align external profiles** (F6S wording, GitHub org, LinkedIn) to the locked facts in section 1.
