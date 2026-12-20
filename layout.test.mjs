import test from 'node:test'
import assert from 'node:assert/strict'
import { fit, compare } from './layout.mjs'
import { review } from './review.mjs'

test('exact fit needs no trailing gap', () => {
  assert.equal(fit(42, 20, 2), 2)
  assert.equal(fit(41, 20, 2), 1)
  assert.equal(fit(7, 8, 0), 0)
})
test('reject invalid units', () => {
  for (const n of [-1, 0, NaN, 1.5]) assert.throws(() => fit(42, n, 2), RangeError)
})
test('wider gaps reverse the ordering', () => {
  assert.deepEqual(compare().map(p => p.count), [4, 6])
  assert.deepEqual(compare(4).map(p => p.count), [3, 2])
})
test('each row is maximal and stays inside its available span', () => {
  for (let span = 0; span <= 100; span++)
    for (let unit = 1; unit <= 20; unit++)
      for (let gap = 0; gap <= 8; gap++) {
        const n = fit(span, unit, gap)
        assert.ok(n * unit + Math.max(0, n - 1) * gap <= span)
        assert.ok((n + 1) * unit + n * gap > span)
      }
})
const env = { XAI_API_KEY: 'mock', XAI_MODEL: 'mock' }
const mock = text => async () => Response.json({ status: 'completed',
  output: [{ type: 'message', content: [{ type: 'output_text', text }] }] })
test('mock selection returns local copy', async () => {
  assert.match(await review([], mock('access'), env), /vehicle/)
})
test('reject invented advice, HTTP failures and missing credentials', async () => {
  await assert.rejects(review([], mock('Approved'), env), /validated/)
  await assert.rejects(review([], async () => new Response(null, {status: 429}), env), /429/)
  await assert.rejects(review([], mock('access'), {}), /XAI_MODEL/)
})
