---
title: "Come si calcola il gender pay gap: medio e mediano, passo per passo"
description: "La formula esatta del divario retributivo medio e mediano secondo la Direttiva UE 2023/970, quali voci includere, come calcolare bene la retribuzione oraria e perché i due numeri spesso non coincidono."
tag: Pay Transparency
rank: 2
interactive: true
cluster: c1
date: 2026-12-05 12:00:00 +0100
translation: /blog/how-to-calculate-gender-pay-gap-mean-median/
key_points:
  - "La Direttiva definisce il divario come (retribuzione uomini − retribuzione donne) ÷ retribuzione uomini, in percentuale."
  - "Si calcola sulla retribuzione oraria lorda: le ore lavorate contano quanto gli stipendi."
  - "La media risente di pochi stipendi molto alti; la mediana mostra il dipendente tipico. Servono entrambe."
  - "Gli errori più frequenti stanno nei dati, non nella formula: voci mancanti, ore sbagliate, organico errato."
meta_description: "Come calcolare il gender pay gap medio e mediano passo per passo secondo la Direttiva UE 2023/970. Con calcolatore gratuito."
---

Il gender pay gap è il numero più citato della trasparenza retributiva e anche uno dei più calcolati male. La formula è semplice. È tutto quello che c'è intorno a creare problemi.

## La formula

La Direttiva 2023/970 definisce il divario retributivo di genere come la differenza tra la retribuzione media di uomini e donne, **espressa in percentuale della retribuzione media degli uomini**. Il divario mediano segue la stessa logica con la mediana al posto della media.

<div class="tbl"><div class="tbl-s"><table>
<caption>Divario medio e divario mediano</caption>
<thead><tr><th>Indicatore</th><th>Formula</th><th>Cosa dice</th></tr></thead>
<tbody>
<tr><td>Divario medio</td><td>(media uomini − media donne) ÷ media uomini</td><td>La differenza complessiva, sensibile agli stipendi molto alti e molto bassi</td></tr>
<tr><td>Divario mediano</td><td>(mediana uomini − mediana donne) ÷ mediana uomini</td><td>La differenza tra l'uomo e la donna "tipici", meno influenzata dagli estremi</td></tr>
</tbody></table></div><p class="tbl-note">Un valore positivo indica che gli uomini guadagnano di più; negativo, che guadagnano di più le donne.</p></div>

Il livello retributivo a cui fa riferimento la Direttiva è la **retribuzione lorda annua e la corrispondente retribuzione oraria lorda**. In pratica il divario si calcola all'ora, perché è l'unico modo per confrontare correttamente tempo pieno e part-time.

## Passo per passo

1. **Definire la popolazione.** Tutti i lavoratori in forza nel periodo di riferimento, compresi part-time e tempi determinati. Decidete come trattare cessati e nuovi assunti e applicate la regola a tutti.
2. **Raccogliere tutte le voci.** Retribuzione base più indennità, bonus, straordinari, fringe benefit valorizzati. Escludere il variabile è il motivo più comune per cui il divario sembra più basso di quello che è.
3. **Calcolare la retribuzione oraria.** Lordo annuo diviso per le ore effettivamente retribuite nell'anno, partendo dalle ore contrattuali corrette per part-time e assenze.
4. **Dividere per sesso e calcolare.** Media e mediana per uomini e donne, poi la formula.
5. **Controllare prima di pubblicare.** Valori anomali, ore mancanti, persone con retribuzione zero nel periodo. In un'azienda piccola una sola riga sbagliata può spostare la mediana di un punto intero.

Provate con i vostri numeri:

<div class="wg" id="calc" data-wg="gap"></div>

## Perché media e mediana non coincidono

Quando i due numeri sono vicini, la retribuzione è distribuita in modo simile tra uomini e donne. Quando sono lontani, è la distribuzione a raccontare la storia.

- **Media più alta della mediana:** un piccolo gruppo di uomini molto pagati (spesso il management) alza la media maschile.
- **Mediana più alta della media:** la maggior parte delle donne sta in ruoli meno pagati, ma alcune donne in posizioni apicali alzano la media femminile.

<div class="case"><span class="case-tag">Esempio pratico</span>
<h4>Un'azienda manifatturiera di 240 persone, prima e dopo la pulizia dei dati</h4>
<p>Il team HR calcola un divario medio del 6,1% usando solo la retribuzione base. Aggiungendo il premio di produzione, le indennità di turno e le auto aziendali, e passando dalle ore contrattuali a quelle retribuite, il divario medio sale al 9,4% e quello mediano all'11,2%.</p>
<p>Il motivo: indennità di turno e premio di produzione vanno soprattutto agli uomini in linea, mentre diverse donne lavorano a orario ridotto in amministrazione. Le retribuzioni non sono cambiate. Il primo calcolo era semplicemente incompleto.</p>
<div class="case-out"><div><b>6,1%</b><span>primo calcolo, solo base</span></div><div><b>9,4%</b><span>divario medio con tutte le voci</span></div><div><b>11,2%</b><span>divario mediano sull'orario</span></div></div>
<small>Esempio illustrativo costruito su un caso tipico.</small></div>

## Gli errori che contano

<div class="tbl"><div class="tbl-s"><table>
<caption>Errori comuni e il loro effetto</caption>
<thead><tr><th>Errore</th><th>Effetto sul divario</th><th>Correzione</th></tr></thead>
<tbody>
<tr><td>Solo retribuzione base</td><td><span class="pill warn">Di solito sottostimato</span></td><td>Includere ogni voce in denaro e in natura</td></tr>
<tr><td>Lordo annuo, non orario</td><td><span class="pill bad">Distorto</span></td><td>Dividere per le ore effettivamente retribuite</td></tr>
<tr><td>Ore contrattuali per tutti</td><td><span class="pill warn">Distorto per i part-time</span></td><td>Usare le ore da cedolino</td></tr>
<tr><td>Cessati esclusi in modo incoerente</td><td><span class="pill info">Instabile di anno in anno</span></td><td>Scrivere una regola e applicarla sempre</td></tr>
</tbody></table></div></div>

Il divario aziendale è solo il primo dei [sette indicatori]({{ '/it/blog/sette-indicatori-gender-pay-gap/' | relative_url }}). Quello che fa scattare gli obblighi è il divario all'interno di ogni [categoria di lavoratori]({{ '/it/blog/categorie-lavoratori-lavoro-pari-valore/' | relative_url }}), dove si applica la [soglia del 5%]({{ '/it/blog/divario-retributivo-oltre-5-per-cento/' | relative_url }}).
