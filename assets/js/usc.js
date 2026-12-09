/* US state laws vs EU Directive 2023/970 comparator. Facts checked December 2026. */
(function () {
  var root = document.getElementById('usc');
  if (!root) return;
  var DIMS = [
    ['logic', 'Core logic'],
    ['eval', 'Job evaluation'],
    ['report', 'Reporting & audit'],
    ['thresholds', 'Employee thresholds'],
    ['rights', 'Burden of proof & employee rights']
  ];
  var EU = {
    name: 'EU Directive 2023/970',
    tag: 'Applies to employers in all 27 Member States through national law',
    logic: '<b>Equal pay for equal work or work of equal value</b>, across different jobs. Transparency is the tool, not the goal: employers must be able to show that pay differences rest on objective, gender-neutral criteria.',
    eval: '<b>Required in substance.</b> Pay structures must allow employers to assess whether workers are in a comparable situation, using objective, gender-neutral criteria that include <b>skills, effort, responsibility and working conditions</b>. Workers are grouped into categories doing the same work or work of equal value.',
    report: '<b>Gender pay gap report with seven indicators</b>, including the gap by category of workers. If a category shows a gap of <b>5% or more</b> that objective criteria cannot justify and that is not fixed within six months, a <b>joint pay assessment</b> with workers\' representatives follows.',
    thresholds: 'Hiring transparency and information rights: <b>all employers</b>. Reporting: <b>250+</b> workers every year from 7 June 2027; <b>150–249</b> every three years from 7 June 2027; <b>100–149</b> every three years from 7 June 2031. Member States may exempt employers under 50 from the pay progression criteria duty.',
    rights: 'Workers can request their pay level and the <b>average pay by sex</b> for their category; the employer must answer within <b>two months</b>. Once facts suggest discrimination, the <b>employer must prove</b> there was none, and the burden also shifts when the employer has not met its transparency duties. Full compensation with no upper limit set in advance; at least three years to bring a claim.'
  };
  var US = {
    ny: {
      name: 'New York State & NYC',
      tag: 'NY Labor Law §194-b (Sept. 17, 2023) · NYC Local Law 32 (Nov. 1, 2022)',
      logic: '<b>Post the range.</b> Advertised jobs, promotions and transfers must show a good-faith salary or range (state law also requires the job description, if one exists). Equal pay applies to <b>substantially similar work</b> across protected classes.',
      eval: '<b>Not required.</b> Comparisons rest on substantially similar work. Ranges are usually set by market pricing.',
      report: '<b>No pay data report</b> to the state or the city.',
      thresholds: '<b>4+ employees</b> for pay range disclosure, statewide and in NYC (NYC: at least one employee working in the city).',
      rights: 'Employers cannot prohibit employees from inquiring about or discussing pay. Salary history questions are banned. In equal pay claims, the employer must prove its defense once unequal pay for substantially similar work is shown. NYC: no civil penalty for a first violation fixed within 30 days.'
    },
    ca: {
      name: 'California',
      tag: 'SB 1162 (Jan. 1, 2023) · Labor Code §1197.5 (Fair Pay Act)',
      logic: '<b>Post the range plus pay data reporting.</b> Job postings must include the pay scale. Equal pay applies to <b>substantially similar work</b>, viewed as a composite of skill, effort and responsibility, under similar working conditions, by sex, race and ethnicity.',
      eval: '<b>Not mandated</b>, but substantially similar work is judged on actual job content, not titles, so a structured job analysis is the practical defense.',
      report: '<b>Annual pay data report</b> to the Civil Rights Department, due the second Wednesday of May: headcount, hours worked and <b>median and mean hourly rate</b> by race, ethnicity and sex within each job category.',
      thresholds: 'Pay scale in postings: <b>15+ employees</b>. Pay data report: <b>100+ employees</b> (plus a separate report for 100+ workers hired through labor contractors).',
      rights: 'Current employees can request the pay scale for their own position. The employer must show that a bona fide factor accounts for the <b>entire</b> wage differential; prior salary cannot justify a disparity.'
    },
    il: {
      name: 'Illinois',
      tag: 'Equal Pay Act of 2003, as amended (postings from Jan. 1, 2025)',
      logic: '<b>Post the range and benefits, plus state certification.</b> Postings must include the pay scale and a general description of benefits. Equal pay covers sex and race (African American).',
      eval: '<b>Not required.</b> The compliance statement asks how pay is set (for example market pricing or a performance pay system), but no job evaluation method is mandated.',
      report: '<b>Equal Pay Registration Certificate</b> every two years: EEO-1, a list of employees with pay data, a $150 fee and a compliance statement signed by an officer or counsel.',
      thresholds: 'Pay and benefits in postings: <b>15+ employees</b> (counted nationwide) for roles performed at least partly in Illinois or reporting into Illinois. Certificate: <b>100+ employees in Illinois</b>.',
      rights: 'Promotion opportunities must be announced to current employees. Salary history questions are banned. Posting penalties range from $500 to $10,000. A certificate is not a defense against an equal pay claim.'
    },
    wa: {
      name: 'Washington',
      tag: 'Equal Pay and Opportunities Act, RCW 49.58 (amended July 27, 2025)',
      logic: '<b>Post the range and benefits.</b> Postings must show the wage scale or salary range (or the fixed rate, if only one is offered) and a general description of benefits.',
      eval: '<b>Not required.</b> Equal pay applies to employees who are similarly employed.',
      report: '<b>No pay data report.</b>',
      thresholds: '<b>15+ employees</b> and at least one employee in Washington.',
      rights: 'An employee offered a transfer or promotion can request the wage scale or salary range. Statutory damages of $100 to $5,000 per violation; until July 27, 2027 employers have five business days to correct a defective posting after notice.'
    },
    ma: {
      name: 'Massachusetts',
      tag: 'Act Relative to Salary Range Transparency (Oct. 29, 2025)',
      logic: '<b>Post the range plus EEO data filing.</b> Postings must include a pay range, and ranges must be shared with applicants and employees in set situations. Equal pay applies to <b>comparable work</b>.',
      eval: '<b>Not required.</b>',
      report: '<b>EEO data report</b> (most recent EEO-1) to the Commonwealth every year by Feb. 1, used for aggregate public reporting by industry.',
      thresholds: 'Pay ranges: <b>25+ employees</b> in Massachusetts. EEO data report: <b>100+ employees</b> in Massachusetts.',
      rights: 'Applicants and employees can request the pay range on application, promotion, transfer or on request in their current role. Until Oct. 29, 2027 employers have two business days to cure a violation after a notice from the Attorney General.'
    },
    co: {
      name: 'Colorado',
      tag: 'Equal Pay for Equal Work Act (2021, amended Jan. 1, 2024)',
      logic: '<b>Post the range and benefits, and announce promotions.</b> Postings must include pay and benefits, and employers must make reasonable efforts to notify Colorado employees of promotion opportunities.',
      eval: '<b>Not required.</b> Equal pay applies to substantially similar work, as a composite of skill, effort and responsibility.',
      report: '<b>No pay data report.</b>',
      thresholds: '<b>1+ employee</b> in Colorado. Postings for jobs performed entirely outside Colorado are not covered.',
      rights: 'Salary history questions are banned. Fines of $500 to $10,000 per violation for posting and notice breaches.'
    }
  };
  var bar = root.querySelector('.usc-states'), out = root.querySelector('.usc-grid'), cur = 'ny';
  Object.keys(US).forEach(function (k) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = US[k].name; b.dataset.k = k;
    b.setAttribute('aria-pressed', k === cur);
    b.addEventListener('click', function () { cur = k; render(); });
    bar.appendChild(b);
  });
  function render() {
    bar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === cur); });
    var s = US[cur], h = '<div class="usc-head"><div><span>US</span><b>' + s.name + '</b><em>' + s.tag + '</em></div><div class="eu"><span>EU</span><b>' + EU.name + '</b><em>' + EU.tag + '</em></div></div>';
    DIMS.forEach(function (d, i) {
      h += '<div class="usc-row"><div class="usc-dim"><i>0' + (i + 1) + '</i>' + d[1] + '</div><div class="usc-c">' + s[d[0]] + '</div><div class="usc-c eu">' + EU[d[0]] + '</div></div>';
    });
    out.innerHTML = h;
  }
  render();
})();
