import { readFile } from 'node:fs/promises';

const schemaPath = new URL('../schemas/public-cell-snapshot.schema.json', import.meta.url);
const examplePath = new URL('../examples/synthetic-no-public-score.json', import.meta.url);

const schema = JSON.parse(await readFile(schemaPath, 'utf8'));
const example = JSON.parse(await readFile(examplePath, 'utf8'));

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function valueType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  if (Number.isInteger(value)) return 'integer';
  return typeof value === 'object' ? 'object' : typeof value;
}

function validate(value, rule, path = '$') {
  if (rule.oneOf) {
    const passes = rule.oneOf.filter((candidate) => {
      try {
        validate(value, candidate, path);
        return true;
      } catch {
        return false;
      }
    });
    assert(passes.length === 1, `${path} must satisfy exactly one oneOf branch`);
    return;
  }

  if (rule.const !== undefined) assert(value === rule.const, `${path} must equal ${rule.const}`);
  if (rule.enum) assert(rule.enum.includes(value), `${path} is outside the closed enum`);

  if (rule.type) {
    const expected = Array.isArray(rule.type) ? rule.type : [rule.type];
    const actual = valueType(value);
    const numberMatchesInteger = actual === 'integer' && expected.includes('number');
    assert(expected.includes(actual) || numberMatchesInteger, `${path} must be ${expected.join(' or ')}`);
  }

  if (value === null) return;

  if (typeof value === 'string') {
    if (rule.minLength !== undefined) assert(value.length >= rule.minLength, `${path} is too short`);
    if (rule.maxLength !== undefined) assert(value.length <= rule.maxLength, `${path} is too long`);
    if (rule.pattern) assert(new RegExp(rule.pattern).test(value), `${path} does not match ${rule.pattern}`);
    if (rule.format === 'uri') assert(URL.canParse(value), `${path} must be an absolute URI`);
    if (rule.format === 'date-time') assert(!Number.isNaN(Date.parse(value)), `${path} must be a date-time`);
  }

  if (typeof value === 'number') {
    if (rule.minimum !== undefined) assert(value >= rule.minimum, `${path} is below minimum`);
    if (rule.maximum !== undefined) assert(value <= rule.maximum, `${path} is above maximum`);
    if (rule.multipleOf !== undefined) {
      const ratio = value / rule.multipleOf;
      assert(Math.abs(ratio - Math.round(ratio)) < 1e-9, `${path} is not a multiple of ${rule.multipleOf}`);
    }
  }

  if (Array.isArray(value) && rule.items) {
    value.forEach((item, index) => validate(item, rule.items, `${path}[${index}]`));
  }

  if (valueType(value) === 'object') {
    for (const key of rule.required ?? []) {
      assert(Object.hasOwn(value, key), `${path}.${key} is required`);
    }
    if (rule.additionalProperties === false) {
      for (const key of Object.keys(value)) {
        assert(Object.hasOwn(rule.properties ?? {}, key), `${path}.${key} is not allowed`);
      }
    }
    for (const [key, childRule] of Object.entries(rule.properties ?? {})) {
      if (Object.hasOwn(value, key)) validate(value[key], childRule, `${path}.${key}`);
    }
  }
}

const allowedStates = schema.properties.publication.properties.state.enum;
const scoredStates = new Set(['SCORED_RATING', 'LIMITED_SCORE']);

assert(schema.$schema === 'https://json-schema.org/draft/2020-12/schema', 'Unexpected JSON Schema draft');
assert(schema.properties.schema_version.const === example.schema_version, 'Schema version mismatch');
validate(example, schema);
assert(example.is_synthetic === true, 'Public example must be explicitly synthetic');
assert(example.brand.official_url.endsWith('.example.invalid'), 'Synthetic brand must use example.invalid');
assert(allowedStates.includes(example.publication.state), 'Unknown publication state');
assert(
  scoredStates.has(example.publication.state) || example.publication.score === null,
  'A non-scored publication state cannot carry a score',
);
assert(
  example.methodology.lifecycle_status !== 'CERTIFIED' || example.publication.score !== null,
  'Synthetic certified methodology cannot be attached to a null score',
);

for (const row of example.evidence.coverage) {
  assert(Number.isInteger(row.covered) && row.covered >= 0, 'Coverage numerator must be non-negative');
  assert(Number.isInteger(row.total) && row.total >= 0, 'Coverage denominator must be non-negative');
  assert(row.covered <= row.total, 'Coverage numerator cannot exceed denominator');
}

console.log('Public artifacts validated.');
