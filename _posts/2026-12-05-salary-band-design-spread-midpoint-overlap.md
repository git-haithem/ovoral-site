---
title: "Designing salary bands: spread, midpoint progression and overlap"
description: "The three parameters that decide whether a salary band structure works: range spread, midpoint progression and overlap between levels. Typical values, trade-offs and an interactive band builder."
tag: Job Architecture
rank: 3
interactive: true
cluster: c3
date: 2026-12-05 09:20:00 +0100
translation: /it/blog/fasce-retributive-ampiezza-punto-medio-sovrapposizione/
key_points:
  - "Spread is the distance between band minimum and maximum; it grows with seniority."
  - "Midpoint progression is the step between one level and the next; 10% to 20% is common."
  - "Some overlap between levels is healthy; too much makes promotions meaningless."
  - "The three parameters interact: change one and the others move."
meta_description: "Salary band design: range spread, midpoint progression and overlap between levels, with a free calculator to build your structure."
---

Most salary band projects fail not because of the market data but because of three design choices made in an afternoon: how wide each band is, how far apart the levels are and how much they overlap. Get those right and the structure lasts for years.

## The three parameters

<div class="tbl"><div class="tbl-s"><table>
<caption>Band design parameters</caption>
<thead><tr><th>Parameter</th><th>Formula</th><th>What it controls</th></tr></thead>
<tbody>
<tr><td>Range spread</td><td>(maximum − minimum) ÷ minimum</td><td>How much pay can grow without a promotion</td></tr>
<tr><td>Midpoint progression</td><td>(midpoint of next level ÷ midpoint of this level) − 1</td><td>How much a promotion is worth</td></tr>
<tr><td>Overlap</td><td>Share of a band that also falls inside the next band</td><td>How much a senior person at one level can earn compared with a new person one level up</td></tr>
</tbody></table></div></div>

## Typical values

<div class="tbl"><div class="tbl-s"><table>
<caption>Common practice by type of role</caption>
<thead><tr><th>Role type</th><th class="n">Range spread</th><th class="n">Midpoint progression</th></tr></thead>
<tbody>
<tr><td>Operational and entry roles</td><td class="n">20% to 30%</td><td class="n">8% to 12%</td></tr>
<tr class="hl"><td>Professional roles</td><td class="n">30% to 50%</td><td class="n">12% to 18%</td></tr>
<tr><td>Management and senior specialists</td><td class="n">40% to 60%</td><td class="n">15% to 25%</td></tr>
<tr><td>Executives</td><td class="n">50% to 70%</td><td class="n">20% or more</td></tr>
</tbody></table></div><p class="tbl-note">Rules of thumb from common practice, not fixed standards. Fewer levels usually mean wider bands and bigger steps.</p></div>

Try changing the values yourself:

<div class="wg" id="calc" data-wg="band"></div>

## How they interact

With a 40% spread and 15% midpoint progression, adjacent bands overlap by about 60%. Narrow the spread to 30% and the overlap drops; raise the progression to 20% and it drops further. The trade-off:

- **More overlap** gives flexibility: a very experienced professional can earn more than a newly promoted senior. But if it is too high, people stop seeing the point of being promoted.
- **Less overlap** makes levels clearer and promotions more meaningful, but leaves people stuck at the top of their band sooner.

A useful check: the minimum of a level should normally sit above the midpoint of the level two steps below. If it doesn't, the structure has too many levels for the spread you chose.

<div class="case"><span class="case-tag">Worked example</span>
<h4>Fixing a structure where promotions didn't pay</h4>
<p>A 230-person services company had 9 levels, all with a 60% spread and an 8% midpoint progression. Bands overlapped by more than 80%. A promotion often meant no pay change at all, and managers used one-off bonuses to compensate.</p>
<ul><li>Levels are reduced from 9 to 7, merging pairs that differed only by title.</li><li>Spread is set at 30% for levels 1 and 2, 40% for 3 to 5, 50% for 6 and 7.</li><li>Midpoint progression rises to 15%.</li></ul>
<div class="case-out"><div><b>86% → 60%</b><span>average overlap between levels</span></div><div><b>8% → 15%</b><span>value of a promotion at midpoint</span></div><div><b>9 → 7</b><span>levels</span></div></div>
<small>Illustrative example built on a typical case.</small></div>

## Where the numbers come from

Midpoints are usually anchored to market data, typically the median for the role ([how to read P25, P50 and P75]({{ '/blog/salary-benchmarking-p25-p50-p75/' | relative_url }})). Spread and progression are design choices that reflect how your company wants people to grow. Once bands are set, use [compa-ratio]({{ '/blog/compa-ratio-what-it-is-how-to-use/' | relative_url }}) to place people in them and handle those who fall outside with [red and green circle rules]({{ '/blog/red-circle-green-circle-bringing-pay-into-range/' | relative_url }}).
