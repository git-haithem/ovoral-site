/* Ovoral Pay Transparency Checker
   Data: /assets/data/pay-transparency.json (update that file when a country moves forward). */
(function () {
  var root = document.getElementById('ptc');
  if (!root) return;
  var L = root.getAttribute('data-lang') === 'it' ? 'it' : 'en';
  var BASE = root.getAttribute('data-base') || '';

  var T = {
    en: {
      choose: 'Select a country', status: { inforce: 'In force', adopted: 'Adopted, not yet in force', partial: 'Partly in force', bill: 'Bill in progress', notyet: 'Not yet transposed', paused: 'Paused' },
      size: function (n) { return n + ' employees'; },
      law: 'National law', since: 'Applies since', from: 'Applies from', reviewed: 'Last reviewed',
      firstDeadline: 'Your first deadline', nextStep: 'Next milestone',
      nowLabel: 'Already applicable', nowSub: function (d, f) { return 'National rules apply ' + (f ? 'from ' : 'since ') + d + '.'; },
      reportBy: function (d) { return 'First gender pay gap report due by ' + d + '.'; },
      noLaw: 'No national deadline yet', noLawSub: 'The Directive deadline passed on 7 June 2026. National rules can arrive at any time, so preparing now is the safer route.',
      dirRef: function (d) { return 'Directive reference for your size: first report by ' + d + '.'; },
      oblTitle: 'What applies to you', actTitle: 'What to do now',
      obl: {
        range: ['Pay range before hiring', 'Candidates must receive the starting pay or pay range for the role.'],
        history: ['No pay history questions', 'You may not ask candidates what they earn or earned.'],
        criteria: ['Transparent pay criteria', 'Employees must be able to see the criteria used to set pay and progression.'],
        rti: ['Right to pay information', 'Employees can ask for their pay level and the average pay of comparable roles, by sex.'],
        reporting: ['Gender pay gap reporting', 'Seven indicators reported to the national authority.'],
        jpa: ['Joint pay assessment', 'Required if a category shows a gap of 5% or more that is not justified and not corrected within six months.']
      },
      chip: { now: 'Applies now', from: function (d) { return 'From ' + d; }, expected: 'Expected', notreq: 'Not required at your size', exempt: 'Possible exemption under 50', voluntary: 'Not required at your size' },
      freq: { annual: 'every year', '3y': 'every three years' },
      repDetail: function (f, d) { return 'Report ' + f + ', first by ' + d + '.'; },
      act: {
        range: 'Add the pay or pay range to every open role, offer template and agency brief.',
        history: 'Remove pay history questions from forms, interviews and recruiter scripts.',
        criteria: 'Write down the criteria behind pay levels and progression, and make them accessible.',
        rti: 'Set up a simple process to answer pay information requests within two months.',
        reporting: 'Define categories of workers and run the seven indicators on your payroll data.',
        jpa: 'Check every category for gaps of 5% or more before your first report, while there is still time to correct them.',
        prep: 'Use the Directive as your reference: national laws can add to it, but cannot go below it.'
      },
      note: 'Country notes', disclaimer: 'For guidance only. This tool reflects the Directive and the national laws known at the date of the last review; it is not legal advice.',
      ctaT: 'Want to know what your numbers will show?', ctaP: 'See a complete sample analysis, or tell us about your case.', cta1: 'Get the sample report', cta2: 'Contact us', sa: 'How ready is your company? Take the 2-minute self-assessment',
      empty: 'Choose a country and enter your number of employees to see your results.',
      bad: 'Enter a number of employees between 1 and 1,000,000.', all: 'All', months: ['January','February','March','April','May','June','July','August','September','October','November','December']
    },
    it: {
      choose: 'Seleziona un paese', status: { inforce: 'In vigore', adopted: 'Approvata, non ancora in vigore', partial: 'In vigore in parte', bill: 'Disegno di legge in corso', notyet: 'Non ancora recepita', paused: 'Sospeso' },
      size: function (n) { return n + ' dipendenti'; },
      law: 'Legge nazionale', since: 'In vigore dal', from: 'In vigore dal', reviewed: 'Ultimo aggiornamento',
      firstDeadline: 'La tua prima scadenza', nextStep: 'Prossimo passaggio',
      nowLabel: 'Già in vigore', nowSub: function (d) { return 'Le regole nazionali si applicano dal ' + d + '.'; },
      reportBy: function (d) { return 'Primo report sul divario retributivo entro il ' + d + '.'; },
      noLaw: 'Nessuna scadenza nazionale ancora', noLawSub: 'Il termine della Direttiva è scaduto il 7 giugno 2026. Le regole nazionali possono arrivare in qualsiasi momento: prepararsi ora è la scelta più prudente.',
      dirRef: function (d) { return 'Riferimento della Direttiva per la tua dimensione: primo report entro il ' + d + '.'; },
      oblTitle: 'Cosa si applica alla tua azienda', actTitle: 'Cosa fare adesso',
      obl: {
        range: ['Retribuzione prima dell\'assunzione', 'I candidati devono ricevere la retribuzione iniziale o la fascia prevista per il ruolo.'],
        history: ['Niente domande sulle retribuzioni passate', 'Non si può chiedere ai candidati quanto guadagnano o guadagnavano.'],
        criteria: ['Criteri retributivi trasparenti', 'I dipendenti devono poter conoscere i criteri per definire retribuzione e progressione.'],
        rti: ['Diritto all\'informazione', 'I dipendenti possono chiedere il proprio livello retributivo e la media per ruoli comparabili, per sesso.'],
        reporting: ['Rendicontazione del divario', 'Sette indicatori comunicati all\'autorità nazionale.'],
        jpa: ['Valutazione congiunta', 'Necessaria se una categoria mostra un divario del 5% o più non giustificato e non corretto entro sei mesi.']
      },
      chip: { now: 'Si applica ora', from: function (d) { return 'Dal ' + d; }, expected: 'Prevista', notreq: 'Non richiesta per la tua dimensione', exempt: 'Possibile esenzione sotto i 50', voluntary: 'Non richiesta per la tua dimensione' },
      freq: { annual: 'ogni anno', '3y': 'ogni tre anni' },
      repDetail: function (f, d) { return 'Report ' + f + ', il primo entro il ' + d + '.'; },
      act: {
        range: 'Indica la retribuzione o la fascia in ogni posizione aperta, nei modelli di offerta e nei brief alle agenzie.',
        history: 'Elimina le domande sulle retribuzioni passate da moduli, colloqui e script dei selezionatori.',
        criteria: 'Metti per iscritto i criteri di livelli retributivi e progressione, e rendili accessibili.',
        rti: 'Prepara un processo semplice per rispondere alle richieste di informazioni entro due mesi.',
        reporting: 'Definisci le categorie di lavoratori e calcola i sette indicatori sui dati retributivi.',
        jpa: 'Verifica ogni categoria per divari del 5% o più prima del primo report, finché c\'è tempo per correggerli.',
        prep: 'Usa la Direttiva come riferimento: le leggi nazionali possono aggiungere obblighi, ma non scendere sotto quel livello.'
      },
      note: 'Note sul paese', disclaimer: 'Solo a titolo orientativo. Lo strumento riflette la Direttiva e le leggi nazionali note alla data dell\'ultimo aggiornamento; non costituisce consulenza legale.',
      ctaT: 'Vuoi sapere cosa mostreranno i tuoi numeri?', ctaP: 'Guarda un esempio completo di analisi, oppure raccontaci il tuo caso.', cta1: 'Scarica il report di esempio', cta2: 'Contattaci', sa: 'Quanto è pronta la tua azienda? Fai il self-assessment in 2 minuti',
      empty: 'Scegli un paese e inserisci il numero di dipendenti per vedere i risultati.',
      bad: 'Inserisci un numero di dipendenti tra 1 e 1.000.000.', all: 'Tutti', months: ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre']
    }
  }[L];

  function fmt(iso) { var p = iso.split('-'); var d = +p[2]; return (L === 'it' && d === 1 ? '1°' : d) + ' ' + T.months[+p[1] - 1] + ' ' + p[0]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var today = new Date().toISOString().slice(0, 10);

  var sel = root.querySelector('#ptc-country'), inp = root.querySelector('#ptc-emp'), out = document.getElementById('ptc-result'),
      grid = document.getElementById('ptc-grid'), filters = document.getElementById('ptc-filters'), rev = document.querySelectorAll('[data-ptc-reviewed]');
  var DATA = null;

  fetch(BASE + 'assets/data/pay-transparency.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    rev.forEach(function (el) { el.textContent = fmt(d.updated); });
    d.countries.forEach(function (c) {
      var o = document.createElement('option'); o.value = c.code; o.textContent = c.name[L]; sel.appendChild(o);
    });
    var pre = new URLSearchParams(location.search);
    if (pre.get('c')) sel.value = pre.get('c').toUpperCase();
    if (pre.get('n')) inp.value = pre.get('n');
    buildGrid('all');
    if (sel.value && inp.value) run();
  });

  function tierFor(tiers, n) { for (var i = 0; i < tiers.length; i++) if (n >= tiers[i].min) return tiers[i]; return null; }

  function run(e) {
    if (e) e.preventDefault();
    if (!DATA) return;
    var c = DATA.countries.filter(function (x) { return x.code === sel.value; })[0];
    var n = parseInt(String(inp.value).replace(/[^\d]/g, ''), 10);
    if (!c) { sel.focus(); return; }
    if (!n || n < 1 || n > 1000000) { out.innerHTML = '<p class="ptc-err">' + T.bad + '</p>'; inp.focus(); return; }
    var inforce = c.status === 'inforce';
    var partial = (c.inforce || []);
    var tiers = c.reporting || DATA.directive_reporting;
    var tier = tierFor(tiers, n);
    var fut = !!(c.since && c.since > today);

    function genChip(key) {
      if (inforce || partial.indexOf(key) > -1) {
        var since = c.since || today;
        return since <= today ? ['now', T.chip.now] : ['from', T.chip.from(fmt(since))];
      }
      return ['exp', T.chip.expected];
    }
    var rows = [];
    ['range', 'history', 'criteria', 'rti'].forEach(function (k) {
      var ch = genChip(k), extra = '';
      if (k === 'criteria' && n < 50) extra = '<span class="ptc-mini">' + T.chip.exempt + '</span>';
      rows.push({ k: k, chip: ch, extra: extra });
    });
    if (tier) {
      var lawRep = inforce;
      var ch = lawRep ? (tier.first <= today ? ['now', T.chip.now] : ['from', T.chip.from(fmt(tier.first))]) : ['exp', T.chip.expected];
      rows.push({ k: 'reporting', chip: ch, extra: '<span class="ptc-mini">' + T.repDetail(T.freq[tier.freq], fmt(tier.first)) + '</span>' });
      rows.push({ k: 'jpa', chip: ch, extra: '' });
    } else {
      rows.push({ k: 'reporting', chip: ['no', T.chip.notreq], extra: '' });
      rows.push({ k: 'jpa', chip: ['no', T.chip.notreq], extra: '' });
    }

    // headline
    var big, sub;
    var repTxt = function (t) { return c.repby ? c.repby[L].replace('{d}', fmt(t.first)) : T.reportBy(fmt(t.first)); };
    if (inforce && fut) {
      big = fmt(c.since); sub = T.nowSub(fmt(c.since), true) + (tier ? ' ' + repTxt(tier) : '');
    } else if (inforce) {
      if (tier && tier.first > today) { big = fmt(tier.first); sub = (c.repby ? c.repby[L].replace('{d}', fmt(tier.first)) : T.reportBy(fmt(tier.first))) + ' ' + T.nowSub(fmt(c.since), fut); }
      else { big = fut ? fmt(c.since) : T.nowLabel; sub = T.nowSub(fmt(c.since), fut); }
    } else if (partial.length) {
      big = T.nowLabel; sub = T.nowSub(fmt(c.since)) + (tier ? ' ' + T.dirRef(fmt(tier.first)) : '');
    } else {
      big = T.noLaw; sub = T.noLawSub + (tier ? ' ' + T.dirRef(fmt(tier.first)) : '');
    }

    var acts = [];
    if (!inforce && !partial.length) acts.push(T.act.prep);
    ['range', 'history', 'criteria', 'rti'].forEach(function (k) { acts.push(T.act[k]); });
    if (tier) { acts.push(T.act.reporting); acts.push(T.act.jpa); }

    var stLabel = (c.status === 'inforce' && fut) ? T.status.adopted : T.status[c.status];
    var html = '';
    html += '<div class="ptc-head"><div><span class="ptc-st st-' + c.status + '">' + stLabel + '</span><h2>' + esc(c.name[L]) + ' · ' + T.size(n.toLocaleString(L === 'it' ? 'it-IT' : 'en-GB')) + '</h2>';
    if (c.lawname) html += '<p class="ptc-law">' + T.law + ': <b>' + esc(c.lawname) + '</b>' + (c.since ? ' · ' + (fut ? T.from : T.since) + ' ' + fmt(c.since) : '') + '</p>';
    else if (c.expected) html += '<p class="ptc-law">' + esc(c.expected[L]) + '</p>';
    html += '</div></div>';
    html += '<div class="ptc-grid2"><div class="ptc-dead"><span class="ptc-k">' + (inforce || partial.length ? T.firstDeadline : T.nextStep) + '</span><div class="ptc-big">' + big + '</div><p>' + sub + '</p></div>';
    html += '<div class="ptc-note"><span class="ptc-k">' + T.note + '</span><p>' + esc(c.note[L]) + '</p></div></div>';
    html += '<div class="ptc-cols"><div><h3>' + T.oblTitle + '</h3><ul class="ptc-obl">';
    rows.forEach(function (r) {
      html += '<li class="o-' + r.chip[0] + '"><div><b>' + T.obl[r.k][0] + '</b><span>' + T.obl[r.k][1] + '</span>' + r.extra + '</div><em class="chip c-' + r.chip[0] + '">' + r.chip[1] + '</em></li>';
    });
    html += '</ul></div><div><h3>' + T.actTitle + '</h3><ol class="ptc-act">';
    acts.forEach(function (a) { html += '<li>' + a + '</li>'; });
    html += '</ol></div></div>';
    html += '<a class="psa-chk" href="' + BASE + (L === 'it' ? 'it/' : '') + 'pay-transparency-assessment/">' + T.sa + ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>';
    html += '<div class="ptc-cta"><div><b>' + T.ctaT + '</b><span>' + T.ctaP + '</span></div><div class="ptc-cta-b"><a class="btn small" href="' + BASE + 'sample-report/">' + T.cta1 + '</a><a class="btn ghost small" href="mailto:hello@ovoral.com">' + T.cta2 + '</a></div></div>';
    html += '<p class="ptc-disc">' + T.disclaimer + ' ' + T.reviewed + ': ' + fmt(DATA.updated) + '.</p>';
    out.innerHTML = html;
    out.classList.add('show');
    var url = new URL(location.href); url.searchParams.set('c', c.code); url.searchParams.set('n', n); history.replaceState(null, '', url);
    if (e) out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function buildGrid(f) {
    var counts = { all: DATA.countries.length };
    DATA.countries.forEach(function (c) { counts[c.status] = (counts[c.status] || 0) + 1; });
    var order = ['all', 'inforce', 'partial', 'bill', 'notyet', 'paused'];
    filters.innerHTML = order.filter(function (k) { return counts[k]; }).map(function (k) {
      return '<button type="button" data-f="' + k + '" class="' + (k === f ? 'on' : '') + '">' + (k === 'all' ? T.all : T.status[k]) + ' <i>' + counts[k] + '</i></button>';
    }).join('');
    grid.innerHTML = DATA.countries.filter(function (c) { return f === 'all' || c.status === f; }).map(function (c) {
      return '<button type="button" class="cty" data-c="' + c.code + '"><span class="dot st-' + c.status + '"></span><b>' + esc(c.name[L]) + '</b><small>' + ((c.status === 'inforce' && c.since && c.since > today) ? T.status.adopted : T.status[c.status]) + '</small></button>';
    }).join('');
  }

  root.querySelector('form').addEventListener('submit', run);
  filters.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) buildGrid(b.getAttribute('data-f')); });
  grid.addEventListener('click', function (e) {
    var b = e.target.closest('.cty'); if (!b) return;
    sel.value = b.getAttribute('data-c');
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (inp.value) run(); else setTimeout(function () { inp.focus(); }, 400);
  });
  root.querySelectorAll('[data-n]').forEach(function (b) {
    b.addEventListener('click', function () { inp.value = b.getAttribute('data-n'); if (sel.value) run(); });
  });
})();
