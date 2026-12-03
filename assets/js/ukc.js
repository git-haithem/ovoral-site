/* Ovoral UK Gender Pay Gap & 2027 Action Plan Checker
   Up to 4 steps. Dates are calculated from today's date, so the tool stays current.
   EU countries come from the same data file as the EU Pay Transparency Checker.
   Everything runs in the browser: no answer is sent anywhere. */
(function () {
  var root = document.getElementById('ukc');
  if (!root) return;
  var L = root.getAttribute('data-lang') === 'it' ? 'it' : 'en';
  var BASE = root.getAttribute('data-base') || '/';
  var stage = root.querySelector('.psa-stage');
  var out = document.getElementById('ukc-result');
  var DATA = null;

  var T = {
    en: {
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      facts: [['4', 'questions'], ['30', 'seconds'], ['0', 'sign-ups']],
      start: 'Start the check', back: 'Back', restart: 'Start again', next: 'See my result', step: 'Step',
      areas: ['UK headcount', 'Sector', 'Action plan', 'EU footprint'],
      q1: ['How many employees does your largest UK employer have?', 'Reporting applies to each employer (legal entity), not to the group. Count the headcount on the snapshot date.',
        [['Fewer than 250', 'No mandatory UK report'], ['250 or more', 'One employer in scope'], ['Several employers', 'At least one with 250 or more']]],
      q2: ['Are you a private or voluntary sector employer, or a public authority?', 'This sets your snapshot date: 5 April for private and voluntary employers, 31 March for most public authorities.',
        [['Private or voluntary', 'Snapshot date 5 April'], ['Public authority', 'Snapshot date 31 March']]],
      q3: ['Have you prepared an equality action plan?', 'Large employers will have to publish a plan with at least one step on the gender pay gap and one on menopause support, approved by a director.',
        [['Yes, it is ready', 'Steps, owners and evidence defined'], ['In progress', 'We have started'], ['Not yet', 'Or we are not sure']]],
      q4: ['Do you also employ people in the EU?', 'Pick every EU country where you have staff, then the size of your largest EU employer. UK reporting does not cover EU entities.'],
      noEu: 'No EU employees', size: 'Largest EU employer', sizes: ['Under 50', '50 to 99', '100 to 149', '150 to 249', '250 or more'],
      pick: 'Select at least one option',
      status: { inforce: 'In force', partial: 'Partly in force', bill: 'Bill in progress', notyet: 'Not yet transposed', paused: 'Paused' },
      risk: ['Low risk', 'Medium risk', 'High risk'],
      riskTxt: [
        'Your main UK duties are covered. Keep the data clean and the plan up to date.',
        'You have work to do before the next deadlines, but there is time to do it properly.',
        'Some duties are close and not yet covered. Plan the work now to avoid a rushed first cycle.'
      ],
      result: 'Your result', datesT: 'Your UK dates', actT: 'What to do next',
      d: {
        report: function (d, s, plan) { return '<b>' + d + '</b> Publish your gender pay gap figures for the snapshot of ' + s + (plan ? ', together with your equality action plan.' : '. An action plan is voluntary for this cycle.'); },
        snap: function (d) { return '<b>' + d + '</b> Next snapshot date: the payroll data from this day feeds your next report.'; },
        first: function (d, pub) { return '<b>' + d + '</b> First mandatory equality action plan, under draft regulations' + (pub ? ', expected to follow your public sector reporting deadline.' : '.'); },
        small: '<b>No mandatory UK report.</b> You can publish voluntarily. If headcount reaches 250 on the snapshot date, reporting applies for that year.',
        eqpay: 'Equal pay law applies to every employer, whatever its size.'
      },
      a: {
        six: 'Run the six measures on payroll data from your snapshot date: mean and median hourly gap, mean and median bonus gap, share receiving a bonus, pay quartiles.',
        plan: 'Draft the equality action plan: at least one step on the gender pay gap and one on menopause support, how each will be delivered and evidenced, and director sign-off.',
        planOk: 'Check that every step in your plan has an owner, a timeline and evidence of progress for the annual review.',
        why: 'Look beyond the six numbers: analyse pay by role and level to find what drives your gap. A credible plan needs that.',
        small: 'Review pay for roles doing equal work. Clear pay criteria are your best protection against equal pay claims.',
        multi: 'Check each employer separately: every legal entity with 250 or more employees reports on its own.',
        eu: 'Treat each EU entity on its own terms: national law sets the rules, and your UK report will not be accepted there.'
      },
      euT: 'Your UK figures don\'t cover your EU entities.',
      euP: 'In the EU you will need the seven Directive indicators, gaps by category of workers doing work of equal value, and a joint pay assessment where an unexplained gap of 5% or more is not fixed within six months. Pay ranges for candidates, the ban on pay history questions and the right to pay information apply regardless of size.',
      euFirst: function (d, dir) { return 'First pay gap report: ' + d + (dir ? ' (Directive date, national law pending)' : ''); },
      euNone: 'No pay gap report at this size. Hiring and information rights still apply once national law is in force.',
      euCheck: 'Check',
      next2: '<b>Coming next in the UK:</b> mandatory ethnicity and disability pay gap reporting for employers with 250 or more staff. The government has confirmed it, but the bill has not been introduced yet and there is no start date.',
      ctaH: ['Keep it simple and defensible.', 'Close the gaps before the deadline.', 'Let\'s get ahead of the first cycle.'],
      ctaHx: 'One view across the UK and the EU.',
      ctaS: 'In a first consultation we go through your answers, map your duties in the UK and the EU, and set a realistic plan for the next deadlines.',
      ctaL: ['UK reporting and action plan review', 'EU Directive duties, country by country', 'A clear timeline and the work involved'],
      ctaA: 'Request a consultation', ctaB: 'See the sample report',
      mailS: function (r) { return 'UK Gender Pay Gap Checker: ' + r; },
      mailB: function (lines) { return 'Hi,\n\nI used the UK Gender Pay Gap & Action Plan Checker on ovoral.com.\n\n' + lines + '\nI would like to book a consultation.\n\nCompany:\nUK employees:\nEU countries:\n'; },
      disc: 'Indicative tool based on the Equality Act 2010 (Gender Pay Gap Information) Regulations 2017, the Employment Rights Act 2025 and EU Directive 2023/970. Action plan rules are still in draft. Public bodies in Scotland and Wales and employers in Northern Ireland follow different rules. It does not replace legal advice. Your answers stay in your browser.',
      data: function (d) { return 'EU data checked on ' + d; }
    },
    it: {
      months: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
      facts: [['4', 'domande'], ['30', 'secondi'], ['0', 'registrazioni']],
      start: 'Inizia la verifica', back: 'Indietro', restart: 'Ricomincia', next: 'Vedi il risultato', step: 'Passo',
      areas: ['Dipendenti UK', 'Settore', 'Action plan', 'Presenza UE'],
      q1: ['Quanti dipendenti ha il vostro datore di lavoro più grande nel Regno Unito?', 'L\'obbligo vale per ogni datore di lavoro (entità legale), non per il gruppo. Conta l\'organico alla data di riferimento.',
        [['Meno di 250', 'Nessun report UK obbligatorio'], ['250 o più', 'Un datore di lavoro obbligato'], ['Più entità', 'Almeno una con 250 o più']]],
      q2: ['Siete un datore di lavoro privato o del terzo settore, oppure un ente pubblico?', 'Serve a fissare la data di riferimento: 5 aprile per privati e terzo settore, 31 marzo per la maggior parte degli enti pubblici.',
        [['Privato o terzo settore', 'Data di riferimento 5 aprile'], ['Ente pubblico', 'Data di riferimento 31 marzo']]],
      q3: ['Avete preparato un equality action plan?', 'Le grandi aziende dovranno pubblicare un piano con almeno un\'azione sul gender pay gap e una sul supporto alla menopausa, approvato da un amministratore.',
        [['Sì, è pronto', 'Azioni, responsabili ed evidenze definiti'], ['In corso', 'Abbiamo iniziato'], ['Non ancora', 'Oppure non lo sappiamo']]],
      q4: ['Avete dipendenti anche nell\'Unione Europea?', 'Seleziona tutti i paesi UE in cui avete personale, poi la dimensione del datore di lavoro UE più grande. Il report UK non copre le entità UE.'],
      noEu: 'Nessun dipendente UE', size: 'Datore di lavoro UE più grande', sizes: ['Meno di 50', 'Da 50 a 99', 'Da 100 a 149', 'Da 150 a 249', '250 o più'],
      pick: 'Seleziona almeno un\'opzione',
      status: { inforce: 'In vigore', partial: 'In vigore in parte', bill: 'Disegno di legge in corso', notyet: 'Non ancora recepita', paused: 'Sospeso' },
      risk: ['Rischio basso', 'Rischio medio', 'Rischio alto'],
      riskTxt: [
        'I principali obblighi UK sono coperti. Tenete puliti i dati e aggiornato il piano.',
        'C\'è lavoro da fare prima delle prossime scadenze, ma c\'è il tempo per farlo bene.',
        'Alcuni obblighi sono vicini e non ancora coperti. Pianificate ora per evitare un primo ciclo di corsa.'
      ],
      result: 'Il tuo risultato', datesT: 'Le tue date UK', actT: 'Cosa fare adesso',
      d: {
        report: function (d, s, plan) { return '<b>' + d + '</b> Pubblicate i dati sul gender pay gap riferiti al ' + s + (plan ? ', insieme all\'equality action plan.' : '. Per questo ciclo l\'action plan è volontario.'); },
        snap: function (d) { return '<b>' + d + '</b> Prossima data di riferimento: i dati payroll di questo giorno alimentano il report successivo.'; },
        first: function (d, pub) { return '<b>' + d + '</b> Primo equality action plan obbligatorio, secondo la bozza di regolamento' + (pub ? ', che dovrebbe seguire la scadenza di report degli enti pubblici.' : '.'); },
        small: '<b>Nessun report UK obbligatorio.</b> Potete pubblicarlo volontariamente. Se alla data di riferimento arrivate a 250 dipendenti, l\'obbligo scatta per quell\'anno.',
        eqpay: 'La parità retributiva per legge vale per ogni datore di lavoro, a prescindere dalle dimensioni.'
      },
      a: {
        six: 'Calcolate le sei metriche sui dati payroll della data di riferimento: gap orario medio e mediano, gap medio e mediano dei bonus, quota di chi riceve un bonus, quartili retributivi.',
        plan: 'Preparate l\'equality action plan: almeno un\'azione sul gender pay gap e una sul supporto alla menopausa, come verranno realizzate e misurate, con l\'approvazione di un amministratore.',
        planOk: 'Verificate che ogni azione del piano abbia un responsabile, un calendario ed evidenze di avanzamento per la revisione annuale.',
        why: 'Andate oltre i sei numeri: analizzate la retribuzione per ruolo e livello per capire cosa genera il divario. Un piano credibile parte da lì.',
        small: 'Verificate la retribuzione dei ruoli che svolgono lo stesso lavoro. Criteri retributivi chiari sono la miglior difesa contro le cause per parità retributiva.',
        multi: 'Verificate ogni datore di lavoro separatamente: ogni entità legale con 250 o più dipendenti fa il proprio report.',
        eu: 'Trattate ogni entità UE secondo le sue regole: decide la legge nazionale e il report UK lì non vale.'
      },
      euT: 'I vostri numeri UK non coprono le entità UE.',
      euP: 'Nell\'UE servono i sette indicatori della Direttiva, il divario per categoria di lavoratori che svolgono lavoro di pari valore e la valutazione congiunta se un divario non giustificato del 5% o più non viene corretto entro sei mesi. Fascia retributiva ai candidati, divieto di chiedere lo stipendio passato e diritto all\'informazione valgono a prescindere dalle dimensioni.',
      euFirst: function (d, dir) { return 'Primo report sul divario: ' + d + (dir ? ' (data della Direttiva, legge nazionale in attesa)' : ''); },
      euNone: 'Nessun report sul divario a questa dimensione. Restano i diritti in fase di selezione e di informazione, una volta in vigore la legge nazionale.',
      euCheck: 'Verifica',
      next2: '<b>In arrivo nel Regno Unito:</b> il report obbligatorio sul divario per etnia e disabilità per i datori di lavoro con 250 o più dipendenti. Il governo lo ha confermato, ma la legge non è ancora stata presentata e non c\'è una data di partenza.',
      ctaH: ['Semplice e difendibile.', 'Chiudiamo i punti scoperti prima della scadenza.', 'Anticipiamo il primo ciclo.'],
      ctaHx: 'Una sola regia tra Regno Unito e UE.',
      ctaS: 'In una prima consulenza guardiamo insieme le tue risposte, mappiamo gli obblighi nel Regno Unito e nell\'UE e fissiamo un piano realistico per le prossime scadenze.',
      ctaL: ['Verifica del report UK e dell\'action plan', 'Obblighi della Direttiva UE, paese per paese', 'Un calendario chiaro e l\'impegno necessario'],
      ctaA: 'Richiedi una consulenza', ctaB: 'Guarda il report di esempio',
      mailS: function (r) { return 'UK Gender Pay Gap Checker: ' + r; },
      mailB: function (lines) { return 'Buongiorno,\n\nho usato lo UK Gender Pay Gap & Action Plan Checker su ovoral.com.\n\n' + lines + '\nVorrei fissare una consulenza.\n\nAzienda:\nDipendenti UK:\nPaesi UE:\n'; },
      disc: 'Strumento indicativo basato sull\'Equality Act 2010 (Gender Pay Gap Information) Regulations 2017, sull\'Employment Rights Act 2025 e sulla Direttiva UE 2023/970. Le regole sugli action plan sono ancora in bozza. Enti pubblici di Scozia e Galles e datori di lavoro dell\'Irlanda del Nord seguono regole diverse. Non sostituisce una consulenza legale. Le risposte restano nel tuo browser.',
      data: function (d) { return 'Dati UE verificati al ' + d; }
    }
  };
  var t = T[L];
  var A = {}; var step = 0; var busy = false;
  var arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var backIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmt(y, m, d) { return L === 'it' ? (d === 1 ? '1°' : d) + ' ' + t.months[m - 1] + ' ' + y : d + ' ' + t.months[m - 1] + ' ' + y; }
  function fmtIso(iso) { var p = iso.split('-'); return fmt(+p[0], +p[1], +p[2]); }

  fetch(BASE + 'assets/data/pay-transparency.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    DATA = d;
    DATA.countries.sort(function (a, b) { return a.name[L].localeCompare(b.name[L], L); });
  }).catch(function () { DATA = { countries: [], directive_reporting: [] }; });

  function large() { return A.uk === 1 || A.uk === 2; }
  function steps() { return large() ? [1, 2, 3, 4] : [1, 4]; }

  function head(qn) {
    var list = steps(), idx = list.indexOf(qn), n = list.length, seg = '';
    for (var s = 0; s < n; s++) seg += '<i class="' + (s < idx ? 'done' : s === idx ? 'cur' : '') + '"></i>';
    return '<div class="psa-top"><span class="psa-count"><b>' + (idx + 1) + '</b>/' + n + '</span><span class="psa-area">' + esc(t.areas[qn - 1]) + '</span></div>' +
      '<div class="psa-seg" style="grid-template-columns:repeat(' + n + ',1fr)">' + seg + '</div>';
  }
  function nav() {
    return '<div class="psa-nav">' + (step > 0 ? '<button type="button" class="psa-back">' + backIco + t.back + '</button>' : '<span></span>') + '<span></span></div>';
  }
  function radio(q, key, dir) {
    var html = head(q) + '<div class="psa-q ' + (dir === -1 ? 'in-back' : 'in') + '"><h2>' + esc(t['q' + q][0]) + '</h2><p>' + esc(t['q' + q][1]) + '</p><div class="psa-opts" role="radiogroup">';
    t['q' + q][2].forEach(function (o, i) {
      var on = A[key] === i;
      html += '<button type="button" role="radio" aria-checked="' + on + '" class="psa-o' + (on ? ' sel' : '') + '" data-k="' + key + '" data-v="' + i + '"><span class="psa-r"></span><span class="psa-ot"><b>' + esc(o[0]) + '</b><small>' + esc(o[1]) + '</small></span></button>';
    });
    stage.innerHTML = html + '</div></div>' + nav();
  }
  function euScreen(dir) {
    var c = DATA ? DATA.countries : [];
    var sel = A.eu || [];
    var chips = '<button type="button" class="ukc-chip ukc-none' + (A.noEu ? ' on' : '') + '" data-none="1">' + esc(t.noEu) + '</button>' +
      c.map(function (x) { return '<button type="button" class="ukc-chip' + (sel.indexOf(x.code) > -1 ? ' on' : '') + '" data-c="' + x.code + '"><span class="dot st-' + x.status + '"></span>' + esc(x.name[L]) + '</button>'; }).join('');
    var sizes = t.sizes.map(function (s, i) { return '<button type="button" class="ukc-size' + (A.size === i ? ' on' : '') + '" data-s="' + i + '">' + esc(s) + '</button>'; }).join('');
    var ready = A.noEu || (sel.length && A.size !== undefined);
    stage.innerHTML = head(4) + '<div class="psa-q ' + (dir === -1 ? 'in-back' : 'in') + '"><h2>' + esc(t.q4[0]) + '</h2><p>' + esc(t.q4[1]) + '</p>' +
      '<div class="ukc-chips">' + chips + '</div>' +
      '<div class="ukc-sizes' + (sel.length ? '' : ' off') + '"><span>' + esc(t.size) + '</span><div>' + sizes + '</div></div>' +
      '<button type="button" class="btn ukc-go"' + (ready ? '' : ' disabled') + '>' + esc(t.next) + ' ' + arrow + '</button></div>' + nav();
  }
  function show(dir) {
    var q = steps()[step];
    if (q === 1) radio(1, 'uk', dir);
    else if (q === 2) radio(2, 'sector', dir);
    else if (q === 3) radio(3, 'plan', dir);
    else euScreen(dir);
  }
  function intro() {
    stage.innerHTML = '<div class="psa-intro"><ul class="psa-facts">' + t.facts.map(function (f) { return '<li><b>' + f[0] + '</b><span>' + f[1] + '</span></li>'; }).join('') + '</ul>' +
      '<button type="button" class="btn psa-go">' + t.start + ' ' + arrow + '</button></div>';
  }

  /* dates: next deadline on or after today, for the employer's cycle */
  function ukDates() {
    var pub = A.sector === 1;
    var dm = pub ? [3, 30] : [4, 4], sm = pub ? [3, 31] : [4, 5];
    var now = new Date(); var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var Y = now.getFullYear();
    if (today > new Date(Y, dm[0] - 1, dm[1])) Y++;
    var items = [];
    var planNow = Y >= 2028;
    items.push(t.d.report(fmt(Y, dm[0], dm[1]), fmt(Y - 1, sm[0], sm[1]), planNow));
    items.push(t.d.snap(fmt(Y, sm[0], sm[1])));
    if (!planNow) items.push(t.d.first(fmt(2028, dm[0], dm[1]), pub));
    return items;
  }
  function tierFor(tiers, n) { for (var i = 0; i < tiers.length; i++) if (n >= tiers[i].min) return tiers[i]; return null; }
  var sizeN = [40, 75, 120, 200, 300];

  function finish() {
    root.classList.add('psa-fin');
    stage.innerHTML = '<div class="psa-done"><span><i>&#10003;</i>' + esc(t.result) + '</span><button type="button" class="psa-restart">' + t.restart + '</button></div>';
    var ukLv = !large() ? 0 : (A.plan === 0 ? 0 : A.plan === 1 ? 1 : 2);
    var hasEu = !A.noEu && A.eu && A.eu.length;
    var euLv = !hasEu ? 0 : (A.size >= 2 ? 2 : 1);
    var lv = Math.max(ukLv, euLv);
    var col = ['#15803D', '#B7791F', '#C2410C'][lv];

    var dates = large() ? ukDates().map(function (x) { return '<li>' + x + '</li>'; }).join('') : '<li>' + t.d.small + '</li><li>' + t.d.eqpay + '</li>';
    var acts = [];
    if (large()) {
      if (A.uk === 2) acts.push(t.a.multi);
      acts.push(t.a.six);
      acts.push(A.plan === 0 ? t.a.planOk : t.a.plan);
      acts.push(t.a.why);
    } else acts.push(t.a.small);
    if (hasEu) acts.push(t.a.eu);

    var meter = '<div class="ukc-meter" style="--c:' + col + '">' + [0, 1, 2].map(function (i) { return '<i class="' + (i <= lv ? 'on' : '') + '"></i>'; }).join('') + '</div>';
    var html = '<div class="psa-res"><span class="eyebrow">' + esc(t.result) + '</span><div class="ptc-grid2">' +
      '<div class="ptc-dead ukc-risk"><div class="ptc-k">' + (L === 'it' ? 'Livello di rischio' : 'Risk level') + '</div>' + meter + '<div class="ptc-big" style="color:' + (lv === 0 ? '#86EFAC' : lv === 1 ? '#FCD34D' : '#FDBA74') + '">' + esc(t.risk[lv]) + '</div><p>' + esc(t.riskTxt[lv]) + '</p></div>' +
      '<div class="ptc-note"><div class="ptc-k">' + esc(t.datesT) + '</div><ul class="ukc-dates">' + dates + '</ul></div></div>';

    if (hasEu) {
      var n = sizeN[A.size];
      var rows = A.eu.map(function (code) {
        var c = DATA.countries.filter(function (x) { return x.code === code; })[0]; if (!c) return '';
        var nat = c.reporting && c.reporting.length;
        var tier = tierFor(nat ? c.reporting : DATA.directive_reporting, n);
        var line = tier ? t.euFirst(fmtIso(tier.first), !nat) : t.euNone;
        var href = BASE + (L === 'it' ? 'it/' : '') + 'pay-transparency-checker/?c=' + code + '&n=' + n;
        return '<li><div><b>' + esc(c.name[L]) + '</b><span class="ptc-st st-' + c.status + '">' + esc(t.status[c.status]) + '</span></div><p>' + esc(line) + '</p><a href="' + href + '">' + esc(t.euCheck) + ' ' + arrow + '</a></li>';
      }).join('');
      html += '<div class="ukc-eu"><div class="ukc-eu-h"><span class="ukc-ico">!</span><div><h3>' + esc(t.euT) + '</h3><p>' + esc(t.euP) + '</p></div></div><ul class="ukc-eu-l">' + rows + '</ul>' +
        (DATA.updated ? '<small class="ukc-upd">' + esc(t.data(fmtIso(DATA.updated))) + '</small>' : '') + '</div>';
    }

    html += '<div class="psa-pri"><h3>' + esc(t.actT) + '</h3><ol class="ptc-act">' + acts.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ol>' +
      '<p class="ukc-next">' + t.next2 + '</p></div>';

    var ans = [];
    ans.push((L === 'it' ? 'Dipendenti UK: ' : 'UK headcount: ') + t.q1[2][A.uk][0]);
    if (large()) { ans.push((L === 'it' ? 'Settore: ' : 'Sector: ') + t.q2[2][A.sector][0]); ans.push('Action plan: ' + t.q3[2][A.plan][0]); }
    ans.push((L === 'it' ? 'Paesi UE: ' : 'EU countries: ') + (hasEu ? A.eu.map(function (c) { var x = DATA.countries.filter(function (y) { return y.code === c; })[0]; return x ? x.name[L] : c; }).join(', ') + ' (' + t.sizes[A.size] + ')' : t.noEu));
    ans.push((L === 'it' ? 'Risultato: ' : 'Result: ') + t.risk[lv]);
    var mail = 'mailto:hello@ovoral.com?subject=' + encodeURIComponent(t.mailS(t.risk[lv])) + '&body=' + encodeURIComponent(t.mailB(ans.join('\n') + '\n'));
    html += '<div class="psa-cta"><div class="psa-cta-t"><span class="ptc-k">Ovoral</span><h3>' + esc(hasEu ? t.ctaHx : t.ctaH[lv]) + '</h3><p>' + esc(t.ctaS) + '</p></div>' +
      '<div class="psa-cta-r"><ul>' + t.ctaL.map(function (x) { return '<li>' + check + esc(x) + '</li>'; }).join('') + '</ul><div class="psa-cta-b"><a class="btn psa-cta-main" href="' + mail + '">' + esc(t.ctaA) + ' ' + arrow + '</a><a class="psa-cta-sec" href="' + BASE + 'sample-report/">' + esc(t.ctaB) + '</a></div></div></div>' +
      '<p class="ptc-disc">' + esc(t.disc) + '</p></div>';
    out.innerHTML = html;
    out.classList.remove('show'); void out.offsetWidth; out.classList.add('show');
    setTimeout(function () { out.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
  }

  function advance() {
    busy = false;
    if (step < steps().length - 1) { step++; show(1); } else finish();
  }

  root.addEventListener('click', function (e) {
    var o = e.target.closest('.psa-o');
    if (o && !busy) {
      var k = o.getAttribute('data-k'), v = +o.getAttribute('data-v');
      A[k] = v;
      stage.querySelectorAll('.psa-o').forEach(function (x) { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); });
      o.classList.add('sel'); o.setAttribute('aria-checked', 'true');
      busy = true; setTimeout(advance, 280); return;
    }
    var ch = e.target.closest('.ukc-chip');
    if (ch) {
      if (ch.hasAttribute('data-none')) { A.noEu = !A.noEu; if (A.noEu) { A.eu = []; A.size = undefined; } }
      else { A.noEu = false; A.eu = A.eu || []; var c = ch.getAttribute('data-c'), i = A.eu.indexOf(c); if (i > -1) A.eu.splice(i, 1); else A.eu.push(c); }
      euScreen(0); stage.querySelector('.psa-q').classList.remove('in'); return;
    }
    var sz = e.target.closest('.ukc-size');
    if (sz) { A.size = +sz.getAttribute('data-s'); euScreen(0); stage.querySelector('.psa-q').classList.remove('in'); return; }
    if (e.target.closest('.ukc-go')) { finish(); return; }
    if (e.target.closest('.psa-go')) { A = {}; step = 0; show(1); return; }
    if (e.target.closest('.psa-back')) { if (step > 0) { step--; show(-1); } return; }
    if (e.target.closest('.psa-restart')) { root.classList.remove('psa-fin'); A = {}; step = 0; out.innerHTML = ''; show(1); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  intro();
})();
