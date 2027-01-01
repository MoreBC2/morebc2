# Ecosystem directory maintenance

**Category:** Project maintenance
**Status:** Reviewed / Working policy
**Last reviewed:** 2027-01-01

## Inclusion and evidence

The directory is a discovery resource, not an endorsement or a ranking. Record the canonical public URL, explicit native BitcoinII relevance, resource type, last review date, source and limitations. Distinguish an official-project link from an independently operated resource.

| Evidence | Meaning |
|---|---|
| Project-listed | The BitcoinII project links it; direct service behavior not established. |
| Page observed | Public content directly retrievable or explicitly described as an indexed copy; only the stated observation is established. |
| Source documented | Public code/documentation describes relevant support; not a runtime or security test. |
| Partially checked | A narrowly described read-only service or local functionality test was performed. |
| Lead | Chain identity, canonical link or current BC2 relevance unresolved; keep in review backlog, not active listings. |
| Historical / closed | Dated older evidence or confirmed shutdown; maintain historical notes, not active recommendations. |

A page-level review date is not a continuous health metric. Per-entry dates override it when a previous dated result is retained.

## Review workflow

1. Review the submitted name and canonical public URL. Match BitcoinII mainnet identity rather than ticker alone. Reject impersonation, private invitations, secrets and tracking links.
2. Check first-party evidence and note the exact scope. Where direct retrieval fails, distinguish a recent indexed copy or project link from actual reachability.
3. Group duplicate hostnames, mirrors and related components; do not assume separate operators from different domains.
4. For wallets and trading services, require stronger evidence before recommending actual use. Do not call a listing a security audit. For pools, distinguish pool documentation from Stratum/share/payout testing and validated recent blocks.
5. Record dated observations and unresolved questions in a verification record, then update the most specific directory page and its review date. Avoid duplicating volatile figures or settings.
6. Submit a reviewed PR; never automatically publish a submission, promote a listing from a successful HTTP response, or remove a resource based solely on a transient retrieval error.

Suggested cadence: review exchanges, pools, explorers and wallet links monthly; revisit general software and community links at least quarterly. Immediately review known shutdown notices, malicious-link reports, releases or change-of-operator reports. These are maintenance targets, not uptime commitments.

## Link checking

Use `npm run check:ecosystem-links -- --list` to inspect the bounded public HTTPS link set from the ecosystem Markdown pages. Use `npm run check:ecosystem-links` from an appropriate internet-connected environment to request a report with limited concurrency, timeouts, and no automatic redirects. The script reports public HTTP responses, redirects, access restrictions and failures for human review; it cannot verify chain identity, software, custody, payouts, or availability from all regions. It is a manual maintenance command, not a mandatory external-network check on pull requests. The existing site build checks internal routes and anchors separately.

## Report corrections or submit a new project

[Open an ecosystem resource issue](https://github.com/MoreBC2/morebc2/issues/new?template=ecosystem-resource.yml) with supporting public documentation. A maintainer may decline or request more evidence. No credentials, secrets, private URLs or wallet details belong in public issues.

See [contribution guidance](../../CONTRIBUTING.md) and the [ecosystem direct-check plan](../verification/ecosystem-direct-check-plan.md).
