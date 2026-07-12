# IndexFair public specifications

This repository contains public, non-sensitive specifications and synthetic
verification fixtures for [IndexFair](https://indexfair.com), an independent
analytical platform with a published, versioned methodology.

## What is here

- machine-readable contracts for public IndexFair artifacts;
- clearly fictional fixtures for testing integrations;
- versioning and publication-boundary documentation;
- a public change history.

The first contract is the public cell snapshot: the minimal record required to
describe what IndexFair publicly showed for one `(brand × vertical × geography)`
cell at a point in time, including its publication state, methodology stamp,
coverage denominators, limitations, and integrity metadata.

## What is not here

IndexFair's product source code and production corpus remain private. This
repository does not contain raw reviews, personal data, durable evidence quotes,
licensed vendor payloads, production database exports, internal engineering
notes, unpublished brand findings, credentials, or proposed scoring weights
presented as active.

The synthetic fixtures are reproducible. Their existence does not mean the full
production corpus is publicly reproducible. See [VERIFIABILITY.md](VERIFIABILITY.md)
and [PUBLICATION_BOUNDARY.md](PUBLICATION_BOUNDARY.md).

## Validate

Run:

```bash
node scripts/validate.mjs
```

The same check runs on every pull request and push to `main`.

## Questions and corrections

- Specification ambiguity or schema defect: open the appropriate GitHub Issue.
- Factual or brand-specific dispute: use the governed
  [IndexFair dispute process](https://indexfair.com/policies/disputes).
- Score or methodology challenge: use the
  [score-dispute process](https://indexfair.com/policies/score-disputes).
- Security or private-data concern: do not open a public Issue; follow
  [SECURITY.md](SECURITY.md).

## Licensing

No open licence has yet been granted for these materials. Until explicit licence
files are added, copyright and other applicable rights remain reserved. Licensing
will be reviewed separately for prose, schemas/code, and any future datasets.

## Canonical sources

- Website: <https://indexfair.com>
- Methodology: <https://indexfair.com/methodology>
- GitHub organization: <https://github.com/Indexfair>

