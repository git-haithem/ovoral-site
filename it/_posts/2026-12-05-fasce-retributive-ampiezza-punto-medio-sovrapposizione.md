---
title: "Progettare le fasce retributive: ampiezza, progressione dei punti medi e sovrapposizione"
description: "I tre parametri che decidono se una struttura di fasce funziona: ampiezza della fascia, progressione tra punti medi e sovrapposizione tra livelli. Valori tipici, compromessi e un simulatore interattivo."
tag: Job Architecture
rank: 3
interactive: true
cluster: c3
date: 2026-12-05 09:20:00 +0100
translation: /blog/salary-band-design-spread-midpoint-overlap/
key_points:
  - "L'ampiezza è la distanza tra minimo e massimo della fascia; cresce con il livello."
  - "La progressione dei punti medi è il salto tra un livello e il successivo; è comune tra il 10% e il 20%."
  - "Un po' di sovrapposizione tra livelli è sana; troppa rende inutili le promozioni."
  - "I tre parametri sono collegati: se ne cambiate uno, si muovono anche gli altri."
meta_description: "Progettare le fasce retributive: ampiezza, progressione tra punti medi e sovrapposizione tra livelli. Con calcolatore gratuito."
---

La maggior parte dei progetti sulle fasce retributive non fallisce per i dati di mercato, ma per tre scelte di progettazione fatte in un pomeriggio: quanto è larga ogni fascia, quanto distano i livelli e quanto si sovrappongono. Se le fate bene, la struttura dura anni.

## I tre parametri

<div class="tbl"><div class="tbl-s"><table>
<caption>Parametri di progettazione delle fasce</caption>
<thead><tr><th>Parametro</th><th>Formula</th><th>Cosa controlla</th></tr></thead>
<tbody>
<tr><td>Ampiezza della fascia</td><td>(massimo − minimo) ÷ minimo</td><td>Quanto può crescere la retribuzione senza promozione</td></tr>
<tr><td>Progressione dei punti medi</td><td>(punto medio del livello successivo ÷ punto medio di questo livello) − 1</td><td>Quanto vale una promozione</td></tr>
<tr><td>Sovrapposizione</td><td>Quota di una fascia che ricade anche nella fascia successiva</td><td>Quanto può guadagnare una persona esperta di un livello rispetto a un nuovo ingresso al livello sopra</td></tr>
</tbody></table></div></div>

## Valori tipici

<div class="tbl"><div class="tbl-s"><table>
<caption>Prassi comune per tipo di ruolo</caption>
<thead><tr><th>Tipo di ruolo</th><th class="n">Ampiezza</th><th class="n">Progressione punti medi</th></tr></thead>
<tbody>
<tr><td>Ruoli operativi e d'ingresso</td><td class="n">20%–30%</td><td class="n">8%–12%</td></tr>
<tr class="hl"><td>Ruoli professionali</td><td class="n">30%–50%</td><td class="n">12%–18%</td></tr>
<tr><td>Management e specialisti senior</td><td class="n">40%–60%</td><td class="n">15%–25%</td></tr>
<tr><td>Dirigenti</td><td class="n">50%–70%</td><td class="n">20% o più</td></tr>
</tbody></table></div><p class="tbl-note">Regole pratiche tratte dalla prassi comune, non standard fissi. Meno livelli significano di solito fasce più larghe e salti più ampi.</p></div>

Provate a cambiare voi i valori:

<div class="wg" id="calc" data-wg="band"></div>

## Come si influenzano

Con un'ampiezza del 40% e una progressione del 15%, due fasce vicine si sovrappongono per circa il 60%. Riducete l'ampiezza al 30% e la sovrapposizione cala; portate la progressione al 20% e cala ancora. Il compromesso:

- **Più sovrapposizione** dà flessibilità: un professionista molto esperto può guadagnare più di un senior appena promosso. Ma se è troppa, le persone smettono di vedere il senso della promozione.
- **Meno sovrapposizione** rende i livelli più chiari e le promozioni più significative, ma porta prima le persone al tetto della loro fascia.

Una verifica utile: il minimo di un livello dovrebbe di norma stare sopra il punto medio del livello due gradini sotto. Se non succede, la struttura ha troppi livelli per l'ampiezza scelta.

<div class="case"><span class="case-tag">Esempio pratico</span>
<h4>Correggere una struttura in cui le promozioni non pagavano</h4>
<p>Un'azienda di servizi di 230 persone aveva 9 livelli, tutti con ampiezza del 60% e progressione dei punti medi dell'8%. Le fasce si sovrapponevano per oltre l'80%. Spesso una promozione non cambiava nulla in busta paga, e i responsabili compensavano con bonus una tantum.</p>
<ul><li>I livelli passano da 9 a 7, unendo coppie che differivano solo nel titolo.</li><li>L'ampiezza è fissata al 30% per i livelli 1 e 2, al 40% dal 3 al 5, al 50% per il 6 e il 7.</li><li>La progressione dei punti medi sale al 15%.</li></ul>
<div class="case-out"><div><b>86% → 60%</b><span>sovrapposizione media tra livelli</span></div><div><b>8% → 15%</b><span>valore di una promozione al punto medio</span></div><div><b>9 → 7</b><span>livelli</span></div></div>
<small>Esempio illustrativo costruito su un caso tipico.</small></div>

## Da dove vengono i numeri

I punti medi di solito si ancorano ai dati di mercato, tipicamente la mediana del ruolo ([come leggere P25, P50 e P75]({{ '/it/blog/benchmark-retributivi-p25-p50-p75/' | relative_url }})). Ampiezza e progressione sono scelte di progettazione che riflettono come l'azienda vuole far crescere le persone. Una volta definite le fasce, usate il [compa-ratio]({{ '/it/blog/compa-ratio-cos-e-come-si-usa/' | relative_url }}) per collocare le persone e gestite chi ne resta fuori con le [regole red circle e green circle]({{ '/it/blog/red-circle-green-circle-riallineare-retribuzioni/' | relative_url }}).
