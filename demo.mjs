import { compare } from './layout.mjs'
import { review } from './review.mjs'

const cases = [2, 4].map(gapM => ({ gapM, plans: compare(gapM) }))
for (const {gapM, plans} of cases) {
  console.log('Gap in metres:', gapM)
  console.table(plans)
}
if (process.argv.includes('--grok')) {
  console.log(await review(cases))
}
