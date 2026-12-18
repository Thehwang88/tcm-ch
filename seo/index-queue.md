# Index-Queue

URLs, für die in der Search Console eine Indexierung beantragt werden soll.

Warum diese Datei: Eine frisch deployte Seite taucht in den GSC-Berichten
("Gefunden – zurzeit nicht indexiert" etc.) erst nach Tagen auf. Bis dahin ist sie für
eine reine GSC-Auswertung unsichtbar. Deshalb wird jede neu gebaute Seite hier
eingetragen, sobald sie live ist.

Regeln:
- Eine URL pro Zeile, absolut, mit abschliessendem Slash.
- Neue Seiten kommen unter "Offen" — direkt beim Deploy, nicht später.
- Die tägliche Aufgabe "tcm.ch — Indexierung beantragen" (09:00) arbeitet die Liste ab,
  bis zu 10 URLs pro Tag (GSC-Tageskontingent), und verschiebt Erledigtes nach unten.
- Ist "Offen" leer, füllt die Aufgabe den Rest des Kontingents aus den GSC-Berichten auf.
- Nicht eintragen: Seiten mit `noindex`, und Seiten, die per Canonical auf eine andere
  URL konsolidieren (aktuell https://tcm.ch/haut/rosacea/).
- NICHT einreichbar (14.09.2026 geprueft): https://tcm.ch/gesundheitsbibliothek/perspektiven/
  hat ein noindex-Tag — GSC lehnt die Anfrage ab ("Durch 'noindex'-Tag ausgeschlossen").
  Erst nach Entfernen des noindex wieder unter "Offen" eintragen.

Was die Queue tatsächlich bewirkt (geprüft 10.10.2026, Routine "tcm.ch + physio.ch — Indexierung
beantragen", täglich 08:00 UTC): Die Routine liest `C:\dev\tcm-ch\seo\index-queue.md` auf Simons
Rechner, nicht diese Repo-Datei, und klickt pro URL in der GSC-URL-Prüfung "Indexierung beantragen"
(ca. 11 URLs/Tag, Kontingent pro Google-Konto, geteilt mit physio.ch). Das ist eine Crawl-Anfrage,
keine Indexierungsgarantie. Erledigt-Vermerke landen nur in der lokalen Kopie: Die Repo-Datei hat
keine Einträge nach dem 20.09.2026 und ist für den Stand der Abarbeitung nicht massgeblich.
Änderungen hier wirken erst, wenn die lokale Kopie gepullt bzw. abgeglichen wird
(Ablauf: `seo/index-queue-sync.md`).

## Offen

- https://tcm.ch/akupunktur-tcm-zug/ — Zug · Region in Vorbereitung (DE; nach Deploy einreichen)
- https://tcm.ch/en/acupuncture-zug/ — Zug · in preparation (EN; nach Deploy einreichen)

- https://tcm.ch/team/jaime-aranguren-bardesi/ — 26.11.2026 (neues Therapeutenprofil Bern, verlinkt von /ueber-uns/ und /standorte/bern/)
- https://tcm.ch/standorte/zuerich-bahnhofstrasse/ — 02.11.2026 (neue kanonische URL TCM.ch Bahnhofstrasse; alte /standorte/zuerich-city/ = 301)
- https://tcm.ch/standorte/zuerich-oerlikon/ — 02.11.2026 (Neu-Indexierung: TCM.ch Oerlikon eröffnet)
- https://tcm.ch/en/locations/zuerich-bahnhofstrasse/ — 02.11.2026 (EN-Seite TCM.ch Bahnhofstrasse; alte /en/locations/zuerich-city/ = 301)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-pms/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-akne/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-reflux/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-angststoerungen/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-depressionen/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-wiederkehrenden-blasenentzuendungen/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-copd/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-chronischer-sinusitis/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-asthma/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-funktioneller-dyspepsie/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-spinalkanalstenose/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-trigeminusneuralgie/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-akne/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-schuppenflechte/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-rheumatoider-arthritis/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-reflux/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-chronischem-husten/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-lymphoedem/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-post-zoster-neuralgie/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/akupunktur-bei-schmerzen-nach-operation/ — 28.10.2026 (Cluster-Paket 22.10.2026, PR #89)
- https://tcm.ch/wissen/psychisches-trauma-behandlung/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/beschwerden/posttraumatische-belastungsstoerung/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/beschwerden/komplexe-ptbs/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/wissen/trauma-kindheit-erwachsene/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/wissen/hilfe-nach-gewalt-sexuellem-missbrauch/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/wissen/schlafprobleme-nach-trauma/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/wissen/akupunktur-bei-ptbs/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/wissen/akupunktur-nach-trauma/ — 28.10.2026 (Trauma-Cluster 27.10.2026, PR #96)
- https://tcm.ch/beschwerden/medikamentenuebergebrauchskopfschmerz/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/hypermobilitaet/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/schambeinentzuendung/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/sjoegren-syndrom/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/essentieller-tremor/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/pots-syndrom/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/mikroskopische-kolitis/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/gallensaeurebedingter-durchfall/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/proctalgia-fugax/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/beschwerden/beckenorgansenkung/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/trak-erhoeht/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/calcium-zu-niedrig/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/gesamt-ige-erhoeht/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/urodynamik/ — 26.10.2026 (Bibliothek 26.10.2026, PR #94)
- https://tcm.ch/wissen/akupunktur-raucherentwoehnung/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/schroepfen-bei-nackenschmerzen/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-kniearthrose/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-nesselsucht/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-bandscheibenvorfall/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/akupunktur-bei-mundtrockenheit-nach-bestrahlung/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-hashimoto/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-fettleber/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-colitis-ulcerosa/ — 25.10.2026 (Artikelpaket 25.10.2026, PR #93)
- https://tcm.ch/wissen/akupunktur-bei-belastungsinkontinenz/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-bei-rhizarthrose/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-bei-vulvodynie/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-bei-gastroparese/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-bei-crps/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-bei-erektiler-dysfunktion/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-bei-bettnaessen/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/schroepfen-oder-massage/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/akupunktur-oder-stosswellentherapie-tennisellenbogen/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/gesundheitsbibliothek/fragen/blutspenden-nach-akupunktur/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/gesundheitsbibliothek/fragen/tcm-kraeuter-leber/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/gesundheitsbibliothek/fragen/tcm-kraeuter-bluthochdruck-sicherheit/ — 24.10.2026 (Artikelpaket 24.10.2026, PR #92)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-migraene/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-wechseljahresbeschwerden/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-neurodermitis/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-schuppenflechte/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-endometriose/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-pcos/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/akupunktur-bei-trockenen-augen/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/akupunktur-bei-krebsbedingter-fatigue/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)
- https://tcm.ch/wissen/akupunktur-bei-copd/ — 21.10.2026 (Neun-Artikel-Paket, PR #82)

- https://tcm.ch/wissen/akupunktur-oder-physiotherapie/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/wissen/akupunktur-oder-osteopathie/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/wissen/akupunktur-oder-schroepfen/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/wissen/tuina-oder-physiotherapie/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-metallallergie/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/tcm-kraeuter-einnahme/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/tcm-kraeuter-und-pille/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-mit-gelenkprothese/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-immunsuppression/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-nach-operation/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/tcm-kraeuter-vor-operation/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-nach-lymphknotenentfernung/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/moxibustion-sicherheit/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/gesundheitsbibliothek/fragen/tcm-kraeuter-immunsuppressiva/ — 21.10.2026 (Entscheidungsfragen-Kohorte)
- https://tcm.ch/beschwerden/okzipitalneuralgie/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/zervikogener-kopfschmerz/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/zervikale-radikulopathie/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/fasettensyndrom/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/hueftimpingement/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/pes-anserinus-bursitis/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/haglundferse/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/sesamoiditis/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/radialtunnelsyndrom/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/loge-de-guyon-syndrom/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/plica-syndrom-knie/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/quadrizepssehnen-tendinopathie/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/schnappende-huefte/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/rektusdiastase/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/symphysenschmerzen-schwangerschaft/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/nummulaeres-ekzem/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/lichen-planus/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/notalgia-paraesthetica/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/brachioradialer-pruritus/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/beschwerden/pppd/ — 20.10.2026 (Beschwerden Welle 6)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-schlafstoerungen/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-reizdarm/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-funktioneller-dyspepsie/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-verstopfung/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-regelschmerzen/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-bei-allergischem-schnupfen/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/akupunktur-oder-kraeutertherapie/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/tcm-granulat-dekokt-tabletten/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-qualitaet-schweiz/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)
- https://tcm.ch/wissen/chinesische-kraeuter-online-kaufen-oder-verordnen/ — veröffentlicht 19.10.2026 (Kräutercluster 10; Einreichung und Indexierung offen)

- https://tcm.ch/wissen/akupunktur-bei-ischias/ — 13.10.2026 (Akupunktur-bei-Serie Cohort 02)
- https://tcm.ch/wissen/akupunktur-bei-endometriose/ — 13.10.2026 (Akupunktur-bei-Serie Cohort 02)
- https://tcm.ch/wissen/akupunktur-bei-fibromyalgie/ — 13.10.2026 (Akupunktur-bei-Serie Cohort 02)
- https://tcm.ch/wissen/akupunktur-bei-tinnitus/ — 13.10.2026 (Akupunktur-bei-Serie Cohort 02)
- https://tcm.ch/wissen/akupunktur-bei-polyneuropathie/ — 13.10.2026 (Akupunktur-bei-Serie Cohort 02)
- https://tcm.ch/wissen/akupunktur-bei-hueftschmerzen/ — 13.10.2026 (Akupunktur-bei-Serie Cohort 02)
- https://tcm.ch/en/acupuncture-zurich/ — 12.10.2026 (EN Zürich-Funnel, Twin von /akupunktur-tcm-zuerich/; PR #29)

<!-- Priorität A aus seo/gsc-not-indexed-audit-2026-10-10.md: zuerst einreichen. -->
- https://tcm.ch/beschwerden/schilddruesenunterfunktion/
- https://tcm.ch/beschwerden/venenschwaeche/
- https://tcm.ch/gesundheitsbibliothek/fragen/wie-oft-akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/wann-wirkt-akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/wie-lange-dauert-akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/angst-vor-akupunktur-nadeln/
- https://tcm.ch/gesundheitsbibliothek/fragen/ueberweisung-akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/schroepfen-nebenwirkungen/
- https://tcm.ch/gesundheitsbibliothek/fragen/tut-schroepfen-weh/
- https://tcm.ch/regulatorik/kantone/
<!-- Ende Priorität A -->
- https://tcm.ch/koerpersignale/kribbeln-im-ruecken/
- https://tcm.ch/koerpersignale/ohr-juckt-innen/
- https://tcm.ch/koerpersignale/kiefer-knackt-beim-oeffnen/
- https://tcm.ch/koerpersignale/husten-nach-dem-essen/
- https://tcm.ch/koerpersignale/schmerzen-beim-tiefen-einatmen/
- https://tcm.ch/koerpersignale/schmerzen-zwischen-den-schulterblaettern/
- https://tcm.ch/koerpersignale/magen-knurrt-staendig/
- https://tcm.ch/koerpersignale/haende-zittern/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/h2-atemtest/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/neurologische-untersuchung/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/urinuntersuchung/
- https://tcm.ch/gesundheitsbibliothek/was-jetzt/verstopfung/
- https://tcm.ch/gesundheitsbibliothek/was-jetzt/tinnitus-neu-aufgetreten/
- https://tcm.ch/gesundheitsbibliothek/was-jetzt/heuschnupfen-akut/
- https://tcm.ch/gesundheitsbibliothek/was-jetzt/fersenschmerzen/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-bei-erkaeltung/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-waehrend-periode/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-stillzeit/
- https://tcm.ch/gesundheitsbibliothek/fragen/schwindel-nach-akupunktur/
- https://tcm.ch/tools/
- https://tcm.ch/tools/bab-navigator/
- https://tcm.ch/tools/praxiswert-rechner/
- https://tcm.ch/tools/praxis-checkliste/
- https://tcm.ch/team/astrid-lenggenhager/
- https://tcm.ch/team/desiree-letter/
- https://tcm.ch/fachpersonen/
- https://tcm.ch/partner/modell/
- https://tcm.ch/karriere/
- https://tcm.ch/karriere/standortleitung/
- https://tcm.ch/karriere/berufseinstieg/
- https://tcm.ch/praxiswissen/
- https://tcm.ch/praxiswissen/tcm-praxis-eroeffnen/
- https://tcm.ch/praxiswissen/tcm-praxis-kosten/
- https://tcm.ch/praxiswissen/praxisrechner/
- https://tcm.ch/praxiswissen/patienten-gewinnen-tcm-praxis/
- https://tcm.ch/praxiswissen/standortwahl-tcm-praxis/
- https://tcm.ch/praxiswissen/tcm-praxis-auslastung/
- https://tcm.ch/praxiswissen/tcm-praxis-kennzahlen/
- https://tcm.ch/praxiswissen/tcm-selbststaendig-oder-angestellt/
- https://tcm.ch/regulatorik/betriebsbewilligung-praxis/
- https://tcm.ch/branche/tcm-ausbildung-schweiz-system/
- https://tcm.ch/praxiswissen/tcm-praxis-anfragen-bewertungen/
- https://tcm.ch/praxiswissen/tcm-praxis-qualitaet-dokumentation/
- https://tcm.ch/partner/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/organuhr/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/qi/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/yin-und-yang/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/fuenf-elemente/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/meridiane-punkte/meridiane/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/diagnostik/zungendiagnostik/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/diagnostik/pulsdiagnostik/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/qi-mangel/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/qi-stagnation/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/yin-mangel/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/yang-mangel/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/leber-qi-stagnation/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/milz-qi-mangel/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/blut-mangel/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/blut-stase/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/feuchtigkeit/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/hitze/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/muster/kaelte/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/diagnostik/tcm-anamnese/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/diagnostik/tcm-diagnose/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/blut/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/funktionskreise/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/grundlagen/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/meridiane-punkte/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/diagnostik/

- https://tcm.ch/koerpersignale/kalte-fuesse/
- https://tcm.ch/koerpersignale/kribbeln-im-koerper/
- https://tcm.ch/koerpersignale/metallischer-geschmack-im-mund/
- https://tcm.ch/koerpersignale/druck-auf-den-ohren/
- https://tcm.ch/koerpersignale/kribbeln-im-kopf/
- https://tcm.ch/koerpersignale/zittern-am-ganzen-koerper/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/leberwerte-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/ferritin-zu-niedrig/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/blutdruck-140-90/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/blutzucker-erhoeht/

- https://tcm.ch/koerpersignale/kribbeln-im-gesicht/
- https://tcm.ch/koerpersignale/schwindel-nach-dem-essen/
- https://tcm.ch/koerpersignale/druck-im-oberbauch/
- https://tcm.ch/koerpersignale/kribbeln-an-der-lippe/
- https://tcm.ch/koerpersignale/beine-kribbeln-nachts/
- https://tcm.ch/koerpersignale/druck-hinter-den-augen/
- https://tcm.ch/koerpersignale/fuss-schlaeft-staendig-ein/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/tsh-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/cholesterin-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/

- https://tcm.ch/team/simon-stueve/
- https://tcm.ch/team/yuna-stueve/
- https://tcm.ch/team/ken-uehara/
- https://tcm.ch/team/markus-muschal/
- https://tcm.ch/team/johann-stueve/
- https://tcm.ch/team/janine-schmieder/
- https://tcm.ch/team/emanuela-pelican/
- https://tcm.ch/team/jiun-lee/
- https://tcm.ch/team/michele-seiler/
- https://tcm.ch/team/kristen-lambertin/
- https://tcm.ch/team/leon-brandon-mueller/
- https://tcm.ch/team/corinna-reinhart/
- https://tcm.ch/team/natalia-goc/
- https://tcm.ch/team/seongsu-kim/
- https://tcm.ch/team/brenda-oviedo/
- https://tcm.ch/therapien/akupunktur/verfahren/
- https://tcm.ch/therapien/akupunktur/schaedelakupunktur/
- https://tcm.ch/therapien/akupunktur/ynsa/
- https://tcm.ch/therapien/akupunktur/bauchakupunktur/
- https://tcm.ch/therapien/akupunktur/laserakupunktur/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/
- https://tcm.ch/gesundheitsbibliothek/tcm-verstehen/methoden/
- https://tcm.ch/gesundheitsbibliothek/fragen/
- https://tcm.ch/gesundheitsbibliothek/fragen/erster-termin/
- https://tcm.ch/gesundheitsbibliothek/fragen/nach-der-behandlung/
- https://tcm.ch/gesundheitsbibliothek/fragen/sicherheit-nebenwirkungen/
- https://tcm.ch/gesundheitsbibliothek/fragen/kosten-versicherung/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/schroepfen-methoden/
- https://tcm.ch/gesundheitsbibliothek/fragen/tut-akupunktur-weh/
- https://tcm.ch/gesundheitsbibliothek/fragen/muedigkeit-nach-akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/blaue-flecken-nach-akupunktur/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-blutverduenner/
- https://tcm.ch/gesundheitsbibliothek/fragen/was-passiert-beim-ersten-termin/
- https://tcm.ch/gesundheitsbibliothek/fragen/wann-zuerst-zum-arzt/
- https://tcm.ch/wissen/erkaeltung-im-anflug/
- https://tcm.ch/wissen/erkaeltung-grippe-allergie/
- https://tcm.ch/wissen/kopfschmerzen-wetterumschwung/
- https://tcm.ch/wissen/muedigkeit-im-herbst/
- https://tcm.ch/wissen/heizungsluft-trockene-schleimhaeute/
- https://tcm.ch/koerpersignale/trockener-husten/
- https://tcm.ch/koerpersignale/verstopfte-nase-ohne-erkaeltung/
- https://tcm.ch/koerpersignale/stinkende-blaehungen/
- https://tcm.ch/koerpersignale/durchfall-am-morgen/
- https://tcm.ch/koerpersignale/kalte-haende-trotz-waerme/
- https://tcm.ch/koerpersignale/schnarchen-jede-nacht/
- https://tcm.ch/koerpersignale/juckreiz-nachts-ohne-ausschlag/
- https://tcm.ch/koerpersignale/haeufiger-harndrang-nachts/
- https://tcm.ch/koerpersignale/ploetzlicher-harndrang-ohne-volle-blase/
- https://tcm.ch/koerpersignale/druckgefuehl-im-unterbauch/
- https://tcm.ch/koerpersignale/bauch-fuehlt-sich-hart-an/
- https://tcm.ch/koerpersignale/magendruck-im-liegen/
- https://tcm.ch/koerpersignale/kribbeln-vom-nacken-in-den-arm/
- https://tcm.ch/koerpersignale/kopfdruck-beim-buecken/
- https://tcm.ch/koerpersignale/herzstolpern-in-ruhe/
- https://tcm.ch/gesundheitsbibliothek/koerper/becken-blase/
- https://tcm.ch/koerpersignale/arm-schlaeft-nachts-ein/
- https://tcm.ch/koerpersignale/voellegefuehl-nach-dem-essen/
- https://tcm.ch/koerpersignale/blaehbauch-am-abend/
- https://tcm.ch/koerpersignale/nacken-morgens-steif/
- https://tcm.ch/koerpersignale/herzklopfen-im-liegen/
- https://tcm.ch/koerpersignale/augenflimmern/
- https://tcm.ch/koerpersignale/zehen-kribbeln/
- https://tcm.ch/koerpersignale/schwindel-beim-buecken/
- https://tcm.ch/beschwerden/kalkschulter/
- https://tcm.ch/beschwerden/achillessehnenentzuendung/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/nervenleitmessung/
- https://tcm.ch/gesundheitsbibliothek/
- https://tcm.ch/gesundheitsbibliothek/koerper/ruecken/
- https://tcm.ch/gesundheitsbibliothek/koerper/hals-nacken/
- https://tcm.ch/gesundheitsbibliothek/koerper/schulter-arm-hand/
- https://tcm.ch/gesundheitsbibliothek/koerper/kopf/
- https://tcm.ch/gesundheitsbibliothek/koerper/huefte-bein-fuss/
- https://tcm.ch/gesundheitsbibliothek/koerper/bauch-verdauung/
- https://tcm.ch/gesundheitsbibliothek/koerper/schlaf-nervensystem/
- https://tcm.ch/gesundheitsbibliothek/koerper/zyklus-hormone/
- https://tcm.ch/koerpersignale/nacken-knackt-beim-drehen/
- https://tcm.ch/koerpersignale/knie-knackt-ohne-schmerzen/
- https://tcm.ch/koerpersignale/ohr-knackt-beim-schlucken/
- https://tcm.ch/koerpersignale/trockener-mund-nachts/
- https://tcm.ch/koerpersignale/bitterer-geschmack-morgens/
- https://tcm.ch/koerpersignale/schwere-beine-abends/
- https://tcm.ch/koerpersignale/brennende-fuesse-nachts/
- https://tcm.ch/koerpersignale/ein-fuss-kaelter-als-der-andere/
- https://tcm.ch/koerpersignale/rueckenschmerzen-beim-langen-stehen/
- https://tcm.ch/koerpersignale/druck-im-kopf-ohne-kopfschmerzen/
- https://tcm.ch/koerpersignale/immer-zur-gleichen-uhrzeit-aufwachen/
- https://tcm.ch/koerpersignale/nachtschweiss-ohne-fieber/
- https://tcm.ch/koerpersignale/rueckenschmerzen-beim-husten/
- https://tcm.ch/koerpersignale/bein-wird-beim-sitzen-taub/
- https://tcm.ch/koerpersignale/finger-morgens-steif/
- https://tcm.ch/koerpersignale/hand-kribbelt-beim-velofahren/
- https://tcm.ch/koerpersignale/
- https://tcm.ch/koerpersignale/schwindel-beim-umdrehen-im-bett/
- https://tcm.ch/koerpersignale/herzschlag-im-ohr/
- https://tcm.ch/koerpersignale/schwindel-beim-aufstehen/
- https://tcm.ch/koerpersignale/finger-schlafen-ein/
- https://tcm.ch/koerpersignale/einzelne-finger-taub/
- https://tcm.ch/koerpersignale/kalte-haende-einseitig/
- https://tcm.ch/koerpersignale/klossgefuehl-im-hals/
- https://tcm.ch/koerpersignale/staendiger-raeusperzwang/
- https://tcm.ch/koerpersignale/zungenbrennen/
- https://tcm.ch/koerpersignale/hitzegefuehl-ohne-fieber/
- https://tcm.ch/koerpersignale/starkes-schwitzen-ohne-sport/
- https://tcm.ch/koerpersignale/wadenkraempfe-nachts/
- https://tcm.ch/standorte/zuerich/kosten/
- https://tcm.ch/beschwerden/hallux-valgus/
- https://tcm.ch/beschwerden/isg-blockade/
- https://tcm.ch/beschwerden/rhizarthrose/
- https://tcm.ch/beschwerden/nervenschmerzen/
- https://tcm.ch/beschwerden/lymphoedem/
- https://tcm.ch/wissen/dry-needling-vs-akupunktur/
- https://tcm.ch/wissen/faszien-verklebt-was-hilft/
- https://tcm.ch/wissen/akupressurmatte-was-bringt-sie/
- https://tcm.ch/wissen/triggerpunkte-verstehen-loesen/
- https://tcm.ch/wissen/schroepfen-wirkung-flecken/
- https://tcm.ch/wissen/burnout-symptome-erkennen/
- https://tcm.ch/wissen/schmerzen-unterer-ruecken/
- https://tcm.ch/wissen/hexenschuss-was-tun/
- https://tcm.ch/wissen/was-hilft-gegen-kopfschmerzen/
- https://tcm.ch/wissen/akupunktur-geburtsvorbereitung-beckenendlage/
- https://tcm.ch/standorte/luzern/
- https://tcm.ch/akupunktur-tcm-basel/
- https://tcm.ch/standorte/basel/kosten/
- https://tcm.ch/wissen/akupunktur-bei-kopfschmerzen/
- https://tcm.ch/wissen/akupunktur-zum-abnehmen/
- https://tcm.ch/therapien/ohrakupunktur/
- https://tcm.ch/therapien/gua-sha/gesichts-gua-sha/
- https://tcm.ch/krankenkassen/massage/
- https://tcm.ch/krankenkassen/akupunktur/
- https://tcm.ch/krankenkassen/shiatsu/
- https://tcm.ch/massage-zuerich/
- https://tcm.ch/massage-st-gallen/
- https://tcm.ch/therapien/massage/bindegewebsmassage/
- https://tcm.ch/therapien/massage/triggerpunktmassage/
- https://tcm.ch/therapien/massage/lymphdrainage/
- https://tcm.ch/therapien/massage/sportmassage/
- https://tcm.ch/therapien/massage/medizinische-massage/
- https://tcm.ch/therapien/massage/fussreflexzonenmassage/
- https://tcm.ch/therapien/massage/schwangerschaftsmassage/
- https://tcm.ch/therapien/massage/klassische-massage/
- https://tcm.ch/therapien/massage/deep-tissue-massage/
- https://tcm.ch/beschwerden/adenomyose/
- https://tcm.ch/beschwerden/sibo/
- https://tcm.ch/beschwerden/laktoseintoleranz/
- https://tcm.ch/beschwerden/fruktoseintoleranz/
- https://tcm.ch/beschwerden/zoeliakie/
- https://tcm.ch/beschwerden/divertikulitis/
- https://tcm.ch/beschwerden/gastroparese/
- https://tcm.ch/beschwerden/funktionelle-dyspepsie/
- https://tcm.ch/beschwerden/vaginismus/
- https://tcm.ch/beschwerden/vulvodynie/
- https://tcm.ch/beschwerden/dyspareunie/
- https://tcm.ch/beschwerden/interstitielle-zystitis/
- https://tcm.ch/beschwerden/pmdd/
- https://tcm.ch/beschwerden/schilddruesenueberfunktion/
- https://tcm.ch/beschwerden/morbus-bechterew/
- https://tcm.ch/beschwerden/spondylose/
- https://tcm.ch/beschwerden/gonarthrose/
- https://tcm.ch/beschwerden/impingement-syndrom/
- https://tcm.ch/beschwerden/patellaspitzensyndrom/
- https://tcm.ch/beschwerden/costochondritis/
- https://tcm.ch/beschwerden/diabetes-typ-2/
- https://tcm.ch/beschwerden/gallensteine/
- https://tcm.ch/beschwerden/lagerungsschwindel/
- https://tcm.ch/beschwerden/periorale-dermatitis/
- https://tcm.ch/beschwerden/seborrhoisches-ekzem/
- https://tcm.ch/beschwerden/kreisrunder-haarausfall/
- https://tcm.ch/beschwerden/skoliose/
- https://tcm.ch/beschwerden/koxarthrose/
- https://tcm.ch/beschwerden/panikattacken/
- https://tcm.ch/beschwerden/nierensteine/
- https://tcm.ch/beschwerden/me-cfs/
- https://tcm.ch/beschwerden/bakerzyste/
- https://tcm.ch/beschwerden/niedriger-blutdruck/
- https://tcm.ch/beschwerden/erektile-dysfunktion/
- https://tcm.ch/beschwerden/eierstockzyste/
- https://tcm.ch/beschwerden/kubitaltunnelsyndrom/
- https://tcm.ch/beschwerden/vitiligo/
- https://tcm.ch/beschwerden/scheidentrockenheit/
- https://tcm.ch/koerpersignale/druck-auf-der-brust/
- https://tcm.ch/koerpersignale/lymphknoten-geschwollen-hals/
- https://tcm.ch/koerpersignale/appetitlosigkeit/
- https://tcm.ch/koerpersignale/belegte-zunge/
- https://tcm.ch/koerpersignale/blaue-flecken-ohne-grund/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/folsaeure-zu-niedrig/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/blut-im-urin/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/leukozyten-im-urin/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/eiweiss-im-urin/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/ogtt/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/mammographie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/pap-abstrich/
- https://tcm.ch/wissen/akupunktur-bei-knieschmerzen/
- https://tcm.ch/wissen/akupunktur-bei-schulterschmerzen/
- https://tcm.ch/wissen/akupunktur-bei-wechseljahresbeschwerden/
- https://tcm.ch/wissen/akupunktur-bei-menstruationsbeschwerden/
- https://tcm.ch/wissen/akupunktur-bei-tennisarm/
- https://tcm.ch/wissen/akupunktur-bei-fersensporn/
- https://tcm.ch/wissen/akupunktur-bei-kieferschmerzen/
- https://tcm.ch/wissen/akupunktur-bei-reizdarm/
- https://tcm.ch/wissen/akupunktur-bei-karpaltunnelsyndrom/
- https://tcm.ch/wissen/akupunktur-bei-uebelkeit/
- https://tcm.ch/standorte/bern/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/amh-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/prolaktin-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/fsh-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/tpo-antikoerper-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/ft3-ft4/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/transferrinsaettigung/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/homa-index/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/egfr/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/cystatin-c/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/helicobacter-test/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/zoeliakie-test/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/hpv-test/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/retikulozyten/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/albumin-zu-niedrig/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/homocystein-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/inr-quick/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/aptt/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/nt-probnp/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/d-dimere-erhoeht/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/biopsie/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/psa-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/cortisol-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/progesteron-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/estradiol-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/testosteron-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/zink-wert/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/holotranscobalamin/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/vitamin-b6-wert/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/spermiogramm/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/hysteroskopie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/lumbalpunktion/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/leberelastografie/
- https://tcm.ch/wissen/akupunktur-bei-verstopfung/
- https://tcm.ch/wissen/akupunktur-bei-prostatitis/
- https://tcm.ch/wissen/akupunktur-bei-angststoerungen/
- https://tcm.ch/wissen/akupunktur-bei-depressionen/
- https://tcm.ch/wissen/akupunktur-bei-reizblase/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-herzschrittmacher/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-waehrend-chemotherapie/
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-diabetes-sicherheit/
- https://tcm.ch/beschwerden/schnappfinger/
- https://tcm.ch/beschwerden/steissbeinschmerzen/
- https://tcm.ch/beschwerden/tarsaltunnelsyndrom/
- https://tcm.ch/beschwerden/meralgia-paraesthetica/
- https://tcm.ch/beschwerden/trockene-augen/
- https://tcm.ch/beschwerden/bizepssehnenentzuendung/
- https://tcm.ch/beschwerden/patellofemorales-schmerzsyndrom/
- https://tcm.ch/beschwerden/pudendusneuralgie/
- https://tcm.ch/beschwerden/beckenbodenverspannung/
- https://tcm.ch/beschwerden/meniskusriss/
- https://tcm.ch/beschwerden/thoracic-outlet-syndrom/
- https://tcm.ch/beschwerden/chronischer-husten/
- https://tcm.ch/wissen/akupunktur-bei-neurodermitis/
- https://tcm.ch/wissen/akupunktur-bei-sehnenscheidenentzuendung/
- https://tcm.ch/wissen/akupunktur-bei-achillessehnenbeschwerden/
- https://tcm.ch/wissen/akupunktur-bei-wiederkehrenden-blasenentzuendungen/
- https://tcm.ch/wissen/akupunktur-bei-restless-legs/
- https://tcm.ch/wissen/akupunktur-bei-fazialisparese/
- https://tcm.ch/wissen/akupunktur-bei-nesselsucht/
- https://tcm.ch/wissen/akupunktur-bei-aromatasehemmer-gelenkschmerzen/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/ana-antikoerper/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/rheumafaktor/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/anti-ccp/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/hla-b27/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/parathormon/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/apolipoprotein-b/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/haptoglobin/
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/dheas-wert/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/laparoskopie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/arthroskopie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/kapselendoskopie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/bronchoskopie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/laryngoskopie/
- https://tcm.ch/gesundheitsbibliothek/untersuchungen/eileiterdurchgaengigkeit/
- https://tcm.ch/beschwerden/hallux-rigidus/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/laeuferknie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/schienbeinkantensyndrom/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/gluteale-tendinopathie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/tfcc-laesion/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/proximale-hamstring-tendinopathie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/adduktorentendinopathie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/peronealsehnen-tendinopathie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/tibialis-posterior-tendinopathie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/metatarsalgie/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/spondylolisthese/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/psoriasis-arthritis/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/dyshidrotisches-ekzem/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/kontaktdermatitis/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/akne-inversa/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/lichen-sclerosus/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/vestibulaere-migraene/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/vestibularisneuritis/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/hyperakusis/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/burning-mouth-syndrom/ — 18.10.2026 (Beschwerden Welle 5)
- https://tcm.ch/beschwerden/ac-gelenkarthrose/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/omarthrose/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/sprunggelenksarthrose/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/intersektionssyndrom/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/chronische-postoperative-schmerzen/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/mastodynie/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/sekundaere-amenorrhoe/ — 29.10.2026 (Audit 29.10.2026, PR #97)
- https://tcm.ch/beschwerden/lichen-simplex-chronicus/ — 29.10.2026 (Audit 29.10.2026, PR #97)

## Geplant (noch nicht live)





(zurzeit leer — die Welle-3-Körpersignale sind deployt und stehen unter "Offen")
Stand 20.09.2026: Kontingent ist wieder verfuegbar — erste erfolgreiche Einreichungen seit 16.09.
Die Kandidatenliste vom 18.09. ist vollstaendig abgearbeitet (2 eingereicht, 3 waren bereits
indexiert, 3 sind 404). Neue Kandidaten gibt es derzeit nicht: "Gefunden - zurzeit nicht indexiert"
enthaelt fuer tcm.ch nur noch ouch.tcm.ch plus die bereits abgearbeiteten URLs; "Gecrawlt - zurzeit
nicht indexiert" ist veraltet (alle geprueften Seiten sind inzwischen indexiert). physio.ch hat
0 Seiten in beiden Berichten.

KONFLIKT WEITERHIN UNGEKLAERT (seit 16.09.): Die Datei sagt, ouch.tcm.ch sei als Subdomain in
sc-domain:tcm.ch einreichbar; der Aufgaben-Prompt sagt "ouch.tcm.ch gehoert nicht zu diesem
Projekt - nicht einreichen". Die Laeufe vom 16.09., 19.09. und 20.09. haben sie uebersprungen.
Bitte entscheiden und entweder hier loeschen oder den Prompt anpassen.

- https://ouch.tcm.ch/business/
- https://ouch.tcm.ch/insights/holistiq-konkurs-analyse/
- https://ouch.tcm.ch/insights/oyu-zuerich-analyse/
- https://ouch.tcm.ch/insights/placebo-artikel-akupunktur/
- https://ouch.tcm.ch/insights/punk-wellness-tcm-bars/
- https://ouch.tcm.ch/seoul/k-beauty/
- https://ouch.tcm.ch/seoul/reise/


## Offen (physio.ch — eigene GSC-Property)

Andere Domain: nicht in der Property sc-domain:tcm.ch einreichbar — physio.ch-Property öffnen.
ACHTUNG: Das GSC-Tageskontingent gilt pro Google-Konto, NICHT pro Property.
tcm.ch und physio.ch teilen sich also dieselben Anfragen pro Tag (Stand 13.09.2026 erneut verifiziert:
nach 11 Einreichungen ueber beide Properties kam "Kontingent ueberschritten").

Stand 20.09.2026: Kontingent nach 8 Einreichungen (2 tcm.ch + 6 physio.ch) erschoepft.
Folgende URLs sind live und noch nicht indexiert — naechster Lauf zuerst abarbeiten:

- https://physio.ch/ratgeber/belastung-funktion/
- https://physio.ch/ratgeber/treppensteigen-nach-knie-op/
- https://physio.ch/ratgeber/kruecken-nach-knie-op/
- https://physio.ch/ratgeber/muskelaufbau-nach-knie-op/
- https://physio.ch/ratgeber/rollator-richtig-einstellen/
- https://physio.ch/ratgeber/gehtraining-nach-schlaganfall/


## Geplant (noch nicht live)

Stichprobe am 10.09.2026: 404. Diese URLs gehören NICHT unter "Offen", sonst
verbrennt die 09:00-Aufgabe Tageskontingent auf nicht existierende Seiten.
Beim Deploy nach "Offen" verschieben — und gleichzeitig in KS_LINKS in
src/data/koerpersignale-links.ts eintragen, sonst haben sie dasselbe
"Verweisende Seite: nicht gefunden"-Problem wie die ersten 20 Leaves.

- https://tcm.ch/koerpersignale/knie-knackt-ohne-schmerzen/
- https://tcm.ch/koerpersignale/ohr-knackt-beim-schlucken/
- https://tcm.ch/koerpersignale/trockener-mund-nachts/
- https://tcm.ch/koerpersignale/bitterer-geschmack-morgens/
- https://tcm.ch/koerpersignale/schwere-beine-abends/
- https://tcm.ch/koerpersignale/brennende-fuesse-nachts/
- https://tcm.ch/koerpersignale/ein-fuss-kaelter-als-der-andere/
- https://tcm.ch/koerpersignale/rueckenschmerzen-beim-langen-stehen/
- https://tcm.ch/koerpersignale/druck-im-kopf-ohne-kopfschmerzen/

- https://tcm.ch/wissen/erkaeltung-im-anflug/
- https://tcm.ch/wissen/erkaeltung-grippe-allergie/
- https://tcm.ch/wissen/kopfschmerzen-wetterumschwung/
- https://tcm.ch/wissen/muedigkeit-im-herbst/
- https://tcm.ch/wissen/heizungsluft-trockene-schleimhaeute/
- https://tcm.ch/koerpersignale/trockener-husten/
- https://tcm.ch/koerpersignale/verstopfte-nase-ohne-erkaeltung/

## Erledigt

- https://tcm.ch/standorte/zuerich-bellevue/ — 20.09.2026 (manuell)
- https://tcm.ch/koerpersignale/herzklopfen-nach-dem-essen/ — 17.09.2026 (manuell)
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/crp-erhoeht/ — 17.09.2026 (manuell)
- https://tcm.ch/gesundheitsbibliothek/befunde-werte/leukozyten-erhoeht/ — 17.09.2026 (manuell)
- https://physio.ch/ratgeber/physiotherapie-nach-spitalaustritt/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/nach-op-reha/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/alltag-mobilitaet/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/uebungen-wiederaufbau/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/neurologische-reha/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/alter-pflege-angehoerige/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/physio-verstehen/ — 20.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/nach-hueft-knie-op/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/en/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/en/physiotherapy-at-home/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/ratgeber/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/einzugsgebiet/uster/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/einzugsgebiet/buelach/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/einzugsgebiet/waedenswil/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/einzugsgebiet/winterthur/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/physiotherapie-in-der-naehe/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/leistungen/post-op-rehabilitation/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/ratgeber/verordnung/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/ratgeber/kosten-krankenkasse/ — 20.09.2026 (physio.ch-Property, bereits indexiert)
- https://tcm.ch/haut/couperose/ — 20.09.2026
- https://tcm.ch/haut/pigmentflecken/ — 20.09.2026
- https://tcm.ch/koerpersignale/augenflimmern/ — 20.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/herzstolpern-in-ruhe/ — 20.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/nacken-knackt-beim-drehen/ — 20.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/trockener-husten/ — 20.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/achillessehnenentzuendung/ — 20.09.2026 (404, Seite existiert nicht; GSC-Anfrage abgelehnt)
- https://tcm.ch/beschwerden/kalkschulter/ — 20.09.2026 (404, Seite existiert nicht — nicht eingereicht)
- https://tcm.ch/haut/profhilo/ — 16.09.2026
- https://tcm.ch/wissen/tcm-naturheilpraktiker-schweiz/ — 16.09.2026
- https://tcm.ch/akupunktur-st-gallen-kosten/ — 16.09.2026 (war bereits indexiert)
- https://tcm.ch/standorte/luzern/kosten/ — 16.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/akupunktur/schwangerschaft/ — 16.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/physiotherapie/dry-needling/ — 16.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/physiotherapie/manuelle-therapie/ — 16.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/akupunktur-schlafprobleme/ — 16.09.2026 (war bereits indexiert)
- https://tcm.ch/massage-oerlikon/ — 16.09.2026 (war bereits indexiert)
- https://physio.ch/ratgeber/domizil-oder-praxis/ — 16.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/ratgeber/parkinson-zu-hause/ — 16.09.2026 (physio.ch-Property, bereits indexiert)
- https://physio.ch/ratgeber/physiotherapie-nach-schlaganfall/ — 16.09.2026 (physio.ch-Property, bereits indexiert)

- https://tcm.ch/haut/peeling/ — 15.09.2026
- https://tcm.ch/haut/pigmentflecken/ — 15.09.2026
- https://tcm.ch/haut/polynukleotide/ — 15.09.2026
- https://tcm.ch/haut/rejuran-pdrn/ — 15.09.2026
- https://tcm.ch/haut/skin-booster/ — 15.09.2026
- https://tcm.ch/haut/ultherapy-hifu/ — 15.09.2026
- https://tcm.ch/therapien/hanbang/ — 15.09.2026
- https://tcm.ch/en/knowledge/ — 15.09.2026
- https://tcm.ch/haut/sonnencreme-gesicht/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/haut/unreine-haut/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/haut/vitamin-c-serum/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/asthma/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/pms/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/zaehneknirschen/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/pcos-akupunktur-tcm/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/tcm-stress-burnout/ — 15.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/was-bringt-shiatsu-wirkung-ablauf-kosten/ — 15.09.2026 (war bereits indexiert)

- https://tcm.ch/haut/ampoule/ — 14.09.2026
- https://tcm.ch/haut/fruchtsaeurepeeling/ — 14.09.2026
- https://tcm.ch/haut/gesichtsbehandlung/ — 14.09.2026
- https://tcm.ch/haut/gesichtsyoga/ — 14.09.2026
- https://tcm.ch/haut/hyaluronsaeure/ — 14.09.2026
- https://tcm.ch/haut/korean-skincare/ — 14.09.2026
- https://tcm.ch/haut/microneedling-zuhause/ — 14.09.2026
- https://tcm.ch/haut/mitesser/ — 14.09.2026
- https://tcm.ch/haut/nasolabialfalten/ — 14.09.2026
- https://tcm.ch/haut/glass-skin/ — 14.09.2026 (war bereits indexiert)
- https://tcm.ch/haut/k-beauty/ — 14.09.2026 (war bereits indexiert)
- https://physio.ch/ratgeber/domizil-oder-praxis/ — 14.09.2026 (physio.ch-Property, inzwischen indexiert)
- https://physio.ch/ratgeber/parkinson-zu-hause/ — 14.09.2026 (physio.ch-Property, inzwischen indexiert)
- https://physio.ch/ratgeber/physiotherapie-nach-schlaganfall/ — 14.09.2026 (physio.ch-Property, inzwischen indexiert)

- https://tcm.ch/therapien/gua-sha/gesichts-gua-sha/ — 13.09.2026
- https://tcm.ch/therapien/massage/bindegewebsmassage/ — 13.09.2026
- https://tcm.ch/therapien/massage/triggerpunktmassage/ — 13.09.2026
- https://tcm.ch/haut/aknenarben/ — 13.09.2026
- https://tcm.ch/haut/augenringe/ — 13.09.2026
- https://tcm.ch/haut/azelainsaeure/ — 13.09.2026
- https://tcm.ch/haut/doppelkinn/ — 13.09.2026
- https://tcm.ch/haut/falten-gesicht/ — 13.09.2026
- https://physio.ch/ratgeber/domizil-oder-praxis/ — 13.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/parkinson-zu-hause/ — 13.09.2026 (physio.ch-Property)
- https://physio.ch/ratgeber/physiotherapie-nach-schlaganfall/ — 13.09.2026 (physio.ch-Property)

- https://tcm.ch/koerpersignale/starkes-schwitzen-ohne-sport/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/wadenkraempfe-nachts/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/standorte/zuerich/kosten/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/hallux-valgus/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/isg-blockade/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/rhizarthrose/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/nervenschmerzen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/beschwerden/lymphoedem/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/dry-needling-vs-akupunktur/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/faszien-verklebt-was-hilft/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/akupressurmatte-was-bringt-sie/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/triggerpunkte-verstehen-loesen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/schroepfen-wirkung-flecken/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/burnout-symptome-erkennen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/schmerzen-unterer-ruecken/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/hexenschuss-was-tun/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/was-hilft-gegen-kopfschmerzen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/akupunktur-geburtsvorbereitung-beckenendlage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/standorte/luzern/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/akupunktur-tcm-basel/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/standorte/basel/kosten/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/akupunktur-bei-kopfschmerzen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/wissen/akupunktur-zum-abnehmen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/ohrakupunktur/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/krankenkassen/massage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/krankenkassen/akupunktur/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/krankenkassen/shiatsu/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/massage-zuerich/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/massage-st-gallen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/lymphdrainage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/sportmassage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/medizinische-massage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/fussreflexzonenmassage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/schwangerschaftsmassage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/klassische-massage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/therapien/massage/deep-tissue-massage/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/erster-termin/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/nach-der-behandlung/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/sicherheit-nebenwirkungen/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/kosten-versicherung/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/schroepfen-methoden/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/tut-akupunktur-weh/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/muedigkeit-nach-akupunktur/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/blaue-flecken-nach-akupunktur/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/akupunktur-blutverduenner/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/was-passiert-beim-ersten-termin/ — 13.09.2026 (war bereits indexiert)
- https://tcm.ch/gesundheitsbibliothek/fragen/wann-zuerst-zum-arzt/ — 13.09.2026 (war bereits indexiert)

- https://physio.ch/ — 13.09.2026 (war bereits indexiert)
- https://physio.ch/einzugsgebiet/zuerich-stadt/ — 13.09.2026 (war bereits indexiert)
- https://physio.ch/hausbesuch/ — 13.09.2026 (war bereits indexiert)
- https://physio.ch/einzugsgebiet/ — 13.09.2026 (war bereits indexiert)

- https://tcm.ch/koerpersignale/immer-zur-gleichen-uhrzeit-aufwachen/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/nachtschweiss-ohne-fieber/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/rueckenschmerzen-beim-husten/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/bein-wird-beim-sitzen-taub/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/finger-morgens-steif/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/hand-kribbelt-beim-velofahren/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/schwindel-beim-umdrehen-im-bett/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/herzschlag-im-ohr/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/ — 12.09.2026 (war bereits indexiert)
- https://tcm.ch/koerpersignale/schwindel-beim-aufstehen/ — 12.09.2026
- https://tcm.ch/koerpersignale/finger-schlafen-ein/ — 12.09.2026
- https://tcm.ch/koerpersignale/einzelne-finger-taub/ — 12.09.2026
- https://tcm.ch/koerpersignale/kalte-haende-einseitig/ — 12.09.2026
- https://tcm.ch/koerpersignale/klossgefuehl-im-hals/ — 12.09.2026
- https://tcm.ch/koerpersignale/staendiger-raeusperzwang/ — 12.09.2026
- https://tcm.ch/koerpersignale/zungenbrennen/ — 12.09.2026
- https://tcm.ch/koerpersignale/hitzegefuehl-ohne-fieber/ — 12.09.2026
- https://tcm.ch/beschwerden/rotatorenmanschette/ — 10.09.2026 (manuell)
- https://tcm.ch/beschwerden/wadenschmerzen/ — 10.09.2026 (manuell)
- https://tcm.ch/beschwerden/sprunggelenkschmerzen/ — 10.09.2026 (manuell)
- https://tcm.ch/beschwerden/schwere-beine/ — 10.09.2026 (manuell)
- https://tcm.ch/koerpersignale/augenlid-zuckt/ — 10.09.2026
- https://tcm.ch/koerpersignale/ohr-einseitig-verstopft/ — 10.09.2026
- https://tcm.ch/haut/microneedling/ — 02.09.2026
- https://tcm.ch/haut/retinol/ — 02.09.2026
- https://tcm.ch/haut/niacinamid/ — 02.09.2026
- https://tcm.ch/haut/salicylsaeure/ — 02.09.2026
- https://tcm.ch/haut/hydrafacial/ — 02.09.2026
- https://tcm.ch/haut/centella/ — 02.09.2026
- https://tcm.ch/haut/melasma/ — 02.09.2026
- https://tcm.ch/haut/profhilo/ — 02.09.2026
- https://tcm.ch/haut/couperose/ — 02.09.2026
