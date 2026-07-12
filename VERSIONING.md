# Versioning

IndexFair uses distinct identifiers for distinct things.

## Repository release

Tags such as `v0.1.0` version the contents of this repository. They do not imply
a scoring-methodology release.

## Schema version

Each machine-readable contract carries its own `schema_version`. A breaking
field or semantic change increments the schema's major version.

## Public methodology label

The methodology label identifies the public rules under which a score was
computed. It is published here only after the applicable weight set is certified,
the founder gate is complete, and the machine-readable manifest matches the
canonical public methodology and production calculation.

## Artifact id

A public snapshot or Evidence Pack has an immutable artifact id. Corrections
create a superseding artifact and preserve the prior id in history.

## Lifecycle status

The closed lifecycle is:

`PROPOSED → RC → CERTIFIED → SUSPENDED → RETIRED`

Only `CERTIFIED` weight sets may drive a newly published public 0–10 score.
Historical artifacts retain the actual status and method applicable at their
publication time.

