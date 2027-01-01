# MC01 — Source caller bootstrap (HUB) — RETIRED

> **Retired 1 January 2027 — ATTR-009 r3.** The MC01 source-attribution caller was never enrolled and is superseded for commit-identity verification by the hosted DES `attribution / authorized identity` gate. The operational `.github/workflows/mc01-attribution.yml` has been removed; this notice, the historical `.des/attribution/mandates/` declarations and `commits-frontier.json` are preserved as historical evidence. No MC01 source receipt is active or required for new PRs.

12 December 2026 · CANDIDATE / NO ENROLLMENT (historical record).

Repository ID: 1366402920. Central DES revision: `51ad223f2deb75cbf04a8c9748689980a380d621` (DES #24). Source template: DataBrag I4 `167b2a7951d692c4080f49f94669726674bf479d`, blob `e7b68a01736731dbbf035d26e1695a13981f2e6e`. The former caller (removed from the operational tree on 1 January 2027; historical bytes remain in Git history and had SHA-256 `eac227a6649775de0b633452d11b0861655d7482c114132ed97e68e92aeb0203`) was the upstream template with exactly the two central-ref placeholders replaced.

Required Notice: DataBrag — BeerBelgio (https://beerbelgio.github.io/).

The imported caller retains the DataBrag PolyForm Noncommercial License 1.0.0 terms: https://polyformproject.org/licenses/noncommercial/1.0.0. This separate scope does not change the rights or distribution terms of the website.

This installation is a bootstrap, not an adopted attribution receipt, source enrollment, metric frontier or grant. Its own PR predates the trusted caller on main and is not qualified by it. It remains transition evidence. A subsequent internal owner PR on the accepted base must qualify the original premerge receipt and independent postmerge readback. The central policy, verifier and reusable workflow are pinned; the caller has read-only permissions, no secrets and no execution of candidate code. Do not treat skipped runs as evidence. Event policy, main protections, source trust enrollment, retention, boundary and cutover are separate gates.

No website files, release tag, product version, Pages settings, recovery relay or storage are modified by this installation. A normal Pages deployment may follow an owner merge; that is not a new qualified BUILD credit.

## Candidate operating procedure

Historical procedure only (superseded; do not apply to new PRs): for an internal owner PR, open Draft first, add exactly one new numbered declaration under `.des/attribution/mandates/`, and leave previous declarations and the caller unchanged. Promote to Ready only when the exact base and head are stable. Verify the original attempt-1 premerge receipt from the pinned shared workflow; merge as owner using Create a merge commit only after successful qualification. Preserve original run/job evidence before retention expiry. The independent DataBrag postmerge check is separate; missing or ambiguous evidence remains in review. This procedure is for the qualification pilot, not an active metric enrollment.
