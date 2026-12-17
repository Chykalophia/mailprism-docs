import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BUILDER_URL, structuredDataJson} from './structuredData.ts';

test('the structured data is valid JSON for a free web application', () => {
  const data = JSON.parse(structuredDataJson());
  assert.equal(data['@type'], 'WebApplication');
  assert.equal(data.url, BUILDER_URL);
  assert.equal(data.isAccessibleForFree, true);
  assert.deepEqual(data.offers, {'@type': 'Offer', price: '0', priceCurrency: 'USD'});
});

test('it claims no rating, review or download count', () => {
  const data = JSON.parse(structuredDataJson());
  for (const key of ['aggregateRating', 'review', 'interactionStatistic', 'downloadUrl']) {
    assert.equal(key in data, false, key);
  }
});

test('it cannot close the script tag it sits in', () => {
  assert.equal(structuredDataJson().includes('<'), false);
});
