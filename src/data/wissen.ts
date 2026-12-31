// Single source of truth for migrated Wissen articles (Astro static pages).
// Phase 4: 3 genuine standalone articles. 34 city-variant doorway articles are 410'd
// (functions/wissen/[[path]].js + public/wissen-kill.js), NOT migrated.
// Schema: MedicalWebPage + Person(author) + FAQPage + BreadcrumbList + reviewedBy + lastReviewed.
import { wissenAkupunkturBei } from './wissen-akupunktur-bei';
import { wissenHerbst } from './wissen-herbst';
import { wissenKraeuter } from './wissen-kraeuter';
import { wissenEntscheidungen } from './wissen-entscheidungen';
import { wissenArtikel24 } from './wissen-artikel-2026-10-24';
import { wissenArtikel25 } from './wissen-artikel-2026-10-25';
import { wissenTrauma } from './wissen-trauma-2026-10-27';

export interface WissenFaq { q: string; a: string }
export interface WissenRelated { href: string; label: string; cat: string }
export interface WissenAuthor { name: string; role: string; bio: string }
export interface Wissen { slug: string; title: string; metaDesc: string; region?: string; excerpt?: string; category: string; h1: string; lead: string; readingTime: string; ctaTitle?: string; ctaText?: string; ctaLabel?: string; ctaHref?: string; author: WissenAuthor; reviewerName?: string; datePublished: string; dateModified: string; lastReviewed?: string; bodyHtml: string; faqs: WissenFaq[]; related: WissenRelated[];
  /** Seiten zu sensiblen Themen (Trauma-Cluster 27.10.2026): 'orientierung' = keine Kontakt-Karte und kein Formular;
   *  'kontakt' = nur sachliche Kontakt-Karte ohne Praxisfinder und ohne Formular. Beide: neutraler WhatsApp-Text,
   *  kein Themenpfad im CTA-Tracking, keine Referrer-Weitergabe. Ohne Feld: Verhalten unverändert. */
  sensibel?: 'orientierung' | 'kontakt'; }
const wissenBase: Wissen[] = [
  {
    "slug": "wie-lange-bleiben-akupunkturnadeln-drin",
    "title": "Wie lange bleiben Akupunkturnadeln drin? 20 bis 30 Minuten",
    "metaDesc": "Akupunkturnadeln bleiben meist 20 bis 30 Minuten in der Haut, bei der ersten Sitzung oft kürzer. Was die Liegedauer beeinflusst und wann weniger sinnvoll ist.",
    "region": "Schweizweit",
    "excerpt": "Wie lange Akupunkturnadeln liegen bleiben, wovon die Dauer abhängt und was Dauernadeln davon unterscheidet.",
    "category": "Akupunktur",
    "h1": "Wie lange bleiben Akupunkturnadeln drin?",
    "lead": "Die kurze Antwort: In einer normalen Sitzung bleiben die Nadeln 20 bis 30 Minuten liegen. Warum genau diese Zeitspanne, wovon sie abhängt und was es mit Dauernadeln auf sich hat, liest du hier.",
    "readingTime": "8 Min.",
    "ctaTitle": "Fragen zur Akupunktur? Wir beraten dich ehrlich.",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-12",
    "dateModified": "2026-08-12",
    "lastReviewed": "2026-08-12",
    "bodyHtml": "<p>Akupunkturnadeln bleiben in der Regel 20 bis 30 Minuten in der Haut. Bei der ersten Behandlung, bei Kindern oder bei sehr empfindlichen Menschen oft kürzer, etwa 10 bis 15 Minuten. Dauernadeln sind ein Sonderfall: Diese winzigen Nadeln bleiben mehrere Tage im Ohr und werden dafür speziell fixiert.</p>\n<h2>Warum gerade 20 bis 30 Minuten?</h2>\n<p>Diese Zeitspanne hat sich in der Praxis über Jahrzehnte etabliert und wird auch in den meisten klinischen Studien so verwendet. In der grossen Auswertung von Einzeldaten von Vickers und Kollegen (<a href=\"https://pubmed.ncbi.nlm.nih.gov/29198932/\" target=\"_blank\" rel=\"noopener\">Vickers et al., 2018</a>), die Daten von über 20'000 Patientinnen und Patienten mit chronischen Schmerzen auswertete, lag die Liegedauer in den untersuchten Studien typischerweise in diesem Bereich.</p>\n<p>Ehrlich gesagt: Eine exakte optimale Minutenzahl ist wissenschaftlich nicht belegt. Es gibt keine hochwertige Studie, die zeigt, dass 25 Minuten besser wirken als 20 oder 30. Was sich aber zeigt: Sehr kurze Liegezeiten unter 10 Minuten werden in der Praxis selten eingesetzt, und Liegezeiten über 40 Minuten bringen nach klinischer Erfahrung keinen Zusatznutzen, erhöhen aber das Risiko für Kreislaufreaktionen, wenn du lange still liegst. Die 20 bis 30 Minuten sind also ein Erfahrungswert mit breiter Studienbasis, kein Naturgesetz. Deine Therapeutin passt die Dauer an dich an.</p>\n<div class=\"wa-callout\"><div class=\"wa-callout-label\">Gut zu wissen</div><p>Bei uns dauert eine Sitzung insgesamt 45 bis 60 Minuten. Darin enthalten: Gespräch, Puls- und Zungendiagnostik, das Setzen der Nadeln, die Ruhephase mit liegenden Nadeln und das Entfernen.</p></div>\n<h2>Was während der Liegezeit passiert</h2>\n<p>Nach dem Einstich entsteht an der Einstichstelle oft ein dumpfes Ziehen, ein Wärmegefühl oder ein leichtes Schweregefühl. Das ist kein Schmerz, sondern für viele ein Zeichen, dass der Punkt gut getroffen ist.</p>\n<p>Danach liegst du ruhig, meist bei gedimmtem Licht auf einer warmen Liege. Viele Menschen entspannen in dieser Phase stark, manche schlafen ein. Das ist völlig in Ordnung und sogar erwünscht. Die Nadeln arbeiten nicht mehr, wenn du wach bleibst.</p>\n<p>Je nach Behandlung stimuliert die Therapeutin die Nadeln zwischendurch manuell nach, dreht sie leicht oder hebt und senkt sie minimal. Bei der <a href=\"/wissen/elektroakupunktur-wirkung/\">Elektroakupunktur</a> übernimmt ein schwacher Reizstrom diese Stimulation über die gesamte Liegezeit.</p>\n<h2>Diese Faktoren beeinflussen die Dauer</h2>\n<p><strong>Deine Konstitution.</strong> Bist du eher erschöpft, geschwächt oder kreislauflabil, wählt die Therapeutin kürzere Liegezeiten und weniger Nadeln. Ein robuster Körper verträgt eine längere und intensivere Stimulation.</p>\n<p><strong>Die Beschwerde.</strong> Akute Beschwerden werden oft kürzer und häufiger behandelt, chronische Beschwerden eher mit voller Liegezeit. Bei Schmerzpatienten sind 25 bis 30 Minuten üblich, bei rein entspannenden Behandlungen reicht manchmal weniger.</p>\n<p><strong>Erstbehandlung.</strong> Beim ersten Termin weiss niemand, wie dein Körper reagiert. Deshalb starten seriöse Praxen bewusst vorsichtig: weniger Nadeln, 10 bis 20 Minuten Liegezeit. Reagierst du gut, wird bei den Folgeterminen gesteigert.</p>\n<p><strong>Alter.</strong> Kinder und ältere Menschen werden kürzer behandelt. Bei Kindern reichen oft wenige Minuten, oder es kommen ganz andere Techniken zum Einsatz, etwa Laserakupunktur ohne Nadeln. Mehr zum <a href=\"/akupunktur-kinder/\">Ablauf der Akupunktur bei Kindern</a>.</p>\n<p><strong>Die Technik.</strong> Körperakupunktur, Ohrakupunktur, Schädelakupunktur und Elektroakupunktur haben unterschiedliche übliche Liegezeiten. Bei der Ohrakupunktur mit Dauernadeln verlässt du die Praxis sogar mit liegenden Nadeln, dazu gleich mehr.</p>\n<div class=\"wa-pullquote\">Länger liegen lassen heisst nicht besser wirken. Die Dosis macht die Behandlung, nicht die Stoppuhr.</div>\n<h2>Wann werden Nadeln früher entfernt?</h2>\n<p>Früher entfernt werden Nadeln, wenn dir während der Behandlung flau oder schwindlig wird, wenn ein Punkt unangenehm bleibt statt nachzulassen oder wenn dein Kreislauf empfindlich reagiert. Sag das jederzeit, dafür ist die Therapeutin da. Wichtig auch umgekehrt: Lass Nadeln nie auf eigene Faust länger stecken, als besprochen wurde. Die Liegezeit legt die Fachperson fest, nicht die Uhr im Wartezimmer.</p>\n<h2>Ist länger besser? Nein.</h2>\n<p>Ein verbreiteter Irrtum: Wer die Nadeln länger drin lässt, bekommt mehr Wirkung. Dafür gibt es keine Belege. Die Behandlungsintensität ergibt sich aus Punktauswahl, Nadelanzahl, Stichtiefe, Stimulation und Frequenz der Sitzungen, nicht primär aus der Liegezeit.</p>\n<p>Im Gegenteil kann zu viel Stimulation unangenehm werden. Typische Zeichen einer Überstimulation sind Schwindel, Müdigkeit über Stunden oder eine vorübergehende Verstärkung der Beschwerden. Alles harmlos, aber vermeidbar. Deshalb gilt: lieber sauber dosiert als heldenhaft lang.</p>\n<p>Zur Sicherheit generell: <a href=\"/therapien/akupunktur/\">Akupunktur bei TCM.ch</a> durch ausgebildete Fachpersonen ist sehr sicher. Zwei grosse prospektive Untersuchungen im British Medical Journal (MacPherson et al. 2001 mit über 34'000 Behandlungen, White et al. 2001 mit über 32'000 Konsultationen) fanden keine schwerwiegenden Zwischenfälle. Häufigste Nebenwirkungen: kleine Blutergüsse, kurzer Schwindel, leichte Müdigkeit nach der Sitzung.</p>\n<h2>Sonderfall Dauernadeln: Tage statt Minuten</h2>\n<p>Dauernadeln sind winzige, sterile Nadeln von ein bis zwei Millimetern Länge, die mit einem hautfarbenen Pflaster fixiert werden, fast immer im Ohr. Sie bleiben drei bis sieben Tage in der Haut und geben über diese Zeit einen kontinuierlichen leichten Reiz ab.</p>\n<p>Eingesetzt werden sie vor allem, wenn ein Dauerreiz sinnvoll ist: bei Raucherentwöhnung, zur Unterstützung beim Abnehmen, bei Stress und innerer Unruhe oder ergänzend zur Schmerzbehandlung zwischen den Sitzungen.</p>\n<p>Wichtig zur Abgrenzung: Dauernadeln ersetzen keine normale Akupunktursitzung. Sie verlängern deren Reiz in den Alltag hinein. Duschen ist mit Dauernadeln möglich, Schwimmbad und Sauna solltest du meiden. Planst du eine Blutspende, nenne dem Blutspendedienst auch Dauernadeln; welche Wartefrist Blutspende SRK Schweiz nach Akupunktur nennt, erklärt <a href=\"/gesundheitsbibliothek/fragen/blutspenden-nach-akupunktur/\">Blutspenden nach Akupunktur</a>. Spätestens nach sieben Tagen müssen sie raus, sonst steigt das Infektionsrisiko. Alles Weitere, inklusive der Frage, ob du sie selber entfernen darfst, findest du im ausführlichen Artikel zu <a href=\"/wissen/dauernadeln-akupunktur/\">Dauernadeln</a>.</p>\n<h2>Wann du dich melden solltest</h2>\n<p>Akupunktur ist sicher, aber nicht jede Situation gehört in die TCM-Praxis. Geh zur Ärztin oder in den Notfall bei plötzlichen starken Schmerzen, Lähmungserscheinungen, Taubheitsgefühlen, Fieber mit unklarer Ursache, Brustschmerzen oder Atemnot. Und falls eine Einstichstelle nach der Behandlung stark anschwillt, pocht oder sich entzündet, lass das ärztlich anschauen. Das ist selten, gehört aber abgeklärt.</p>\n<h2>Das erwartet dich bei uns</h2>\n<p>Bei TCM.ch besprechen wir vor jeder Behandlung, was wir machen und warum. Du erfährst, wie viele Nadeln gesetzt werden, wie lange sie liegen bleiben und was du danach beachten solltest. Wenn Akupunktur für deine Beschwerde nicht das richtige Mittel ist, sagen wir dir das auch.</p>",
    "faqs": [
      {
        "q": "Wie lange bleiben Akupunkturnadeln normalerweise drin?",
        "a": "In einer üblichen Sitzung bleiben die Nadeln 20 bis 30 Minuten liegen. Bei der ersten Behandlung, bei Kindern oder empfindlichen Personen oft nur 10 bis 15 Minuten. Die Therapeutin passt die Dauer an deine Konstitution und deine Beschwerde an."
      },
      {
        "q": "Wirkt Akupunktur besser, wenn die Nadeln länger drin bleiben?",
        "a": "Nein. Es gibt keine Belege, dass längere Liegezeiten mehr bringen. Entscheidend sind Punktauswahl, Nadelanzahl, Stimulation und die Zahl der Sitzungen. Zu lange oder zu intensive Behandlungen können sogar zu Schwindel oder Müdigkeit führen."
      },
      {
        "q": "Was passiert, wenn Nadeln zu lange drin bleiben?",
        "a": "Bei normalen Akupunkturnadeln passiert in der Praxis nichts, da die Therapeutin sie entfernt. Dauernadeln im Ohr sollten spätestens nach sieben Tagen raus, sonst steigt das Risiko für Hautreizungen und Infektionen an der Einstichstelle."
      },
      {
        "q": "Darf ich mich mit den Nadeln bewegen?",
        "a": "Du solltest während der Liegezeit ruhig liegen bleiben. Kleine Bewegungen sind kein Problem, starke Bewegungen können unangenehm ziehen oder eine Nadel verschieben. Wenn etwas drückt oder schmerzt, melde dich sofort, die Therapeutin korrigiert die Nadel."
      },
      {
        "q": "Wie lange dauert eine ganze Akupunktursitzung?",
        "a": "Rechne mit 45 bis 60 Minuten. Darin enthalten sind das Gespräch, die Diagnostik über Puls und Zunge, das Setzen der Nadeln, die Ruhephase von 20 bis 30 Minuten und das Entfernen der Nadeln am Schluss."
      }
    ],
    "related": [
      {
        "href": "/gesundheitsbibliothek/fragen/tut-akupunktur-weh/",
        "label": "Tut Akupunktur weh?",
        "cat": "Frage"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/dauernadeln-akupunktur/",
        "label": "Akupunktur mit Dauernadeln",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/elektroakupunktur-wirkung/",
        "label": "Elektroakupunktur: Wirkung",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "akupunktur-schlafprobleme",
    "title": "Akupunktur bei Schlafstörungen: Studien, Ablauf & Grenzen",
    "metaDesc": "Akupunktur bei Schlafstörungen: Was sie bei Ein-, Durchschlafproblemen und Früherwachen realistisch leisten kann, was Cochrane und neuere Studien sagen, wann du zuerst ärztlich abklären solltest.",
    "region": "Schweizweit",
    "excerpt": "Was Akupunktur bei Schlafproblemen realistisch bringt, was die Studien sagen und wo die Grenzen liegen.",
    "category": "Beschwerden verstehen",
    "h1": "Akupunktur bei Schlafstörungen: Was realistisch ist",
    "lead": "Du liegst wach und fragst dich, ob Akupunktur bei Schlafstörungen hilft. Hier steht ehrlich, was sie bei Einschlaf-, Durchschlafproblemen und Früherwachen kann, was sie nicht kann und wann du zuerst ärztlich abklären solltest.",
    "readingTime": "9 Min.",
    "ctaTitle": "Termin bei Schlafproblemen anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-12",
    "dateModified": "2026-10-13",
    "lastReviewed": "2026-08-12",
    "bodyHtml": "<h2>Einschlafen, Durchschlafen, Früherwachen: die drei Muster unterscheiden</h2>\n<p>Wenn du schlecht schläfst, ist die erste wichtige Frage nicht, ob Akupunktur hilft, sondern welches Muster du überhaupt hast. Denn \"schlecht schlafen\" meint drei sehr unterschiedliche Dinge, und die Behandlung setzt bei jedem anders an.</p>\n<p>Das <strong>Einschlafproblem</strong> ist der Klassiker: Du liegst wach, der Kopf läuft, die Gedanken drehen sich um den nächsten Tag oder um das, was heute nicht rund lief. Der Körper kommt nicht runter. Hier steckt sehr oft eine erhöhte Anspannung oder Übererregung dahinter, ein Nervensystem, das abends nicht in den Ruhemodus schaltet. Das ist genau die Baustelle, an der eine Behandlung ansetzen kann, die auf das Senken von Anspannung zielt.</p>\n<p>Das <strong>Durchschlafproblem</strong> sieht anders aus: Du schläfst schnell ein, wachst aber mitten in der Nacht auf, oft mehrfach, und findest schwer zurück. Manchmal steckt Stress dahinter, manchmal aber auch etwas Körperliches: Schmerzen, die dich wecken, Hitzewallungen in den Wechseljahren, ein voller Blasendruck, nächtliches Zähneknirschen. Bevor man hier am Schlaf selbst arbeitet, lohnt sich der Blick auf den konkreten Weckreiz.</p>\n<p>Das <strong>Früherwachen</strong> ist das dritte Muster: Du wachst um vier oder fünf Uhr auf, viel zu früh, und schläfst nicht mehr ein. Das ist das Muster, bei dem man besonders aufmerksam sein sollte, denn regelmässiges Früherwachen mit Grübeln ist auch ein möglicher Hinweis auf eine depressive Verstimmung. Dazu weiter unten mehr.</p>\n<p>Warum ist diese Unterscheidung für die Behandlung wichtig? Weil sie bestimmt, wo man überhaupt hinschaut. Ein Einschlafproblem aus Anspannung behandelt man anders als ein Durchschlafproblem, das an nächtlichen Schmerzen hängt. Wer nur \"Akupunktur gegen Schlafstörung\" bucht, ohne dieses Muster zu klären, verschenkt den halben Nutzen.</p>\n<p>Oft ist es auch keine reine Sache. Viele Menschen haben eine Mischung: Sie brauchen abends lange, um einzuschlafen, und wachen dann zusätzlich in der Nacht auf. Auch das ist eine wichtige Information, weil es zeigt, wie durchgehend die Anspannung ist. Genauso hilfreich ist die Frage, seit wann das Problem besteht. Ein Schlafthema, das erst seit ein paar Wochen nach einem konkreten Auslöser da ist, wird anders eingeschätzt als eines, das dich seit Jahren begleitet. In einem seriösen Erstgespräch geht es deshalb zuerst darum, dein Muster genau zu verstehen. Bring ruhig ein paar Notizen mit, wann du wach wirst und wie du dich morgens fühlst, das hilft mehr als jede pauschale Beschreibung. Mehr Hintergrund findest du auf unserer Seite zu <a href=\"/beschwerden/schlafprobleme/\">Schlafproblemen</a>.</p>\n\n<h2>Was Akupunktur bei Schlafproblemen leisten kann, und was nicht</h2>\n<p>Sei hier ehrlich mit dir: <a href=\"/therapien/akupunktur/\">Akupunktur</a> ist kein Schalter, den man umlegt und dann schläft man. Wer dir das verspricht, übertreibt. Was Akupunktur realistisch tun kann, ist etwas Bescheideneres, aber durchaus Nützliches: Sie kann helfen, die körperliche Anspannung und die Übererregung des Nervensystems zu senken. Viele Menschen berichten, dass sie während und nach den Sitzungen ruhiger werden, leichter abschalten und weniger aufgekratzt ins Bett gehen. Genau dieses Herunterfahren ist bei einem Grossteil der Einschlafprobleme der entscheidende Punkt.</p>\n<p>Was Akupunktur nicht leisten kann: Sie behebt keine Ursache, die woanders liegt. Und genau hier wird es wichtig. Schlaf hängt sehr oft an etwas anderem. An Dauerstress im Job oder in der Beziehung. An chronischen Schmerzen, die nachts stärker spürbar werden. An hormonellen Schwankungen im Zyklus oder in den Wechseljahren. An zu viel Koffein, zu viel Bildschirm, zu wenig Struktur im Tag. Wenn einer dieser Faktoren der eigentliche Motor deiner Schlaflosigkeit ist, dann behandelt man vernünftigerweise zuerst diesen Motor, nicht den Schlaf isoliert.</p>\n<p>Das heisst konkret: Ein guter Therapeut fragt dich nicht nur nach dem Schlaf, sondern nach dem ganzen Umfeld. Wenn dein Schlafproblem an starken Regelschmerzen hängt, arbeitet man am Schmerz. Wenn es an einer belastenden Lebensphase hängt, ist die realistische Erwartung, dass Akupunktur die Anspannung dämpft, während sich an der Lebenssituation selbst nur du und dein Umfeld etwas ändern könnt. Akupunktur ist in diesem Bild ein möglicher Baustein, der dir hilft, wieder in einen ruhigeren Zustand zu kommen, kein Ersatz für die Lösung der Grundursache.</p>\n<p>Ein realistischer Massstab ist deshalb nicht die perfekte Nacht, sondern die Richtung. Schläfst du im Schnitt etwas schneller ein? Sind die Nächte insgesamt ruhiger, auch wenn nicht jede perfekt ist? Fühlst du dich tagsüber weniger getrieben? Das sind die Zeichen, an denen sich ablesen lässt, ob die Behandlung für dich etwas bringt. Wer dagegen erwartet, ab der ersten Sitzung durchzuschlafen, wird fast zwangsläufig enttäuscht, und das nicht, weil nichts passiert, sondern weil die Erwartung falsch gesetzt war.</p>\n\n<h2>Wann du zuerst ärztlich abklären solltest</h2>\n<p>Nicht jede Schlafstörung ist eine Frage von Anspannung. Lautes Schnarchen mit Atemaussetzern, extreme Tagesmüdigkeit oder Einschlafen am Steuer sprechen für eine <a href=\"/beschwerden/schlafapnoe/\">Schlafapnoe</a>, die im <a href=\"/gesundheitsbibliothek/untersuchungen/schlaflabor/\">Schlaflabor</a> abgeklärt wird und bei der Akupunktur nichts ausrichtet. Regelmässiges Früherwachen mit Grübeln, Antriebslosigkeit und Interessenverlust kann eine Depression anzeigen; ein unstillbarer Bewegungsdrang in den Beinen am Abend ein Restless-Legs-Syndrom. In diesen Fällen gehört die Abklärung an den Anfang, nicht ans Ende. Erst wenn das geklärt ist, ist Akupunktur ein sinnvoller Baustein.</p><p>Hängen die schlechten Nächte oder Albträume mit einem belastenden Erlebnis zusammen, gehört das ebenfalls zuerst in fachliche Abklärung; Studien zu allgemeinen Schlafstörungen lassen sich darauf nicht übertragen. Mehr dazu unter <a href=\"/wissen/schlafprobleme-nach-trauma/\">Schlafprobleme nach einem Trauma</a>.</p>\n<h2>Die Studienlage, ehrlich eingeordnet</h2>\n<p>Was sagt die Forschung? Kurz gefasst: Die Evidenz ist gemischt, und niemand sollte dir hier mehr versprechen, als die Studien hergeben.</p>\n<p>Eine systematische Übersichtsarbeit von 2009 kam zum vorsichtig positiven Schluss, dass Akupunktur bei Schlaflosigkeit wirksam sein dürfte. Der wichtige Zusatz dabei: Die methodische Qualität der ausgewerteten Studien war nur mässig, was die Aussagekraft begrenzt (Cao et al., <a href=\"https://pubmed.ncbi.nlm.nih.gov/19922248/\" target=\"_blank\" rel=\"noopener\">PMID 19922248</a>).</p>\n<p>Eine Cochrane-Übersicht von 2012, also eine der methodisch strengsten Formen der Auswertung, kam zu einem noch zurückhaltenderen Ergebnis: Die vorhandene Evidenz reicht wegen schwacher Studienqualität nicht aus, um Akupunktur bei Schlaflosigkeit klar zu empfehlen oder klar abzulehnen (Cheuk et al., <a href=\"https://pubmed.ncbi.nlm.nih.gov/22972087/\" target=\"_blank\" rel=\"noopener\">PMID 22972087</a>).</p>\n<p>Neuere Meta-Analysen, die vor allem Studien aus China zusammenfassen, kommen zu positiveren Zahlen für Schlafqualität und Einschlafdauer. Sie teilen aber die alte Schwäche: Gegenüber Scheinakupunktur wird der Vorteil klein, und die Sicherheit der Evidenz wird meist als niedrig bis sehr niedrig eingestuft. An der Gesamteinschätzung hat sich deshalb nichts Grundsätzliches geändert.</p>\n<p>Was folgt daraus? Die ehrliche Zusammenfassung ist: gemischte Evidenz. Es gibt Hinweise, dass Akupunktur bei Schlafproblemen etwas bewirken kann, aber die Studienlage ist nicht stark genug, um sie als gesicherte Standardbehandlung zu bezeichnen. Realistisch ist Akupunktur damit ein <strong>möglicher Baustein</strong>, den man ausprobieren kann, besonders wenn Anspannung eine Rolle spielt oder wenn du Schlafmittel meiden möchtest. Sie ist aber kein Wundermittel, und ein seriöser Anbieter wird dir das auch so sagen.</p>\n\n<h2>Ablauf und wie viele Sitzungen realistisch sind</h2><p><strong>Woran würdest du merken, dass du besser schläfst?</strong> Notiere vor dem ersten Gespräch ein paar Nächte lang, wie lange du ungefähr zum Einschlafen brauchst, wie oft du wach wirst und wie ausgeruht du dich morgens fühlst. Wähle den Punkt, der dich im Alltag am meisten belastet. Vereinbart im Gespräch, wann ihr gemeinsam Bilanz zieht und ob sich weitere Termine für dich lohnen.</p>\n<p>Am Anfang steht ein ausführliches Erstgespräch mit Anamnese. Dabei geht es um dein Schlafmuster, um deinen Tagesablauf, um Stress, Schmerzen, Medikamente und um alles, was den Schlaf beeinflussen könnte. Erst danach entsteht ein Behandlungsplan, der zu deiner Situation passt, und nicht ein Schema, das jeder bekommt.</p>\n<p>Die Behandlung läuft dann meist <strong>wöchentlich über etwa 6 bis 10 Sitzungen</strong>. Das ist kein Zufallswert, sondern die Grössenordnung, in der sich bei Schlafthemen typischerweise beurteilen lässt, ob etwas passiert. Erste Veränderungen zeigen sich bei vielen Menschen nach etwa <strong>3 bis 4 Terminen</strong>: Das Einschlafen fällt leichter, die Nächte werden ruhiger, oder du wachst morgens etwas erholter auf. Das sind oft kleine Schritte, keine über Nacht eintretende Wende.</p>\n<p>Und hier ein Punkt, auf den du bestehen solltest: Wenn sich nach vier Sitzungen überhaupt nichts bewegt, dann sollte dir das auch ehrlich gesagt werden. Dann bringt es wenig, einfach immer weiter Termine zu buchen. Ein guter Therapeut spricht das offen an, prüft, ob das Muster oder die Ursache neu eingeschätzt werden muss, oder rät dir gegebenenfalls zu einem anderen Weg. Dauerbehandlung ohne Wirkung ist kein Behandlungsplan, sondern eine Kostenfalle.</p>\n\n<h2>Kombination mit chinesischer Kräutertherapie</h2>\n<p>Bei manchen Menschen wird Akupunktur mit <a href=\"/therapien/kraeutertherapie/\">chinesischer Kräutertherapie</a> kombiniert. Der Gedanke dahinter ist, über den Tag hinweg auf die Anspannung einzuwirken, nicht nur während der Sitzung. Wichtig ist dabei zweierlei: Eine solche Kombination wird individuell zusammengestellt, es gibt kein Standardrezept für \"besseren Schlaf\". Und sie muss auf deine bestehenden Medikamente abgestimmt sein, denn pflanzliche Präparate können mit Arzneimitteln wechselwirken. Wenn du regelmässig Medikamente nimmst, gehört das offen auf den Tisch, bevor irgendetwas verordnet wird. Die Kräutertherapie ist eine Option, kein Muss, und ob sie in deinem Fall sinnvoll ist, klärt sich im Gespräch.</p>\n\n<h2>Schlafhygiene als Basis, ohne die weniger geht</h2>\n<p>Es gibt keinen bequemen Weg um diesen Punkt herum: Ohne solide Grundlagen bringt jede Behandlung weniger. Schlafhygiene klingt langweilig, ist aber das Fundament, auf dem alles andere aufbaut. Wenn dieses Fundament fehlt, arbeitet die Akupunktur gegen einen Gegenwind, den du selbst erzeugst.</p>\n<p>Die wirksamsten Basics sind unspektakulär:</p>\n<ul>\n<li><strong>Feste Aufstehzeit</strong>, jeden Tag, auch am Wochenende. Das stabilisiert deinen Rhythmus stärker als eine feste Zubettgehzeit.</li>\n<li><strong>Bildschirm und Koffein am Abend reduzieren.</strong> Koffein wirkt viele Stunden nach, und helles Bildschirmlicht am späten Abend hält den Kopf wach.</li>\n<li><strong>Das Bett nur zum Schlafen</strong> nutzen, nicht zum Arbeiten, Scrollen oder Fernsehen. So lernt dein Körper, das Bett wieder mit Schlaf zu verknüpfen statt mit Wachsein.</li>\n</ul>\n<p>Diese Punkte sind kein Ersatz für eine Behandlung, aber ihre Voraussetzung. Wer sie ignoriert und stattdessen nur auf die Nadel setzt, macht es sich und der Behandlung unnötig schwer. Am meisten bringt es, wenn du zwei oder drei dieser Punkte konsequent umsetzt, statt alle halbherzig. Die feste Aufstehzeit ist dabei fast immer der beste erste Schritt, weil sie deinen Rhythmus stabilisiert und die übrigen Gewohnheiten leichter nachziehen lässt.</p>\n\n<div class=\"wa-callout\"><div class=\"wa-callout-label\">Bitte ärztlich abklären</div><p>Zwei Dinge gehören zuerst zum Arzt und nicht auf die Akupunkturliege. Erstens der Verdacht auf eine Schlafapnoe: lautes Schnarchen, beobachtete Atemaussetzer in der Nacht und starke Tagesmüdigkeit, obwohl du eigentlich \"genug\" geschlafen hast. Zweitens Hinweise auf eine Depression: anhaltend gedrückte Stimmung, Antriebslosigkeit und Früherwachen mit Grübeln. Beides sind ernstzunehmende medizinische Themen, die eine ärztliche Abklärung brauchen. Akupunktur kann bestenfalls begleiten, aber sie ersetzt in diesen Fällen keine Diagnose und keine notwendige Behandlung.</p></div>\n\n<h2>Kosten und Krankenkasse</h2>\n<p>Akupunktur bei einem anerkannten Therapeuten läuft in der Schweiz über die <strong>Zusatzversicherung</strong> für Komplementärmedizin, nicht über die Grundversicherung. Bei EMR- oder ASCA-registrierten Therapeut:innen beteiligen sich viele Zusatzversicherungen an den Kosten; <strong>wie viel, mit welchem Jahresmaximum</strong> und ob Schlafstörungen als Indikation gedeckt sind, hängt von deiner Police ab. Ärztliche Akupunktur durch Fachärzt:innen mit komplementärmedizinischer Weiterbildung läuft dagegen über die Grundversicherung; die Unterschiede erklärt die Seite <a href=\"/krankenkassen/akupunktur/\">Akupunktur und Krankenkasse</a>. Damit du keine böse Überraschung erlebst, prüfen wir deine Deckung vorab kostenlos, bevor die erste Sitzung stattfindet.</p>",
    "faqs": [
      {
        "q": "Hilft Akupunktur wirklich beim Schlafen?",
        "a": "Die Studienlage ist gemischt. Einzelne Übersichtsarbeiten sehen Verbesserungen der Schlafqualität, eine Cochrane-Übersicht von 2012 kam aber zum Schluss, dass die Evidenz für ein klares Urteil nicht ausreicht. Realistisch ist Akupunktur ein möglicher Baustein neben der Schlafhygiene, kein garantierter Schalter."
      },
      {
        "q": "Wie viele Sitzungen brauche ich?",
        "a": "Meist behandeln wir wöchentlich über sechs bis zehn Sitzungen. Erste Veränderungen zeigen sich oft nach drei bis vier Terminen, etwa leichteres Einschlafen oder ruhigere Nächte. Passiert nach vier Sitzungen gar nichts, sagen wir dir ehrlich, dass es bei dir wahrscheinlich wenig bringt."
      },
      {
        "q": "Kann ich Schlafmittel gleichzeitig nehmen?",
        "a": "Ja. Akupunktur ersetzt deine Medikation nicht und du sollst nichts eigenmächtig absetzen. Das Ziel ist eher, dass du mit der Zeit weniger brauchst. Änderungen an Schlafmitteln besprichst du immer mit der Ärztin oder dem Arzt, die sie verordnet haben."
      },
      {
        "q": "Was bringt Akupunktur ohne Schlafhygiene?",
        "a": "Deutlich weniger. Feste Aufstehzeit, Bildschirm und Koffein am Abend reduzieren, das Bett nur zum Schlafen nutzen: Diese Grundlagen bleiben die Basis, mit oder ohne Nadeln. Wir schauen sie im Erstgespräch gemeinsam an, bevor wir behandeln."
      },
      {
        "q": "Übernimmt die Krankenkasse das?",
        "a": "Akupunktur bei EMR- oder ASCA-registrierten Therapeut:innen läuft über die Zusatzversicherung für Komplementärmedizin, nicht über die Grundversicherung. Anteil und Jahresmaximum stehen in deiner Police; deine Deckung prüfen wir kostenlos vor dem ersten Termin."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/schlafprobleme/",
        "label": "Schlafprobleme",
        "cat": "Beschwerde"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/kraeutertherapie/",
        "label": "Chinesische Kräutertherapie",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/tcm-stress-burnout/",
        "label": "TCM bei Stress und Burnout",
        "cat": "Artikel"
      },
      {
        "href": "/beschwerden/schlafapnoe/",
        "label": "Schlafapnoe",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/chinesische-kraeuter-bei-schlafstoerungen/",
        "label": "Chinesische Kräuter bei Schlafstörungen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/akupunktur-oder-kraeutertherapie/",
        "label": "Akupunktur oder Kräutertherapie",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-stress-burnout",
    "title": "Stress & Burnout: Was Akupunktur realistisch bringt",
    "metaDesc": "Wo TCM bei Stress, Erschöpfung und Burnout ansetzt, was Akupunktur und Tuina beitragen, was die Studien sagen und wann professionelle Hilfe nötig ist.",
    "region": "Schweizweit",
    "excerpt": "Wo TCM bei Stress, Erschöpfung und Burnout ansetzt, und wo klar die Grenzen liegen.",
    "category": "Beschwerden verstehen",
    "h1": "Stress, Erschöpfung, Burnout: Wo TCM ansetzt",
    "lead": "Stress, Erschöpfung und Burnout sind nicht dasselbe. Hier steht, wo TCM ehrlich etwas beitragen kann, und wo du professionelle Hilfe brauchst.",
    "readingTime": "9 Min.",
    "ctaTitle": "Termin bei Stress und Erschöpfung anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-12",
    "dateModified": "2026-08-12",
    "lastReviewed": "2026-08-12",
    "bodyHtml": "<h2>Stress, Erschoepfung, Burnout: Wo liegt der Unterschied?</h2>\n<p>Die drei Begriffe werden im Alltag oft durcheinandergeworfen, aber sie meinen nicht dasselbe. Wer genau hinschaut, merkt schnell: Es geht um verschiedene Stufen und darum, wie ernst die Lage jeweils ist.</p>\n<p><strong>Stress</strong> ist zunaechst eine normale koerperliche Reaktion. Dein Koerper schaltet in einen Alarmmodus, das Herz schlaegt schneller, die Muskeln spannen sich an, du bist wacher und leistungsfaehiger. Kurzfristig ist das nuetzlich, etwa vor einer Pruefung oder einem wichtigen Termin. Problematisch wird es, wenn dieser Zustand nicht mehr abklingt und ueber Wochen oder Monate anhaelt. Dann bleibt die Anspannung, der Schlaf leidet, und der Koerper kommt nicht mehr zur Ruhe.</p>\n<p><strong>Erschoepfung</strong> ist die Folge, wenn diese Anspannung zu lange dauert. Du fuehlst dich muede, obwohl du geschlafen hast. Die Konzentration laesst nach, du bist gereizter, und selbst Dinge, die dir sonst leichtfallen, kosten Kraft. Erschoepfung ist ein Signal, dass die Reserven aufgebraucht sind und du eine echte Pause brauchst, nicht nur einen freien Abend.</p>\n<p><strong>Burnout</strong> ist noch einmal eine andere Kategorie. Das ist ein ernstes Erschoepfungssyndrom, das sich ueber lange Zeit aufbaut und den ganzen Menschen betrifft: tiefe koerperliche und emotionale Erschoepfung, das Gefuehl innerer Leere, oft auch ein Rueckzug von der Arbeit und von Menschen. Burnout ist keine Kleinigkeit, die man mit ein paar Massagen wegbekommt.</p>\n<p>Warum diese Abgrenzung so wichtig ist: Die Grenzen sind fliessend, und viele merken selbst nicht, wann aus normalem Stress eine ernste Erschoepfung geworden ist. Ein paar Anhaltspunkte helfen bei der Einordnung. Wenn du dich nach einem freien Wochenende wieder erholt fuehlst, bist du wahrscheinlich im Bereich von Stress und beginnender Erschoepfung. Wenn selbst ein laengerer Urlaub kaum noch etwas bringt, du morgens schon erschoepft aufwachst und die Freude an Dingen verloren geht, die dir frueher wichtig waren, dann ist das ein deutliches Warnsignal, das ueber gewoehnlichen Stress hinausgeht.</p>\n<p>Das ist der wichtigste Punkt dieses Artikels, und er steht bewusst am Anfang: <strong>Burnout gehoert aerztlich und psychotherapeutisch begleitet.</strong> Wenn du merkst, dass du dich seit Wochen ausgebrannt, leer und antriebslos fuehlst, ist der erste Schritt ein Termin bei deiner Hausaerztin oder einer psychotherapeutischen Fachperson. TCM kann in so einer Situation eine <strong>Ergaenzung</strong> sein, aber niemals ein <strong>Ersatz</strong> fuer eine medizinische und psychologische Behandlung. Wir sind hier ehrlich: Wer dir bei einem Burnout allein mit Akupunktur eine Loesung verspricht, sagt dir nicht die Wahrheit.</p>\n\n<h2>Was Akupunktur und Tuina beitragen koennen</h2>\n<p>Innerhalb dieses klaren Rahmens gibt es Bereiche, in denen eine begleitende TCM-Behandlung sinnvoll sein kann. Es geht dabei nicht um die Ursachen deines Stresses, die liegen meist in Arbeit, Beziehungen oder Lebensumstaenden. Es geht um die koerperlichen Begleiterscheinungen und um die Frage, ob du wieder besser abschalten und schlafen kannst.</p>\n<p><a href=\"/therapien/akupunktur/\">Akupunktur</a> setzt an der koerperlichen Anspannung an. Viele Menschen, die unter Dauerstress stehen, beschreiben nach den Sitzungen ein ruhigeres Gefuehl und finden abends leichter in den Schlaf. Das ist keine dramatische Verwandlung, aber fuer jemanden, der seit Monaten schlecht schlaeft, kann schon ein etwas ruhigerer Schlaf einen spuerbaren Unterschied machen. Auch typische koerperliche Stress-Symptome wie <a href=\"/beschwerden/spannungskopfschmerzen/\">Spannungskopfschmerzen</a> oder ein Druckgefuehl im Brustkorb koennen sich mildern.</p>\n<p><a href=\"/therapien/tuina/\">Tuina-Massage</a> ist die manuelle Seite der TCM und arbeitet kraeftiger als eine klassische Wellness-Massage. Wenn Stress sich bei dir vor allem in <strong>Nacken- und Schulterverspannungen</strong> festsetzt, ist Tuina oft die direktere Antwort. Die Verspannungen werden gezielt geloest, und das koerperliche Loslassen hilft vielen Menschen auch dabei, mental etwas herunterzukommen. Nacken und Schultern sind bei chronischem Stress fast immer beteiligt, weil der Koerper die Anspannung genau dort haelt.</p>\n<p>Haeufig werden beide Ansaetze kombiniert: Akupunktur fuer die allgemeine Anspannung und den Schlaf, Tuina fuer die konkreten Verspannungen. Mehr zum Zusammenspiel und zu den Beschwerdebildern findest du auf unserer Seite zu <a href=\"/beschwerden/stress-burnout/\">Stress und Burnout</a>.</p>\n<p>Ein Punkt ist uns wichtig, damit keine falschen Erwartungen entstehen: Eine Behandlung nimmt dir nicht den Termindruck, die schwierige Chefin oder die schlaflose Nacht mit einem kranken Kind ab. Was sie kann, ist deinem Koerper zwischendurch eine echte Pause verschaffen und die koerperliche Anspannung so weit senken, dass du nicht dauerhaft im Alarmmodus stehst. Fuer viele Menschen ist genau das der Unterschied, ob sie eine belastende Phase halbwegs stabil durchstehen oder ob sie irgendwann selbst umkippen.</p>\n\n<h2>Was sagt die Studienlage?</h2>\n<p>Ehrlichkeit heisst auch, die Forschung nicht schoenzureden. Fuer stressbezogene psychische Beschwerden ist die Evidenz begrenzt, aber sie ist nicht null. Zwei serioese Arbeiten geben ein realistisches Bild.</p>\n<p>Fuer Angststoerungen fand eine Meta-Analyse von 2021 einen moderaten Effekt von Akupunktur gegenueber Kontrollgruppen (Yang et al., <a href=\"https://pubmed.ncbi.nlm.nih.gov/33516258/\" target=\"_blank\" rel=\"noopener\">PMID 33516258</a>), bei allerdings begrenzter Studienqualitaet und ueberwiegend chinesischen Studien. Das heisst: Es gibt ein Signal in die richtige Richtung, aber man muss vorsichtig bleiben, weil die Studien methodisch nicht ueberzeugend genug sind, um daraus ein Heilversprechen abzuleiten.</p>\n<p>Fuer Depression kam ein Cochrane-Review 2018 zu niedriger Evidenzqualitaet: Akupunktur koennte die Schwere gegenueber keiner Behandlung maessig senken, gegenueber einer Scheinbehandlung ist der Effekt klein (Smith et al., <a href=\"https://pubmed.ncbi.nlm.nih.gov/29502347/\" target=\"_blank\" rel=\"noopener\">PMID 29502347</a>). Der Unterschied zwischen echter und Scheinbehandlung ist also gering, was zeigt, dass ein Teil der Wirkung nicht spezifisch auf die Nadeln zurueckgeht.</p>\n<p>Das ehrliche Fazit: Es gibt begrenzte, aber vorhandene Evidenz fuer eine begleitende Wirkung auf Anspannung und Stimmung. Das ist genau der Rahmen, in dem TCM sinnvoll ist, als Begleitung. Es ist <strong>kein Ersatz fuer Psychotherapie oder aerztliche Behandlung</strong>, und niemand sollte auf dieser Basis eine notwendige medizinische Behandlung aufschieben.</p>\n\n<h2>Wie laeuft eine Behandlung ab?</h2>\n<p>Am Anfang steht ein ausfuehrliches Erstgespraech. Wir schauen uns an, wie sich der Stress bei dir aeussert, wie du schlaefst, wo koerperliche Beschwerden sitzen und was im Alltag gerade auf dir lastet. Genauso wichtig ist die Frage, ob bereits eine aerztliche oder psychotherapeutische Behandlung laeuft oder ob sie noetig waere. Wenn ja, arbeiten wir begleitend und drehen niemand aus dieser Betreuung heraus.</p>\n<p>Danach folgen die eigentlichen Sitzungen, meist einmal pro Woche. Eine Behandlung dauert in der Regel etwas ueber eine halbe Stunde bis knapp eine Stunde. Sinnvoll ist eine Serie ueber mehrere Wochen, weil sich Effekte auf Schlaf und Anspannung nicht in einer einzigen Sitzung einstellen, sondern sich langsam aufbauen. Je nachdem, was im Vordergrund steht, kombinieren wir Akupunktur und Tuina oder setzen den Schwerpunkt auf eine der beiden Methoden.</p>\n<p>Waehrend der Serie schauen wir gemeinsam, was sich veraendert. Es hilft, wenn du zwischen den Terminen grob im Kopf behaeltst, wie du schlaefst und wo die Anspannung sitzt, denn diese Rueckmeldung ist fuer die Behandlung wertvoller als jede Vermutung. Falls sich in deinem Alltag etwas zuspitzt oder eine aerztliche Behandlung dazukommt, passen wir das Vorgehen entsprechend an. Die Behandlung ist kein starres Programm, sondern richtet sich danach, was bei dir tatsaechlich ankommt.</p>\n\n<h2>Welche Erwartungen sind realistisch?</h2>\n<p>Hier ist Ehrlichkeit besonders wichtig, weil im Stress-Bereich viel versprochen wird. Was viele Menschen berichten: Schon nach den ersten Sitzungen fuehlen sie sich waehrend und nach der Behandlung ruhiger, und der Schlaf wird in den ersten Naechten etwas besser. Das ist ein realer, aber zunaechst kurzfristiger Effekt.</p>\n<p>Nachhaltige Veraenderung braucht mehr. Wenn die eigentliche Ursache, also die Dauerbelastung, unveraendert weiterlaeuft, kann keine Behandlung der Welt das auf Dauer ausgleichen. Der ruhigere Schlaf und die geloesten Verspannungen koennen dir aber den Kopf frei genug machen, um an den Ursachen zu arbeiten: an Grenzen, an Pausen, an der Frage, was sich in deinem Alltag aendern muss.</p>\n<p>Unser Vorschlag ist deshalb eine ehrliche Zwischenbilanz nach <strong>drei bis vier Terminen</strong>. Wenn du bis dahin keine Veraenderung bei Schlaf, Anspannung oder Verspannungen bemerkst, sagen wir dir das offen und raten dann eher von einer Fortsetzung ab, als dir eine lange Serie zu verkaufen. TCM ist nicht fuer jeden das Richtige, und das gehoert dazugesagt.</p>\n<p>Genauso ehrlich gehoert dazu: Wenn sich waehrend der Behandlung zeigt, dass hinter der Erschoepfung mehr steckt als eine anstrengende Phase, sprechen wir das an und empfehlen dir, aerztliche oder psychotherapeutische Hilfe dazuzuholen. Das ist kein Rueckzug von unserer Seite, sondern der verantwortungsvolle Umgang mit einem ernsten Thema. Deine Gesundheit steht ueber der Frage, ob du bei uns weiter Termine buchst.</p>\n\n<div class=\"wa-callout\"><div class=\"wa-callout-label\">Wichtig</div><p>Bei Anzeichen einer Depression, also anhaltender Niedergeschlagenheit, Antriebslosigkeit und Hoffnungslosigkeit, und besonders bei Suizidgedanken brauchst du professionelle Hilfe, und zwar sofort. Wende dich an eine aerztliche oder psychotherapeutische Fachperson. Die Dargebotene Hand ist rund um die Uhr kostenlos und anonym unter Tel. <strong>143</strong> erreichbar. In einem akuten Notfall waehle den Notruf <strong>144</strong>. TCM ist in dieser Situation nicht der richtige erste Schritt, und niemand sollte damit warten, bis eine Behandlungsserie zu Ende ist. Hol dir die Hilfe, die du jetzt brauchst.</p></div>\n\n<h2>Kosten und Krankenkasse</h2>\n<p>Akupunktur und Tuina werden in der Schweiz ueber die <strong>Zusatzversicherung</strong> abgerechnet, nicht ueber die Grundversicherung. Voraussetzung ist in der Regel, dass die behandelnde Person eine EMR- oder ASCA-Anerkennung hat, was bei uns der Fall ist. Je nach Zusatzversicherung werden meist <strong>80 bis 100 Prozent</strong> der Kosten uebernommen, oft bis zu einem jaehrlichen Maximalbetrag.</p>\n<p>Weil die Bedingungen von Versicherung zu Versicherung unterschiedlich sind, klaeren wir deine Deckung gerne vorab kostenlos ab, damit du keine boese Ueberraschung auf der Rechnung hast. Konkret heisst das: Du sagst uns deine Zusatzversicherung, wir sagen dir, ob und in welcher Hoehe deine Sitzungen gedeckt sind, bevor der erste Termin stattfindet. Wenn du in der Region wohnst, findest du die Details zu <a href=\"/akupunktur-tcm-st-gallen/\">Akupunktur und TCM in St. Gallen</a> auf der entsprechenden Standortseite. So weisst du vor dem ersten Termin, woran du bist, und kannst in Ruhe entscheiden, ob dieser Weg fuer dich gerade der richtige ist.</p>\n<p>Bei einer diagnostizierten Depression ist die Frage nach <a href=\"/wissen/akupunktur-bei-depressionen/\">Akupunktur bei Depressionen</a> separat und im bestehenden medizinischen Behandlungsplan zu beurteilen.</p>",
    "faqs": [
      {
        "q": "Kann Akupunktur Stress abbauen?",
        "a": "Für Angstsymptome zeigt eine Meta-Analyse von 2021 einen moderaten Effekt gegenüber Kontrollgruppen, bei allerdings begrenzter Studienqualität. Für Stress im Alltag heisst das: Akupunktur kann die Anspannung senken und den Schlaf verbessern, sie ersetzt aber keine Veränderung an den Ursachen."
      },
      {
        "q": "Ist Burnout mit TCM behandelbar?",
        "a": "Burnout gehört ärztlich und psychotherapeutisch begleitet, das ist die Basis. TCM kann diese Behandlung ergänzen, etwa bei Erschöpfung, Schlaf und innerer Unruhe. Als alleinige Therapie eines Burnouts ist sie nicht geeignet, und so verkaufen wir sie auch nicht."
      },
      {
        "q": "Was bringt Tuina bei Stress?",
        "a": "Tuina ist eine kräftige manuelle Behandlung, die verspannte Nacken- und Schulterpartien löst, wie sie bei Dauerstress typisch sind. Viele empfinden sie als direkt entlastend. Wir kombinieren sie oft mit Akupunktur in derselben Sitzung, je nachdem, was dein Körper braucht."
      },
      {
        "q": "Wie schnell merke ich etwas?",
        "a": "Viele fühlen sich nach den ersten Sitzungen ruhiger oder schlafen besser. Nachhaltige Veränderungen brauchen aber Zeit und meist eine Serie über mehrere Wochen. Wir beurteilen nach drei bis vier Terminen ehrlich, ob es in die richtige Richtung geht."
      },
      {
        "q": "Übernimmt die Krankenkasse das?",
        "a": "Akupunktur läuft über die Zusatzversicherung für Komplementärmedizin, nicht über die Grundversicherung. Bei EMR- oder ASCA-anerkannten Therapeut:innen beteiligen sich die meisten Kassen mit 80 bis 100 Prozent. Wir prüfen deine Deckung kostenlos vor dem ersten Termin."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/stress-burnout/",
        "label": "Stress und Burnout",
        "cat": "Beschwerde"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/tuina/",
        "label": "Tuina-Massage",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/akupunktur-schlafprobleme/",
        "label": "Akupunktur bei Schlafproblemen",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "elektroakupunktur-wirkung",
    "title": "Elektroakupunktur: Wirkung & Ablauf",
    "metaDesc": "Elektroakupunktur verstärkt die Nadelwirkung mit sanftem Strom. Wirkung, Ablauf, Unterschied zu TENS und für wen sie nicht geeignet ist.",
    "region": "Schweizweit",
    "excerpt": "Wie der Strom die Nadelwirkung verstärkt, wann er eingesetzt wird, worin er sich von TENS unterscheidet und für wen er nicht infrage kommt.",
    "category": "TCM in der Schweiz",
    "h1": "Elektroakupunktur: Wenn die Nadel Verstärkung bekommt",
    "lead": "Bei hartnäckigen, chronischen Schmerzen reicht die klassische Nadelung manchmal nicht. Die Elektroakupunktur verstärkt die Stimulation mit sanftem Strom, gut steuerbar, gut untersucht, und mit klaren Regeln, für wen sie nicht passt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Elektroakupunktur in der Praxis besprechen?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-18",
    "dateModified": "2026-08-19",
    "lastReviewed": "2026-08-19",
    "bodyHtml": "<h2>Was ist Elektroakupunktur?</h2><p>Die Elektroakupunktur beginnt wie jede <a href=\"/therapien/akupunktur/\">Akupunktur</a>: Feine, sterile Nadeln werden in ausgewählte Punkte gesetzt. Dann kommt der Unterschied. An zwei oder mehr Nadeln werden über kleine Klemmen dünne Kabel angeschlossen, und ein Stimulationsgerät schickt einen schwachen, präzise dosierten Strom durch die Nadeln. Spürbar ist das als sanftes Pulsieren, Klopfen oder Kribbeln, dessen Stärke gemeinsam mit dir eingestellt wird.</p><p>Was die Hand der Therapeutin bei der klassischen Akupunktur durch Drehen und Heben der Nadel erreicht, die wiederholte Stimulation des Punkts, übernimmt hier das Gerät: kontinuierlich, gleichmässig und über die ganze Behandlungszeit. Genau dafür wurde die Methode entwickelt, und genau deshalb kommt sie dort zum Einsatz, wo ein kurzer Reiz nicht weit genug trägt. Wie wir das in der Praxis anwenden, liest du auf unserer Seite zur <a href=\"/therapien/elektroakupunktur/\">Elektroakupunktur</a>.</p>\n<h2>Wie wirkt Elektroakupunktur?</h2><p>Interessant ist dabei die Frequenz. In der Grundlagenforschung zeigen niedrige Frequenzen um 2 Hertz und höhere um 100 Hertz unterschiedliche Wirkprofile auf die körpereigene Schmerzhemmung, sie sprechen verschiedene schmerzhemmende Botenstoffe an (<a href=\"https://pubmed.ncbi.nlm.nih.gov/15135942/\" target=\"_blank\" rel=\"noopener\">Han, Neurosci Lett 2004</a>). Deshalb wählt die Therapeutin die Einstellung nach Beschwerdebild: langsames, kräftigeres Pulsieren bei chronischen Schmerzen, feineres Kribbeln bei anderen Bildern. Es geht nie darum, möglichst viel Strom zu spüren, sondern um einen gleichmässigen, angenehmen Reiz.</p><p>Die Elektroakupunktur gehört zu den besser untersuchten Formen der Akupunktur, gerade weil sich die Stimulation standardisieren lässt, ein Vorteil auch für die Forschung. Untersucht ist sie vor allem in der Schmerzbehandlung. Ehrlich bleibt trotzdem: Wie bei aller Akupunkturforschung sind Studienqualität und Effektstärken gemischt. Die Elektroakupunktur ist ein gut begründetes Werkzeug, kein Wundermittel.</p><p>In der Praxis heisst das: Bei chronischen, hartnäckigen und tief sitzenden Schmerzen, dort, wo die klassische Nadelung zwar hilft, aber nicht weit genug trägt, ist die Verstärkung durch Strom oft der Schritt, der den Unterschied macht.</p>\n<h2>Elektroakupunktur oder TENS, was ist der Unterschied?</h2><p>Beide arbeiten mit Strom, aber an verschiedenen Orten. TENS, die transkutane elektrische Nervenstimulation, stimuliert über Klebeelektroden auf der Haut, breitflächig und oberflächlich, und ist als Heimgerät weit verbreitet. Die Elektroakupunktur leitet den Strom über die Nadel direkt an den Akupunkturpunkt, in die Tiefe des Gewebes, punktgenau und kombiniert mit der Nadelwirkung selbst. TENS ist das Alltagswerkzeug für zuhause, die Elektroakupunktur die gezielte Behandlung in der Praxis. Beides schliesst sich nicht aus, und wir sagen dir, wann welches sinnvoll ist.</p><p><strong>Und noch eine Abgrenzung, weil der Name verwirrt.</strong> Die Elektroakupunktur nach Voll, kurz EAV, ist etwas völlig anderes: ein umstrittenes Diagnoseverfahren, das Hautwiderstände misst und daraus Krankheitsaussagen ableitet, ohne wissenschaftliche Grundlage. Das bieten wir nicht an. Wenn wir von Elektroakupunktur sprechen, meinen wir die elektrische Stimulation von Akupunkturnadeln, wie sie international in Kliniken und Studien eingesetzt wird.</p>\n<h2>Wann wird Elektroakupunktur eingesetzt?</h2><p><strong>Chronische Rücken- und Nackenschmerzen.</strong> Das Kerngebiet: tief sitzende, langjährige Schmerzen, bei denen die kontinuierliche Stimulation die Schmerzverarbeitung stärker anspricht als die Nadel allein. Mehr dazu auf unseren Seiten zu <a href=\"/beschwerden/rueckenschmerzen/\">Rückenschmerzen</a> und <a href=\"/beschwerden/nackenschmerzen/\">Nackenschmerzen</a>.</p><p><strong>Arthrose, besonders im Knie.</strong> Die Elektroakupunktur bei Kniearthrose gehört zu den untersuchten Anwendungen; eine Meta-Analyse verschiedener Akupunkturtechniken sieht die Elektrostimulation hier vorne, bei begrenzter Studienqualität (<a href=\"https://pubmed.ncbi.nlm.nih.gov/40620436/\" target=\"_blank\" rel=\"noopener\">Meta-Analyse 2025, PMID 40620436</a>). Eingesetzt wird sie als Baustein der konservativen Behandlung neben Kräftigung und Bewegung, siehe <a href=\"/beschwerden/arthrose/\">Arthrose</a> und <a href=\"/beschwerden/knieschmerzen/\">Knieschmerzen</a>.</p><p><strong>Verhärtete Muskulatur und Triggerpunkte.</strong> Das rhythmische Pulsieren lässt die Muskulatur sichtbar mitarbeiten, viele beschreiben es als tiefe, unwillkürliche Lockerung. Ergänzend dazu arbeiten wir mit <a href=\"/therapien/tuina/\">Tuina</a> und <a href=\"/therapien/physiotherapie/dry-needling/\">Dry Needling</a>.</p><p><strong>Ischias und ausstrahlende Schmerzen.</strong> Bei Nervenreizungen mit Ausstrahlung wird entlang des Verlaufs stimuliert, ergänzend zur ärztlichen Abklärung, die bei Ausfällen immer vorausgeht. Mehr auf der Seite zu <a href=\"/beschwerden/ischias/\">Ischias</a>.</p><p><strong>Hartnäckige Verläufe generell.</strong> Wenn nach mehreren klassischen Sitzungen der Fortschritt stockt, ist der Wechsel auf Elektrostimulation ein üblicher nächster Schritt im Behandlungsplan, kein Zeichen dafür, dass etwas schiefgelaufen ist.</p>\n<h2>Wie fühlt sich die Behandlung an?</h2><p>Die Behandlung dauert wie eine normale Akupunktursitzung 20 bis 30 Minuten mit Strom. Zuerst werden die Nadeln gesetzt, danach einige davon über dünne Kabel mit dem Gerät verbunden. Eingestellt wird immer gemeinsam: Der Strom beginnt bei null und wird langsam erhöht, bis ein deutliches, aber angenehmes Pulsieren oder Klopfen spürbar ist. Schmerzhaft soll es nie sein, und du kannst jederzeit nachjustieren lassen.</p><p>Viele erwarten einen kräftigen Stromschlag und sind überrascht, wie mild sich die Stimulation anfühlt. Gerade das rhythmische Pulsieren empfinden viele als angenehm und tief entspannend, manche schlafen dabei ein. Danach gilt dasselbe wie nach jeder Akupunktur: gelegentlich Müdigkeit, kleine Blutergüsse an der Einstichstelle, selten mehr.</p><p>Eine besondere Vorbereitung braucht es nicht. Komm in bequemer Kleidung, die den zu behandelnden Bereich zugänglich macht, und iss vorher etwas, damit dir während der Sitzung nicht flau wird.</p>\n<h2>Für wen ist Elektroakupunktur nichts?</h2><p>Klare Grenzen gibt es, und sie sind nicht verhandelbar. Bei Herzschrittmachern, implantierten Defibrillatoren und anderen aktiven Implantaten wird keine Elektroakupunktur durchgeführt, der Strom könnte die Geräte stören. Die klassische Akupunktur ohne Strom bleibt in diesen Fällen die sichere Alternative.</p><p>Zurückhaltung gilt ausserdem bei Epilepsie, bei Metallimplantaten im Strompfad, über verletzter oder entzündeter Haut und grundsätzlich im Bereich von Herz und Hals, wo nicht quer stimuliert wird. In der Schwangerschaft behandeln wir klassisch und angepasst, mehr dazu auf der Seite zur <a href=\"/therapien/akupunktur/schwangerschaft/\">Akupunktur in der Schwangerschaft</a>. All das fragen wir vor der ersten Behandlung ab. Sag uns deine Situation, dann wählen wir das passende Werkzeug.</p>\n<h2>Nebenwirkungen und Grenzen</h2><p>Bei fachgerechter Anwendung gilt die Elektroakupunktur als gut verträglich. Möglich sind eine leichte Reizung, ein Ziehen oder ein kleiner blauer Fleck an der Einstichstelle. Wird das Kribbeln unangenehm, wird die Stärke reduziert, nicht ausgehalten.</p><p>Und die Grenze davor: Die Elektroakupunktur ist ein begleitendes Verfahren, kein Ersatz für eine ärztliche Diagnose oder eine notwendige medizinische Behandlung. Bei starken, neuen oder sich verschlechternden Beschwerden gehört immer zuerst die ärztliche Abklärung. Sie wirkt nicht bei jedem gleich, und wir sagen es ehrlich, wenn ein anderer Weg besser passt.</p>\n<h2>Was die Studienlage zeigt</h2><p>Elektroakupunktur ist eine Form der Akupunktur, deshalb ordnet sich ihre Bewertung in die Forschung zur Akupunktur ein. Eine grosse Auswertung von Einzeldaten aus randomisierten Studien zeigte, dass Akupunktur bei chronischen Schmerzen wirksamer war als keine Behandlung und als eine Scheinbehandlung; der Unterschied zur Scheinakupunktur fiel eher klein aus (<a href=\"https://pubmed.ncbi.nlm.nih.gov/29198932/\" target=\"_blank\" rel=\"noopener\">Vickers et al., 2018</a>). Für die Migräneprophylaxe fand eine Cochrane-Übersicht, dass Akupunktur die Anfallshäufigkeit senken kann und mindestens so gut abschneidet wie eine medikamentöse Vorbeugung (<a href=\"https://pubmed.ncbi.nlm.nih.gov/27351677/\" target=\"_blank\" rel=\"noopener\">Linde et al., Cochrane 2016</a>). Für chronische, unspezifische Rückenschmerzen fand eine Cochrane-Übersicht kurzfristig einen kleinen Effekt auf Schmerz und Funktion, bei begrenzter Sicherheit der Evidenz (<a href=\"https://pubmed.ncbi.nlm.nih.gov/33306198/\" target=\"_blank\" rel=\"noopener\">Mu et al., Cochrane 2020</a>).</p><p>Studien speziell zur elektrischen Stimulation sind weniger zahlreich und uneinheitlich. Kurz gesagt: Akupunktur kann bei bestimmten Beschwerden unterstützen, ein Heilversprechen lässt sich daraus nicht ableiten, und das gilt für die Variante mit Strom genauso.</p>\n<h2>Wie viele Sitzungen, und was dazu passt</h2><p>Wie viele Termine sinnvoll sind, hängt davon ab, ob deine Beschwerden akut oder chronisch sind. Bei akuten Themen sind oft einige Sitzungen in kurzem Abstand sinnvoll, bei chronischen Beschwerden eine Begleitung über einen längeren Zeitraum. Nach den ersten Terminen besprechen wir ehrlich, ob die Behandlung etwas bringt und wie es weitergeht.</p><p>Allein steht die Elektroakupunktur dabei selten. Häufig ist sie Teil eines Plans aus klassischer Akupunktur und, wenn passend, weiteren Methoden wie <a href=\"/therapien/tuina/\">Tuina</a> oder <a href=\"/therapien/schroepfen/\">Schröpfen</a>. Soll der Reiz über die Sitzung hinaus wirken, kommen zusätzlich <a href=\"/wissen/dauernadeln-akupunktur/\">Dauernadeln</a> infrage.</p>\n<h2>Elektroakupunktur bei TCM.ch</h2><p>Unsere Therapeutinnen setzen die Elektroakupunktur gezielt dort ein, wo chronische Schmerzen mehr Stimulation brauchen, eingebettet in einen Behandlungsplan mit klaren Messpunkten und ehrlicher Verlaufsbeurteilung. Im Erstgespräch klären wir Eignung, Implantate und Erwartungen. Termine vereinbarst du direkt mit einem unserer Standorte in der Deutschschweiz.</p>\n<h2>Kosten und Krankenkasse</h2><p>Die Elektroakupunktur ist Teil der Akupunkturbehandlung, keine separate Leistung mit Aufpreis. Es gilt die übliche Regelung: Bei EMR- oder ASCA-anerkannten Therapeutinnen beteiligen sich viele Zusatzversicherungen mit 80 bis 100 Prozent, die Grundversicherung deckt es nicht. Wie die Abrechnung läuft und worauf du bei deiner Police achten solltest, liest du auf unserer Seite zur <a href=\"/krankenkassen/\">Krankenkasse</a>.</p>\n<p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Tut Elektroakupunktur weh?",
        "a": "Nein, sie soll es ausdrücklich nicht: Der Strom wird von null langsam hochgeregelt, bis ein deutliches, angenehmes Pulsieren spürbar ist, und bleibt jederzeit anpassbar. Viele empfinden das rhythmische Klopfen als entspannend."
      },
      {
        "q": "Was bringt der Strom zusätzlich zur Nadel?",
        "a": "Er stimuliert den Punkt kontinuierlich über die ganze Sitzung, was die Hand nur punktuell leisten kann, und spricht je nach Frequenz die körpereigene Schmerzhemmung an. Eingesetzt wird das vor allem bei chronischen, hartnäckigen Schmerzen."
      },
      {
        "q": "Ist Elektroakupunktur dasselbe wie TENS?",
        "a": "Nein: TENS stimuliert über Klebeelektroden auf der Haut, die Elektroakupunktur über die Nadel direkt am Punkt in der Tiefe. TENS eignet sich als Heimanwendung, die Elektroakupunktur ist die gezielte Praxisbehandlung."
      },
      {
        "q": "Darf ich mit Herzschrittmacher zur Elektroakupunktur?",
        "a": "Nein, bei Herzschrittmachern und anderen aktiven Implantaten wird nicht elektrisch stimuliert. Die klassische Akupunktur ohne Strom ist dann die sichere Alternative, sag uns dein Implantat vor der ersten Behandlung."
      },
      {
        "q": "Ist das dasselbe wie Elektroakupunktur nach Voll?",
        "a": "Nein. Die EAV ist ein umstrittenes Diagnoseverfahren ohne wissenschaftliche Grundlage und nicht unser Angebot. Unsere Elektroakupunktur ist die elektrische Stimulation von Akupunkturnadeln, wie sie international in Studien und Kliniken eingesetzt wird."
      }
    ],
    "related": [
      {
        "href": "/therapien/elektroakupunktur/",
        "label": "Elektroakupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/krankenkassen/",
        "label": "Krankenkasse und TCM",
        "cat": "Info"
      }
    ]
  },
  {
    "slug": "dauernadeln-akupunktur",
    
    "title": "Dauernadeln & Akupunkturpflaster: Wirkung, Formen & Risiken",
    "metaDesc": "Dauernadeln werden mit einem kleinen Pflaster fixiert und bleiben mehrere Tage im Ohr. Wie lange du sie trägst, wie sie wirken und worauf du achten musst.",
    "region": "Schweizweit",
    "excerpt": "Permanentnadeln bleiben mehrere Tage im Ohr und wirken zwischen den Sitzungen weiter. Ablauf, Tragedauer, Sicherheit und Kosten im Überblick.",
    "category": "TCM in der Schweiz",
    "h1": "Dauernadeln: Die Akupunktur, die bleibt",
    "lead": "Normale Akupunkturnadeln wirken 30 Minuten, Dauernadeln mehrere Tage. Was hinter den winzigen Permanentnadeln steckt, für wen sie sich eignen und worauf es bei Sicherheit und Pflege ankommt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Dauernadeln in der Praxis besprechen?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-18",
    "dateModified": "2026-08-19",
    "lastReviewed": "2026-08-19",
    "bodyHtml": "<h2>Was Dauernadeln sind</h2>\n<p>Dauernadeln, auch Dauerakupunkturnadeln genannt, sind sterile Einwegnadeln von etwa einem bis zwei Millimetern Länge. Sie werden mit einem kleinen hautfarbenen Pflaster auf der Haut fixiert und bleiben dort mehrere Tage. Fast immer sitzen sie im Ohr, weil die Ohrmuschel gut zugänglich ist, wenig stört und in der <a href=\"/therapien/ohrakupunktur/\">Ohrakupunktur</a> eine eigene Punktesystematik hat. Wie wir sie in der Praxis einsetzen, liest du auf unserer Seite zu <a href=\"/therapien/dauernadeln/\">Akupunktur mit Dauernadeln</a>.</p>\n<p>Der Unterschied zur normalen <a href=\"/therapien/akupunktur/\">Akupunktur</a>: Statt eines starken Reizes über 20 bis 30 Minuten in der Praxis geben Dauernadeln einen schwachen, aber kontinuierlichen Reiz über Tage ab. Jedes Mal, wenn du das Pflaster berührst oder leicht darauf drückst, verstärkst du den Reiz kurz. Genau das wird therapeutisch genutzt, etwa bei Rauchverlangen oder Heisshunger: Impuls spüren, kurz auf die Nadel drücken, Impuls abklingen lassen.</p>\n<p>Der Gedanke dahinter: Die Behandlung endet nicht an der Praxistür. Zwischen den Sitzungen, wenn das Verlangen nach der Zigarette kommt, der Heisshunger, die Anspannung oder der Schmerz, ist der Punkt bereits gesetzt, und ein kurzer Fingerdruck aktiviert ihn. Dauernadeln sind damit weniger eine eigene Therapieform als ein Verlängerungswerkzeug der Ohrakupunktur, eingesetzt dort, wo eine kontinuierliche Stimulation gewünscht ist.</p>\n<h2>Wie lange dürfen Dauernadeln drin bleiben?</h2>\n<p>Drei bis sieben Tage, je nach Absprache mit deiner Therapeutin. Spätestens nach sieben Tagen müssen sie raus. Die Haut am Ohr ist dünn und gut durchblutet, und je länger ein Fremdkörper in der Haut sitzt, desto höher das Risiko für Reizungen und Infektionen.</p>\n<p>Ein paar Alltagsregeln für die Tragezeit: Duschen und Haare waschen sind kein Problem, danach die Stelle vorsichtig trocken tupfen. Schwimmbad, Sauna und Dampfbad solltest du meiden, feuchtwarmes Klima und Chlorwasser reizen die Einstichstelle. Nicht an der Nadel kratzen oder herumdrehen. Wenn sich ein Pflaster von selbst löst und die Nadel herausfällt, ist das harmlos: Nadel nicht wieder einsetzen, Stelle kurz desinfizieren, fertig.</p>\n<div class=\"wa-callout\"><div class=\"wa-callout-label\">Faustregel</div><p>Dauernadeln sind ein Wochenformat, kein Dauerzustand. Rein in der Praxis, raus nach spätestens sieben Tagen, Pause für die Haut, bei Bedarf neue Nadeln beim nächsten Termin.</p></div>\n<h2>Ohr-Dauernadeln: die häufigste Form</h2>\n<p>Die Ohrakupunktur behandelt über Punkte an der Ohrmuschel. Für Dauernadeln ist das Ohr ideal: Die Punkte sind klein und präzise, die Nadeln stören weder beim Schlafen noch bei der Arbeit, und du erreichst sie jederzeit selbst mit dem Finger. Die Ohrmuschel funktioniert dabei wie eine Landkarte: Auf kleinstem Raum liegen Punkte, die verschiedenen Körperregionen und Funktionen zugeordnet werden. In ihrer heutigen Form geht diese Aurikulotherapie massgeblich auf den französischen Arzt Paul Nogier zurück und wurde später mit der chinesischen Tradition verbunden.</p>\n<p><strong>So läuft das Setzen ab.</strong> Nach dem Befund wählt die Therapeutin zwei bis fünf Punkte pro Ohr, desinfiziert die Haut und setzt die Nadeln mit einem Applikator. Der Einstich ist ein kurzer Pikser, danach spüren die meisten nur noch ein leichtes Druckgefühl oder gar nichts. Mit Punktauswahl dauert das kaum 15 Minuten, und häufig wird es mit einer regulären Körperakupunktur kombiniert: Die Sitzung behandelt das Grundmuster, die Dauernadeln halten die Stimulation bis zum nächsten Termin. Nach drei bis sieben Tagen kommen sie raus, die Haut bekommt ein paar Tage Pause, dann kann neu gesetzt werden.</p>\n<p>Typische Einsatzgebiete, bei denen ein Dauerreiz sinnvoll ist:</p>\n<ul>\n<li><strong>Raucherentwöhnung:</strong> Der bekannteste Einsatz. Die Studienlage ist hier durchzogen, ein Cochrane-Review zu Akupunktur und verwandten Verfahren bei der Raucherentwöhnung fand keine verlässlichen Belege für eine Langzeitwirkung (<a href=\"https://pubmed.ncbi.nlm.nih.gov/24459016/\" target=\"_blank\" rel=\"noopener\">White et al., Cochrane 2014</a>). Viele Patientinnen und Patienten berichten trotzdem, dass das Drücken auf die Nadel akutes Rauchverlangen abfedert. Wir sagen dir das ehrlich: Die Nadel ersetzt deine Entscheidung nicht, sie kann sie unterstützen.</li>\n<li><strong>Gewichtsmanagement:</strong> Ähnliches Prinzip bei Heisshunger, ergänzend zu Ernährung und Bewegung, nicht als Ersatz.</li>\n<li><strong>Stress und innere Unruhe:</strong> Beruhigende Ohrpunkte, die du in angespannten Momenten selbst aktivieren kannst.</li>\n<li><strong>Schmerzbehandlung:</strong> Als Verlängerung zwischen zwei Akupunktursitzungen, damit der Reiz nicht nach der Praxis endet, etwa bei <a href=\"/beschwerden/rueckenschmerzen/\">Rückenschmerzen</a> oder <a href=\"/beschwerden/kopfschmerzen/\">Kopfschmerzen</a>.</li>\n</ul>\n<p>Ein Begriff, der in diesem Zusammenhang oft fällt, ist das NADA-Protokoll: eine standardisierte Kombination von fünf Ohrpunkten, die aus der Suchtbehandlung stammt und international auch bei Unruhe- und Belastungszuständen eingesetzt wird. Wir nennen sie hier, weil danach häufig gefragt wird, nicht als Wirksamkeitsversprechen.</p>\n<h2>Wo Dauernadeln am Körper gesetzt werden</h2>\n<p>Neben dem Ohr werden Dauernadeln an Körperpunkten gesetzt, zum Beispiel am Rücken bei wiederkehrenden Verspannungen, an den Schultern oder in der Nähe eines schmerzenden Gelenks. Welche Punkte sinnvoll sind, hängt von deiner Beschwerde ab und wird individuell festgelegt. An Stellen, die im Alltag stark bewegt werden, halten die Nadeln kürzer. Wer keine Nadeln möchte, findet mit <a href=\"/therapien/ear-seeds/\">Ear Seeds</a> eine nadelfreie Alternative, die über Druck statt über eine Nadel wirkt.</p>\n<h2>Darf ich Dauernadeln selber entfernen?</h2>\n<p>Ja, das ist ausdrücklich erlaubt und einfach. So gehst du vor: Hände gründlich waschen. Pflaster mitsamt Nadel langsam abziehen, die winzige Nadel bleibt am Pflaster kleben und kommt automatisch mit. Kurz kontrollieren, dass die Nadel wirklich am Pflaster hängt. Einstichstelle mit einem Desinfektionsmittel abtupfen. Pflaster mit Nadel im Hausmüll entsorgen, am besten in ein Stück Papier gewickelt.</p>\n<p>Sofort entfernen solltest du sie, ohne auf den Termin zu warten, wenn die Stelle zunehmend schmerzt, stark juckt, anschwillt, nässt oder gerötet ist. Dann raus mit der Nadel, desinfizieren, und wenn die Reizung nicht innert ein bis zwei Tagen abklingt, ärztlich anschauen lassen. Was du nicht tun solltest: eine herausgefallene oder entfernte Nadel wieder einsetzen. Einwegmaterial bleibt Einwegmaterial.</p>\n<h2>Risiken und Nebenwirkungen</h2>\n<p>Dauernadeln sind bei sauberer Anwendung sicher. Akupunktur durch ausgebildete Fachpersonen zeigt in grossen prospektiven Untersuchungen (MacPherson et al. 2001, White et al. 2001, je über 30'000 Behandlungen) keine schwerwiegenden Zwischenfälle. Weil Dauernadeln aber tagelang in der Haut bleiben, gelten ein paar Besonderheiten:</p>\n<ul>\n<li><strong>Lokale Hautreizung:</strong> Die häufigste Nebenwirkung. Leichte Rötung oder Druckempfindlichkeit am ersten Tag ist normal und verschwindet von selbst.</li>\n<li><strong>Infektion der Einstichstelle:</strong> Selten, aber der Hauptgrund für die Sieben-Tage-Grenze und die Hygieneregeln. Zeichen: zunehmender Schmerz, Schwellung, Überwärmung, Eiter. In dem Fall Nadel raus und ärztlich abklären.</li>\n<li><strong>Pflasterallergie:</strong> Manche Menschen reagieren auf den Kleber. Juckt es grossflächig unter dem Pflaster, entfernen und beim nächsten Termin ein anderes Fixiermaterial besprechen.</li>\n</ul>\n<p>Nicht geeignet sind Dauernadeln bei geschwächtem Immunsystem, bei Neigung zu Wundheilungsstörungen, bei Hauterkrankungen am Ohr und in der Regel während einer Chemotherapie. Bei Blutverdünnern und in der Schwangerschaft entscheidet die Therapeutin im Einzelfall. Sag uns deshalb immer, welche Medikamente du nimmst und ob du schwanger bist. Ein praktischer Hinweis noch: Vor einem MRI müssen Dauernadeln raus, sie bestehen aus Metall. Melde geplante Untersuchungen einfach vorher.</p>\n<h2>Was die Studienlage zeigt</h2>\n<p>Dauernadeln sind eine Form der Akupunktur, deshalb lohnt ein Blick auf die Forschung zur Akupunktur allgemein. In einer grossen Auswertung von Einzeldaten aus randomisierten Studien schnitt Akupunktur bei chronischen Schmerzen besser ab als keine Behandlung und besser als eine Scheinbehandlung; der Unterschied zur Scheinakupunktur war allerdings eher klein (<a href=\"https://pubmed.ncbi.nlm.nih.gov/29198932/\" target=\"_blank\" rel=\"noopener\">Vickers et al., 2018</a>). Für chronische, unspezifische Rückenschmerzen fand eine Cochrane-Übersicht kurzfristig einen kleinen Effekt auf Schmerz und Beweglichkeit gegenüber keiner Behandlung, bei allerdings begrenzter Sicherheit der Evidenz (<a href=\"https://pubmed.ncbi.nlm.nih.gov/33306198/\" target=\"_blank\" rel=\"noopener\">Mu et al., Cochrane 2020</a>). Für die Vorbeugung von Migräne fand eine Cochrane-Übersicht, dass Akupunktur die Anfallshäufigkeit senken kann (<a href=\"https://pubmed.ncbi.nlm.nih.gov/27351677/\" target=\"_blank\" rel=\"noopener\">Linde et al., Cochrane 2016</a>). Speziell zu Dauernadeln ist die Studienlage dünn, die meisten Studien untersuchen die klassische Akupunktur. Ehrlich gesagt: Akupunktur kann bei manchen Beschwerden unterstützen, ein sicheres Ergebnis oder gar eine Heilung lässt sich daraus nicht ableiten.</p>\n<p>Ob Akupunktur beim Rauchstopp insgesamt hilft und was die WHO dazu sagt, ordnet der Artikel <a href=\"/wissen/akupunktur-raucherentwoehnung/\">Akupunktur zur Raucherentwöhnung</a> ein.</p><h2>Dauernadeln oder normale Sitzung?</h2>\n<p>Beides sind keine Alternativen, sondern Ergänzungen. Die Basis bleibt die reguläre Akupunktursitzung mit Diagnostik, Punktauswahl und 20 bis 30 Minuten Liegezeit. Wie lange Nadeln in einer normalen Sitzung liegen bleiben und wovon das abhängt, liest du im Artikel <a href=\"/wissen/wie-lange-bleiben-akupunkturnadeln-drin/\">Wie lange bleiben Akupunkturnadeln drin?</a> Dauernadeln hängen wir dort an, wo ein Reiz über die Woche hinweg Sinn ergibt.</p>\n<h2>Dauernadeln bei TCM.ch</h2>\n<p>Unsere Therapeutinnen und Therapeuten setzen Dauernadeln dort ein, wo eine kontinuierliche Stimulation den Unterschied macht, eingebettet in einen Behandlungsplan, der auch erklärt, was die Nadeln nicht leisten. Im Erstgespräch klären wir Einsatz, Tragedauer und Pflege, und du bekommst die Regeln schriftlich mit. Termine vereinbarst du direkt mit einem unserer Standorte in der Deutschschweiz.</p>\n<h2>Kosten und Krankenkasse</h2>\n<p>Dauernadeln werden im Rahmen einer Akupunkturbehandlung gesetzt. Bei EMR- oder ASCA-anerkannten Therapeutinnen beteiligen sich viele Zusatzversicherungen mit 80 bis 100 Prozent, die Grundversicherung deckt es nicht. Prüfe am besten vorab deine Police oder frag uns, wir sagen dir, worauf du achten solltest. Wie die Abrechnung über die Zusatzversicherung läuft, liest du auf unserer Seite zur <a href=\"/krankenkassen/\">Krankenkasse</a>.</p>\n<p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Wie lange darf man Dauernadeln drin lassen?",
        "a": "Drei bis sieben Tage, spätestens nach einer Woche müssen sie raus. Je länger eine Nadel in der Haut bleibt, desto höher das Risiko für Reizungen und Infektionen an der Einstichstelle. Die genaue Tragedauer besprichst du mit deiner Therapeutin."
      },
      {
        "q": "Kann ich Dauernadeln selber entfernen?",
        "a": "Ja. Hände waschen, Pflaster samt Nadel langsam abziehen, die Nadel bleibt am Pflaster kleben. Danach die Stelle desinfizieren und das Pflaster im Hausmüll entsorgen. Entferne die Nadeln sofort, wenn die Stelle schmerzt, anschwillt oder nässt."
      },
      {
        "q": "Darf ich mit Dauernadeln duschen?",
        "a": "Ja, Duschen und Haarewaschen sind erlaubt. Tupfe die Stelle danach vorsichtig trocken. Schwimmbad, Sauna und Dampfbad solltest du während der Tragezeit meiden, weil feuchtwarmes Klima und Chlorwasser die Einstichstelle reizen können."
      },
      {
        "q": "Tun Dauernadeln weh?",
        "a": "Das Setzen spürst du als kurzen Piks, danach sind die Nadeln im Alltag kaum wahrnehmbar. Ein leichtes Druckgefühl am ersten Tag ist normal. Schmerzt eine Stelle zunehmend oder pocht sie, entferne die Nadel und melde dich bei uns."
      },
      {
        "q": "Helfen Dauernadeln beim Rauchstopp?",
        "a": "Die Studienlage ist durchzogen, ein Cochrane-Review fand keine verlässlichen Belege für eine Langzeitwirkung. Viele berichten aber, dass Drücken auf die Ohrnadel akutes Rauchverlangen abfedert. Dauernadeln können deinen Rauchstopp unterstützen, ersetzen ihn aber nicht."
      },
      {
        "q": "Was passiert, wenn eine Dauernadel herausfällt?",
        "a": "Nichts Schlimmes. Kontrolliere, dass die Nadel am Pflaster hängt, desinfiziere die Stelle und entsorge das Pflaster. Setze die Nadel nicht wieder ein. Beim nächsten Termin kann die Therapeutin bei Bedarf eine neue Nadel setzen."
      }
    ],
    "related": [
      {
        "href": "/wissen/wie-lange-bleiben-akupunkturnadeln-drin/",
        "label": "Wie lange bleiben Akupunkturnadeln drin?",
        "cat": "Artikel"
      },
      {
        "href": "/therapien/dauernadeln/",
        "label": "Akupunktur mit Dauernadeln",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/krankenkassen/",
        "label": "Krankenkasse und TCM",
        "cat": "Info"
      }
    ]
  },
  {
    "slug": "akupunktur-bei-rueckenschmerzen",
    "title": "Akupunktur bei Rückenschmerzen: Was die Studienlage zeigt",
    "metaDesc": "Akupunktur bei chronischen Rückenschmerzen: Wie läuft die Behandlung ab, was zeigen Studien und wann ist eine ärztliche Abklärung wichtig?",
    "region": "Schweizweit",
    "excerpt": "Akupunktur kann chronische Rückenschmerzen lindern, ist aber kein Ersatz für Bewegung. Was die Forschung zeigt, wie die Behandlung abläuft und wann du ärztlich abklären solltest.",
    "category": "Beschwerden verstehen",
    "h1": "Akupunktur bei Rückenschmerzen: Wirkung, Ablauf und was die Forschung zeigt",
    "lead": "Rückenschmerzen gehören zu den häufigsten Gründen, warum Menschen eine TCM-Praxis aufsuchen. Viele kommen, nachdem Schmerzmittel, Physiotherapie oder Ruhe nicht den erhofften Effekt gebracht haben, und fragen sich, ob Akupunktur eine echte Option ist oder nur ein teurer Versuch.",
    "readingTime": "9 Min.",
    "ctaTitle": "Termin anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-17",
    "dateModified": "2026-06-17",
    "lastReviewed": "2026-06-17",
    "bodyHtml": "<p>Die ehrliche Kurzfassung: Bei chronischen, unspezifischen Rückenschmerzen gibt es belastbare Hinweise, dass Akupunktur Beschwerden lindern und die Beweglichkeit verbessern kann. Sie ersetzt keine notwendige ärztliche Abklärung, kann aber eine sinnvolle Ergänzung sein. Was das konkret bedeutet, wie eine Behandlung abläuft und worauf du achten solltest, liest du hier.</p><h2>Hilft Akupunktur bei Rückenschmerzen?</h2><p>Diese Frage lässt sich nicht mit einem pauschalen Ja beantworten, denn Rückenschmerzen sind nicht gleich Rückenschmerzen. Entscheidend ist die Art:</p><p>Bei <strong>chronischen, unspezifischen Rückenschmerzen</strong>, also Beschwerden ohne klare strukturelle Ursache, die länger als zwölf Wochen bestehen, sieht die Studienlage am günstigsten aus. Hier berichten viele Betroffene über weniger Schmerz und mehr Bewegungsfreiheit nach mehreren Sitzungen.</p><p>Bei <strong>akuten Rückenschmerzen</strong> kann Akupunktur die Phase begleiten, die meisten akuten Episoden bessern sich aber auch von selbst.</p><p>Bei <strong>spezifischen Ursachen</strong> wie einem Bandscheibenvorfall mit Nervenbeteiligung steht die ärztliche Abklärung an erster Stelle. Akupunktur kann dann höchstens begleitend sinnvoll sein, nie als Ersatz. Bei einer diagnostizierten Verengung mit gehabhängigen Beinsymptomen ist die spezifische Studie zu <a href=\"/wissen/akupunktur-bei-spinalkanalstenose/\">Akupunktur bei lumbaler Spinalkanalstenose</a> aussagekräftiger als eine Übertragung allgemeiner Rückenschmerzdaten.</p><p>Wir sagen dir nach der Untersuchung offen, in welche Kategorie deine Beschwerden fallen und ob TCM für dich überhaupt der richtige Weg ist.</p><h2>Warum Rückenschmerzen entstehen</h2><p>Aus schulmedizinischer Sicht steckt hinter chronischen Rückenschmerzen selten eine einzelne kaputte Struktur. Häufiger ist es ein Zusammenspiel aus muskulärer Verspannung, Bewegungsmangel, einseitiger Belastung, Stress und einem überempfindlich gewordenen Schmerzsystem.</p><p>In der TCM betrachten wir den Rücken nicht isoliert. Wir schauen uns an, wie Schlaf, Verdauung, Stresslevel und Belastung im Alltag zusammenhängen, weil all das den Spannungszustand der Muskulatur und die Schmerzwahrnehmung beeinflusst. Daraus ergibt sich ein Bild, das erklärt, warum die Beschwerden bestehen bleiben, statt abzuklingen.</p><h2>Wie eine TCM-Behandlung bei Rückenschmerzen abläuft</h2><p>Der erste Termin folgt einem klaren Ablauf. Mitbringen musst du nichts ausser, falls vorhanden, bisherige Befunde wie Röntgen- oder MRT-Berichte.</p><h3>Anamnese</h3><p>Wir nehmen uns Zeit für deine Geschichte. Seit wann bestehen die Schmerzen, wo genau sitzen sie, was verschlimmert oder lindert sie, wie sieht dein Arbeitsalltag aus. Dieses Gespräch ist die Grundlage für alles Weitere.</p><h3>Untersuchung und Diagnose</h3><p>Es folgt die körperliche Untersuchung und die TCM-Diagnose, zu der unter anderem Zungen- und Pulsbetrachtung gehören. So entsteht ein Bild, das deine Schilderungen mit den Befunden zusammenführt.</p><h3>Behandlung</h3><p>Bei Rückenschmerzen kombinieren wir je nach Befund mehrere Methoden. Akupunktur setzt feine Nadeln an gezielten Punkten, oft entlang der verspannten Muskulatur und an entfernteren Punkten. Schröpfen löst Spannung im Gewebe. Tuina ist eine manuelle Therapie, die gezielt an Muskulatur und Faszien arbeitet. Welche Kombination für dich passt, besprechen wir vorab. Ob für dich eher aktive Physiotherapie oder eine Nadelbehandlung im Vordergrund steht, ordnet <a href=\"/wissen/akupunktur-oder-physiotherapie/\">Akupunktur oder Physiotherapie</a> ein.</p><h3>Plan</h3><p>Am Ende bekommst du eine Einschätzung, wie viele Termine sinnvoll sind und in welchem Abstand. Chronische Beschwerden brauchen meist mehrere Sitzungen, bis sich etwas Stabiles verändert. Du entscheidest in Ruhe, ob du weitermachst.</p><h2>Was die Forschung zeigt</h2><p>Die Studienlage zur Akupunktur bei Rückenschmerzen ist umfangreich, aber nicht einheitlich. Einige belastbare Punkte:</p><p>Die deutschen GERAC-Studien, eine der grössten Untersuchungen zum Thema, zeigten, dass Akupunktur bei chronischen Rückenschmerzen wirksamer war als die konventionelle Standardtherapie. In der Folge übernehmen die gesetzlichen Krankenkassen in Deutschland Akupunktur bei chronischen Rückenschmerzen.</p><p>Übersichtsarbeiten der Cochrane Library deuten darauf hin, dass Akupunktur chronische Kreuzschmerzen kurzfristig lindern und die Funktion verbessern kann, verglichen mit keiner Behandlung. Die Aussagekraft der Studien wird dabei unterschiedlich bewertet.</p><p>Wichtig bleibt die ehrliche Einordnung: Forschungsergebnisse sind Durchschnittswerte, kein Versprechen für den Einzelfall. Akupunktur wirkt nicht bei jedem gleich, und sie ist kein Ersatz für Bewegung, die bei Rückenschmerzen zentral bleibt. Wir ordnen die Evidenz für deine Situation ein, statt pauschale Versprechen zu machen.</p><h2>Wann du zuerst ärztlich abklären solltest</h2><p>Manche Anzeichen gehören zwingend ärztlich untersucht, bevor eine TCM-Behandlung infrage kommt. Geh ärztlich abklären, wenn zusätzlich zu den Rückenschmerzen eines davon auftritt:</p><ul><li>Taubheit oder Lähmung in Beinen, Füssen oder im Genitalbereich</li><li>Verlust der Kontrolle über Blase oder Darm</li><li>starke Schmerzen nach einem Sturz oder Unfall</li><li>Fieber zusammen mit den Rückenschmerzen</li><li>ungewollter Gewichtsverlust oder nächtliche Schmerzen ohne erkennbaren Grund</li></ul><p>Das sind mögliche Warnzeichen für ernste Ursachen. In solchen Fällen verweisen wir dich konsequent an die ärztliche Versorgung, statt zu behandeln.</p><h2>Krankenkasse und Kosten</h2><p>Unsere Behandlungen sind EMR- und ASCA-anerkannt. Das ist die Voraussetzung dafür, dass viele Zusatzversicherungen die Kosten anteilig übernehmen. Wie viel genau übernommen wird, hängt von deinem Zusatz-Modell ab. Frag am besten vorab bei deiner Krankenkasse nach. Mehr dazu steht auf unserer Seite zur <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p><p>Wenn du wissen möchtest, wie wir Rückenschmerzen konkret behandeln, findest du die Details auf unserer <a href=\"/beschwerden/rueckenschmerzen/\">Beschwerden-Seite zu Rückenschmerzen</a>. Eine Praxis in deiner Nähe findest du über unsere <a href=\"/standorte/\">Standorte</a>.</p><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: German Acupuncture Trials (GERAC), Studien zu Akupunktur bei chronischen Rückenschmerzen. Cochrane Library, Übersichtsarbeiten zu Akupunktur bei Kreuzschmerzen. National Institute for Health and Care Excellence (NICE), Leitlinien zu Rückenschmerzen und chronischen Schmerzen.</em></p>",
    "faqs": [
      {
        "q": "Wie viele Sitzungen brauche ich bei Rückenschmerzen?",
        "a": "Das hängt davon ab, wie lange die Beschwerden schon bestehen. Akute Themen sprechen oft schneller an, chronische Schmerzen brauchen meist mehrere Sitzungen über einige Wochen. Nach dem ersten Termin geben wir dir eine ehrliche Einschätzung, statt lange Pakete vorab zu verkaufen."
      },
      {
        "q": "Tut die Akupunktur am Rücken weh?",
        "a": "Die Nadeln sind sehr fein. Die meisten Menschen spüren ein kurzes Ziehen oder leichten Druck, danach liegen die Nadeln ruhig. Starke Schmerzen gehören nicht dazu. Sag jederzeit Bescheid, wenn etwas unangenehm ist."
      },
      {
        "q": "Hilft Akupunktur auch bei einem Bandscheibenvorfall?",
        "a": "Bei einem Bandscheibenvorfall mit Nervenbeteiligung steht die ärztliche Abklärung an erster Stelle. Akupunktur kann begleitend zur Linderung beitragen, ersetzt aber keine medizinische Behandlung. Wir klären das im Erstgespräch."
      },
      {
        "q": "Soll ich mich bei Rückenschmerzen schonen oder bewegen?",
        "a": "Bei den meisten unspezifischen Rückenschmerzen ist sanfte Bewegung besser als strikte Schonung. Akupunktur kann die Phase begleiten, ersetzt die Bewegung aber nicht. Wir besprechen, was in deinem Fall sinnvoll ist."
      },
      {
        "q": "Übernimmt die Krankenkasse die Behandlung?",
        "a": "Unsere Behandlungen sind EMR- und ASCA-anerkannt, deshalb übernehmen viele Zusatzversicherungen einen Teil der Kosten. Die genaue Höhe hängt von deinem Modell ab. Kläre die Deckung am besten vorab direkt mit deiner Versicherung."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/rueckenschmerzen/",
        "label": "Rückenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/akupunktur-bei-nackenschmerzen/",
        "label": "Akupunktur bei Nackenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/migraene-tcm-warum-akupunktur-nicht-fuer-jeden/",
        "label": "Migräne und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-st-gallen-erfahrungen-ablauf",
    "title": "Erfahrungen & Ablauf: TCM-Behandlung in St. Gallen",
    "metaDesc": "Wie läuft eine TCM-Behandlung in St. Gallen ab? Anamnese, Diagnose, erste Behandlung und ehrliche Erfahrungen. Krankenkassenanerkannt, EMR und ASCA.", "region": "St. Gallen", "excerpt": "Wie läuft eine TCM-Behandlung in St. Gallen ab? Anamnese, Diagnose, erste Behandlung und ehrliche Erfahrungen. Krankenkassenanerkannt, EMR und ASCA.",
    "category": "Standort & Erfahrungen",
    "h1": "Erfahrungen & Ablauf: Was dich bei einer TCM-Behandlung in St. Gallen erwartet",
    "lead": "Du überlegst, eine TCM-Praxis in St. Gallen zu besuchen, weisst aber nicht so recht, was dich dort erwartet. Diese Unsicherheit ist der häufigste Grund, warum Menschen den Schritt aufschieben. Darum erklären wir hier konkret, wie eine Behandlung bei uns abläuft, was du mitbringen solltest und was Patientinnen und Patienten nach den ersten Terminen berichten.",
    "readingTime": "8 Min.",
    "ctaTitle": "Termin in St. Gallen anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-16",
    "dateModified": "2026-06-16",
    "lastReviewed": "2026-06-16",
    "bodyHtml": "<p>Kurz gesagt: Du startest mit einem ausführlichen Gespräch, bekommst eine TCM-Diagnose, und auf dieser Basis stellen wir deinen Behandlungsplan zusammen. Kein Termindruck, keine Vorkenntnisse nötig.</p><h2>Was medizinische TCM in St. Gallen bedeutet</h2><p>Traditionelle Chinesische Medizin umfasst mehrere Methoden, die wir je nach Beschwerde kombinieren. Dazu gehören Akupunktur, chinesische Kräutertherapie, <a href=\"/therapien/tuina/\">Tuina</a> (eine manuelle Therapieform) und Schröpfen. Bei uns arbeiten geprüfte Therapeutinnen und Therapeuten, die Befunde sauber dokumentieren und dort an Grenzen verweisen, wo schulmedizinische Abklärung sinnvoller ist. Einen Überblick zu <a href=\"/akupunktur-tcm-st-gallen/\">Akupunktur in St. Gallen</a>, Kosten und Krankenkasse findest du auf unserer Standort-Seite.</p><p>Wir behandeln an der Ursache, nicht nur am Symptom. Das heisst: Wir schauen uns dein gesamtes Beschwerdebild an, statt eine einzelne Stelle isoliert zu betrachten. Was das in der Praxis bedeutet, siehst du im nächsten Abschnitt.</p><h2>So läuft deine erste Behandlung ab</h2><p>Der erste Termin folgt einem klaren Ablauf. Du musst nichts vorbereiten ausser, falls vorhanden, deinen bisherigen Befunden oder einer Liste deiner Medikamente.</p><h3>1. Anamnese und Gespräch</h3><p>Wir nehmen uns Zeit für deine Geschichte. Seit wann bestehen die Beschwerden, was verschlimmert oder lindert sie, wie sieht dein Alltag aus, dein Schlaf, deine Verdauung, dein Stresslevel. Dieses Gespräch ist die Grundlage für alles Weitere und dauert beim ersten Termin deutlich länger als bei Folgeterminen.</p><h3>2. TCM-Diagnose</h3><p>Anschliessend folgt die Untersuchung. In der TCM gehören dazu unter anderem die Betrachtung der Zunge und das Tasten des Pulses. Diese Methoden liefern uns Hinweise auf Muster, die wir mit deinen Schilderungen abgleichen. Daraus entsteht ein Bild, das erklärt, warum deine Beschwerden bestehen.</p><h3>3. Behandlung</h3><p>Beim Erstgespräch besprechen wir, welche Methoden für dich passen. Häufig folgt direkt eine erste Behandlung, zum Beispiel mit Akupunktur. Die Nadeln sind sehr fein. Die meisten Menschen empfinden das Setzen als kurzes Ziehen oder Druck, danach verbleiben die Nadeln einige Minuten ruhend.</p><h3>4. Plan für die nächsten Schritte</h3><p>Zum Schluss bekommst du eine Einschätzung und einen Vorschlag, wie viele Termine sinnvoll sind und in welchem Abstand. Du entscheidest in Ruhe, ob und wie du weitermachst. Nichts läuft automatisch weiter.</p><h2>Womit Menschen zu uns nach St. Gallen kommen</h2><p>Die Gründe sind unterschiedlich, einige tauchen aber immer wieder auf. Dazu zählen Rückenschmerzen und Nackenschmerzen, Migräne und Kopfschmerzen, Schlafstörungen, Stress und Erschöpfung, Verdauungsbeschwerden sowie ein unerfüllter Kinderwunsch.</p><p>Viele kommen erst, nachdem sie schulmedizinisch abgeklärt wurden und nach einer ergänzenden Behandlung suchen. Genau dort setzt TCM oft an: als begleitende Methode, nicht als Ersatz für notwendige ärztliche Versorgung. Eine Übersicht der Beschwerden, die wir behandeln, findest du auf unserer <a href=\"/beschwerden/\">Beschwerden-Seite</a>.</p><h2>Erfahrungen: was du realistisch erwarten kannst</h2><p>Erfahrungen sind individuell, und seriöse Aussagen brauchen Ehrlichkeit statt Versprechen. Was wir aus dem Praxisalltag in St. Gallen beobachten:</p><p>Viele Patientinnen und Patienten berichten, dass sie sich nach dem ausführlichen Erstgespräch zum ersten Mal richtig gehört fühlen. Das liegt am Zeitrahmen, der bewusst grosszügiger ist als in vielen anderen Settings.</p><p>Wie schnell sich etwas verändert, hängt stark von der Beschwerde ab. Bei akuten Themen kann eine Wirkung früher spürbar sein, chronische Muster brauchen meist mehrere Sitzungen. Wir sagen offen, wenn TCM für dein Anliegen wenig beizutragen hat oder eine andere Abklärung sinnvoller ist.</p><p>Wer das erste Mal Akupunktur ausprobiert, hat oft Respekt vor den Nadeln. In der Rückmeldung ist das fast immer der Punkt, der sich als harmloser herausstellt als befürchtet.</p><h2>Krankenkasse und Kosten in St. Gallen</h2><p>Unsere Behandlungen sind EMR- und ASCA-anerkannt. Das ist die Voraussetzung dafür, dass viele Zusatzversicherungen die Kosten anteilig übernehmen. Ob und wie viel deine Versicherung zahlt, hängt von deinem konkreten Zusatz-Modell ab.</p><p>Praktischer Tipp: Frag bei deiner Krankenkasse nach, ob sie an EMR oder ASCA angeschlossene Therapien aus der Zusatzversicherung vergütet, und in welcher Höhe pro Jahr. Mehr dazu steht auf unserer Seite zur <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und Akupunktur</a>.</p><h2>Anfahrt zur Praxis in St. Gallen</h2><p>Unsere Praxis liegt zentral am Oberen Graben 22, mitten in der Altstadt nahe Stiftsbezirk und Marktplatz. Vom Bahnhof St. Gallen sind es rund fünf Minuten zu Fuss. Bus und Trolleybus halten direkt beim Bahnhof, und das Parkhaus Oberer Graben befindet sich gleich nebenan. Details zur Anfahrt findest du auf unserer <a href=\"/standorte/st-gallen/\">Standort-Seite St. Gallen</a>.</p><h2>Was die Forschung zur Akupunktur sagt</h2><p>Die Studienlage ist je nach Beschwerde unterschiedlich gut. Für einige Anwendungsbereiche gibt es solide Hinweise. Fachgesellschaften wie das britische NICE empfehlen Akupunktur etwa bei chronischen Schmerzen und zur Vorbeugung von Migräne. Übersichtsarbeiten der Cochrane Library deuten darauf hin, dass Akupunktur die Häufigkeit von Migräneattacken bei manchen Betroffenen verringern kann.</p><p>Wichtig bleibt: Forschungsergebnisse sind Durchschnittswerte, kein Versprechen für den Einzelfall. Wir ordnen die Evidenz für dein Anliegen ein, statt pauschale Aussagen zu machen.</p><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung, TCM.ch Kliniken St. Gallen. Quellen: National Institute for Health and Care Excellence (NICE), Leitlinien zu chronischen Schmerzen und Migräne. Cochrane Library, Übersichtsarbeiten zu Akupunktur. World Health Organization (WHO), Berichte zur traditionellen Medizin.</em></p>",
    "faqs": [
      {
        "q": "Wie läuft der erste Termin ab?",
        "a": "Du startest mit einem ausführlichen Gespräch zu deinen Beschwerden und deinem Alltag. Danach folgt die TCM-Diagnose mit Zungen- und Pulsbetrachtung, oft eine erste Behandlung und ein Vorschlag für die nächsten Schritte. Der Ersttermin dauert länger als Folgetermine."
      },
      {
        "q": "Tut Akupunktur weh?",
        "a": "Die Nadeln sind sehr fein. Die meisten Menschen spüren beim Setzen ein kurzes Ziehen oder leichten Druck, danach liegen die Nadeln ruhig. Starke Schmerzen gehören nicht dazu. Sag deiner Therapeutin jederzeit Bescheid, wenn etwas unangenehm ist."
      },
      {
        "q": "Übernimmt die Krankenkasse die Behandlung?",
        "a": "Unsere Behandlungen sind EMR- und ASCA-anerkannt, deshalb übernehmen viele Zusatzversicherungen einen Teil der Kosten. Wie viel genau, hängt von deinem Modell ab. Kläre die Deckung am besten vorab direkt mit deiner Versicherung."
      },
      {
        "q": "Brauche ich eine Überweisung?",
        "a": "Nein. Für die Zusatzversicherung ist in der Regel keine ärztliche Überweisung nötig. Bei ernsten oder unklaren Beschwerden empfehlen wir trotzdem eine ärztliche Abklärung, und wir verweisen dich darauf, wenn das sinnvoll ist."
      },
      {
        "q": "Wie viele Termine brauche ich?",
        "a": "Das hängt von der Beschwerde ab. Akute Themen sprechen oft schneller an, chronische Muster brauchen meist mehrere Sitzungen. Wir geben dir nach dem ersten Termin eine ehrliche Einschätzung, statt lange Pakete vorab zu verkaufen."
      }
    ],
    "related": [
      {
        "href": "/wissen/akupunktur-bei-nackenschmerzen/",
        "label": "Akupunktur bei Nackenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/migraene-tcm-warum-akupunktur-nicht-fuer-jeden/",
        "label": "Migräne und Akupunktur",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-winterthur-erfahrungen-ablauf",
    "ctaHref": "https://www.hwang.ch/standorte/winterthur",
    "ctaLabel": "Termin in Winterthur (Praxis Hwang)",
    "title": "Akupunktur in Winterthur: Ablauf, Erfahrungen und was dich erwartet",
    "metaDesc": "Wie eine TCM-Behandlung in Winterthur abläuft: Anamnese, Diagnose, erste Akupunktur und ehrliche Erfahrungen. Krankenkassenanerkannt, EMR und ASCA.",
    "region": "Winterthur",
    "excerpt": "Wie eine TCM-Behandlung in Winterthur abläuft: Anamnese, Diagnose, erste Akupunktur und ehrliche Erfahrungen. Krankenkassenanerkannt, EMR und ASCA.",
    "category": "Standort & Erfahrungen",
    "h1": "Akupunktur in Winterthur: Ablauf, Erfahrungen und was dich erwartet",
    "lead": "In Winterthur behandeln wir an der Marktgasse mit Akupunktur und klassischer TCM, EMR- und ASCA-anerkannt. Der erste Termin dauert rund 90 Minuten und beginnt mit einer ausführlichen Anamnese, nicht mit der Nadel. Wobei Akupunktur nachweislich helfen kann, wobei sie es nicht kann, und wann du zuerst zum Arzt gehst, liest du hier ehrlich zusammengefasst.",
    "readingTime": "7 Min.",
    "ctaTitle": "Termin in Winterthur vereinbaren?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-07-17",
    "dateModified": "2026-07-17",
    "lastReviewed": "2026-07-17",
    "bodyHtml": "<h2>Was TCM in Winterthur bei uns konkret heisst</h2><p>Traditionelle Chinesische Medizin ist mehr als Nadeln. Bei uns umfasst sie Akupunktur, bei Bedarf Schröpfen, Moxibustion und chinesische Kräuter, immer aufbauend auf einer individuellen Diagnose. In Winterthur arbeiten wir an der Marktgasse, mitten in der Altstadt und fussläufig vom Hauptbahnhof. Alle Therapeutinnen und Therapeuten sind EMR- und ASCA-registriert, das ist die Voraussetzung, damit deine Zusatzversicherung mitzahlt.</p><p>Wichtig vorweg: Wir machen keine Heilversprechen. Akupunktur ist bei einigen Beschwerden gut untersucht und wirksam, bei anderen ist die Datenlage dünn. Wir sagen dir vor der ersten Behandlung ehrlich, in welche Kategorie dein Anliegen fällt.</p><h2>Der erste Termin: Anamnese vor Nadel</h2><p>Der Ersttermin dauert bei uns rund 90 Minuten. Die meiste Zeit davon reden wir. Wir fragen nach deinen Beschwerden, deinem Schlaf, deiner Verdauung, deinem Stresslevel und deinem Zyklus. Dazu kommen zwei Diagnosewerkzeuge, die dir aus der Schulmedizin vielleicht fremd sind: die Zungendiagnose und die Pulsdiagnose. Beide geben uns Hinweise auf Muster, nach denen wir die Behandlung ausrichten.</p><p>Danach folgt oft schon die erste Akupunktur. Du liegst dabei entspannt, meist 20 bis 25 Minuten mit gesetzten Nadeln. Viele nicken dabei weg, und das ist völlig in Ordnung.</p><h2>Wie sich Akupunktur anfühlt</h2><p>Die Nadeln sind haarfein, dünner als eine Injektionsnadel. Beim Setzen spürst du an manchen Punkten fast nichts, an anderen ein kurzes Ziehen oder ein dumpfes Schweregefühl. In der TCM gilt dieses Schweregefühl als erwünschtes Zeichen, dass der Punkt anspricht. Scharfer oder anhaltender Schmerz gehört nicht dazu. Wenn eine Nadel unangenehm bleibt, sag es, wir korrigieren sie sofort.</p><h2>Wobei Menschen in Winterthur zu uns kommen</h2><p>Die häufigsten Anliegen an der Marktgasse sind Rücken- und Nackenschmerzen, <a href=\"/wissen/was-hilft-gegen-kopfschmerzen/\">Kopfschmerzen</a>, Schlafprobleme, Stress und Erschöpfung sowie Themen rund um Zyklus und Kinderwunsch.</p><p>Für chronische Schmerzen ist die Studienlage am besten. Eine grosse Analyse individueller Patientendaten von Vickers und Kollegen (2018) mit fast 21'000 Patientinnen und Patienten fand für chronische Rücken-, Nacken- und Kopfschmerzen sowie Kniearthrose einen messbaren Nutzen der Akupunktur gegenüber Scheinbehandlung und Standardversorgung. Der Effekt ist real, aber moderat, nicht magisch. Für Spannungskopfschmerz und Migräneprophylaxe stützen Cochrane-Übersichten den Einsatz ebenfalls, mit Wirkstärken vergleichbar mancher medikamentöser Prophylaxe.</p><p>Bei anderen Beschwerden ist die Evidenz schwächer, und dann sagen wir das. Mehr dazu, warum Akupunktur bei <a href=\"/wissen/akupunktur-bei-rueckenschmerzen/\">Rückenschmerzen</a> und <a href=\"/wissen/akupunktur-bei-nackenschmerzen/\">Nackenschmerzen</a> sinnvoll sein kann, findest du in den verlinkten Artikeln.</p><h2>Wie viele Sitzungen brauchst du?</h2><p>Für akute Beschwerden reichen oft wenige Behandlungen. Bei chronischen Themen planen wir in der Regel eine erste Serie von sechs bis zehn Sitzungen, meist ein- bis zweimal pro Woche zu Beginn. Nach etwa vier bis sechs Terminen sollte sich abzeichnen, ob Akupunktur bei dir anschlägt. Tut sie es nicht, hat es keinen Sinn, blind weiterzumachen, und wir sprechen offen über Alternativen.</p><h2>Kosten und Krankenkasse</h2><p>Eine Behandlung kostet bei uns nach dem anerkannten Tarif 590. Über die Zusatzversicherung übernehmen viele Kassen einen grossen Teil, oft 70 bis 90 Prozent bis zu einem Jahreslimit. Aus der Grundversicherung wird ambulante Akupunktur durch Naturheilpraktiker in der Regel nicht bezahlt. Was deine Kasse konkret übernimmt und welche Fehler dabei am häufigsten passieren, haben wir hier zusammengefasst: <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p><h2>Wann du zuerst ärztlich abklären solltest</h2><p>Akupunktur ergänzt die Schulmedizin, sie ersetzt sie nicht. Geh bitte zuerst zum Arzt oder in die Notaufnahme, wenn folgende Warnzeichen auftreten:</p><ul><li>Plötzliche, sehr starke Schmerzen ohne erkennbaren Auslöser</li><li>Rückenschmerzen mit Taubheit im Genital- oder Analbereich, Blasen- oder Darmschwäche</li><li>Neu aufgetretene Lähmungen, Sprach- oder Sehstörungen</li><li>Fieber, ungewollter Gewichtsverlust oder Nachtschweiss zusammen mit den Schmerzen</li><li>Der schlimmste Kopfschmerz deines Lebens, schlagartig einsetzend</li></ul><p>Diese Zeichen können auf ernsthafte Ursachen hinweisen, die rasch abgeklärt gehören. In solchen Fällen behandeln wir nicht, sondern schicken dich weiter.</p><h2>Unsere Praxis in Winterthur</h2><p>Du findest uns an der Marktgasse in der Winterthurer Altstadt, nur wenige Gehminuten vom Hauptbahnhof. Die Anreise mit dem ÖV ist unkompliziert, Parkhäuser gibt es in der Nähe. Termine kannst du online oder telefonisch vereinbaren. Alle Details zum Standort und zum Team findest du auf der <a href=\"/standorte/winterthur-marktgasse/\">Standortseite Winterthur</a>. Eine Übersicht aller Praxen von Zürich bis St. Gallen gibt es unter <a href=\"/akupunktur-in-der-naehe/\">Akupunktur in meiner Nähe</a>.</p>",
    "faqs": [
      {
        "q": "Muss ich für den ersten Termin etwas vorbereiten?",
        "a": "Nein, viel braucht es nicht. Iss vorher etwas Leichtes, komm nicht nüchtern und trag bequeme Kleidung. Bring eine Liste deiner Medikamente mit und, falls vorhanden, relevante Arztberichte. Plane für den Ersttermin rund 75 Minuten ein."
      },
      {
        "q": "Tut Akupunktur weh?",
        "a": "In der Regel nicht. Die Nadeln sind haarfein, an vielen Punkten spürst du sie kaum. Manchmal entsteht ein kurzes Ziehen oder ein dumpfes Schweregefühl, das in der TCM erwünscht ist. Scharfer Schmerz gehört nicht dazu, und wir korrigieren jede unangenehme Nadel sofort."
      },
      {
        "q": "Wie schnell wirkt Akupunktur?",
        "a": "Das ist individuell. Manche spüren nach der ersten Sitzung eine Erleichterung, bei chronischen Beschwerden zeigt sich der Trend meist nach vier bis sechs Terminen. Bleibt bis dahin jede Wirkung aus, macht Weitermachen wenig Sinn, und wir besprechen offen Alternativen."
      },
      {
        "q": "Zahlt meine Krankenkasse die Behandlung in Winterthur?",
        "a": "Über die Zusatzversicherung übernehmen viele Kassen einen grossen Teil, weil wir EMR- und ASCA-anerkannt sind. Die genaue Höhe hängt von deinem Vertrag und deinem Jahreslimit ab. Prüfe deine Zusatzversicherung vor dem Termin, wir helfen dir dabei gern weiter."
      },
      {
        "q": "Kann ich mit einer akuten Verletzung kommen?",
        "a": "Bei frischen Verletzungen, starkem Fieber oder plötzlichen neurologischen Ausfällen gehörst du zuerst zum Arzt. Akupunktur ist eine Ergänzung, kein Ersatz für die Notfallversorgung. Bei unklaren oder alarmierenden Beschwerden klären wir das mit dir und verweisen dich weiter."
      }
    ],
    "related": [
      {
        "href": "/wissen/akupunktur-winterthur-kosten/",
        "label": "Akupunktur Winterthur: Kosten",
        "cat": "Artikel"
      },
      {
        "href": "/akupunktur-in-der-naehe/",
        "label": "Akupunktur in meiner Nähe",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/akupunktur-bei-rueckenschmerzen/",
        "label": "Akupunktur bei Rückenschmerzen",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "haeufige-infekte-immunsystem",
    "title": "Häufige Infekte und Immunsystem: Was TCM leisten kann",
    "metaDesc": "Häufige Erkältungen und Infektanfälligkeit: Was Akupunktur und chinesische Kräuter ehrlich leisten, welche Hebel wirklich wirken und wann du ärztlich abklärst.",
    "region": "Schweizweit",
    "excerpt": "Häufige Erkältungen und Infektanfälligkeit: Was Akupunktur und chinesische Kräuter ehrlich leisten, welche Hebel wirklich wirken und wann du ärztlich abklärst.",
    "category": "Beschwerden verstehen",
    "h1": "Häufige Infekte und Immunsystem: Was TCM leisten kann",
    "lead": "Wer mehrmals pro Jahr eine Erkältung nach der anderen hat, sucht oft nach einem Weg, das Immunsystem zu stärken. Die TCM sieht dahinter eine geschwächte äussere Abwehr. Was Akupunktur und chinesische Kräuter hier ehrlich leisten können, ist begrenzt. Die grössten Hebel sind Schlaf, Ernährung, Bewegung und Stress. Wann häufige Infekte ärztlich abgeklärt gehören, liest du weiter unten.",
    "readingTime": "6 Min.",
    "ctaTitle": "Infektanfälligkeit abklären lassen?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-12",
    "dateModified": "2026-08-12",
    "lastReviewed": "2026-08-12",
    "bodyHtml": "<h2>Was «häufige Infekte» eigentlich heisst</h2><p>Erwachsene haben im Schnitt zwei bis vier Erkältungen pro Jahr, Kinder deutlich mehr. Das ist normal und kein Zeichen einer Schwäche. Wer allerdings in kurzer Zeit einen Infekt nach dem anderen durchmacht, sich zwischen den Erkältungen nie ganz erholt oder auffällig lange braucht, um wieder fit zu werden, spürt zu Recht, dass etwas aus dem Gleichgewicht ist.</p><p>Bevor du nach Nadeln oder Kräutern greifst, lohnt der ehrliche Blick auf die Ursachen. Sehr oft stecken dahinter nicht das Immunsystem selbst, sondern chronischer Schlafmangel, dauerhafter Stress, einseitige Ernährung oder ein Nährstoffmangel. Genau dort liegen auch die wirksamsten Ansätze.</p><h2>Wie die TCM häufige Infekte betrachtet</h2><p>Die Traditionelle Chinesische Medizin beschreibt eine äussere Abwehrschicht des Körpers. Ist sie geschwächt, dringen nach diesem Modell äussere Einflüsse wie Wind und Kälte leichter ein, und man wird anfälliger für Erkältungen. Wichtig: Das ist ein Erklärungsmodell der TCM, kein wissenschaftlich belegter Mechanismus. Wir nennen es so, weil es die Behandlungslogik der TCM verständlich macht, nicht weil es die Biologie deines Immunsystems beschreibt.</p><p>In der Praxis leiten wir daraus ab, worauf wir achten: stabiler Schlaf, warme statt kalter Nahrung in der kühlen Jahreszeit, ausreichend Erholung. Vieles davon deckt sich mit dem, was auch die Schulmedizin empfiehlt.</p><h2>Was Akupunktur und Kräuter hier ehrlich leisten</h2><p>Hier müssen wir klar sein: Für die Vorbeugung von Erkältungen durch Akupunktur oder chinesische Kräuter ist die Studienlage dünn. Eine Cochrane-Übersicht zu chinesischen Kräutern bei der gewöhnlichen Erkältung kam zum Schluss, dass die vorhandenen Studien für eine klare Empfehlung nicht ausreichen, weil die Qualität zu niedrig ist. Auch für Akupunktur gibt es keinen überzeugenden Nachweis, dass sie Erkältungen verhindert.</p><p>Für einzelne Kräuter wie Astragalus gibt es Hinweise auf immunmodulierende Effekte aus kleineren Studien, aber keine belastbaren grossen Belege beim Menschen. Wir setzen solche Kräuter deshalb unterstützend und individuell ein, nicht als Versprechen. Wenn dein Ziel ist, im Herbst weniger krank zu werden, ist die ehrliche Antwort: TCM kann begleitend sinnvoll sein, die verlässlicheren Effekte kommen aber aus deinem Alltag.</p><h2>Die eigentlichen Hebel: Schlaf, Ernährung, Bewegung, Stress</h2><p><strong>Schlaf.</strong> Schlafmangel erhöht nachweislich die Infektanfälligkeit. In einer bekannten Studie von Prather und Kollegen (2015) erkrankten Personen, die weniger als sechs Stunden schliefen, deutlich häufiger nach Kontakt mit einem Erkältungsvirus als jene mit sieben Stunden oder mehr. Regelmässiger, ausreichender Schlaf ist der wirksamste Einzelhebel, den du selbst in der Hand hast.</p><p><strong>Ernährung.</strong> Eine abwechslungsreiche Kost mit genügend Gemüse, Protein und wenig stark verarbeiteten Produkten unterstützt die normale Immunfunktion. Achte in der dunklen Jahreszeit auf deinen Vitamin-D-Status, ein Mangel ist in der Schweiz im Winter verbreitet und lässt sich einfach über das Blut abklären.</p><p><strong>Bewegung.</strong> Moderate, regelmässige Bewegung wirkt sich günstig auf die Abwehr aus. Übertreibe es nicht, denn sehr intensive Belastung ohne Erholung kann kurzfristig sogar das Gegenteil bewirken.</p><p><strong>Stress.</strong> Chronischer Stress schwächt die Immunantwort. Hier setzt auch die TCM an, weil Entspannung und ein ruhigerer Nervenzustand die Regeneration fördern. Ob über Akupunktur, Atemübungen oder schlicht mehr Pausen, ist zweitrangig, Hauptsache es passt in deinen Alltag.</p><h2>Wann du ärztlich abklären solltest</h2><p>Häufige Infekte sind meistens harmlos. Es gibt aber Warnzeichen, bei denen eine ärztliche Abklärung gehört, weil eine ernsthafte Ursache dahinterstecken kann:</p><ul><li>Mehr als vier bis sechs schwere Infekte pro Jahr beim Erwachsenen, die dich richtig aus der Bahn werfen</li><li>Infekte, die immer wieder an derselben Stelle auftreten, etwa wiederkehrende Lungenentzündungen oder Nebenhöhlenentzündungen</li><li>Infekte, die trotz Behandlung nicht abheilen oder mit ungewöhnlichen Erregern einhergehen</li><li>Begleitend ungewollter Gewichtsverlust, anhaltendes Fieber, Nachtschweiss oder auffällige Müdigkeit</li><li>Bekannte Grunderkrankung, Immunsuppression oder Chemotherapie</li></ul><p>Solche Muster können auf einen Immundefekt oder eine andere Erkrankung hinweisen und gehören in ärztliche Hände. Wer bereits Immunsuppressiva nimmt, findet die Terminfrage unter <a href=\"/gesundheitsbibliothek/fragen/akupunktur-immunsuppression/\">Akupunktur unter Immunsuppression</a> und die Frage nach Kräuterpräparaten unter <a href=\"/gesundheitsbibliothek/fragen/tcm-kraeuter-immunsuppressiva/\">TCM-Kräuter unter Immunsuppressiva</a>. TCM ersetzt diese Abklärung nicht, sie kann sie höchstens begleiten.</p><h2>So gehen wir vor</h2><p>In der Anamnese schauen wir zuerst auf deinen Alltag: Schlaf, Ernährung, Stress, Bewegung. Wenn wir vermeidbare Ursachen finden, sprechen wir sie an, bevor wir behandeln. Zeigen sich Warnzeichen, verweisen wir dich zur Abklärung. Passt der Rahmen, kann eine begleitende TCM-Behandlung mit Akupunktur und individuell abgestimmten Kräutern sinnvoll sein, ohne überzogene Versprechen. Eine Übersicht unserer Standorte findest du unter <a href=\"/akupunktur-in-der-naehe/\">Akupunktur in meiner Nähe</a>. Was die Krankenkasse übernimmt, steht unter <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p>",
    "faqs": [
      {
        "q": "Wie viele Erkältungen pro Jahr sind normal?",
        "a": "Bei Erwachsenen gelten zwei bis vier Erkältungen pro Jahr als normal, bei kleinen Kindern deutlich mehr. Erst wenn Infekte auffällig häufig, schwer oder langwierig sind und du dich nie richtig erholst, lohnt ein genauerer Blick auf Ursachen und gegebenenfalls eine ärztliche Abklärung."
      },
      {
        "q": "Kann TCM mein Immunsystem stärken?",
        "a": "TCM kann begleitend unterstützen, vor allem indem sie Schlaf, Stress und Erholung in den Fokus rückt. Ein wissenschaftlich belegter Schutz vor Erkältungen durch Akupunktur oder Kräuter besteht aber nicht. Die verlässlichsten Effekte kommen aus deinem Alltag, nicht aus einer einzelnen Behandlung."
      },
      {
        "q": "Welche Kräuter werden bei Infektanfälligkeit eingesetzt?",
        "a": "In der TCM wird häufig Astragalus verwendet, meist in individuellen Rezepturen. Für einzelne Effekte gibt es Hinweise aus kleineren Studien, aber keine grossen belastbaren Belege. Kräuter setzen wir unterstützend und individuell ein, nie als Ersatz für eine ärztliche Abklärung."
      },
      {
        "q": "Was hilft wirklich gegen häufige Erkältungen?",
        "a": "Am meisten bringt ausreichend Schlaf, eine abwechslungsreiche Ernährung, moderate Bewegung und weniger Dauerstress. Ein Vitamin-D-Mangel sollte im Winter abgeklärt werden. Diese Grundlagen wirken stärker als jede einzelne Behandlung, und die TCM kann sie sinnvoll ergänzen."
      },
      {
        "q": "Wann sollte ich zum Arzt statt zur TCM?",
        "a": "Bei sehr häufigen oder schweren Infekten, wiederkehrenden Lungen- oder Nebenhöhlenentzündungen, Infekten die nicht abheilen, oder Begleitzeichen wie Gewichtsverlust, Fieber und Nachtschweiss gehörst du zuerst zum Arzt. Solche Muster können auf eine ernsthafte Ursache hinweisen, die abgeklärt werden muss."
      }
    ],
    "related": [
      { "href": "/beschwerden/immunschwaeche/", "label": "Immunschwäche", "cat": "Beschwerde" },
      {
        "href": "/akupunktur-in-der-naehe/",
        "label": "Akupunktur in meiner Nähe",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "akupunktur-winterthur-kosten",
    "ctaHref": "https://www.hwang.ch/standorte/winterthur",
    "ctaLabel": "Termin in Winterthur (Praxis Hwang)",
    "title": "Akupunktur Winterthur: Kosten, Tarif 590 und Krankenkasse",
    "metaDesc": "Was Akupunktur in Winterthur kostet: Tarif 590, Erstkonsultation und Folgebehandlung, was die Zusatzversicherung übernimmt und wie du die Rechnung einreichst.",
    "region": "Winterthur",
    "excerpt": "Was Akupunktur in Winterthur kostet: Tarif 590, Erstkonsultation und Folgebehandlung, was die Zusatzversicherung übernimmt und wie du die Rechnung einreichst.",
    "category": "TCM in der Schweiz",
    "h1": "Akupunktur Winterthur: Kosten, Tarif 590 und Krankenkasse",
    "lead": "Akupunktur in Winterthur rechnen wir nach dem anerkannten Tarif 590 ab, abgerechnet wird pro Fünf-Minuten-Einheit. Eine Erstkonsultation dauert rund 90 Minuten, eine Folgebehandlung 30 bis 60 Minuten. Über die Zusatzversicherung übernehmen viele Kassen einen grossen Teil, weil wir EMR- und ASCA-anerkannt sind. Aus der Grundversicherung wird Akupunktur durch Naturheilpraktiker in der Regel nicht bezahlt. Was du konkret zahlst und wie du das vor dem Termin prüfst, steht hier.",
    "readingTime": "7 Min.",
    "ctaTitle": "Kosten vorab klären?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-07-18",
    "dateModified": "2026-07-18",
    "lastReviewed": "2026-07-18",
    "bodyHtml": "<h2>Wie sich der Preis in Winterthur zusammensetzt</h2><p>Wir rechnen nach Tarif 590 ab, dem anerkannten Tarif für Komplementärmedizin in der Schweiz. Abgerechnet wird nicht pauschal pro Sitzung, sondern in Zeiteinheiten von fünf Minuten. Das klingt bürokratisch, ist für dich aber transparent: Du zahlst die Zeit, die tatsächlich für dich aufgewendet wird, und nicht mehr.</p><p>Was den Preis bestimmt, ist also vor allem die Dauer. Ein Ersttermin ist teurer als eine Folgebehandlung, weil die Anamnese Zeit braucht. Kommen chinesische Kräuter dazu, werden diese separat verrechnet, ebenso wie die Rezeptur selbst. Wir sagen dir vor der Behandlung, womit du rechnen musst. Überraschungen auf der Rechnung gehören nicht zu unserem Verständnis von Praxis.</p><h2>Erstkonsultation und Folgebehandlung</h2><p><strong>Erstkonsultation:</strong> 60 bis 75 Minuten. Enthalten sind die ausführliche Anamnese, Zungen- und Pulsdiagnose, das Behandlungskonzept und in der Regel die erste Akupunktur.</p><p><strong>Folgebehandlung:</strong> meist 30 bis 60 Minuten, je nach Beschwerdebild. Kurze Rücksprache, dann Behandlung.</p><p><strong>Kräutertherapie:</strong> Die Beratung läuft über den Zeittarif, die Rezeptur und die Kräuter kommen als Materialkosten dazu. Was das monatlich bedeutet, besprechen wir offen, bevor du dich entscheidest.</p><p>Den genauen Frankenbetrag für deine geplante Behandlungsdauer nennen wir dir gern telefonisch oder beim Ersttermin, bevor behandelt wird.</p><h2>Was die Krankenkasse übernimmt</h2><p>Der entscheidende Punkt: Akupunktur durch Naturheilpraktikerinnen und Naturheilpraktiker läuft in der Schweiz über die <strong>Zusatzversicherung</strong>, nicht über die Grundversicherung. Aus der Grundversicherung wird Akupunktur nur bezahlt, wenn sie von einer Ärztin oder einem Arzt mit entsprechender Weiterbildung durchgeführt wird.</p><p>Weil wir EMR- und ASCA-registriert sind, erfüllen wir die Voraussetzung, die praktisch alle Zusatzversicherungen verlangen. Viele Kassen übernehmen dann einen grossen Teil der Kosten, häufig 70 bis 90 Prozent, begrenzt durch ein Jahreslimit. Wie hoch dieses Limit ist, hängt komplett von deinem Vertrag ab und reicht je nach Modell von wenigen hundert bis zu mehreren tausend Franken pro Jahr.</p><p>Was dabei am häufigsten schiefgeht und worauf du bei deiner Police achten solltest, haben wir national zusammengefasst: <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM, Stand 2026</a>.</p><h2>In drei Schritten vorab klären</h2><ol><li><strong>Police prüfen.</strong> Schau nach, ob du eine Zusatzversicherung für Komplementär- oder Alternativmedizin hast. Steht dort nichts, zahlt die Kasse nichts.</li><li><strong>Bei der Kasse anrufen.</strong> Frag konkret nach: Prozentsatz der Übernahme, Jahreslimit, und ob EMR oder ASCA verlangt wird. Notier dir Datum und Name der Auskunft.</li><li><strong>Uns Bescheid geben.</strong> Nenn uns beim Termin deine Kasse. Wir stellen die Rechnung so aus, dass du sie direkt einreichen kannst.</li></ol><p>Wichtig: Verbindliche Auskunft gibt nur deine Krankenkasse. Wir kennen die üblichen Muster, aber nicht deinen Vertrag. Unser <a href=\"/krankenkassen/\">Überblick zu TCM und Krankenkasse</a> hilft dir, die Fragen für das Gespräch vorzubereiten.</p><h2>Rechnung, Einreichen und Rückerstattung</h2><p>Du bekommst die Rechnung von uns und bezahlst sie zunächst selbst. Danach reichst du sie bei deiner Zusatzversicherung ein, die den vertraglich vereinbarten Anteil zurückerstattet. Unsere Rechnungen enthalten alle Angaben, die die Kassen verlangen, inklusive EMR- beziehungsweise ASCA-Nummer und Tarifpositionen. Ein Arztzeugnis oder eine Überweisung brauchst du bei uns nicht.</p><p>Wie lange die Rückerstattung dauert, ist von Kasse zu Kasse verschieden, meist einige Wochen.</p><h2>Wie viele Sitzungen musst du einplanen?</h2><p>Für die Budgetfrage ist die Anzahl entscheidender als der Einzelpreis. Bei akuten Beschwerden reichen oft wenige Termine. Bei chronischen Themen planen wir in der Regel eine erste Serie von sechs bis zehn Sitzungen. Nach vier bis sechs Behandlungen sollte sich zeigen, ob Akupunktur bei dir anschlägt. Tut sie es nicht, sagen wir das und behandeln nicht einfach weiter. Das ist auch für dein Budget die ehrlichere Variante.</p><p>Rechne für deine Planung also nicht mit einer Sitzung, sondern mit einer Serie, und leg dir dein Jahreslimit daneben.</p><h2>Kosten sind kein Grund, gar nicht anzufangen</h2><p>Wenn du unsicher bist, ob sich der Aufwand lohnt, ruf uns an. Wir sagen dir vorab ehrlich, ob dein Anliegen zu den Bereichen gehört, in denen Akupunktur gut untersucht ist, oder ob die Datenlage dünn ist. Wie eine Behandlung bei uns abläuft, liest du unter <a href=\"/wissen/tcm-winterthur-erfahrungen-ablauf/\">Akupunktur in Winterthur: Ablauf und Erfahrungen</a>. Unsere Praxis findest du an der Marktgasse in der Altstadt, wenige Gehminuten vom Hauptbahnhof: <a href=\"/standorte/winterthur-marktgasse/\">Standort Winterthur</a>.</p>",
    "faqs": [
      {
        "q": "Was kostet eine Akupunktur-Sitzung in Winterthur?",
        "a": "Wir rechnen nach Tarif 590 in Zeiteinheiten von fünf Minuten ab, der Preis richtet sich also nach der Dauer. Eine Erstkonsultation dauert rund 90 Minuten, eine Folgebehandlung meist 30 bis 60 Minuten. Den konkreten Betrag für deine geplante Behandlung nennen wir dir vorab."
      },
      {
        "q": "Zahlt die Grundversicherung Akupunktur?",
        "a": "In der Regel nicht. Aus der Grundversicherung wird Akupunktur nur übernommen, wenn sie ärztlich mit entsprechender Weiterbildung durchgeführt wird. Bei Naturheilpraktikerinnen und Naturheilpraktikern läuft die Vergütung über die Zusatzversicherung für Komplementärmedizin."
      },
      {
        "q": "Wie viel übernimmt die Zusatzversicherung?",
        "a": "Das hängt von deinem Vertrag ab. Häufig sind 70 bis 90 Prozent bis zu einem jährlichen Limit, das je nach Modell stark variiert. Ruf vor dem Termin bei deiner Kasse an und frag nach Prozentsatz, Jahreslimit und ob EMR oder ASCA verlangt wird."
      },
      {
        "q": "Brauche ich eine ärztliche Überweisung?",
        "a": "Nein. Für eine Behandlung bei uns brauchst du weder Überweisung noch Arztzeugnis. Du kannst direkt einen Termin vereinbaren. Prüfe nur vorher, ob deine Zusatzversicherung eigene Bedingungen stellt, das ist von Kasse zu Kasse unterschiedlich."
      },
      {
        "q": "Wie reiche ich die Rechnung ein?",
        "a": "Du bezahlst die Rechnung zuerst selbst und reichst sie danach bei deiner Zusatzversicherung ein. Unsere Rechnungen enthalten alle nötigen Angaben inklusive EMR- oder ASCA-Nummer und Tarifpositionen. Die Rückerstattung dauert je nach Kasse meist einige Wochen."
      }
    ],
    "related": [
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/tcm-winterthur-erfahrungen-ablauf/",
        "label": "Akupunktur in Winterthur: Ablauf",
        "cat": "Artikel"
      },
      {
        "href": "/akupunktur-in-der-naehe/",
        "label": "Akupunktur in meiner Nähe",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/chinesische-kraeutertherapie-winterthur/",
        "label": "Chinesische Kräutertherapie in Winterthur",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "chinesische-kraeutertherapie-winterthur",
    "ctaHref": "https://www.hwang.ch/standorte/winterthur",
    "ctaLabel": "Termin in Winterthur (Praxis Hwang)",
    "title": "Chinesische Kräutertherapie in Winterthur: Ablauf, Kosten und Sicherheit",
    "metaDesc": "Chinesische Kräuter in Winterthur: wie eine Rezeptur entsteht, wie die Einnahme abläuft, was sie kostet, was die Kasse übernimmt und worauf du bei Wechselwirkungen achten musst.",
    "region": "Winterthur",
    "excerpt": "Chinesische Kräuter in Winterthur: wie eine Rezeptur entsteht, wie die Einnahme abläuft, was sie kostet, was die Kasse übernimmt und worauf du bei Wechselwirkungen achten musst.",
    "category": "TCM in der Schweiz",
    "h1": "Chinesische Kräutertherapie in Winterthur: Ablauf, Kosten und Sicherheit",
    "lead": "Chinesische Kräutertherapie ist neben der Akupunktur die zweite Säule der TCM und arbeitet mit individuell zusammengestellten Rezepturen statt mit Nadeln. In Winterthur beraten wir dazu an der Marktgasse. Eine Rezeptur wird nach Anamnese, Zungen- und Pulsdiagnose erstellt und im Verlauf angepasst. Was die Kräuter leisten können, wo die Evidenz dünn ist, was sie kosten und wann du die Finger davon lassen solltest, steht hier.",
    "readingTime": "8 Min.",
    "ctaTitle": "Kräuterberatung in Winterthur?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-07-18",
    "dateModified": "2026-07-18",
    "lastReviewed": "2026-07-18",
    "bodyHtml": "<h2>Was chinesische Kräutertherapie ist</h2><p>In der Traditionellen Chinesischen Medizin steht die <a href=\"/therapien/kraeutertherapie/\">Kräutertherapie</a> gleichberechtigt neben der Akupunktur. In China gilt sie sogar als die wichtigere der beiden. Gearbeitet wird nicht mit einem einzelnen Mittel, sondern mit einer Rezeptur aus meist acht bis fünfzehn Einzelkräutern, die aufeinander abgestimmt sind. Ein Teil der Rezeptur zielt auf dein Hauptthema, andere Bestandteile stützen die Verträglichkeit oder gleichen Wirkungen aus.</p><p>Entscheidend ist: Es gibt kein Standardmittel gegen Schlafprobleme oder Verdauungsbeschwerden. Zwei Personen mit derselben Diagnose bekommen bei uns unterschiedliche Rezepturen, weil die TCM nicht das Symptom behandelt, sondern das Muster dahinter.</p><p>Ob für dich eher Nadeln oder eine Rezeptur infrage kommen, erklärt der Vergleich <a href=\"/wissen/akupunktur-oder-kraeutertherapie/\">Akupunktur oder Kräutertherapie</a>.</p><h2>Wie eine Beratung in Winterthur abläuft</h2><p>Der Ablauf ähnelt dem Ersttermin für Akupunktur. Wir nehmen uns 60 bis 75 Minuten, fragen ausführlich nach Beschwerden, Schlaf, Verdauung, Energie, Stress und Zyklus, und ergänzen das mit Zungen- und Pulsdiagnose. Erst danach stellen wir eine Rezeptur zusammen.</p><p>Du bekommst die Kräuter in der Regel als Granulat, das du in heissem Wasser auflöst und trinkst. Das ist unkomplizierter als der klassische Dekokt, bei dem Rohkräuter gekocht werden. Dekokte sind möglich, wenn du es traditionell willst, brauchen aber täglich Zeit. Was die Darreichungsformen unterscheidet, steht unter <a href=\"/wissen/tcm-granulat-dekokt-tabletten/\">Granulat, Dekokt oder Tabletten</a>.</p><p>Nach zwei bis vier Wochen sehen wir uns wieder und passen die Rezeptur an. Diese Anpassung ist kein Zeichen, dass etwas schiefgelaufen ist, sondern Teil der Methode.</p><h2>Wie es schmeckt, ehrlich gesagt</h2><p>Bitter, erdig, ungewohnt. Die meisten finden den Geschmack anfangs unangenehm und gewöhnen sich innerhalb einer Woche daran. Wer partout nicht mag, kann auf Kapseln oder Tabletten ausweichen, allerdings sind diese weniger flexibel anpassbar. Wir sagen dir das vorher, damit du dich nicht durch etwas quälst, das auch anders geht.</p><h2>Wobei Kräuter in unserer Praxis eingesetzt werden</h2><p>Am häufigsten kommen Menschen mit Verdauungsbeschwerden, Schlafproblemen, Erschöpfung, Hautthemen sowie Zyklus- und Wechseljahrbeschwerden zu uns. Bei Kinderwunsch begleiten wir häufig mit Kräutern zusätzlich zur Akupunktur.</p><p>Zur Evidenz müssen wir ehrlich sein. Für einzelne Anwendungsgebiete gibt es Hinweise aus klinischen Studien, etwa für bestimmte Rezepturen beim Reizdarmsyndrom. Insgesamt ist die Studienlage zur chinesischen Kräutertherapie aber uneinheitlich, viele Untersuchungen sind klein oder methodisch schwach, und Cochrane-Übersichten kommen für die meisten Indikationen zum Schluss, dass die Datenlage für klare Empfehlungen nicht ausreicht. Wir arbeiten mit Kräutern, weil wir in der Praxis regelmässig gute Verläufe sehen, nicht weil die Studienlage eindeutig wäre. Wer dir etwas anderes erzählt, verkauft dir etwas.</p><h2>Sicherheit, Qualität und Wechselwirkungen</h2><p>Der Punkt, an dem wir am wenigsten Kompromisse machen. Wir beziehen ausschliesslich von Schweizer Lieferanten, die ihre Chargen auf Schwermetalle, Pestizide und Verfälschungen prüfen lassen. Chinesische Kräuter aus unklarer Quelle, aus dem Internet oder aus dem Ferienkoffer solltest du nicht einnehmen. Worauf du bei <a href=\"/wissen/chinesische-kraeuter-qualitaet-schweiz/\">Qualität und Zulassung in der Schweiz</a> achten kannst und was vor einem <a href=\"/wissen/chinesische-kraeuter-online-kaufen-oder-verordnen/\">Onlinekauf</a> wichtig ist, haben wir separat zusammengefasst. Verunreinigungen und falsch deklarierte Pflanzen sind ein reales Problem.</p><p>Kräuter sind wirksam, und damit können sie auch mit Medikamenten interagieren. Sag uns immer, was du sonst einnimmst, insbesondere bei Blutverdünnern, Immunsuppressiva, Schilddrüsen- oder Krebsmedikamenten. In Schwangerschaft und Stillzeit gilt besondere Vorsicht, hier verschreiben wir nur sehr zurückhaltend und nach klarer Abwägung. Bei bestehender Leber- oder Nierenerkrankung sprechen wir vorher mit dir über die Risiken.</p><p>Wenn dir während der Einnahme übel wird, du Hautreaktionen bekommst oder dich schlechter fühlst, setz ab und melde dich. Das ist selten, aber es kommt vor.</p><h2>Kosten und Krankenkasse</h2><p>Zwei Posten: die Beratung und die Kräuter selbst. Die Beratung rechnen wir nach Tarif 590 nach Behandlungsdauer ab, wie bei der Akupunktur auch. Die Kräuter kommen als Materialkosten dazu und laufen über die Rezeptur.</p><p>Bei der Zusatzversicherung ist wichtig zu wissen: Viele Kassen übernehmen die Konsultation, aber nicht oder nur teilweise die Kräuter selbst. Das überrascht Patientinnen und Patienten regelmässig. Frag deine Kasse vor dem Start konkret nach beiden Posten. Details zur Kostenlogik in Winterthur findest du unter <a href=\"/wissen/akupunktur-winterthur-kosten/\">Akupunktur Winterthur: Kosten und Krankenkasse</a>, die nationalen Regeln stehen unter <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p><h2>Wann du zuerst ärztlich abklären solltest</h2><p>Kräutertherapie ist eine Ergänzung, kein Ersatz für Diagnostik. Geh zuerst zum Arzt bei ungewolltem Gewichtsverlust, Blut im Stuhl oder Urin, anhaltendem Fieber, neu aufgetretenen starken Schmerzen oder wenn sich bestehende Beschwerden deutlich verschlechtern. Setz laufende Medikamente nie eigenmächtig ab, um Platz für Kräuter zu machen. Wenn wir bei dir Warnzeichen sehen, behandeln wir nicht, sondern verweisen weiter.</p><h2>Praxis Winterthur</h2><p>Du findest uns an der Marktgasse in der Winterthurer Altstadt, wenige Gehminuten vom Hauptbahnhof. Wie ein Ersttermin bei uns abläuft, liest du unter <a href=\"/wissen/tcm-winterthur-erfahrungen-ablauf/\">Akupunktur in Winterthur: Ablauf und Erfahrungen</a>. Alle Angaben zum Standort und zum Team stehen auf der <a href=\"/standorte/winterthur-marktgasse/\">Standortseite Winterthur</a>.</p>",
    "faqs": [
      {
        "q": "Wie lange muss ich chinesische Kräuter nehmen?",
        "a": "Das hängt vom Anliegen ab. Bei akuten Themen sind es oft zwei bis vier Wochen, bei chronischen Beschwerden planen wir eher zwei bis drei Monate mit regelmässiger Anpassung der Rezeptur. Nach etwa vier Wochen sollte sich abzeichnen, ob die Richtung stimmt."
      },
      {
        "q": "Kann ich Kräuter zusammen mit meinen Medikamenten einnehmen?",
        "a": "Nicht ohne Rücksprache. Chinesische Kräuter sind wirksam und können mit Medikamenten interagieren, besonders mit Blutverdünnern, Immunsuppressiva sowie Schilddrüsen- und Krebsmedikamenten. Bring eine vollständige Liste deiner Medikamente mit, wir klären das vor der ersten Rezeptur."
      },
      {
        "q": "Schmecken chinesische Kräuter wirklich so schlecht?",
        "a": "Sie schmecken bitter und erdig, das lässt sich nicht schönreden. Die meisten gewöhnen sich innerhalb einer Woche daran. Wenn es gar nicht geht, gibt es Kapseln oder Tabletten als Alternative, die allerdings weniger flexibel an deinen Verlauf angepasst werden können."
      },
      {
        "q": "Zahlt die Krankenkasse die Kräuter?",
        "a": "Häufig übernimmt die Zusatzversicherung die Konsultation, aber die Kräuter selbst nur teilweise oder gar nicht. Das ist von Vertrag zu Vertrag verschieden. Frag deine Kasse vor dem Start konkret nach beiden Posten, Beratung und Material, damit du nicht überrascht wirst."
      },
      {
        "q": "Sind chinesische Kräuter sicher?",
        "a": "Bei geprüfter Qualität und fachlicher Verschreibung sind sie in der Regel gut verträglich. Wir beziehen ausschliesslich von Schweizer Lieferanten mit Chargenprüfung. Finger weg von Kräutern aus unklarer Quelle oder aus dem Internet, dort sind Verunreinigungen und falsche Deklarationen ein reales Problem."
      }
    ],
    "related": [
      {
        "href": "/wissen/tcm-winterthur-erfahrungen-ablauf/",
        "label": "Akupunktur in Winterthur: Ablauf",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/akupunktur-winterthur-kosten/",
        "label": "Akupunktur Winterthur: Kosten",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "akupunktur-bei-heuschnupfen",
    "title": "Akupunktur bei Heuschnupfen: Studienlage & Nutzen",
    "metaDesc": "Akupunktur bei Heuschnupfen: Was zeigt die ACUSAR-Studie? Lies, welche Fragen zum Behandlungsbeginn und zur ärztlichen Abklärung wichtig sind.", "region": "Schweizweit", "excerpt": "Was die ACUSAR-Studie zur Akupunktur bei Heuschnupfen zeigt, wann du mit der Behandlung beginnen solltest und wann du besser zum Arzt gehst.",
    "category": "Beschwerden verstehen",
    "h1": "Akupunktur bei Heuschnupfen: Was die Studienlage zeigt und für wen es sinnvoll ist",
    "lead": "Die ehrliche Antwort: Es gibt für Heuschnupfen tatsächlich gute Studien zur Akupunktur, besser als bei vielen anderen Beschwerden. Sie zeigen einen messbaren, aber moderaten Effekt. Akupunktur ersetzt deine Notfallmedikation nicht, sie kann den Bedarf danach aber senken. Dieser Artikel erklärt dir, was die Forschung wirklich belegt, wann eine Behandlung Sinn ergibt und wann du besser zum Arzt gehst.",
    "readingTime": "9 Min.",
    "ctaTitle": "Heuschnupfen abklären lassen?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-13",
    "dateModified": "2026-06-13",
    "lastReviewed": "2026-06-13",
    "bodyHtml": "<p>Wenn im Frühling die Birken blühen oder im Sommer die Gräser, beginnt für viele dieselbe Routine: laufende Nase, juckende Augen, Niesattacken, ein dumpfer Kopf. Antihistaminika helfen, machen aber manche müde, und nicht jeder will sie über Wochen schlucken. Genau dann taucht oft die Frage auf, ob Akupunktur eine Alternative ist.</p><h2>Was bei Heuschnupfen im Körper passiert</h2><p><a href=\"/beschwerden/allergien-heuschnupfen/\">Heuschnupfen</a>, medizinisch saisonale allergische Rhinitis, ist eine Überreaktion deines Immunsystems auf eigentlich harmlose Pollen. Dein Körper stuft Birken-, Gräser- oder Beifusspollen fälschlich als Bedrohung ein und schüttet Histamin aus. Die Folge kennst du: Die Schleimhäute in Nase und Augen schwellen an, jucken und sondern Sekret ab.</p><p>In der Schweiz ist etwa jede fünfte Person betroffen, und die Zahl steigt. Mit den wärmeren Jahren verlängert sich die Pollensaison, manche reagieren heute über Monate statt Wochen. Unbehandelt kann sich aus einem Heuschnupfen mit der Zeit ein allergisches Asthma entwickeln, der sogenannte Etagenwechsel. Das ist einer der Gründe, warum man die Beschwerden ernst nehmen und nicht nur wegdrücken sollte.</p><h2>Was die Forschung zeigt</h2><p>Die wichtigste Untersuchung ist die ACUSAR-Studie, geleitet von Benno Brinkhaus an der Charité Berlin und 2013 in den Annals of Internal Medicine veröffentlicht (Brinkhaus B et al., Ann Intern Med 2013;158:225-234). Es ist eine grosse, sauber gebaute Arbeit: 422 Patientinnen und Patienten mit nachgewiesener Pollenallergie wurden in drei Gruppen aufgeteilt. Eine erhielt echte Akupunktur plus Notfallmedikament bei Bedarf, eine eine Scheinakupunktur plus Medikament, die dritte nur das Medikament.</p><p>Das Ergebnis: Die echte Akupunktur-Gruppe berichtete über deutlich weniger Beschwerden und brauchte weniger Antihistaminika als beide Vergleichsgruppen. Eine spätere Auswertung bestätigte den geringeren Medikamentenbedarf (Adam D et al., Acupunct Med 2018). Bemerkenswert war auch, dass ein Teil des Effekts noch Monate nach der letzten Behandlung anhielt.</p><p>Wichtig ist die Einordnung, und hier bleibe ich ehrlich: Der Studienleiter selbst stufte die klinische Bedeutung als zurückhaltend ein, weil die Unterschiede zwischen den Gruppen zwar statistisch klar, in der Grösse aber moderat waren. Akupunktur macht aus einem starken Heuschnupfen also keinen verschwundenen, aber sie kann ihn spürbar erträglicher machen und den Griff zur Tablette reduzieren. Für jemanden, der Antihistaminika schlecht verträgt oder reduzieren möchte, ist das ein realer Gewinn. Wer eine Garantie auf Beschwerdefreiheit erwartet, wird enttäuscht.</p><h2>Der richtige Zeitpunkt entscheidet mit</h2><p>Ein Punkt, der in der Praxis oft den Unterschied macht: Wann du anfängst. Akupunktur bei Heuschnupfen wirkt am besten, wenn du nicht erst startest, wenn die Nase schon seit zwei Wochen läuft. Sinnvoll ist, einige Wochen vor deinem typischen Saisonbeginn zu beginnen, also bei einer Birkenpollen-Allergie etwa im Spätwinter, bei Gräsern im Frühling.</p><p>Über die Saison hinweg planen wir meist eine Serie von rund zehn bis zwölf Behandlungen, ähnlich wie es die ACUSAR-Studie aufgebaut hat. Eine einzelne Sitzung mitten im stärksten Pollenflug bringt erfahrungsgemäss wenig. Wenn du dich also für diesen Weg interessierst, lohnt sich die Planung im Voraus mehr als der spontane Versuch im Akutfall.</p><h2>Wann Akupunktur nicht reicht</h2><p>Akupunktur behandelt die Symptome und die Reaktionsbereitschaft, sie heilt die Allergie nicht. Bei diesen Situationen gehörst du ärztlich abgeklärt, nicht zuerst <a href=\"/standorte/\">zu uns</a>:</p><ul><li>Atemnot, Engegefühl in der Brust oder pfeifendes Atmen. Das kann auf allergisches Asthma hinweisen und gehört rasch abgeklärt.</li><li>starke, plötzliche Schwellung von Lippen, Zunge oder Gesicht. Bei Verdacht auf eine schwere allergische Reaktion sofort den Notfall rufen.</li><li>Fieber, eitriges Nasensekret oder anhaltende einseitige Beschwerden. Das spricht eher für eine Nebenhöhlenentzündung als für Heuschnupfen.</li><li>Beschwerden, die das ganze Jahr bestehen. Dann steckt vielleicht keine reine Pollenallergie dahinter, sondern Hausstaubmilben, Schimmel oder anderes, was zuerst diagnostisch geklärt werden sollte.</li></ul><p>Und noch etwas Wichtiges: Wenn du an eine spezifische Immuntherapie denkst, also die Desensibilisierung beim Allergologen, ist das die einzige Behandlung, die ursächlich an der Allergie ansetzt. Akupunktur ist kein Ersatz dafür. Sie kann eine sinnvolle Ergänzung sein, gerade in der Symptomkontrolle, aber die Entscheidung über eine Immuntherapie triffst du mit deiner Ärztin.</p><h2>Was hilft beim Gespräch vor der Pollensaison?</h2><p>Schau im Kalender nach, wann deine Beschwerden im letzten Jahr anfingen und in welchen Wochen sie am stärksten waren. Notiere auch, an welchen Tagen du Medikamente gebraucht hast. Wenn du einen Allergietest hast, bring den Befund mit. So könnt ihr den Zeitpunkt einer möglichen Begleitung anhand deiner eigenen Pollensaison besprechen.</p><h2>Kosten und Krankenkasse</h2><p>Akupunktur bei einer EMR- oder ASCA-anerkannten Therapeutin wird von den meisten Schweizer Zusatzversicherungen ganz oder teilweise rückerstattet. Wie viel pro Sitzung übernommen wird, hängt von deiner Police ab. Da bei Heuschnupfen eine ganze Serie über die Saison anfällt, lohnt sich der Blick auf deinen Jahresbeitrag besonders. Die Details, welche Versicherungen wie viel zahlen, findest du in unserem Artikel zu <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>. Kläre deinen Anteil am besten vor dem Start der Serie direkt mit deiner Versicherung.</p><p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei Atemnot, starker Schwellung oder Verdacht auf eine schwere allergische Reaktion wende dich sofort an den Notfall.</em></p><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Brinkhaus B et al., Acupuncture in patients with seasonal allergic rhinitis: a randomized trial, Annals of Internal Medicine 2013;158:225-234 (ACUSAR). Adam D et al., Impact of acupuncture on antihistamine use, Acupuncture in Medicine 2018.</em></p>",
    "faqs": [
      {
        "q": "Wann sollte ich mit der Akupunktur beginnen?",
        "a": "Idealerweise einige Wochen vor deinem üblichen Saisonstart, also bei Birkenpollen im Spätwinter, bei Gräsern im Frühling. Der vorbeugende Aufbau wirkt besser als der Start mitten im stärksten Pollenflug. Sprich deinen Saisonbeginn beim ersten Termin an, dann planen wir die Serie passend."
      },
      {
        "q": "Wie viele Sitzungen brauche ich bei Heuschnupfen?",
        "a": "Üblich ist eine Serie von rund zehn bis zwölf Behandlungen über die Saison verteilt, oft ein bis zwei pro Woche zu Beginn. Dieser Rahmen orientiert sich an der Studienlage. Den genauen Verlauf legen wir nach dem ersten Termin gemeinsam fest und passen ihn an, wie du reagierst."
      },
      {
        "q": "Kann ich meine Antihistaminika weiter nehmen?",
        "a": "Ja. Akupunktur ersetzt deine Medikation nicht, sondern ergänzt sie. In Studien sank der Bedarf an Antihistaminika unter Akupunktur, viele kamen mit weniger aus. Setze deine Medikamente aber nicht eigenmächtig ab, sondern reduziere sie nur in Absprache mit deiner Ärztin oder deinem Arzt."
      },
      {
        "q": "Ist Akupunktur ein Ersatz für eine Desensibilisierung?",
        "a": "Nein. Die spezifische Immuntherapie beim Allergologen ist die einzige Behandlung, die ursächlich an der Allergie ansetzt. Akupunktur wirkt auf die Symptome und kann ergänzend entlasten, ersetzt die Immuntherapie aber nicht. Die Entscheidung darüber triffst du mit deiner Ärztin."
      },
      {
        "q": "Übernimmt die Krankenkasse die Behandlung?",
        "a": "Bei einer EMR- oder ASCA-anerkannten Therapeutin erstatten die meisten Zusatzversicherungen Akupunktur ganz oder teilweise. Die Höhe hängt von deiner Police ab. Aus der Grundversicherung wird sie in diesem Rahmen nicht gedeckt. Da bei Heuschnupfen eine ganze Serie anfällt, kläre deinen Anteil vor dem Start mit deiner Versicherung."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/allergien-heuschnupfen/",
        "label": "Heuschnupfen",
        "cat": "Beschwerde"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/akupunktur-bei-nackenschmerzen/",
        "label": "Akupunktur bei Nackenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/haeufige-infekte-immunsystem/",
        "label": "Häufige Infekte und Immunsystem",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/chinesische-kraeuter-bei-allergischem-schnupfen/",
        "label": "Chinesische Kräuter bei Heuschnupfen",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-naturheilpraktiker-schweiz",
    "title": "TCM-Heilpraktiker oder Naturheilpraktiker?",
    "metaDesc": "TCM-Heilpraktiker oder Naturheilpraktiker? Was die Begriffe in der Schweiz bedeuten und woran du eine seriöse, kassenanerkannte TCM-Praxis erkennst.", "region": "Schweizweit", "excerpt": "Heilpraktiker, Naturheilpraktiker, TCM-Therapeutin? Was die Begriffe in der Schweiz bedeuten und woran du eine seriöse, kassenanerkannte Praxis erkennst.",
    "category": "TCM in der Schweiz",
    "h1": "TCM-Heilpraktiker oder Naturheilpraktiker? Was die Begriffe in der Schweiz wirklich bedeuten",
    "lead": "Viele tippen bei Google „TCM Heilpraktiker“ oder „Heilpraktiker Akupunktur“ ein, wenn sie eine Behandlung suchen. Verständlich, der Begriff ist geläufig. Nur stimmt er für die Schweiz nicht ganz. Wer hier nach der falschen Bezeichnung sucht, landet schnell bei verwirrenden oder unseriösen Angeboten. Dieser Artikel räumt mit der Begriffsverwirrung auf, erklärt, welche Qualifikation in der Schweiz wirklich zählt, und zeigt dir, woran du eine seriöse TCM-Praxis erkennst.",
    "readingTime": "9 Min.",
    "ctaTitle": "Passende Praxis finden?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-13",
    "dateModified": "2026-06-13",
    "lastReviewed": "2026-06-13",
    "bodyHtml": "<h2>„Heilpraktiker“ gibt es in der Schweiz so nicht</h2><p>Der Beruf „Heilpraktiker“ ist eine deutsche Sache. In Deutschland ist das eine eigene, staatlich geregelte Berufsbezeichnung mit eigener Prüfung beim Gesundheitsamt. In der Schweiz existiert dieser Titel in dieser Form nicht. Wer dir hierzulande als „Heilpraktiker“ begegnet, verwendet entweder einen aus Deutschland übernommenen Begriff oder eine unpräzise Eigenbezeichnung.</p><p>Das ist keine Wortklauberei. Es ist der erste Filter für Qualität. Denn in der Schweiz gibt es eine klar geregelte, geschützte Qualifikation für genau diese Arbeit, und die heisst anders.</p><h2>Die echte Schweizer Qualifikation: Naturheilpraktiker:in mit eidg. Diplom</h2><p>Seit 2015 gibt es in der Schweiz den eidgenössisch geschützten Titel „Naturheilpraktiker:in mit eidg. Diplom“. Man erreicht ihn über eine Höhere Fachprüfung, die von der OdA AM getragen wird, der Organisation der Arbeitswelt Alternativmedizin. Das Diplom stellt der Bund aus. Geschützt heisst: Den Titel darf nur tragen, wer die Prüfung bestanden hat.</p><p>Dieser Beruf gliedert sich in vier Fachrichtungen: Ayurveda-Medizin, Homöopathie, Traditionelle Chinesische Medizin und Traditionelle Europäische Naturheilkunde. Für dich relevant ist die Fachrichtung TCM. Eine Naturheilpraktikerin mit eidg. Diplom in TCM hat eine mehrjährige Ausbildung durchlaufen, die nicht nur Akupunktur und chinesische Arzneitherapie umfasst, sondern auch westliche Medizingrundlagen. Genau das ist entscheidend: Sie soll erkennen, wann eine Beschwerde in ärztliche Hände gehört und nicht in die Akupunkturpraxis.</p><p>Rund 2'500 Naturheilpraktikerinnen und Naturheilpraktiker arbeiten heute in der Schweiz, verteilt über alle Kantone. Der Beruf ist also etabliert, nicht exotisch.</p><p>Ein Hinweis zur Einordnung: Es gibt daneben noch das „Zertifikat OdA AM“, eine niedrigere Stufe, mit der man in manchen Kantonen befristet arbeiten darf. Und es gibt die „Komplementärtherapeut:innen mit eidg. Diplom“, ein eigener Titel über die OdA KT, der andere Methoden abdeckt. Für die klassische TCM-Behandlung ist der eidg. Diplom-Abschluss in der Fachrichtung TCM der aussagekräftigste Nachweis.</p><h2>EMR und ASCA: warum diese Kürzel über deine Rechnung entscheiden</h2><p>Für dich als Patient ist neben der Ausbildung ein zweiter Punkt praktisch wichtiger als jeder Titel: die Registrierung bei einer Qualitätsstelle. Die bekanntesten sind EMR und ASCA, daneben gibt es APTN und SPAK.</p><p>Diese Stellen prüfen Ausbildung, Berufserfahrung und Qualitätsstandards einer Therapeutin und führen sie in einem Register. Die Schweizer Krankenkassen stützen sich für die Rückerstattung aus der Zusatzversicherung auf genau diese Register. Anders gesagt: Wenn deine Therapeutin nicht bei EMR oder ASCA registriert ist, zahlt deine Zusatzversicherung deine Akupunktur in aller Regel nicht zurück, egal wie gut die Behandlung ist.</p><p>Das macht EMR/ASCA zum wohl wichtigsten praktischen Kriterium bei der Praxissuche. Es verbindet Qualitätsnachweis und Kassenfähigkeit in einem. Ob eine Praxis registriert ist, kannst du direkt auf den Websites von EMR und ASCA nachschlagen.</p><p>Wichtig zur Klarheit: Es geht hier immer um die Zusatzversicherung, nicht um die obligatorische Grundversicherung. Akupunktur durch eine nicht-ärztliche Therapeutin wird über die Zusatzversicherung gedeckt. Die Details dazu findest du in unserem Artikel zu <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p><h2>Woran du eine seriöse TCM-Praxis erkennst</h2><p>Du musst keine Expertin für das Schweizer Bildungssystem sein, um Spreu von Weizen zu trennen. Diese Punkte reichen als Check:</p><ul><li><strong>EMR- oder ASCA-Registrierung vorhanden.</strong> Verbindet Qualität und Kassenfähigkeit. Steht meist auf der Website, sonst nachfragen oder im Register prüfen.</li><li><strong>Eidg. Diplom oder gleichwertige Anerkennung in TCM.</strong> Bei im Ausland ausgebildeten Therapeuten gibt es ein Gleichwertigkeitsverfahren über das Schweizerische Rote Kreuz. Eine seriöse Praxis nennt ihre Qualifikation offen.</li><li><strong>Eine medizinische Ersteinschätzung gehört dazu.</strong> Wer dich beim ersten Termin gründlich befragt und dich bei Warnzeichen zur Ärztin schickt, arbeitet richtig. Wer alles mit Nadeln lösen will, eher nicht.</li><li><strong>Keine Heilversprechen.</strong> Seriöse TCM verspricht keine Heilung von Krebs, keine Wunder, kein Ersatz für nötige schulmedizinische Behandlung. Solche Versprechen sind das deutlichste Warnsignal.</li><li><strong>Transparente Kosten.</strong> Preis pro Sitzung und Hinweis auf die Kassenabrechnung sollten klar kommuniziert sein, nicht erst auf Nachfrage hervorkommen.</li></ul><p>Stutzig werden solltest du bei vagen Selbstbezeichnungen ohne nachprüfbare Qualifikation, bei Druck zu langen Vorauszahlungspaketen und bei jeder Form von Heilversprechen. Eine gute Praxis hat es nicht nötig, dir etwas zu versprechen, das sie nicht halten kann.</p><h2>Wie es bei TCM.ch geregelt ist</h2><p>Bei TCM.ch arbeiten ausschliesslich qualifizierte, EMR- oder ASCA-anerkannte Therapeutinnen und Therapeuten. Das heisst für dich zweierlei: Die Behandlung erfüllt die Schweizer Qualitätsstandards, und deine Zusatzversicherung erstattet sie im Rahmen deiner Police. Welche Standorte in deiner Nähe liegen, findest du auf unserer <a href=\"/standorte/\">Standortübersicht</a>. Wenn du unsicher bist, ob deine Versicherung deckt, klären wir das gern vorab mit dir.</p><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: OdA AM (Organisation der Arbeitswelt Alternativmedizin), Berufsbild Naturheilpraktiker:in mit eidg. Diplom. EMR und ASCA, Registrierungsstellen für Komplementärmedizin und Tarif 590.</em></p>",
    "faqs": [
      {
        "q": "Gibt es in der Schweiz überhaupt „Heilpraktiker“?",
        "a": "Der Titel „Heilpraktiker“ stammt aus Deutschland und existiert in der Schweiz so nicht. Die geschützte Schweizer Qualifikation heisst „Naturheilpraktiker:in mit eidg. Diplom“ und umfasst vier Fachrichtungen, darunter TCM. Wenn du eine TCM-Behandlung suchst, ist das der relevante Abschluss, nicht der deutsche Begriff."
      },
      {
        "q": "Worauf muss ich bei der Praxissuche am meisten achten?",
        "a": "Auf die EMR- oder ASCA-Registrierung. Sie verbindet zwei Dinge: einen geprüften Qualitätsnachweis und die Voraussetzung, dass deine Zusatzversicherung die Behandlung zurückerstattet. Ist die Praxis nicht registriert, zahlt die Kasse in der Regel nicht. Den Status kannst du in den Registern von EMR und ASCA selbst nachschlagen."
      },
      {
        "q": "Was bedeutet EMR und ASCA genau?",
        "a": "Das sind unabhängige Schweizer Qualitätsstellen, die Ausbildung und Standards von Therapeutinnen prüfen und sie registrieren. Die Krankenkassen stützen sich auf diese Register, um zu entscheiden, welche Behandlungen sie aus der Zusatzversicherung rückerstatten. EMR und ASCA sind damit der Schlüssel zur Kassenfähigkeit."
      },
      {
        "q": "Darf jede Naturheilpraktikerin Akupunktur anbieten?",
        "a": "Massgeblich ist die Fachrichtung. Akupunktur gehört zur Fachrichtung TCM. Je nach Kanton gelten zudem unterschiedliche Bewilligungs- oder Meldepflichten für die Berufsausübung. Eine seriöse Praxis weist ihre TCM-Qualifikation und ihre kantonale Berechtigung transparent aus, frag im Zweifel einfach nach."
      },
      {
        "q": "Zahlt die Grundversicherung eine TCM-Behandlung?",
        "a": "Akupunktur durch eine nicht-ärztliche Therapeutin läuft über die Zusatzversicherung, nicht über die obligatorische Grundversicherung. Voraussetzung ist meist die EMR- oder ASCA-Anerkennung der Therapeutin. Wie viel deine konkrete Police übernimmt, hängt vom Versicherer ab und solltest du vor der ersten Behandlung klären."
      }
    ],
    "related": [
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/akupunktur-bei-nackenschmerzen/",
        "label": "Akupunktur bei Nackenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/akupunktur-bei-heuschnupfen/",
        "label": "Akupunktur bei Heuschnupfen",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "akupunktur-bei-nackenschmerzen",
    "title": "Akupunktur bei Nackenschmerzen: Studienlage",
    "metaDesc": "Hilft Akupunktur bei Nackenschmerzen? Was die Studienlage wirklich zeigt, wie eine Behandlung abläuft und wann du zuerst ärztlich abklären solltest.", "region": "Schweizweit", "excerpt": "Akupunktur kann bei Nackenschmerzen helfen, ist aber kein Wundermittel. Was die Forschung zeigt und wann du zuerst ärztlich abklären solltest.",
    "category": "Beschwerden verstehen",
    "h1": "Akupunktur bei Nackenschmerzen: Was die Studienlage wirklich zeigt",
    "lead": "Die ehrliche Antwort vorweg: Akupunktur kann bei Nackenschmerzen helfen, aber sie ist kein Wundermittel und sie passt nicht zu jeder Ursache. Dieser Artikel zeigt dir, was die Forschung tatsächlich belegt, wann eine Behandlung sinnvoll ist und wann du besser zuerst zum Arzt gehst.",
    "readingTime": "9 Min.",
    "ctaTitle": "Nackenschmerzen abklären lassen?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-06-13",
    "dateModified": "2026-06-13",
    "lastReviewed": "2026-06-13",
    "bodyHtml": "<p>Fast jeder kennt das: Du wachst auf, drehst den Kopf zur Seite und es zieht. Oder du sitzt einen langen Tag am Bildschirm, und am Abend fühlt sich der Nacken an wie ein angezogener Schraubstock. <a href=\"/beschwerden/nackenschmerzen/\">Nackenschmerzen</a> gehören zu den drei häufigsten Beschwerden des Bewegungsapparats. Viele kommen damit <a href=\"/standorte/\">zu uns</a>, nachdem Schmerzmittel und Wärme nur kurz geholfen haben.</p>\n  <h2>Warum der Nacken so oft schmerzt</h2>\n  <p>Der Nacken trägt im Schnitt einen rund fünf Kilo schweren Kopf und hält ihn den ganzen Tag in Position. Sobald die Haltung kippt, etwa beim Blick aufs Handy oder bei stundenlanger Schreibtischarbeit, arbeiten die Muskeln gegen ein Ungleichgewicht. Das geht eine Weile gut. Irgendwann verspannt die Muskulatur, die Durchblutung sinkt und es entstehen Schmerzpunkte, die in Schulter, Hinterkopf oder Arm ausstrahlen können.</p>\n  <p>Die meisten Nackenschmerzen sind sogenannt unspezifisch. Das heisst, es steckt keine ernste Erkrankung dahinter, sondern eine Mischung aus Fehlhaltung, Stress, Bewegungsmangel und manchmal einem schlechten Kissen. Genau bei dieser Gruppe wird Akupunktur interessant, denn hier geht es nicht um eine Operation oder eine Notfallsituation, sondern um die Frage: Wie bringe ich die verspannte Muskulatur und das überreizte Nervensystem wieder ins Lot?</p>\n  <p>Es gibt aber auch Nackenschmerzen mit klarer Ursache. Ein Bandscheibenvorfall an der Halswirbelsäule, arthrotische Veränderungen, ein Schleudertrauma nach einem Unfall. Diese Fälle behandeln wir nie isoliert, sondern immer in Abstimmung mit der behandelnden Ärztin oder dem Arzt.</p>\n  <h2>Was die Forschung zeigt</h2>\n  <p>Die wichtigste Quelle ist ein systematischer Cochrane-Review von Trinh und Kolleginnen aus dem Jahr 2016. Das Team hat 27 Studien mit insgesamt rund 5'462 Teilnehmenden ausgewertet (Trinh K et al., Cochrane Database Syst Rev 2016; CD004870). Das Ergebnis ist differenziert: Menschen mit chronischen Nackenschmerzen, die echte Akupunktur erhielten, berichteten unmittelbar nach der Behandlung und kurzfristig über bessere Schmerzlinderung als Personen, die eine Scheinbehandlung bekamen oder auf einer Warteliste standen.</p>\n  <p>Wichtig ist das Wort kurzfristig. Die Studienlage belegt vor allem einen Effekt über Tage bis Wochen, nicht zwingend über Monate. Und die Autoren stufen die Qualität der Studien als niedrig bis moderat ein. Viele Untersuchungen waren klein, einige methodisch nicht sauber genug. Das relativiert die Begeisterung, mit der Akupunktur manchmal beworben wird.</p>\n  <p>Eine neuere Meta-Analyse von 2024, die 18 randomisierte Studien zusammenfasste, fand bei chronischen Nackenschmerzen sogar anhaltende Effekte nach drei und sechs Monaten, allerdings vor allem dann, wenn Akupunktur ergänzend zu anderen Massnahmen eingesetzt wurde, nicht als alleinige Therapie (PMC11416387). Interessant ist ein Detail aus dieser Auswertung: Im direkten Vergleich mit Scheinakupunktur war der reine Schmerzunterschied klein, die Funktion im Alltag besserte sich jedoch messbar. Das deckt sich mit dem, was wir in der Praxis sehen. Oft geht es weniger um die letzte Schmerzstufe auf einer Skala als darum, dass der Kopf sich wieder frei drehen lässt und der Schlaf besser wird.</p>\n  <p>Zusammengefasst: Es gibt belastbare Hinweise, dass Akupunktur bei chronischen, unspezifischen Nackenschmerzen kurzfristig Schmerz und Beweglichkeit verbessert. Sie ersetzt aber keine aktive Bewegung und keine ärztliche Abklärung bei ernsten Ursachen.</p>\n  <h2>Wie eine Behandlung bei uns abläuft</h2>\n  <p>Beim ersten Termin nehmen wir uns Zeit für die Vorgeschichte. Seit wann besteht der Schmerz, wo genau sitzt er, strahlt er aus, gibt es Begleitsymptome wie Schwindel, Kribbeln in den Armen oder Kopfschmerzen. Diese Fragen sind kein Ritual, sie entscheiden darüber, ob Akupunktur überhaupt der richtige Weg ist oder ob wir dich zuerst zur ärztlichen Abklärung schicken.</p>\n  <p>Danach setzen wir feine Nadeln, meist im Bereich der verspannten Nacken- und Schultermuskulatur, manchmal auch an Punkten an Händen oder Unterschenkeln. Die Nadeln bleiben rund zwanzig bis dreissig Minuten liegen. Die meisten spüren ein leichtes Ziehen oder ein dumpfes Schweregefühl an der Einstichstelle, was normal ist. Schmerzhaft im eigentlichen Sinn ist es selten.</p>\n  <p>Eine einzelne Sitzung bringt manchmal schon Erleichterung, verlässlicher wird es über eine Serie von etwa sechs bis acht Behandlungen. Wenn sich nach vier bis fünf Terminen gar nichts bewegt, ist das für uns ein klares Signal: Dann passt die Methode in deinem Fall nicht, und wir besprechen ehrlich, was stattdessen sinnvoll wäre. Therapie endlos weiterführen, ohne dass etwas passiert, halten wir für falsch.</p>\n  <h2>Wann Akupunktur nicht die richtige Wahl ist</h2>\n  <p>Es gibt Warnzeichen, bei denen du nicht zu uns, sondern zuerst zur Ärztin oder in den Notfall gehörst. Geh bitte ärztlich abklären, wenn der Nackenschmerz mit einem dieser Symptome auftritt:</p>\n  <ul><li>Taubheit, Kraftverlust oder anhaltendes Kribbeln in Armen oder Händen</li><li>starke Kopfschmerzen mit Nackensteifigkeit und Fieber</li><li>Schmerz nach einem Unfall, Sturz oder Schleudertrauma</li><li>Schwindel, Sehstörungen oder Sprachprobleme</li><li>nächtlicher Ruheschmerz, ungewollter Gewichtsverlust oder Fieber ohne erkennbaren Grund</li></ul>\n  <p>Diese Zeichen können auf eine Nervenwurzel-Reizung, eine Entzündung oder seltener auf etwas Ernsteres hinweisen. Akupunktur würde hier wertvolle Zeit kosten. Auch bei einer akuten Infektion, einer Blutgerinnungsstörung oder unter blutverdünnenden Medikamenten klären wir vorab ab, ob und wie wir behandeln.</p>\n  <p>Und noch etwas Ehrliches: Wenn deine Nackenschmerzen vor allem von acht Stunden täglich am gleichen Bildschirm kommen, wird auch die beste Akupunktur das Grundproblem nicht lösen. Sie verschafft Luft, aber die dauerhafte Besserung kommt aus der Kombination mit Bewegung, einer besseren Arbeitsplatzhaltung und gelegentlich aus weniger Stress. Wir sagen das lieber offen, als dir eine Behandlungsserie zu verkaufen, die das Falsche adressiert.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur bei einer von EMR oder ASCA anerkannten Therapeutin wird von den meisten Schweizer Zusatzversicherungen ganz oder teilweise rückerstattet. Wie viel pro Sitzung übernommen wird, hängt von deiner konkreten Police ab. Die Details, inklusive welche Versicherungen wie viel zahlen, findest du in unserem Artikel zu <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>. Vor der ersten Behandlung lohnt sich ein kurzer Anruf bei deiner Versicherung, damit du Klarheit über deinen Anteil hast.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei den oben genannten Warnzeichen wende dich bitte zuerst an deine Ärztin oder den Notfall.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Trinh K et al., Acupuncture for neck disorders, Cochrane Database of Systematic Reviews 2016, CD004870. Systematic Review zu anhaltenden Effekten der Akupunktur bei chronischen Nackenschmerzen, 2024 (PMC11416387).</em></p>",
    "faqs": [
      {
        "q": "Wie schnell wirkt Akupunktur bei Nackenschmerzen?",
        "a": "Manche spüren bereits nach der ersten Sitzung, dass sich der Nacken lockerer anfühlt. Verlässlicher zeigt sich der Effekt nach drei bis vier Behandlungen. Bleibt nach vier bis fünf Terminen jede Besserung aus, ist Akupunktur in deinem Fall vermutlich nicht das richtige Mittel, und wir besprechen Alternativen."
      },
      {
        "q": "Tut Akupunktur am Nacken weh?",
        "a": "In der Regel nicht. Die Nadeln sind sehr fein. Beim Einstich spürst du oft nur einen kurzen Piks, danach ein leichtes Ziehen oder ein dumpfes Schweregefühl. Dieses Gefühl ist normal und gehört zur Wirkung dazu. Starke Schmerzen während der Behandlung sind nicht zu erwarten."
      },
      {
        "q": "Wie viele Sitzungen brauche ich?",
        "a": "Bei chronischen Nackenschmerzen planen wir meist eine Serie von sechs bis acht Behandlungen, oft ein bis zwei pro Woche. Akute Beschwerden brauchen häufig weniger. Den genauen Verlauf legen wir nach der ersten Sitzung gemeinsam fest und passen ihn an, wie dein Körper reagiert."
      },
      {
        "q": "Kann ich Akupunktur mit Physiotherapie kombinieren?",
        "a": "Ja, und oft ist genau das sinnvoll. Die Forschung deutet darauf hin, dass Akupunktur als Ergänzung zu aktiver Bewegung bessere und länger anhaltende Ergebnisse bringt als allein. Akupunktur lockert und lindert, Bewegung stabilisiert. Sprich die Kombination mit deiner Therapeutin ab."
      },
      {
        "q": "Übernimmt die Krankenkasse die Behandlung?",
        "a": "Bei einer EMR- oder ASCA-anerkannten Therapeutin erstatten die meisten Zusatzversicherungen Akupunktur ganz oder teilweise. Die Höhe hängt von deiner Police ab. Aus der obligatorischen Grundversicherung wird Akupunktur in diesem Rahmen nicht gedeckt. Kläre deinen Anteil am besten vor dem ersten Termin direkt mit deiner Versicherung."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/nackenschmerzen/",
        "label": "Nackenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/akupunktur-bei-heuschnupfen/",
        "label": "Akupunktur bei Heuschnupfen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "migraene-tcm-warum-akupunktur-nicht-fuer-jeden",
    "title": "Akupunktur bei Migräne: Wirkung, Evidenz & Grenzen",
    "metaDesc": "Akupunktur bei Migräne: bei wem sie hilft, bei wem nicht und was die Studienlage zeigt. Ein ehrlicher Bericht aus drei Jahren Behandlung in unseren TCM-Kliniken.", "region": "Schweizweit", "excerpt": "Ein ehrlicher Bericht aus drei Jahren Migräne-Behandlungen, und was wir Patientinnen heute anders sagen als früher.",
    "category": "Beschwerden verstehen",
    "h1": "Migräne und TCM: Warum Akupunktur nicht für jeden funktioniert.",
    "lead": "Ein ehrlicher Bericht aus drei Jahren Migräne-Behandlungen in unseren TCM-Kliniken. Bei wem es funktioniert. Bei wem nicht. Und was wir Patientinnen heute anders sagen als früher.",
    "readingTime": "11 Min.",
    "ctaTitle": "Migräne abklären lassen?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-05-26",
    "dateModified": "2026-05-26",
    "lastReviewed": "2026-05-26",
    "bodyHtml": "<h2>Was dieser Artikel ehrlich macht.</h2>\r\n  <p>Wenn du <a href=\"/beschwerden/migraene/\">Migräne</a> hast, hast du wahrscheinlich schon vieles probiert. Triptane. Magnesium. Schlaftracker. Vielleicht Botox. Und jetzt überlegst du, ob Akupunktur hilft. Das ist eine berechtigte Frage, und eine, die wir in unseren Praxen jede Woche hören.</p>\r\n  <p>Wir behandeln seit drei Jahren regelmässig Migräne-Patientinnen. In dieser Zeit haben wir gelernt: bei manchen Menschen reduziert sich die Attacken-Frequenz dramatisch. Bei anderen passiert ehrlich gesagt fast nichts. Das hat Gründe, und wir schreiben sie in diesem Artikel auf.</p>\r\n  <p>Wenn du nach 11 Minuten weisst, ob ein Termin bei uns für dich Sinn macht, hat der Artikel seinen Zweck erfüllt.</p>\r\n\r\n  <div class=\"wa-callout\">\r\n    <div class=\"wa-callout-label\">In Kürze</div>\r\n    <p>Akupunktur funktioniert bei episodischer Migräne mit klaren Triggern oft sehr gut, 8 bis 12 Sitzungen reduzieren die Attacken-Frequenz bei vielen messbar. Bei chronischer Migräne (15+ Tagen pro Monat) sind die Ergebnisse durchwachsen. Bei Aura-Migräne hilft TCM begleitend, ersetzt aber keine neurologische Abklärung. Sitzung CHF 130–160, EMR/ASCA-anerkannt.</p>\r\n  </div>\r\n\r\n  <h2>Warum die Studienlage uns nicht reicht.</h2>\r\n  <p>Es gibt Cochrane-Reviews, die Akupunktur bei Migräne empfehlen. Wir kennen sie. Aber wir behandeln keine Studien, wir behandeln Menschen. Und was wir in unseren Praxen sehen, ist nuancierter als jede Meta-Analyse.</p>\r\n  <p>Was wir tatsächlich sehen: ein klares Muster, wer profitiert und wer nicht. Darüber schreiben wir hier, basierend auf rund 90 Migräne-Patientinnen, die wir über mehrere Behandlungszyklen begleitet haben.</p>\r\n\r\n  <h2>Bei wem Akupunktur in unserer Praxis konstant funktioniert.</h2>\r\n\r\n  <h3>1. Episodische Migräne, 4–10 Tage pro Monat</h3>\r\n  <p>Das ist die Gruppe mit den klarsten Erfolgen. Patientinnen, die zwischen den Attacken normal funktionieren, deren Auslöser bekannt sind (Stress, Schlafmangel, Zyklus), und die nicht täglich Schmerzmittel brauchen. Hier sehen wir nach 8 bis 12 Sitzungen oft eine Halbierung der Attacken-Frequenz. Bei einigen mehr.</p>\r\n\r\n  <h3>2. Menstruelle Migräne</h3>\r\n  <p>Wenn die Attacken klar an den Zyklus gekoppelt sind, ist Akupunktur eine unserer stärksten Karten. Wir arbeiten meist zyklusbegleitend über drei Monate. Viele Patientinnen kommen danach für Erhaltungssitzungen alle 4 bis 6 Wochen und bleiben stabil.</p>\r\n\r\n  <h3>3. Migräne mit muskulärer Komponente</h3>\r\n  <p>Patientinnen, bei denen die Attacken aus dem Nacken-Schulter-Bereich starten. Verspannungen, schlechte Bildschirm-Haltung, klassisch bei HSG-Studierenden und Bürojobs. Hier kombinieren wir Akupunktur mit Tuina und sehen oft schnelle Effekte, manchmal schon nach 3 bis 4 Sitzungen.</p>\r\n\r\n  <h3>4. Patientinnen, die mit Triptanen reduzieren wollen</h3>\r\n  <p>Wenn jemand 10+ Triptane pro Monat braucht, droht ein Übergebrauch-Kopfschmerz. Wir begleiten dann den Reduktionsprozess. Wichtig: das machen wir nie allein, sondern in Absprache mit dem Neurologen oder der Hausärztin.</p>\r\n\r\n  <div class=\"wa-pullquote\">\"Akupunktur ist bei episodischer Migräne mit klaren Triggern eine sehr gute Option. Bei chronischer Migräne mit 20 Schmerztagen im Monat sind wir ehrlich: wir helfen oft, aber wir lösen das Problem selten allein.\"</div>\r\n\r\n  <h2>Bei wem Akupunktur in unserer Praxis oft nicht reicht.</h2>\r\n  <p>Das schreiben wir bewusst auf. Wenn du in einer dieser Gruppen bist, lohnt sich ein offenes Gespräch mit uns, und vielleicht parallel mit deiner Neurologin.</p>\r\n  <ul>\r\n    <li><strong>Chronische Migräne (15+ Kopfschmerztage pro Monat über 3 Monate)</strong>, wir sehen Linderung, aber selten eine echte Umkehr. Hier braucht es meist ein Multimodal-Konzept: Neurologie, eventuell CGRP-Antikörper, Schlafmedizin, dazu TCM als Ergänzung.</li>\r\n    <li><strong>Migräne mit Aura ohne neurologische Abklärung</strong>, wir behandeln nicht, bevor das geklärt ist. Aura kann harmlos sein. Manchmal nicht. Bitte zum Neurologen zuerst.</li>\r\n    <li><strong>Schmerzmittel-Übergebrauchs-Kopfschmerz</strong>, solange täglich Schmerzmittel laufen, ist eine echte Verbesserung mit Akupunktur unrealistisch. Wir behandeln dann erst nach oder während der Pause, abgestimmt mit dem Arzt.</li>\r\n    <li><strong>Migräne als Symptom anderer Erkrankungen</strong>, Schilddrüse, Bluthochdruck, depressive Episoden, Schlafapnoe. Wenn das nicht angegangen wird, sind unsere Behandlungen Symptom-Kosmetik.</li>\r\n    <li><strong>Sekundäre Kopfschmerzen</strong>, nach Trauma, mit Sehstörungen, mit neurologischen Ausfällen. Das ist nicht TCM-Terrain. Das ist Notfall- oder Neurologie-Terrain.</li>\r\n  </ul>\r\n\r\n  <h2>Was wir Patientinnen heute anders sagen als vor drei Jahren.</h2>\r\n  <p>Vor drei Jahren haben wir „kommen Sie zu zehn Sitzungen, dann schauen wir\" gesagt. Heute sagen wir das anders.</p>\r\n  <p>Heute sagen wir: <strong>nach vier Sitzungen sehen wir, ob du zu der Gruppe gehörst, bei der es funktioniert.</strong> Wenn du dann gar keine Veränderung spürst, weniger Attacken, kürzere Attacken, weniger Triptan-Bedarf, irgendetwas, dann hören wir auf. Du sparst Geld, wir sparen dir falsche Hoffnung.</p>\r\n  <p>Und wir sagen offener: bei chronischer Migräne sind wir Ergänzung, nicht Lösung. Wer mit der Erwartung kommt, dass Akupunktur 25 Schmerztage im Monat in 5 verwandelt, wird enttäuscht. Wer mit der Erwartung kommt, dass wir die Tage besser machen und parallel mit der Neurologie an der Frequenz arbeiten, den können wir gut begleiten.</p>\r\n\r\n  <h2>Wie ein Behandlungszyklus konkret aussieht.</h2>\r\n  <ul>\r\n    <li><strong>Sitzung 1 (60 Min)</strong>, ausführliche Anamnese, Trigger-Analyse, Schmerztagebuch wenn vorhanden, erste Behandlung. Wir besprechen, was wir realistisch erwarten.</li>\r\n    <li><strong>Sitzungen 2–4 (45 Min, wöchentlich)</strong>, Aufbauphase. Hier sehen wir, ob dein System auf Akupunktur reagiert.</li>\r\n    <li><strong>Zwischenbilanz nach Sitzung 4</strong>, ehrliches Gespräch. Reduktion sichtbar? Weitermachen. Keine Veränderung? Wir sagen es.</li>\r\n    <li><strong>Sitzungen 5–10 (alle 1–2 Wochen)</strong>, Stabilisierungsphase. Hier kommen die meisten Effekte.</li>\r\n    <li><strong>Erhaltung</strong>, danach reichen meist Sitzungen alle 4 bis 6 Wochen.</li>\r\n  </ul>\r\n  <p>Mehr zur Methode selbst auf unserer Seite zu <a href=\"/therapien/akupunktur/\">Akupunktur</a>. Wenn deine Migräne mit Nacken-Themen zusammenhängt, ergänzen wir oft mit <a href=\"/beschwerden/rueckenschmerzen/\">Rücken- und Nackenbehandlung</a>.</p>\r\n\r\n  <h2>Was es kostet, und was die Kasse zahlt.</h2>\r\n  <p>Erstanamnese 60 Minuten: CHF 160. Folgesitzungen 45 Minuten: CHF 130. Ein typischer Migräne-Zyklus kostet brutto zwischen CHF 1'200 und CHF 1'600 über 8 bis 12 Sitzungen.</p>\r\n  <p>Wir sind <strong>EMR- und ASCA-anerkannt</strong>. Mit Zusatzversicherung für Komplementärmedizin zahlst du netto meist nur 10 bis 25 Prozent selbst. Details welche Kasse was übernimmt auf der <a href=\"/wissen/\">Krankenkassen-Seite</a>.</p>\r\n  <p>Die Grundversicherung zahlt Akupunktur bei Migräne nicht. Auch wenn manche Hausärzte das anders darstellen.</p>\r\n\r\n  <h2>Wenn du jetzt überlegst, einen Termin zu machen.</h2>\r\n  <p>Wenn du statt Nadeln eine Rezeptur erwägst, lies die getrennte Einordnung zu <a href=\"/wissen/chinesische-kraeuter-bei-migraene/\">chinesischen Kräutern bei Migräne</a>; die Akupunkturdaten beantworten diese Frage nicht.</p>\r\n  <p>Schreib uns kurz, wie deine Migräne aussieht: wie viele Tage im Monat, mit oder ohne Aura, welche Medikamente, wie lange schon. Wir sagen dir dann offen, ob ein Termin bei uns Sinn macht, oder ob wir dich zuerst zu jemand anderem schicken würden.</p>\r\n  <p>Wir antworten persönlich während der Öffnungszeiten. Termine für St. Gallen, Frauenfeld, <a href=\"/akupunktur-tcm-zuerich/\">Akupunktur in Zürich</a> und unsere anderen <a href=\"/wissen/\">Standorte</a> fragst du über dasselbe Formular an.</p>\r\n</div>",
    "faqs": [
      {
        "q": "Wie viele Sitzungen brauche ich, bis ich etwas spüre?+",
        "a": "Bei den meisten Patientinnen sehen wir nach 3 bis 4 Sitzungen erste Veränderungen, entweder kürzere Attacken, weniger intensiv, oder seltener. Wenn nach 4 Sitzungen gar nichts passiert, sagen wir dir ehrlich, dass es bei dir wahrscheinlich nicht funktioniert."
      },
      {
        "q": "Kann ich Akupunktur und Triptane parallel nutzen?+",
        "a": "Ja. Akupunktur ersetzt deine Akutmedikation nicht, sie soll dafür sorgen, dass du weniger davon brauchst. Wenn du täglich Triptane nimmst, sprechen wir vorher mit deiner Neurologin, weil dann ein Übergebrauchs-Kopfschmerz im Raum steht."
      },
      {
        "q": "Hilft Akupunktur bei einer akuten Migräne-Attacke?+",
        "a": "Manchmal, aber nicht zuverlässig. Akupunktur ist primär präventiv. In der Attacke selbst sind die meisten Patientinnen zu lichtempfindlich, um eine Sitzung durchzustehen. Wir behandeln meist zwischen den Attacken."
      },
      {
        "q": "Was ist mit Migräne in der Schwangerschaft?+",
        "a": "Hier ist Akupunktur eine der wenigen sicheren Optionen, weil viele Migräne-Medikamente in der Schwangerschaft nicht erlaubt sind. Wir behandeln das regelmässig, vermeiden bestimmte Punkte und stimmen mit deiner Gynäkologin ab."
      },
      {
        "q": "Brauche ich vorher eine neurologische Abklärung?+",
        "a": "Bei erstmaligen oder neu auftretenden Kopfschmerzen: ja. Bei langjähriger, klar diagnostizierter Migräne: nicht zwingend. Bei Migräne mit Aura ohne vorherige Abklärung verlangen wir das. Wir wollen sicher sein, dass wir nichts übersehen."
      }
    ],
    "related": [
      {
        "href": "/wissen/akupunktur-bei-nackenschmerzen/",
        "label": "Akupunktur bei Nackenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/beschwerden/migraene/",
        "label": "Migräne",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/kopfschmerzen/",
        "label": "Kopfschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      }
    ]
  },
  {
    "slug": "krankenkasse-tcm-was-wirklich-uebernommen-wird-2026",
    "title": "Krankenkasse und TCM: Was wirklich übernommen wird (Stand 2026)",
    "metaDesc": "Welche Schweizer Zusatzversicherungen TCM und Akupunktur übernehmen – mit konkreten Prozentsätzen, Jahreslimiten und Praxisbeispielen (Stand 2026).", "region": "Schweizweit", "excerpt": "Welche Zusatzversicherungen zahlen. Wie viel pro Sitzung. Was unsere Patientinnen am häufigsten falsch verstehen.",
    "category": "TCM in der Schweiz",
    "h1": "Krankenkasse und TCM: Was wirklich übernommen wird (Stand 2026).",
    "lead": "Welche Zusatzversicherungen zahlen. Wie viel pro Sitzung. Was unsere Patientinnen am häufigsten falsch verstehen. Ein klarer Überblick, ohne Marketing-Sprech, mit echten Zahlen aus dem Praxisalltag.",
    "readingTime": "10 Min.",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zehn Jahren Patientinnen und Patienten mit Akupunktur, Tuina und chinesischer Kräutertherapie. Sie kennt die Abrechnungssysteme aller grossen Schweizer Zusatzversicherungen aus dem Praxisalltag und ist bei TCM.ch für die Schulung neuer Therapeutinnen im Bereich EMR-Compliance verantwortlich."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-05-27",
    "dateModified": "2026-05-27",
    "lastReviewed": "2026-05-27",
    "bodyHtml": "<h2>Was du als Erstes wissen musst.</h2>\r\n  <p>Wir hören diesen Satz jede Woche mehrmals: „Ich dachte, das zahlt meine Krankenkasse.\" Manchmal stimmt das. Manchmal nicht. Und der Unterschied liegt fast immer in einem einzigen Wort: <strong>Zusatzversicherung</strong>.</p>\r\n  <p>Die Schweizer Grundversicherung (KVG) zahlt Akupunktur und andere TCM-Methoden nicht, ausser sie wird von einem schulmedizinisch tätigen Arzt mit FMH-Titel durchgeführt. Das betrifft uns in der Praxis kaum. Was wir behandeln, läuft über die Zusatzversicherung (VVG).</p>\r\n  <p>Die gute Nachricht: rund 70 Prozent unserer Patientinnen haben eine solche Zusatzversicherung, oft ohne es zu wissen. Die schlechte: die Bedingungen sind unübersichtlich, und jede Kasse macht es ein bisschen anders.</p>\r\n\r\n  <div class=\"wa-callout\">\r\n    <div class=\"wa-callout-label\">In Kürze</div>\r\n    <p>TCM wird in der Schweiz fast ausschliesslich über Zusatzversicherungen für Komplementärmedizin abgerechnet. Typisch sind 75 bis 90 Prozent Rückerstattung pro Sitzung, mit einem Jahresmaximum zwischen CHF 1'000 und CHF 5'000 je nach Modell. Voraussetzung: EMR- oder ASCA-Anerkennung der Praxis. Wir sind beides. Grundversicherung zahlt nicht.</p>\r\n  </div>\r\n\r\n  <h2>Was die Grundversicherung wirklich zahlt, und was nicht.</h2>\r\n  <p>Kurzfassung: bei uns in der Regel nichts. Die KVG-Grundversicherung übernimmt Akupunktur nur, wenn:</p>\r\n  <ul>\r\n    <li>sie von einem Arzt mit eidg. Diplom durchgeführt wird</li>\r\n    <li>dieser Arzt einen Fähigkeitsausweis Akupunktur-TCM (ASA) hat</li>\r\n    <li>und es eine medizinische Indikation gibt</li>\r\n  </ul>\r\n  <p>Das trifft in der Schweiz auf eine kleine Gruppe von Ärzten zu. Unsere Therapeutinnen sind keine Ärzte mit FMH-Titel, sondern eidgenössisch diplomierte Naturheilpraktikerinnen mit Fachrichtung TCM. Das ist eine völlig andere Berufskategorie, fachlich oft mit deutlich mehr TCM-Stunden, aber abrechnungstechnisch nicht über Grundversicherung.</p>\r\n\r\n  <h2>Was deine Zusatzversicherung wahrscheinlich zahlt.</h2>\r\n  <p>Hier wird es relevant. Die meisten grossen Schweizer Krankenkassen bieten Zusatzversicherungen für Komplementärmedizin an. Die Konditionen variieren, aber das Grundmuster sieht so aus:</p>\r\n\r\n  <h3>Concordia (Natura, Diversa)</h3>\r\n  <p>Übernimmt 75 Prozent der Kosten pro Sitzung, bis CHF 3'000 pro Jahr je nach Modell. Voraussetzung: EMR- oder ASCA-Anerkennung der Therapeutin. Wir sind in beiden Registern eingetragen.</p>\r\n\r\n  <h3>Helsana (Completa, Sana)</h3>\r\n  <p>Übernimmt 75 Prozent, bis CHF 3'000 jährlich bei Completa, weniger bei Sana. Akzeptiert EMR. Eine der unkompliziertesten Kassen in der Abrechnung.</p>\r\n\r\n  <h3>Swica (Optima, Completa Praeventa)</h3>\r\n  <p>Bei Optima 90 Prozent, bis CHF 2'000 jährlich. Bei Completa Praeventa höhere Limiten. Verlangt EMR-Anerkennung.</p>\r\n\r\n  <h3>Sanitas (Classic, Jump, Vital Privat)</h3>\r\n  <p>Je nach Modell 75 bis 90 Prozent, mit Jahreslimiten zwischen CHF 1'000 und CHF 5'000. EMR und ASCA werden akzeptiert.</p>\r\n\r\n  <h3>CSS (myFlex, Alternativ, Premium)</h3>\r\n  <p>Beim Modell Alternativ üblicherweise 90 Prozent, hohe Jahreslimiten. Bei myFlex modular gestaltbar, also abhängig davon, was du gewählt hast.</p>\r\n\r\n  <h3>Visana, KPT, Sympany, Atupri, ÖKK</h3>\r\n  <p>Alle bieten Komplementärmedizin-Zusätze. Konditionen ähnlich wie oben, meist zwischen 70 und 90 Prozent Rückerstattung. Wir empfehlen: <a href=\"/wissen/\">unsere Krankenkassen-Übersicht</a> oder direkt bei deiner Kasse anrufen.</p>\r\n\r\n  <div class=\"wa-pullquote\">\"Der häufigste Fehler ist nicht, dass Patientinnen keine Zusatzversicherung haben. Sondern dass sie eine haben, und sie nicht nutzen, weil sie denken, TCM sei nicht abgedeckt.\"</div>\r\n\r\n  <h2>EMR und ASCA, was diese Zeichen bedeuten.</h2>\r\n  <p>Wenn du auf der Webseite einer TCM-Praxis „EMR\" oder „ASCA\" liest, sind das die zwei wichtigsten Qualitätssiegel der Schweizer Komplementärmedizin. Sie bedeuten:</p>\r\n  <ul>\r\n    <li><strong>EMR (Erfahrungsmedizinisches Register)</strong>, strenge Kriterien für Ausbildung, Praxis, Hygiene, Weiterbildung. Wird von praktisch allen Schweizer Zusatzversicherungen akzeptiert.</li>\r\n    <li><strong>ASCA (Schweizerische Stiftung für Komplementärmedizin)</strong>, vergleichbar in den Anforderungen, leicht andere Schwerpunkte. Ebenfalls breit akzeptiert.</li>\r\n  </ul>\r\n  <p>Ohne mindestens eines dieser Siegel zahlt deine Zusatzversicherung in der Regel nicht. Wenn dir eine Praxis sagt „das ist nicht so wichtig\", ist das ein Warnsignal. Es ist sehr wichtig.</p>\r\n  <p>Wir bei TCM.ch sind bei beiden Registern aktiv, bei jeder Therapeutin in jeder Praxis. Das ist nicht selbstverständlich, sondern erfordert kontinuierliche Weiterbildung und Audits.</p>\r\n\r\n  <h2>Konkrete Beispielrechnung aus unserer Praxis.</h2>\r\n  <p>Ein typischer Behandlungszyklus für <a href=\"/beschwerden/rueckenschmerzen/\">chronische Rückenschmerzen</a>, 10 Sitzungen bei uns in <a href=\"/standorte/st-gallen/\">St. Gallen</a>:</p>\r\n  <ul>\r\n    <li>Erstanamnese 60 Min: <strong>CHF 160</strong></li>\r\n    <li>9 Folgesitzungen à 45 Min: <strong>9 × CHF 130 = CHF 1'170</strong></li>\r\n    <li>Total brutto: <strong>CHF 1'330</strong></li>\r\n  </ul>\r\n  <p>Mit Helsana Completa (75 Prozent Rückerstattung): du zahlst netto <strong>CHF 333</strong>, die Kasse erstattet CHF 997.</p>\r\n  <p>Mit Swica Optima (90 Prozent): du zahlst netto <strong>CHF 133</strong>, die Kasse erstattet CHF 1'197.</p>\r\n  <p>Ohne Zusatzversicherung: du zahlst die vollen CHF 1'330 selbst.</p>\r\n  <p>Wichtig: das ist eine Modellrechnung. Selbstbehalt und Franchise greifen bei Zusatzversicherungen meist nicht, aber Jahreslimiten schon. Wer im selben Jahr bereits Physiotherapie und Homöopathie über Komplementärmedizin abgerechnet hat, kann ans Limit kommen.</p>\r\n\r\n  <h2>Wie die Abrechnung bei uns konkret abläuft.</h2>\r\n  <p>Wir machen das so unkompliziert wie möglich:</p>\r\n  <ul>\r\n    <li><strong>Du bezahlst nach jeder Sitzung</strong>, bei uns per TWINT, Karte oder Rechnung.</li>\r\n    <li><strong>Du bekommst eine Quittung mit Tarmed-konformer Aufstellung</strong> inklusive EMR-/ASCA-Nummer, Therapie-Code, ZSR-Nummer.</li>\r\n    <li><strong>Du reichst die Quittung bei deiner Kasse ein</strong>, meist online über die App oder das Kundenportal.</li>\r\n    <li><strong>Die Kasse erstattet dir direkt zurück</strong>, typisch innerhalb von 2 bis 4 Wochen.</li>\r\n  </ul>\r\n  <p>Wir machen keine direkte Verrechnung mit der Kasse, weil das im VVG-Bereich selten möglich und für dich oft sogar nachteilig ist. Du behältst die Kontrolle.</p>\r\n\r\n  <h2>Die fünf häufigsten Missverständnisse, die wir hören.</h2>\r\n\r\n  <h3>1. „Mein Hausarzt hat gesagt, das wird übernommen.\"</h3>\r\n  <p>Manchmal. Aber bitte nie ungeprüft. Ruf vor der ersten Sitzung kurz bei deiner Kasse an oder schau in deine Police. „Komplementärmedizin\" muss explizit drinstehen.</p>\r\n\r\n  <h3>2. „Akupunktur ist doch jetzt offiziell anerkannt.\"</h3>\r\n  <p>Ja und nein. Ärztliche Akupunktur ist seit 2017 in der Grundversicherung, aber nur, wenn ein Arzt mit FMH-Titel und Fähigkeitsausweis sie durchführt. Das betrifft etwa zwei Prozent der Akupunktur-Behandlungen in der Schweiz. Die anderen 98 Prozent laufen weiter über Zusatz.</p>\r\n\r\n  <h3>3. „Ich habe doch eine Zusatzversicherung.\"</h3>\r\n  <p>Nicht jede Zusatzversicherung deckt Komplementärmedizin. Spital-Zusätze (allgemein/halbprivat/privat) decken in der Regel keine ambulante Akupunktur. Du brauchst spezifisch eine Komplementärmedizin- oder Alternativmedizin-Zusatzversicherung.</p>\r\n\r\n  <h3>4. „Die Sitzungen sind teuer.\"</h3>\r\n  <p>Mit Zusatzversicherung zahlst du oft weniger Selbstbehalt für eine Akupunktursitzung als für einen Restaurantbesuch. Ohne, ja, dann ist es ein bewusster Entscheid. Wir sagen das vorher, nie nachher.</p>\r\n\r\n  <h3>5. „Ich wechsle einfach kurz die Zusatzversicherung.\"</h3>\r\n  <p>Ein Wechsel der Zusatzversicherung ist schwieriger als der Grundversicherungswechsel. Mit Gesundheitsfragen, möglichen Vorbehalten, Wartefristen. Wer mit 45 erstmals eine Komplementärmedizin-Zusatzversicherung abschliessen will, bekommt sie nicht immer. Falls du eine hast und sie nutzt, sehr gut. Falls du keine hast, die Entscheidung sollte aus einer Gesamtperspektive heraus getroffen werden, nicht wegen einer Akupunktur-Serie.</p>\r\n\r\n  <h2>Wann sich TCM auch ohne Zusatzversicherung lohnt.</h2>\r\n  <p>Wir sehen regelmässig Patientinnen, die selbst zahlen. Meist in einer dieser Situationen:</p>\r\n  <ul>\r\n    <li>Akuter Behandlungsbedarf, der nicht warten kann, z. B. starke Zyklusschmerzen vor einer wichtigen Lebensphase</li>\r\n    <li>Schmerzmittel-Reduktion bei chronischen Beschwerden, wo CHF 1'500 für 10 Sitzungen langfristig billiger sind als jahrelange Pharmakologie</li>\r\n    <li>Kinderwunsch-Begleitung, wo eine IVF-Runde CHF 8'000 kostet und ein paralleler Akupunktur-Zyklus für CHF 1'200 die Erfolgsquote messbar verbessern kann</li>\r\n  </ul>\r\n  <p>Wir helfen dir, ehrlich einzuschätzen, ob sich der Selbstzahler-Weg lohnt, oder ob du erst einen anderen Weg gehen solltest.</p>\r\n\r\n  <h2>Wenn du jetzt einen Termin willst.</h2>\r\n  <p>Schreib uns vorher, welche Kasse und welches Modell du hast. Wir sagen dir, ob es wahrscheinlich übernommen wird. Wir kennen die häufigsten Konstellationen auswendig und sparen dir den Anruf bei der Kasse, wenn die Antwort klar ist.</p>\r\n  <p>Termine in <a href=\"/wissen/\">allen unseren Standorten</a> meist innerhalb von 7 bis 10 Tagen. Bei Fragen zur Abrechnung selbst hilft auch unsere <a href=\"/wissen/\">Krankenkassen-Übersicht</a> auf der Webseite.</p>\r\n</div>",
    "faqs": [
      {
        "q": "Übernimmt die Grundversicherung Akupunktur bei euch?+",
        "a": "Nein. Die Grundversicherung übernimmt Akupunktur nur, wenn ein Arzt mit FMH-Titel und ASA-Fähigkeitsausweis sie durchführt. Unsere Therapeutinnen sind eidgenössisch diplomierte Naturheilpraktikerinnen, eine andere Berufskategorie. Abrechnung läuft über Zusatzversicherung."
      },
      {
        "q": "Wie finde ich heraus, ob meine Zusatzversicherung TCM deckt?+",
        "a": "Suche in deiner Police nach den Begriffen \"Komplementärmedizin\" oder \"Alternativmedizin\". Wenn sie auftauchen und EMR oder ASCA erwähnt sind, wird unsere Behandlung höchstwahrscheinlich übernommen. Im Zweifel: kurz anrufen oder uns die Police schicken."
      },
      {
        "q": "Brauche ich eine ärztliche Verordnung?+",
        "a": "Bei den meisten Zusatzversicherungen nein. Einige verlangen sie ab einer bestimmten Anzahl Sitzungen pro Jahr. Wir sagen dir vorher, wenn das in deinem Fall relevant ist."
      },
      {
        "q": "Was, wenn meine Kasse die Erstattung verweigert?+",
        "a": "Das passiert sehr selten, wenn vorher geklärt wurde. Falls doch: meist liegt es an einer fehlenden Information auf der Quittung. Wir stellen eine korrigierte Version aus. Bei echten Streitfällen unterstützen wir mit Belegen, ist aber in den letzten Jahren bei uns nicht vorgekommen."
      },
      {
        "q": "Lohnt sich eine neue Zusatzversicherung wegen TCM?+",
        "a": "Selten allein deswegen. Zusatzversicherungen für Komplementärmedizin kosten je nach Alter CHF 30 bis 80 pro Monat. Wenn du ohnehin regelmässig komplementärmedizinische Leistungen nutzt, rechnet es sich oft. Für eine einmalige Akupunktur-Serie meist nicht."
      }
    ],
    "related": [
      {
        "href": "/gesundheitsbibliothek/fragen/kosten-versicherung/",
        "label": "Kosten & Versicherung: häufige Fragen",
        "cat": "Fragen"
      },
      {
        "href": "/wissen/akupunktur-bei-nackenschmerzen/",
        "label": "Akupunktur bei Nackenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/krankenkassen/",
        "label": "Krankenkasse & TCM",
        "cat": "Übersicht"
      },
      {
        "href": "/standorte/",
        "label": "Alle Standorte",
        "cat": "TCM.ch"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/tcm-naturheilpraktiker-schweiz/",
        "label": "TCM-Heilpraktiker oder Naturheilpraktiker?",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "pcos-akupunktur-tcm",
    "title": "Akupunktur bei PCOS: Wirkung, Evidenz und Grenzen",
    "metaDesc": "Akupunktur und TCM bei PCOS: was Erfahrungen zeigen, wie sich der Zyklus regulieren lässt, PCOS und Kinderwunsch, und TCM ohne Pille. Ehrlich erklärt.",
    "region": "Schweizweit",
    "excerpt": "Was Akupunktur und TCM bei PCOS leisten können, wie sich der Zyklus begleiten lässt und was das für den Kinderwunsch bedeutet. Der Überblick.",
    "category": "Beschwerden verstehen",
    "h1": "Akupunktur bei PCOS: Wirkung, Evidenz und Grenzen",
    "lead": "PCOS ist die häufigste hormonelle Störung bei Frauen im gebärfähigen Alter. Was Akupunktur und TCM dabei realistisch leisten können, wo die Grenzen liegen und warum die Schulmedizin an den Anfang gehört, liest du hier ohne Schönfärberei.",
    "readingTime": "8 Min.",
    "ctaTitle": "PCOS mit TCM begleiten?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-07-03",
    "dateModified": "2026-08-12",
    "lastReviewed": "2026-08-12",
    "bodyHtml": "<h2>Was PCOS ist</h2>\n<p>Das polyzystische Ovarialsyndrom (mehr zum Krankheitsbild auf unserer Seite <a href=\"/beschwerden/pcos/\">PCOS</a>) betrifft schätzungsweise 8 bis 13 Prozent aller Frauen im gebärfähigen Alter. Typische Zeichen: seltene oder ausbleibende Eisprünge mit unregelmässigem Zyklus, erhöhte männliche Hormone (sichtbar etwa als verstärkte Körperbehaarung, Akne oder Haarausfall) und im Ultraschall viele kleine Follikel an den Eierstöcken. Für die Diagnose müssen zwei dieser drei Kriterien erfüllt sein, andere Ursachen ausgeschlossen.</p>\n<p>Was viele nicht wissen: PCOS ist häufig auch ein Stoffwechselthema. Ein grosser Teil der Betroffenen hat eine Insulinresistenz, unabhängig vom Gewicht. Das erklärt, warum Ernährung und Bewegung bei PCOS keine Nebensache sind, sondern zu den wirksamsten Hebeln überhaupt gehören.</p>\n<div class=\"wa-callout\"><div class=\"wa-callout-label\">Bitte ärztlich abklären</div><p>Die Diagnose PCOS gehört in die gynäkologische Praxis: Hormonstatus, Ultraschall, Ausschluss anderer Ursachen wie Schilddrüsenstörungen. Erst mit gesicherter Diagnose ergibt eine begleitende TCM-Behandlung Sinn.</p></div>\n<h2>Was die Schulmedizin macht</h2>\n<p>Je nach Ziel unterscheidet sich die Behandlung. Steht kein Kinderwunsch an, wird der Zyklus oft hormonell reguliert und die Stoffwechsellage angegangen, bei Insulinresistenz teils mit Metformin. Bei Kinderwunsch sind Medikamente zur Auslösung des Eisprungs, Letrozol oder Clomifen, die Standardtherapie mit guter Studienlage. Dazu kommt in jedem Fall die Basis: Gewichtsmanagement, Bewegung, Ernährung. Schon 5 bis 10 Prozent Gewichtsreduktion können bei übergewichtigen Betroffenen den Eisprung zurückbringen.</p>\n<p>Das vorweg, weil es die Messlatte ist: Jede ergänzende Methode, auch Akupunktur, muss sich daran messen lassen und ersetzt diese Basis nicht.</p>\n<h2>Was Akupunktur bei PCOS realistisch kann und was nicht</h2>\n<p>Hier sind wir bewusst nüchtern, denn zu PCOS gibt es eine der besten Einzelstudien der ganzen Akupunkturforschung, und ihr Ergebnis ist unbequem.</p>\n<p>Die grosse randomisierte PCOSAct-Studie (<a href=\"https://pubmed.ncbi.nlm.nih.gov/28655015/\" target=\"_blank\" rel=\"noopener\">Wu et al., JAMA 2017</a>) mit rund 1000 Frauen mit PCOS und Kinderwunsch verglich Akupunktur, Clomifen, beides kombiniert und eine Kontrolle. Ergebnis: Clomifen erhöhte die Lebendgeburtenrate deutlich, Akupunktur nicht. Wer dir Akupunktur als Fruchtbarkeitsbooster bei PCOS verkauft, ignoriert diese Studie.</p>\n<p>Was kleinere Studien und Übersichtsarbeiten andeuten: Elektroakupunktur könnte die Häufigkeit von Eisprüngen erhöhen und Hinweise auf günstige Effekte bei Insulinresistenz und erhöhten männlichen Hormonen liefern. Die Qualität dieser Belege ist allerdings begrenzt, ein <a href=\"https://pubmed.ncbi.nlm.nih.gov/41147529/\" target=\"_blank\" rel=\"noopener\">Cochrane-Review</a> kam zum Schluss, dass die Evidenz für Akupunktur bei PCOS insgesamt unzureichend ist.</p>\n<p>Wofür sich <a href=\"/therapien/akupunktur/\">Akupunktur</a> in der Begleitung bewährt, unabhängig von der PCOS-Spezifik: Stressreduktion, besserer Schlaf, Linderung von Zyklusbeschwerden und Unterleibsverspannungen, Unterstützung beim Dranbleiben an Lebensstiländerungen. Das klingt unspektakulär, ist im Alltag mit PCOS aber genau das, woran viele scheitern.</p>\n<div class=\"wa-pullquote\">Akupunktur macht bei PCOS keinen Eisprung auf Bestellung. Sie kann den Rahmen verbessern, in dem dein Körper und deine Therapie arbeiten.</div>\n<h2>Wie eine TCM-Begleitung bei uns aussieht</h2>\n<p>Wir starten mit einer ausführlichen Anamnese: Zyklusverlauf, Beschwerden, bisherige Befunde und Therapien, Schlaf, Stress, Ernährung. Puls- und Zungendiagnostik ergänzen das Bild. Daraus entsteht ein Behandlungsplan, typischerweise mit wöchentlicher Akupunktur über zwei bis drei Zyklen, bei Bedarf kombiniert mit einer individuell zusammengestellten Kräuterrezeptur und konkreten Ernährungsempfehlungen, die zur Insulinresistenz-Thematik passen. Die Grenzen der Kräuterdaten zu Schwangerschaft und Lebendgeburt erklärt <a href=\"/wissen/chinesische-kraeuter-bei-pcos/\">chinesische Kräuter bei PCOS und Kinderwunsch</a>; eine Zyklusveränderung allein beantwortet diese Frage nicht.</p>\n<p>Wichtig: Wir arbeiten neben deiner Gynäkologin, nicht gegen sie. Läuft eine Letrozol- oder Clomifen-Therapie oder eine Kinderwunschbehandlung, stimmen wir die Begleitung darauf ab. Und nach zwei bis drei Zyklen ziehen wir ehrlich Bilanz: Bringt es dir spürbar etwas? Wenn nicht, sagen wir dir das. Ein häufiger Grund für den Weg in die Praxis ist der unerfüllte <a href=\"/beschwerden/kinderwunsch/\">Kinderwunsch</a>; wie die TCM dabei begleitet, liest du im Artikel <a href=\"/wissen/kinderwunsch-akupunktur-tcm/\">Akupunktur und TCM bei Kinderwunsch</a>.</p>\n<h2>Krankenkasse</h2>\n<p>Die Behandlung läuft über die Zusatzversicherung Komplementärmedizin, die meisten Kassen übernehmen 70 bis 90 Prozent bei EMR- oder ASCA-registrierten Therapeutinnen. Alle unsere Therapeutinnen und Therapeuten sind registriert. Wir prüfen deine Deckung kostenlos, bevor Kosten entstehen. Wie die Abrechnung genau läuft, liest du auf unserer Seite zur <a href=\"/krankenkassen/\">Krankenkasse</a> und im Detail im Beitrag <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p>\n<h2>Wann du ärztlich abklären solltest</h2>\n<p>Zur Gynäkologin gehören: ausbleibende Perioden über drei Monate ohne bekannte Ursache, sehr starke oder sehr schmerzhafte Blutungen, rasche Zunahme von Körperbehaarung oder Haarausfall, unerfüllter Kinderwunsch nach zwölf Monaten (ab 35 nach sechs Monaten). PCOS erhöht langfristig das Risiko für Typ-2-Diabetes und Herz-Kreislauf-Erkrankungen, regelmässige Kontrollen gehören deshalb dazu, unabhängig von jeder TCM-Behandlung.</p>\n<p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Kann Akupunktur PCOS heilen?",
        "a": "Nein. PCOS ist nicht heilbar, aber gut behandelbar. Akupunktur kann Beschwerden wie Stress, Schlafprobleme und Zyklusschmerzen lindern und eine schulmedizinische Therapie begleiten. Die Basis bleiben gynäkologische Behandlung, Ernährung und Bewegung."
      },
      {
        "q": "Hilft Akupunktur beim Eisprung mit PCOS?",
        "a": "Die grosse PCOSAct-Studie (JAMA 2017) zeigte keine Verbesserung der Lebendgeburtenrate durch Akupunktur, Clomifen wirkte deutlich besser. Kleinere Studien deuten auf häufigere Eisprünge unter Elektroakupunktur hin, die Beleglage ist aber schwach. Wir sagen dir das ehrlich vor Behandlungsbeginn."
      },
      {
        "q": "Was bringt TCM bei PCOS konkret?",
        "a": "Bewährt hat sich die Begleitung bei Stress, Schlaf, Zyklusbeschwerden und beim Umsetzen von Lebensstiländerungen. Dazu kommen individuelle Ernährungsempfehlungen, die zur häufigen Insulinresistenz bei PCOS passen, und bei Bedarf eine Kräuterrezeptur."
      },
      {
        "q": "Übernimmt die Krankenkasse Akupunktur bei PCOS?",
        "a": "Über die Zusatzversicherung Komplementärmedizin meist ja, typisch 70 bis 90 Prozent bei EMR- oder ASCA-registrierten Therapeutinnen. Die Grundversicherung zahlt nur ärztliche Akupunktur. Wir prüfen deine Deckung kostenlos vor der ersten Behandlung."
      },
      {
        "q": "Wie lange dauert eine TCM-Begleitung bei PCOS?",
        "a": "Üblich sind wöchentliche Sitzungen über zwei bis drei Zyklen, danach ziehen wir gemeinsam Bilanz. Spürst du keinen Nutzen, brechen wir ab statt endlos weiterzubehandeln. PCOS ist ein Langzeitthema, die Akupunktur-Begleitung muss es nicht sein."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/kinderwunsch/",
        "label": "Kinderwunsch & TCM",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/kinderwunsch-akupunktur-tcm/",
        "label": "Akupunktur bei Kinderwunsch",
        "cat": "Artikel"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "kinderwunsch-akupunktur-tcm",
    "title": "Akupunktur bei IVF & Kinderwunschbehandlung: Zeitpunkt und Ablauf",
    "metaDesc": "Akupunktur begleitend zur Kinderwunschbehandlung: Timing rund um IVF, ICSI und Embryotransfer, Frequenz und realistische Einordnung. Der praktische Ablauf-Guide.",
    "region": "Schweizweit",
    "excerpt": "Der praktische Guide zum Ablauf: wann beginnen, wie oft behandeln und wie sich Akupunktur zeitlich rund um IVF, ICSI und Embryotransfer einordnen lässt.",
    "category": "Beschwerden verstehen",
    "h1": "Akupunktur bei IVF und Kinderwunschbehandlung: Zeitpunkt und Ablauf",
    "lead": "Du hast dich für eine Begleitung mit Akupunktur entschieden oder überlegst es dir: Dieser Guide beantwortet die praktischen Fragen. Wann beginnt man idealerweise, wie oft finden Behandlungen statt, und wie sieht das Timing rund um IVF, ICSI und Embryotransfer aus. Ohne Erfolgsversprechen, dafür mit einem realistischen Fahrplan.",
    "readingTime": "6 Min.",
    "ctaTitle": "Kinderwunsch mit TCM begleiten?",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-07-03",
    "dateModified": "2026-07-03",
    "lastReviewed": "2026-07-03",
    "bodyHtml": "<div class=\"wa-callout\"><div class=\"wa-callout-label\">Grundlagen zuerst?</div><p>Grundlagen, mögliche Ursachen und die Behandlung bei unerfülltem Kinderwunsch findest du auf der Übersichtsseite <a href=\"/beschwerden/kinderwunsch/\">Akupunktur bei Kinderwunsch</a>. Diese Seite hier konzentriert sich auf den praktischen Ablauf und das Timing.</p></div><h2>Kinderwunsch und TCM: der Überblick</h2><p>Ein unerfüllter Kinderwunsch belastet, und oft gibt es keine einzelne Ursache. Die TCM begleitet den Körper über mehrere Zyklen und setzt bei Zyklus, Eisprung, Durchblutung und Stress an. Was in der Praxis dazugehört, liest du auf unserer Seite zu <a href=\"/beschwerden/kinderwunsch/\">Kinderwunsch und TCM</a>.</p><h2>Akupunktur bei Kinderwunsch: Erfahrungen und Studienlage</h2><p>Viele Frauen berichten, dass sie sich unter regelmässiger <a href=\"/therapien/akupunktur/\">Akupunktur</a> ruhiger fühlen und ihr Zyklus regelmässiger wird. Die Studien dazu sind uneinheitlich und oft klein. Akupunktur kann begleiten und den Stress senken, ein Erfolg lässt sich daraus nicht ableiten und nicht versprechen.</p><h2>Akupunktur vor dem Embryotransfer</h2><p>Rund um den Embryotransfer wird Akupunktur häufig eingesetzt, auch um die Anspannung an diesem Tag zu senken. Ob sie die Erfolgsquote verbessert, ist wissenschaftlich nicht eindeutig geklärt. Sinnvoll ist sie als ergänzende Begleitung, abgestimmt mit deinem Kinderwunschzentrum, nicht als Ersatz für die medizinische Behandlung.</p><h2>Den Zyklus mit TCM begleiten</h2><p>Die TCM schaut auf den ganzen Rhythmus aus Schlaf, Verdauung, Stress und Bewegung. Behandelt wird mit Akupunktur und, wenn passend, mit individuell zusammengestellten chinesischen Kräutern. Ziel ist, einen unregelmässigen Zyklus über die Zeit zu stabilisieren. Steht PCOS im Hintergrund, findest du mehr auf unserer Seite zu <a href=\"/beschwerden/pcos/\">PCOS</a>.</p><h2>Wie oft Akupunktur bei Kinderwunsch?</h2><p>Üblich ist eine Begleitung über mehrere Zyklen, oft etwa einmal pro Woche, in IVF- oder ICSI-Phasen gezielt um die wichtigen Termine. Den genauen Rhythmus legt ihr gemeinsam fest, je nach Situation und Plan.</p><h2>Kosten und Krankenkasse</h2><p>Die Behandlung läuft über die Zusatzversicherung. Bei EMR-/ASCA-anerkannten Therapeutinnen beteiligen sich viele Kassen mit 80 bis 100 Prozent, die Grundversicherung nicht. Details findest du auf unserer Seite zur <a href=\"/krankenkassen/\">Krankenkasse</a>.</p><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Wie sind die Erfahrungen mit Akupunktur bei Kinderwunsch?",
        "a": "Viele empfinden die Behandlung als entlastend und den Zyklus als regelmässiger. Belege stammen aus kleinen Studien, ein Erfolg lässt sich nicht versprechen."
      },
      {
        "q": "Ist Akupunktur vor dem Embryotransfer sinnvoll?",
        "a": "Sie wird häufig ergänzend eingesetzt, auch zur Entspannung. Ein sicherer Effekt auf die Erfolgsquote ist nicht belegt. Das Timing stimmst du mit dem Kinderwunschzentrum ab."
      },
      {
        "q": "Wie oft Akupunktur bei Kinderwunsch?",
        "a": "Oft etwa einmal pro Woche über mehrere Zyklen, individuell angepasst und in IVF-Phasen um die wichtigen Termine getaktet."
      },
      {
        "q": "Kann TCM den Zyklus bei Kinderwunsch verbessern?",
        "a": "Die TCM kann einen unregelmässigen Zyklus über mehrere Zyklen begleiten und stabilisieren helfen. Wie stark, ist individuell."
      },
      {
        "q": "Zahlt die Krankenkasse?",
        "a": "Bei EMR-/ASCA-Therapeutinnen beteiligen sich viele Zusatzversicherungen. Die Grundversicherung deckt es nicht."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/kinderwunsch/",
        "label": "Kinderwunsch mit TCM begleiten",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/pcos/",
        "label": "PCOS & TCM",
        "cat": "Beschwerde"
      },
      {
        "href": "/krankenkassen/",
        "label": "Krankenkasse und TCM",
        "cat": "Info"
      }
    ]
  },
  {
    "slug": "was-bringt-shiatsu-wirkung-ablauf-kosten",
    "title": "Was bringt Shiatsu? Ablauf, Wirkung und Kosten",
    "metaDesc": "Was passiert bei einer Shiatsu-Massage? Erfahre, wie die Druckbehandlung abläuft, was Studien zeigen und wie du die Kostenübernahme klärst.",
    "region": "Schweizweit",
    "excerpt": "Was die japanische Druckpunkt-Methode realistisch kann, wie eine Sitzung abläuft und was die Krankenkasse übernimmt.",
    "category": "TCM in der Schweiz",
    "h1": "Was bringt Shiatsu? Wirkung, Ablauf und Kosten ehrlich erklärt",
    "lead": "Shiatsu gehört zu den beliebtesten Entspannungsbehandlungen der Schweiz, gleichzeitig ist die Studienlage dünn. Was die japanische Druckpunkt-Methode realistisch kann, wie eine Sitzung abläuft und was die Krankenkasse übernimmt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Shiatsu ausprobieren? Wir beraten dich ehrlich.",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-13",
    "dateModified": "2026-08-13",
    "lastReviewed": "2026-08-13",
    "bodyHtml": "<p>Shiatsu wirkt in erster Linie regulierend: Es senkt Anspannung, verbessert bei vielen den Schlaf und löst Verspannungen. Als Heilbehandlung für Krankheiten ist es wissenschaftlich nicht belegt. Wer Entspannung, Stressabbau und Körperwahrnehmung sucht, ist richtig. Wer eine Diagnose behandeln will, braucht zuerst die Schulmedizin.</p>\n<p>Genau diese Einordnung fehlt in vielen Texten über Shiatsu. Deshalb hier der ehrliche Überblick: Woher die Methode kommt, was in einer Sitzung passiert, was die Forschung tatsächlich hergibt und wann sich ein Termin lohnt.</p>\n<h2>Woher Shiatsu kommt</h2>\n<p>Shiatsu heisst wörtlich Fingerdruck. Die Methode entstand im Japan des frühen 20. Jahrhunderts aus der traditionellen Anma-Massage. Tokujiro Namikoshi systematisierte sie ab den 1920er-Jahren zu einer eigenständigen Behandlungsform, sein Schüler Shizuto Masunaga entwickelte sie später zum meridianorientierten Zen-Shiatsu weiter, das heute in Europa am weitesten verbreitet ist.</p>\n<p>Die Wurzeln teilt Shiatsu mit der chinesischen Medizin: Gearbeitet wird entlang derselben Leitbahnen-Landkarte wie bei <a href=\"/therapien/tuina/\">Tuina</a> und <a href=\"/therapien/akupunktur/\">Akupunktur</a>, nur mit anderem Werkzeug. Statt Nadeln oder kräftigen Massagegriffen setzt Shiatsu auf grossflächigen, gehaltenen Druck mit Daumen, Handflächen und teils Knien oder Ellbogen. In Europa verbreitete sich die Methode ab den 1970er-Jahren. In der Schweiz ist Shiatsu als Methode der KomplementärTherapie mit eigenem Berufsbild anerkannt, inklusive geregelter Ausbildung und Branchenzertifikat.</p>\n<p>Für dich heisst das: Shiatsu ist hierzulande kein Wellness-Zusatz, sondern ein geregelter Beruf. Therapeutinnen mit Branchenzertifikat OdA KT oder eidgenössischem Diplom in KomplementärTherapie haben eine mehrjährige Ausbildung mit supervidierter Praxis hinter sich. Diese Registrierung ist auch die Grundlage dafür, dass sich Zusatzversicherungen an den Kosten beteiligen.</p>\n<h2>Wie eine Behandlung abläuft</h2>\n<p>Du bleibst während der ganzen Behandlung bekleidet und liegst auf einer Matte am Boden oder auf einer Liege. Eine Sitzung dauert 50 bis 60 Minuten. Nach einem kurzen Gespräch zu Beschwerden und Tagesform arbeitet die Therapeutin mit rhythmischem Druck von Daumen und Handflächen, dazu kommen sanfte Dehnungen und Rotationen der Gelenke. Öl wird keines verwendet.</p>\n<p>Der Druck ist tief, aber langsam. Viele beschreiben es als gehaltenes Gefühl statt als Kneten wie bei einer Massage. Es entsteht kein Schmerz, einzelne Punkte können aber druckempfindlich sein, das meldest du einfach zurück. Danach bleibst du ein paar Minuten liegen. Dass du am Abend müde oder durstig bist, ist normal und kein Grund zur Sorge.</p>\n<div class=\"wa-callout\"><div class=\"wa-callout-label\">Gut zu wissen</div><p>Trag bequeme, dehnbare Kleidung, etwa Trainerhose und T-Shirt mit langen Ärmeln. Du musst dich nicht ausziehen, und es gibt keine Nadeln.</p></div>\n<p>Eine einzelne Sitzung reicht, um die Methode kennenzulernen. Willst du an einem Thema arbeiten, etwa Schlaf oder anhaltende Anspannung, planen wir meist vier bis sechs Sitzungen im Wochen- oder Zweiwochenrhythmus und ziehen dann ehrlich Bilanz: Spürst du einen Unterschied, machen weitere Termine Sinn. Spürst du keinen, beenden wir die Serie und schlagen dir etwas anderes vor, statt endlos weiterzubehandeln.</p>\n<h2>Was die Forschung sagt</h2>\n<p>Die Studienlage zu Shiatsu ist begrenzt, und das sagen wir offen. Ein systematischer Review von Robinson und Kollegen (<a href=\"https://pubmed.ncbi.nlm.nih.gov/21982157/\" target=\"_blank\" rel=\"noopener\">Robinson et al., BMC Complementary and Alternative Medicine 2011</a>) fand nur wenige belastbare Studien zu Shiatsu und konnte keine gesicherten Wirkaussagen ableiten. Konkret: Von 80 eingeschlossenen Studien untersuchten gerade einmal 9 Shiatsu selbst, darunter eine einzige randomisierte kontrollierte Studie. Das heisst nicht, dass Shiatsu nichts bewirkt, sondern dass gute Studien fehlen.</p>\n<p>Interessantes Detail aus demselben Review: Für die verwandte, punktuell arbeitende Akupressur war die Studienlage deutlich besser, mit brauchbarer Evidenz bei Schmerzen, etwa Menstruations- und Rückenschmerzen, bei postoperativer Übelkeit und für besseren Schlaf bei älteren Menschen. Die Druckpunkt-Logik selbst ist also nicht aus der Luft gegriffen, für Shiatsu als Gesamtmethode steht der Nachweis aber aus.</p>\n<p>Interessant ist eine grosse europäische Beobachtungsstudie mit über 600 Behandelten in drei Ländern (<a href=\"https://pubmed.ncbi.nlm.nih.gov/18990043/\" target=\"_blank\" rel=\"noopener\">Long, Journal of Alternative and Complementary Medicine 2008</a>): Die Teilnehmenden berichteten über sechs Monate hinweg von Verbesserungen bei Anspannung, Schlaf und Wohlbefinden, und die Behandlung erwies sich als gut verträglich. Als Beobachtungsstudie ohne Kontrollgruppe beweist das keine spezifische Wirkung, es spricht aber für hohe Zufriedenheit und Sicherheit.</p>\n<p>Ein paar Zahlen daraus, weil sie das Bild gut zeichnen: 948 Klientinnen und Klienten von 85 Praktizierenden in Österreich, Spanien und Grossbritannien starteten, 633 lieferten vollständige Daten über sechs Monate. Die deutlichsten Verbesserungen zeigten sich bei Anspannung und Stress sowie bei Beschwerden von Muskeln und Gelenken, mit mittleren Effektstärken. Unerwünschte Wirkungen meldeten 9 von 633 Personen, also unter anderthalb Prozent, durchwegs harmlose, und niemand brach die Behandlung deswegen ab. Das deckt sich mit dem klinischen Eindruck: Shiatsu gehört zu den verträglichsten Methoden überhaupt.</p>\n<div class=\"wa-pullquote\">Shiatsu ist sicher und wird als sehr angenehm erlebt. Spezifische Heilwirkungen sind nicht nachgewiesen, und genau so setzen wir es ein: als regulierende Begleitung, nicht als Therapieersatz.</div>\n<p>Wer dir Shiatsu als Heilmittel gegen Krankheiten verkauft, übertreibt. Seriös eingesetzt ist es eine Methode zur Regulation: weniger Anspannung, besserer Schlaf, mehr Körperwahrnehmung.</p>\n<h2>Wofür sich Shiatsu im Alltag bewährt</h2>\n<p>In der Praxis bewährt sich Shiatsu vor allem bei Stress und Erschöpfung, Schlafproblemen, Verspannungen in Nacken, Schultern und Rücken, zyklusbedingten Beschwerden und als Begleitung in belastenden Lebensphasen, auch neben laufenden schulmedizinischen Behandlungen. Viele Patientinnen und Patienten berichten von tiefer Entspannung während der Sitzung und einem ruhigeren Grundton in den Tagen danach.</p>\n<p>Typische Situationen aus unserer Praxis: die Projektleiterin, die seit Monaten nicht mehr durchschläft und abends nicht abschalten kann. Der Pflegefachmann im Schichtdienst, dessen Nacken nie ganz locker wird. Die Frau in den Wechseljahren, die neben der ärztlichen Begleitung etwas für ihr Körpergefühl tun will. In solchen Konstellationen ist Shiatsu eine sinnvolle, risikoarme Option, gerade weil es laufende medizinische Behandlungen nicht stört.</p>\n<p>Je konkreter und akuter eine körperliche Beschwerde ist, desto eher gehören ärztliche Abklärung und gezieltere Methoden an den Anfang: Physiotherapie, medizinische Massage, Tuina oder Akupunktur. Shiatsu ersetzt keine Diagnose und keine Therapie, es ergänzt sie.</p>\n<h2>Shiatsu, Tuina, Massage oder Akupunktur?</h2>\n<p><strong>Shiatsu</strong> passt, wenn dein Ziel Entspannung und Regulation ist: Stress, Schlaf, allgemeine Anspannung. Es arbeitet ruhig, am bekleideten Körper, am gesamten Spannungsniveau.</p>\n<p><strong><a href=\"/therapien/tuina/\">Tuina</a></strong> und <strong><a href=\"/therapien/massage/\">medizinische Massage</a></strong> arbeiten kräftiger und gezielter an muskulären Problemzonen. Bei einer akuten Nackenverspannung oder einem verhärteten Rücken sind sie meist die direktere Wahl.</p>\n<p><strong><a href=\"/therapien/akupunktur/\">Akupunktur</a></strong> ist die punktuelle, beschwerdebezogene Behandlung: Sie wird gezielt bei definierten Beschwerden wie Schmerzen, Migräne oder Schlafstörungen eingesetzt und hat für einzelne Indikationen die deutlich bessere Studienlage.</p>\n<p>Noch eine Verwandte: die <a href=\"/therapien/akupressur/\">Akupressur</a>. Auch sie arbeitet mit Druck statt Nadeln, bleibt aber punktuell und beschwerdebezogen, während Shiatsu den ganzen Körper in einer durchgehenden Sequenz behandelt.</p>\n<p>Kombinationen sind möglich und oft sinnvoll, etwa Akupunktur für die Beschwerde und Shiatsu für das Spannungsniveau dahinter. Wir beraten dich ehrlich, welche Methode zu deinem Anliegen passt, auch wenn es eine andere ist als die angefragte.</p>\n<h2>Für wen Shiatsu nicht oder nur angepasst geeignet ist</h2>\n<p>Nicht behandelt wird bei akuten Verletzungen, frischen Operationen, fieberhaften Infekten und Thrombose-Verdacht. Bei starker Osteoporose wird der Druck deutlich reduziert oder auf eine andere Methode ausgewichen. In der Schwangerschaft ist Shiatsu möglich, aber angepasst, sag es vor der Behandlung. Auch bei Krebserkrankungen ist Shiatsu als begleitende Entspannung grundsätzlich möglich, aber nur in Absprache mit dem Behandlungsteam und mit deutlich angepasstem Druck. Und bei unklaren oder neuen Beschwerden gilt: zuerst ärztlich abklären. Shiatsu diagnostiziert nichts.</p>\n<h2>Woran du seriöses Shiatsu erkennst</h2>\n<p>Eine seriöse Therapeutin fragt zuerst nach deiner Gesundheit, deinen Vorerkrankungen und deinen Medikamenten, bevor sie behandelt. Sie verspricht keine Heilung von Krankheiten, sondern spricht von Begleitung und Regulation. Sie ist registriert, nennt die Kosten transparent, und sie rät dir zur ärztlichen Abklärung, wenn deine Beschwerden neu, unklar oder stark sind. Und sie passt sich an: Wenn dir der Druck zu kräftig ist oder eine Position unangenehm, sagst du es, und es wird geändert. Alles andere wäre ein Grund, die Praxis zu wechseln.</p>\n<h2>Kosten und Krankenkasse</h2>\n<p>Shiatsu wird über die Zusatzversicherung für Komplementärmedizin bzw. KomplementärTherapie abgerechnet, sofern die Therapeutin entsprechend registriert ist (EMR, ASCA bzw. Branchenzertifikat OdA KT). Die meisten Kassen übernehmen dann 70 bis 90 Prozent, die Grundversicherung zahlt nicht. Wichtig: Nicht jede Zusatzversicherung deckt jede Methode gleich, und einzelne Kassen führen eigene Therapeutenlisten. Genau deshalb lohnt sich der Deckungs-Check vor dem ersten Termin und nicht erst bei der Rückerstattung. Wir prüfen deine Deckung kostenlos, bevor Kosten entstehen. Was die Kassen bei Shiatsu konkret übernehmen, steht unter <a href=\"/krankenkassen/shiatsu/\">Shiatsu &amp; Krankenkasse</a>. Wie die Abrechnung im Detail funktioniert, liest du im Beitrag <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Krankenkasse und TCM</a>.</p>\n<p>Alles zu Terminen, Standorten und Ablauf bei uns findest du auf der <a href=\"/therapien/shiatsu/\">Shiatsu-Behandlungsseite</a>.</p>\n<p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Robinson N, Lorenc A, Liao X. The evidence for Shiatsu: a systematic review of Shiatsu and acupressure. BMC Complementary and Alternative Medicine, 2011. Long AF. The effectiveness of shiatsu: findings from a cross-European, prospective observational study. Journal of Alternative and Complementary Medicine, 2008.</em></p>",
    "faqs": [
      {
        "q": "Ist die Wirkung von Shiatsu wissenschaftlich belegt?",
        "a": "Nur begrenzt. Ein systematischer Review von 2011 fand zu wenige hochwertige Studien für gesicherte Aussagen. Eine grosse Beobachtungsstudie zeigte anhaltend berichtete Verbesserungen bei Anspannung und Schlaf. Shiatsu gilt als sicher und entspannend, nachgewiesene Heilwirkungen gibt es nicht."
      },
      {
        "q": "Wie oft sollte man Shiatsu machen?",
        "a": "Für Entspannung reicht vielen eine Sitzung alle zwei bis vier Wochen. Bei Stressphasen oder Schlafproblemen starten wir oft mit wöchentlichen Terminen über vier bis sechs Wochen und ziehen dann Bilanz, ob es dir spürbar etwas bringt."
      },
      {
        "q": "Wie fühlt man sich nach Shiatsu?",
        "a": "Die meisten fühlen sich angenehm schwer, ruhig und müde, manche am Folgetag besonders wach. Leichter Muskelkater-artiger Nachhall ist möglich und harmlos. Trink nach der Behandlung genug und plane keinen intensiven Sport direkt danach."
      },
      {
        "q": "Was ist der Unterschied zwischen Shiatsu und Massage?",
        "a": "Klassische Massage bearbeitet Muskeln und Gewebe direkt, meist mit Öl auf der Haut. Shiatsu arbeitet am bekleideten Körper mit ruhigem Druck entlang der Meridiane und wirkt eher auf das gesamte Spannungsniveau als auf einzelne Muskeln."
      },
      {
        "q": "Kann Shiatsu Nebenwirkungen haben?",
        "a": "Ernsthafte Nebenwirkungen sind bei fachgerechter Behandlung sehr selten. Möglich sind Müdigkeit, vorübergehendes Aufleben von Beschwerden oder Druckempfindlichkeit. Bei akuten Verletzungen, Thrombose-Verdacht oder Fieber wird nicht behandelt. Sag deiner Therapeutin, was medizinisch bei dir läuft."
      }
    ],
    "related": [
      { "href": "/wissen/shiatsu-selbstbehandlung/", "label": "Shiatsu-Selbstbehandlung für zu Hause", "cat": "Artikel" },
      {
        "href": "/therapien/shiatsu/",
        "label": "Shiatsu Behandlung",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/tuina/",
        "label": "Tuina Massage",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      }
    ]
  },
  {
    "slug": "tcm-luzern-erfahrungen-ablauf",
    "title": "TCM in Luzern: Ablauf, Erfahrungen & was dich erwartet",
    "metaDesc": "Wie eine TCM-Behandlung in Luzern abläuft: Anamnese, Puls- und Zungenbefund, Kosten nach Tarif 590 und was die Studien zu Akupunktur wirklich zeigen.",
    "region": "Luzern",
    "excerpt": "Ablauf einer TCM-Erstbehandlung, ehrliche Studienlage, Kosten nach Tarif 590 und wie es mit TCM in Luzern weitergeht.",
    "category": "Standorte",
    "h1": "TCM in Luzern: Wie eine Behandlung abläuft und was dich erwartet",
    "lead": "Du überlegst, in Luzern eine TCM-Praxis aufzusuchen, und willst vorher wissen, worauf du dich einlässt. Hier steht der Ablauf Schritt für Schritt, was die Studien belegen und was nicht, was eine Sitzung kostet und wie viel deine Zusatzversicherung davon übernimmt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Warteliste Luzern: unverbindlich vormerken",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-17",
    "dateModified": "2026-12-08",
    "lastReviewed": "2026-08-17",
    "bodyHtml": "<div class=\"wa-callout\"><div class=\"wa-callout-label\">Das Wichtigste in Kürze</div><p>Eine TCM-Erstbehandlung dauert rund 90 Minuten: ausführliche Anamnese, Puls- und Zungenbefund, danach meist schon die erste Nadelung. Eine Sitzung kostet in der Region Luzern 130 bis 160 Franken nach Tarif 590, die Erstkonsultation liegt wegen der längeren Dauer darüber. Ist die behandelnde Person EMR- und ASCA-registriert, übernehmen die meisten Zusatzversicherungen 80 bis 100 Prozent. Am besten belegt ist Akupunktur bei chronischen Schmerzen und zur Migräneprophylaxe; bei vielen anderen Anwendungen ist die Datenlage dünn.</p></div><p>Wer in Luzern nach TCM sucht, steht meist vor derselben Frage: Was passiert da eigentlich, und lohnt sich das für mein Problem? Dieser Artikel beantwortet das der Reihe nach, mit konkreten Zahlen statt Andeutungen. Eines vorweg in eigener Sache: Ein eigener Standort in Luzern ist für 2027/2028 in Prüfung; eine Eröffnung ist noch nicht bestätigt. Der Ablauf, die Kosten und die Studienlage, die hier beschrieben werden, gelten trotzdem für jede seriöse Praxis in der Stadt.</p><h2>Wie eine TCM-Erstbehandlung abläuft</h2><p>Der erste Termin ist kein Schnelldurchlauf. Rechne mit 60 Minuten, und ein guter Teil davon ist Gespräch.</p><h3>1. Anamnese, rund 60 Minuten für den ganzen Termin</h3><p>Am Anfang steht die Frage, seit wann die Beschwerden bestehen, was sie verschlimmert und was sie lindert. Danach geht es weiter, als du es aus einer normalen Sprechstunde kennst: Schlaf, Verdauung, Appetit, Menstruation, Stresslevel, Kälte- oder Wärmeempfinden, frühere Erkrankungen, aktuelle Medikamente. Das wirkt beim ersten Mal ausufernd, hat aber einen praktischen Grund. Zwei Menschen mit Rückenschmerzen bekommen in der TCM nicht automatisch dieselbe Behandlung, und die Unterscheidung ergibt sich aus genau diesen Nebeninformationen.</p><p>Bring mit, was du hast: Arztberichte, MRT-Befunde, Laborwerte, eine Liste deiner Medikamente. Das spart Zeit und verhindert, dass zwei Behandlungen nebeneinander herlaufen, ohne voneinander zu wissen.</p><h3>2. Puls- und Zungenbefund</h3><p>Diese beiden Untersuchungen gehören zu jeder TCM-Anamnese und werden oft mystifiziert. Nüchtern betrachtet sind sie das, was sie sind: eine standardisierte Befunderhebung aus einer jahrhundertealten Diagnosetradition. Beim Puls wird an beiden Handgelenken an je drei Stellen getastet und auf Qualitäten wie Tiefe, Kraft, Rhythmus und Spannung geachtet. Bei der Zunge geht es um Farbe, Form, Feuchtigkeit und Belag.</p><p>Ehrlich eingeordnet: Diese Befunde sind nicht mit einer bildgebenden Untersuchung vergleichbar, und ihre Zuverlässigkeit zwischen verschiedenen Behandelnden ist in Studien mässig. Sie ersetzen keine schulmedizinische Diagnostik und sollen es auch nicht. Was sie leisten, ist eine Einordnung innerhalb des TCM-Systems, aus der sich die Punktauswahl ableitet. Eine Praxis, die dir aus dem Zungenbefund eine Organerkrankung diagnostiziert, überschreitet ihre Kompetenz. Geh dort nicht hin.</p><h3>3. Behandlungsplan</h3><p>Nach der Untersuchung solltest du eine konkrete Ansage bekommen: welche Methode, wie viele Sitzungen, in welchem Abstand, und was das insgesamt kostet. Bei uns gehört dazu auch der umgekehrte Fall. Wenn <a href=\"/therapien/akupunktur/\">Akupunktur</a> für dein Anliegen wenig beizutragen hat, sagen wir das beim ersten Termin und nicht nach der achten Sitzung.</p><p>Meist folgt direkt eine erste Behandlung. Die Nadeln sind deutlich feiner als eine Injektionsnadel. Beim Setzen spüren die meisten ein kurzes Ziehen oder einen dumpfen Druck, danach liegst du 20 bis 30 Minuten ruhig.</p><h3>4. Folgetermine</h3><p>Folgetermine dauern 45 bis 60 Minuten und liegen zu Beginn meist eine Woche auseinander. Nach vier bis sechs Sitzungen ist der Punkt, an dem sich beurteilen lässt, ob etwas passiert. Passiert nichts, ist das ein Grund aufzuhören, kein Grund für ein grösseres Paket.</p><div class=\"wa-pullquote\">Nach vier bis sechs Sitzungen weisst du, ob es wirkt. Wer dir vorher ein Zehnerabo verkauft, verkauft dir Planungssicherheit, die er nicht hat.</div><h2>Was Akupunktur realistisch kann</h2><p>Die Studienlage ist besser als viele Skeptiker glauben und schwächer als viele Praxen behaupten. Sie unterscheidet sich stark je nach Beschwerde.</p><h3>Chronische Schmerzen: gut belegt</h3><p>Die belastbarste Arbeit dazu ist die Metaanalyse individueller Patientendaten von <a href=\"https://pubmed.ncbi.nlm.nih.gov/29198932/\" target=\"_blank\" rel=\"noopener\">Vickers und Kollegen (2018, Journal of Pain)</a>. Sie wertete Rohdaten von 20'827 Patientinnen und Patienten aus 39 randomisierten Studien aus. Ergebnis: Akupunktur schnitt bei chronischen Muskel-Skelett-Schmerzen, Arthrose, chronischem Kopfschmerz und Schulterschmerz besser ab als Scheinakupunktur und deutlich besser als keine Akupunktur. Der Effekt hielt an, ein Jahr später war er nur etwa 15 Prozent kleiner.</p><p>Das ist auch für <a href=\"/beschwerden/rueckenschmerzen/\">chronische Rückenschmerzen</a> die relevante Evidenz, weil unspezifische Muskel-Skelett-Schmerzen den grössten Anteil der ausgewerteten Daten ausmachen.</p><h3>Migräneprophylaxe: gut belegt</h3><p>Der <a href=\"https://pubmed.ncbi.nlm.nih.gov/27351677/\" target=\"_blank\" rel=\"noopener\">Cochrane-Review von Linde et al. (2016)</a> fasst 22 Studien mit 4985 Teilnehmenden zusammen. Verglichen mit keiner vorbeugenden Behandlung halbierte sich die Kopfschmerzhäufigkeit bei 41 Prozent der Akupunkturgruppe gegenüber 17 Prozent der Kontrollgruppe. Gegenüber Scheinakupunktur war der Vorsprung kleiner, aber statistisch bedeutsam: 50 gegenüber 41 Prozent. Die Evidenzqualität stufen die Autoren als moderat ein. Wie wir bei Migräne konkret vorgehen, steht auf unserer Seite zu <a href=\"/beschwerden/migraene/\">Migräne</a>.</p><h3>Spannungskopfschmerz: belegt, mit Einschränkung</h3><p>Ein zweiter <a href=\"https://pubmed.ncbi.nlm.nih.gov/27092807/\" target=\"_blank\" rel=\"noopener\">Cochrane-Review derselben Gruppe (2016)</a> untersuchte 12 Studien mit 2349 Teilnehmenden. Gegenüber der Routineversorgung halbierte sich die Kopfschmerzhäufigkeit bei 48 gegenüber 19 Prozent. Die Einschränkung steht im selben Review: In vier Studien, die Akupunktur direkt mit Physiotherapie, Massage oder Bewegungstherapie verglichen, war kein Vorteil für die Akupunktur nachweisbar.</p><h3>Wo die Evidenz dünn ist</h3><p>Der Unterschied zwischen echter und Scheinakupunktur ist in fast allen guten Studien klein. Das heisst: Ein erheblicher Teil der Wirkung kommt nicht aus der exakten Nadelposition, sondern aus dem Setting, der Zuwendung und der Erwartung. Das macht die Wirkung nicht wertlos, sie ist bei den Patientinnen ja messbar angekommen. Aber es entwertet jede Praxis, die Punktgenauigkeit zum Alleinstellungsmerkmal erklärt.</p><p>Für viele weitere Anwendungen ist die Datenlage schwach oder widersprüchlich: Verdauungsbeschwerden, Allergien, Erschöpfungszustände, Tinnitus. Es gibt Hinweise und viele Praxisberichte, aber keine Evidenz auf dem Niveau der Schmerzstudien. Und Langzeitdaten über zwölf Monate hinaus fehlen fast überall. Wer dir bei diesen Themen Sicherheit verspricht, hat die Studien nicht gelesen.</p><h2>Rote Flaggen: wann zuerst zur Ärztin</h2><p>TCM ist eine ergänzende Methode. Es gibt Symptome, bei denen die erste Adresse eine ärztliche Abklärung ist, nicht eine TCM-Praxis. Melde dich hausärztlich oder im Notfall, wenn eines davon zutrifft:</p><ul>\n<li><strong>Ungewollter Gewichtsverlust</strong> ohne Erklärung, besonders zusammen mit Nachtschweiss oder Fieber.</li>\n<li><strong>Neurologische Ausfälle</strong>: Taubheit, Kraftverlust in Arm oder Bein, Sprach- oder Sehstörungen, plötzliche Gangunsicherheit.</li>\n<li><strong>Störungen von Blase oder Darm</strong> zusammen mit Rückenschmerzen oder einem Taubheitsgefühl im Reithosenbereich. Das ist ein Notfall.</li>\n<li><strong>Plötzliche, sehr starke Schmerzen</strong>, die anders sind als alles bisher, oder Rückenschmerzen nach einem Sturz.</li>\n<li><strong>Brustschmerz, Atemnot, einseitige Beinschwellung.</strong></li>\n<li><strong>Anhaltendes Fieber</strong> ohne klare Ursache, Kopfschmerz mit Nackensteifigkeit.</li>\n<li><strong>Schmerzen bei bekannter Krebserkrankung</strong> oder unter Immunsuppression.</li>\n</ul><p>Eine gute Praxis fragt diese Punkte in der Anamnese aktiv ab und schickt dich weiter, wenn etwas auffällt. Das ist kein Zeichen von Unfähigkeit, sondern das Gegenteil.</p><h2>Kosten in Luzern</h2><p>Abgerechnet wird nach <strong>Tarif 590</strong>, dem anerkannten Tarif für Komplementärtherapien, nach Behandlungsdauer. In der Region Luzern liegt eine Folgesitzung damit bei <strong>130 bis 160 Franken</strong>. Die Erstkonsultation dauert länger und liegt entsprechend darüber, meist zwischen 170 und 210 Franken.</p><p>Bezahlt wird das über die <strong>Zusatzversicherung für Komplementärmedizin</strong>, nicht über die Grundversicherung. Diese Unterscheidung ist der häufigste Irrtum. Voraussetzung ist, dass die behandelnde Person in den Registern <strong>EMR</strong> oder <strong>ASCA</strong> eingetragen ist. Ist sie das, beteiligen sich die meisten Zusatzversicherungen mit <strong>80 bis 100 Prozent</strong> pro Sitzung, begrenzt durch eine Jahreslimite, die je nach Modell zwischen 500 und 3000 Franken liegt.</p><p>Zwei Dinge klärst du vor dem ersten Termin, dann gibt es keine Überraschung: Ist die Person registriert, und was deckt dein Modell konkret? Bei uns übernehmen wir den Deckungscheck kostenlos, du schickst uns Kasse und Modell und bekommst die Zahl vorher. Die Grundlagen dazu stehen auf unserer Seite zur <a href=\"/krankenkassen/\">Krankenkasse</a>, die konkreten Beträge unter <a href=\"/standorte/luzern/kosten/\">Kosten und Krankenkasse in Luzern</a>.</p><h2>Die Situation in Luzern heute</h2><p>Luzern ist mit TCM nicht unversorgt. In der Stadt und in den Agglomerationsgemeinden gibt es mehrere Einzelpraxen und Therapeut:innen in Gemeinschaftspraxen, viele davon EMR-anerkannt und fachlich solide. Wer heute eine Behandlung sucht, findet eine.</p><p>Ein Standort mit mehreren Behandelnden kann den fachlichen Austausch und die Koordination bei komplexeren Anliegen erleichtern. Das ist ein Ziel unseres Kliniknetzwerks.</p><p>Für <a href=\"/standorte/luzern/\">TCM Luzern</a> prüfen wir einen Standort in der Stadt für <strong>2027/2028</strong>. Adresse, Team und Eröffnungsdatum stehen noch nicht fest. Für Tuina findest du den aktuellen Stand unter <a href=\"/massage-luzern/\">Massage in Luzern</a>.</p><p>Bis dahin gibt es zwei sinnvolle Wege. Erstens: Trag dich auf die Warteliste ein, dann informieren wir dich, sobald Eröffnung und Terminvergabe feststehen. Zweitens, wenn du nicht warten willst: Unsere <a href=\"/akupunktur-tcm-zuerich/\">Akupunktur-Praxen in Zürich</a> sind ab Luzern mit dem Zug in etwa 45 Minuten erreichbar, dort behandeln Partnerpraxen im TCM.ch Netzwerk bereits. Wer regelmässig Termine braucht, fährt damit oft besser als mit langem Warten vor Ort. Was dich an unserem künftigen Standort erwartet und wie <a href=\"/standorte/luzern/\">Akupunktur in Luzern</a> bei uns ablaufen wird, steht auf der Standortseite.</p><h2>Worauf du bei der Praxiswahl achten solltest</h2><p>Unabhängig davon, für wen du dich entscheidest, gibt es ein paar Punkte, die eine seriöse Praxis erfüllt:</p><ul>\n<li><strong>EMR- oder ASCA-Registrierung</strong>, öffentlich nachprüfbar. Ohne die zahlt keine Zusatzversicherung.</li>\n<li><strong>Ein Erstgespräch, das mindestens 45 bis 60 Minuten dauert.</strong> Wer nach 15 Minuten zur Nadel greift, kann keine Anamnese gemacht haben.</li>\n<li><strong>Eine klare Aussage nach vier bis sechs Sitzungen</strong>, ob die Behandlung anschlägt, statt einer offenen Verlängerung.</li>\n<li><strong>Bereitschaft, dich weiterzuschicken.</strong> Eine Praxis, die für alles zuständig ist, ist für nichts zuständig.</li>\n<li><strong>Keine Versprechen.</strong> Wer Heilung zusagt oder dir empfiehlt, verschriebene Medikamente abzusetzen, ist ein Risiko und keine Hilfe.</li>\n</ul><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung, TCM.ch. Quellen: Vickers AJ et al., Acupuncture for Chronic Pain: Update of an Individual Patient Data Meta-Analysis, Journal of Pain 2018 (PMID 29198932). Linde K et al., Acupuncture for the prevention of episodic migraine, Cochrane Database of Systematic Reviews 2016, CD001218 (PMID 27351677). Linde K et al., Acupuncture for the prevention of tension-type headache, Cochrane Database of Systematic Reviews 2016, CD007587 (PMID 27092807). Tarifangaben nach Tarif 590 für Komplementärtherapien.</em></p>",
    "faqs": [
      {
        "q": "Was kostet eine TCM-Behandlung in Luzern?",
        "a": "Eine Folgesitzung liegt bei 130 bis 160 Franken, abgerechnet nach Tarif 590 nach Behandlungsdauer. Die Erstkonsultation dauert länger und kostet entsprechend mehr, meist 170 bis 210 Franken. Lass dir die Zahlen vor dem ersten Termin nennen, seriöse Praxen sagen sie dir ohne Nachfrage."
      },
      {
        "q": "Zahlt die Krankenkasse Akupunktur in Luzern?",
        "a": "Über die Zusatzversicherung für Komplementärmedizin ja, über die Grundversicherung nein. Voraussetzung ist eine EMR- oder ASCA-Registrierung der behandelnden Person. Die meisten Zusatzversicherungen übernehmen dann 80 bis 100 Prozent pro Sitzung, begrenzt durch eine Jahreslimite von je nach Modell 500 bis 3000 Franken. Verbindlich ist immer deine Police, deshalb lohnt sich ein Deckungscheck vorab."
      },
      {
        "q": "Wie viele Sitzungen brauche ich?",
        "a": "Nach vier bis sechs Sitzungen lässt sich beurteilen, ob die Behandlung anschlägt. Akute Beschwerden sprechen oft schneller an, chronische Muster brauchen länger. Wenn sich nach sechs Terminen nichts bewegt, ist das ein Grund aufzuhören und nicht ein Grund für ein grösseres Paket."
      },
      {
        "q": "Tut Akupunktur weh?",
        "a": "Die Nadeln sind viel feiner als eine Injektionsnadel. Beim Setzen spüren die meisten ein kurzes Ziehen oder einen dumpfen Druck, danach liegen die Nadeln 20 bis 30 Minuten ruhig. Starke Schmerzen gehören nicht dazu. Sag jederzeit Bescheid, wenn etwas unangenehm ist."
      },
      {
        "q": "Wann eröffnet TCM.ch in Luzern?",
        "a": "Ein Standort in Luzern ist für 2027/2028 in Prüfung. Adresse und Eröffnungsdatum stehen noch nicht fest. Auf der Warteliste erhältst du Informationen, sobald Eröffnung und Terminvergabe bestätigt sind. Bis dahin kannst du dich an einen bestehenden Standort wenden."
      }
    ],
    "related": [
      {
        "href": "/standorte/luzern/",
        "label": "Standort Luzern",
        "cat": "Standort"
      },
      {
        "href": "/wissen/akupunktur-bei-rueckenschmerzen/",
        "label": "Akupunktur bei Rückenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-basel-erfahrungen-ablauf",
    "title": "TCM in Basel: Ablauf, Erfahrungen & was dich erwartet",
    "metaDesc": "Wie eine TCM-Behandlung abläuft: Anamnese, Puls- und Zungenbefund, Kosten nach Tarif 590 und was die Studien zu Akupunktur wirklich zeigen. Ehrlich erklärt.",
    "region": "Basel",
    "excerpt": "Ablauf einer TCM-Erstbehandlung, ehrliche Studienlage, Kosten nach Tarif 590 und wie es mit TCM in der Region Basel weitergeht.",
    "category": "Standorte",
    "h1": "TCM in Basel: Wie eine Behandlung abläuft und was dich erwartet",
    "lead": "Du überlegst, eine TCM-Praxis aufzusuchen, und willst vorher wissen, worauf du dich einlässt. Hier steht der Ablauf Schritt für Schritt, was die Studien belegen und was nicht, was eine Sitzung kostet und wie viel deine Zusatzversicherung davon übernimmt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Termin in Basel anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-17",
    "dateModified": "2026-08-17",
    "lastReviewed": "2026-08-17",
    "bodyHtml": "<div class=\"wa-callout\"><div class=\"wa-callout-label\">Das Wichtigste in Kürze</div><p>Eine TCM-Erstbehandlung dauert rund 90 Minuten: ausführliche Anamnese, Puls- und Zungenbefund, danach meist schon die erste Nadelung. Eine Sitzung kostet in der Region 130 bis 160 Franken nach Tarif 590, die Erstkonsultation liegt wegen der längeren Dauer darüber. Ist die behandelnde Person EMR- und ASCA-registriert, übernehmen die meisten Zusatzversicherungen 80 bis 100 Prozent. Am besten belegt ist Akupunktur bei chronischen Schmerzen und zur Migräneprophylaxe; bei vielen anderen Anwendungen ist die Datenlage dünn.</p></div><p>Wer eine TCM-Behandlung erwägt, will meist dasselbe wissen: Was passiert beim ersten Termin, was ist belegt, und was kostet das Ganze? Dieser Artikel beantwortet das der Reihe nach, mit Zahlen statt Andeutungen. In eigener Sache vorweg: Unsere Praxis liegt an der Steinenvorstadt 73, mitten in der Stadt. Ablauf, Kosten und Studienlage gelten darüber hinaus für jede seriöse Praxis in der Region.</p><h2>So läuft die Erstbehandlung ab</h2><p>Der erste Termin ist kein Schnelldurchlauf. Rechne mit 60 Minuten, und ein guter Teil davon ist Gespräch.</p><h3>Die Anamnese nimmt den grössten Teil der Stunde ein</h3><p>Am Anfang steht die Frage, seit wann die Beschwerden bestehen, was sie verschlimmert und was sie lindert. Danach geht es weiter, als du es aus einer normalen Sprechstunde kennst: Schlaf, Verdauung, Appetit, Menstruation, Stresslevel, Kälte- oder Wärmeempfinden, frühere Erkrankungen, aktuelle Medikamente. Das wirkt beim ersten Mal ausufernd, hat aber einen praktischen Grund. Zwei Menschen mit demselben Rückenschmerz bekommen in der TCM nicht automatisch dieselbe Behandlung, und die Unterscheidung ergibt sich aus genau diesen Nebeninformationen.</p><p>Bring mit, was du hast: Arztberichte, MRT-Befunde, Laborwerte, eine Liste deiner Medikamente. Das spart Zeit und verhindert, dass zwei Behandlungen nebeneinander herlaufen, ohne voneinander zu wissen.</p><h3>Puls- und Zungenbefund, nüchtern betrachtet</h3><p>Diese beiden Untersuchungen gehören zu jeder TCM-Anamnese und werden oft mystifiziert. Sachlich sind sie das, was sie sind: eine standardisierte Befunderhebung aus einer jahrhundertealten Diagnosetradition. Beim Puls wird an beiden Handgelenken an je drei Stellen getastet und auf Qualitäten wie Tiefe, Kraft, Rhythmus und Spannung geachtet. Bei der Zunge geht es um Farbe, Form, Feuchtigkeit und Belag.</p><p>Ehrlich eingeordnet: Diese Befunde sind nicht mit einer bildgebenden Untersuchung vergleichbar, und ihre Übereinstimmung zwischen verschiedenen Behandelnden ist in Studien mässig. Sie ersetzen keine schulmedizinische Diagnostik und sollen es auch nicht. Was sie leisten, ist eine Einordnung innerhalb des TCM-Systems, aus der sich die Punktauswahl ableitet. Eine Praxis, die dir aus dem Zungenbefund eine Organerkrankung diagnostiziert, überschreitet ihre Kompetenz. Geh dort nicht hin.</p><h3>Behandlungsplan und Folgetermine</h3><p>Nach der Untersuchung solltest du eine konkrete Ansage bekommen: welche Methode, wie viele Sitzungen, in welchem Abstand, und was das insgesamt kostet. Dazu gehört auch der umgekehrte Fall. Wenn <a href=\"/therapien/akupunktur/\">Akupunktur</a> für dein Anliegen wenig beizutragen hat, sollte das beim ersten Termin gesagt werden und nicht nach der achten Sitzung.</p><p>Meist folgt direkt eine erste Behandlung. Die Nadeln sind deutlich feiner als eine Injektionsnadel. Beim Setzen spüren die meisten ein kurzes Ziehen oder einen dumpfen Druck, danach liegst du 20 bis 30 Minuten ruhig. Folgetermine dauern 45 bis 60 Minuten und liegen zu Beginn meist eine Woche auseinander.</p><div class=\"wa-pullquote\">Nach vier bis sechs Sitzungen weisst du, ob es wirkt. Wer dir vorher ein Zehnerabo verkauft, verkauft dir Planungssicherheit, die er nicht hat.</div><h2>Was die Studienlage sagt</h2><p>Die Evidenz ist besser als viele Skeptiker glauben und schwächer als viele Praxen behaupten. Sie unterscheidet sich stark je nach Beschwerde.</p><h3>Chronische Schmerzen: gut belegt</h3><p>Die belastbarste Arbeit dazu ist die Metaanalyse individueller Patientendaten von <a href=\"https://pubmed.ncbi.nlm.nih.gov/29198932/\" target=\"_blank\" rel=\"noopener\">Vickers und Kollegen (2018, Journal of Pain)</a>. Sie wertete Rohdaten von 20'827 Patientinnen und Patienten aus 39 randomisierten Studien aus. Ergebnis: Akupunktur schnitt bei chronischen Muskel-Skelett-Schmerzen, Arthrose, chronischem Kopfschmerz und Schulterschmerz besser ab als Scheinakupunktur und deutlich besser als keine Akupunktur. Der Effekt hielt an, ein Jahr später war er nur etwa 15 Prozent kleiner.</p><p>Das ist auch für <a href=\"/beschwerden/rueckenschmerzen/\">chronische Rückenschmerzen</a> die relevante Evidenz, weil unspezifische Muskel-Skelett-Schmerzen den grössten Anteil der ausgewerteten Daten ausmachen.</p><h3>Migräneprophylaxe: gut belegt</h3><p>Der <a href=\"https://pubmed.ncbi.nlm.nih.gov/27351677/\" target=\"_blank\" rel=\"noopener\">Cochrane-Review von Linde et al. (2016)</a> fasst 22 Studien mit 4985 Teilnehmenden zusammen. Verglichen mit keiner vorbeugenden Behandlung halbierte sich die Kopfschmerzhäufigkeit bei 41 Prozent der Akupunkturgruppe gegenüber 17 Prozent der Kontrollgruppe. Gegenüber Scheinakupunktur war der Vorsprung kleiner, aber statistisch bedeutsam: 50 gegenüber 41 Prozent. Die Evidenzqualität stufen die Autoren als moderat ein. Wie wir dabei vorgehen, steht auf unserer Seite zu <a href=\"/beschwerden/migraene/\">Migräne</a>.</p><h3>Spannungskopfschmerz: belegt, mit einer Einschränkung</h3><p>Ein zweiter <a href=\"https://pubmed.ncbi.nlm.nih.gov/27092807/\" target=\"_blank\" rel=\"noopener\">Cochrane-Review derselben Gruppe (2016)</a> untersuchte 12 Studien mit 2349 Teilnehmenden. Gegenüber der Routineversorgung halbierte sich die Kopfschmerzhäufigkeit bei 48 gegenüber 19 Prozent. Die Einschränkung steht im selben Review: In vier Studien, die Akupunktur direkt mit Physiotherapie, Massage oder Bewegungstherapie verglichen, war kein Vorteil für die Akupunktur nachweisbar.</p><h3>Wo die Evidenz dünn ist</h3><p>Der Unterschied zwischen echter und Scheinakupunktur ist in fast allen guten Studien klein. Das heisst: Ein erheblicher Teil der Wirkung kommt nicht aus der exakten Nadelposition, sondern aus dem Setting, der Zuwendung und der Erwartung. Das macht die Wirkung nicht wertlos, sie ist bei den Patientinnen ja messbar angekommen. Aber es entwertet jede Praxis, die Punktgenauigkeit zum Alleinstellungsmerkmal erklärt.</p><p>Für viele weitere Anwendungen ist die Datenlage schwach oder widersprüchlich: Verdauungsbeschwerden, Allergien, Erschöpfungszustände, Tinnitus. Es gibt Hinweise und viele Praxisberichte, aber keine Evidenz auf dem Niveau der Schmerzstudien. Und Langzeitdaten über zwölf Monate hinaus fehlen fast überall. Wer dir bei diesen Themen Sicherheit verspricht, hat die Studien nicht gelesen.</p><h2>Wann du zuerst ärztlich abklären solltest</h2><p>TCM ist eine ergänzende Methode. Es gibt Symptome, bei denen die erste Adresse eine ärztliche Abklärung ist, nicht eine TCM-Praxis. Melde dich hausärztlich oder im Notfall, wenn eines davon zutrifft:</p><ul>\n<li><strong>Ungewollter Gewichtsverlust</strong> ohne Erklärung, besonders zusammen mit Nachtschweiss oder Fieber.</li>\n<li><strong>Neurologische Ausfälle</strong>: Taubheit, Kraftverlust in Arm oder Bein, Sprach- oder Sehstörungen, plötzliche Gangunsicherheit.</li>\n<li><strong>Störungen von Blase oder Darm</strong> zusammen mit Rückenschmerzen oder einem Taubheitsgefühl im Reithosenbereich. Das ist ein Notfall.</li>\n<li><strong>Plötzliche, sehr starke Schmerzen</strong>, die anders sind als alles bisher, oder Rückenschmerzen nach einem Sturz.</li>\n<li><strong>Brustschmerz, Atemnot, einseitige Beinschwellung.</strong></li>\n<li><strong>Anhaltendes Fieber</strong> ohne klare Ursache, Kopfschmerz mit Nackensteifigkeit.</li>\n<li><strong>Schmerzen bei bekannter Krebserkrankung</strong> oder unter Immunsuppression.</li>\n</ul><p>Eine gute Praxis fragt diese Punkte in der Anamnese aktiv ab und schickt dich weiter, wenn etwas auffällt. Das ist kein Zeichen von Unfähigkeit, sondern das Gegenteil.</p><h2>Was eine Sitzung kostet</h2><p>Alle Details zu Preisen und Rückerstattung stehen auf der Seite <a href=\"/standorte/basel/kosten/\">Akupunktur-Kosten in Basel</a>. Kurz zusammengefasst: Abgerechnet wird nach <strong>Tarif 590</strong>, dem anerkannten Tarif für Komplementärtherapien, nach Behandlungsdauer. Eine Folgesitzung liegt damit bei <strong>130 bis 160 Franken</strong>. Die Erstkonsultation dauert länger und liegt entsprechend darüber, meist zwischen 170 und 210 Franken.</p><p>Bezahlt wird das über die <strong>Zusatzversicherung für Komplementärmedizin</strong>, nicht über die Grundversicherung. Diese Unterscheidung ist der häufigste Irrtum. Voraussetzung ist, dass die behandelnde Person in den Registern <strong>EMR</strong> oder <strong>ASCA</strong> eingetragen ist. Ist sie das, beteiligen sich die meisten Zusatzversicherungen mit <strong>80 bis 100 Prozent</strong> pro Sitzung, begrenzt durch eine Jahreslimite, die je nach Modell zwischen 500 und 3000 Franken liegt.</p><p>Zwei Dinge klärst du vor dem ersten Termin, dann gibt es keine Überraschung: Ist die Person registriert, und was deckt dein Modell konkret? Bei uns ist der Deckungscheck kostenlos, du schickst uns Kasse und Modell und bekommst die Zahl vorher. Die Grundlagen dazu stehen auf unserer Seite zur <a href=\"/krankenkassen/\">Krankenkasse</a>.</p><h2>Die Versorgungslage in der Region</h2><p>Die Stadt ist mit TCM nicht unversorgt. In Grossbasel, Kleinbasel und den Agglomerationsgemeinden gibt es mehrere Einzelpraxen und Therapeut:innen in Gemeinschaftspraxen, viele davon EMR-anerkannt und fachlich solide. Wer heute eine Behandlung sucht, findet eine.</p><p>Was bisher fehlt, ist ein grösserer Standort mit mehreren Behandelnden. Das merkt man vor allem an zwei Stellen: bei den Wartezeiten auf einen Ersttermin und dann, wenn dein Anliegen einen Spezialschwerpunkt braucht, etwa Kinderwunsch oder komplexe Schmerzbilder. In einer Einzelpraxis gibt es niemanden, mit dem sich ein schwieriger Fall besprechen lässt, und keinen Ersatz bei Ferien oder Krankheit.</p><p>Genau diese Lücke schliessen wir. <a href=\"/standorte/basel/\">TCM Basel</a> liegt zentral in der Stadt, an der Steinenvorstadt 73, 4051 Basel. Interessierst du dich für Tuina, findest du die Angaben dazu unter <a href=\"/massage-basel/\">Massage in Basel</a>.</p><p>Deinen Termin fragst du direkt über die Seite zu <a href=\"/standorte/basel/\">Akupunktur in Basel</a> an. Und wenn dir ein anderer Standort besser liegt: Unsere <a href=\"/akupunktur-tcm-zuerich/\">Akupunktur-Praxen in Zürich</a> sind ab Basel SBB mit dem Zug in rund 55 Minuten erreichbar, dort behandeln Partnerpraxen im TCM.ch Netzwerk ebenfalls.</p><h2>Woran du eine seriöse Praxis erkennst</h2><p>Unabhängig davon, für wen du dich entscheidest, gibt es ein paar Punkte, die eine seriöse Praxis erfüllt:</p><ul>\n<li><strong>EMR- oder ASCA-Registrierung</strong>, öffentlich nachprüfbar. Ohne die zahlt keine Zusatzversicherung.</li>\n<li><strong>Ein Erstgespräch, das mindestens 45 bis 60 Minuten dauert.</strong> Wer nach 15 Minuten zur Nadel greift, kann keine Anamnese gemacht haben.</li>\n<li><strong>Eine klare Aussage nach vier bis sechs Sitzungen</strong>, ob die Behandlung anschlägt, statt einer offenen Verlängerung.</li>\n<li><strong>Bereitschaft, dich weiterzuschicken.</strong> Eine Praxis, die für alles zuständig ist, ist für nichts zuständig.</li>\n<li><strong>Keine Versprechen.</strong> Wer Heilung zusagt oder dir empfiehlt, verschriebene Medikamente abzusetzen, ist ein Risiko und keine Hilfe.</li>\n</ul><p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung, TCM.ch. Quellen: Vickers AJ et al., Acupuncture for Chronic Pain: Update of an Individual Patient Data Meta-Analysis, Journal of Pain 2018 (PMID 29198932). Linde K et al., Acupuncture for the prevention of episodic migraine, Cochrane Database of Systematic Reviews 2016, CD001218 (PMID 27351677). Linde K et al., Acupuncture for the prevention of tension-type headache, Cochrane Database of Systematic Reviews 2016, CD007587 (PMID 27092807). Tarifangaben nach Tarif 590 für Komplementärtherapien.</em></p>",
    "faqs": [
      {
        "q": "Wie viele Sitzungen braucht es?",
        "a": "Nach vier bis sechs Sitzungen lässt sich beurteilen, ob die Behandlung anschlägt. Akute Beschwerden sprechen oft schneller an, chronische Muster brauchen länger. Bewegt sich nach sechs Terminen nichts, ist das ein Grund aufzuhören und nicht ein Grund für ein grösseres Paket."
      },
      {
        "q": "Tut Akupunktur weh?",
        "a": "Die Nadeln sind viel feiner als eine Injektionsnadel. Beim Setzen spüren die meisten ein kurzes Ziehen oder einen dumpfen Druck, danach liegen die Nadeln 20 bis 30 Minuten ruhig. Starke Schmerzen gehören nicht dazu. Sag jederzeit Bescheid, wenn etwas unangenehm ist."
      },
      {
        "q": "Was ist der Unterschied zwischen TCM und Schulmedizin?",
        "a": "Die Schulmedizin sucht eine Ursache und behandelt sie gezielt, gestützt auf Labor und Bildgebung. Die TCM ordnet Beschwerden in ein eigenes Diagnosesystem ein und arbeitet mit Nadeln, Kräutern und manuellen Techniken. Sie ersetzt keine ärztliche Abklärung, sondern ergänzt sie."
      },
      {
        "q": "Kann ich TCM mit einer laufenden ärztlichen Behandlung kombinieren?",
        "a": "In der Regel ja, und oft ist genau das der sinnvolle Weg. Wichtig ist, dass beide Seiten voneinander wissen. Bring Befunde und deine Medikamentenliste mit. Setze nie eigenmächtig ein verschriebenes Medikament ab, und misstraue jeder Praxis, die dir das nahelegt."
      },
      {
        "q": "Was zahle ich als Grenzgänger:in?",
        "a": "Entscheidend ist deine Versicherung, nicht dein Wohnort. Wer in der Schweiz grundversichert ist, kann eine Zusatzversicherung für Komplementärmedizin abschliessen und darüber abrechnen. Bist du in Deutschland oder Frankreich versichert, zahlst du selbst und reichst die Rechnung dort ein; ob etwas zurückkommt, hängt vom Tarif ab."
      }
    ],
    "related": [
      {
        "href": "/standorte/basel/",
        "label": "Standort Basel",
        "cat": "Standort"
      },
      {
        "href": "/wissen/akupunktur-bei-rueckenschmerzen/",
        "label": "Akupunktur bei Rückenschmerzen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-kreuzlingen-erfahrungen-ablauf",
    "title": "TCM in Kreuzlingen: Ablauf, Erfahrungen & was dich erwartet",
    "metaDesc": "Wie eine TCM-Behandlung in Kreuzlingen abläuft: Erstgespräch, Puls- und Zungenbefund, Kosten nach Tarif 590 und was die Studien zu Akupunktur wirklich zeigen.",
    "region": "Kreuzlingen",
    "excerpt": "Ablauf der Erstbehandlung, Studienlage, Kosten und was Patient:innen aus Konstanz zur Abrechnung wissen müssen.",
    "category": "Standorte",
    "h1": "TCM in Kreuzlingen: Wie eine Behandlung abläuft und was dich erwartet",
    "lead": "Erstgespräch, Befund, Behandlungsplan: Was in einer TCM-Praxis am Bodensee tatsächlich passiert, was die Studien dazu sagen, was es kostet und wann du besser zuerst ärztlich abklären lässt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Termin in Kreuzlingen anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-20",
    "dateModified": "2026-08-20",
    "lastReviewed": "2026-08-20",
    "bodyHtml": "<p>Kurz gesagt: Du startest mit einem ausführlichen Gespräch, bekommst einen Befund nach Puls und Zunge, und daraus entsteht dein Behandlungsplan. Eine Sitzung kostet rund 130 bis 160 Franken, die Zusatzversicherung übernimmt je nach Modell 80 bis 100 Prozent. Was die Studien hergeben, wo die Grenzen liegen und was du als Patient:in aus Konstanz beachten musst, steht weiter unten.</p>\n<p>Die meisten Menschen, die zum ersten Mal in eine TCM-Praxis gehen, haben vorher schon einiges probiert. Physiotherapie, Schmerzmittel, ein MRI, das nichts Auffälliges zeigt. Was fehlt, ist eine Vorstellung davon, was in der Praxis eigentlich passiert. Genau darum geht es hier, ohne Werbesprache und mit den Zahlen, die wir auch am Telefon nennen. Wenn du danach wissen willst, wer bei uns behandelt und wie du hinkommst, findest du das unter <a href=\"/standorte/kreuzlingen/\">TCM Kreuzlingen</a>.</p>\n<h2>Wie eine Erstbehandlung abläuft</h2>\n<p>Der erste Termin dauert länger als eine Folgesitzung, und der grösste Teil davon ist Gespräch. Wir wollen wissen, seit wann die Beschwerden bestehen, was sie besser und was sie schlechter macht, wie du schläfst, wie du isst, wie es im Job und zuhause läuft und welche Untersuchungen es schon gab. Das ist kein Small Talk, sondern der Teil, aus dem sich der Behandlungsplan ergibt.</p>\n<p>Danach folgt die Untersuchung. Dazu gehört das Abtasten der schmerzhaften Region, ein Blick auf Beweglichkeit und Haltung sowie die beiden klassischen Verfahren der chinesischen Medizin: der Puls an beiden Handgelenken und die Betrachtung der Zunge. Beides sind Befunde innerhalb des TCM-Modells, keine Laborwerte. Wer dir aus dem Puls eine Diagnose wie \"Schilddrüsenunterfunktion\" liest, überschreitet, was das Verfahren hergibt.</p>\n<p>Erst danach wird behandelt. Meist werden acht bis zwanzig sterile Einmalnadeln gesetzt, die 20 bis 30 Minuten liegen bleiben. Viele Menschen dösen in dieser Zeit weg. Je nach Befund kommt Tuina dazu, also manuelle Techniken an Muskulatur und Gelenken, Schröpfen, Gua Sha oder Moxibustion, bei der ein Punkt kontrolliert erwärmt wird. Zum Schluss besprechen wir, was du erwarten kannst, wie viele Termine sinnvoll erscheinen und was das kostet.</p>\n<p>Nach der ersten Sitzung fühlen sich viele angenehm müde, manche berichten von leichtem Schwindel oder kurzzeitig stärkeren Beschwerden. Beides ist harmlos und legt sich meist innert eines Tages. Blaue Flecken an den Einstichstellen kommen vor, Schröpfen hinterlässt für einige Tage runde Male. Plan den Abend danach also nicht zu voll.</p>\n<h2>Was die Studienlage hergibt</h2>\n<p>Akupunktur ist besser untersucht, als viele denken, und schwächer belegt, als manche Praxis behauptet. Beides gehört zusammen. Die grösste Auswertung stammt von Vickers und Kollegen, die Individualdaten von rund 21'000 Patient:innen aus 39 kontrollierten Studien zusammengeführt haben. Ergebnis: Bei chronischen Schmerzen, also Rücken, Nacken, Schulter, Knie und Kopfschmerz, wirkt Akupunktur besser als keine Behandlung, und auch etwas besser als Scheinakupunktur. Der Unterschied zur Scheinakupunktur ist real, aber klein. Der Unterschied zu gar keiner Behandlung ist deutlich.</p>\n<p>Für Migräne kommt der Cochrane-Review von Linde und Kollegen zu einem ähnlichen Bild: Akupunktur reduziert die Zahl der Migränetage und ist einer prophylaktischen Medikation zumindest ebenbürtig, bei weniger Nebenwirkungen. Für Spannungskopfschmerzen und für Kniearthrose existiert vergleichbare Evidenz. Für Übelkeit nach Operationen und in der Schwangerschaft ist die Datenlage ebenfalls solide.</p>\n<p>Deutlich dünner wird es bei allem, was darüber hinausgeht. Für Tinnitus, Allergien, Verdauungsbeschwerden oder Erschöpfung gibt es einzelne positive Studien, aber keine belastbare Gesamtaussage. Für chinesische Kräuterrezepturen ist die Studienlage uneinheitlich, unter anderem weil jede Mischung individuell ist und sich schlecht standardisieren lässt. Und für ernsthafte organische Erkrankungen ist Akupunktur keine Therapie, sondern höchstens Begleitung.</p>\n<p>Ehrlich gesagt ist der praktisch wichtigste Punkt ein anderer: Ob eine Behandlung bei dir anschlägt, siehst du schneller, als jede Studie es vorhersagen kann. Nach vier bis sechs Terminen weisst du in der Regel, ob sich etwas bewegt.</p>\n<h2>Rote Flaggen: wann zuerst zur Ärztin</h2>\n<p>Es gibt Situationen, in denen eine TCM-Praxis der falsche erste Anlaufpunkt ist. Wir sagen das offen, weil es sonst niemand tut. Geh zuerst ärztlich abklären oder in den Notfall bei:</p>\n<ul>\n<li>plötzlich einsetzenden, sehr starken Schmerzen, besonders im Brustkorb oder im Bauch</li>\n<li>Lähmungen, Taubheitsgefühl in Reithosenform, Kontrollverlust über Blase oder Darm</li>\n<li>Schmerzen mit Fieber, Nachtschweiss oder ungewolltem Gewichtsverlust</li>\n<li>dem stärksten Kopfschmerz deines Lebens oder neu auftretenden neurologischen Ausfällen</li>\n<li>Blut im Stuhl oder Urin, unklaren Blutungen</li>\n<li>Beschwerden nach einem Sturz oder Unfall, solange ein Bruch nicht ausgeschlossen ist</li>\n</ul>\n<p>Auch bei bekannten Vorerkrankungen gilt Vorsicht statt Mut: Bei Blutgerinnungsstörungen oder unter Blutverdünnern wird zurückhaltender genadelt, bei akuten Infekten und offenen Wunden gar nicht im betroffenen Gebiet, in der Schwangerschaft werden bestimmte Punkte gemieden. Sag uns solche Dinge ungefragt, auch wenn du sie für unwichtig hältst.</p>\n<p>Und noch etwas: Eine seriöse Praxis rät dir nie, ärztlich verordnete Medikamente abzusetzen, weil die Behandlung wirkt. Wenn dir das jemand nahelegt, ist das ein Grund zu gehen, nicht ein Zeichen von Überzeugung.</p>\n<h2>Was eine Behandlung kostet</h2>\n<p>Abgerechnet wird nach dem anerkannten <strong>Tarif 590</strong>, nach Behandlungsdauer in Zeiteinheiten von fünf Minuten. Eine Folgesitzung liegt damit bei rund 130 bis 160 Franken. Das Erstgespräch dauert länger und liegt entsprechend höher. Chinesische Kräuter kommen separat dazu, weil jede Rezeptur individuell gemischt wird.</p>\n<p>Bezahlt wird das über die <strong>Zusatzversicherung</strong> für Komplementärmedizin, nie über die Grundversicherung. Je nach Modell und Jahreslimite trägt die Kasse 80 bis 100 Prozent der Sitzung. Voraussetzung ist die EMR- oder ASCA-Anerkennung der behandelnden Person, eine ärztliche Überweisung brauchst du dafür nicht. Ohne Zusatzversicherung zahlst du selbst, zu denselben Tarifen und ohne Aufschlag.</p>\n<p>Die vollständige Aufstellung mit den gängigen Kassen und Modellen findest du unter <a href=\"/standorte/kreuzlingen/kosten/\">Kosten und Krankenkasse in Kreuzlingen</a>.</p>\n<h2>Wenn du aus Deutschland anreist</h2>\n<p>Kreuzlingen liegt direkt an der Grenze zu Konstanz. Praktisch ist das unkompliziert, versicherungstechnisch lohnt sich ein genauer Blick, bevor du den ersten Termin nimmst.</p>\n<p>Behandelt wird in der Schweiz, abgerechnet nach Schweizer Tarif. Wer als Grenzgänger:in hier arbeitet und in der Schweiz grundversichert ist, kann eine <strong>Zusatzversicherung für Komplementärmedizin</strong> abschliessen und die Rechnung genauso einreichen wie alle anderen. Massgeblich ist dabei nicht dein Wohnort, sondern deine Police. Wichtig zu wissen: Eine solche Zusatzversicherung wird beim Abschluss geprüft und lässt sich nicht rückwirkend für bereits erfolgte Behandlungen aktivieren.</p>\n<p>Bist du in Deutschland gesetzlich versichert, sieht es anders aus. Die gesetzlichen Kassen erstatten Akupunktur nur bei bestimmten Indikationen und nur bei Ärzt:innen mit entsprechender Qualifikation, eine Behandlung bei Therapeut:innen im Ausland fällt in der Regel nicht darunter. Private Tarife und Zusatztarife decken teilweise mehr, das steht in deinen Bedingungen unter Heilpraktikerleistungen. Ohne Deckung zahlst du selbst, zu denselben Preisen wie alle anderen und ohne Zuschlag.</p>\n<p>Du bekommst von uns in jedem Fall eine detaillierte Rechnung mit Tarifpositionen und ZSR-Nummer, mit der du bei deinem Versicherer einreichen kannst. Frag vor dem ersten Termin kurz nach, wir sagen dir, was in deiner Konstellation realistisch ist, statt dich hinterher mit einer Absage dastehen zu lassen.</p>\n<h2>Wie viele Termine realistisch sind</h2>\n<p>Die ehrliche Antwort lautet: Das weiss vor dem ersten Termin niemand, und wer dir eine Zahl nennt, bevor er dich untersucht hat, rät. Was sich sagen lässt, sind Erfahrungswerte. Akute Beschwerden, ein eingeklemmter Nacken, ein akuter Hexenschuss, ein frischer Infekt, brauchen oft nur vier bis sechs Sitzungen, anfangs zwei pro Woche. Chronische Muster, die seit Jahren bestehen, brauchen realistisch acht bis zwölf Termine, bevor sich etwas stabil verändert.</p>\n<p>Wichtiger als die Gesamtzahl ist der Zwischenstopp. Wir setzen nach vier Sitzungen bewusst einen Punkt und schauen gemeinsam: Hat sich die Schmerzintensität verändert, die Häufigkeit der Attacken, die Schlafqualität, die Zahl der Tage, an denen du Medikamente brauchst? Wenn sich nichts davon bewegt hat, ist das ein Ergebnis. Dann besprechen wir, ob eine andere Methode passt oder ob du mit dem Anliegen besser woanders aufgehoben bist. Was wir nicht machen: eine Serie weiterlaufen lassen, weil sie einmal begonnen wurde.</p>\n<p>Danach geht es für viele in einen ruhigeren Rhythmus über, alle vier bis acht Wochen, oft saisonal. Das ist kein Abo und keine Verpflichtung, sondern schlicht das Intervall, in dem sich der Effekt bei den meisten hält.</p>\n<h2>Woran du eine seriöse Praxis erkennst</h2>\n<p>Die Berufsbezeichnung ist in der Schweiz nicht geschützt, die Abrechnung über die Zusatzversicherung schon. Genau daran kannst du dich orientieren. Wer im <strong>EMR</strong> registriert ist oder eine ASCA-Anerkennung hat, hat eine geprüfte Ausbildung, ausreichend Praxisstunden und laufende Fortbildung nachgewiesen. Frag im Zweifel nach der ZSR-Nummer, das ist eine legitime Frage und keine Unhöflichkeit.</p>\n<p>Zweiter Punkt: die Anamnese. Wer dich nach fünf Minuten auf die Liege legt, kann keinen Plan haben. Dritter Punkt: die Preisauskunft. Was eine Sitzung kostet und was die Kasse voraussichtlich trägt, muss vor der ersten Behandlung auf dem Tisch liegen, nicht danach.</p>\n<p>Und der vierte, der am meisten aussagt: Sagt dir jemand, wann seine Methode nicht das Richtige ist? Eine Praxis, bei der alles behandelbar ist, behandelt nichts besonders gut. Wir schicken regelmässig Leute zur Physiotherapie, zur Neurologin oder zur Hausärztin weiter, und das ist kein verlorener Termin, sondern der Teil der Arbeit, der am längsten trägt.</p>\n<p>Und wenn du das alles gelesen hast und immer noch unsicher bist, ob dein Anliegen dazu passt: Schreib uns kurz, was los ist. Wir sagen dir ehrlich, ob sich ein Termin lohnt, und wenn nicht, wohin du besser gehst. Alle Angaben zu Adresse, Team und Öffnungszeiten stehen auf der Seite zu <a href=\"/standorte/kreuzlingen/\">Akupunktur Kreuzlingen</a>.</p>",
    "faqs": [
      {
        "q": "Tut Akupunktur weh?",
        "a": "Die Nadeln sind etwa so dick wie ein Haar. Beim Setzen spürst du meist einen kurzen Pieks, danach oft ein dumpfes Ziehen oder Schweregefühl rund um den Punkt. Das ist gewollt und legt sich innert Sekunden. Anhaltender, scharfer Schmerz gehört nicht dazu: Sag Bescheid, die Nadel wird sofort korrigiert oder entfernt."
      },
      {
        "q": "Was soll ich zum ersten Termin mitbringen?",
        "a": "Eine Liste deiner Medikamente und Nahrungsergänzungsmittel, vorhandene Befunde wie MRI-, Röntgen- oder Laborberichte und die Angaben zu deiner Zusatzversicherung. Zieh etwas an, das sich leicht hochschieben lässt. Und plan etwas Zeit ein, das Erstgespräch dauert länger als ein Folgetermin."
      },
      {
        "q": "Kann ich TCM mit einer laufenden ärztlichen Behandlung kombinieren?",
        "a": "In den allermeisten Fällen ja, und oft ist genau das sinnvoll. Wichtig ist, dass wir von deiner ärztlichen Therapie wissen, besonders bei Blutverdünnern, Immunsuppressiva, Chemotherapie oder einer Schwangerschaft. Setz nie eigenmächtig Medikamente ab, weil eine Behandlung anschlägt. Das besprichst du mit der verschreibenden Ärztin."
      },
      {
        "q": "Was unterscheidet Tuina von einer klassischen Massage?",
        "a": "Tuina arbeitet nicht flächig entspannend, sondern gezielt an einzelnen Punkten, Sehnenansätzen und Gelenken, mit Druck-, Schiebe- und Dehntechniken. Es kann phasenweise deutlich intensiver sein als eine Wellnessmassage und wird meist als Teil eines Behandlungsplans eingesetzt, nicht als einmalige Wohltat."
      },
      {
        "q": "Woran erkenne ich eine seriöse TCM-Praxis?",
        "a": "An der Registrierung im EMR oder bei der ASCA, an einer nachvollziehbaren Anamnese, an klaren Preisangaben vor der Behandlung und daran, dass dir jemand sagt, wenn eine Methode bei deinem Anliegen wenig bringt. Unseriös wird es bei Heilversprechen, bei Paketen, die du im Voraus kaufen sollst, und beim Rat, ärztliche Therapien abzusetzen."
      }
    ],
    "related": [
      {
        "href": "/standorte/kreuzlingen/",
        "label": "Standort Kreuzlingen",
        "cat": "Standort"
      },
      {
        "href": "/standorte/kreuzlingen/kosten/",
        "label": "Kosten & Krankenkasse",
        "cat": "Kosten"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "tcm-frauenfeld-erfahrungen-ablauf",
    "title": "TCM in Frauenfeld: Ablauf, Erfahrungen & was dich erwartet",
    "metaDesc": "Wie eine TCM-Behandlung in Frauenfeld abläuft: Erstgespräch, Puls- und Zungenbefund, Kosten nach Tarif 590 und was die Studien zu Akupunktur wirklich zeigen.",
    "region": "Frauenfeld",
    "excerpt": "Ablauf der Erstbehandlung, Studienlage, Kosten und wie viele Termine im mittleren Thurgau realistisch sind.",
    "category": "Standorte",
    "h1": "TCM in Frauenfeld: Wie eine Behandlung abläuft und was dich erwartet",
    "lead": "Erstgespräch, Befund, Behandlungsplan: Was in einer TCM-Praxis im Thurgau tatsächlich passiert, was die Studien dazu sagen, was es kostet und wann du besser zuerst ärztlich abklären lässt.",
    "readingTime": "9 Min.",
    "ctaTitle": "Termin in Frauenfeld anfragen",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-08-20",
    "dateModified": "2026-08-20",
    "lastReviewed": "2026-08-20",
    "bodyHtml": "<p>Kurz gesagt: Du startest mit einem ausführlichen Gespräch, bekommst einen Befund nach Puls und Zunge, und daraus entsteht dein Behandlungsplan. Eine Sitzung kostet rund 130 bis 160 Franken, die Zusatzversicherung übernimmt je nach Modell 80 bis 100 Prozent. Was die Studien hergeben, wo die Grenzen liegen und wie viele Termine realistisch sind, steht weiter unten.</p>\n<p>Wer zum ersten Mal einen Termin in einer TCM-Praxis nimmt, hat meist schon eine Runde hinter sich: Physiotherapie, Schmerzmittel, ein Befund, der nichts Eindeutiges zeigt. Was fehlt, ist eine konkrete Vorstellung davon, was in der Praxis passiert und was man erwarten darf. Genau darum geht es hier, mit denselben Zahlen, die wir auch am Telefon nennen. Wer bei uns behandelt und wie du hinkommst, steht unter <a href=\"/standorte/frauenfeld/\">TCM Frauenfeld</a>.</p>\n<h2>Wie eine Erstbehandlung abläuft</h2>\n<p>Der erste Termin dauert bei uns rund 90 Minuten, in komplexeren Fällen bis zu 90. Der grösste Teil davon ist Gespräch. Wir wollen wissen, seit wann die Beschwerden bestehen, was sie besser und was sie schlechter macht, wie du schläfst, wie du isst, wie es im Job und zuhause läuft und welche Untersuchungen es schon gab. Das ist kein Small Talk, sondern der Teil, aus dem sich der Behandlungsplan ergibt.</p>\n<p>Danach folgt die Untersuchung. Dazu gehört das Abtasten der schmerzhaften Region, ein Blick auf Beweglichkeit und Haltung sowie die beiden klassischen Verfahren der chinesischen Medizin: der Puls an beiden Handgelenken und die Betrachtung der Zunge. Beides sind Befunde innerhalb des TCM-Modells, keine Laborwerte. Wer dir aus dem Puls eine Diagnose wie \"Schilddrüsenunterfunktion\" liest, überschreitet, was das Verfahren hergibt.</p>\n<p>Erst danach wird behandelt. Meist werden acht bis zwanzig sterile Einmalnadeln gesetzt, die 20 bis 30 Minuten liegen bleiben. Viele Menschen dösen in dieser Zeit weg. Je nach Befund kommt Tuina dazu, also manuelle Techniken an Muskulatur und Gelenken, Schröpfen, Gua Sha oder Moxibustion, bei der ein Punkt kontrolliert erwärmt wird. Zum Schluss besprechen wir, was du erwarten kannst, wie viele Termine sinnvoll erscheinen und was das kostet.</p>\n<p>Nach der ersten Sitzung fühlen sich viele angenehm müde, manche berichten von leichtem Schwindel oder kurzzeitig stärkeren Beschwerden. Beides ist harmlos und legt sich meist innert eines Tages. Blaue Flecken an den Einstichstellen kommen vor, Schröpfen hinterlässt für einige Tage runde Male. Plan den Abend danach also nicht zu voll.</p>\n<h2>Was die Studienlage hergibt</h2>\n<p>Akupunktur ist besser untersucht, als viele denken, und schwächer belegt, als manche Praxis behauptet. Beides gehört zusammen. Die grösste Auswertung stammt von Vickers und Kollegen, die Individualdaten von rund 21'000 Patient:innen aus 39 kontrollierten Studien zusammengeführt haben. Ergebnis: Bei chronischen Schmerzen, also Rücken, Nacken, Schulter, Knie und Kopfschmerz, wirkt Akupunktur besser als keine Behandlung, und auch etwas besser als Scheinakupunktur. Der Unterschied zur Scheinakupunktur ist real, aber klein. Der Unterschied zu gar keiner Behandlung ist deutlich.</p>\n<p>Für Migräne kommt der Cochrane-Review von Linde und Kollegen zu einem ähnlichen Bild: Akupunktur reduziert die Zahl der Migränetage und ist einer prophylaktischen Medikation zumindest ebenbürtig, bei weniger Nebenwirkungen. Für Spannungskopfschmerzen und für Kniearthrose existiert vergleichbare Evidenz. Für Übelkeit nach Operationen und in der Schwangerschaft ist die Datenlage ebenfalls solide.</p>\n<p>Deutlich dünner wird es bei allem, was darüber hinausgeht. Für Tinnitus, Allergien, Verdauungsbeschwerden oder Erschöpfung gibt es einzelne positive Studien, aber keine belastbare Gesamtaussage. Für chinesische Kräuterrezepturen ist die Studienlage uneinheitlich, unter anderem weil jede Mischung individuell ist und sich schlecht standardisieren lässt. Und für ernsthafte organische Erkrankungen ist Akupunktur keine Therapie, sondern höchstens Begleitung.</p>\n<p>Ehrlich gesagt ist der praktisch wichtigste Punkt ein anderer: Ob eine Behandlung bei dir anschlägt, siehst du schneller, als jede Studie es vorhersagen kann. Nach vier bis sechs Terminen weisst du in der Regel, ob sich etwas bewegt.</p>\n<h2>Rote Flaggen: wann zuerst zur Ärztin</h2>\n<p>Es gibt Situationen, in denen eine TCM-Praxis der falsche erste Anlaufpunkt ist. Wir sagen das offen, weil es sonst niemand tut. Geh zuerst ärztlich abklären oder in den Notfall bei:</p>\n<ul>\n<li>plötzlich einsetzenden, sehr starken Schmerzen, besonders im Brustkorb oder im Bauch</li>\n<li>Lähmungen, Taubheitsgefühl in Reithosenform, Kontrollverlust über Blase oder Darm</li>\n<li>Schmerzen mit Fieber, Nachtschweiss oder ungewolltem Gewichtsverlust</li>\n<li>dem stärksten Kopfschmerz deines Lebens oder neu auftretenden neurologischen Ausfällen</li>\n<li>Blut im Stuhl oder Urin, unklaren Blutungen</li>\n<li>Beschwerden nach einem Sturz oder Unfall, solange ein Bruch nicht ausgeschlossen ist</li>\n</ul>\n<p>Auch bei bekannten Vorerkrankungen gilt Vorsicht statt Mut: Bei Blutgerinnungsstörungen oder unter Blutverdünnern wird zurückhaltender genadelt, bei akuten Infekten und offenen Wunden gar nicht im betroffenen Gebiet, in der Schwangerschaft werden bestimmte Punkte gemieden. Sag uns solche Dinge ungefragt, auch wenn du sie für unwichtig hältst.</p>\n<p>Und noch etwas: Eine seriöse Praxis rät dir nie, ärztlich verordnete Medikamente abzusetzen, weil die Behandlung wirkt. Wenn dir das jemand nahelegt, ist das ein Grund zu gehen, nicht ein Zeichen von Überzeugung.</p>\n<h2>Was eine Behandlung kostet</h2>\n<p>Abgerechnet wird nach dem anerkannten <strong>Tarif 590</strong>, nach Behandlungsdauer in Zeiteinheiten von fünf Minuten. Eine Folgesitzung liegt damit bei rund 130 bis 160 Franken. Das Erstgespräch dauert länger und liegt entsprechend höher. Chinesische Kräuter kommen separat dazu, weil jede Rezeptur individuell gemischt wird.</p>\n<p>Bezahlt wird das über die <strong>Zusatzversicherung</strong> für Komplementärmedizin, nie über die Grundversicherung. Je nach Modell und Jahreslimite trägt die Kasse 80 bis 100 Prozent der Sitzung. Voraussetzung ist die EMR- oder ASCA-Anerkennung der behandelnden Person, eine ärztliche Überweisung brauchst du dafür nicht. Ohne Zusatzversicherung zahlst du selbst, zu denselben Tarifen und ohne Aufschlag.</p>\n<p>Die vollständige Aufstellung mit den gängigen Kassen und Modellen findest du unter <a href=\"/standorte/frauenfeld/kosten/\">Kosten und Krankenkasse in Frauenfeld</a>. Wenn du eine manuelle Behandlung suchst, kannst du die <a href=\"/massage-frauenfeld/\">Massageangebote in Frauenfeld</a> vergleichen.</p>\n<h2>Was das für die Region bedeutet</h2>\n<p>Der mittlere Thurgau ist komplementärmedizinisch dünner besetzt als der Grossraum Zürich. Wer ein volles Behandlungsspektrum sucht, also nicht nur Nadeln, sondern auch Tuina, Schröpfen, Moxibustion und Kräuterrezepturen aus einer Hand, ist bisher oft nach Winterthur oder Zürich gefahren. Das ist mit ein Grund, warum bei uns viele Patient:innen aus Weinfelden, Aadorf, Matzingen und der Region Wil sitzen: nicht, weil es nichts anderes gäbe, sondern weil die Wege kurz sind und die Behandlung an einem Ort stattfindet.</p>\n<p>Praktisch heisst das zweierlei. Erstens: Du musst für die Behandlung nicht in die Stadt fahren. Zweitens: Die Zusammenarbeit mit Hausärzt:innen und Physiotherapien in der Umgebung läuft direkter. Wenn eine Abklärung ansteht oder eine Behandlung besser in andere Hände gehört, ist der Weg dorthin kurz, und das kommt öfter vor, als man denkt.</p>\n<p>Für die Anreise ist der Bahnhof der praktischste Bezugspunkt: Die S30 verbindet Winterthur, Frauenfeld und Romanshorn, die Frauenfeld-Wil-Bahn führt direkt aus dem Raum Wil hierher. Aus Weinfelden bist du in gut einer Viertelstunde da.</p>\n<p>Drittens verschiebt sich damit auch, wer überhaupt kommt. In der Stadt sitzen in einer TCM-Praxis auffällig viele Menschen mit Bildschirmarbeit und Nackenbeschwerden. Hier ist die Mischung breiter: Handwerk, Landwirtschaft, Pflege, Schichtarbeit, dazu viele, die den Rücken über Jahrzehnte belastet haben und nicht auf eine schnelle Lösung hoffen, sondern auf ein paar Grad mehr Beweglichkeit im Alltag. Das verändert die Behandlung. Es geht seltener um Entspannung und häufiger darum, eine belastete Struktur so weit zu beruhigen, dass die Arbeit am Montag wieder geht. Genau deshalb planen wir Termine hier oft am frühen Morgen oder am späten Abend, und deshalb steht am Ende jeder Serie die Frage, was du selbst zwischen den Terminen tun kannst, statt alle vier Wochen wiederzukommen.</p>\n<h2>Wie viele Termine realistisch sind</h2>\n<p>Die ehrliche Antwort lautet: Das weiss vor dem ersten Termin niemand, und wer dir eine Zahl nennt, bevor er dich untersucht hat, rät. Was sich sagen lässt, sind Erfahrungswerte. Akute Beschwerden, ein eingeklemmter Nacken, ein akuter Hexenschuss, ein frischer Infekt, brauchen oft nur vier bis sechs Sitzungen, anfangs zwei pro Woche. Chronische Muster, die seit Jahren bestehen, brauchen realistisch acht bis zwölf Termine, bevor sich etwas stabil verändert.</p>\n<p>Wichtiger als die Gesamtzahl ist der Zwischenstopp. Wir setzen nach vier Sitzungen bewusst einen Punkt und schauen gemeinsam: Hat sich die Schmerzintensität verändert, die Häufigkeit der Attacken, die Schlafqualität, die Zahl der Tage, an denen du Medikamente brauchst? Wenn sich nichts davon bewegt hat, ist das ein Ergebnis. Dann besprechen wir, ob eine andere Methode passt oder ob du mit dem Anliegen besser woanders aufgehoben bist. Was wir nicht machen: eine Serie weiterlaufen lassen, weil sie einmal begonnen wurde.</p>\n<p>Danach geht es für viele in einen ruhigeren Rhythmus über, alle vier bis acht Wochen, oft saisonal. Das ist kein Abo und keine Verpflichtung, sondern schlicht das Intervall, in dem sich der Effekt bei den meisten hält.</p>\n<h2>Woran du eine seriöse Praxis erkennst</h2>\n<p>Die Berufsbezeichnung ist in der Schweiz nicht geschützt, die Abrechnung über die Zusatzversicherung schon. Genau daran kannst du dich orientieren. Wer im <strong>EMR</strong> registriert ist oder eine ASCA-Anerkennung hat, hat eine geprüfte Ausbildung, ausreichend Praxisstunden und laufende Fortbildung nachgewiesen. Frag im Zweifel nach der ZSR-Nummer, das ist eine legitime Frage und keine Unhöflichkeit.</p>\n<p>Zweiter Punkt: die Anamnese. Wer dich nach fünf Minuten auf die Liege legt, kann keinen Plan haben. Dritter Punkt: die Preisauskunft. Was eine Sitzung kostet und was die Kasse voraussichtlich trägt, muss vor der ersten Behandlung auf dem Tisch liegen, nicht danach.</p>\n<p>Und der vierte, der am meisten aussagt: Sagt dir jemand, wann seine Methode nicht das Richtige ist? Eine Praxis, bei der alles behandelbar ist, behandelt nichts besonders gut. Wir schicken regelmässig Leute zur Physiotherapie, zur Neurologin oder zur Hausärztin weiter, und das ist kein verlorener Termin, sondern der Teil der Arbeit, der am längsten trägt.</p>\n<p>Bleibt die Frage, ob dein Anliegen überhaupt dazu passt. Schreib uns kurz, was los ist. Wir sagen dir ehrlich, ob ein Termin sinnvoll ist, und wenn nicht, wohin du besser gehst. Adresse, Team und Öffnungszeiten findest du auf der Seite zu <a href=\"/standorte/frauenfeld/\">Akupunktur Frauenfeld</a>.</p>",
    "faqs": [
      {
        "q": "Tut Akupunktur weh?",
        "a": "Die Nadeln sind etwa so dick wie ein Haar. Beim Setzen spürst du meist einen kurzen Pieks, danach oft ein dumpfes Ziehen oder Schweregefühl rund um den Punkt. Das ist gewollt und legt sich innert Sekunden. Anhaltender, scharfer Schmerz gehört nicht dazu: Sag Bescheid, die Nadel wird sofort korrigiert oder entfernt."
      },
      {
        "q": "Was soll ich zum ersten Termin mitbringen?",
        "a": "Eine Liste deiner Medikamente und Nahrungsergänzungsmittel, vorhandene Befunde wie MRI-, Röntgen- oder Laborberichte und die Angaben zu deiner Zusatzversicherung. Zieh etwas an, das sich leicht hochschieben lässt. Und plan etwas Zeit ein, das Erstgespräch dauert länger als ein Folgetermin."
      },
      {
        "q": "Kann ich TCM mit einer laufenden ärztlichen Behandlung kombinieren?",
        "a": "In den allermeisten Fällen ja, und oft ist genau das sinnvoll. Wichtig ist, dass wir von deiner ärztlichen Therapie wissen, besonders bei Blutverdünnern, Immunsuppressiva, Chemotherapie oder einer Schwangerschaft. Setz nie eigenmächtig Medikamente ab, weil eine Behandlung anschlägt. Das besprichst du mit der verschreibenden Ärztin."
      },
      {
        "q": "Was unterscheidet Tuina von einer klassischen Massage?",
        "a": "Tuina arbeitet nicht flächig entspannend, sondern gezielt an einzelnen Punkten, Sehnenansätzen und Gelenken, mit Druck-, Schiebe- und Dehntechniken. Es kann phasenweise deutlich intensiver sein als eine Wellnessmassage und wird meist als Teil eines Behandlungsplans eingesetzt, nicht als einmalige Wohltat."
      },
      {
        "q": "Woran erkenne ich eine seriöse TCM-Praxis?",
        "a": "An der Registrierung im EMR oder bei der ASCA, an einer nachvollziehbaren Anamnese, an klaren Preisangaben vor der Behandlung und daran, dass dir jemand sagt, wenn eine Methode bei deinem Anliegen wenig bringt. Unseriös wird es bei Heilversprechen, bei Paketen, die du im Voraus kaufen sollst, und beim Rat, ärztliche Therapien abzusetzen."
      }
    ],
    "related": [
      {
        "href": "/standorte/frauenfeld/",
        "label": "Standort Frauenfeld",
        "cat": "Standort"
      },
      {
        "href": "/standorte/frauenfeld/kosten/",
        "label": "Kosten & Krankenkasse",
        "cat": "Kosten"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-05",
    "dateModified": "2026-09-05",
    "lastReviewed": "2026-09-05",
    "slug": "dry-needling-vs-akupunktur",
    "title": "Dry Needling vs. Akupunktur: Der Unterschied",
    "metaDesc": "Dry Needling oder Akupunktur? Unterschied, Wirkung, Kosten und was für welche Beschwerden passt, ehrlich erklärt von TCM-Therapeutinnen.",
    "excerpt": "Beide arbeiten mit Nadeln, sind aber zwei verschiedene Methoden. Was wann passt, wie intensiv es ist und was die Kasse zahlt.",
    "category": "Therapien verstehen",
    "h1": "Dry Needling vs. Akupunktur: Was ist der Unterschied und was passt zu dir?",
    "lead": "Beide arbeiten mit feinen Nadeln, beide werden bei Schmerzen eingesetzt, und trotzdem sind es zwei verschiedene Methoden. Wer wegen Nacken-, Rücken- oder Schulterschmerzen eine Behandlung sucht, steht früher oder später vor der Frage: Dry Needling oder Akupunktur? Da wir bei TCM.ch beides anbieten, Dry Needling in der Physiotherapie und Akupunktur in der TCM, können wir die Frage ohne Eigeninteresse für eine Seite beantworten.",
    "readingTime": "8 Min.",
    "ctaTitle": "Unsicher, was zu dir passt? Wir beraten ehrlich.",
    "bodyHtml": "<p>Die Kurzfassung: Dry Needling zielt punktgenau auf verhärtete Muskelstellen, sogenannte Triggerpunkte, und arbeitet oft intensiver. Akupunktur behandelt nach einem breiteren Konzept, bezieht Schlaf, Stress und Begleitbeschwerden mit ein und ist sanfter. Welche Methode passt, hängt von deiner Beschwerde ab, und manchmal ist die Kombination das Beste. Geht es dir weniger um Nadeln als um die Frage, ob aktive Rehabilitation oder eine Schmerzbehandlung passt, hilft der Vergleich <a href=\"/wissen/akupunktur-oder-physiotherapie/\">Akupunktur oder Physiotherapie</a>.</p>\n  <h2>Woher die beiden Methoden kommen</h2>\n  <p><a href=\"/therapien/akupunktur/\">Akupunktur</a> stammt aus der Chinesischen Medizin und wird seit Jahrhunderten praktiziert. Behandelt wird an definierten Punkten am ganzen Körper, oft auch fern der schmerzenden Stelle, etwa an Händen oder Unterschenkeln bei Nackenschmerzen. Die Nadeln bleiben zwanzig bis dreissig Minuten liegen, die Behandlung wird von den meisten als entspannend empfunden.</p>\n  <p><a href=\"/therapien/physiotherapie/dry-needling/\">Dry Needling</a> ist deutlich jünger und kommt aus der westlichen Schmerzmedizin. Die Idee: Verhärtete Stellen im Muskel, die <a href=\"/wissen/triggerpunkte-verstehen-loesen/\">Triggerpunkte</a>, unterhalten Schmerzen und strahlen oft in andere Körperregionen aus. Beim Dry Needling sticht die Therapeutin die Nadel direkt in diesen Punkt. Trifft sie richtig, zuckt der Muskel kurz, das ist gewollt und Teil der Wirkung. Danach lässt die Spannung im Muskel messbar nach. Die Behandlung ist kurz und intensiver als Akupunktur, viele beschreiben den Moment der Zuckung als unangenehm, aber erlösend.</p>\n  <p>Der Name führt übrigens gern in die Irre: \"Dry\" heisst nur, dass nichts gespritzt wird, die Nadel ist leer, im Unterschied zur Injektion.</p>\n  <h2>Was die Forschung zu beiden sagt</h2>\n  <p>Für Akupunktur bei chronischen Schmerzen des Bewegungsapparats ist die Studienlage vergleichsweise breit. Cochrane-Reviews zeigen kurzfristige Verbesserungen bei chronischen <a href=\"/beschwerden/nackenschmerzen/\">Nackenschmerzen</a> (Trinh K et al., Cochrane Database Syst Rev 2016, CD004870), und grosse Metaanalysen stützen den Einsatz bei <a href=\"/beschwerden/rueckenschmerzen/\">Rücken-</a>, Schulter- und Kopfschmerzen, meist als Ergänzung zu Bewegung, nicht als Ersatz.</p>\n  <p>Für Dry Needling fasst eine vielzitierte Übersichtsarbeit die Datenlage zusammen: Bei muskulär bedingten Schmerzen lindert Dry Needling kurzfristig Schmerz und verbessert die Beweglichkeit, die Effekte über Monate sind weniger gut belegt (Gattie E et al., J Orthop Sports Phys Ther 2017). Direkte Vergleichsstudien zwischen beiden Methoden gibt es wenige, und sie zeigen keinen klaren Gesamtsieger. Ehrlich gesagt ist das auch logisch: Die Methoden beantworten unterschiedliche Fragen.</p>\n  <h2>Wann was passt</h2>\n  <p>Dry Needling spielt seine Stärke aus, wenn der Schmerz klar muskulär und lokalisierbar ist: ein Triggerpunkt im Schulterblattheber, der in den Nacken zieht, eine verhärtete Wade nach dem Sport, ein Tennisarm. Punkt finden, behandeln, Spannung weg, das ist die Logik.</p>\n  <p>Akupunktur passt, wenn mehr zusammenkommt: Schmerzen plus schlechter Schlaf, Verspannung plus Stress, wiederkehrende Beschwerden ohne einzelnen klaren Punkt. Auch Menschen, denen Dry Needling zu intensiv ist, fahren mit Akupunktur oft besser, die Behandlung ist spürbar sanfter.</p>\n  <p>In der Praxis kombinieren wir häufig: Dry Needling für den hartnäckigen Triggerpunkt, Akupunktur für Muskelketten, Schlaf und Stresslevel. Beides bei uns unter einem Dach zu haben, macht die Abstimmung einfach.</p>\n  <h2>Ablauf, Intensität, Risiken</h2>\n  <p>Beim Dry Needling behandelt die Physiotherapeutin wenige Punkte gezielt, die Sitzung am Muskel dauert oft nur Minuten, eingebettet in eine physiotherapeutische Behandlung. Nach dem Termin kann der Muskel ein bis zwei Tage wie nach Muskelkater ziehen, das ist normal.</p>\n  <p>Bei der Akupunktur liegst du zwanzig bis dreissig Minuten mit mehreren feinen Nadeln, die meisten Patient:innen entspannen dabei, manche schlafen ein. Nachwirkungen sind selten und mild, gelegentlich ein kleiner blauer Fleck.</p>\n  <p>Beide Methoden sind in geschulten Händen sicher. Wichtig bei beiden: Blutverdünner, Schwangerschaft und akute Infekte vorher ansprechen, dann wird die Behandlung angepasst.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Dry Needling läuft bei uns im Rahmen der Physiotherapie, ärztlich verordnet übernimmt sie die Grundversicherung. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei Taubheit, Lähmungserscheinungen oder Schmerzen nach einem Unfall zuerst ärztlich abklären lassen.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Trinh K et al., Acupuncture for neck disorders, Cochrane Database of Systematic Reviews 2016, CD004870. Gattie E et al., The Effectiveness of Trigger Point Dry Needling for Musculoskeletal Conditions, J Orthop Sports Phys Ther 2017.</em></p>",
    "faqs": [
      {
        "q": "Was tut mehr weh, Dry Needling oder Akupunktur?",
        "a": "Dry Needling ist intensiver: Die Muskelzuckung am Triggerpunkt ist kurz unangenehm, danach oft erlösend. Akupunktur spürst du meist nur als kurzen Piks und ein dumpfes Ziehen, viele empfinden die Behandlung als entspannend."
      },
      {
        "q": "Kann ich beides kombinieren?",
        "a": "Ja, das machen wir oft: Dry Needling für den einzelnen hartnäckigen Triggerpunkt, Akupunktur für das Drumherum aus Verspannungsketten, Schlaf und Stress. Die Termine werden aufeinander abgestimmt."
      },
      {
        "q": "Was ist bei Nackenschmerzen besser?",
        "a": "Kommt auf die Ursache an. Ein einzelner klarer Triggerpunkt spricht für Dry Needling, diffuse Verspannung mit Stress und Schlafproblemen eher für Akupunktur. Im Erstgespräch klären wir das ehrlich, wir bieten beides an und müssen dir nichts verkaufen."
      },
      {
        "q": "Wie viele Sitzungen brauche ich?",
        "a": "Dry Needling zeigt oft schon nach ein bis drei Behandlungen, ob es greift. Bei Akupunktur planen wir meist sechs bis acht Sitzungen. Bewegt sich nach vier bis fünf Terminen nichts, besprechen wir Alternativen statt weiterzumachen."
      },
      {
        "q": "Zahlt die Krankenkasse?",
        "a": "Akupunktur über die Zusatzversicherung (EMR/ASCA, meist 80 bis 100 Prozent), ärztlich verordnetes Dry Needling im Rahmen der Physiotherapie über die Grundversicherung. Kläre deinen Anteil vor dem ersten Termin mit deiner Kasse."
      }
    ],
    "related": [
      {
        "href": "/gesundheitsbibliothek/fragen/tut-akupunktur-weh/",
        "label": "Tut Akupunktur weh?",
        "cat": "Frage"
      },
      {
        "href": "/therapien/physiotherapie/dry-needling/",
        "label": "Dry Needling",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/triggerpunkte-verstehen-loesen/",
        "label": "Triggerpunkte verstehen und lösen",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-05",
    "dateModified": "2026-09-05",
    "lastReviewed": "2026-09-05",
    "slug": "faszien-verklebt-was-hilft",
    "title": "Verklebte Faszien: Was wirklich hilft",
    "metaDesc": "Faszien verklebt? Was hinter dem Begriff steckt, was Rolle, Massage, Gua Sha und Schröpfen wirklich leisten, ehrlich eingeordnet.",
    "excerpt": "Es klebt nichts, aber es gleitet schlechter. Was an den verklebten Faszien dran ist und welche Behandlungen dem Gewebe wirklich helfen.",
    "category": "Therapien verstehen",
    "h1": "Verklebte Faszien: Was hinter dem Begriff steckt und was wirklich hilft",
    "lead": "Kaum ein Begriff hat in den letzten Jahren so Karriere gemacht wie die Faszien. Verklebte Faszien sollen schuld sein an Rückenschmerzen, Verspannungen, Cellulite und ungefähr allem dazwischen, und die passende Rolle dazu steht inzwischen in jedem Sportgeschäft. Zeit für eine ehrliche Einordnung: Was sind Faszien wirklich, was ist an den Verklebungen dran, und welche Behandlungen bringen nachweislich etwas?",
    "readingTime": "8 Min.",
    "ctaTitle": "Verspanntes Gewebe abklären lassen?",
    "bodyHtml": "<h2>Was Faszien sind</h2>\n  <p>Faszien sind das Bindegewebsnetz, das den ganzen Körper durchzieht: dünne, zugfeste Hüllen, die jeden Muskel, jedes Organ und jede Muskelfaser umschliessen und alles miteinander verbinden. Sie geben Form und Halt, übertragen Kraft zwischen Muskeln und sind dicht mit Nervenenden besetzt. Das letzte Detail ist das wichtigste: Faszien können Schmerz melden, und zwar ziemlich laut. Die grosse Rückenfaszie gilt heute als relevante Quelle unspezifischer <a href=\"/beschwerden/rueckenschmerzen/\">Rückenschmerzen</a>.</p>\n  <p>Gesunde Faszien sind geschmeidig und gleiten bei jeder Bewegung gegeneinander. Bei Bewegungsmangel, einseitiger Belastung, nach Verletzungen und unter Dauerstress verändert sich das Gewebe: Es verliert Gleitfähigkeit, verdichtet sich, die Schichten bewegen sich schlechter gegeneinander. Das ist der wahre Kern hinter dem Schlagwort verklebt. Mit Klebstoff hat das nichts zu tun, mit weniger Bewegung im Gewebe sehr viel.</p>\n  <h2>Was die Forschung sagt und was nicht</h2>\n  <p>Fest steht: Fasziengewebe verändert sich messbar bei Bewegungsmangel und chronischer Anspannung, es ist schmerzempfindlich, und die grosse Rückenfaszie ist bei chronischen Rückenschmerzen oft mitbeteiligt. Ebenso fest steht: Viele Marketingversprechen rund um Faszien sind der Forschung weit voraus. Dass eine Rolle Verklebungen wegdrückt oder Cellulite glättet, ist nicht belegt.</p>\n  <p>Was belegt ist: Bewegung ist die wirksamste Faszienpflege, vielfältig, regelmässig, mit Dehn- und Federanteilen. Manuelle Behandlungen wie Massage verbessern kurzfristig Beweglichkeit und Schmerzempfinden. Die Faszienrolle kann die Beweglichkeit kurzfristig erhöhen und Muskelkater mildern, als alleinige Dauerlösung taugt sie nicht. Kurz: Das Gewebe reagiert auf Reize, aber es gibt keinen Trick, der Bewegung ersetzt.</p>\n  <h2>Was TCM-Behandlungen hier leisten</h2>\n  <p>Interessant ist, dass mehrere klassische TCM-Techniken genau an diesem Gewebe arbeiten, lange bevor der Begriff Faszie modern wurde.</p>\n  <p><a href=\"/therapien/gua-sha/\">Gua Sha</a> ist das deutlichste Beispiel: Mit einem abgerundeten Schaber wird die Haut in Bahnen ausgestrichen, mit spürbarem Druck auf die oberflächlichen Gewebsschichten. Die typische Rötung zeigt die stark angeregte Durchblutung. Viele Patient:innen beschreiben danach ein deutlich freieres Bewegungsgefühl im behandelten Bereich.</p>\n  <p><a href=\"/therapien/schroepfen/\">Schröpfen</a> arbeitet umgekehrt mit Unterdruck: Die Gläser heben Haut und oberflächliches Bindegewebe an, statt es zu komprimieren. Genau dieses Anheben und Lösen der Gewebeschichten voneinander ist der Grund, warum <a href=\"/wissen/schroepfen-wirkung-flecken/\">Schröpfen</a> in der Faszien-Szene inzwischen als Cupping wiederentdeckt wurde.</p>\n  <p><a href=\"/therapien/tuina/\">Tuina</a>, die chinesische manuelle Therapie, kombiniert tiefe Grifftechniken mit Mobilisation und erreicht damit die tieferen Muskel- und Bindegewebsschichten. Und die <a href=\"/therapien/massage/triggerpunktmassage/\">Triggerpunktmassage</a> arbeitet an den verhärteten Punkten im Muskel-Faszien-Gewebe, die Schmerzen in andere Regionen ausstrahlen. Eine weitere manuelle Methode ist die <a href=\"/therapien/massage/bindegewebsmassage/\">Bindegewebsmassage</a>.</p>\n  <p>Keine dieser Methoden löst im wörtlichen Sinn Verklebungen auf. Was sie leisten: Durchblutung anregen, Spannung senken, Beweglichkeit verbessern und dem überempfindlichen Gewebe neue, nicht schmerzhafte Reize geben. In Kombination mit Bewegung ist das oft der Ausweg aus dem Kreislauf von Schmerz und Schonung.</p>\n  <h2>Was du selbst tun kannst</h2>\n  <p>Der wichtigste Punkt zuerst: Beweg dich vielfältig. Faszien mögen Abwechslung, Gehen, Dehnen, federnde Bewegungen, Richtungswechsel. Wer täglich acht Stunden sitzt, braucht kein teures Gerät, sondern Unterbrechungen. Die Faszienrolle kannst du ergänzend nutzen, langsam, ohne in den Schmerz zu rollen, zwei bis drei Minuten pro Region reichen. Trinken hilft dem Gewebe, Dauerstress schadet ihm, denn Anspannung erhöht messbar den Grundtonus. Und bei anhaltenden Schmerzen gilt wie immer: erst einordnen lassen, dann behandeln.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Gua Sha, Schröpfen und Tuina bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent, die Grundversicherung deckt es nicht. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei anhaltenden oder ausstrahlenden Schmerzen zuerst ärztlich abklären lassen.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Gibt es verklebte Faszien wirklich?",
        "a": "Der Begriff ist unpräzise, das Phänomen real: Bei Bewegungsmangel und Dauerspannung verliert das Bindegewebe Gleitfähigkeit und wird schmerzempfindlicher. Es klebt nichts, aber es gleitet schlechter."
      },
      {
        "q": "Bringt die Faszienrolle etwas?",
        "a": "Kurzfristig ja: etwas mehr Beweglichkeit, etwas weniger Muskelkater. Sie ersetzt aber weder vielfältige Bewegung noch eine Behandlung bei echten Schmerzen."
      },
      {
        "q": "Welche TCM-Behandlung passt bei Faszien-Beschwerden?",
        "a": "Bei flächiger Verspannung Gua Sha oder Schröpfen, bei tiefen Verhärtungen Tuina oder Triggerpunktmassage. Im Erstgespräch schauen wir, wo dein Gewebe tatsächlich reagiert."
      },
      {
        "q": "Sind die Flecken nach Gua Sha und Schröpfen gefährlich?",
        "a": "Nein. Die Rötungen und Kreise entstehen durch die stark angeregte Durchblutung im oberflächlichen Gewebe und verschwinden nach wenigen Tagen. Warum genau, erklären wir im Schröpfen-Artikel."
      },
      {
        "q": "Hilft das auch bei Rückenschmerzen?",
        "a": "Die grosse Rückenfaszie ist bei unspezifischen Rückenschmerzen oft mitbeteiligt, Behandlungen an diesem Gewebe plus Bewegung sind deshalb ein sinnvoller Ansatz. Mehr auf unserer Seite zu Rückenschmerzen."
      }
    ],
    "related": [
      {
        "href": "/therapien/gua-sha/",
        "label": "Gua Sha",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/tuina/",
        "label": "Tuina",
        "cat": "Therapie"
      },
      {
        "href": "/beschwerden/rueckenschmerzen/",
        "label": "Rückenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/schroepfen-wirkung-flecken/",
        "label": "Schröpfen: Wirkung und Flecken",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-05",
    "dateModified": "2026-09-05",
    "lastReviewed": "2026-09-05",
    "slug": "akupressurmatte-was-bringt-sie",
    "title": "Akupressurmatte: Was bringt sie wirklich?",
    "metaDesc": "Akupressurmatte im ehrlichen Check: Was die Nadelmatte kann, was nicht, für wen sie taugt und wann eine Behandlung mehr bringt.",
    "excerpt": "Gutes Werkzeug für zu Hause, kein Ersatz für gezieltes Arbeiten. Was die Nadelmatte leistet, für wen sie taugt und wie du sie richtig nutzt.",
    "category": "Therapien verstehen",
    "h1": "Akupressurmatte: Was die Nadelmatte wirklich bringt",
    "lead": "Sie liegt in vielen Schweizer Wohnzimmern: die Akupressurmatte, eine Schaumstoffmatte mit tausenden Kunststoffspitzen, auf die man sich mit dem Rücken legt. Die Versprechen reichen von gelösten Verspannungen über besseren Schlaf bis zum Stressabbau. Da wir täglich mit Akupressur und Akupunktur arbeiten, werden wir oft gefragt: Bringt das Ding etwas, oder ist es Geldverschwendung? Die ehrliche Antwort liegt, wie meistens, dazwischen.",
    "readingTime": "7 Min.",
    "ctaTitle": "Verspannungen, die bleiben? Sprich mit uns.",
    "bodyHtml": "<h2>Was auf der Matte passiert</h2>\n  <p>Legst du dich auf die Matte, drücken sich hunderte Spitzen gleichzeitig in die Haut. Die ersten ein bis zwei Minuten sind unangenehm, manche brechen hier ab. Wer bleibt, spürt nach wenigen Minuten eine ausgeprägte Wärme im Rücken: Die Reizung erweitert die Blutgefässe der Haut, die Durchblutung steigt deutlich. Gleichzeitig setzt der intensive, aber harmlose Reiz Prozesse in Gang, die auch bei Massage und Akupressur eine Rolle spielen: Der starke Sinnesreiz überlagert Schmerz- und Spannungssignale, das Nervensystem schaltet einen Gang runter. Viele Nutzer beschreiben nach fünfzehn bis zwanzig Minuten einen Zustand angenehmer Schwere, ähnlich wie nach einer Massage.</p>\n  <h2>Was die Matte kann und was nicht</h2>\n  <p>Die Studienlage zur Akupressurmatte selbst ist dünn: wenige, kleine Untersuchungen, die kurzfristige Entspannung und subjektiv weniger Verspannungsgefühl zeigen. Das deckt sich mit der Erfahrung: Als tägliches Entspannungsritual, bei leichter Verspannung nach dem Bürotag und als Einschlafhilfe kann die Matte durchaus etwas. Sie ist günstig, immer verfügbar und hat kaum Nebenwirkungen. Aus unserer Sicht spricht nichts dagegen, im Gegenteil: Wer abends zwanzig Minuten auf der Matte liegt statt am Handy zu scrollen, tut seinem <a href=\"/beschwerden/nackenschmerzen/\">Nacken</a> doppelt Gutes.</p>\n  <p>Genauso klar ist, was die Matte nicht kann. Sie behandelt flächig und unspezifisch, während <a href=\"/therapien/akupressur/\">Akupressur</a> und <a href=\"/therapien/akupunktur/\">Akupunktur</a> gezielt an ausgewählten Punkten arbeiten, abgestimmt auf deine Beschwerde. Einen hartnäckigen Triggerpunkt, eine ISG-Blockade oder chronische Schmerzen erreicht die Matte nicht. Sie ersetzt auch keine Abklärung: Wer sich Woche für Woche auf die Matte legt, weil <a href=\"/beschwerden/rueckenschmerzen/\">der Rücken schmerzt</a>, ohne dass es besser wird, verliert Zeit.</p>\n  <p>Der Vergleich, den wir gern ziehen: Die Matte verhält sich zur professionellen Behandlung wie die Faszienrolle zur manuellen Therapie. Gutes Werkzeug für zu Hause, kein Ersatz für gezieltes Arbeiten.</p>\n  <h2>Für wen die Matte taugt</h2>\n  <p>Gut geeignet ist die Matte für Menschen mit leichten, stressbedingten Verspannungen, für alle, die ein Abendritual zum Runterfahren suchen, und als Ergänzung zwischen Behandlungsterminen, das empfehlen wir sogar aktiv. Vorsicht gilt bei sehr empfindlicher oder verletzter Haut, bei Blutverdünnern und in der <a href=\"/therapien/massage/schwangerschaftsmassage/\">Schwangerschaft</a>, hier vorher ärztlich oder bei uns nachfragen. Und wer nach zwei bis drei Wochen täglicher Nutzung keinen Unterschied spürt oder wessen Beschwerden zunehmen, sollte die Ursache abklären lassen statt weiter zu hoffen.</p>\n  <h2>So nutzt du sie richtig</h2>\n  <p>Starte mit einem T-Shirt zwischen Haut und Spitzen, das nimmt den ersten Schreck. Nach ein paar Tagen geht es meist direkt auf der Haut. Fünfzehn bis zwanzig Minuten am Abend reichen, auf einer weichen Unterlage wie dem Bett verteilen sich die Spitzen sanfter als auf dem Boden. Ruhig atmen und die anfängliche Unruhe aushalten, der Umschwung in die Wärme kommt meist nach zwei bis drei Minuten. Für den Nacken gibt es Kissen mit denselben Spitzen, dasselbe Prinzip, gleiche Regeln.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Die Matte kostet je nach Modell 30 bis 80 Franken, eine Kassenleistung ist sie nicht. Professionelle Akupressur- und Akupunkturbehandlungen bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei anhaltenden Beschwerden zuerst abklären lassen.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Wie lange soll ich auf der Akupressurmatte liegen?",
        "a": "Fünfzehn bis zwanzig Minuten reichen. Länger schadet nicht, bringt aber wenig zusätzlich. Wichtiger ist die Regelmässigkeit."
      },
      {
        "q": "Tut die Akupressurmatte weh?",
        "a": "Die ersten Minuten sind unangenehm, danach setzt bei den meisten ein Wärmegefühl ein. Mit T-Shirt starten nimmt die Schärfe raus. Echter Schmerz ist ein Zeichen, abzubrechen."
      },
      {
        "q": "Hilft die Matte bei Rückenschmerzen?",
        "a": "Bei leichten, muskulären Verspannungen kann sie kurzfristig entlasten. Anhaltende oder ausstrahlende Rückenschmerzen gehören abgeklärt und gezielt behandelt, dafür ist die Matte das falsche Werkzeug."
      },
      {
        "q": "Ist die Matte dasselbe wie Akupressur?",
        "a": "Nein. Die Matte reizt flächig und unspezifisch, Akupressur arbeitet gezielt an ausgewählten Punkten, abgestimmt auf deine Beschwerde. Die Matte ist die Heimversion des Prinzips, nicht die Behandlung."
      },
      {
        "q": "Kann ich die Matte in der Schwangerschaft nutzen?",
        "a": "Sicherheitshalber vorher ärztlich oder bei deiner Therapeutin nachfragen. Für Verspannungen in der Schwangerschaft gibt es gezieltere und geprüfte Optionen, etwa die Schwangerschaftsmassage."
      }
    ],
    "related": [
      {
        "href": "/therapien/akupressur/",
        "label": "Akupressur",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/massage/schwangerschaftsmassage/",
        "label": "Schwangerschaftsmassage",
        "cat": "Therapie"
      },
      {
        "href": "/beschwerden/nackenschmerzen/",
        "label": "Nackenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-05",
    "dateModified": "2026-09-05",
    "lastReviewed": "2026-09-05",
    "slug": "triggerpunkte-verstehen-loesen",
    "title": "Triggerpunkte: Verstehen und lösen",
    "metaDesc": "Was Triggerpunkte sind, warum sie in andere Körperregionen ausstrahlen und welche Behandlungen sie lösen: Massage, Dry Needling, Akupunktur.",
    "excerpt": "Ein Punkt im Muskel, der woanders schmerzt. Wie Triggerpunkte entstehen, warum sie ausstrahlen und welche Behandlung sie wirklich löst.",
    "category": "Beschwerden verstehen",
    "h1": "Triggerpunkte: Warum ein Punkt im Muskel woanders schmerzt und was ihn löst",
    "lead": "Du drückst auf eine Stelle in der Schulter und spürst den Schmerz im Hinterkopf. Oder die Physiotherapeutin findet einen Punkt im Gesäss, und es zieht das Bein hinunter. Das ist kein Zufall und keine Einbildung, sondern das typische Verhalten von Triggerpunkten: kleinen, verhärteten Stellen im Muskel, die Schmerzen in ganz andere Körperregionen senden. Wer sie versteht, versteht einen grossen Teil der alltäglichen Nacken-, Schulter- und Rückenschmerzen.",
    "readingTime": "8 Min.",
    "ctaTitle": "Triggerpunkte, die immer wiederkommen?",
    "bodyHtml": "<h2>Was ein Triggerpunkt ist</h2>\n  <p>Ein Triggerpunkt ist ein winziger Abschnitt im Muskel, der sich dauerhaft zusammengezogen hat und nicht mehr loslässt. Tastbar ist er als erbsen- bis olivengrosse Verhärtung in einem strangartig gespannten Muskelbündel, druckempfindlich und oft überraschend gemein: Drückt man drauf, sagt der Patient nicht selten \"genau das ist mein Schmerz\", nur eben am Hinterkopf, an der Schläfe oder im Arm statt an der gedrückten Stelle.</p>\n  <p>Dieses Ausstrahlen ist das Markenzeichen. Die Muster sind dabei erstaunlich konstant und wurden von den amerikanischen Ärzten Janet Travell und David Simons systematisch kartiert, ihre Handbücher sind bis heute das Standardwerk. Ein Triggerpunkt im Schulterheber strahlt typisch in <a href=\"/beschwerden/nackenschmerzen/\">Nacken</a> und <a href=\"/beschwerden/spannungskopfschmerzen/\">Schläfe</a>, einer im Gesässmuskel das Bein hinab, einer in der Kaumuskulatur in Zähne und Ohr. Deshalb werden Triggerpunkte so oft übersehen: Gesucht wird dort, wo es weh tut, der Verursacher sitzt aber woanders.</p>\n  <p>Dahinter steckt eine lokale Dauerkontraktion: Der Abschnitt verbraucht ständig Energie, wird schlecht durchblutet, das Gewebe übersäuert lokal und sensibilisiert die Schmerzrezeptoren. Ein kleiner Teufelskreis aus Spannung, Minderdurchblutung und Schmerz.</p>\n  <h2>Wie Triggerpunkte entstehen</h2>\n  <p>Die üblichen Verdächtigen: monotone Haltung, allen voran Bildschirmarbeit mit vorgeschobenem Kopf, einseitige Überlastung beim Sport oder Handwerk, direkte Traumen wie Zerrungen, Kälte und Zugluft auf verspannter Muskulatur, und, unterschätzt, psychischer Dauerstress, der den Grundtonus der Muskulatur hochhält. Auch Schonhaltungen nach Verletzungen züchten Triggerpunkte, weil andere Muskeln plötzlich Arbeit übernehmen, für die sie nicht gebaut sind.</p>\n  <h2>Welche Behandlungen Triggerpunkte lösen</h2>\n  <p>Das Prinzip ist bei allen Methoden gleich: Der verhärtete Abschnitt braucht einen gezielten Reiz, der die Dauerkontraktion unterbricht und die Durchblutung wiederherstellt. Der Weg dorthin unterscheidet sich.</p>\n  <p>Die <a href=\"/therapien/massage/triggerpunktmassage/\">Triggerpunktmassage</a> arbeitet manuell: anhaltender, gezielter Druck auf den Punkt, bis die Spannung spürbar nachlässt, kombiniert mit Dehnung des betroffenen Muskels. Das ist intensiv, der berühmte Wohlschmerz, und bei den meisten Punkten sehr wirksam. Wie viel Druck bei einer <a href=\"/therapien/massage/deep-tissue-massage/\">Deep Tissue Massage</a> angenehm ist, bestimmst du mit.</p>\n  <p><a href=\"/therapien/physiotherapie/dry-needling/\">Dry Needling</a> geht mit der Nadel direkt in den Punkt. Die kurze Muskelzuckung beim Treffer entspannt den Abschnitt oft unmittelbar. Bei tief liegenden Punkten, die Finger schlecht erreichen, ist das der direkteste Weg. Mehr dazu in unserem <a href=\"/wissen/dry-needling-vs-akupunktur/\">Vergleich von Dry Needling und Akupunktur</a>.</p>\n  <p><a href=\"/therapien/akupunktur/\">Akupunktur</a> behandelt Triggerpunkte ebenfalls, spannend ist die historische Fussnote: Ein grosser Teil der klassischen Schmerzpunkte der Akupunktur deckt sich örtlich mit den später kartierten Triggerpunkten. Akupunktur arbeitet dabei sanfter und bezieht Muskelketten, Stress und Schlaf mit ein, was bei Menschen mit vielen Punkten und hohem Anspannungslevel oft der nachhaltigere Weg ist.</p>\n  <p><a href=\"/therapien/schroepfen/\">Schröpfen</a> und Gua Sha ergänzen flächig, wo ganze Muskelpartien verhärtet sind, und Wärme wie Moxibustion oder die Wärmflasche unterstützt die Durchblutung.</p>\n  <p>Was alle Methoden brauchen, um nachhaltig zu wirken: dass die Ursache mitbehandelt wird. Ein gelöster Triggerpunkt kommt wieder, wenn Haltung, Belastung und Stresslevel bleiben, wie sie sind.</p>\n  <h2>Was du selbst tun kannst</h2>\n  <p>Einzelne gut erreichbare Punkte kannst du selbst behandeln: mit dem Finger oder einem Massageball anhaltend drücken, zehn bis dreissig Sekunden, bis die Spannung spürbar nachgibt, danach den Muskel sanft dehnen. Nicht auf Knochen, nicht auf pochende Stellen, nicht mit Gewalt. Wärme hilft fast immer. Und die wirksamste Prävention ist unspektakulär: Haltung wechseln, Pausen, Bewegung, Stress senken. Bei Punkten, die immer wiederkommen, in mehreren Regionen auftreten oder stark ausstrahlen, lohnt sich die professionelle Behandlung, auch um andere Ursachen nicht zu übersehen.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Triggerpunktmassage, Akupunktur, Schröpfen und Gua Sha bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Ärztlich verordnetes Dry Needling läuft im Rahmen der Physiotherapie über die Grundversicherung. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei Warnzeichen wie Taubheit, Lähmung oder Ruheschmerz zuerst ärztlich abklären lassen.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Travell JG, Simons DG, Myofascial Pain and Dysfunction: The Trigger Point Manual. Gattie E et al., J Orthop Sports Phys Ther 2017.</em></p>",
    "faqs": [
      {
        "q": "Woran erkenne ich einen Triggerpunkt?",
        "a": "Tastbare Verhärtung in einem gespannten Muskelstrang, druckempfindlich, und typischerweise strahlt der Druck in eine andere Region aus, oft genau in deinen bekannten Schmerz."
      },
      {
        "q": "Warum strahlt der Schmerz woanders hin?",
        "a": "Das Nervensystem ordnet die Signale aus dem verhärteten Muskelabschnitt konstant anderen Regionen zu, die Muster sind gut kartiert. Deshalb sitzt der Verursacher oft nicht dort, wo es weh tut."
      },
      {
        "q": "Triggerpunktmassage oder Dry Needling?",
        "a": "Gut erreichbare Punkte sprechen auf beides an, tief liegende oft besser auf die Nadel. Bei vielen Punkten plus Stress und Schlafproblemen ist Akupunktur häufig der nachhaltigere Rahmen. Wir bieten alle drei an und beraten ehrlich."
      },
      {
        "q": "Wie schnell wirkt die Behandlung?",
        "a": "Einzelne Punkte lösen sich oft in ein bis drei Sitzungen spürbar. Chronische Muster mit vielen Punkten brauchen länger, und ohne Änderung der Ursache kommen die Punkte zurück."
      },
      {
        "q": "Sind Triggerpunkte gefährlich?",
        "a": "Nein, aber sie können ernstere Ursachen maskieren. Bei Taubheit, Kraftverlust, nächtlichem Ruheschmerz oder Schmerzen nach einem Unfall zuerst ärztlich abklären lassen."
      }
    ],
    "related": [
      {
        "href": "/therapien/massage/triggerpunktmassage/",
        "label": "Triggerpunktmassage",
        "cat": "Therapie"
      },
      {
        "href": "/beschwerden/nackenschmerzen/",
        "label": "Nackenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/spannungskopfschmerzen/",
        "label": "Spannungskopfschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/dry-needling-vs-akupunktur/",
        "label": "Dry Needling vs. Akupunktur",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-05",
    "dateModified": "2026-09-05",
    "lastReviewed": "2026-09-05",
    "slug": "schroepfen-wirkung-flecken",
    "title": "Schröpfen-Wirkung: Warum Flecken entstehen und wie lange sie bleiben",
    "metaDesc": "Wie Schröpfen wirkt, warum die runden Flecken entstehen, wie lange sie bleiben und wann Schröpfen sinnvoll ist, ehrlich erklärt.",
    "excerpt": "Die Flecken sehen dramatischer aus, als sie sind. Was beim Schröpfen im Gewebe passiert, was die Methode kann und was sie nicht ist.",
    "category": "Therapien verstehen",
    "h1": "Schröpfen: Wie es wirkt und warum die runden Flecken entstehen",
    "lead": "Spätestens seit Spitzensportler mit kreisrunden, dunkelroten Flecken auf dem Rücken zu Wettkämpfen antraten, kennt jeder das Bild: Da hat jemand geschröpft. Die Flecken sehen dramatischer aus, als sie sind, und die Methode dahinter ist eine der ältesten Behandlungsformen überhaupt. Hier erklären wir, was beim Schröpfen im Gewebe passiert, warum die Flecken entstehen und was die Behandlung realistisch leisten kann.",
    "readingTime": "7 Min.",
    "ctaTitle": "Schröpfen ausprobieren? Frag uns vorher.",
    "bodyHtml": "<h2>Was beim Schröpfen passiert</h2>\n  <p>Beim <a href=\"/therapien/schroepfen/\">Schröpfen</a> setzt die Therapeutin Gläser oder Kunststoff-Cups auf die Haut und erzeugt darin einen Unterdruck, klassisch mit einer kurzen Flamme, moderner mit einer Pumpe. Der Unterdruck saugt Haut und oberflächliches Bindegewebe wenige Millimeter in das Glas hinein. Das ist der entscheidende Unterschied zu fast allen anderen manuellen Techniken: Massage, <a href=\"/therapien/gua-sha/\">Gua Sha</a> und Druckbehandlungen komprimieren das Gewebe, Schröpfen hebt es an.</p>\n  <p>Dieses Anheben hat zwei unmittelbare Effekte. Erstens steigt die Durchblutung im behandelten Areal massiv, das Gewebe wird regelrecht durchspült. Zweitens werden die Gewebeschichten, Haut, Unterhaut und oberflächliche Faszie, voneinander abgehoben und gegeneinander mobilisiert. Genau deshalb hat die Sport- und <a href=\"/wissen/faszien-verklebt-was-hilft/\">Faszienwelt</a> das jahrtausendealte Schröpfen als Cupping wiederentdeckt.</p>\n  <p>Die Gläser bleiben je nach Technik fünf bis fünfzehn Minuten stehen, oder sie werden mit etwas Öl über die Muskulatur gezogen, die Schröpfmassage, die viele als intensive, tiefe Massage empfinden. Daneben gibt es das <a href=\"/therapien/schroepfen/blutiges-schroepfen/\">blutige Schröpfen</a> und die <a href=\"/therapien/schroepfen/hijama/\">Hijama</a>, bei denen die Haut vorher minimal angeritzt wird, dazu haben wir eigene Seiten.</p>\n  <h2>Warum die Flecken entstehen und wie lange sie bleiben</h2>\n  <p>Der Unterdruck zieht Blut in die feinsten Hautgefässe, einige der Kapillaren geben nach, und kleine Mengen Blut treten ins Gewebe aus. Das Ergebnis ist der typische kreisrunde Fleck: kein blauer Fleck durch Verletzung von aussen, sondern eine gewollte, kontrollierte Folge des Unterdrucks. Die Färbung reicht von rosa bis dunkelviolett, je nachdem, wie stark gesaugt wurde und wie das Gewebe reagiert. In der TCM-Praxis lesen wir die Färbung auch als Hinweis darauf, wie verspannt und schlecht durchblutet ein Areal ist, stark verhärtete Zonen färben sich meist deutlich dunkler.</p>\n  <p>Die Flecken schmerzen nicht, höchstens fühlt sich die Stelle an wie nach einer kräftigen Massage. Sie verblassen über drei bis zehn Tage, wie ein Bluterguss, von dunkel über grünlich zu gelb. Wer ein wichtiges Fotoshooting oder eine Hochzeit vor sich hat, plant die Behandlung besser zwei Wochen vorher.</p>\n  <h2>Was Schröpfen realistisch kann</h2>\n  <p>Die Studienlage ist ehrlich gesagt durchzogen: Übersichtsarbeiten zeigen Hinweise auf Schmerzlinderung bei Nacken- und Rückenschmerzen (Cao H et al., PLoS One 2012), die Qualität vieler Studien ist aber begrenzt, unter anderem, weil sich Schröpfen schlecht mit einer Scheinbehandlung vergleichen lässt. Aus der Praxis können wir sagen: Bei muskulären Verspannungen im <a href=\"/beschwerden/nackenschmerzen/\">Nacken-</a>, Schulter- und <a href=\"/beschwerden/rueckenschmerzen/\">Rückenbereich</a> ist Schröpfen eine unserer direktesten Techniken, viele Patient:innen beschreiben schon nach der ersten Behandlung ein deutlich lockereres, wärmeres Gefühl im behandelten Bereich. Eingesetzt wird es bei uns auch begleitend bei Erkältungsneigung und zur Lockerung vor Akupunktur oder Tuina. Worin sich Schröpfen und Akupunktur als Behandlung unterscheiden, zeigt <a href=\"/wissen/akupunktur-oder-schroepfen/\">Akupunktur oder Schröpfen</a>.</p>\n  <p>Was Schröpfen nicht ist: eine Entgiftung. Die verbreitete Behauptung, mit den Flecken würden Giftstoffe ausgeleitet, ist nicht haltbar, und wir verwenden sie bewusst nicht. Die Wirkung erklärt sich über Durchblutung, Gewebemobilisation und die Reizantwort des Nervensystems, das reicht völlig.</p>\n  <h2>Für wen Schröpfen nicht geeignet ist</h2>\n  <p>Nicht geschröpft wird auf verletzter, entzündeter oder von Ekzemen betroffener Haut, über Krampfadern und bei akutem Fieber. Vorsicht und vorherige Absprache gelten bei Blutverdünnern und Gerinnungsstörungen, hier entstehen sonst sehr ausgeprägte Flecken, sowie in der Schwangerschaft, wo Bauch und unterer Rücken ausgespart werden. Bei sehr niedrigem Blutdruck behandeln wir im Liegen und langsamer. All das klären wir im Erstgespräch, sag uns deine Medikamente und Vorerkrankungen.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Schröpfen bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent, die Grundversicherung deckt es nicht. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei anhaltenden Schmerzen oder unklaren Beschwerden zuerst abklären lassen.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Cao H et al., An updated review of the efficacy of cupping therapy, PLoS One 2012.</em></p>",
    "faqs": [
      {
        "q": "Tut Schröpfen weh?",
        "a": "Der Unterdruck spürt sich als kräftiges Ziehen an, die meisten empfinden es als intensiv, aber gut aushaltbar. Die Schröpfmassage fühlt sich wie eine tiefe Massage an. Echter Schmerz ist ein Signal, die Saugstärke zu reduzieren."
      },
      {
        "q": "Wie lange bleiben die Schröpfflecken?",
        "a": "Drei bis zehn Tage, je nach Saugstärke und Gewebe. Sie verblassen wie ein Bluterguss und schmerzen nicht."
      },
      {
        "q": "Sind die Flecken gefährlich?",
        "a": "Nein. Sie entstehen durch kontrolliert ausgetretenes Blut aus den feinsten Hautgefässen und bauen sich vollständig ab. Bei Gerinnungsstörungen oder Blutverdünnern vorher Bescheid sagen, dann wird sanfter gearbeitet."
      },
      {
        "q": "Wie oft kann man schröpfen?",
        "a": "Bei Verspannungen meist einmal pro Woche, auf derselben Stelle erst wieder, wenn die Flecken verblasst sind. Den Rhythmus legen wir nach deiner Reaktion fest."
      },
      {
        "q": "Was ist der Unterschied zwischen Schröpfen und blutigem Schröpfen?",
        "a": "Beim klassischen, trockenen Schröpfen bleibt die Haut intakt. Beim blutigen Schröpfen und der Hijama wird die Haut vorher minimal angeritzt, dazu findest du eigene Seiten mit allen Details und Hygieneregeln."
      }
    ],
    "related": [
      { "href": "/wissen/schroepfmassage/", "label": "Schröpfmassage: Gläser in Bewegung", "cat": "Artikel" },
      { "href": "/gesundheitsbibliothek/fragen/schroepfen-nebenwirkungen/", "label": "Welche Nebenwirkungen kann Schröpfen haben?", "cat": "Fragen" },
      {
        "href": "/gesundheitsbibliothek/fragen/schroepfen-methoden/",
        "label": "Häufige Fragen zu Schröpfen & Methoden",
        "cat": "Fragen"
      },
      {
        "href": "/therapien/schroepfen/",
        "label": "Schröpfen",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/schroepfen/hijama/",
        "label": "Hijama",
        "cat": "Therapie"
      },
      {
        "href": "/beschwerden/nackenschmerzen/",
        "label": "Nackenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/faszien-verklebt-was-hilft/",
        "label": "Verklebte Faszien",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-06",
    "dateModified": "2026-09-06",
    "lastReviewed": "2026-09-06",
    "slug": "burnout-symptome-erkennen",
    "title": "Burnout-Symptome: Die Anzeichen erkennen",
    "metaDesc": "Burnout-Symptome früh erkennen: die typischen Anzeichen, der Unterschied zu Erschöpfung und Depression, und wann du Hilfe holen solltest.",
    "excerpt": "Burnout kommt schleichend. Die typischen Anzeichen der Reihe nach, die Abgrenzung zu Depression und wann Selbsthilfe nicht mehr reicht.",
    "category": "Beschwerden verstehen",
    "h1": "Burnout-Symptome: Woran du die Anzeichen erkennst und wann du handeln solltest",
    "lead": "\"Bin ich einfach müde, oder ist das schon Burnout?\" Diese Frage hören wir in der Praxis fast wöchentlich, und sie ist berechtigt: Burnout kommt nicht über Nacht, sondern schleichend, und genau das macht es so tückisch. Wer die Anzeichen früh erkennt, kann gegensteuern, bevor aus Erschöpfung ein Zusammenbruch wird. Dieser Artikel zeigt dir die typischen Symptome, die Abgrenzung zu Depression und normaler Müdigkeit, und, ehrlich eingeordnet, wann Selbsthilfe reicht und wann du professionelle Unterstützung brauchst.",
    "readingTime": "9 Min.",
    "ctaTitle": "Erschöpfung, die bleibt? Sprich mit uns.",
    "bodyHtml": "<h2>Was Burnout ist und was nicht</h2>\n  <p><a href=\"/beschwerden/burnout/\">Burnout</a> ist keine Modediagnose, aber auch keine Krankheit im engeren Sinn: Die WHO führt es als Folge von chronischem Arbeitsstress, der nicht erfolgreich verarbeitet wurde, mit drei Kernmerkmalen: tiefe Erschöpfung, wachsende innere Distanz oder Zynismus gegenüber der Arbeit, und das Gefühl, immer weniger zu leisten. Wichtig ist das Wort chronisch. Eine harte Woche macht müde, ein hartes Jahr ohne Erholung macht krank. Und obwohl der Begriff an die Arbeit gekoppelt ist, sehen wir dieselben Muster bei pflegenden Angehörigen und Müttern in der Dauerbelastung.</p>\n  <h2>Die typischen Anzeichen, in der Reihenfolge, in der sie meist kommen</h2>\n  <p>Am Anfang steht fast immer die <a href=\"/beschwerden/erschoepfung/\">Erschöpfung</a>, die sich nicht mehr wegschlafen lässt. Das Wochenende reicht nicht mehr, die Ferien wirken zwei Tage nach. Dazu kommt ein Nervensystem im Dauerbetrieb: <a href=\"/beschwerden/schlafstoerungen/\">Einschlafen fällt schwer</a>, obwohl du todmüde bist, nachts um drei rechnet der Kopf To-do-Listen durch.</p>\n  <p>Dann verändert sich die Haltung: Dinge, die dir wichtig waren, werden gleichgültig. Zynismus schleicht sich ein, Reizbarkeit bei Kleinigkeiten, sozialer Rückzug, weil selbst Freunde treffen Energie kostet, die nicht mehr da ist.</p>\n  <p>Parallel meldet sich der Körper, und das ist der Teil, der oft unterschätzt wird: Verspannungen in Nacken und Kiefer, <a href=\"/beschwerden/spannungskopfschmerzen/\">Spannungskopfschmerzen</a>, Magen-Darm-Beschwerden, Herzklopfen, Infektanfälligkeit, bei manchen Tinnitus oder Schwindel. Viele unserer Patient:innen kommen zuerst wegen dieser körperlichen Symptome und merken erst im Gespräch, wie viel Dauerlast dahintersteckt.</p>\n  <p>Zuletzt bricht die Leistung ein: Konzentration weg, Fehler häufen sich, einfachste Entscheidungen dauern ewig. Wer hier ankommt, ist nicht mehr im Frühstadium.</p>\n  <h2>Burnout, Erschöpfung oder Depression?</h2>\n  <p>Die Abgrenzung ist wichtig, weil die Wege verschieden sind. Normale Erschöpfung erholt sich mit Pause: Nach freien Tagen kommt Energie zurück. Beim Burnout nicht mehr, aber die Beschwerden bleiben zunächst an den Belastungskontext gekoppelt, in den Ferien wird es etwas besser, am Sonntagabend schlechter. Die <a href=\"/beschwerden/depressionen/\">Depression</a> dagegen färbt alles: Auch das, was mit Arbeit nichts zu tun hat, wird leer und freudlos, dazu kommen oft Schuldgefühle und Hoffnungslosigkeit. Beides kann ineinander übergehen, ein unbehandeltes Burnout ist ein Risikofaktor für eine Depression. Im Zweifel gehört die Einordnung in ärztliche oder psychotherapeutische Hände, und bei Gedanken, dir etwas anzutun, hol dir sofort Hilfe: Dargebotene Hand, Tel. 143, rund um die Uhr.</p>\n  <h2>Was jetzt hilft</h2>\n  <p>Ehrlich zuerst: Wenn die Ursache 60-Stunden-Wochen sind, behandelt keine Therapie der Welt das Grundproblem. Der wichtigste Schritt ist, die Last zu verändern, und dafür braucht es oft ein ärztliches Gespräch, manchmal eine Krankschreibung, manchmal Psychotherapie als Begleitung.</p>\n  <p>Was Behandlung leisten kann: das überdrehte Nervensystem wieder herunterregulieren. Genau hier setzen wir mit <a href=\"/wissen/tcm-stress-burnout/\">Akupunktur</a> an, viele Patient:innen berichten ab der dritten, vierten Sitzung über besseren Schlaf und weniger innere Anspannung, und beides ist die Grundlage jeder Erholung. Dazu kommen die körperlichen Baustellen, Nacken, Kiefer, Kopfschmerzen, die wir mit Massage und Tuina direkt angehen. Wie wir bei Stress und Burnout arbeiten, liest du auf unserer <a href=\"/beschwerden/stress-burnout/\">Behandlungsseite zu Stress und Burnout</a>.</p>\n  <p>Und im Alltag: Schlaf bekommt Priorität vor allem anderen, Bewegung ohne Leistungsanspruch, Koffein und Alkohol runter, und mindestens ein Termin pro Woche, der nur dir gehört. Klingt banal, ist aber das, was in Summe trägt.</p>\n  <h2>Wann du sofort handeln solltest</h2>\n  <p>Hol dir zeitnah professionelle Hilfe, wenn die Erschöpfung seit Monaten besteht und Erholung nichts mehr ändert, wenn du nur noch funktionierst, wenn Kolleginnen oder Familie dich auf Veränderungen ansprechen, oder wenn Suchtmittel zum Runterfahren nötig werden. Und sofort, bei Gedanken, dir etwas anzutun: Tel. 143 oder in Notfällen 144. Warte nicht auf einen freien Termin, bei niemandem.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur und Massagen bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Psychotherapie läuft ärztlich angeordnet über die Grundversicherung. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche oder psychotherapeutische Diagnose. Bei Gedanken, dir etwas anzutun: Dargebotene Hand, Tel. 143, rund um die Uhr.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: WHO, ICD-11, Burn-out als occupational phenomenon. Maslach C, Leiter MP, Understanding the burnout experience, World Psychiatry 2016.</em></p>",
    "faqs": [
      {
        "q": "Was sind die ersten Anzeichen von Burnout?",
        "a": "Erschöpfung, die sich nicht mehr wegschlafen lässt, Schlafprobleme trotz Müdigkeit, wachsende Gleichgültigkeit gegenüber Dingen, die dir wichtig waren, und körperliche Signale wie Verspannungen, Kopfschmerzen und Infektanfälligkeit."
      },
      {
        "q": "Gibt es einen verlässlichen Burnout-Test?",
        "a": "Online-Tests geben eine erste Orientierung, mehr nicht. Die verlässliche Einordnung, auch die Abgrenzung zur Depression, gehört in ein ärztliches oder psychotherapeutisches Gespräch."
      },
      {
        "q": "Kann Akupunktur Burnout heilen?",
        "a": "Nein, und wer das verspricht, ist unseriös. Akupunktur kann Schlaf, Anspannung und die körperlichen Begleitsymptome verbessern und so die Erholung unterstützen. Die Ursache, die Dauerlast, muss parallel angegangen werden."
      },
      {
        "q": "Wie lange dauert die Erholung von einem Burnout?",
        "a": "Je nach Stadium Wochen bis viele Monate. Je früher du gegensteuerst, desto kürzer. Das ist das stärkste Argument, die Anzeichen ernst zu nehmen."
      },
      {
        "q": "Muss ich zuerst zum Arzt oder kann ich direkt zu euch kommen?",
        "a": "Beides geht. Wenn sich im Erstgespräch zeigt, dass mehr dahintersteckt, sagen wir dir das offen und unterstützen dich beim nächsten Schritt, statt einfach zu behandeln."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/stress-burnout/",
        "label": "Stress und Burnout",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/schlafstoerungen/",
        "label": "Schlafstörungen",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/tcm-stress-burnout/",
        "label": "TCM bei Stress und Burnout",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-06",
    "dateModified": "2026-09-06",
    "lastReviewed": "2026-09-06",
    "slug": "schmerzen-unterer-ruecken",
    "title": "Schmerzen im unteren Rücken: Ursachen & Hilfe",
    "metaDesc": "Schmerzen im unteren Rücken: Was kann dahinterstecken, was kannst du selbst tun und wann solltest du die Beschwerden ärztlich abklären lassen?",
    "excerpt": "Kreuzschmerzen sind selten gefährlich, aber Schonung macht es schlimmer. Die häufigsten Ursachen, die Warnzeichen und was nachweislich hilft.",
    "category": "Beschwerden verstehen",
    "h1": "Schmerzen im unteren Rücken: Was dahintersteckt und was wirklich hilft",
    "lead": "Der untere Rücken ist die Schmerzregion Nummer eins: Vier von fünf Menschen kennen Kreuzschmerzen aus eigener Erfahrung, und kaum eine Beschwerde bringt mehr Menschen in unsere Praxen. Die gute Nachricht gleich vorweg: Bei den allermeisten steckt nichts Gefährliches dahinter, und die Wahrscheinlichkeit, dass es besser wird, ist hoch. Die weniger gute: Wer nur wartet und schont, macht es oft schlimmer. Hier liest du, welche Ursachen infrage kommen, wie du sie grob unterscheidest und was nachweislich hilft.",
    "readingTime": "9 Min.",
    "ctaTitle": "Kreuzschmerzen abklären lassen?",
    "bodyHtml": "<h2>Warum ausgerechnet der untere Rücken</h2>\n  <p>Die Lendenwirbelsäule trägt das meiste Gewicht des Oberkörpers und ist zugleich der Übergang zum Becken, wo grosse Kräfte umgelenkt werden. Gleichzeitig ist sie im Sitzalltag chronisch unterfordert: Die stabilisierende Muskulatur verkümmert, die Hüftbeuger verkürzen, und irgendwann reicht eine Kleinigkeit, das Bücken zur Spülmaschine, eine ungewohnte Gartenstunde, und das Kreuz meldet sich.</p>\n  <h2>Die häufigsten Ursachen und wie sie sich anfühlen</h2>\n  <p>In den meisten Fällen ist der Schmerz unspezifisch muskulär: eine überlastete, verspannte Muskulatur, oft mit <a href=\"/wissen/triggerpunkte-verstehen-loesen/\">Triggerpunkten</a>, die ins Gesäss ausstrahlen. Typisch: dumpfer, flächiger Schmerz, schlimmer nach langem Sitzen, besser bei Bewegung.</p>\n  <p>Sitzt der Schmerz tief und einseitig über dem Gesässgrübchen, provoziert durch Aufstehen und Drehen im Bett, spricht viel für das Iliosakralgelenk, die <a href=\"/beschwerden/isg-blockade/\">ISG-Blockade</a>. Schiesst der Schmerz plötzlich bei einer Bewegung ein und macht dich krumm, ist es der klassische <a href=\"/beschwerden/hexenschuss/\">Hexenschuss</a>. Zieht es vom Kreuz übers Gesäss das Bein hinunter, womöglich mit Kribbeln, geht es Richtung <a href=\"/beschwerden/ischias/\">Ischias</a>, und bei Taubheit oder Schwäche im Bein Richtung <a href=\"/beschwerden/bandscheibenvorfall/\">Bandscheibe</a>, das gehört ärztlich abgeklärt. Und bei Menschen über 50 mit Schmerzen, die beim Gehen zunehmen und beim Vornüberbeugen besser werden, denken wir an eine <a href=\"/beschwerden/spinalkanalstenose/\">Spinalkanalstenose</a>.</p>\n  <p>Zu jeder dieser Ursachen haben wir <a href=\"/beschwerden/rueckenschmerzen/\">eigene Seiten mit Details</a>, wichtig ist hier das Muster: Wo genau, seit wann, was provoziert, strahlt es aus? Genau diese Fragen stellen wir auch im Erstgespräch, denn sie entscheiden über die Behandlung.</p>\n  <h2>Wann du zuerst zum Arzt gehst</h2>\n  <p>Geh ärztlich abklären bei Taubheit oder Lähmungsgefühlen im Bein, bei Gefühlsstörungen im Genitalbereich oder Problemen mit Blase und Darm (Notfall), nach einem Sturz oder Unfall, bei Fieber, nächtlichem Ruheschmerz, ungewolltem Gewichtsverlust, oder wenn du Kortison über längere Zeit nimmst oder eine Osteoporose bekannt ist. Alles andere, und das ist die grosse Mehrheit, darf konservativ behandelt werden.</p>\n  <h2>Was nachweislich hilft</h2>\n  <p>Die wichtigste Botschaft aus der Forschung ist unbequem: Bettruhe verschlechtert die Prognose, Bewegung verbessert sie. Der Rücken will belastet werden, nur eben dosiert.</p>\n  <p>Für <a href=\"/wissen/akupunktur-bei-rueckenschmerzen/\">Akupunktur bei chronischen Kreuzschmerzen</a> ist die Datenlage vergleichsweise solide: Ein Cochrane-Review von 2020 mit über 30 Studien zeigt Verbesserungen bei Schmerz und Funktion gegenüber keiner Behandlung und üblicher Versorgung, die Effekte gegenüber Scheinakupunktur sind kleiner (Mu J et al., Cochrane Database Syst Rev 2020, CD013814). In der Praxis kombinieren wir Akupunktur mit Tuina und Schröpfen für die verhärtete Muskulatur, bei ISG-Beschwerden mit gezielter Mobilisation, und geben dir Übungen mit, die den Effekt halten. Bei akuten Bildern wie dem <a href=\"/wissen/hexenschuss-was-tun/\">Hexenschuss</a> behandeln wir engmaschig, oft löst sich das Schlimmste in wenigen Sitzungen. Physiotherapie und ärztliche Behandlung laufen bei Bedarf parallel, das eine ersetzt das andere nicht.</p>\n  <h2>Was du heute selbst tun kannst</h2>\n  <p>In Bewegung bleiben, Gehen ist das unterschätzteste Rückenmittel überhaupt. Wärme auf die verspannte Region. Sitzen jede Stunde unterbrechen, dreissig Sekunden reichen. Die Stufenlagerung, Unterschenkel auf einen Stuhl, entlastet akut. Und sobald der Akutschmerz abklingt: Rumpf und Gesäss kräftigen, das ist die einzige Massnahme, die Rückfälle nachweislich seltener macht.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur, Tuina und Schröpfen bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei den genannten Warnzeichen zuerst ärztlich abklären lassen, bei Blasen- oder Darmstörungen sofort.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Mu J et al., Acupuncture for chronic nonspecific low back pain, Cochrane Database of Systematic Reviews 2020, CD013814.</em></p>",
    "faqs": [
      {
        "q": "Woher weiss ich, ob es Muskulatur, ISG oder Bandscheibe ist?",
        "a": "Grobe Faustregel: flächig und bewegungsabhängig spricht für Muskulatur, tief einseitig am Gesässgrübchen fürs ISG, ausstrahlend mit Kribbeln oder Taubheit Richtung Bandscheibe, und Letzteres gehört ärztlich abgeklärt. Sicher unterscheiden kann das nur die Untersuchung."
      },
      {
        "q": "Hilft Akupunktur bei Schmerzen im unteren Rücken?",
        "a": "Bei chronischen Kreuzschmerzen ist Akupunktur eines der am besten untersuchten komplementären Verfahren, mit belegten Verbesserungen bei Schmerz und Funktion. Am besten wirkt sie kombiniert mit Bewegung."
      },
      {
        "q": "Soll ich mich schonen?",
        "a": "Nein, das ist der häufigste Fehler. Bettruhe verlängert den Verlauf. Beweg dich im schmerzarmen Rahmen weiter, Gehen ist fast immer möglich und fast immer gut."
      },
      {
        "q": "Wie schnell wirkt die Behandlung?",
        "a": "Akute muskuläre Bilder und Blockaden reagieren oft in zwei bis vier Sitzungen. Chronische Kreuzschmerzen brauchen meist sechs bis zehn Behandlungen plus deine Eigenarbeit mit Übungen."
      },
      {
        "q": "Wann brauche ich ein MRI?",
        "a": "Nicht bei jedem Kreuzschmerz, das entscheidet die Ärztin anhand der Warnzeichen. Ohne Ausstrahlung, Taubheit oder rote Flaggen bringt frühe Bildgebung meist keine bessere Behandlung, aber oft unnötige Sorgen."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/rueckenschmerzen/",
        "label": "Rückenschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/isg-blockade/",
        "label": "ISG-Blockade",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/hexenschuss-was-tun/",
        "label": "Hexenschuss: Was sofort hilft",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/akupunktur-bei-rueckenschmerzen/",
        "label": "Akupunktur bei Rückenschmerzen",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-06",
    "dateModified": "2026-09-06",
    "lastReviewed": "2026-09-06",
    "slug": "hexenschuss-was-tun",
    "title": "Hexenschuss: Was jetzt sofort hilft",
    "metaDesc": "Hexenschuss: was du in den ersten Stunden tun solltest, was du lassen solltest, wann zum Arzt und wie die Behandlung den Verlauf verkürzt.",
    "excerpt": "Fühlt sich an wie ein Bruch, ist fast immer ein Schutzspasmus. Was in den ersten Stunden hilft, was du lassen solltest und wann es zum Arzt geht.",
    "category": "Beschwerden verstehen",
    "h1": "Hexenschuss: Was du jetzt sofort tun kannst",
    "lead": "Eine Drehung, ein Bücken, manchmal nur ein Niesen, und dann dieser Blitz ins Kreuz, der dich in gebückter Haltung erstarren lässt. Der Hexenschuss, die akute Lumbago, gehört zu den dramatischsten und zugleich harmlosesten Rückenereignissen: Er fühlt sich an wie ein Bruch, ist aber fast immer eine massive muskuläre Schutzreaktion. Hier steht, was du in den ersten Stunden tust, was du besser lässt, und wie du den Verlauf von Wochen auf Tage verkürzen kannst.",
    "readingTime": "7 Min.",
    "ctaTitle": "Akuter Hexenschuss? Termin direkt anfragen.",
    "bodyHtml": "<h2>Was da gerade passiert ist</h2>\n  <p>Beim Hexenschuss reagiert die tiefe <a href=\"/beschwerden/rueckenschmerzen/\">Rückenmuskulatur</a> auf eine Überlastung oder ungünstige Bewegung mit einer schlagartigen, extremen Anspannung, einem Schutzspasmus. Der Körper macht das Kreuz quasi zu, um weitere Bewegung zu verhindern. Das erklärt beides: den heftigen Schmerz bei jeder Bewegung und die gute Prognose, denn verletzt ist meist nichts. Oft war der Muskel schon Tage vorher verspannt und müde, die Bewegung war nur der Tropfen zu viel. Häufig ist auch das <a href=\"/beschwerden/isg-blockade/\">Iliosakralgelenk</a> beteiligt, dann sitzt der Schmerz tief und einseitig.</p>\n  <h2>Die ersten Stunden: das hilft</h2>\n  <p>Zuerst: eine Position finden, in der es aushaltbar ist. Bewährt ist die Stufenlagerung, auf den Rücken legen, Unterschenkel im rechten Winkel auf Stuhl oder Sofa, sie entlastet die Lendenwirbelsäule sofort. Zwanzig Minuten, dann wieder ein paar Schritte.</p>\n  <p>Denn das ist der zweite Punkt, und der wichtigste: bewegen, so früh und so viel wie aushaltbar. Kleine Schritte durch die Wohnung, alle halbe Stunde ein paar Meter. Der Spasmus lebt von der Stille, jede sanfte Bewegung signalisiert dem Nervensystem, dass keine Gefahr besteht.</p>\n  <p>Drittens Wärme: Wärmflasche, Kirschkernkissen, warme Dusche, sie entspannt die verkrampfte Muskulatur spürbar. Und wenn nötig, für die ersten Tage ein Schmerzmittel in Rücksprache mit Arzt oder Apotheke, nicht aus Heldentum verzichten, denn weniger Schmerz heisst mehr Bewegung, und Bewegung heilt.</p>\n  <h2>Was du lassen solltest</h2>\n  <p>Bettruhe über Stunden und Tage ist die schlechteste Option, sie verlängert den Verlauf nachweislich. Ruckartige Dehnversuche und das berühmte Einrenken durch hilfsbereite Bekannte: bitte nicht, ein verkrampfter Muskel lässt sich nicht einrenken. Und schweres Heben verbietet sich von selbst, dein Rücken sagt es dir ohnehin.</p>\n  <h2>Wann zum Arzt statt zu uns</h2>\n  <p>Der klassische Hexenschuss bleibt im Kreuz. Geh ärztlich abklären, wenn der Schmerz mit Kribbeln, Taubheit oder Schwäche <a href=\"/beschwerden/ischias/\">ins Bein ausstrahlt</a>, sofort bei Gefühlsstörungen im Genitalbereich oder Problemen mit Blase und Darm, ebenso nach einem Sturz, bei Fieber oder wenn eine Osteoporose bekannt ist. Dann ist es kein einfacher Hexenschuss mehr, und Zeit zählt.</p>\n  <h2>Wie die Behandlung den Verlauf verkürzt</h2>\n  <p>Unbehandelt dauert ein <a href=\"/beschwerden/hexenschuss/\">Hexenschuss</a> meist ein bis zwei Wochen. Mit gezielter Behandlung geht es oft deutlich schneller: Akupunktur dämpft den Schmerz und löst den Spasmus, sanfte Tuina-Techniken und Schröpfen lockern die verhärtete Muskulatur, bei ISG-Beteiligung mobilisieren wir das Gelenk. Akut behandeln wir engmaschig, zwei Termine in der ersten Woche sind ideal, und viele Patient:innen gehen nach der ersten Sitzung spürbar aufrechter raus. Genauso wichtig: Wir schauen, <a href=\"/wissen/schmerzen-unterer-ruecken/\">warum es dich erwischt hat</a>, meist eine Mischung aus Sitzalltag, schwacher Rumpfmuskulatur und Dauerspannung, damit der nächste Hexenschuss gar nicht erst kommt. Bei einem akuten Hexenschuss fragst du am besten direkt per WhatsApp oder Telefon an.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur, Tuina und Schröpfen bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Bei Ausstrahlung ins Bein, Taubheit oder Blasen- und Darmstörungen zuerst ärztlich abklären lassen, Letzteres sofort.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung.</em></p>",
    "faqs": [
      {
        "q": "Wie lange dauert ein Hexenschuss?",
        "a": "Unbehandelt meist ein bis zwei Wochen, die schlimmsten Tage sind die ersten zwei bis drei. Mit früher Behandlung und Bewegung verkürzt sich der Verlauf oft deutlich."
      },
      {
        "q": "Wärme oder Kälte beim Hexenschuss?",
        "a": "Wärme. Der Schmerz kommt vom verkrampften Muskel, und der entspannt mit Wärme. Kälte ist bei frischen Verletzungen sinnvoll, die liegt hier meist nicht vor."
      },
      {
        "q": "Soll ich mich hinlegen oder bewegen?",
        "a": "Beides im Wechsel: Stufenlagerung zum Entlasten, dazwischen immer wieder ein paar Schritte. Nur liegen verlängert den Verlauf."
      },
      {
        "q": "Kann man einen Hexenschuss einrenken?",
        "a": "Nein. Da ist nichts ausgerenkt, der Muskel schützt mit aller Kraft. Was hilft, ist gezieltes Lösen von Spasmus und Blockade, nicht der beherzte Ruck."
      },
      {
        "q": "Wie schnell bekomme ich einen Termin?",
        "a": "Das hängt von der Auslastung am jeweiligen Standort ab. Beim akuten Hexenschuss lohnt sich der frühe Termin, je schneller der Spasmus gelöst wird, desto kürzer der Verlauf."
      }
    ],
    "related": [
      { "href": "/gesundheitsbibliothek/was-jetzt/akuter-hexenschuss/", "label": "Was tun bei akutem Hexenschuss?", "cat": "Was jetzt?" },
      {
        "href": "/beschwerden/hexenschuss/",
        "label": "Hexenschuss",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/ischias/",
        "label": "Ischias",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/schmerzen-unterer-ruecken/",
        "label": "Schmerzen im unteren Rücken",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-06",
    "dateModified": "2026-09-06",
    "lastReviewed": "2026-09-06",
    "slug": "was-hilft-gegen-kopfschmerzen",
    "title": "Was hilft gegen Kopfschmerzen? Ehrlicher Überblick",
    "metaDesc": "Spannungskopfschmerz oder Migräne? Lies, wie sich die Beschwerden unterscheiden, was du zuerst tun kannst und wann ärztliche Hilfe wichtig ist.",
    "excerpt": "Erst der Typ, dann das Mittel. Sofortmassnahmen mit Substanz, Hausmittel ohne, und die Schmerzmittel-Falle, in die viele tappen.",
    "category": "Beschwerden verstehen",
    "h1": "Was hilft gegen Kopfschmerzen? Sofortmassnahmen, Hausmittel und was langfristig wirkt",
    "lead": "Der Schädel brummt, und die erste Frage ist immer dieselbe: Was hilft jetzt, möglichst schnell? Die ehrliche Antwort hängt davon ab, welcher Kopfschmerz es ist, und genau da lohnen sich zwei Minuten Lektüre, bevor du zur nächsten Tablette greifst. Hier findest du die Sofortmassnahmen, die wirklich etwas taugen, die Hausmittel mit und ohne Substanz, und die Wege aus der Falle, in die viele Kopfschmerzgeplagte tappen.",
    "readingTime": "8 Min.",
    "ctaTitle": "Kopfschmerzen, die wiederkommen?",
    "bodyHtml": "<h2>Zuerst: Welcher Kopfschmerz ist es?</h2>\n  <p>Über neunzig Prozent aller Kopfschmerzen gehören zu zwei Typen. Der <a href=\"/beschwerden/spannungskopfschmerzen/\">Spannungskopfschmerz</a> drückt dumpf und beidseitig, wie ein zu enges Band um den Kopf, oft mit verspanntem Nacken, und lässt Alltag grundsätzlich zu. Die <a href=\"/beschwerden/migraene/\">Migräne</a> pocht meist einseitig, kommt in Attacken mit Übelkeit sowie Licht- und Lärmempfindlichkeit und zwingt viele ins abgedunkelte Zimmer. Daneben gibt es Kopfschmerz durch zu viel Bildschirm, zu wenig Wasser, zu viel Alkohol, und, wichtig, den Kopfschmerz durch zu viele Schmerzmittel, dazu gleich mehr. Die Unterscheidung ist keine Akademie: Beim Spannungskopfschmerz hilft Bewegung, bei der Migräne Ruhe, es lohnt sich also, den eigenen Typ zu kennen.</p>\n  <h2>Was sofort hilft</h2>\n  <p>Beim Spannungskopfschmerz: raus an die Luft, ein zügiger Spaziergang schlägt erstaunlich oft die Tablette. Dazu ein grosses Glas Wasser, denn Flüssigkeitsmangel ist einer der häufigsten Auslöser überhaupt. Pfefferminzöl auf Schläfen und Nacken ist eines der wenigen Hausmittel mit ordentlicher Studienlage, die Wirkung ist bei Spannungskopfschmerz mit der von Schmerzmitteln vergleichbar. Wärme auf den Nacken, wenn er verspannt ist, und zwei Minuten Druckmassage an Schläfen und Nackenansatz, viele kennen die Erleichterung, wenn die richtige Stelle gefunden ist, das ist übrigens meist ein <a href=\"/wissen/triggerpunkte-verstehen-loesen/\">Triggerpunkt</a>.</p>\n  <p>Bei der Migräne gilt anderes: Reize weg, dunkler Raum, Ruhe, Kälte auf die Stirn empfinden viele als lindernd, und das Attackenmedikament früh nehmen statt heldenhaft zu warten. Kaffee mit Zitrone und ähnliche Küchenlegenden darfst du getrost vergessen.</p>\n  <h2>Die Falle: zu viele Schmerzmittel</h2>\n  <p>Das muss ehrlich gesagt werden: Wer an mehr als zehn Tagen pro Monat Schmerzmittel gegen Kopfweh nimmt, riskiert einen Kopfschmerz durch die Übernutzung selbst, ein Teufelskreis, der häufiger ist, als man denkt. Die Tablette ist für den Einzelfall ein gutes Werkzeug, als Dauerlösung wird sie Teil des Problems. Wenn du merkst, dass die Packung schneller leer wird, ist das der Moment für eine andere Strategie, nicht für eine grössere Packung.</p>\n  <h2>Was langfristig wirkt</h2>\n  <p>Bei wiederkehrenden Kopfschmerzen zielt die Behandlung auf die Ursache: verspannte Nacken- und Kaumuskulatur, Triggerpunkte, Stresslevel, Schlaf. <a href=\"/wissen/akupunktur-bei-kopfschmerzen/\">Akupunktur</a> ist hier gut untersucht, Cochrane-Reviews zeigen bei häufigem Spannungskopfschmerz und zur Migräneprophylaxe eine Reduktion der Kopfschmerztage (Linde K et al., Cochrane 2016, CD007587 und CD001218). Wir kombinieren sie je nach Bild mit Tuina und Triggerpunktbehandlung am Nacken, bei <a href=\"/beschwerden/zaehneknirschen/\">Zähneknirschern</a> mit Behandlung der Kaumuskulatur. Dazu die unspektakulären Basics, die niemand hören will und die trotzdem wirken: regelmässiger Schlaf, regelmässiges Essen, Wasser, Bewegung und Bildschirmpausen. Wie die Behandlung im Detail aussieht, liest du auf unseren Seiten zu <a href=\"/beschwerden/spannungskopfschmerzen/\">Spannungskopfschmerzen</a>, <a href=\"/beschwerden/kopfschmerzen/\">Kopfschmerzen</a> und <a href=\"/beschwerden/migraene/\">Migräne</a>. Wer zur Migränevorbeugung statt Nadeln eine Kräuterrezeptur erwägt, findet die Datenlage unter <a href=\"/wissen/chinesische-kraeuter-bei-migraene/\">chinesische Kräuter bei Migräne</a>.</p>\n  <h2>Wann zum Arzt</h2>\n  <p>Sofort ärztlich abklären: der schlagartige Vernichtungskopfschmerz, Kopfschmerz mit Fieber und Nackensteifigkeit, mit Lähmungen, Seh- oder Sprachstörungen, nach einem Sturz auf den Kopf, oder ein völlig neuartiger Kopfschmerz ab fünfzig. Ebenso, wenn ein bekannter Kopfschmerz plötzlich seinen Charakter ändert. Alles andere darf zuerst konservativ angegangen werden.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur und Tuina bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt keine ärztliche Diagnose. Beim schlagartigen Vernichtungskopfschmerz, Fieber mit Nackensteifigkeit oder neurologischen Ausfällen sofort den Notruf 144 wählen.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Linde K et al., Acupuncture for the prevention of tension-type headache, Cochrane 2016, CD007587. Linde K et al., Acupuncture for the prevention of episodic migraine, Cochrane 2016, CD001218.</em></p>",
    "faqs": [
      {
        "q": "Was hilft am schnellsten gegen Kopfschmerzen?",
        "a": "Beim Spannungskopfschmerz: Wasser, frische Luft, Pfefferminzöl auf die Schläfen, Wärme auf den Nacken. Bei Migräne: Reize weg, dunkler Raum, Attackenmedikament früh nehmen."
      },
      {
        "q": "Welche Hausmittel wirken wirklich?",
        "a": "Am besten belegt ist Pfefferminzöl bei Spannungskopfschmerz. Wasser trinken beseitigt den Dehydrations-Kopfschmerz, Wärme hilft bei Nackenverspannung. Vieles andere ist Folklore."
      },
      {
        "q": "Wie oft darf ich Schmerzmittel nehmen?",
        "a": "Faustregel: an weniger als zehn Tagen pro Monat. Darüber droht der Kopfschmerz durch Medikamentenübergebrauch, dann braucht es eine andere Strategie."
      },
      {
        "q": "Hilft Akupunktur gegen Kopfschmerzen?",
        "a": "Bei häufigem Spannungskopfschmerz und zur Migräneprophylaxe zeigen Cochrane-Analysen weniger Kopfschmerztage. Sie wirkt vorbeugend über Wochen, nicht als Akutmittel während der Attacke."
      },
      {
        "q": "Woher weiss ich, ob es Migräne ist?",
        "a": "Pochend, oft einseitig, mit Übelkeit und Licht- oder Lärmempfindlichkeit, verstärkt durch Bewegung: Das spricht für Migräne und lohnt eine ärztliche Diagnose, denn Migräne wird anders behandelt als Spannungskopfschmerz."
      }
    ],
    "related": [
      {
        "href": "/beschwerden/spannungskopfschmerzen/",
        "label": "Spannungskopfschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/migraene/",
        "label": "Migräne",
        "cat": "Beschwerde"
      },
      {
        "href": "/beschwerden/cluster-kopfschmerzen/",
        "label": "Cluster-Kopfschmerzen",
        "cat": "Beschwerde"
      },
      {
        "href": "/koerpersignale/druck-im-kopf-ohne-kopfschmerzen/",
        "label": "Druck im Kopf ohne Kopfschmerzen",
        "cat": "Körpersignal"
      },
      {
        "href": "/wissen/akupunktur-bei-kopfschmerzen/",
        "label": "Akupunktur bei Kopfschmerzen: Studienlage",
        "cat": "Artikel"
      },
      {
        "href": "/wissen/triggerpunkte-verstehen-loesen/",
        "label": "Triggerpunkte verstehen und lösen",
        "cat": "Artikel"
      }
    ]
  },
  {
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-06",
    "dateModified": "2026-09-06",
    "lastReviewed": "2026-09-06",
    "slug": "akupunktur-geburtsvorbereitung-beckenendlage",
    "title": "Akupunktur zur Geburtsvorbereitung & Beckenendlage",
    "metaDesc": "Geburtsvorbereitende Akupunktur ab Woche 36 und Moxibustion bei Beckenendlage: Ablauf, Zeitfenster, Studienlage und Kosten, ehrlich erklärt.",
    "excerpt": "Ab Woche 36 wöchentlich, Moxibustion bei Beckenendlage ab Woche 33: Zeitfenster, Ablauf und was die Studienlage wirklich hergibt.",
    "category": "Therapien verstehen",
    "h1": "Akupunktur zur Geburtsvorbereitung und Moxibustion bei Beckenendlage: Ablauf, Zeitfenster, Nutzen",
    "lead": "Im letzten Schwangerschaftsdrittel tauchen zwei Fragen in unseren Praxen regelmässig auf: \"Bringt geburtsvorbereitende Akupunktur wirklich etwas?\" und, wenn das Kind mit dem Po nach unten liegt, \"Kann man es mit Moxibustion noch drehen?\" Beides sind klassische Einsatzgebiete der TCM in der Schwangerschaft, beide haben ein klares Zeitfenster, und bei beiden lohnt sich der ehrliche Blick auf die Studienlage, bevor du Termine buchst.",
    "readingTime": "8 Min.",
    "ctaTitle": "Ab Woche 36 oder Beckenendlage? Melde dich früh.",
    "bodyHtml": "<h2>Geburtsvorbereitende Akupunktur: ab Woche 36</h2>\n  <p>Die geburtsvorbereitende <a href=\"/therapien/akupunktur/schwangerschaft/\">Akupunktur</a> geht auf ein Behandlungsschema zurück, das in den 1990er-Jahren an der Frauenklinik Mannheim entwickelt und untersucht wurde: ab der 36. Schwangerschaftswoche eine Sitzung pro Woche, insgesamt meist vier, mit einem festen Set von Punkten an den Beinen. In der Mannheimer Untersuchung und Folgestudien verkürzte sich die Eröffnungsphase der Geburt bei behandelten Erstgebärenden im Schnitt um rund zwei Stunden, vor allem durch eine reifere Zervix zum Geburtstermin. Spätere Studien zeichnen ein gemischteres Bild, manche fanden den Effekt, andere nicht. Ehrlich zusammengefasst: Die Akupunktur macht die Geburt nicht schmerzfrei und garantiert keinen schnellen Verlauf, aber es gibt Hinweise auf eine kürzere Eröffnungsphase, das Risiko ist bei fachgerechter Behandlung gering, und viele Frauen erleben die wöchentlichen Termine als wohltuenden Fixpunkt am Ende der Schwangerschaft, auch weil Schlaf, Unruhe und die üblichen Endspurt-Beschwerden gleich mitbehandelt werden.</p>\n  <p>Wichtig: Behandelt wird erst ab Woche 36, vorher werden genau diese wehenfördernden Punkte in der Schwangerschaft bewusst gemieden. Deine Hebamme oder Gynäkologin sollte informiert sein, bei Risikoschwangerschaften braucht es ihr Einverständnis.</p>\n  <h2>Moxibustion bei Beckenendlage: das Zeitfenster ist eng</h2>\n  <p>Liegt das Kind um die Woche 32 bis 34 noch in Beckenendlage, also mit dem Po nach unten, kennt die TCM eine überraschend gut untersuchte Methode: die <a href=\"/therapien/moxibustion/\">Moxibustion</a> am kleinen Zeh. Dabei wird eine Moxa-Zigarre aus getrocknetem Beifuss nahe an einen Punkt am äusseren Nagelwinkel des kleinen Zehs gehalten, die Wärme regt spürbar die Kindsbewegungen an, und das soll die spontane Drehung in die Schädellage unterstützen. Ein Cochrane-Review kommt zum Schluss, dass Moxibustion in Kombination mit Lagerungsübungen oder Akupunktur die Zahl der Beckenendlagen zum Geburtstermin reduzieren kann (Coyle ME et al., Cochrane Database Syst Rev 2023, CD003928), bei insgesamt begrenzter Studienqualität. Auch hier ehrlich: kein Wundermittel, ein Teil der Kinder dreht sich auch ohne alles, und manche drehen sich trotz Moxa nicht. Aber die Methode ist risikoarm, günstig, und du kannst sie nach einer Anleitung bei uns zu Hause täglich selbst durchführen, meist über ein bis zwei Wochen.</p>\n  <p>Das Zeitfenster ist der springende Punkt: ideal Woche 33 bis 36, danach wird der Platz eng und die Chance sinkt. Sprich parallel mit deiner Gynäkologin, auch über die äussere Wendung als schulmedizinische Option, beides schliesst sich nicht aus.</p>\n  <h2>Wie die Behandlung bei uns abläuft</h2>\n  <p>Beim ersten Termin klären wir Schwangerschaftsverlauf, Befunde und <a href=\"/beschwerden/schwangerschaftsbeschwerden/\">Beschwerden</a>, von Rückenschmerzen über Sodbrennen bis Schlaf, vieles davon lässt sich mitbehandeln. Geburtsvorbereitung läuft dann als wöchentliche Sitzung ab Woche 36 bis zur Geburt. Bei Beckenendlage zeigen wir dir und deiner Begleitperson die Moxibustion einmal ausführlich, danach führst du sie zu Hause durch, mit kurzem Check nach einer Woche. Was vorab zu Haut, Wärmeempfinden und Atemwegen geklärt gehört, steht unter <a href=\"/gesundheitsbibliothek/fragen/moxibustion-sicherheit/\">Moxibustion: Was vor dem Termin geklärt gehört</a>. Behandelt wird in bequemer Seiten- oder Halbsitzlage, und alle unsere Therapeutinnen arbeiten mit schwangerschaftstauglichen Punkten.</p>\n  <h2>Kosten und Krankenkasse</h2>\n  <p>Akupunktur bei EMR- oder ASCA-anerkannten Therapeutinnen erstatten die meisten Zusatzversicherungen mit 80 bis 100 Prozent, die Grundversicherung deckt es nicht. Vier Sitzungen Geburtsvorbereitung sind damit für die meisten gut tragbar. Details in unserem <a href=\"/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/\">Artikel zu Krankenkasse und TCM</a>.</p>\n  <p><em>Dieser Artikel ersetzt nicht die Betreuung durch Hebamme und Gynäkologin. Besprich Akupunktur und Moxibustion in der Schwangerschaft immer auch mit deinem Betreuungsteam.</em></p>\n  <p><em>Verfasst von Corinna Reinhart, dipl. TCM-Therapeutin mit EMR- und ASCA-Anerkennung. Quellen: Römer A et al., Untersuchungen zur geburtsvorbereitenden Akupunktur, Mannheimer Schema. Coyle ME et al., Cephalic version by moxibustion for breech presentation, Cochrane Database of Systematic Reviews 2023, CD003928.</em></p>",
    "faqs": [
      {
        "q": "Ab wann beginnt die geburtsvorbereitende Akupunktur?",
        "a": "Ab der vollendeten 36. Schwangerschaftswoche, eine Sitzung pro Woche bis zur Geburt, meist vier Termine. Vorher werden die wehenfördernden Punkte bewusst gemieden."
      },
      {
        "q": "Kann die Akupunktur vorzeitige Wehen auslösen?",
        "a": "Bei fachgerechter Behandlung ab Woche 36 ist das Risiko gering, die Punkte sind dafür gewählt, den Körper vorzubereiten, nicht Wehen zu erzwingen. Informiere uns über Besonderheiten deiner Schwangerschaft, bei Risikoschwangerschaften braucht es die ärztliche Rücksprache."
      },
      {
        "q": "Bis wann kann sich ein Kind aus der Beckenendlage drehen?",
        "a": "Spontan meist bis etwa Woche 36, danach wird es eng. Für die Moxibustion ist Woche 33 bis 36 das ideale Fenster, sprich uns also früh an, wenn die Beckenendlage feststeht."
      },
      {
        "q": "Wie oft muss ich die Moxibustion machen?",
        "a": "Nach unserer Anleitung täglich zu Hause, meist zehn bis zwanzig Minuten über ein bis zwei Wochen. Viele Frauen spüren dabei deutlich vermehrte Kindsbewegungen, das ist erwünscht."
      },
      {
        "q": "Hilft Akupunktur auch bei Schwangerschaftsbeschwerden vorher?",
        "a": "Ja, Übelkeit, Rückenschmerzen, Wassereinlagerungen und Schlafprobleme behandeln wir während der ganzen Schwangerschaft mit angepassten Punkten. Mehr auf unserer Seite zu Schwangerschaftsbeschwerden."
      }
    ],
    "related": [
      {
        "href": "/therapien/akupunktur/schwangerschaft/",
        "label": "Akupunktur in der Schwangerschaft",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/massage/schwangerschaftsmassage/",
        "label": "Schwangerschaftsmassage",
        "cat": "Therapie"
      },
      {
        "href": "/beschwerden/kinderwunsch/",
        "label": "Kinderwunsch",
        "cat": "Beschwerde"
      },
      {
        "href": "/wissen/krankenkasse-tcm-was-wirklich-uebernommen-wird-2026/",
        "label": "Krankenkasse und TCM",
        "cat": "Artikel"
      }
    ]
  },
  {
    "slug": "schroepfmassage",
    "title": "Schröpfmassage: Wirkung, Ablauf und Unterschied zum Schröpfen",
    "metaDesc": "Bei der Schröpfmassage gleiten die Gläser mit Öl über die Haut statt still zu stehen. Wie sich das anfühlt, was es bringt und für wen es geeignet ist.",
    "excerpt": "Statt still stehender Gläser gleiten die Cups mit Öl über die Muskulatur. Was die Schröpfmassage vom klassischen Schröpfen unterscheidet und was sie kann.",
    "category": "Therapien verstehen",
    "h1": "Schröpfmassage: Wenn die Gläser wandern statt stehen",
    "lead": "Die Schröpfmassage ist keine eigene Medizin, sondern eine Variante des Schröpfens: Statt die Gläser einige Minuten an einer Stelle zu belassen, werden sie mit Öl über die Haut gezogen, meist über Rücken, Schultern und Nacken. Das kombiniert den Unterdruck des Schröpfens mit dem flächigen Zug einer Massage. Hier erklären wir Ablauf, Gefühl, mögliche Rötungen und für wen die Methode passt.",
    "readingTime": "6 Min.",
    "ctaTitle": "Schröpfmassage ausprobieren?",
    "bodyHtml": "<h2>Was ist eine Schröpfmassage?</h2>\n<p>Technisch ist die Schröpfmassage eine Form des trockenen Schröpfens, also derselben Methode, die auf unserer Seite <a href=\"/therapien/schroepfen/\">Schröpfen</a> ausführlich erklärt ist. Wenn du zwischen Schröpfen und einer klassischen Massage wählst, hilft der Vergleich <a href=\"/wissen/schroepfen-oder-massage/\">Schröpfen oder Massage</a>. Der Unterschied liegt in der Bewegung: Die Haut wird zuerst mit Öl oder einer Lotion vorbereitet, dann wird das Schröpfglas mit mildem Unterdruck aufgesetzt und langsam über die Muskulatur geführt, in Bahnen den Rücken entlang, über die Schulterblätter oder den Nacken hinauf. Der Unterdruck bleibt dabei meist schwächer als beim stehenden Schröpfen.</p>\n<h2>Wie es sich anfühlt</h2>\n<p>Die meisten beschreiben ein intensives Ziehen, das an eine sehr kräftige Massage erinnert, an verspannten Stellen deutlich spürbar, aber nicht scharf schmerzhaft. Die Intensität lässt sich über den Unterdruck jederzeit anpassen; sag während der Behandlung, wenn eine Bahn unangenehm ist.</p>\n<h2>Rötungen statt runder Flecken</h2>\n<p>Weil das Glas wandert, entstehen selten die typischen kreisrunden Male des stehenden Schröpfens. Häufiger sind flächige Rötungen entlang der Bahnen, die meist nach Stunden bis wenigen Tagen verblassen. Warum Schröpfen überhaupt Flecken macht und was deren Farbe bedeutet, erklärt der Artikel <a href=\"/wissen/schroepfen-wirkung-flecken/\">Schröpfen-Wirkung und Flecken</a>.</p>\n<h2>Wann sie eingesetzt wird</h2>\n<p>In der Praxis nutzen wir die Schröpfmassage vor allem bei flächigen muskulären Verspannungen von Rücken, Schultern und Nacken, oft kombiniert mit Akupunktur oder <a href=\"/therapien/tuina/\">Tuina</a> innerhalb einer Sitzung. Sie eignet sich auch für Menschen, denen stehende Gläser zu intensiv sind oder die sichtbare runde Male vermeiden möchten.</p>\n<h2>Was die Forschung sagt</h2>\n<p>Ehrlich eingeordnet: Die Studienlage zum Schröpfen insgesamt ist begrenzt, mit Hinweisen auf kurzfristige Effekte bei muskulären Schmerzen, aber methodisch schwachen Studien. Für die Schröpfmassage als Variante gibt es kaum eigene Forschung. Wir setzen sie deshalb als Teil eines Behandlungsplans ein, nicht als Wundermittel.</p>\n<p>Speziell bei chronischen Nackenschmerzen ist Schröpfen in mehreren Studien untersucht worden; was diese zeigen und welche Vergleiche fehlen, steht unter <a href=\"/wissen/schroepfen-bei-nackenschmerzen/\">Schröpfen bei Nackenschmerzen</a>.</p><h2>Für wen sie nicht geeignet ist</h2>\n<p>Zurückhaltung gilt bei stark blutverdünnenden Medikamenten, ausgeprägter Neigung zu Blutergüssen, offenen Hautstellen, Ekzemen oder Sonnenbrand im Behandlungsgebiet, akuten Entzündungen und in der Schwangerschaft im Bauch- und unteren Rückenbereich. Sag uns vor der Behandlung, welche Medikamente du nimmst; die Technik wird dann angepasst oder es wird eine andere Methode gewählt.</p>",
    "faqs": [
      {
        "q": "Ist Schröpfmassage etwas anderes als Schröpfen?",
        "a": "Nein, sie ist eine Variante des trockenen Schröpfens: Statt die Gläser stehen zu lassen, werden sie mit Öl über die Haut bewegt. Grundprinzip, Wirkweise und Vorsichtsregeln sind dieselben wie beim klassischen Schröpfen."
      },
      {
        "q": "Gibt es nach der Schröpfmassage auch Flecken?",
        "a": "Meist entstehen flächige Rötungen entlang der Bahnen statt der typischen runden Male. Sie verblassen in der Regel nach Stunden bis wenigen Tagen. Bei empfindlicher Haut oder stärkerem Unterdruck können vereinzelt auch deutlichere Male auftreten."
      },
      {
        "q": "Tut eine Schröpfmassage weh?",
        "a": "Sie ist intensiv, aber steuerbar: Der Unterdruck wird an dein Empfinden angepasst. An stark verspannten Stellen zieht es deutlich, scharfer Schmerz gehört nicht dazu und soll sofort gemeldet werden."
      },
      {
        "q": "Übernimmt die Krankenkasse die Schröpfmassage?",
        "a": "Schröpfen ist bei TCM.ch Teil der TCM-Behandlung und läuft wie diese über die Zusatzversicherung für Komplementärmedizin, bei EMR-/ASCA-anerkannten Therapeut:innen meist mit 80 bis 100 Prozent Beteiligung. Die Grundversicherung übernimmt sie nicht."
      }
    ],
    "related": [
      { "href": "/gesundheitsbibliothek/fragen/tut-schroepfen-weh/", "label": "Tut Schröpfen weh?", "cat": "Fragen" },
      {
        "href": "/therapien/schroepfen/",
        "label": "Schröpfen: Wirkung, Ablauf & Methoden",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/schroepfen-wirkung-flecken/",
        "label": "Schröpfen-Wirkung: Warum Flecken entstehen",
        "cat": "Artikel"
      },
      {
        "href": "/therapien/tuina/",
        "label": "Tuina Massage",
        "cat": "Therapie"
      },
      {
        "href": "/gesundheitsbibliothek/fragen/schroepfen-methoden/",
        "label": "Häufige Fragen zu Schröpfen-Methoden",
        "cat": "Fragen"
      }
    ],
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-24",
    "dateModified": "2026-09-24",
    "lastReviewed": "2026-09-24"
  },
  {
    "slug": "shiatsu-selbstbehandlung",
    "title": "Shiatsu-Selbstbehandlung: Was du zu Hause sinnvoll tun kannst",
    "metaDesc": "Sanfter Daumendruck an Nacken, Schultern, Händen und Füssen: Was von Shiatsu sich für die Selbstanwendung eignet, was nicht, und wann du besser abklären lässt.",
    "excerpt": "Einfache Druck- und Atemprinzipien aus dem Shiatsu lassen sich zu Hause nutzen. Was sinnvoll ist, wo Grenzen liegen und wann Beschwerden abgeklärt gehören.",
    "category": "Therapien verstehen",
    "h1": "Shiatsu-Selbstbehandlung: sinnvoll, aber mit klaren Grenzen",
    "lead": "Shiatsu ist eine professionelle japanische Drucktherapie, und eine Behandlung durch geübte Hände lässt sich zu Hause nicht nachbauen. Einige Grundprinzipien kannst du aber gut für die eigene Alltagspflege nutzen: ruhiger, flächiger Druck, langsames Tempo, bewusste Atmung. Hier steht, was davon sinnvoll ist, was du besser lässt und wann Beschwerden in eine Abklärung gehören statt in die Selbstbehandlung.",
    "readingTime": "6 Min.",
    "ctaTitle": "Lieber professionell behandeln lassen?",
    "bodyHtml": "<h2>Was Selbstbehandlung hier bedeutet</h2>\n<p>Gemeint ist einfache Selbstakupressur nach Shiatsu-Prinzipien: mit Daumen, Fingerkuppen oder Handballen ruhigen, gleichmässigen Druck auf Muskulatur und Gewebe geben, einige Atemzüge halten, langsam lösen. Es geht um Wohlbefinden und Entspannung, nicht um Therapie. Was professionelles Shiatsu ausmacht, erklärt unsere Seite <a href=\"/therapien/shiatsu/\">Shiatsu</a>; was eine Behandlung realistisch bringt, der Artikel <a href=\"/wissen/was-bringt-shiatsu-wirkung-ablauf-kosten/\">Was bringt Shiatsu?</a></p>\n<h2>Wo einfacher Druck gut funktioniert</h2>\n<p><strong>Nacken und Schultern:</strong> Mit den Fingerkuppen beider Hände den oberen Schultermuskel greifen und in ruhigen Wellen drücken, vom Nacken Richtung Schulter wandern. Nicht direkt auf die Wirbelsäule oder den vorderen Hals drücken.</p>\n<p><strong>Hände:</strong> Mit dem Daumen der anderen Hand die Handfläche in kleinen Kreisen durcharbeiten, Fingerwurzeln und Daumenballen einbeziehen. Angenehm nach einem Bildschirmtag.</p>\n<p><strong>Füsse:</strong> Im Sitzen die Fusssohle mit beiden Daumen von der Ferse Richtung Zehen ausstreichen, gern auch über einem weichen Ball rollen.</p>\n<p><strong>Tempo und Atmung:</strong> Beim Ausatmen etwas mehr Druck, beim Einatmen lösen. Deutlicher, aber angenehmer Druck genügt; ein Schmerz, gegen den du dich anspannst, ist zu viel.</p>\n<h2>Was du nicht aggressiv drücken solltest</h2>\n<p>Kein kräftiger Druck auf den vorderen Hals, auf pulsierende Stellen, direkt auf Knochen und Wirbelsäule, auf Krampfadern, verletzte oder entzündete Haut, frische Verletzungen oder in den Bauch. In der Schwangerschaft gilt für kräftige Druckpunkt-Arbeit generell Zurückhaltung; lass dich vorher beraten.</p>\n<h2>Wann Selbstbehandlung der falsche Weg ist</h2>\n<p>Selbstdruck ist Alltagspflege für Verspannungsgefühle, kein Ersatz für eine Abklärung. Nicht selbst behandeln, sondern einordnen lassen solltest du: Schmerzen, die neu, stark oder über Wochen anhaltend sind, Schmerzen mit Kribbeln, Taubheit oder Schwäche in Armen oder Beinen, nächtliche Schmerzen, die dich wecken, Fieber oder eine Verletzung als Auslöser. Erste Orientierung gibt unsere Seite <a href=\"/gesundheitsbibliothek/fragen/wann-zuerst-zum-arzt/\">Wann zuerst zum Arzt?</a></p>\n<h2>Der Unterschied zur professionellen Behandlung</h2>\n<p>Eine Shiatsu-Therapeutin arbeitet mit dem ganzen Körpergewicht, spürt Gewebespannung im Verlauf und behandelt Zonen, die du selbst nicht erreichst, vor allem den Rücken. Selbstbehandlung ist deshalb eine gute Ergänzung zwischen Terminen, aber kein Ersatz, wenn Beschwerden dich wirklich einschränken. Vor dem ersten Termin kannst du nachlesen, <a href=\"/krankenkassen/shiatsu/\">worauf es bei der Kostenübernahme für Shiatsu ankommt</a>.</p>",
    "faqs": [
      {
        "q": "Kann ich mit Selbst-Shiatsu etwas falsch machen?",
        "a": "Bei sanftem Druck auf Muskulatur ist das Risiko klein. Wichtig sind die Tabuzonen: kein kräftiger Druck auf den vorderen Hals, auf Knochen, Krampfadern, verletzte Haut oder in den Bauch, und Zurückhaltung in der Schwangerschaft. Schmerzen, die du wegdrücken willst, gehören stattdessen eingeordnet."
      },
      {
        "q": "Wie oft darf ich mich selbst behandeln?",
        "a": "Kurze Einheiten von fünf bis zehn Minuten sind täglich unproblematisch, etwa abends für Nacken und Füsse. Wird eine Stelle danach wund oder empfindlicher, war der Druck zu stark oder zu häufig."
      },
      {
        "q": "Ersetzt Selbstbehandlung eine Shiatsu-Sitzung?",
        "a": "Nein. Sie pflegt zwischen den Terminen, erreicht aber weder den Rücken noch die Tiefe und Systematik einer professionellen Behandlung. Bei anhaltenden Beschwerden ist die Behandlung durch eine Fachperson der wirksamere Weg."
      }
    ],
    "related": [
      {
        "href": "/therapien/shiatsu/",
        "label": "Shiatsu: Behandlung, Wirkung & Ablauf",
        "cat": "Therapie"
      },
      {
        "href": "/wissen/was-bringt-shiatsu-wirkung-ablauf-kosten/",
        "label": "Was bringt Shiatsu? Wirkung, Ablauf und Kosten",
        "cat": "Artikel"
      },
      {
        "href": "/therapien/akupressur/",
        "label": "Akupressur",
        "cat": "Therapie"
      },
      {
        "href": "/gesundheitsbibliothek/fragen/wann-zuerst-zum-arzt/",
        "label": "Wann zuerst zum Arzt?",
        "cat": "Frage"
      }
    ],
    "region": "Schweizweit",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden. Ausbildung in der Schweiz mit Weiterbildungen in Chengdu und Shanghai. Arbeitet eng mit Neurologen und Gynäkologinnen in der Ostschweiz zusammen."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-24",
    "dateModified": "2026-09-24",
    "lastReviewed": "2026-09-24"
  },
  {
    "slug": "narbenbehandlung",
    "title": "Narbenbehandlung: Möglichkeiten, Massage & Grenzen",
    "metaDesc": "Was kann man bei Narben tun? Von Narbenpflege und Massage bis zu medizinischen Verfahren. Welche Behandlung zu welcher Narbe passt und wann zuerst ärztlich abgeklärt werden sollte.",
    "category": "Therapien verstehen",
    "h1": "Narbenbehandlung: Was kann man wirklich verbessern?",
    "lead": "Narben verändern sich über Monate. Manche bleiben kaum sichtbar, andere werden hart, empfindlich, gerötet, eingezogen oder beginnen zu jucken. Die richtige Behandlung hängt deshalb weniger vom Wort «Narbe» ab als von der Frage: Was genau stört?",
    "readingTime": "6 Min.",
    "ctaTitle": "Deine Narbe zieht, ist verhärtet oder stört bei Bewegung?",
    "ctaText": "Schildere uns kurz, wo die Narbe liegt, wie alt sie ist und was genau dich daran stört. Wir sagen dir ehrlich, ob eine manuelle beziehungsweise TCM-orientierte Behandlung sinnvoll erscheint oder ob du zuerst dermatologisch oder chirurgisch vorstellig werden solltest.",
    "ctaLabel": "Narbe besprechen",
    "ctaHref": "/kontakt/",
    "author": {
      "name": "Corinna Reinhart",
      "role": "TCM-Therapeutin · EMR & ASCA zertifiziert · Praxis St. Gallen",
      "bio": "Corinna behandelt seit über zwölf Jahren Patientinnen mit Akupunktur, Tuina und Schröpfen. Schwerpunkte: chronische Schmerzen, Kopfschmerzen, Migräne und stressbedingte Beschwerden."
    },
    "reviewerName": "Corinna Reinhart",
    "datePublished": "2026-09-29",
    "dateModified": "2026-09-29",
    "lastReviewed": "2026-09-29",
    "bodyHtml": "\n<h2>Nicht jede Narbe braucht eine Behandlung</h2>\n<p>Eine unauffällige, weiche Narbe ohne Beschwerden muss nicht behandelt werden. Viele Narben verändern sich zudem noch über Monate und werden mit der Zeit flacher und blasser.</p>\n<p>Interessant wird eine Narbenbehandlung eher, wenn die Narbe:</p>\n<ul>\n<li>schmerzt oder zieht</li>\n<li>verhärtet ist</li>\n<li>die Beweglichkeit einschränkt</li>\n<li>deutlich verdickt oder wulstig wird</li>\n<li>auffällig pigmentiert ist</li>\n<li>nach einer Operation bei Bewegung spannt</li>\n<li>kosmetisch stark belastet</li>\n</ul>\n<h2>Welche Möglichkeiten gibt es?</h2>\n<h3>Narbenpflege</h3>\n<p>In der frühen Heilungsphase geht es zunächst darum, die Wunde korrekt ausheilen zu lassen und die Haut vor unnötiger Reizung und UV-Strahlung zu schützen. Was direkt nach einer Operation erlaubt ist, sollte mit der behandelnden Praxis abgesprochen werden. Wann nach einem Eingriff überhaupt ein Akupunkturtermin sinnvoll ist, erklärt <a href=\"/gesundheitsbibliothek/fragen/akupunktur-nach-operation/\">Akupunktur nach einer Operation</a>.</p>\n<h3>Manuelle Narbenbehandlung</h3>\n<p>Nach abgeschlossener Wundheilung können bestimmte Narben durch Mobilisation und Massage behandelt werden, besonders wenn Haut und darunterliegendes Gewebe wenig verschieblich sind oder bei Bewegung ein deutliches Spannungsgefühl entsteht.</p>\n<h3>Dermatologische und medizinische Verfahren</h3>\n<p>Bei hypertrophen Narben, Keloiden, auffälliger Pigmentierung oder tieferen Narben können dermatologische oder chirurgische Verfahren sinnvoll sein. Welche Methode passt, hängt stark vom Narbentyp ab.</p>\n<p><a href=\"/haut/aknenarben/\">Aknenarben</a> sind wiederum ein eigenes Thema und werden je nach Form anders behandelt als eine Operationsnarbe.</p>\n<h2>Können Akupunktur oder TCM bei Narben eingesetzt werden?</h2>\n<p>In der TCM-Praxis werden Nadeln teilweise im Umfeld von Narben eingesetzt. Auch manuelle Verfahren können bei Spannungsgefühl oder eingeschränkter Gewebebeweglichkeit eine Rolle spielen.</p>\n<p>Wichtig ist dabei eine realistische Erwartung: Eine deutlich verdickte, stark eingezogene oder kosmetisch störende Narbe verschwindet nicht einfach durch Akupunktur.</p>\n<p>Wenn eine Narbe funktionell stört, etwa zieht oder Bewegung unangenehm macht, kann trotzdem geprüft werden, ob eine ergänzende Behandlung sinnvoll ist.</p>\n<div class=\"wa-callout\">\n<div class=\"wa-callout-label\">Wann zuerst medizinisch abklären?</div>\n<p>Eine frische Narbe mit zunehmender Rötung, Wärme, Schwellung, Sekret oder Fieber muss medizinisch beurteilt werden. Auch rasch wachsende, stark wulstige oder sich ungewöhnlich verändernde Narben gehören zunächst ärztlich beziehungsweise dermatologisch abgeklärt.</p>\n</div>\n<h2>Was wir vor einer Behandlung wissen möchten</h2>\n<ul>\n<li>Wo liegt die Narbe?</li>\n<li>Wie alt ist sie?</li>\n<li>Ist die Wunde vollständig verheilt?</li>\n<li>Ist das Hauptproblem Schmerz, Spannung, Beweglichkeit oder Optik?</li>\n<li>Gab es Komplikationen bei der Heilung?</li>\n<li>Wurde die Narbe bereits dermatologisch oder chirurgisch beurteilt?</li>\n</ul>\n<p>Diese Fragen entscheiden stärker über das sinnvolle Vorgehen als die Grösse der Narbe allein.</p>\n",
    "faqs": [
      {
        "q": "Wann darf man eine Narbe massieren?",
        "a": "Erst nach abgeschlossener Wundheilung und ohne Entzündungszeichen. Was direkt nach einer Operation erlaubt ist, sollte mit der behandelnden Praxis abgesprochen werden."
      },
      {
        "q": "Kann man alte Narben noch behandeln?",
        "a": "Auch ältere Narben können behandelt werden, wenn sie ziehen, verhärtet sind oder die Beweglichkeit stören. Was realistisch erreichbar ist, hängt vom Narbentyp ab und wird vorher ehrlich eingeordnet."
      },
      {
        "q": "Kann Akupunktur eine Narbe entfernen?",
        "a": "Nein. Eine deutlich verdickte, eingezogene oder kosmetisch störende Narbe verschwindet nicht durch Akupunktur. Bei funktionellen Beschwerden wie Spannung oder eingeschränkter Gewebebeweglichkeit kann eine ergänzende Behandlung geprüft werden."
      }
    ],
    "related": [
      {
        "href": "/haut/aknenarben/",
        "label": "Aknenarben",
        "cat": "Hautthema"
      },
      {
        "href": "/therapien/tuina/",
        "label": "Tuina Massage",
        "cat": "Therapie"
      },
      {
        "href": "/therapien/akupunktur/",
        "label": "Akupunktur",
        "cat": "Therapie"
      }
    ]
  }
];

// Artikelreihen aus eigenen Dateien anhängen, damit wissen.ts nicht weiter wächst.
export const wissen: Wissen[] = [...wissenBase, ...wissenAkupunkturBei, ...wissenHerbst, ...wissenKraeuter, ...wissenEntscheidungen, ...wissenArtikel24, ...wissenArtikel25, ...wissenTrauma];

export const wissenBySlug = (slug: string): Wissen | undefined => wissen.find((w) => w.slug === slug);
