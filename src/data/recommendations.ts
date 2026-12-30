import type { Locale } from "./profile";

export interface Recommendation {
  id: string;
  author: string;
  role: string;
  company: string;
  relationship: Record<Locale, string>;
  quote: Record<Locale, string>;
  date?: string;
}

/**
 * Modular LinkedIn Recommendations
 * ---------------------------------------------------------------------------
 * While this array is empty (`[]`), the Recommendations section is completely
 * hidden from the page so the profile never looks unfinished.
 *
 * To activate the section, add one or more Recommendation entries below,
 * commit, and push to GitHub.
 *
 * Example:
 *
 * export const recommendations: Recommendation[] = [
 *   {
 *     id: "us-operations-manager",
 *     author: "Jane Doe",
 *     role: "Senior Operations Manager",
 *     company: "Foundever (North America)",
 *     relationship: {
 *       en: "Managed Igor directly across North America voice operations",
 *       de: "Direkte Führungskraft im nordamerikanischen Voice-Betrieb",
 *     },
 *     quote: {
 *       en: "Igor combines deep Avaya and SIP engineering mastery with calm, decisive leadership during critical 24/7 incidents.",
 *       de: "Igor verbindet tiefgreifende Avaya- und SIP-Expertise mit ruhiger, entschlossener Führung in kritischen 24/7-Incidents.",
 *     },
 *     date: "2025",
 *   },
 *   {
 *     id: "global-telecom-director",
 *     author: "John Smith",
 *     role: "Global Director of Telecommunications",
 *     company: "Foundever",
 *     relationship: {
 *       en: "Global Telecom leadership stakeholder",
 *       de: "Globaler Telekommunikations-Direktor",
 *     },
 *     quote: {
 *       en: "Leading our 1,100-agent work@home telephony rollout in two weeks proved Igor's rare ability to execute complex enterprise transitions under pressure.",
 *       de: "Die Umstellung unserer 1.100 Agents auf Work@Home-Telefonie innerhalb von zwei Wochen bewies Igors außergewöhnliche Umsetzungsstärke.",
 *     },
 *     date: "2024",
 *   },
 * ];
 */
export const recommendations: Recommendation[] = [];
