// Counted words and money in the request flow: "1 отклик", not "1 откликов"; a plain "45000" offer reads "45 000 ₸".
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ruPlural, responsesLabel, responsesReceivedLabel } from '../lib/plural.ts';
import { formatPriceText } from '../lib/price.ts';

const forms = ['отклик', 'отклика', 'откликов'];
const expected = { 0: 2, 1: 0, 2: 1, 4: 1, 5: 2, 11: 2, 12: 2, 14: 2, 21: 0, 22: 1, 25: 2, 101: 0, 111: 2, 112: 2 };
for (const [count, index] of Object.entries(expected)) {
  assert.equal(ruPlural(Number(count), ...forms), forms[index], `ruPlural(${count})`);
}

assert.equal(responsesLabel('ru', 1), '1 отклик');
assert.equal(responsesLabel('ru', 3), '3 отклика');
assert.equal(responsesLabel('ru', 0), '0 откликов');
assert.equal(responsesLabel('kk', 5), '5 ұсыныс');
assert.equal(responsesLabel('en', 1), '1 response');
assert.equal(responsesLabel('en', 2), '2 responses');
assert.equal(responsesReceivedLabel('ru', 1), '1 отклик уже получен');
assert.equal(responsesReceivedLabel('ru', 2), '2 отклика уже получено');
assert.equal(responsesReceivedLabel('en', 1), '1 response already received');

assert.equal(formatPriceText('45000'), '45 000 ₸'.replace(' ', ' '));
assert.equal(formatPriceText('Договорная'), 'Договорная');

// Request prices and budgets are free text; every place that shows them must go through formatPriceText.
const client = fs.readFileSync('app/qoldan-client.tsx', 'utf8');
for (const raw of ['<em>{response.price}</em>', '<b>{r.budget}</b>', '<b>{activeRequestSelection.price}</b>', '{r.responses} {tr.responses}', 'откликов уже получено</b>']) {
  assert.ok(!client.includes(raw), `unformatted output is back in qoldan-client.tsx: ${raw}`);
}
assert.ok(!fs.readFileSync('app/request/[id]/page.tsx', 'utf8').includes('<b>{item.budget}</b>'), 'request page budget is formatted');
assert.ok(!/\$\{String\(row\.price\)\}/.test(fs.readFileSync('app/api/bootstrap/route.ts', 'utf8')), 'notification prices are formatted');

console.log('plural and request price test passed');
