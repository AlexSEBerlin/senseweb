export interface SiteConfig {
  language: string
  siteTitle: string
  siteDescription: string
}

export interface NavLink {
  label: string
  targetId: string
}

export interface NavigationConfig {
  brandMark: string
  links: NavLink[]
}

export interface HeroConfig {
  wordmarkText: string
  eyebrow: string
  titleLine1: string
  titleLine2: string
  descriptionLine1: string
  descriptionLine2: string
  ctaText: string
  ctaTargetId: string
}

export interface PhilosophyConfig {
  eyebrow: string
  title: string
  body: string
  rollingWords: string[]
}

export interface ProjectMeta {
  label: string
  value: string
}

export interface ProjectData {
  id: string
  title: string
  location: string
  year: string
  image: string
  subtitle: string
  meta: ProjectMeta[]
  paragraphs: string[]
}

export interface GalleryConfig {
  sectionLabel: string
  title: string
  projects: ProjectData[]
}

export interface MediumItem {
  cn: string
  en: string
  description: string
}

export interface MediumsConfig {
  sectionLabel: string
  items: MediumItem[]
}

export interface FooterEntry {
  text: string
  href?: string
}

export interface FooterColumn {
  heading: string
  entries: FooterEntry[]
}

export interface FooterConfig {
  visionText: string
  brandName: string
  columns: FooterColumn[]
  copyright: string
  videoPath: string
}

export interface ProjectDetailConfig {
  backLabel: string
}

export const siteConfig: SiteConfig = {
  language: "de",
  siteTitle: "sense electra - Energiedienstleister für Gewerbe",
  siteDescription: "sense electra GmbH bietet professionelle Energielösungen: BHKW, Photovoltaik, Energietarife, Wärmeversorgung und Energiemanagement für Gewerbekunden.",
}

export const navigationConfig: NavigationConfig = {
  brandMark: "se",
  links: [
    { label: "Leistungen", targetId: "philosophy" },
    { label: "Projekte", targetId: "gallery" },
    { label: "Services", targetId: "mediums" },
    { label: "Kontakt", targetId: "footer" },
  ],
}

export const heroConfig: HeroConfig = {
  wordmarkText: "SENSE ELECTRA",
  eyebrow: "ENERGIEDIENSTLEISTER",
  titleLine1: "Energie neu",
  titleLine2: "denken",
  descriptionLine1: "Wir gestalten Ihre Energieversorgung neu.",
  descriptionLine2: "Kosten senken, Effizienz steigern, Nachhaltigkeit leben.",
  ctaText: "Mehr erfahren",
  ctaTargetId: "philosophy",
}

export const philosophyConfig: PhilosophyConfig = {
  eyebrow: "UNSERE PHILOSOPHIE",
  title: "Energie neu denken",
  body: "Mit unseren Kunden gehen wir neue Wege – hin zu einer nachhaltigen und effizienten Energieversorgung. Wir kümmern uns um die Reduzierung Ihrer Energiekosten und Ihres Verbrauchs. Unser Fokus liegt auf regenerativen und modernen Energieerzeugungsanlagen.",
  rollingWords: ["EFFIZIENZ", "NACHHALTIG", "INNOVATIV", "ZUVERLÄSSIG", "KOSTENSPAREN", "ZUKUNFT"],
}

export const galleryConfig: GalleryConfig = {
  sectionLabel: "FEATURED PROJEKTE / 004",
  title: "Unsere Leistungen",
  projects: [
    {
      id: "bhkw",
      title: "BHKW",
      location: "Gewerbe",
      year: "2024",
      image: "images/project-1.jpg",
      subtitle: "Blockheizkraftwerke für Ihr Unternehmen",
      meta: [
        { label: "LEISTUNG", value: "Bis zu 90% Wirkungsgrad" },
        { label: "EINSATZ", value: "Gewerbe & Industrie" },
        { label: "MODELL", value: "Kauf & Miete" },
        { label: "SERVICE", value: "Beratung bis Wartung" },
      ],
      paragraphs: [
        "Das besondere an einem Blockheizkraftwerk ist: es erzeugt sowohl Heizwärme als auch Strom in einem. Dieser Strom ist zudem umweltfreundlicher. Da der Strom direkt aus dem eigenen Heizkeller kommt, fallen lange Strom-Transportwege weg.",
        "Außerdem arbeitet ein BHKW wesentlich effizienter als ein Elektrizitätswerk und erreicht einen Gesamtwirkungsgrad von 90 %. Ein BHKW hingegen nutzt die entstehende Abwärme der Stromerzeugung zum Heizen. Dadurch kann es die Energiekosten um bis zu 40 % senken.",
        "Blockheizkraftwerke gibt es in verschiedenen Leistungsklassen – von der Versorgung eines Schwimmbads bis zu großen Industrieparks ist alles möglich. Wir beraten, planen und installieren Blockheizkraftwerke für alle Gewerbe sowie für die Wohnungswirtschaft.",
        "Auch die Politik hat das Zukunftspotential von Kraft-Wärme-Kopplungs-Anlagen (KWK-Anlagen) anerkannt. Sie hat festgelegt, dass ein Viertel des in Deutschland produzierten Stroms aus KWK-Anlagen kommen soll.",
      ],
    },
    {
      id: "photovoltaik",
      title: "Solar",
      location: "Dach & Freifläche",
      year: "2024",
      image: "images/project-2.jpg",
      subtitle: "Photovoltaik-Anlagen für Gewerbekunden",
      meta: [
        { label: "TYP", value: "PV-Anlagen" },
        { label: "KUNDE", value: "Gewerbe & Industrie" },
        { label: "LEISTUNG", value: "Individuell geplant" },
        { label: "NUTZUNG", value: "Selbstverbrauch & Einspeisung" },
      ],
      paragraphs: [
        "Für Gewerbe- und Industriekunden planen und errichten wir Solaranlagen. Photovoltaik ist eine der saubersten Formen der Energieerzeugung und bietet Unternehmen die Möglichkeit, Stromkosten langfristig zu senken und unabhängiger von Energieversorgern zu werden.",
        "Wir begleiten Sie von der ersten Beratung über die Planung und Genehmigung bis hin zur Installation und Inbetriebnahme. Dabei achten wir stets auf höchste Qualität und eine optimale Ausrichtung der Module für maximalen Ertrag.",
        "Die Kombination aus Photovoltaik und Blockheizkraftwerk ist besonders effizient: Während die PV-Anlage tagsüber Sonnenenergie nutzt, produziert das BHKW zuverlässig Wärme und Strom – unabhängig von Wetter und Tageszeit.",
      ],
    },
    {
      id: "energietarife",
      title: "Tarife",
      location: "Deutschland",
      year: "2024",
      image: "images/project-3.jpg",
      subtitle: "Günstige Strom- und Gasverträge",
      meta: [
        { label: "STROM", value: "Industrie- & Gewerbetarife" },
        { label: "GAS", value: "Gewerbegas-Tarife" },
        { label: "BEREICH", value: "Gewerbe & Wohnungswirtschaft" },
        { label: "VORTEIL", value: "Kosteneinsparung garantiert" },
      ],
      paragraphs: [
        "Wir vermitteln günstige Strom- und Gasverträge an Unternehmen aus Gewerbe, Industrie und der Wohnungswirtschaft. Über unser großes Netzwerk an Energieversorgern finden wir für jeden Verbraucher den passenden Tarif.",
        "Durch unsere langjährige Erfahrung im Energiemarkt kennen wir die besten Konditionen und können Ihnen maßgeschneiderte Angebote unterbreiten. Ob Industriestrom, Gewerbestrom oder Gewerbegas – wir analysieren Ihren Verbrauch und finden die optimale Lösung.",
        "Zusätzlich bieten wir eine professionelle Rechnungsprüfung an. Wir übernehmen die sorgfältige Kontrolle umfangreicher Strom- und Gasrechnungen und stellen sicher, dass Sie nur das bezahlen, was Sie tatsächlich verbraucht haben.",
      ],
    },
    {
      id: "waerme",
      title: "Wärme",
      location: "Vor-Ort",
      year: "2024",
      image: "images/project-4.jpg",
      subtitle: "Wärmeversorgung & Wärmecontracting",
      meta: [
        { label: "SERVICE", value: "Wärmecontracting" },
        { label: "MODELL", value: "Mietheizwerk" },
        { label: "VORTEIL", value: "Sichere Wärmeversorgung" },
        { label: "LEISTUNG", value: "Planung & Betrieb" },
      ],
      paragraphs: [
        "Wir kümmern uns um Ihre sichere Wärmeversorgung und übernehmen alle Aufgaben, die im Zusammenhang mit dem Betrieb der Heizung stehen. Mit unserem Wärmecontracting-Modell müssen Sie sich um nichts mehr kümmern.",
        "Wir planen, finanzieren, installieren und betreiben Ihre Heizungsanlage – und das zum Fixpreis. Sie profitieren von modernster Technik ohne Investitionskosten und haben volle Kostenkontrolle.",
        "Unser Leistungsspektrum umfasst die komplette Wärmeversorgung: Von der Beratung und Planung über die Installation bis hin zum laufenden Betrieb und der Wartung. So können Sie sich auf Ihr Kerngeschäft konzentrieren.",
      ],
    },
  ],
}

export const mediumsConfig: MediumsConfig = {
  sectionLabel: "UNSERE SERVICES",
  items: [
    {
      cn: "BHKW",
      en: "HEIZKRAFTWERK",
      description: "Wir beraten, planen und installieren Blockheizkraftwerke für alle Gewerbe sowie für die Wohnungswirtschaft. Unsere BHKW können Sie kaufen oder mieten.",
    },
    {
      cn: "PV",
      en: "PHOTOVOLTAIK",
      description: "Für Gewerbe- und Industriekunden planen und errichten wir Solaranlagen zur nachhaltigen Stromerzeugung.",
    },
    {
      cn: "EMS",
      en: "MANAGEMENT",
      description: "Für eine nachhaltige und umfangreichere Energiereduzierung bieten wir die Implementation eines Energiemanagementsystems an.",
    },
    {
      cn: "TARIF",
      en: "ENERGIETARIFE",
      description: "Wir vermitteln günstige Strom- und Gasverträge an Unternehmen aus Gewerbe, Industrie und der Wohnungswirtschaft.",
    },
    {
      cn: "PRÜF",
      en: "RECHNUNG",
      description: "Wir übernehmen die sorgfältige Kontrolle umfangreicher Strom- und Gasrechnungen für Ihr Unternehmen.",
    },
  ],
}

export const footerConfig: FooterConfig = {
  visionText: "Für Ihre Energie. Für Ihr Gewerbe. sense electra bietet für Gewerbekunden und Vermieter professionelle Lösungen rund um die Themen Strom- und Wärmeversorgung. Spezialisiert haben wir uns besonders auf den Einbau von Blockheizkraftwerken (BHKW). Dadurch senken wir die Energiekosten in Unternehmen und erhöhen die Energieeffizienz.",
  brandName: "sense electra",
  columns: [
    {
      heading: "KONTAKT",
      entries: [
        { text: "info@sense-electra.de", href: "mailto:info@sense-electra.de" },
        { text: "030 / 683 251 110", href: "tel:030683251110" },
        { text: "sense electra GmbH\nBerlin, Deutschland" },
      ],
    },
    {
      heading: "LEISTUNGEN",
      entries: [
        { text: "Blockheizkraftwerk" },
        { text: "Photovoltaik" },
        { text: "Energietarife" },
        { text: "Wärmeversorgung" },
        { text: "Energiemanagement" },
        { text: "Rechnungsprüfung" },
      ],
    },
    {
      heading: "RECHTLICH",
      entries: [
        { text: "Impressum", href: "https://www.sense-electra.de/impressum/" },
        { text: "Datenschutz", href: "https://www.sense-electra.de/datenschutzerklaerung/" },
        { text: "Kontakt", href: "https://www.sense-electra.de/sense-electra/kontakt/" },
      ],
    },
  ],
  copyright: "© 2026 sense electra GmbH. Alle Rechte vorbehalten.",
  videoPath: "",
}

export const projectDetailConfig: ProjectDetailConfig = {
  backLabel: "← Zurück",
}

export function getProjectById(id: string): ProjectData | undefined {
  return galleryConfig.projects.find((p) => p.id === id)
}
