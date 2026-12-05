---
title: "How to calculate the gender pay gap: mean and median, step by step"
description: "The exact formula behind the mean and median gender pay gap under EU Directive 2023/970, which pay goes in, how to get hourly pay right and why the two figures often disagree."
tag: Pay Transparency
rank: 2
interactive: true
cluster: c1
date: 2026-12-05 12:00:00 +0100
translation: /it/blog/come-calcolare-gender-pay-gap-medio-mediano/
key_points:
  - "The Directive defines the gap as (men's pay − women's pay) ÷ men's pay, expressed as a percentage."
  - "It is calculated on gross hourly pay, so hours worked matter as much as salaries."
  - "The mean is pulled by a few high earners; the median shows the typical employee. You need both."
  - "Most errors come from the data, not the formula: missing pay elements, wrong hours, wrong headcount."
meta_description: "How to calculate the gender pay gap, mean and median, step by step under EU Directive 2023/970. With a free gender pay gap calculator."
---

The gender pay gap is the most quoted number in pay transparency and one of the most often miscalculated. The formula is simple. Everything around it is where companies go wrong.

## The formula

Directive 2023/970 defines the gender pay gap as the difference between the average pay of men and women, **expressed as a percentage of men's average pay**. The median gap uses the same logic with the median instead of the average.

<div class="tbl"><div class="tbl-s"><table>
<caption>Mean vs median gender pay gap</caption>
<thead><tr><th>Indicator</th><th>Formula</th><th>What it tells you</th></tr></thead>
<tbody>
<tr><td>Mean gap</td><td>(mean pay men − mean pay women) ÷ mean pay men</td><td>The overall difference, sensitive to very high and very low salaries</td></tr>
<tr><td>Median gap</td><td>(median pay men − median pay women) ÷ median pay men</td><td>The difference for the "typical" man and woman, less affected by extremes</td></tr>
</tbody></table></div><p class="tbl-note">A positive value means men earn more. A negative value means women earn more.</p></div>

The pay level the Directive refers to is **gross annual pay and the corresponding gross hourly pay**. In practice the gap is calculated per hour, because it is the only way to compare full-time and part-time employees fairly.

## Step by step

1. **Define the population.** All workers on the payroll in the reference period, including part-time and fixed-term staff. Decide how you treat leavers and joiners and apply the rule to everyone.
2. **Collect every pay element.** Base pay plus allowances, bonuses, overtime, benefits in kind with a value. Leaving out variable pay is the most common reason a gap looks smaller than it is.
3. **Calculate hourly pay.** Annual gross pay divided by hours actually paid in the year, using contractual hours adjusted for part-time and periods of absence.
4. **Split by sex and calculate.** Mean and median for men and for women, then apply the formula.
5. **Check before you publish.** Outliers, missing hours, people with zero pay in the period. One wrong line can move a small company's median by a full point.

Try it with your own figures:

<div class="wg" id="calc" data-wg="gap"></div>

## Why mean and median disagree

When the two numbers are close, pay is distributed in a similar way for men and women. When they are far apart, the distribution tells the story.

- **Mean higher than median:** a small group of very well-paid men (often senior management) pulls the male average up.
- **Median higher than mean:** most women sit in lower-paid roles, but a few senior women lift the female average.

<div class="case"><span class="case-tag">Worked example</span>
<h4>A 240-person manufacturer, before and after cleaning the data</h4>
<p>An HR team calculates a mean gap of 6.1% using base salaries only. After adding the production bonus, shift allowances and company cars, and moving from contractual to paid hours, the mean gap rises to 9.4% and the median to 11.2%.</p>
<p>The reason: shift allowances and the production bonus go mostly to men on the line, while several women work reduced hours in administration. Nothing changed in the pay itself. The first calculation was simply incomplete.</p>
<div class="case-out"><div><b>6.1%</b><span>first calculation, base pay only</span></div><div><b>9.4%</b><span>mean gap with all pay elements</span></div><div><b>11.2%</b><span>median gap on hourly pay</span></div></div>
<small>Illustrative example built on a typical case.</small></div>

## The mistakes that matter

<div class="tbl"><div class="tbl-s"><table>
<caption>Common errors and their effect</caption>
<thead><tr><th>Error</th><th>Effect on the gap</th><th>Fix</th></tr></thead>
<tbody>
<tr><td>Base pay only</td><td><span class="pill warn">Usually understated</span></td><td>Include every cash and in-kind element</td></tr>
<tr><td>Annual pay, not hourly</td><td><span class="pill bad">Distorted</span></td><td>Divide by hours actually paid</td></tr>
<tr><td>Contractual hours for everyone</td><td><span class="pill warn">Distorted for part-time</span></td><td>Use hours from payroll</td></tr>
<tr><td>Excluding leavers inconsistently</td><td><span class="pill info">Unstable year to year</span></td><td>Write a rule and apply it every year</td></tr>
</tbody></table></div></div>

The company-wide gap is only the first of the [seven indicators]({{ '/blog/seven-gender-pay-gap-indicators/' | relative_url }}). The one that triggers obligations is the gap within each [category of workers]({{ '/blog/categories-of-workers-equal-value/' | relative_url }}), where the [5% threshold]({{ '/blog/pay-gap-above-5-percent/' | relative_url }}) applies.
