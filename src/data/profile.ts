export type Locale = "en" | "de";

export interface NavItem {
  id: string;
  label: string;
}

export interface KeyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface StackCategory {
  title: string;
  items: string[];
}

export interface ProjectItem {
  title: string;
  company: string;
  impact: string;
  summary: string;
  tags: string[];
}

export interface RoleEntry {
  title: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface GroupedExperience {
  company: string;
  totalPeriod: string;
  summary: string;
  roles: RoleEntry[];
}

export interface SingleExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface EarlyCareerEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  note?: string;
}

export interface ProfileContent {
  metaTitle: string;
  nav: {
    items: NavItem[];
    downloadCv: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    languageSwitcherLabel: string;
  };
  hero: {
    badge: string;
    name: string;
    title: string;
    subtitle: string;
    summary: string;
    downloadCv: string;
    linkedin: string;
    emailMe: string;
    copyEmail: string;
    copiedEmail: string;
    locationLabel: string;
    printEmailLabel: string;
    printLinkedinLabel: string;
  };
  metricsLabel: string;
  metrics: KeyMetric[];
  sections: {
    coreStack: {
      eyebrow: string;
      title: string;
      subtitle: string;
      categories: StackCategory[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: ProjectItem[];
    };
    experience: {
      eyebrow: string;
      title: string;
      subtitle: string;
      featured: GroupedExperience;
      entries: SingleExperience[];
      earlyCareerTitle: string;
      earlyCareerSubtitle: string;
      earlyCareerToggleShow: string;
      earlyCareerToggleHide: string;
      earlyCareer: EarlyCareerEntry[];
    };
    educationAndLanguages: {
      eyebrow: string;
      title: string;
      educationTitle: string;
      languagesTitle: string;
      education: EducationItem[];
      languages: LanguageItem[];
    };
    recommendations: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
  };
  footer: {
    heading: string;
    subtext: string;
    availabilityBadge: string;
    emailButton: string;
    linkedinButton: string;
    downloadCvButton: string;
    privacyNote: string;
    copyright: string;
  };
}

const EMAIL_USER = "fugantii";
const EMAIL_DOMAIN = "gmail.com";
const COPYRIGHT_YEAR = Math.max(2027, new Date().getFullYear());

export function getContactEmail(): string {
  return `${EMAIL_USER}@${EMAIL_DOMAIN}`;
}

export const CONTACT_INFO = {
  name: "Igor Fuganti",
  linkedinUrl: "https://www.linkedin.com/in/igor-fuganti",
  linkedinDisplay: "linkedin.com/in/igor-fuganti",
  cvPath: "/cv/lebenslauf_igor_fuganti.pdf",
  photoPath: "/images/profile.jpg",
} as const;

export const profileData: Record<Locale, ProfileContent> = {
  en: {
    metaTitle:
      "Igor Fuganti — IT Voice Communications Engineer | Avaya & Contact Center",
    nav: {
      items: [
        { id: "overview", label: "Overview" },
        { id: "core-stack", label: "Core Stack" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "education", label: "Education" },
      ],
      downloadCv: "Download CV",
      primaryNavLabel: "Primary navigation",
      mobileNavLabel: "Mobile section navigation",
      languageSwitcherLabel: "Language switcher",
    },
    hero: {
      badge:
        "German/EU Citizen • Relocating to Essen, NRW (Spring 2027) • No Visa Required",
      name: "Igor Fuganti",
      title:
        "IT Voice Communications Engineer | Avaya & Contact Center Specialist",
      subtitle:
        "Enterprise Telephony (CM, SM, AEP, CMS, NICE) • Multi-Carrier SIP & E1 • RHEL Linux & Microsoft SQL Server",
      summary:
        "Hands-on engineer with 23+ years of experience in mission-critical enterprise telephony and 24/7 Contact Center operations. Currently at Foundever supporting LATAM and North America operations in English, seeking a permanent role (on-site/hybrid in NRW or remote in Germany) starting April/May 2027.",
      downloadCv: "Download CV (PDF)",
      linkedin: "LinkedIn",
      emailMe: "Email Me",
      copyEmail: "Copy email",
      copiedEmail: "Copied!",
      locationLabel: "Target Location: Essen, North Rhine-Westphalia, Germany",
      printEmailLabel: "Email:",
      printLinkedinLabel: "LinkedIn:",
    },
    metricsLabel: "Key Highlights",
    metrics: [
      {
        value: "23+ Years",
        label: "Enterprise Telephony",
        detail: "Mission-critical Voice & Contact Center Engineering",
      },
      {
        value: "1,100 Agents",
        label: "Work@Home Rollout",
        detail: "Rapid multi-site remote telephony transition in 2 weeks",
      },
      {
        value: "24/7 SLA",
        label: "Global L2/L3 Support",
        detail: "High-availability operations across LATAM & North America",
      },
      {
        value: "EU Citizen",
        label: "Essen, NRW (2027)",
        detail: "Permanent move April/May 2027 • Unrestricted work rights",
      },
    ],
    sections: {
      coreStack: {
        eyebrow: "Technical Capabilities",
        title: "Core Technical Stack",
        subtitle:
          "Production-proven engineering across enterprise Avaya platforms, carrier voice routing, Linux/SQL infrastructure, and 24/7 Contact Center operations.",
        categories: [
          {
            title: "Avaya Ecosystem",
            items: [
              "Communication Manager (CM)",
              "Session Manager (SM)",
              "System Manager (SMGR)",
              "Experience Portal (AAEP / AEP)",
              "Orchestration Designer (IVR)",
              "CMS",
              "AES",
              "G450 Media Gateways",
              "Vectors / VDNs / Skills",
            ],
          },
          {
            title: "Voice, Trunks & Recording",
            items: [
              "Multi-Carrier SIP Trunking",
              "E1 ISDN / R2",
              "VoIP Troubleshooting (Wireshark)",
              "NICE Engage",
              "H.323",
              "Avaya IP Office",
            ],
          },
          {
            title: "Systems, Data & Scripting",
            items: [
              "Red Hat Enterprise Linux (RHEL)",
              "Microsoft SQL Server (Admin & Relational Modeling)",
              "Basic Java",
              "Bash Operational Scripting",
              "Python Operational Scripting",
            ],
          },
          {
            title: "Operations & Delivery",
            items: [
              "2nd / 3rd-Level Support",
              "High-Availability 24/7 Operations",
              "Carrier Escalation",
              "Telephony Virtualization",
              "Vendor & Project Coordination",
            ],
          },
        ],
      },
      projects: {
        eyebrow: "Selected Achievements",
        title: "Key Projects & Impact",
        subtitle:
          "High-stakes delivery focused on business continuity, infrastructure consolidation, and operational visibility.",
        items: [
          {
            title: "1,100-Agent Work@Home Transition",
            company: "Foundever",
            impact: "Completed in 2 Weeks",
            summary:
              "Led the rapid transition of 1,100 contact center agents across two major sites (Cenesp & Barra Funda) to remote telephony within two weeks, preserving SLA continuity under urgent operational demand.",
            tags: ["Avaya Telephony", "Remote Architecture", "Rapid Cutover"],
          },
          {
            title: "Avaya Telephony Virtualization & Centralization",
            company: "Foundever",
            impact: "Data Center Consolidation",
            summary:
              "Delivered infrastructure virtualization, telephony centralization in Brazil, and Barra Funda Data Center optimization, reducing hardware footprint and simplifying regional administration.",
            tags: ["Avaya CM / SM", "Virtualization", "Infrastructure"],
          },
          {
            title: "Regional NICE Engage Migration",
            company: "Foundever",
            impact: "Brazil & North America",
            summary:
              "Replaced legacy NICE NIM 4.1 platforms with NICE Engage across Brazil and North America operations, modernizing voice recording reliability and compliance readiness.",
            tags: ["NICE Engage", "Voice Recording", "Regional Rollout"],
          },
          {
            title: "Relational SQL Server Asset & Credential Platform",
            company: "Foundever",
            impact: "Multi-Account Governance",
            summary:
              "Designed and implemented a Microsoft SQL Server relational database centralizing agent extensions, Avaya credentials, and allocation histories across major enterprise client accounts.",
            tags: ["MS SQL Server", "Relational Modeling", "Asset Control"],
          },
        ],
      },
      experience: {
        eyebrow: "Career Timeline",
        title: "Professional Experience",
        subtitle:
          "Over two decades of progressive engineering and coordination in mission-critical enterprise voice communications.",
        featured: {
          company: "Foundever",
          totalPeriod: "Nov 2018 – Present | 8+ Years",
          summary:
            "Global BPO and Contact Center leader — L2/L3 voice infrastructure engineering and regional telecommunications coordination across LATAM and North America.",
          roles: [
            {
              title: "Engineer IT Voice Comms",
              period: "Jan 2021 – Present",
              location: "São Paulo, Brazil (LATAM & North America)",
              bullets: [
                "Provide 24/7 L2/L3 engineering support across Avaya Communication Manager (CM), Session Manager (SM), System Manager (SMGR), Experience Portal (AAEP/AEP), CMS, AES, and G450 Media Gateways.",
                "Manage and troubleshoot multi-carrier SIP Trunking and E1 ISDN/R2 circuits, leading root-cause diagnostics and carrier escalation during critical incidents.",
                "Develop and maintain IVR applications in Avaya Orchestration Designer alongside RHEL Linux servers and NICE Engage voice recording environments.",
                "Lead critical incident and change-management calls in English with global operations and engineering teams across LATAM and North America.",
                "Administer Microsoft SQL Server relational databases and maintain operational scripts in Bash, Python, and basic Java for monitoring and reporting.",
              ],
            },
            {
              title: "Telecommunications Coordinator",
              period: "Nov 2018 – Jan 2021",
              location: "São Paulo, Brazil",
              bullets: [
                "Coordinated telecom operations, external vendors, and telecom carriers to maintain strict 24/7 Contact Center availability and SLA compliance.",
                "Spearheaded the 2-week work@home telephony migration of 1,100 agents across the Cenesp and Barra Funda sites.",
                "Directed Avaya virtualization, Brazil telephony centralization, and regional NICE Engage migration initiatives.",
                "Provided technical supervision across Avaya, NICE recording, and Khomp telecom environments.",
              ],
            },
          ],
        },
        entries: [
          {
            company: "Betta Group",
            role: "Senior Telecommunications Analyst",
            period: "May 2018 – Nov 2018",
            location: "São Paulo, Brazil",
            bullets: [
              "Administered and supported enterprise Avaya Communication Manager (CM), System Manager (SMGR), Session Manager (SM), and Avaya IP Office platforms.",
              "Operated and troubleshot corporate videoconferencing infrastructure including Avaya Scopia and Polycom endpoints.",
            ],
          },
          {
            company: "DDS",
            role: "Senior Telecommunications Analyst",
            period: "Apr 2014 – May 2018",
            location: "São Paulo, Brazil",
            bullets: [
              "Deployed and supported Avaya Contact Center environments, configuring complex Vectors, VDNs, Skills, and CMS reporting.",
              "Built and maintained IVR call flows in Avaya Orchestration Designer for ACCS and Experience Portal platforms.",
              "Executed deep VoIP packet troubleshooting and trunk diagnostics to resolve call quality and routing issues.",
            ],
          },
          {
            company: "Olitel Telecom",
            role: "Telecommunications Analyst",
            period: "Feb 2007 – Oct 2013",
            location: "São Paulo, Brazil",
            bullets: [
              "Implemented and maintained Avaya PBX systems (S8300–S8800 series and IP Office) for enterprise clients.",
              "Configured and troubleshot SIP, H.323, and E1 ISDN/R2 trunks using Wireshark packet analysis alongside IVR, voice recording, and CMS systems.",
            ],
          },
        ],
        earlyCareerTitle: "Early Career Foundation (2003 – 2007)",
        earlyCareerSubtitle:
          "4 roles building hands-on PBX, ACD, CMS, and enterprise network fundamentals",
        earlyCareerToggleShow: "Show early career roles (4)",
        earlyCareerToggleHide: "Hide early career roles",
        earlyCareer: [
          {
            company: "Cobra Tecnologia",
            role: "Telecommunications Analyst",
            period: "Oct 2006 – Feb 2007",
            location: "São José dos Pinhais, PR",
            summary:
              "Avaya Definity ACD, CMS administration, CT integration, and local technical team coordination.",
          },
          {
            company: "Tyco Fire & Security",
            role: "Telecommunications Analyst",
            period: "Oct 2005 – Oct 2006",
            location: "São Paulo, Brazil",
            summary:
              "Avaya Definity G3r, Audix LX, CMS, Cajun switches, Cisco 3600 routers, and GM do Brasil access control support.",
          },
          {
            company: "Cobra Tecnologia",
            role: "Telecommunications Analyst",
            period: "Sep 2004 – Oct 2005",
            location: "São Paulo, Brazil",
            summary:
              "Avaya Definity ACD operations, CMS reporting, and telecom backup & SLA compliance policies.",
          },
          {
            company: "Telesul",
            role: "Telecommunications Technician",
            period: "Mar 2003 – Sep 2004",
            location: "São Paulo, Brazil",
            summary:
              "Hands-on field & lab work with Avaya Definity G3r/SI, S8700, S8300, Audix, and CMS/IVR staging environments.",
          },
        ],
      },
      educationAndLanguages: {
        eyebrow: "Qualifications",
        title: "Education & Languages",
        educationTitle: "Education",
        languagesTitle: "Languages",
        education: [
          {
            institution: "FIAP",
            degree: "Systems Analysis and Development (Higher Education Diploma)",
            field: "Information Technology",
            period: "2018 – 2020",
          },
          {
            institution: "EMEFM Guiomar Cabral",
            degree: "Technical High School Diploma in Data Processing",
            field: "Information Technology",
            period: "1998 – 2002",
          },
        ],
        languages: [
          {
            name: "Portuguese",
            level: "Native / Bilingual",
          },
          {
            name: "English",
            level: "Professional Working Proficiency",
            note: "Daily international technical & critical incident calls",
          },
          {
            name: "German",
            level: "Elementary (A1)",
            note: "Actively studying for relocation to Essen, NRW",
          },
          {
            name: "Spanish",
            level: "Elementary",
          },
        ],
      },
      recommendations: {
        eyebrow: "Endorsements",
        title: "Leadership & Peer Recommendations",
        subtitle:
          "Verified feedback from international telecom leaders and operational stakeholders.",
      },
    },
    footer: {
      heading: "Ready for Voice & Contact Center Roles in Germany (Spring 2027)",
      subtext:
        "Open to permanent on-site/hybrid roles in NRW (Essen, Düsseldorf, Dortmund, Bochum, Cologne) and remote roles across Germany starting April/May 2027.",
      availabilityBadge: "German / EU Citizen • No Visa Sponsorship Needed",
      emailButton: "Email Me",
      linkedinButton: "LinkedIn Profile",
      downloadCvButton: "Download CV (PDF)",
      privacyNote:
        "Static executive profile — zero tracking cookies, zero analytics beacons.",
      copyright: `© ${COPYRIGHT_YEAR} Igor Fuganti. All rights reserved.`,
    },
  },
  de: {
    metaTitle:
      "Igor Fuganti — IT Voice Communications Engineer | Avaya & Contact Center",
    nav: {
      items: [
        { id: "overview", label: "Überblick" },
        { id: "core-stack", label: "Kernkompetenzen" },
        { id: "projects", label: "Projekte" },
        { id: "experience", label: "Berufserfahrung" },
        { id: "education", label: "Ausbildung" },
      ],
      downloadCv: "Lebenslauf",
      primaryNavLabel: "Hauptnavigation",
      mobileNavLabel: "Mobile Bereichsnavigation",
      languageSwitcherLabel: "Sprachauswahl",
    },
    hero: {
      badge:
        "Deutscher / EU-Bürger • Umzug nach Essen, NRW (Frühjahr 2027) • Kein Visum erforderlich",
      name: "Igor Fuganti",
      title:
        "IT Voice Communications Engineer | Spezialist für Avaya & Contact Center",
      subtitle:
        "Enterprise-Telefonie (CM, SM, AEP, CMS, NICE) • Multi-Carrier SIP & E1 • RHEL Linux & Microsoft SQL Server",
      summary:
        "Praxisorientierter Ingenieur mit über 23 Jahren Erfahrung in geschäftskritischer Enterprise-Telefonie und im 24/7-Contact-Center-Betrieb. Derzeit bei Foundever im englischsprachigen L2/L3-Support für LATAM und Nordamerika tätig – auf der Suche nach einer unbefristeten Festanstellung (vor Ort/hybrid in NRW oder remote deutschlandweit) ab April/Mai 2027.",
      downloadCv: "Lebenslauf (PDF)",
      linkedin: "LinkedIn",
      emailMe: "E-Mail senden",
      copyEmail: "E-Mail kopieren",
      copiedEmail: "Kopiert!",
      locationLabel: "Zielstandort: Essen, Nordrhein-Westfalen, Deutschland",
      printEmailLabel: "E-Mail:",
      printLinkedinLabel: "LinkedIn:",
    },
    metricsLabel: "Wichtige Kennzahlen",
    metrics: [
      {
        value: "23+ Jahre",
        label: "Enterprise-Telefonie",
        detail: "Geschäftskritisches Voice- & Contact-Center-Engineering",
      },
      {
        value: "1.100 Agents",
        label: "Work@Home-Rollout",
        detail: "Standortübergreifende Remote-Telefonie-Umstellung in 2 Wochen",
      },
      {
        value: "24/7 SLA",
        label: "Globaler L2/L3-Support",
        detail: "Hochverfügbarkeitsbetrieb für LATAM & Nordamerika",
      },
      {
        value: "EU-Bürger",
        label: "Essen, NRW (2027)",
        detail: "Dauerhafter Umzug April/Mai 2027 • Volle Arbeitserlaubnis",
      },
    ],
    sections: {
      coreStack: {
        eyebrow: "Fachliches Profil",
        title: "Kernkompetenzen",
        subtitle:
          "Langjährige Produktionspraxis in Avaya-Enterprise-Plattformen, Carrier-Voice-Routing, Linux-/SQL-Infrastruktur und 24/7-Contact-Center-Betrieb.",
        categories: [
          {
            title: "Avaya-Ökosystem",
            items: [
              "Communication Manager (CM)",
              "Session Manager (SM)",
              "System Manager (SMGR)",
              "Experience Portal (AAEP / AEP)",
              "Orchestration Designer (IVR)",
              "CMS",
              "AES",
              "G450 Media Gateways",
              "Vectors / VDNs / Skills",
            ],
          },
          {
            title: "Sprache, Trunks & Aufzeichnung",
            items: [
              "Multi-Carrier SIP Trunking",
              "E1 ISDN / R2",
              "VoIP-Fehleranalyse (Wireshark)",
              "NICE Engage",
              "H.323",
              "Avaya IP Office",
            ],
          },
          {
            title: "Systeme, Daten & Scripting",
            items: [
              "Red Hat Enterprise Linux (RHEL)",
              "Microsoft SQL Server (Admin & Relationale Modellierung)",
              "Grundlagen Java",
              "Operatives Bash-Scripting",
              "Operatives Python-Scripting",
            ],
          },
          {
            title: "Betrieb & Delivery",
            items: [
              "2nd- / 3rd-Level-Support",
              "Hochverfügbarer 24/7-Betrieb",
              "Carrier-Eskalation",
              "Telefonie-Virtualisierung",
              "Dienstleister- & Projektkoordination",
            ],
          },
        ],
      },
      projects: {
        eyebrow: "Erfolge & Wirkung",
        title: "Ausgewählte Projekte",
        subtitle:
          "Verantwortungsvolle Umsetzung mit Fokus auf Betriebskontinuität, Infrastrukturkonsolidierung und Transparenz.",
        items: [
          {
            title: "Work@Home-Migration für 1.100 Agents",
            company: "Foundever",
            impact: "Umsetzung in 2 Wochen",
            summary:
              "Leitung der schnellen Umstellung von 1.100 Contact-Center-Agents an zwei Großstandorten (Cenesp & Barra Funda) auf Remote-Telefonie innerhalb von zwei Wochen unter Einhaltung strenger SLAs.",
            tags: ["Avaya-Telefonie", "Remote-Architektur", "Schnelle Umstellung"],
          },
          {
            title: "Virtualisierung & Zentralisierung der Avaya-Telefonie",
            company: "Foundever",
            impact: "Rechenzentrums-Konsolidierung",
            summary:
              "Umsetzung der Infrastruktur-Virtualisierung, Telefonie-Zentralisierung in Brasilien sowie Optimierung des Rechenzentrums Barra Funda zur Reduzierung der Hardwarekomplexität.",
            tags: ["Avaya CM / SM", "Virtualisierung", "Infrastruktur"],
          },
          {
            title: "Regionale Migration auf NICE Engage",
            company: "Foundever",
            impact: "Brasilien & Nordamerika",
            summary:
              "Ablösung veralteter NICE-NIM-4.1-Systeme durch NICE Engage in Brasilien und Nordamerika zur Modernisierung der Sprachaufzeichnung und Compliance-Sicherheit.",
            tags: ["NICE Engage", "Sprachaufzeichnung", "Regionaler Rollout"],
          },
          {
            title: "Relationale SQL-Server-Plattform für Assets & Zugangsdaten",
            company: "Foundever",
            impact: "Mandantenübergreifende Governance",
            summary:
              "Konzeption und Implementierung einer relationalen Microsoft-SQL-Server-Datenbank zur zentralen Verwaltung von Nebenstellen, Avaya-Zugangsdaten und Zuweisungshistorien über Großkunden hinweg.",
            tags: ["MS SQL Server", "Datenmodellierung", "Asset-Verwaltung"],
          },
        ],
      },
      experience: {
        eyebrow: "Lebenslauf",
        title: "Berufserfahrung",
        subtitle:
          "Über zwei Jahrzehnte kontinuierliche Ingenieurs- und Koordinationspraxis in geschäftskritischer Unternehmenskommunikation.",
        featured: {
          company: "Foundever",
          totalPeriod: "Nov 2018 – Heute | 8+ Jahre",
          summary:
            "Globaler BPO- und Contact-Center-Anbieter — L2/L3-Voice-Engineering und regionale Telekommunikationskoordination für LATAM und Nordamerika.",
          roles: [
            {
              title: "Engineer IT Voice Comms",
              period: "Jan 2021 – Heute",
              location: "São Paulo, Brasilien (LATAM & Nordamerika)",
              bullets: [
                "24/7-L2/L3-Support für Avaya Communication Manager (CM), Session Manager (SM), System Manager (SMGR), Experience Portal (AAEP/AEP), CMS, AES und G450 Media Gateways.",
                "Betrieb und Störungsanalyse von Multi-Carrier-SIP-Trunks und E1-ISDN/R2-Leitungen inklusive Root-Cause-Analyse und Carrier-Eskalation.",
                "Entwicklung und Wartung von IVR-Anwendungen im Avaya Orchestration Designer sowie Administration von RHEL-Linux-Servern und NICE-Engage-Systemen.",
                "Leitung kritischer Incident- und Change-Calls auf Englisch in enger Zusammenarbeit mit globalen Teams in LATAM und Nordamerika.",
                "Administration relationaler Microsoft-SQL-Server-Datenbanken sowie Erstellung operativer Skripte in Bash, Python und Grundlagen Java.",
              ],
            },
            {
              title: "Telecommunications Coordinator",
              period: "Nov 2018 – Jan 2021",
              location: "São Paulo, Brasilien",
              bullets: [
                "Koordination von Telekommunikationsbetrieb, externen Dienstleistern und Netzbetreibern zur Sicherstellung der 24/7-Verfügbarkeit und SLA-Ziele.",
                "Steuerung der 2-wöchigen Work@Home-Telefonie-Migration für 1.100 Agents an den Standorten Cenesp und Barra Funda.",
                "Leitung der Avaya-Virtualisierung, Telefonie-Zentralisierung in Brasilien und regionalen NICE-Engage-Migration.",
                "Fachliche Aufsicht über Avaya-, NICE-Recording- und Khomp-Systemlandschaften.",
              ],
            },
          ],
        },
        entries: [
          {
            company: "Betta Group",
            role: "Senior Telecommunications Analyst",
            period: "Mai 2018 – Nov 2018",
            location: "São Paulo, Brasilien",
            bullets: [
              "Administration und Support von Avaya Communication Manager (CM), System Manager (SMGR), Session Manager (SM) sowie Avaya IP Office.",
              "Betrieb und Fehlerbehebung von Videokonferenzlösungen (Avaya Scopia, Polycom).",
            ],
          },
          {
            company: "DDS",
            role: "Senior Telecommunications Analyst",
            period: "Apr 2014 – Mai 2018",
            location: "São Paulo, Brasilien",
            bullets: [
              "Implementierung und Support von Avaya-Contact-Center-Systemen inklusive Vectors, VDNs, Skills und CMS-Reporting.",
              "Erstellung und Pflege von IVR-Dialogen im Avaya Orchestration Designer (ACCS & Experience Portal).",
              "Tiefgehende VoIP-Fehleranalyse zur Behebung von Sprachqualitäts- und Routing-Problemen.",
            ],
          },
          {
            company: "Olitel Telecom",
            role: "Telecommunications Analyst",
            period: "Feb 2007 – Okt 2013",
            location: "São Paulo, Brasilien",
            bullets: [
              "Aufbau und Wartung von Avaya-TK-Anlagen (S8300–S8800 sowie IP Office) im Enterprise-Umfeld.",
              "Konfiguration und Diagnose von SIP-, H.323- und E1-ISDN/R2-Trunks mittels Wireshark-Paketanalyse sowie Betreuung von IVR-, Aufzeichnungs- und CMS-Systemen.",
            ],
          },
        ],
        earlyCareerTitle: "Frühe Berufslaufbahn (2003 – 2007)",
        earlyCareerSubtitle:
          "4 Positionen mit praxisnahem Aufbau in TK-Anlagen, ACD, CMS und Netzwerktechnik",
        earlyCareerToggleShow: "Frühe Stationen anzeigen (4)",
        earlyCareerToggleHide: "Frühe Stationen ausblenden",
        earlyCareer: [
          {
            company: "Cobra Tecnologia",
            role: "Telecommunications Analyst",
            period: "Okt 2006 – Feb 2007",
            location: "São José dos Pinhais, PR",
            summary:
              "Avaya Definity ACD, CMS-Administration, CT-Integration und Koordination des lokalen Technikteams.",
          },
          {
            company: "Tyco Fire & Security",
            role: "Telecommunications Analyst",
            period: "Okt 2005 – Okt 2006",
            location: "São Paulo, Brasilien",
            summary:
              "Avaya Definity G3r, Audix LX, CMS, Cajun Switches, Cisco 3600 und Zugangskontrollsysteme bei GM do Brasil.",
          },
          {
            company: "Cobra Tecnologia",
            role: "Telecommunications Analyst",
            period: "Sep 2004 – Okt 2005",
            location: "São Paulo, Brasilien",
            summary:
              "Avaya Definity ACD-Betrieb, CMS-Auswertungen sowie Backup- und SLA-Richtlinien.",
          },
          {
            company: "Telesul",
            role: "Telecommunications Technician",
            period: "Mär 2003 – Sep 2004",
            location: "São Paulo, Brasilien",
            summary:
              "Praxiseinsatz und Laboraufbau mit Avaya Definity G3r/SI, S8700, S8300, Audix sowie CMS-/IVR-Testumgebungen.",
          },
        ],
      },
      educationAndLanguages: {
        eyebrow: "Qualifikationen",
        title: "Ausbildung & Sprachen",
        educationTitle: "Ausbildung",
        languagesTitle: "Sprachen",
        education: [
          {
            institution: "FIAP",
            degree: "Hochschulabschluss in Systemanalyse und -entwicklung",
            field: "Informationstechnologie",
            period: "2018 – 2020",
          },
          {
            institution: "EMEFM Guiomar Cabral",
            degree: "Technischer Fachabschluss in Datenverarbeitung",
            field: "Informationstechnologie",
            period: "1998 – 2002",
          },
        ],
        languages: [
          {
            name: "Portugiesisch",
            level: "Muttersprache",
          },
          {
            name: "Englisch",
            level: "Verhandlungssicher im Berufsalltag",
            note: "Tägliche internationale Technik- und Incident-Calls",
          },
          {
            name: "Deutsch",
            level: "Grundkenntnisse (A1)",
            note: "Aktiver Sprachausbau für den Umzug nach Essen, NRW",
          },
          {
            name: "Spanisch",
            level: "Grundkenntnisse",
          },
        ],
      },
      recommendations: {
        eyebrow: "Referenzen",
        title: "Empfehlungen & Stimmen aus dem Management",
        subtitle:
          "Verifizierte Rückmeldungen von internationalen Führungskräften und Stakeholdern.",
      },
    },
    footer: {
      heading:
        "Verfügbar für Festanstellungen im Bereich Voice & Contact Center in Deutschland (Frühjahr 2027)",
      subtext:
        "Offen für unbefristete Festanstellungen vor Ort oder hybrid in NRW (Essen, Düsseldorf, Dortmund, Bochum, Köln) sowie Remote-Rollen deutschlandweit ab April/Mai 2027.",
      availabilityBadge: "Deutscher / EU-Bürger • Kein Visum erforderlich",
      emailButton: "E-Mail senden",
      linkedinButton: "LinkedIn-Profil",
      downloadCvButton: "Lebenslauf (PDF)",
      privacyNote:
        "Statisches Executive-Profil — keine Tracking-Cookies, keine Analyse-Skripte.",
      copyright: `© ${COPYRIGHT_YEAR} Igor Fuganti. Alle Rechte vorbehalten.`,
    },
  },
};
