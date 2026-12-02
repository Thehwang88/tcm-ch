// ── Single source of truth für alle TCM.ch Therapeut:innen. ──
// Profilseiten: /team/<slug>/ (src/pages/team/[slug].astro).
// Teamkarten (Über-uns-Seite + Standortseiten) werden aus DIESEN Daten generiert
// (teamCardHtml unten) - keine hartcodierten Karten in HTML-Dateien.
//
// Neue:r Therapeut:in = neuer Eintrag hier. Fertig.
//
// REGELN:
// - Basis sind die von den Fachpersonen gelieferten Angaben. Nichts ergänzen, nichts raten.
// - Fehlende optionale Felder WEGLASSEN - die Profilseite lässt die Section dann aus. Keine Placeholder.
// - Status strikt trennen: abgeschlossen / in_ausbildung / geplant. `geplant` wird nicht gerendert.
// - Registrierung `beantragt` wird sichtbar als «Antrag läuft» gezeigt, nie wie «anerkannt».
// - Klinischer Hintergrund ≠ TCM-Schwerpunkt. Keine Heil- oder Ergebnisversprechen.
// - standorte[] nur mit Slugs aus src/data/locations.ts (clinics[].id), und nur wenn EINDEUTIG
//   bekannt (z. B. nicht bei zwei Winterthur-Praxen). ortLabel ist das Anzeige-Label.
// - DATENSCHUTZ: Nur Felder für Patient:innen. KEINE ZSR, GLN, Registernummern, Prüfvermerke,
//   E-Mails, Telefonnummern, Adressen, Vertrags-/HR-Daten. Diese leben nur im Hub (hub.tcm.ch).
//   Rendering nur über getPublicTherapistProfile() (Whitelist).

export type Status = 'abgeschlossen' | 'in_ausbildung' | 'geplant';

export interface TherapeutAusbildung {
  titel: string;
  institution?: string;
  jahr?: string;
  status?: Status;
  note?: string;
}

export type TherapeutWeiterbildung = TherapeutAusbildung;

export interface TherapeutErfahrung {
  rolle?: string;
  organisation?: string;
  ort?: string;
  zeitraum?: string;
  beschreibung?: string;
  aufgaben?: string[];
}

export interface TherapeutRegistrierung {
  organisation: string;
  status: 'anerkannt' | 'registriert' | 'beantragt';
  note?: string;
  /** Bestätigter öffentlicher Verifikationslink (exakt übernommen, nie aus dem Namen generiert). */
  profileUrl?: string;
  /** INTERN: Datum der letzten Prüfung. Nicht Teil der Public View. */
  lastVerified?: string;
  /** Fachbereich, falls nicht TCM (z. B. «Physiotherapie»). */
  bereich?: string;
}

export interface Therapeut {
  slug: string;
  name: string;
  /** Anrede-Vorname, falls nicht das erste Wort des Namens (z. B. «Ji Eun»). */
  vorname?: string;
  /** Name für Versicherer/Register, falls abweichend vom öffentlichen Namen. */
  registerName?: string;
  /** Präzise Berufsbezeichnung (Karte + Profil). */
  titel: string;
  untertitel?: string;
  /** Portrait unter /public, URL-encodiert. Fehlt es, rendert ein Initialen-Placeholder. */
  bild?: string;
  ortLabel?: string;
  standorte?: string[];
  /** Max. 2 Fokusthemen für die Karte. */
  cardFocus?: string[];
  kurzbeschreibung?: string;
  /** 3–6 Behandlungsschwerpunkte. */
  schwerpunkte?: string[];
  /** true = Themen sind besondere Interessen, keine formelle Spezialisierung. */
  schwerpunkteAlsInteressen?: boolean;
  /** Gruppierte Themen (optional, statt flacher schwerpunkte-Liste). */
  themenGruppen?: { titel: string; items: string[]; note?: string }[];
  methoden?: string[];
  ausbildung?: TherapeutAusbildung[];
  weiterbildungen?: TherapeutWeiterbildung[];
  weitereQualifikationen?: string[];
  /** Überschrift + Punkte für früheren Berufs-/Klinikhintergrund. */
  klinischerHintergrund?: { titel: string; items: string[] };
  berufserfahrung?: TherapeutErfahrung[];
  registrierungen?: TherapeutRegistrierung[];
  mitgliedschaften?: string[];
  /** Therapiesprachen (Anamnese und Behandlung vollständig möglich). */
  sprachen?: string[];
  /** Zusätzliche Behandlungssprachen oder Alltagskenntnisse, mit Label. */
  weitereSprachen?: { label: string; items: string[] };
  erfahrung?: string;
  bio?: string[];
  bookingUrl?: string;
  seo?: { title?: string; description?: string };
}

/** Bestehender Team-Buchungskanal (identisch mit den bisherigen Teamkarten-CTAs). */
export const TEAM_WHATSAPP = 'https://wa.me/41775236122';

export const bookingHref = (t: Therapeut) => t.bookingUrl ?? TEAM_WHATSAPP;

/**
 * Public View (Whitelist). tcm.ch rendert ausschliesslich diese Felder.
 * Administrative Daten (ZSR, GLN, Registernummern, Prüfvermerke, Kontaktdaten, HR) gehören
 * NICHT in dieses Repo, sondern nur in den authentifizierten Hub (hub.tcm.ch).
 */
export type PublicTherapeut = Pick<Therapeut,
  'slug' | 'name' | 'vorname' | 'registerName' | 'titel' | 'untertitel' | 'bild' | 'ortLabel' | 'standorte' | 'cardFocus' |
  'kurzbeschreibung' | 'schwerpunkte' | 'schwerpunkteAlsInteressen' | 'themenGruppen' | 'methoden' | 'ausbildung' |
  'weiterbildungen' | 'weitereQualifikationen' | 'klinischerHintergrund' | 'berufserfahrung' | 'registrierungen' |
  'mitgliedschaften' | 'sprachen' | 'weitereSprachen' | 'erfahrung' | 'bio' | 'bookingUrl' | 'seo'>;
export const getPublicTherapistProfile = (t: Therapeut): PublicTherapeut => ({
  slug: t.slug, name: t.name, vorname: t.vorname, registerName: t.registerName, titel: t.titel, untertitel: t.untertitel,
  bild: t.bild, ortLabel: t.ortLabel, standorte: t.standorte, cardFocus: t.cardFocus, kurzbeschreibung: t.kurzbeschreibung,
  schwerpunkte: t.schwerpunkte, schwerpunkteAlsInteressen: t.schwerpunkteAlsInteressen, themenGruppen: t.themenGruppen,
  methoden: t.methoden, ausbildung: t.ausbildung, weiterbildungen: t.weiterbildungen, weitereQualifikationen: t.weitereQualifikationen,
  klinischerHintergrund: t.klinischerHintergrund, berufserfahrung: t.berufserfahrung,
  registrierungen: t.registrierungen?.map((r) => ({ organisation: r.organisation, status: r.status, bereich: r.bereich, note: r.note, profileUrl: r.status === 'anerkannt' ? r.profileUrl : undefined })),
  mitgliedschaften: t.mitgliedschaften, sprachen: t.sprachen, weitereSprachen: t.weitereSprachen, erfahrung: t.erfahrung,
  bio: t.bio, bookingUrl: t.bookingUrl, seo: t.seo,
});

/** Öffentlich sichtbare Einträge (geplant wird nie gerendert). */
export const visible = <T extends { status?: Status }>(arr?: T[]) => (arr ?? []).filter((x) => x.status !== 'geplant');

/** Aktive Registrierungen (für Badges). */
export const activeRegs = (t: { registrierungen?: TherapeutRegistrierung[] }) => (t.registrierungen ?? []).filter((r) => r.status !== 'beantragt' && !r.bereich);

export const initials = (name: string) =>
  name.replace(/^Dr\.\s*\w*\.?\s*/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export const therapeuten: Therapeut[] = [
  {
    slug: 'simon-stueve',
    name: 'Simon Stüve Hwang',
    titel: 'Inhaber TCM.ch · TCM in Ausbildung',
    untertitel: 'Administration und Praxisorganisation',
    cardFocus: ['Administration & Praxisorganisation'],
    bild: '/images/img-b0d621bda695.webp',
    ortLabel: 'Zürich',
    // Zürcher Team (Inhabervorgabe 02.11.2026): auf allen drei Zürcher Standortseiten.
    standorte: ['zuerich-bahnhofstrasse', 'zuerich-oerlikon', 'zuerich-hoengg'],
    ausbildung: [{ titel: 'Ausbildung Traditionelle Chinesische Medizin', status: 'in_ausbildung' }],
  },
  {
    slug: 'yuna-stueve',
    name: 'Yuna Stüve',
    titel: 'TCM-Therapeutin in Ausbildung',
    ausbildung: [{ titel: 'Ausbildung Traditionelle Chinesische Medizin', status: 'in_ausbildung' }],
    cardFocus: ['Frauengesundheit'],
    bild: '/images/img-8eef129844b9.webp',
    ortLabel: 'Zürich',
    schwerpunkte: ['Frauengesundheit'],
  },
  {
    slug: 'ken-uehara',
    name: 'Ken Uehara',
    titel: 'TCM-Therapeut',
    untertitel: 'Akupunktur · Moxibustion · Tuina',
    cardFocus: ['Schmerztherapie', 'Migräne & Frauengesundheit'],
    bild: '/images/img-78e38ed076ea.webp',
    ortLabel: 'Winterthur · Kreuzlingen',
    standorte: ['winterthur-muenzgasse', 'kreuzlingen'],
    kurzbeschreibung: 'Sportwissenschaftler und Akupunkteur mit Abschlüssen aus Japan, den USA und der Schweiz. Schwerpunkt Schmerz, Kopfschmerz und Frauengesundheit.',
    schwerpunkte: ['Schmerztherapie', 'Kopfschmerzen und Migräne', 'Gynäkologie', 'Wechseljahresbeschwerden'],
    methoden: ['Akupunktur', 'Moxibustion', 'Tuina'],
    ausbildung: [
      { titel: 'Master in Sportwissenschaften', status: 'abgeschlossen' },
      { titel: 'Studium Traditionelle Chinesische Medizin', status: 'abgeschlossen' },
      { titel: 'Staatliche Lizenz für Akupunktur und Moxibustion', institution: 'Japan', status: 'abgeschlossen' },
      { titel: 'NCCAOM-Zertifizierung Akupunktur', institution: 'USA', status: 'abgeschlossen' },
      { titel: 'OdA AM', institution: 'Schweiz', status: 'abgeschlossen' },
    ],
    weiterbildungen: [
      { titel: 'TCM Analysis of Insomnia' },
      { titel: 'TCM Treatment of Headache' },
      { titel: 'TCM Introduction to the Causes of Infertility' },
      { titel: 'Analysis of Pain in Excess and Deficiency Syndromes' },
      { titel: 'Usage and Contraindication of Moxa' },
      { titel: 'Cupping Risk Prevention and Contraindications' },
      { titel: 'Six-stage Treatment of Allergic Sinusitis and Epigastric Distension' },
      { titel: 'Treatment of Cough Caused by Disorders of Zang-Fu Organs in addition to the Lungs' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/ken.uehara', lastVerified: '2026-09-30' },
      { organisation: 'ASCA', status: 'anerkannt' },
    ],
    sprachen: ['Deutsch', 'Englisch', 'Japanisch'],
    bio: [
      'Ken kommt aus der Sportwissenschaft. Er hat einen Master in dem Fach und bringt dadurch ein genaues Verständnis für Bewegung, Belastung und muskuläre Überlastung mit. Das prägt seinen Blick auf Schmerzpatient:innen: Er fragt nicht nur, wo es weh tut, sondern auch, wann und bei welcher Bewegung.',
      'Akupunktur hat er in mehreren Systemen gelernt und abgeschlossen: mit der staatlichen Lizenz für Akupunktur und Moxibustion in Japan, der NCCAOM-Zertifizierung in den USA und dem Weg über die OdA AM in der Schweiz. Die japanische Tradition merkt man an seinem sorgfältigen Umgang mit Moxibustion.',
      'In seinen Weiterbildungen hat er sich vertieft mit Schlafstörungen, Kopfschmerzen, Schmerzsyndromen und den Grenzen und Kontraindikationen von Moxa und Schröpfen beschäftigt.',
    ],
  },
  {
    slug: 'markus-muschal',
    name: 'Markus Muschal',
    titel: 'Physiotherapeut',
    cardFocus: ['Physiotherapie'],
    bild: '/images/img-babaaaf33d55.webp',
    ortLabel: 'Frauenfeld',
    standorte: ['frauenfeld'],
  },
  {
    slug: 'johann-stueve',
    name: 'Dr. tcm Johann Stüve',
    titel: 'Mentor',
    cardFocus: ['Mentoring im TCM.ch Team'],
    bild: '/images/img-645a5e1b4b7f.webp',
  },
  {
    slug: 'janine-schmieder',
    name: 'Janine Trebes',
    registerName: 'Janine Schmieder',
    titel: 'Dipl. Naturheilpraktikerin TCM',
    untertitel: 'Ernährungswissenschaftlerin BSc',
    cardFocus: ['Frauengesundheit', 'Schmerz & Kiefer'],
    bild: '/images/Janine%20Schmieder.webp',
    ortLabel: 'Designierte Standortleiterin Basel',
    standorte: ['basel'],
    kurzbeschreibung: 'Naturheilpraktikerin TCM mit Studium der Ernährungswissenschaft und praktischer Erfahrung in Vietnam und Deutschland. Schwerpunkte Frauengesundheit, Schmerz und Kiefer.',
    schwerpunkte: ['Frauengesundheit', 'Schmerztherapie', 'Kieferbeschwerden', 'Regulation des Nervensystems', 'Ohrakupunktur'],
    ausbildung: [
      { titel: 'Bachelor of Science Ernährungswissenschaft', institution: 'Universität Hohenheim', status: 'abgeschlossen' },
      { titel: 'Dipl. Naturheilpraktikerin TCM', status: 'abgeschlossen' },
      { titel: 'Medizinische Grundausbildung', institution: 'Basel', status: 'abgeschlossen' },
    ],
    berufserfahrung: [
      { organisation: 'National Hospital of Traditional Medicine', ort: 'Hanoi, Vietnam', beschreibung: 'Praktische Erfahrung' },
      { organisation: 'Dr. med. Christian Grabner, Arzt für Akupunktur', ort: 'Offenburg', beschreibung: 'Praktische Erfahrung' },
      { organisation: 'Immanuel Krankenhaus Berlin, bei Prof. Dr. Andreas Michalsen', ort: 'Berlin', beschreibung: 'Praktische Erfahrung' },
    ],
    weiterbildungen: [
      { titel: 'Faszien- und Schmerztherapie' },
      { titel: 'Frauenheilkunde' },
      { titel: 'Nervensystemregulation' },
      { titel: 'Ohrakupunktur' },
      { titel: 'Kosmetische Akupunktur' },
    ],
    weitereQualifikationen: ['Yogalehrerin: Yin Yoga, Hatha Yoga, Kiefer- und Gesichtsyoga'],
    registrierungen: [{ organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/janine.schmieder', lastVerified: '2026-09-30' }],
    sprachen: ['Deutsch', 'Englisch', 'Französisch'],
    bio: [
      'Janine hat zuerst Ernährungswissenschaft an der Universität Hohenheim studiert. Dieser naturwissenschaftliche Hintergrund zeigt sich in ihrer Arbeit: Sie denkt Beschwerden gerne von Alltag, Ernährung und Belastung her mit, bevor sie behandelt.',
      'Ihre praktische TCM-Erfahrung hat sie an drei sehr unterschiedlichen Orten gesammelt: am National Hospital of Traditional Medicine in Hanoi, in einer ärztlichen Akupunkturpraxis in Offenburg und am Immanuel Krankenhaus in Berlin bei Prof. Dr. Andreas Michalsen.',
      'In der Praxis arbeitet sie vor allem mit Frauengesundheit, Schmerzen und Kieferbeschwerden. Als Yogalehrerin kennt sie auch die Übungsseite und gibt Patient:innen bei Bedarf einfache Übungen für Kiefer und Nacken mit.',
    ],
  },
  {
    slug: 'emanuela-pelican',
    name: 'Emanuela Pelican',
    titel: 'TCM-Therapeutin',
    bild: '/images/Emanuela%20Pelican.webp',
    ortLabel: 'Bottighofen',
    standorte: ['bottighofen'],
    registrierungen: [{ organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/emanuela.pelican/4', lastVerified: '2026-09-30' }],
  },
  {
    slug: 'jiun-lee',
    name: 'Ji Eun Lee Tremmel',
    vorname: 'Ji Eun',
    registerName: 'Ji Eun Lee Tremmel',
    titel: 'Heilpraktikerin TCM',
    untertitel: 'Chiway Akademie · klinische Praktika in Südkorea',
    cardFocus: ['Schmerz & Bewegungsapparat', 'Frauenbeschwerden'],
    bild: '/images/Jiun%20Lee.webp',
    ortLabel: 'Frauenfeld · Winterthur',
    standorte: ['frauenfeld', 'winterthur-muenzgasse'],
    kurzbeschreibung: 'In der Schweiz ausgebildete Heilpraktikerin TCM mit klinischen Praktika in Südkorea und Weiterbildungen in SaAm-, Master-Tung- und Balance-Akupunktur.',
    schwerpunkte: ['Schmerztherapie und Bewegungsapparat', 'Frauenbeschwerden', 'Kopfschmerzen und Migräne', 'Innere Unruhe'],
    ausbildung: [
      { titel: 'Studium Heilpraktikerin TCM', institution: 'Chiway Akademie', jahr: '2019–2023', status: 'abgeschlossen' },
      { titel: 'Schulmedizinische Grundlagen, 700 Stunden', institution: 'Biomedica Glattbrugg', jahr: '2019–2022', status: 'abgeschlossen' },
    ],
    berufserfahrung: [
      { rolle: 'Praktikum', organisation: 'College of Korean Medicine', ort: 'Busan, Südkorea', zeitraum: '2023' },
      { rolle: 'Praktikum', organisation: 'Bei Dr. Jung Hwan Lee, Präsident der Society of SaAm Acupuncture', zeitraum: '2026' },
    ],
    weiterbildungen: [
      { titel: 'Shiatsu Samurai-Programm für kleine Kinder', jahr: '2022' },
      { titel: 'Master Tung Akupunktur bei Wirbelsäulenbeschwerden', jahr: '2023' },
      { titel: 'Westliche Kräuter nach TCM', jahr: '2024' },
      { titel: 'SaAm Mind Akupunktur', institution: 'Dr. Jung Hwan Lee', jahr: '2024' },
      { titel: 'Balance-Akupunktur nach Dr. Tan, Teil 1', jahr: '2024' },
      { titel: 'Balance-Akupunktur nach Dr. Tan, Teil 2', jahr: '2024' },
      { titel: 'Yamamoto Neue Schädelakupunktur (YNSA)', jahr: '2025' },
      { titel: 'Manuelle Therapie', jahr: '2025' },
      { titel: 'Mykotherapie', jahr: '2025' },
      { titel: 'Mind Acupuncture', institution: 'Dr. Jung Hwan Lee', jahr: '2025' },
      { titel: "Master Tung's Akupunktur", jahr: '2026' },
      { titel: 'Kosmetische Behandlungen mit Akupunktur und TCM', jahr: '2026' },
      { titel: 'NADA-Ohrakupunktur', jahr: '2026' },
      { titel: 'Laserakupunktur', jahr: '2026' },
      { titel: 'Fasziale Akupunktur', jahr: '11/2026–04/2027', status: 'geplant' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/ji.eun.lee.tremmel', lastVerified: '2026-09-30' },
      { organisation: 'ASCA', status: 'anerkannt' },
      { organisation: 'EGK', status: 'anerkannt' },
    ],
    mitgliedschaften: ['TCM Fachverband Schweiz'],
    bio: [
      'Ji Eun hat ihre TCM-Ausbildung an der Chiway Akademie abgeschlossen und parallel 700 Stunden schulmedizinische Grundlagen an der Biomedica absolviert.',
      'Ihre klinische Erfahrung hat sie bewusst in Südkorea vertieft: 2023 im Praktikum am College of Korean Medicine in Busan und 2026 bei Dr. Jung Hwan Lee, dem Präsidenten der Society of SaAm Acupuncture. Von dort stammt ihr Interesse an SaAm- und Mind-Akupunktur.',
      'In der Praxis kombiniert sie diese Systeme mit Master-Tung- und Balance-Akupunktur, vor allem bei Schmerzen am Bewegungsapparat, Kopfschmerzen und Frauenbeschwerden.',
    ],
  },
  {
    slug: 'michele-seiler',
    name: 'Michele Seiler',
    titel: 'TCM-Therapeutin & Shiatsu-Therapeutin',
    untertitel: 'Dipl. Akupunkteurin TCM-FVS · Zertifikat OdA AM',
    cardFocus: ['Frauengesundheit', 'Shiatsu & Akupunktur'],
    bild: '/images/Michele%20Seiler.webp',
    ortLabel: 'Frauenfeld',
    standorte: ['frauenfeld'],
    erfahrung: '10 Jahre Erfahrung',
    kurzbeschreibung: 'Therapeutin für Chinesische Medizin und Shiatsu mit zehn Jahren Erfahrung. Schwerpunkt Frauengesundheit, Kinderwunsch und die Zeit rund um die Geburt.',
    schwerpunkte: ['Frauengesundheit', 'Kinderwunsch', 'Begleitung rund um Geburt und Wochenbett', 'Shiatsu und Akupressur bei Babys und Neugeborenen'],
    methoden: ['Akupunktur', 'Tuina', 'Shiatsu', 'Diätetik', 'Phytotherapie mit westlichen Kräutern'],
    ausbildung: [
      { titel: 'Vierjähriges Studium Chinesische Medizin und Shiatsu', institution: 'HPS Luzern', status: 'abgeschlossen' },
      { titel: 'Dipl. Akupunkteurin TCM-FVS', status: 'abgeschlossen' },
      { titel: 'Zertifikat OdA AM, Fachrichtung TCM Akupunktur / Tuina', status: 'abgeschlossen' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/michele.seiler', lastVerified: '2026-09-30' },
      { organisation: 'ASCA', status: 'anerkannt' },
    ],
    mitgliedschaften: ['TCM Fachverband Schweiz'],
    sprachen: ['Deutsch'],
    bio: [
      'Michele hat an der HPS Luzern vier Jahre Chinesische Medizin und Shiatsu studiert. Seither verbindet sie die Nadel mit der Hand: Akupunktur und Tuina auf der einen, Shiatsu und Akupressur auf der anderen Seite.',
      'In zehn Jahren Praxis hat sie sich auf Frauengesundheit konzentriert, besonders auf Kinderwunsch und die Zeit rund um Geburt und Wochenbett. Dazu gehört auch die sanfte Behandlung von Babys und Neugeborenen mit Shiatsu und Akupressur.',
      'Die Behandlung in der Schwangerschaft ergänzt die Betreuung durch Hebamme und Ärztin, sie ersetzt sie nicht.',
    ],
  },
  {
    slug: 'leon-brandon-mueller',
    name: 'Leon Brandon Müller',
    titel: 'TCM-Therapeut',
    bild: '/images/Leon%20Brandon%20M%C3%BCller.webp',
    registrierungen: [{ organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/leon.brandon.muller', lastVerified: '2026-09-30' }],
  },
  {
    slug: 'corinna-reinhart',
    name: 'Corinna Reinhart',
    titel: 'Naturheilpraktikerin TCM · Zertifikat OdA AM',
    untertitel: 'Fachrichtung TCM, Schwerpunkt Akupunktur / Tuina',
    cardFocus: ['Akupunktur & Tuina', 'Klinischer Hintergrund Onkologie'],
    bild: '/images/Corinna%20Reinhart.webp',
    ortLabel: 'St. Gallen',
    standorte: ['st-gallen'],
    kurzbeschreibung: 'Pflegefachfrau HF mit Erfahrung in Onkologie, Nephrologie und Neurochirurgie, heute Naturheilpraktikerin TCM mit Schwerpunkt Akupunktur und Tuina.',
    methoden: ['Akupunktur', 'Elektroakupunktur', 'Laserakupunktur, unter anderem für Kinder und Menschen mit Nadelphobie', 'Akupressur', 'Tuina', 'Schröpfen', 'Ernährungstherapie', 'Energetische Arbeit'],
    ausbildung: [
      { titel: 'Zertifikat OdA AM, Fachrichtung TCM Akupunktur / Tuina', status: 'abgeschlossen' },
      { titel: 'Pflegefachfrau HF', status: 'abgeschlossen' },
    ],
    klinischerHintergrund: { titel: 'Klinischer Hintergrund aus der Pflege', items: ['Onkologie', 'Nephrologie', 'Neurochirurgie'] },
    weiterbildungen: [
      { titel: 'Laserakupunktur', status: 'abgeschlossen' },
      { titel: 'Elektrotherapie', status: 'abgeschlossen' },
      { titel: 'Akupressur', status: 'abgeschlossen' },
      { titel: 'Psychosomatik', status: 'in_ausbildung' },
      { titel: 'Diverse Weiterbildungen in energetischer Arbeit', status: 'abgeschlossen' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/corinna.reinhart', lastVerified: '2026-09-30' },
      { organisation: 'ASCA', status: 'anerkannt' },
      { organisation: 'Visana', status: 'anerkannt' },
      { organisation: 'SNE', status: 'anerkannt' },
    ],
    bio: [
      'Corinna ist diplomierte Pflegefachfrau HF. Bevor sie zur TCM kam, hat sie in der Onkologie, der Nephrologie und der Neurochirurgie gearbeitet. Sie kennt Spitalabläufe, schwere Krankheitsverläufe und die Fragen, die Patient:innen neben der Behandlung beschäftigen.',
      'Diese Erfahrung bringt sie in ihre TCM-Arbeit mit: Sie weiss, wann eine Beschwerde ärztlich abgeklärt gehören muss, und sie stimmt ihre Behandlung auf eine laufende schulmedizinische Therapie ab, statt sie zu ersetzen.',
      'Neben Akupunktur und Tuina arbeitet sie mit Laserakupunktur. Das ist eine Möglichkeit für Kinder und für Menschen, die Nadeln nicht vertragen.',
    ],
  },
  {
    slug: 'natalia-goc',
    name: 'Natalia Goc',
    titel: 'Naturheilpraktikerin TCM & Physiotherapeutin',
    untertitel: 'Akupunktur · Tuina · Chinesische Arzneitherapie · Shiatsu',
    cardFocus: ['Orthopädie & Neurologie', 'Physiotherapie & TCM'],
    bild: '/images/Natalia-Goc.webp',
    ortLabel: 'Winterthur',
    standorte: ['winterthur-muenzgasse', 'zuerich-bahnhofstrasse', 'zuerich-oerlikon', 'zuerich-hoengg'],
    kurzbeschreibung: 'Physiotherapeutin BSc und Naturheilpraktikerin für Akupunktur, Tuina und Chinesische Arzneitherapie. Über zehn Jahre Weiterbildung in klassischer chinesischer Medizin.',
    schwerpunkte: ['Orthopädie', 'Neurologie', 'Dermatologie', 'Gynäkologie'],
    methoden: ['Akupunktur', 'Tuina', 'Chinesische Arzneitherapie', 'Shiatsu'],
    ausbildung: [
      { titel: 'Naturheilpraktikerin Chinesische Medizin Arzneimitteltherapie', jahr: '2026', status: 'abgeschlossen' },
      { titel: 'Naturheilpraktikerin Akupunktur / Tuina', jahr: '2025', status: 'abgeschlossen' },
      { titel: 'Shiatsu-Therapeutin, Diplom', institution: 'European Shiatsu School UK', jahr: '2015', status: 'abgeschlossen', note: '500 Ausbildungsstunden, davon 130 praktische Stunden' },
      { titel: 'BSc Physiotherapie', jahr: '2014', status: 'abgeschlossen' },
      { titel: 'Klassische Massage / medizinische Masseurin', institution: 'Polen', jahr: '2011', status: 'abgeschlossen' },
      { titel: 'MSc Precision Neurorehabilitation', institution: 'LLUI', jahr: 'seit September 2026', status: 'in_ausbildung' },
      { titel: 'BSc Psychology', institution: 'University of London', jahr: 'seit 2025', status: 'in_ausbildung' },
      { titel: 'MSc Traditional Chinese Medicine and Culture', institution: 'University of Malta', jahr: 'ab Oktober 2026', status: 'geplant' },
    ],
    weiterbildungen: [
      { titel: 'Laserakupunktur', institution: 'Chiway', jahr: '2026' },
      { titel: 'Unlocking the Mysteries of Chinese Medicine: Journey into the 3 Spirits and 7 Souls', jahr: '2024' },
      { titel: 'Infertility and its Treatment in Chinese Medicine', jahr: '2024' },
      { titel: 'Joints as Gateways to the Constitution', jahr: '2024' },
      { titel: 'Vascular Integrity & Its Role in Health', jahr: '2023' },
      { titel: 'The Philosophical Influences on Early Acupuncture and their Significant Applications', jahr: '2023' },
      { titel: 'ASA TCM Kongress Solothurn', jahr: '2023' },
      { titel: 'Major Sinews & Their Significance', jahr: '2023' },
      { titel: 'Role of the Cutaneous Regions', jahr: '2023' },
      { titel: 'Bridging the Dan Tians for Alchemy', jahr: '2023' },
      { titel: 'Activating Upper Dan Tian for Fine Tuning', jahr: '2023' },
      { titel: 'Managing the Fire & Water, Middle Dan Tian', jahr: '2023' },
      { titel: 'Setting Up the Cauldron & Lower Dan Tian', jahr: '2023' },
      { titel: 'Western Laboratory Bloodwork', jahr: '2022' },
      { titel: 'Dao Yin Sinew Releases', jahr: '2022' },
      { titel: 'Treatment of Shen Disturbances: Insomnia & Depression', jahr: '2022' },
      { titel: 'Significance of the Ji-Spine in Chinese Medicine', jahr: '2022' },
      { titel: 'Harmony and Peace in Troubled Times: Role of the Eight Extraordinary Vessels', jahr: '2022' },
      { titel: 'Treating the Elderly', jahr: '2022' },
      { titel: 'TCM Treatment of Long Covid', jahr: '2022' },
      { titel: 'Dietary Plan for Deficiency of Blood & Yin', jahr: '2022' },
      { titel: 'Dietary Plan for Deficiency of Qi & Yang', jahr: '2022' },
      { titel: 'Dietary Plan for Blood & Phlegm Issues', jahr: '2022' },
      { titel: 'Dietary Plan for Internal Heat and its Complications', jahr: '2022' },
      { titel: 'Dietary Plan for Acute Conditions and Their Terrains', jahr: '2022' },
      { titel: 'Daoist Wellness & Sexology', jahr: '2022' },
      { titel: 'Point Energetics: The Mu-Collection and Gui-Ghost Points of Acupuncture', jahr: '2022' },
      { titel: 'Zhuang Zi, Outer Chapters', jahr: '2021' },
      { titel: 'Classical Chinese Herbal Medicine IV', jahr: '2021' },
      { titel: 'Communication with Plants', jahr: '2021' },
      { titel: 'Sun Si Miao: His Herbal Contribution to Chinese Medicine', jahr: '2021' },
      { titel: 'Calligraphy as Cultivation with Jeffrey Yuen', jahr: '2021' },
      { titel: 'Patient Treatment Day', jahr: '2021' },
      { titel: 'Plants and their Morphology', jahr: '2021' },
      { titel: 'Classical Chinese Herbal Medicine III', jahr: '2021' },
      { titel: 'Curious Organs: A Cardio-Neuro Perspective', jahr: '2021' },
      { titel: 'Plants and their Habitat', jahr: '2021' },
      { titel: 'Zhuang Zi & Healing', jahr: '2021' },
      { titel: 'Classical Chinese Herbal Medicine II', jahr: '2021' },
      { titel: 'Classical Chinese Herbal Medicine I', jahr: '2021' },
      { titel: 'Triple Burner: Its Metabolism & Vital Substances', jahr: '2021' },
      { titel: 'Stones: A Journey Through Life', jahr: '2021' },
      { titel: 'Shamanic Origins of Classical Chinese Medicine: Manipulating the External Terrain', jahr: '2020' },
      { titel: 'Spirits of the Channels and Their Points', jahr: '2020' },
      { titel: 'A Journey Through Death and Dying', jahr: '2020' },
      { titel: 'NCALB Needling Technique', jahr: '2020' },
      { titel: 'Treating Epidemics with Classical Chinese Medicine', jahr: '2020' },
      { titel: 'Heart & Pericardium Journey Through the 9 Palaces', jahr: '2020' },
      { titel: 'Essential Oils: Pharmacopeia Update based on the Experience of Jeffrey Yuen', jahr: '2020' },
      { titel: 'Divergent Channels in the Treatment of Acute Infectious Diseases', jahr: '2020' },
      { titel: 'Shamanic Origins of Classical Chinese Medicine: Manipulating the Internal Terrain', institution: 'Los Angeles', jahr: '2020' },
      { titel: 'Influence of Shamanism into Chinese Medicine', institution: 'New Jersey', jahr: '2020' },
      { titel: 'Ge Hong and the Influence of Alchemy in Chinese Medicine', institution: 'Dublin', jahr: '2019' },
      { titel: 'Veranstalterin International Seminar: The Curious Organs and Classical Chinese Medicine', institution: 'Krakau', jahr: '2019' },
      { titel: 'Veranstalterin International Seminar: Chronic and Autoimmune Disease in Classical Chinese Medicine', institution: 'Warschau', jahr: '2018' },
      { titel: 'An Introduction to Stone Medicine', jahr: '2018' },
      { titel: 'Essential Oils for Respiratory Wellness', jahr: '2018' },
      { titel: 'The Kidney and San Jiao Channels of Classical Chinese Medicine', institution: 'Dublin', jahr: '2017' },
      { titel: 'The Heart and Small Intestine Channels of Classical Chinese Medicine', institution: 'Dublin', jahr: '2016' },
      { titel: 'Qigong and Meditation', institution: 'Riga', jahr: '2015' },
      { titel: 'Essence of Healing. Seasonal Harmony through Diet, Lifestyle and Meditation. Daoism and its Role in Chinese Medicine', institution: 'Riga', jahr: '2015' },
      { titel: 'The Lung and Large Intestine Channels of Classical Chinese Medicine', institution: 'Dr. Jeffrey Yuen, Dublin', jahr: '2015' },
      { titel: 'Shamanic Roots of Chinese Medicine / Channel Systems in Acupuncture', institution: 'Chiway', jahr: '30.10.–01.11.2026', status: 'geplant' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/natalia.goc', lastVerified: '2026-09-30' },
      { organisation: 'ASCA', status: 'anerkannt' },
      { organisation: 'EGK', status: 'anerkannt' },
      { organisation: 'Kanton Zürich', status: 'anerkannt', note: 'Berufsausübungsbewilligung', bereich: 'Physiotherapie' },
      { organisation: 'Kanton Thurgau', status: 'anerkannt', note: 'Berufsausübungsbewilligung', bereich: 'Physiotherapie' },
      { organisation: 'Kanton St. Gallen', status: 'anerkannt', note: 'Berufsausübungsbewilligung', bereich: 'Physiotherapie' },
    ],
    mitgliedschaften: [
      'TCM Fachverband Schweiz (A-Mitglied für Akupunktur, Tuina und Arzneimittel)',
      'Physioswiss',
      'Polish Chamber of Physiotherapists',
      'The British Psychological Society (Student Member)',
    ],
    sprachen: ['Deutsch', 'Schweizerdeutsch', 'Englisch', 'Polnisch', 'Slowakisch'],
    weitereSprachen: { label: 'Basiskenntnisse', items: ['Italienisch'] },
    bio: [
      'Natalia ist Physiotherapeutin BSc und in drei Kantonen zur Berufsausübung als Physiotherapeutin bewilligt. Den Körper kennt sie deshalb zuerst von der Funktion her: Gelenke, Muskeln, Nerven, Bewegung.',
      'Seit über zehn Jahren bildet sie sich in klassischer chinesischer Medizin weiter, einen grossen Teil davon bei Jeffrey Yuen. 2025 hat sie als Naturheilpraktikerin für Akupunktur und Tuina abgeschlossen, 2026 für Chinesische Arzneitherapie. Dazu kommt eine Shiatsu-Ausbildung an der European Shiatsu School in Grossbritannien.',
      'In der Praxis verbindet sie beide Welten, vor allem bei orthopädischen und neurologischen Beschwerden. Aktuell studiert sie berufsbegleitend Precision Neurorehabilitation (MSc) und Psychologie (BSc).',
    ],
  },
  {
    slug: 'seongsu-kim',
    name: 'Seongsu Kim',
    titel: 'Fachkraft für Koreanische Medizin & TCM',
    untertitel: 'Akupunktur · Tuina · Arzneitherapie',
    cardFocus: ['Schmerz & Bewegungsapparat', '17+ Jahre klinische Erfahrung'],
    bild: '/images/Seongsu-Kim.png',
    ortLabel: 'Frauenfeld',
    standorte: ['frauenfeld'],
    erfahrung: "17+ Jahre klinische Erfahrung und Praxisleitung · über 13'000 Patientinnen und Patienten behandelt",
    kurzbeschreibung: 'Bachelor of Korean Medicine mit über 17 Jahren klinischer Erfahrung, davon fast 17 Jahre als Leiter und Inhaber einer eigenen Klinik in Südkorea.',
    schwerpunkte: ['Beschwerden des Bewegungsapparates', 'Schmerztherapie', 'Gastroenterologie', 'Rehabilitation', 'Neuropsychiatrie', 'Gynäkologie'],
    methoden: ['Akupunktur', 'Tuina-Manualtherapie', 'Chinesische und Koreanische Arzneitherapie', 'Moxibustion'],
    ausbildung: [
      { titel: 'Bachelor of Korean Medicine', institution: 'Woosuk University, Jeonju, Südkorea', jahr: '03/2001–02/2007', status: 'abgeschlossen' },
      { titel: 'Zertifikat OdA AM, Bescheinigung der Gleichwertigkeit', jahr: '09.12.2025', status: 'abgeschlossen', note: 'Modulabschlüsse M1–M6 / TCM. Schwerpunkte Akupunktur / Tuina und Chinesische Arzneitherapie' },
    ],
    berufserfahrung: [
      { rolle: 'Praxisleiter und Inhaber', organisation: 'Hanmaum Clinic', ort: 'Gyeonggi-do, Südkorea', zeitraum: '10/2008–07/2025',
        aufgaben: ['Eigenverantwortliche Praxisleitung', 'Qualitätsmanagement', 'Personalführung', 'Finanzführung', 'Behandlung mit Akupunktur, Kräutertherapie, Tuina und Moxibustion'] },
      { rolle: 'Stellvertretender Direktor', organisation: 'Jeheung Clinic', ort: 'Seoul, Südkorea', zeitraum: '01/2008–08/2008', beschreibung: 'Klinische Diagnostik und Therapieplanung' },
    ],
    registrierungen: [{ organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/seongsu.kim', lastVerified: '2026-09-30' }],
    bio: [
      'Seongsu hat an der Woosuk University in Jeonju Koreanische Medizin studiert. Danach hat er fast 17 Jahre lang seine eigene Klinik in Südkorea geführt, als Praxisleiter und Inhaber. In dieser Zeit hat er über 13\'000 Patientinnen und Patienten behandelt.',
      'Er bringt damit nicht nur klinische Routine mit, sondern auch die Erfahrung, eine Praxis mit Team, Qualitätsmanagement und Finanzen zu verantworten.',
      'In der Schweiz hat er seinen Abschluss über die OdA AM prüfen lassen: Seit Dezember 2025 hat er das Zertifikat OdA AM mit Bescheinigung der Gleichwertigkeit für Akupunktur / Tuina und Chinesische Arzneitherapie. Sein Schwerpunkt liegt bei Schmerzen und Beschwerden des Bewegungsapparates.',
    ],
  },
  {
    slug: 'brenda-oviedo',
    name: 'Brenda Oviedo',
    titel: 'Dipl. Akupressur-Therapeutin',
    untertitel: 'Branchenzertifikat · in Ausbildung zur Naturheilpraktikerin TCM',
    cardFocus: ['Akupressur', 'Kopf, Kiefer & Nacken'],
    bild: '/images/Brenda-new.png',
    ortLabel: 'Winterthur',
    standorte: ['winterthur-muenzgasse', 'zuerich-bahnhofstrasse', 'zuerich-oerlikon', 'zuerich-hoengg'],
    kurzbeschreibung: 'Akupressur-Therapeutin mit Branchenzertifikat und Fokus auf Kopf, Kiefer, Nacken und Stress. Aktuell in Ausbildung zur Naturheilpraktikerin TCM.',
    schwerpunkte: ['Kopf- und Nackenbeschwerden', 'Kopfschmerzen', 'Kiefer- und Gesichtsverspannungen', 'Muskuläre Verspannungen', 'Stress und innere Unruhe', 'Menstruations- und Frauenbeschwerden'],
    methoden: ['Akupressur-Massage', 'Schröpfen', 'Gua Sha', 'Moxibustion'],
    ausbildung: [
      { titel: 'Dipl. Akupressur-Therapeutin, Branchenzertifikat', status: 'abgeschlossen' },
      { titel: 'Zertifikat Westliche Arzneimittel', status: 'abgeschlossen' },
      { titel: 'Naturheilpraktikerin TCM', status: 'in_ausbildung' },
    ],
    berufserfahrung: [
      { rolle: 'Therapeutisch tätig', zeitraum: 'seit 2024' },
      { rolle: 'Akupressur-Therapeutin', organisation: 'TCM.ch / Praxis Hwang', ort: 'Winterthur', zeitraum: 'seit Mai 2026' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/brenda.oviedo.diaz', lastVerified: '2026-09-30' },
      { organisation: 'ASCA', status: 'anerkannt' },
      { organisation: 'SNE', status: 'anerkannt' },
    ],
    sprachen: ['Deutsch', 'Schweizerdeutsch', 'Englisch'],
    bio: [
      'Brenda arbeitet mit den Händen. Als diplomierte Akupressur-Therapeutin mit Branchenzertifikat behandelt sie vor allem muskuläre Verspannungen und Beschwerden im Bereich Kopf, Gesicht, Kiefer und Nacken.',
      'Viele ihrer Patient:innen kommen mit Kopfschmerzen, einem verspannten Kiefer oder dem Gefühl, nicht mehr abschalten zu können. Neben der Akupressur-Massage setzt sie dafür Schröpfen, Gua Sha und Moxibustion ein.',
      'Seit 2024 ist sie therapeutisch tätig, seit Mai 2026 bei TCM.ch in Winterthur. Parallel absolviert sie die Ausbildung zur Naturheilpraktikerin TCM.',
    ],
  },
  {
    slug: 'astrid-lenggenhager',
    name: 'Astrid Lenggenhager',
    titel: 'Naturheilpraktikerin TCM · Zertifikat OdA AM',
    untertitel: 'Akupunktur / Tuina',
    cardFocus: ['Akupunktur & Tuina', 'Klinischer Hintergrund Onkologie'],
    ortLabel: 'St. Gallen',
    standorte: ['st-gallen'],
    kurzbeschreibung: 'Naturheilpraktikerin TCM mit langjähriger klinischer Erfahrung in der Onkologie und einem CAS in Psychoonkologie.',
    methoden: ['Akupunktur', 'Tuina'],
    ausbildung: [
      { titel: 'Studium TCM Akupunktur und Tuina', institution: 'Biomedica Zürich', status: 'abgeschlossen' },
      { titel: 'Zertifikat OdA AM, Fachrichtung TCM Akupunktur / Tuina', status: 'abgeschlossen' },
      { titel: 'Zertifikat Akupressur', status: 'abgeschlossen' },
      { titel: 'CAS Psychoonkologie', status: 'abgeschlossen' },
      { titel: 'Zertifikat Psychosomatische Prozessbegleitung & Coaching', institution: 'Biomedica', jahr: 'voraussichtlicher Abschluss 2028', status: 'in_ausbildung' },
      { titel: 'Dipl. Energetiker & medizinisches Qi Gong Practitioner', jahr: 'Start November 2026', status: 'geplant' },
    ],
    klinischerHintergrund: { titel: 'Klinischer Hintergrund in der Onkologie', items: ['Langjährige Tätigkeit in der onkologischen Pflege', 'In den letzten sieben Jahren besonderer Schwerpunkt Brustkrebs', 'Weiterbildung in Psychoonkologie (CAS)'] },
    registrierungen: [{ organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/astrid.lenggenhager', lastVerified: '2026-09-30' }],
    mitgliedschaften: ['TCM Fachverband Schweiz', 'Onkologiepflege Schweiz'],
    sprachen: ['Deutsch', 'Englisch', 'Italienisch'],
    weitereSprachen: { label: 'Gute Alltagskenntnisse', items: ['Französisch'] },
    bio: [
      'Astrid hat viele Jahre in der onkologischen Pflege gearbeitet, in den letzten sieben Jahren mit besonderem Schwerpunkt auf Brustkrebs. Mit einem CAS in Psychoonkologie hat sie sich zusätzlich mit der seelischen Belastung einer Krebserkrankung auseinandergesetzt.',
      'Aus dieser Arbeit heraus hat sie TCM Akupunktur und Tuina an der Biomedica Zürich studiert und das Zertifikat OdA AM abgeschlossen.',
      'Wer bei ihr in Behandlung ist, trifft auf jemanden, der onkologische Therapien, ihre Nebenwirkungen und die Abläufe im Spital aus nächster Nähe kennt. TCM ergänzt dabei die ärztliche Behandlung, sie ersetzt sie nicht.',
    ],
  },
  {
    slug: 'desiree-letter',
    name: 'Désirée Letter',
    titel: 'Dipl. Naturheilpraktikerin TCM',
    untertitel: 'Akupunktur / Tuina · Zertifikat OdA AM',
    cardFocus: ['Psycho-emotionale Beschwerden', 'Frauengesundheit & Schmerzen'],
    bild: '/images/Desiree-Letter.webp',
    ortLabel: 'Winterthur',
    standorte: ['winterthur-muenzgasse'],
    kurzbeschreibung: 'Naturheilpraktikerin TCM mit einem Bachelor in Sozialer Arbeit und mehrjähriger Erfahrung in Suchttherapie und Sozialpsychiatrie.',
    schwerpunkteAlsInteressen: true,
    themenGruppen: [
      { titel: 'Psycho-emotionale Beschwerden', items: ['Stress', 'Schlafprobleme', 'Ängste', 'Depressive Symptomatik', 'Burnout', 'Begleitende Behandlung bei Trauma und Sucht'],
        note: 'Begleitend zu ärztlicher, psychiatrischer oder psychotherapeutischer Behandlung, nicht als Ersatz.' },
      { titel: 'Frauengesundheit', items: ['Zyklusbeschwerden', 'Dysmenorrhoe', 'Amenorrhoe', 'Endometriose', 'Wechseljahresbeschwerden'] },
      { titel: 'Schmerzen', items: ['Knie', 'Schulter', 'Hüfte', 'Rücken', 'Nacken', 'Fersensporn', 'Karpaltunnelsyndrom', 'Epicondylitis', 'Rhizarthrose'] },
    ],
    methoden: ['Akupunktur', 'Tuina'],
    ausbildung: [
      { titel: 'Dipl. Naturheilpraktikerin TCM, Akupunktur / Tuina', status: 'abgeschlossen' },
      { titel: 'Zertifikat OdA AM, Fachrichtung TCM Akupunktur / Tuina', status: 'abgeschlossen' },
      { titel: 'Bachelor of Arts in Sozialer Arbeit', institution: 'FHNW', status: 'abgeschlossen' },
    ],
    klinischerHintergrund: { titel: 'Beruflicher Hintergrund in der Sozialen Arbeit', items: ['Mehrjährige Tätigkeit in der Suchttherapie', 'Mehrjährige Tätigkeit in der Sozialpsychiatrie'] },
    weiterbildungen: [
      { titel: 'Balance Akupunktur nach Dr. Tan, Teil 1 & 2' },
      { titel: 'Mind Acupuncture', institution: 'Dr. Junghwan Lee' },
      { titel: 'Ohrakupunktur nach NADA-Protokoll', institution: 'NADA Schweiz' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt', profileUrl: 'https://emr.ch/de/therapeut/desiree.letter/2', lastVerified: '2026-09-30' },
      { organisation: 'Visana', status: 'anerkannt' },
    ],
    sprachen: ['Schweizerdeutsch', 'Deutsch'],
    weitereSprachen: { label: 'Behandlung zusätzlich möglich auf', items: ['Englisch', 'Französisch', 'Spanisch'] },
    bio: [
      'Désirée hat Soziale Arbeit an der FHNW studiert und danach mehrere Jahre in der Suchttherapie und der Sozialpsychiatrie gearbeitet. Sie kennt Menschen in schwierigen Lebensphasen und weiss, wie wichtig ein ruhiger, verlässlicher Rahmen für eine Behandlung ist.',
      'Heute arbeitet sie als Naturheilpraktikerin TCM mit Akupunktur und Tuina. Ein besonderes Interesse hat sie für psycho-emotionale Beschwerden wie Stress, Schlafprobleme und Ängste. Bei Trauma, Depression und Sucht behandelt sie begleitend zu einer ärztlichen oder psychotherapeutischen Betreuung.',
      'Daneben behandelt sie Frauenbeschwerden und Schmerzen an Gelenken und Wirbelsäule. Weitergebildet hat sie sich unter anderem in der Ohrakupunktur nach dem NADA-Protokoll, das aus der Suchtarbeit stammt.',
    ],
  },
  {
    slug: 'jaime-aranguren-bardesi',
    name: 'Jaime Aranguren Bardesi',
    titel: 'TCM-Therapeut',
    untertitel: 'Akupunktur & Tuina · Zertifikat OdA AM',
    cardFocus: ['Bewegungsapparat & Atemwege', 'Stress & Schlaf'],
    bild: '/images/Jaime-Aranguren-Bardesi.webp',
    ortLabel: 'Bern',
    standorte: ['bern'],
    kurzbeschreibung: 'TCM-Therapeut mit Zertifikat OdA AM und Praxiserfahrung in Berlin und Bern. Schwerpunkte Bewegungsapparat, Atembeschwerden, Stress und Schlafstörungen; Behandlung auf Deutsch, Englisch und Spanisch.',
    schwerpunkte: ['Beschwerden des Bewegungsapparates', 'Atembeschwerden', 'Stress', 'Schlafstörungen'],
    methoden: ['Akupunktur', 'Elektroakupunktur', 'Tuina-Massage', 'Schröpfen', 'Moxibustion', 'Gua Sha'],
    ausbildung: [
      { titel: 'Zertifikat OdA AM', jahr: '2026', status: 'abgeschlossen' },
      { titel: 'Weiterbildung TCM-Akupunktur und Tuina', institution: 'Biomedica Zürich', jahr: '2025–2026', status: 'abgeschlossen' },
      { titel: 'TCM-Ausbildung', institution: 'Heilpraktiker Schule in Selbstverwaltung, Berlin', jahr: '2019–2022', status: 'abgeschlossen' },
      { titel: 'Bachelor Übersetzer und Dolmetscher', institution: 'Universidad Autónoma de Madrid', jahr: '2009–2013', status: 'abgeschlossen' },
    ],
    weiterbildungen: [
      { titel: 'Advanced Acupuncture bei Jeffrey Yuen', jahr: '2026' },
    ],
    weitereQualifikationen: ['Berufsausübungsbewilligung Kanton Bern'],
    berufserfahrung: [
      { rolle: 'Selbstständiger Akupunkteur', organisation: 'Nakama Akupunktur', ort: 'Bern', zeitraum: '2023–2025' },
      { rolle: 'TCM-Therapeut', organisation: 'Berlinakupunktur', ort: 'Berlin', zeitraum: '2022–2023' },
      { rolle: 'Lehrpraxis / Ambulatorium TCM', ort: 'Berlin', zeitraum: '2021–2022' },
    ],
    registrierungen: [
      { organisation: 'EMR', status: 'anerkannt' },
      { organisation: 'ASCA', status: 'anerkannt' },
      { organisation: 'EGK', status: 'anerkannt' },
      { organisation: 'Visana', status: 'anerkannt' },
    ],
    mitgliedschaften: ['TCM Fachverband Schweiz'],
    sprachen: ['Deutsch', 'Englisch', 'Spanisch'],
    bio: [
      'Jaime Aranguren Bardesi ist ausgebildeter TCM-Therapeut mit Zertifikat OdA AM und praktischer Erfahrung in Berlin und Bern. Seine Behandlungen verbinden traditionelle chinesische Medizin mit einem individuellen, ganzheitlichen Therapieansatz.',
      'Seine besonderen Schwerpunkte liegen bei Beschwerden des Bewegungsapparates, Atembeschwerden, Stress und Schlafstörungen. Dank seines sprachlichen und interkulturellen Hintergrunds betreut er Patientinnen und Patienten auf Deutsch, Englisch und Spanisch.',
    ],
    // Bestehender Team-Buchungskanal (WhatsApp), mit Standort Bern vorbelegt.
    bookingUrl: 'https://wa.me/41775236122?text=' + encodeURIComponent('Hallo, ich möchte einen Termin bei Jaime Aranguren Bardesi in Bern anfragen.'),
    seo: {
      title: 'Jaime Aranguren Bardesi | TCM-Therapeut Akupunktur & Tuina in Bern | TCM.ch',
      description: 'Jaime Aranguren Bardesi, TCM-Therapeut mit Zertifikat OdA AM bei TCM.ch Bern: Akupunktur, Tuina, Schröpfen, Moxibustion. Schwerpunkte Bewegungsapparat, Atembeschwerden, Stress und Schlaf. Deutsch, Englisch, Spanisch.',
    },
  },
  {
    slug: 'marlena-anya-pecora',
    name: 'Marlena Anya Pecora',
    bild: '/images/Marlena-Anya-Pecora.webp',
    titel: 'TCM-Therapeutin',
    untertitel: 'Master in Acupuncture and Oriental Medicine',
    ortLabel: 'Kreuzlingen',
    standorte: ['kreuzlingen'],
    cardFocus: ['Akupunktur & chinesische Arzneimitteltherapie', 'Therapeutische Körperarbeit'],
    kurzbeschreibung: 'TCM-Therapeutin mit Masterabschluss der Bastyr University und internationaler klinischer Erfahrung in den USA, China und Nepal.',
    methoden: [
      'Traditionelle Chinesische Medizin und Akupunktur',
      'Chinesische Arzneimitteltherapie',
      'Fünf-Elemente-Akupunktur',
      'Balance-Methode nach Dr. Tan',
      'Master-Tung-Akupunktur',
      'Elektroakupunktur',
      'Ohr- und Schädelakupunktur',
      'Kosmetische Akupunktur (Facial Rejuvenation)',
      'Moxibustion, Schröpfen und Gua Sha',
      'Tuina und therapeutische Massagetechniken',
    ],
    ausbildung: [
      { titel: 'Master in Acupuncture and Oriental Medicine', institution: 'Bastyr University, Washington, USA', status: 'abgeschlossen' },
      { titel: 'Bachelor of Science in Natural Sciences', status: 'abgeschlossen' },
      { titel: 'Ausbildung zur Massagetherapeutin', institution: 'USA', note: 'Ausbildungsbeginn 2005', status: 'abgeschlossen' },
    ],
    weitereQualifikationen: ['Zertifizierte Yi Ren Medical Qigong-Kursleiterin'],
    berufserfahrung: [
      { rolle: 'Klinische Praktika', organisation: 'Universitätskliniken', ort: 'Shanghai und Chengdu, China' },
      { rolle: 'Humanitäre medizinische Einsätze', organisation: 'Acupuncture Relief Project', ort: 'Ländliche Regionen Nepals' },
      { rolle: 'Therapeutische Tätigkeit in verschiedenen Akupunkturpraxen', ort: 'USA' },
    ],
    bio: [
      'Marlenas Interesse an der ganzheitlichen Medizin entstand bereits in ihrer Kindheit. Aufgewachsen in einer Familie mit medizinischem Hintergrund, begeisterte sie sich früh für den menschlichen Körper, Biologie und Gesundheit. 2005 begann sie in den USA eine Ausbildung zur Massagetherapeutin. Anschliessend absolvierte sie ein naturwissenschaftliches Bachelorstudium und ein Masterstudium in Acupuncture and Oriental Medicine an der Bastyr University im US-Bundesstaat Washington.',
      'Ihre klinischen Erfahrungen sammelte sie unter anderem an Universitätskliniken in Shanghai und Chengdu sowie bei humanitären medizinischen Einsätzen des Acupuncture Relief Project in ländlichen Regionen Nepals. Danach vertiefte sie ihr therapeutisches Wissen in verschiedenen Akupunkturpraxen in den USA.',
      'In ihrer therapeutischen Arbeit verbindet Marlena die Grundlagen der Chinesischen Medizin mit modernen medizinischen Erkenntnissen und ihrer langjährigen Erfahrung in der therapeutischen Körperarbeit. Im Mittelpunkt stehen die individuellen Bedürfnisse ihrer Patientinnen und Patienten sowie das Zusammenspiel von körperlichem, emotionalem und seelischem Wohlbefinden. Ihr Ziel ist es, Menschen auf ihrem Weg zu mehr Wohlbefinden und Lebensqualität zu begleiten.',
    ],
  },
];

export const getTherapeut = (slug: string) => therapeuten.find((t) => t.slug === slug);
export const getTherapeutByName = (name: string) => therapeuten.find((t) => t.name === name || t.registerName === name);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LOC_PIN =
  '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>';

/** Portrait oder Initialen-Placeholder (kein Stockfoto). */
export const portraitHtml = (t: PublicTherapeut, cls: string, eager = false): string =>
  t.bild
    ? `<img width="630" height="840" src="${t.bild}" alt="${esc(t.name)}, ${esc(t.titel)} bei TCM.ch" class="${cls}" loading="${eager ? 'eager' : 'lazy'}">`
    : `<div class="${cls} tmc-initials" role="img" aria-label="${esc(t.name)}"><span>${esc(initials(t.name))}</span></div>`;

/**
 * Eine Teamkarte als HTML-String. Einheitliche Struktur für alle Personen:
 * Bild, Berufsbezeichnung, Name, max. 2 Fokusthemen, Standort, max. 2 Badges, «Profil ansehen».
 * Gesamte Karte klickbar → /team/<slug>/. Styles: .tmc-* in public/home.css.
 */
export const teamCardHtml = (t: PublicTherapeut, opts: { nurBelegt?: boolean } = {}): string => {
  const focus = (t.cardFocus ?? []).slice(0, 2);
  // nurBelegt (Standortseiten): nur Registereinträge mit öffentlich prüfbarem Profil-Link als Badge.
  const badges = activeRegs(t).filter((r) => !opts.nurBelegt || r.profileUrl).slice(0, 2);
  return (
    `<a href="/team/${t.slug}/" class="tmc reveal" aria-label="Profil von ${esc(t.name)} ansehen">` +
    `<div class="tmc-photo">${portraitHtml(t, 'tmc-img')}</div>` +
    `<div class="tmc-body">` +
    `<div class="tmc-title">${esc(t.titel)}</div>` +
    `<div class="tmc-name">${esc(t.name)}</div>` +
    `<div class="tmc-focus">${focus.map(esc).join(' · ')}</div>` +
    `<div class="tmc-loc">${t.ortLabel ? LOC_PIN + esc(t.ortLabel) : ''}</div>` +
    `<div class="tmc-badges">${badges.map((b) => `<span>${esc(b.organisation)}</span>`).join('')}</div>` +
    `<span class="tmc-cta">Profil ansehen <span aria-hidden="true">→</span></span>` +
    `</div></a>`
  );
};

/** Das komplette Teamgrid (Über-uns-Sektion) als HTML-String. */
export const teamGridHtml = (): string =>
  `<div class="tmc-grid">${therapeuten.map((t) => teamCardHtml(getPublicTherapistProfile(t))).join('')}</div>`;
