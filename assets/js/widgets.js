/* Ovoral article widgets: small calculators that run in the browser.
   Usage in an article: <div class="wg" data-wg="gap"></div>  (gap | compa | payout | band) */
(function () {
  var IT = (document.documentElement.lang || 'en').indexOf('it') === 0;
  var nf = new Intl.NumberFormat(IT ? 'it-IT' : 'en-GB', { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat(IT ? 'it-IT' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var nf2 = new Intl.NumberFormat(IT ? 'it-IT' : 'en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function eur(v) { return '€' + nf.format(Math.round(v)); }
  function num(el) { var v = parseFloat(String(el.value).replace(',', '.')); return isNaN(v) ? 0 : v; }
  function field(id, label, val, step) { return '<label>' + label + '<input type="number" inputmode="decimal" data-k="' + id + '" value="' + val + '" step="' + (step || 'any') + '"></label>'; }
  function head(title) { return '<div class="wg-h"><b>' + title + '</b><span>' + (IT ? 'Calcolatore' : 'Calculator') + '</span></div>'; }
  function bind(root, fn) { var inp = root.querySelectorAll('input'); inp.forEach(function (i) { i.addEventListener('input', fn); }); fn(); }
  function get(root, k) { return num(root.querySelector('[data-k="' + k + '"]')); }

  var W = {
    gap: function (root) {
      root.innerHTML = head(IT ? 'Divario retributivo: medio e mediano' : 'Pay gap: mean and median') +
        '<div class="wg-b"><div class="wg-f">' +
        field('m', IT ? 'Retribuzione oraria uomini (€)' : 'Men\'s hourly pay (€)', 21.4) +
        field('w', IT ? 'Retribuzione oraria donne (€)' : 'Women\'s hourly pay (€)', 19.6) +
        '</div><div class="wg-r"><span class="lbl">' + (IT ? 'Divario' : 'Gap') + '</span><div class="big" data-o="g"></div><p data-o="t"></p></div></div>' +
        '<p class="wg-note">' + (IT ? 'Formula della Direttiva: (uomini − donne) ÷ uomini. Inserisci medie o mediane: il calcolo è lo stesso. La soglia del 5% si applica alle singole categorie di lavoratori, non al dato aziendale.' : 'Directive formula: (men − women) ÷ men. Enter means or medians: the calculation is the same. The 5% threshold applies to each category of workers, not to the company figure.') + '</p>';
      bind(root, function () {
        var m = get(root, 'm'), w = get(root, 'w'), g = m > 0 ? (m - w) / m * 100 : 0;
        root.querySelector('[data-o="g"]').textContent = nf1.format(g) + '%';
        var t;
        if (Math.abs(g) < 5) t = IT ? 'Sotto il 5%. In una categoria di lavoratori non farebbe scattare la valutazione congiunta.' : 'Below 5%. In a category of workers, this would not trigger a joint pay assessment.';
        else t = IT ? '5% o più. In una categoria di lavoratori va giustificato con criteri oggettivi o corretto entro sei mesi.' : '5% or more. In a category of workers, it must be justified by objective criteria or fixed within six months.';
        if (g < 0) t += IT ? ' Valore negativo: le donne guadagnano di più.' : ' A negative value means women earn more.';
        root.querySelector('[data-o="t"]').textContent = t;
      });
    },
    compa: function (root) {
      root.innerHTML = head(IT ? 'Compa-ratio e posizione nella fascia' : 'Compa-ratio and range position') +
        '<div class="wg-b"><div class="wg-f">' +
        field('s', IT ? 'Retribuzione annua (€)' : 'Annual salary (€)', 46500, 500) +
        field('a', IT ? 'Minimo della fascia (€)' : 'Band minimum (€)', 40000, 500) +
        field('b', IT ? 'Massimo della fascia (€)' : 'Band maximum (€)', 56000, 500) +
        '</div><div class="wg-r"><span class="lbl">Compa-ratio</span><div class="big" data-o="c"></div><div class="wg-bar"><em style="left:50%"></em><i data-o="dot"></i></div><div class="wg-scale"><span data-o="mn"></span><span data-o="md"></span><span data-o="mx"></span></div><p data-o="t"></p></div></div>' +
        '<p class="wg-note">' + (IT ? 'Compa-ratio = retribuzione ÷ punto medio della fascia. Posizione nella fascia = (retribuzione − minimo) ÷ (massimo − minimo).' : 'Compa-ratio = salary ÷ band midpoint. Range position = (salary − minimum) ÷ (maximum − minimum).') + '</p>';
      bind(root, function () {
        var s = get(root, 's'), a = get(root, 'a'), b = get(root, 'b'), mid = (a + b) / 2;
        var cr = mid > 0 ? s / mid : 0, pos = b > a ? (s - a) / (b - a) : 0;
        root.querySelector('[data-o="c"]').textContent = nf2.format(cr);
        root.querySelector('[data-o="dot"]').style.left = Math.max(0, Math.min(100, pos * 100)) + '%';
        root.querySelector('[data-o="mn"]').textContent = eur(a);
        root.querySelector('[data-o="md"]').textContent = eur(mid);
        root.querySelector('[data-o="mx"]').textContent = eur(b);
        var t;
        if (s < a) t = IT ? 'Sotto il minimo della fascia: va riportato in fascia, di solito in uno o due cicli di revisione.' : 'Below the band minimum: bring into range, usually over one or two review cycles.';
        else if (s > b) t = IT ? 'Sopra il massimo ("red circle"): niente aumenti di base finché la fascia non lo raggiunge.' : 'Above the maximum ("red circle"): no base increases until the band catches up.';
        else if (cr < 0.9) t = IT ? 'Parte bassa della fascia: normale per chi è nuovo nel ruolo, da monitorare per chi è esperto.' : 'Lower part of the range: normal for someone new in the role, worth checking for an experienced performer.';
        else if (cr <= 1.1) t = IT ? 'Intorno al punto medio: retribuzione allineata a un profilo pienamente competente.' : 'Around the midpoint: pay in line with a fully competent performer.';
        else t = IT ? 'Parte alta della fascia: coerente con prestazioni ed esperienza superiori alla media.' : 'Upper part of the range: consistent with above-average performance and experience.';
        root.querySelector('[data-o="t"]').textContent = t + ' ' + (IT ? 'Posizione nella fascia: ' : 'Range position: ') + nf.format(pos * 100) + '%.';
      });
    },
    payout: function (root) {
      root.innerHTML = head(IT ? 'Curva di payout di un incentivo' : 'Incentive payout curve') +
        '<div class="wg-b"><div class="wg-f">' +
        field('t', IT ? 'Bonus a target (€)' : 'Target bonus (€)', 8000, 500) +
        field('th', IT ? 'Soglia di accesso (% obiettivo)' : 'Threshold (% of target)', 80, 1) +
        field('cap', IT ? 'Tetto (% obiettivo)' : 'Cap (% of target)', 130, 1) +
        '<label>' + (IT ? 'Risultato raggiunto' : 'Achievement') + ' <b data-o="av"></b><input type="range" data-k="a" min="50" max="150" value="105"></label>' +
        '</div><div class="wg-r"><span class="lbl">' + (IT ? 'Payout' : 'Payout') + '</span><div class="big" data-o="p"></div><p data-o="t"></p><svg viewBox="0 0 300 150" data-o="svg"></svg></div></div>' +
        '<p class="wg-note">' + (IT ? 'Curva di esempio: sotto la soglia nessun bonus; alla soglia il 50% del target; al 100% dell\'obiettivo il 100%; sopra, 2 punti di payout per ogni punto di risultato fino al tetto.' : 'Example curve: nothing below threshold; 50% of target at threshold; 100% at 100% achievement; above that, 2 points of payout per point of achievement up to the cap.') + '</p>';
      function pay(a, th, cap) {
        if (a < th) return 0;
        if (a <= 100) return th >= 100 ? 100 : 50 + (a - th) / (100 - th) * 50;
        var ac = Math.min(a, cap); return 100 + (ac - 100) * 2;
      }
      bind(root, function () {
        var t = get(root, 't'), th = Math.min(get(root, 'th'), 99), cap = Math.max(get(root, 'cap'), 100), a = get(root, 'a');
        root.querySelector('[data-o="av"]').textContent = nf.format(a) + '%';
        var p = pay(a, th, cap);
        root.querySelector('[data-o="p"]').textContent = eur(t * p / 100);
        root.querySelector('[data-o="t"]').textContent = (IT ? 'Pari al ' : 'That is ') + nf.format(p) + (IT ? '% del bonus a target.' : '% of the target bonus.');
        var X = function (v) { return 20 + (v - 50) / 100 * 270; }, Y = function (v) { return 135 - v / 200 * 125; };
        var d = 'M' + X(50) + ' ' + Y(0) + ' L' + X(th) + ' ' + Y(0) + ' L' + X(th) + ' ' + Y(50) + ' L' + X(100) + ' ' + Y(100) + ' L' + X(Math.min(cap, 150)) + ' ' + Y(pay(Math.min(cap, 150), th, cap)) + ' L' + X(150) + ' ' + Y(pay(150, th, cap));
        root.querySelector('[data-o="svg"]').innerHTML =
          '<line x1="20" y1="135" x2="290" y2="135" stroke="#E6E7EC"/><line x1="' + X(100) + '" y1="10" x2="' + X(100) + '" y2="135" stroke="#E6E7EC" stroke-dasharray="3 3"/>' +
          '<path d="' + d + '" fill="none" stroke="#1434CB" stroke-width="3" stroke-linejoin="round"/>' +
          '<circle cx="' + X(a) + '" cy="' + Y(p) + '" r="6" fill="#D9B862" stroke="#fff" stroke-width="2"/>' +
          '<text x="20" y="148" font-size="9" fill="#5B5F6B">50%</text><text x="' + (X(100) - 10) + '" y="148" font-size="9" fill="#5B5F6B">100%</text><text x="270" y="148" font-size="9" fill="#5B5F6B">150%</text>';
      });
    },
    band: function (root) {
      root.innerHTML = head(IT ? 'Costruisci una struttura di fasce' : 'Build a salary band structure') +
        '<div class="wg-b"><div class="wg-f">' +
        field('m', IT ? 'Punto medio del livello 1 (€)' : 'Level 1 midpoint (€)', 32000, 500) +
        field('p', IT ? 'Progressione tra punti medi (%)' : 'Midpoint progression (%)', 15, 1) +
        field('s', IT ? 'Ampiezza della fascia (%)' : 'Range spread (%)', 40, 1) +
        field('n', IT ? 'Numero di livelli' : 'Number of levels', 6, 1) +
        '</div><div class="wg-r" style="overflow-x:auto"><span class="lbl">' + (IT ? 'Risultato' : 'Result') + '</span><table data-o="tb"></table></div></div>' +
        '<p class="wg-note">' + (IT ? 'Ampiezza = (massimo − minimo) ÷ minimo. Sovrapposizione = quota della fascia che si sovrappone a quella del livello successivo.' : 'Spread = (maximum − minimum) ÷ minimum. Overlap = share of a band that overlaps with the next level.') + '</p>';
      bind(root, function () {
        var m = get(root, 'm'), p = get(root, 'p') / 100, s = get(root, 's') / 100, n = Math.max(2, Math.min(10, Math.round(get(root, 'n'))));
        var rows = [], prev = null;
        for (var i = 0; i < n; i++) {
          var mid = m * Math.pow(1 + p, i), mn = 2 * mid / (2 + s), mx = mn * (1 + s);
          rows.push({ l: i + 1, mn: mn, mid: mid, mx: mx });
        }
        var h = '<tr><th>' + (IT ? 'Livello' : 'Level') + '</th><th>Min</th><th>' + (IT ? 'Medio' : 'Mid') + '</th><th>Max</th><th>' + (IT ? 'Sovrapp.' : 'Overlap') + '</th></tr>';
        rows.forEach(function (r, i) {
          var nx = rows[i + 1], ov = nx ? Math.max(0, (r.mx - nx.mn) / (r.mx - r.mn)) : null;
          h += '<tr><td>L' + r.l + '</td><td>' + eur(r.mn) + '</td><td>' + eur(r.mid) + '</td><td>' + eur(r.mx) + '</td><td>' + (ov === null ? '–' : nf.format(ov * 100) + '%') + '</td></tr>';
        });
        root.querySelector('[data-o="tb"]').innerHTML = h;
      });
    },
    mix: function (root) {
      root.innerHTML = head(IT ? 'Pay mix di un executive: target e massimo' : 'Executive pay mix: target and maximum') +
        '<div class="wg-b"><div class="wg-f">' +
        field('b', IT ? 'Retribuzione fissa annua (€)' : 'Annual base salary (€)', 180000, 5000) +
        field('st', IT ? 'Bonus annuale a target (% del fisso)' : 'Annual bonus at target (% of base)', 50, 5) +
        field('sm', IT ? 'Bonus annuale massimo (% del target)' : 'Annual bonus maximum (% of target)', 150, 5) +
        field('lt', IT ? 'LTI a target (% del fisso, valore annuo)' : 'LTI at target (% of base, annual value)', 60, 5) +
        field('lm', IT ? 'LTI massimo (% del target)' : 'LTI maximum (% of target)', 150, 5) +
        '</div><div class="wg-r"><span class="lbl">' + (IT ? 'Retribuzione totale diretta a target' : 'Total direct compensation at target') + '</span><div class="big" data-o="tdc"></div><div class="wg-mix" data-o="bar"></div><div class="wg-leg" data-o="leg"></div><p data-o="t"></p></div></div>' +
        '<p class="wg-note">' + (IT ? 'Retribuzione totale diretta = fisso + bonus annuale + valore annuo dell\'LTI. Esclude benefit e previdenza. Il massimo è teorico: richiede il risultato massimo su tutti gli obiettivi.' : 'Total direct compensation = base + annual bonus + annual LTI value. Benefits and pension excluded. The maximum is theoretical: it needs maximum results on every measure.') + '</p>';
      bind(root, function () {
        var b = get(root, 'b'), st = b * get(root, 'st') / 100, lt = b * get(root, 'lt') / 100;
        var stM = st * get(root, 'sm') / 100, ltM = lt * get(root, 'lm') / 100, tdc = b + st + lt, mx = b + stM + ltM;
        root.querySelector('[data-o="tdc"]').textContent = eur(tdc);
        var pb = tdc ? b / tdc * 100 : 0, ps = tdc ? st / tdc * 100 : 0, pl = tdc ? lt / tdc * 100 : 0;
        root.querySelector('[data-o="bar"]').innerHTML = '<i style="width:' + pb + '%;background:#0E0F14"></i><i style="width:' + ps + '%;background:#1434CB"></i><i style="width:' + pl + '%;background:#D9B862"></i>';
        root.querySelector('[data-o="leg"]').innerHTML = '<span><em style="background:#0E0F14"></em>' + (IT ? 'Fisso ' : 'Base ') + nf.format(pb) + '%</span><span><em style="background:#1434CB"></em>' + (IT ? 'Bonus ' : 'Bonus ') + nf.format(ps) + '%</span><span><em style="background:#D9B862"></em>LTI ' + nf.format(pl) + '%</span>';
        var lev = b ? mx / b : 0;
        root.querySelector('[data-o="t"]').textContent = (IT ? 'Variabile a target: ' : 'Variable at target: ') + nf.format(ps + pl) + '%. ' + (IT ? 'Al massimo: ' : 'At maximum: ') + eur(mx) + ' (' + nf1.format(lev) + (IT ? ' volte il fisso). ' : ' times base). ') + (pl < ps ? (IT ? 'Il breve termine pesa più del lungo: tipico sotto il top management, raro per un CEO.' : 'Short term outweighs long term: typical below top management, rare for a CEO.') : (IT ? 'Il lungo termine pesa almeno quanto il breve: struttura tipica del top management.' : 'Long term weighs at least as much as short term: a typical top management structure.'));
      });
    },
    vest: function (root) {
      root.innerHTML = head(IT ? 'Vesting di performance share su TSR relativo' : 'Performance share vesting on relative TSR') +
        '<div class="wg-b"><div class="wg-f">' +
        field('g', IT ? 'Valore alla data di assegnazione (€)' : 'Award value at grant (€)', 100000, 5000) +
        field('pr', IT ? 'Variazione del prezzo dell\'azione nei 3 anni (%)' : 'Share price change over 3 years (%)', 20, 1) +
        '<label>' + (IT ? 'Posizione del TSR nel peer group (percentile)' : 'TSR position in the peer group (percentile)') + ' <b data-o="pv"></b><input type="range" data-k="p" min="0" max="100" value="62"></label>' +
        '</div><div class="wg-r"><span class="lbl">' + (IT ? 'Valore alla maturazione' : 'Value at vesting') + '</span><div class="big" data-o="v"></div><p data-o="t"></p><svg viewBox="0 0 300 150" data-o="svg"></svg></div></div>' +
        '<p class="wg-note">' + (IT ? 'Schema di esempio: sotto la mediana del peer group non matura nulla; alla mediana matura il 25%; al 75° percentile il 100%; tra i due punti, lineare. Il valore finale dipende anche dal prezzo dell\'azione.' : 'Example schedule: nothing vests below the peer median; 25% vests at the median; 100% at the 75th percentile; straight line in between. The final value also depends on the share price.') + '</p>';
      function v(p) { if (p < 50) return 0; if (p >= 75) return 100; return 25 + (p - 50) / 25 * 75; }
      bind(root, function () {
        var g = get(root, 'g'), pr = get(root, 'pr'), p = get(root, 'p'), pct = v(p), val = g * pct / 100 * (1 + pr / 100);
        root.querySelector('[data-o="pv"]').textContent = IT ? nf.format(p) + '°' : (function (n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); })(Math.round(p));
        root.querySelector('[data-o="v"]').textContent = eur(val);
        root.querySelector('[data-o="t"]').textContent = (IT ? 'Matura il ' : 'Vesting: ') + nf.format(pct) + (IT ? '% delle azioni assegnate. ' : '% of the shares granted. ') + (pct === 0 ? (IT ? 'Sotto la mediana: l\'assegnazione decade.' : 'Below median: the award lapses.') : (IT ? 'Rispetto al valore di assegnazione: ' : 'Against grant value: ') + (val >= g ? '+' : '') + nf.format((val / g - 1) * 100) + '%.');
        var X = function (q) { return 20 + q / 100 * 270; }, Y = function (q) { return 135 - q / 100 * 120; };
        var d = 'M' + X(0) + ' ' + Y(0) + ' L' + X(50) + ' ' + Y(0) + ' L' + X(50) + ' ' + Y(25) + ' L' + X(75) + ' ' + Y(100) + ' L' + X(100) + ' ' + Y(100);
        root.querySelector('[data-o="svg"]').innerHTML = '<line x1="20" y1="135" x2="290" y2="135" stroke="#E6E7EC"/><line x1="' + X(50) + '" y1="10" x2="' + X(50) + '" y2="135" stroke="#E6E7EC" stroke-dasharray="3 3"/><line x1="' + X(75) + '" y1="10" x2="' + X(75) + '" y2="135" stroke="#E6E7EC" stroke-dasharray="3 3"/>' +
          '<path d="' + d + '" fill="none" stroke="#1434CB" stroke-width="3" stroke-linejoin="round"/><circle cx="' + X(p) + '" cy="' + Y(pct) + '" r="6" fill="#D9B862" stroke="#fff" stroke-width="2"/>' +
          '<text x="16" y="148" font-size="9" fill="#5B5F6B">0</text><text x="' + (X(50) - 8) + '" y="148" font-size="9" fill="#5B5F6B">P50</text><text x="' + (X(75) - 8) + '" y="148" font-size="9" fill="#5B5F6B">P75</text><text x="280" y="148" font-size="9" fill="#5B5F6B">100</text>';
      });
    }
  };
  /* tables: add column labels so they can stack as cards on phones */
  document.querySelectorAll('.prose .tbl table').forEach(function (t) {
    var hs = [].map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    if (hs.length < 3) return;
    t.classList.add('stk');
    t.querySelectorAll('tbody tr').forEach(function (tr) { [].forEach.call(tr.children, function (td, i) { if (hs[i]) td.setAttribute('data-l', hs[i]); }); });
  });
  document.querySelectorAll('.wg[data-wg]').forEach(function (el) { var f = W[el.getAttribute('data-wg')]; if (f) f(el); });
})();
