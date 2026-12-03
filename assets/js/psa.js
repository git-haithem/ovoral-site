/* Ovoral Pay Transparency Self-Assessment
   10 questions, 5 areas. Answers: yes = 2, partly = 1, no / don't know = 0.
   Everything runs in the browser: no answer is sent anywhere. */
(function () {
  var root = document.getElementById('psa');
  if (!root) return;
  var L = root.getAttribute('data-lang') === 'it' ? 'it' : 'en';
  var BASE = root.getAttribute('data-base') || '';

  var T = {
    en: {
      start: 'Start the assessment', of: function (i, n) { return 'Question ' + i + ' of ' + n; },
      back: 'Back', restart: 'Start again',
      opts: [['Yes', 'Done and documented'], ['Partly', 'Work in progress'], ['No / not sure', 'Not yet, or I don\'t know']], keys: 'Tip: press 1, 2 or 3',
      areas: ['Roles and criteria', 'Hiring', 'Pay structure and data', 'Measuring the gap', 'Governance and employees'],
      q: [
        ['Have you grouped all roles into levels or job families, using clear and gender-neutral criteria?', 'This is the basis for deciding which roles count as work of equal value.'],
        ['Are the criteria you use to set pay and progression written down and available to employees?', 'Employees must be able to see how pay levels and pay progression are decided.'],
        ['Can you give candidates the starting pay or pay range for every open role?', 'In the job ad or before the interview, including roles handled by agencies.'],
        ['Have you removed pay history questions from forms, interviews and recruiter scripts?', 'Candidates may not be asked what they earn or earned in previous jobs.'],
        ['Do you have pay ranges for each level, checked against the market?', 'Ranges make it easier to share figures with candidates and to justify differences.'],
        ['Is your pay data (base, variable, benefits, hours, role, gender) in one place and reliable?', 'Without clean data the seven indicators take weeks instead of days.'],
        ['Have you calculated your gender pay gap at least once (mean, median, variable pay, quartiles)?', 'These are the indicators the Directive asks companies to report.'],
        ['Have you checked the gap inside each category of workers doing work of equal value?', 'A gap of 5% or more that cannot be justified triggers a joint pay assessment.'],
        ['Do you have a process to answer employee requests for pay information within two months?', 'Employees can ask for their pay level and the average pay of comparable roles, by sex.'],
        ['Is there a clear owner, a timeline and a budget to correct any gaps before your first deadline?', 'Fixing gaps takes at least one pay review cycle, often two.']
      ],
      act: [
        'Group roles into levels or families and agree on the criteria (skills, effort, responsibility, working conditions).',
        'Write down the criteria behind pay and progression, then publish them where employees can find them.',
        'Prepare a starting pay or range for every open role, and brief recruiters and agencies.',
        'Remove pay history questions from application forms, interview guides and agency briefs.',
        'Build or update pay ranges for each level using reliable market data.',
        'Bring payroll and HR data into one clean file, with role, level, hours and every pay element.',
        'Run the seven indicators on your current payroll to see where you stand.',
        'Check each category of equal-value work and flag any gap of 5% or more.',
        'Set up a simple request process: who answers, what data is shared and within what time.',
        'Name an owner, set a timeline and reserve a budget for corrections in the next pay review.'
      ],
      lv: [
        ['Early stage', 'Most of the groundwork is still to be done. The good news: starting now leaves enough time to do it properly.'],
        ['Work in progress', 'The foundations are there, but some gaps would show up in a first report or an employee request.'],
        ['Well on track', 'You are in a good position. The next step is checking that the numbers hold up when you run them.']
      ],
      result: 'Your result', score: 'Readiness score', byArea: 'Score by area', priorities: 'Where to start',
      none: 'No major gaps found. Run the seven indicators to confirm it with your own data.',
      ctaH: ['A lot to set up. Let\'s do it together.', 'The foundations are there. Let\'s close the gaps.', 'You are on track. Let\'s prove it with the numbers.'],
      ctaS: 'In a first consultation we go through your answers, set the priorities and build a realistic timeline for the deadlines that apply to you.',
      ctaL: ['Review of your answers', 'Priorities and timing against your deadlines', 'An estimate of the work involved'],
      ctaA: 'Request a consultation', ctaB: 'See the sample report', ctaQ: 'Request a consultation',
      mailS: function (s, l) { return 'Pay Transparency Self-Assessment: ' + s + '/100 (' + l + ')'; },
      mailB: function (s, l, a) { return 'Hi,\n\nI completed the Pay Transparency Self-Assessment on ovoral.com.\n\nScore: ' + s + '/100 (' + l + ')\n' + a + '\nI would like to book a consultation to understand where to start.\n\nCompany:\nNumber of employees:\nCountry:\n'; },
      chk: 'Check your deadlines with the Pay Transparency Checker',
      disc: 'Indicative self-assessment based on EU Directive 2023/970. It does not replace a legal or technical review. Your answers stay in your browser and are not stored.',
      contact: 'mailto:hello@ovoral.com', sample: '../sample-report/', checker: '../pay-transparency-checker/'
    },
    it: {
      start: 'Inizia il self-assessment', of: function (i, n) { return 'Domanda ' + i + ' di ' + n; },
      back: 'Indietro', restart: 'Ricomincia',
      opts: [['Sì', 'Fatto e documentato'], ['In parte', 'Ci stiamo lavorando'], ['No / non so', 'Non ancora, o non saprei']], keys: 'Suggerimento: premi 1, 2 o 3',
      areas: ['Ruoli e criteri', 'Selezione', 'Struttura retributiva e dati', 'Misura del divario', 'Governance e dipendenti'],
      q: [
        ['Avete raggruppato tutti i ruoli in livelli o famiglie professionali, con criteri chiari e neutri rispetto al genere?', 'È la base per stabilire quali ruoli svolgono un lavoro di pari valore.'],
        ['I criteri con cui decidete retribuzione e progressione sono scritti e accessibili ai dipendenti?', 'I dipendenti devono poter vedere come vengono decisi livelli retributivi e avanzamenti.'],
        ['Siete in grado di comunicare ai candidati la retribuzione iniziale o la fascia per ogni posizione aperta?', 'Nell\'annuncio o prima del colloquio, anche per le posizioni gestite da agenzie.'],
        ['Avete eliminato le domande sulla retribuzione passata da moduli, colloqui e script dei recruiter?', 'Ai candidati non si può chiedere quanto guadagnano o guadagnavano.'],
        ['Avete fasce retributive per ogni livello, confrontate con il mercato?', 'Le fasce rendono più semplice comunicare cifre ai candidati e giustificare le differenze.'],
        ['I dati retributivi (fisso, variabile, benefit, orario, ruolo, genere) sono in un unico posto e affidabili?', 'Senza dati puliti i sette indicatori richiedono settimane invece di giorni.'],
        ['Avete calcolato almeno una volta il vostro divario retributivo di genere (medio, mediano, variabile, quartili)?', 'Sono gli indicatori che la Direttiva chiede di comunicare.'],
        ['Avete verificato il divario all\'interno di ogni categoria di lavoratori che svolgono lavoro di pari valore?', 'Un divario pari o superiore al 5% non giustificato fa scattare la valutazione congiunta.'],
        ['Avete un processo per rispondere entro due mesi alle richieste di informazioni retributive dei dipendenti?', 'I dipendenti possono chiedere il proprio livello retributivo e la media dei ruoli comparabili, per sesso.'],
        ['C\'è un responsabile, un calendario e un budget per correggere eventuali divari prima della prima scadenza?', 'Correggere un divario richiede almeno un ciclo di revisione salariale, spesso due.']
      ],
      act: [
        'Raggruppate i ruoli in livelli o famiglie e definite i criteri (competenze, impegno, responsabilità, condizioni di lavoro).',
        'Mettete per iscritto i criteri di retribuzione e progressione e rendeteli accessibili ai dipendenti.',
        'Preparate una retribuzione iniziale o una fascia per ogni posizione aperta e informate recruiter e agenzie.',
        'Togliete le domande sulla retribuzione passata da moduli, tracce di colloquio e brief alle agenzie.',
        'Costruite o aggiornate le fasce per ogni livello usando dati di mercato affidabili.',
        'Portate i dati payroll e HR in un unico file pulito, con ruolo, livello, orario e ogni voce retributiva.',
        'Calcolate i sette indicatori sul payroll attuale per capire da dove partite.',
        'Controllate ogni categoria di lavoro di pari valore e segnate i divari dal 5% in su.',
        'Definite un processo semplice: chi risponde, quali dati si condividono e in quanto tempo.',
        'Nominate un responsabile, fissate un calendario e prevedete un budget per le correzioni nella prossima revisione salariale.'
      ],
      lv: [
        ['Da impostare', 'Gran parte del lavoro di base è ancora da fare. La buona notizia: partendo adesso c\'è il tempo per farlo bene.'],
        ['A metà strada', 'Le basi ci sono, ma alcuni punti scoperti emergerebbero con il primo report o con una richiesta di un dipendente.'],
        ['Ben avviati', 'Siete in una buona posizione. Il passo successivo è verificare che i numeri reggano quando li calcolate.']
      ],
      result: 'Il tuo risultato', score: 'Punteggio di preparazione', byArea: 'Punteggio per area', priorities: 'Da dove partire',
      none: 'Nessuna lacuna importante. Calcolate i sette indicatori per confermarlo con i vostri dati.',
      ctaH: ['C\'è parecchio da impostare. Facciamolo insieme.', 'Le basi ci sono. Chiudiamo i punti scoperti.', 'Siete a buon punto. Verifichiamolo con i numeri.'],
      ctaS: 'In una prima consulenza guardiamo insieme le tue risposte, fissiamo le priorità e un calendario realistico rispetto alle scadenze che ti riguardano.',
      ctaL: ['Lettura delle tue risposte', 'Priorità e tempi rispetto alle scadenze', 'Stima dell\'impegno necessario'],
      ctaA: 'Richiedi una consulenza', ctaB: 'Guarda il report di esempio', ctaQ: 'Richiedi una consulenza',
      mailS: function (s, l) { return 'Self-assessment Pay Transparency: ' + s + '/100 (' + l + ')'; },
      mailB: function (s, l, a) { return 'Buongiorno,\n\nho completato il self-assessment sulla pay transparency su ovoral.com.\n\nPunteggio: ' + s + '/100 (' + l + ')\n' + a + '\nVorrei fissare una consulenza per capire da dove partire.\n\nAzienda:\nNumero di dipendenti:\nPaese:\n'; },
      chk: 'Verifica le tue scadenze con il Pay Transparency Checker',
      disc: 'Self-assessment indicativo basato sulla Direttiva UE 2023/970. Non sostituisce una verifica legale o tecnica. Le risposte restano nel tuo browser e non vengono salvate.',
      contact: 'mailto:hello@ovoral.com', sample: '../en/sample-report/', checker: '../pay-transparency-checker/'
    }
  };
  var t = T[L];
  var N = t.q.length;
  var ans = [];
  var cur = 0;
  var busy = false;
  var stage = root.querySelector('.psa-stage');
  var out = document.getElementById('psa-result');

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function renderQ(dir) {
    var q = t.q[cur];
    var seg = '';
    for (var s = 0; s < N; s++) seg += '<i class="' + (s < cur ? 'done' : s === cur ? 'cur' : '') + '"></i>';
    var html = '<div class="psa-top"><span class="psa-count"><b>' + (cur + 1) + '</b>/' + N + '</span><span class="psa-area">' + esc(t.areas[Math.floor(cur / 2)]) + '</span></div>' +
      '<div class="psa-seg" aria-label="' + esc(t.of(cur + 1, N)) + '">' + seg + '</div>' +
      '<div class="psa-q ' + (dir === -1 ? 'in-back' : 'in') + '"><h2>' + esc(q[0]) + '</h2><p>' + esc(q[1]) + '</p>' +
      '<div class="psa-opts" role="radiogroup">';
    for (var i = 0; i < 3; i++) {
      var v = 2 - i, on = ans[cur] === v;
      html += '<button type="button" role="radio" aria-checked="' + on + '" class="psa-o' + (on ? ' sel' : '') + '" data-v="' + v + '"><span class="psa-r"></span><span class="psa-ot"><b>' + esc(t.opts[i][0]) + '</b><small>' + esc(t.opts[i][1]) + '</small></span><kbd>' + (i + 1) + '</kbd></button>';
    }
    html += '</div></div><div class="psa-nav">' + (cur > 0 ? '<button type="button" class="psa-back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>' + t.back + '</button>' : '<span></span>') + '<span class="psa-keys">' + esc(t.keys) + '</span></div>';
    stage.innerHTML = html;
  }

  function pick(v) {
    ans[cur] = v;
    var b = stage.querySelector('.psa-o[data-v="' + v + '"]');
    stage.querySelectorAll('.psa-o').forEach(function (x) { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); });
    if (b) { b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); }
    busy = true;
    setTimeout(function () {
      busy = false;
      if (cur < N - 1) { cur++; renderQ(1); }
      else { finish(); }
    }, 280);
  }

  function finish() {
    root.classList.add('psa-fin');
    stage.innerHTML = '<div class="psa-done"><span><i>&#10003;</i>' + (L === 'it' ? '10 risposte su 10' : '10 of 10 answered') + '</span><button type="button" class="psa-restart">' + t.restart + '</button></div>';
    var total = ans.reduce(function (a, b) { return a + b; }, 0);
    var score = Math.round(total / (N * 2) * 100);
    var lv = score <= 40 ? 0 : score <= 75 ? 1 : 2;
    var col = ['#C2410C', '#B7791F', '#15803D'][lv];
    var areas = '';
    for (var a = 0; a < 5; a++) {
      var s = ans[a * 2] + ans[a * 2 + 1];
      var p = Math.round(s / 4 * 100);
      areas += '<li><div><b>' + esc(t.areas[a]) + '</b><span>' + p + '%</span></div><div class="psa-ab"><i style="width:' + p + '%"></i></div></li>';
    }
    var gaps = [];
    ans.forEach(function (v, i) { if (v < 2) gaps.push({ i: i, v: v }); });
    gaps.sort(function (x, y) { return x.v - y.v || x.i - y.i; });
    var acts = gaps.slice(0, 5).map(function (g) { return '<li>' + esc(t.act[g.i]) + '</li>'; }).join('');
    var deg = Math.round(score * 3.6);
    var aTxt = '';
    for (var k = 0; k < 5; k++) aTxt += t.areas[k] + ': ' + Math.round((ans[k * 2] + ans[k * 2 + 1]) / 4 * 100) + '%\n';
    var mail = 'mailto:hello@ovoral.com?subject=' + encodeURIComponent(t.mailS(score, t.lv[lv][0])) + '&body=' + encodeURIComponent(t.mailB(score, t.lv[lv][0], aTxt));
    var check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    var ctaList = t.ctaL.map(function (x) { return '<li>' + check + esc(x) + '</li>'; }).join('');

    out.innerHTML =
      '<div class="psa-res">' +
      '<span class="eyebrow">' + esc(t.result) + '</span>' +
      '<div class="ptc-grid2">' +
        '<div class="ptc-dead psa-scorecard"><div class="psa-ring" style="--deg:' + deg + 'deg;--c:' + col + '"><span>' + score + '<small>/100</small></span></div>' +
          '<div><div class="ptc-k">' + esc(t.score) + '</div><div class="ptc-big">' + esc(t.lv[lv][0]) + '</div><p>' + esc(t.lv[lv][1]) + '</p><a class="psa-q-link" href="' + mail + '">' + esc(t.ctaQ) + ' ' + arrow + '</a></div></div>' +
        '<div class="ptc-note"><div class="ptc-k">' + esc(t.byArea) + '</div><ul class="psa-areas">' + areas + '</ul></div>' +
      '</div>' +
      '<div class="psa-pri"><h3>' + esc(t.priorities) + '</h3>' + (acts ? '<ol class="ptc-act">' + acts + '</ol>' : '<p class="psa-none">' + esc(t.none) + '</p>') +
        '<a class="psa-chk" href="' + t.checker + '">' + esc(t.chk) + ' ' + arrow + '</a></div>' +
      '<div class="psa-cta"><div class="psa-cta-t"><span class="ptc-k">Ovoral</span><h3>' + esc(t.ctaH[lv]) + '</h3><p>' + esc(t.ctaS) + '</p></div>' +
        '<div class="psa-cta-r"><ul>' + ctaList + '</ul><div class="psa-cta-b"><a class="btn psa-cta-main" href="' + mail + '">' + esc(t.ctaA) + ' ' + arrow + '</a><a class="psa-cta-sec" href="' + t.sample + '">' + esc(t.ctaB) + '</a></div></div></div>' +
      '<p class="ptc-disc">' + esc(t.disc) + '</p>' +
      '</div>';
    out.classList.remove('show'); void out.offsetWidth; out.classList.add('show');
    setTimeout(function () { out.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }

  function intro() {
    stage.innerHTML = '<div class="psa-intro"><ul class="psa-facts"><li><b>10</b><span>' + (L === 'it' ? 'domande' : 'questions') + '</span></li><li><b>2</b><span>' + (L === 'it' ? 'minuti' : 'minutes') + '</span></li><li><b>5</b><span>' + (L === 'it' ? 'aree' : 'areas') + '</span></li></ul>' +
      '<button type="button" class="btn psa-go">' + t.start + ' ' + arrow + '</button></div>';
  }

  root.addEventListener('click', function (e) {
    var o = e.target.closest('.psa-o');
    if (o) { if (busy) return; pick(parseInt(o.getAttribute('data-v'), 10)); return; }
    if (e.target.closest('.psa-go')) { cur = 0; ans = []; renderQ(1); return; }
    if (e.target.closest('.psa-back')) { if (cur > 0) { cur--; renderQ(-1); } return; }
    if (e.target.closest('.psa-restart')) { root.classList.remove('psa-fin'); cur = 0; ans = []; out.innerHTML = ''; renderQ(1); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  document.addEventListener('keydown', function (e) {
    if (busy || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!stage.querySelector('.psa-o')) return;
    var k = { '1': 2, '2': 1, '3': 0 }[e.key];
    if (k !== undefined) { e.preventDefault(); pick(k); }
  });

  intro();
})();
