import test from 'node:test';
import assert from 'node:assert/strict';

// Verification-only branch. This deliberate failure must block Release validation.
// Close the associated probe pull request without merging this file into main.
test('release gate probe deliberately rejects an invalid release', () => {
  assert.fail('Intentional release-gate activation proof; do not merge this probe.');
});
