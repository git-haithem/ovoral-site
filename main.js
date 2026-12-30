// Menu mobile
const header = document.querySelector('header');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', e => {
  if (a.classList.contains('dd-t') && window.matchMedia('(max-width: 820px)').matches) {
    e.preventDefault();
    const li = a.parentElement, open = !li.classList.contains('open');
    document.querySelectorAll('.menu .dd.open').forEach(x => x.classList.remove('open'));
    li.classList.toggle('open', open);
    return;
  }
  header.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));
// Bordo header allo scroll
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
// Animazioni di comparsa
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}
document.getElementById('y').textContent = new Date().getFullYear();
document.documentElement.classList.add('js');
// Vecchie ancore della home spostate in Chi siamo
(function () {
  var m = { '/': { '#technology': '/about/#security', '#approach': '/about/#method' }, '/it/': { '#tecnologia': '/it/chi-siamo/#sicurezza', '#metodo': '/it/chi-siamo/#metodo' } };
  function go() { var t = m[location.pathname]; if (t && t[location.hash]) location.replace(t[location.hash]); }
  go(); window.addEventListener('hashchange', go);
})();
// Timeline a ritroso
(function () {
  var box = document.querySelector('[data-rt]'); if (!box) return;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var dl = new Date(box.getAttribute('data-deadline') + 'T00:00:00');
  var cnt = box.querySelector('[data-rt-cnt]'), wk = box.querySelector('[data-rt-weeks]');
  var phases = [].slice.call(box.querySelectorAll('.rt-ph')), found = false;
  phases.forEach(function (li) {
    var end = new Date(li.getAttribute('data-end') + 'T00:00:00');
    if (end < today) li.classList.add('done');
    else if (!found) { li.classList.add('now'); found = true; }
  });
  var days = Math.round((dl - today) / 864e5);
  if (days >= 0) { wk.textContent = Math.max(0, Math.floor(days / 7)); }
  else { cnt.hidden = true; var h2 = box.querySelector('[data-rt-h2]'); if (h2 && h2.getAttribute('data-after')) h2.innerHTML = h2.getAttribute('data-after'); }
})();
// Hub a schede
(function () {
  var hub = document.querySelector('[data-hub]'); if (!hub) return;
  var tabs = [].slice.call(document.querySelectorAll('.hub-tabs [role=tab]')), ids = tabs.map(function (t) { return t.getAttribute('aria-controls'); });
  function show(id, focus) {
    if (ids.indexOf(id) < 0) id = ids[0];
    tabs.forEach(function (t) { var on = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); });
    ids.forEach(function (i) { document.getElementById(i).classList.toggle('on', i === id); });
  }
  tabs.forEach(function (t, k) {
    t.addEventListener('click', function (e) { e.preventDefault(); var id = t.getAttribute('aria-controls'); history.replaceState(null, '', '#' + id); show(id); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
      e.preventDefault(); var n = tabs[(k + d + tabs.length) % tabs.length]; history.replaceState(null, '', '#' + n.getAttribute('aria-controls')); show(n.getAttribute('aria-controls'), true);
    });
  });
  show(location.hash.slice(1));
  window.addEventListener('hashchange', function () { show(location.hash.slice(1)); var t = document.querySelector('.hub-tabs'); if (t) t.scrollIntoView({ block: 'start' }); });
})();
// Percorso guidato
(function () {
  var dx = document.querySelector('[data-dx]'); if (!dx) return;
  var it = dx.getAttribute('data-lang') === 'it';
  var T = it ? {
    n: { lt100: 'Meno di 100', '100': '100 · 149', '150': '150 · 249', '250': '250 o più' },
    b: { yes: 'Sì, per tutti i ruoli', some: 'Solo per alcuni ruoli', no: 'No' },
    u: { report: 'Entro il primo report', year: 'Nei prossimi 12 mesi', explore: 'Stiamo solo valutando' },
    np: { '150': '150-249', '250': 'almeno 250' },
    svc: '/it/servizi/', lbl: ['Dipendenti in Europa', 'Fasce retributive', 'Tempi', 'Punto di partenza suggerito'],
    r: {
      ja: ['Prima la Job Architecture, poi i 7 indicatori', 'job-architecture'],
      ja_small: ['Fasce retributive e criteri di retribuzione', 'job-architecture'],
      pt: ['EU Pay Transparency & Pay Equity', 'pay-transparency'],
      small: ['Trasparenza in selezione e criteri retributivi', 'pay-transparency']
    },
    why: {
      ja_hi: 'Senza ruoli pesati e categorie di lavoratori non si possono calcolare gli indicatori per categoria né rispondere alle richieste dei dipendenti. Con {n} dipendenti, nella maggior parte dei Paesi il primo report è previsto nel 2027.',
      ja_mid: 'Senza ruoli pesati e categorie di lavoratori non si possono calcolare gli indicatori per categoria né rispondere alle richieste dei dipendenti. Per la Direttiva il vostro primo report arriva nel 2031, ma la trasparenza in selezione e il diritto all\'informazione valgono già dove la legge è in vigore.',
      ja_small: 'Sotto i 100 dipendenti la Direttiva non chiede il report sul divario (alcuni Paesi sì: la Spagna parte da 50), ma fasce per i candidati, criteri retributivi chiari e risposte alle richieste dei dipendenti valgono per tutti. Fasce formalizzate rendono semplici tutte e tre le cose.',
      pt_hi: 'La struttura c\'è: il passo successivo è calcolare i 7 indicatori, verificare ogni divario dal 5% in su rispetto ai fattori oggettivi e correggere quello che resta prima del primo report, previsto nel 2027 nella maggior parte dei Paesi.',
      pt_mid: 'Per la Direttiva il vostro primo report arriva nel 2031. La trasparenza in selezione e il diritto all\'informazione dei dipendenti valgono già dove la legge è in vigore: una prova degli indicatori oggi vi mostra a che punto siete.',
      small: 'Sotto i 100 dipendenti la Direttiva non chiede il report sul divario (alcuni Paesi sì: la Spagna parte da 50). Con le fasce già pronte, il lavoro è rendere utilizzabili fasce per i candidati, criteri e risposte alle richieste dei dipendenti.'
    },
    when: {
      report: 'Partire adesso lascia il tempo per dati, categorie e correzioni prima della scadenza.',
      year: 'Buon momento: una prima verifica ora evita la corsa più avanti.',
      explore: 'Potete iniziare dal <a href="/it/pay-transparency-checker/">checker gratuito</a> e dal <a href="/sample-report/">report di esempio</a>, e scriverci quando siete pronti.'
    },
    mailSubj: 'Richiesta dal percorso guidato', name: 'Nome', comp: 'Azienda'
  } : {
    n: { lt100: 'Fewer than 100', '100': '100 to 149', '150': '150 to 249', '250': '250 or more' },
    b: { yes: 'Yes, for all roles', some: 'Only for some roles', no: 'No' },
    u: { report: 'Before our first report', year: 'Within the next 12 months', explore: 'We are just exploring' },
    np: { '150': '150 to 249', '250': '250 or more' },
    svc: '/services/', lbl: ['Employees in Europe', 'Salary bands', 'Timing', 'Suggested starting point'],
    r: {
      ja: ['Job Architecture first, then the 7 indicators', 'job-architecture'],
      ja_small: ['Salary bands and pay criteria', 'job-architecture'],
      pt: ['EU Pay Transparency & Pay Equity', 'pay-transparency'],
      small: ['Pay transparency in hiring and pay criteria', 'pay-transparency']
    },
    why: {
      ja_hi: 'Without evaluated roles and categories of workers you cannot calculate the indicators by category or answer employee requests. With {n} employees, in most countries the first report is due in 2027.',
      ja_mid: 'Without evaluated roles and categories of workers you cannot calculate the indicators by category or answer employee requests. Under the Directive your first report is due in 2031, but transparency in hiring and the right to information already apply where the law is in force.',
      ja_small: 'Below 100 employees the Directive does not require a gap report (some countries do: Spain starts at 50), but pay ranges for candidates, clear pay criteria and answers to employee requests apply to every employer. Formal bands make all three simple.',
      pt_hi: 'Your structure is in place: the next step is to calculate the 7 indicators, test any category gap of 5% or more against objective factors and fix what remains before the first report, due in 2027 in most countries.',
      pt_mid: 'Under the Directive your first report is due in 2031. Transparency in hiring and employees\' right to information already apply where the law is in force: a dry run of the indicators now shows where you stand.',
      small: 'Below 100 employees the Directive does not require a gap report (some countries do: Spain starts at 50). With bands in place, the work is making pay ranges for candidates, criteria and answers to employee requests ready to use.'
    },
    when: {
      report: 'Starting now leaves time for data, categories and fixes before the deadline.',
      year: 'Good timing: a first review now avoids pressure later.',
      explore: 'You can start with the <a href="/pay-transparency-checker/">free checker</a> and the <a href="/sample-report/">sample report</a>, and write to us when you are ready.'
    },
    mailSubj: 'Request from the guided path', name: 'Name', comp: 'Company'
  };
  var a = {}, steps = [].slice.call(dx.querySelectorAll('.dx-step')), prog = [].slice.call(dx.querySelectorAll('.dx-prog i')), res = dx.querySelector('.dx-res');
  function go(k) {
    steps.forEach(function (s, i) { s.classList.toggle('on', i === k); });
    prog.forEach(function (p, i) { p.classList.toggle('on', i <= k); });
    res.hidden = k < 3; dx.classList.toggle('done', k >= 3);
    var f = k < 3 ? steps[k].querySelector('button') : res.querySelector('h3');
    if (f && dx.getAttribute('data-started')) { if (k >= 3) f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
  }
  function result() {
    var n = a[1], b = a[2], u = a[3], big = n === '150' || n === '250', mid = n === '100', key, why;
    if (b !== 'yes') { key = n === 'lt100' ? 'ja_small' : 'ja'; why = n === 'lt100' ? T.why.ja_small : big ? T.why.ja_hi : T.why.ja_mid; }
    else { key = n === 'lt100' ? 'small' : 'pt'; why = n === 'lt100' ? T.why.small : big ? T.why.pt_hi : T.why.pt_mid; }
    why = why.replace('{n}', T.np[n] || '');
    var r = T.r[key];
    dx.querySelector('[data-dx-title]').textContent = r[0];
    dx.querySelector('[data-dx-why]').textContent = why;
    dx.querySelector('[data-dx-when]').innerHTML = T.when[u];
    dx.querySelector('[data-dx-link]').setAttribute('href', T.svc + '#' + r[1]);
    var vals = { n: T.n[n], b: T.b[b], u: T.u[u], r: r[0] };
    [].forEach.call(dx.querySelectorAll('[data-dx-f]'), function (i) { i.value = vals[i.getAttribute('data-dx-f')]; });
    dx.querySelector('[data-dx-msg]').value = T.lbl[0] + ': ' + vals.n + '\n' + T.lbl[1] + ': ' + vals.b + '\n' + T.lbl[2] + ': ' + vals.u + '\n' + T.lbl[3] + ': ' + vals.r + '\n\n';
  }
  steps.forEach(function (s, k) {
    [].forEach.call(s.querySelectorAll('.dx-opts button'), function (btn) {
      btn.addEventListener('click', function () {
        dx.setAttribute('data-started', '1');
        [].forEach.call(s.querySelectorAll('.dx-opts button'), function (x) { x.classList.toggle('sel', x === btn); x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
        a[k + 1] = btn.getAttribute('data-v');
        if (k === 2) result();
        setTimeout(function () { go(k + 1); }, 160);
      });
    });
    var back = s.querySelector('.dx-back'); if (back) back.addEventListener('click', function () { go(k - 1); });
  });
  dx.querySelector('.dx-again').addEventListener('click', function () { a = {}; [].forEach.call(dx.querySelectorAll('.dx-opts button'), function (x) { x.classList.remove('sel'); x.removeAttribute('aria-pressed'); }); go(0); });
  var form = dx.querySelector('.dx-form'), ok = form.querySelector('.dx-ok'), err = form.querySelector('.dx-err');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.querySelector('.dx-hp').value) return;
    var fd = new FormData(form);
    if (form.action.indexOf('YOUR_') > -1) {
      var body = T.name + ': ' + (form.elements[it ? 'nome' : 'name'].value) + '\n' + T.comp + ': ' + (form.elements[it ? 'azienda' : 'company'].value) + '\n\n' + form.querySelector('[data-dx-msg]').value;
      location.href = 'mailto:hello@ovoral.com?subject=' + encodeURIComponent(T.mailSubj) + '&body=' + encodeURIComponent(body);
      return;
    }
    var btn = form.querySelector('button[type=submit]'); btn.disabled = true; err.hidden = true;
    fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }).then(function (r) {
      if (!r.ok) throw 0;
      [].forEach.call(form.querySelectorAll('label, .dx-row, h4, button[type=submit]'), function (x) { x.hidden = true; });
      ok.hidden = false;
    }).catch(function () { err.hidden = false; btn.disabled = false; });
  });
  go(0);
})();
// Home: con chi lavoriamo (schede)
(function () {
  var wx = document.querySelector('[data-wx]'); if (!wx) return;
  var tabs = [].slice.call(wx.querySelectorAll('[role=tab]'));
  function show(k, focus) {
    tabs.forEach(function (t, i) {
      var on = i === k; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).classList.toggle('on', on);
      if (on && focus) t.focus();
    });
    wx.setAttribute('data-on', tabs[k].getAttribute('data-acc'));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i); });
    t.addEventListener('keydown', function (e) {
      var d = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
      if (e.key === 'Home') { e.preventDefault(); show(0, true); return; }
      if (e.key === 'End') { e.preventDefault(); show(tabs.length - 1, true); return; }
      if (!d) return; e.preventDefault(); show((i + d + tabs.length) % tabs.length, true);
    });
  });
  show(0);
})();
// Copia indirizzo email
(function () {
  [].forEach.call(document.querySelectorAll('[data-copy]'), function (b) {
    var lbl = b.querySelector('span'), orig = lbl ? lbl.textContent : '';
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy');
      function ok() { b.classList.add('done'); if (lbl) lbl.textContent = b.getAttribute('data-done'); setTimeout(function () { b.classList.remove('done'); if (lbl) lbl.textContent = orig; }, 1800); }
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(v).then(ok, function () { location.href = 'mailto:' + v; }); }
      else { var t = document.createElement('textarea'); t.value = v; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { location.href = 'mailto:' + v; } document.body.removeChild(t); }
    });
  });
})();
