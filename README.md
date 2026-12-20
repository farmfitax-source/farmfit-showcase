# FarmFIT AX · Greenhouse layout lab

A grower has a 48 × 36 m plot. Each greenhouse takes up 8 × 20 m. Should the long sides run across the plot or along it?

**The answer flips when the grower asks for two more metres between structures.**

![Plan B fits six greenhouses at a two-metre gap. Plan A fits three at a four-metre gap.](field.svg)

## Reproduce the comparison

Use Node.js 22 or later. The default run needs no packages, credentials or network access.

```sh
git clone https://github.com/farmfitax-source/farmfit-showcase.git
cd farmfit-showcase
node demo.mjs
node --test
```

| Gap | Plan A · 8 × 20 m | Plan B · 20 × 8 m | Larger footprint |
| --- | --- | --- | --- |
| 2 m | 4 × 1 = 4 units | 2 × 3 = 6 units | B by 320 m² |
| 4 m | 3 × 1 = 3 units | 1 × 2 = 2 units | A by 160 m² |

### Why one extra metre matters

A 3 m margin on every edge leaves **42 × 30 m**. Two 20 m sides and a 2 m gap use all 42 m. Even a 3 m gap would require 43 m, so Plan B loses an entire column.

Try the boundary case yourself.

```sh
node --input-type=module -e "import { compare } from './layout.mjs'; console.table(compare(3))"
```

For each axis, [the solver](layout.mjs) finds the largest whole number of units that fits. Only neighbouring units need a gap.

```text
n × unit + (n − 1) × gap ≤ span
n = floor((span + gap) / (unit + gap))
```

The [test suite](layout.test.mjs) checks exact fits, invalid dimensions, the ranking reversal and 18,180 combinations of span, unit and gap. For each combination it tests that the row fits and one more unit would overflow.

## Where Grok fits

The counts leave a practical question unanswered. Can the widest vehicle reach the entrance and turn? The optional [Grok adapter](review.mjs) gives the model a vehicle-access scenario and the synthetic results. It asks for one of three IDs, then displays a locally written question. The model cannot change the geometry or write a construction recommendation.

| Returned ID | Field check |
| --- | --- |
| `access` | Turning room and entrance access |
| `drainage` | Roof runoff during heavy rain |
| `survey` | Boundary measurements |

For an optional live request, set `XAI_API_KEY` and `XAI_MODEL` in your environment to a key and model available to your account. Run `node demo.mjs --grok`. This sends synthetic inputs to the [xAI Responses API](https://docs.x.ai/developers/rest-api-reference/inference/chat) and may incur charges. Keep credentials out of source control.

**Validation status** · The adapter has been tested with mocked responses only. An unexpected ID or an incomplete response stops the review. The next experiment is to measure selection accuracy on paired Korean and English questions about access, drainage and boundaries.

## Scope

This standalone example uses invented dimensions and a uniform grid. It excludes mixed orientations, terrain, turning paths, sunlight, structural loads and local planning rules. The margin is an example assumption. A higher count alone cannot establish whether a site is usable.

[More about FarmFIT AX](https://github.com/farmfitax-source)
