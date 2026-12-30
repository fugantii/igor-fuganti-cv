"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  ExternalLink,
  FileDown,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Quote,
  Radio,
  Server,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_INFO,
  getContactEmail,
  profileData,
  type Locale,
} from "@/data/profile";
import { recommendations } from "@/data/recommendations";
import { Navbar } from "./Navbar";
import { ProfileAvatar } from "./ProfileAvatar";

interface ExecutiveLandingProps {
  hasProfilePhoto: boolean;
}

const stackIcons = [Layers, Radio, Database, Server];
const emptySubscribe = () => () => {};

export function ExecutiveLanding({ hasProfilePhoto }: ExecutiveLandingProps) {
  const [locale, setLocale] = useState<Locale>("en");
  const [copied, setCopied] = useState(false);
  const [showEarlyCareer, setShowEarlyCareer] = useState(false);
  const clientEmail = useSyncExternalStore(
    emptySubscribe,
    () => getContactEmail(),
    () => null
  );

  const content = profileData[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = content.metaTitle;
  }, [locale, content.metaTitle]);

  function handleOpenEmail() {
    window.location.href = `mailto:${getContactEmail()}`;
  }

  async function handleCopyEmail() {
    const email = getContactEmail();
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        navItems={content.nav.items}
        downloadLabel={content.nav.downloadCv}
        labels={{
          primaryNav: content.nav.primaryNavLabel,
          mobileNav: content.nav.mobileNavLabel,
          languageSwitcher: content.nav.languageSwitcherLabel,
        }}
      />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 print:py-4">
        {/* 1. Executive Hero */}
        <section
          id="overview"
          className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 print:border-0 print:p-0 print:shadow-none"
        >
          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800 sm:text-sm">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <span>{content.hero.badge}</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-[2.6rem]">
                {content.hero.name}
              </h1>

              <p className="mt-2 text-lg font-semibold text-[#1E293B] sm:text-xl">
                {content.hero.title}
              </p>

              <p className="mt-2 text-sm font-medium text-[#475569] sm:text-base">
                {content.hero.subtitle}
              </p>

              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
                {content.hero.summary}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] sm:text-sm">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[#0F2A4A]"
                  aria-hidden="true"
                />
                <span>{content.hero.locationLabel}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                <a
                  href={CONTACT_INFO.cvPath}
                  download="Lebenslauf_Igor_Fuganti.pdf"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F2A4A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163A63]"
                >
                  <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{content.hero.downloadCv}</span>
                </a>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2A4A] transition-colors hover:border-[#0F2A4A] hover:bg-slate-50"
                >
                  <span>{content.hero.linkedin}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-[#475569]"
                    aria-hidden="true"
                  />
                </a>

                <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
                  <button
                    type="button"
                    onClick={handleOpenEmail}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-l-lg px-4 py-2.5 text-sm font-semibold text-[#1E293B] transition-colors hover:bg-slate-50"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#0F2A4A]"
                      aria-hidden="true"
                    />
                    <span>{content.hero.emailMe}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title={content.hero.copyEmail}
                    aria-label={content.hero.copyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-r-lg border-l border-slate-200 px-3 py-2.5 text-xs font-semibold text-[#475569] transition-colors hover:bg-slate-50 hover:text-[#0F2A4A]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-800">
                          {content.hero.copiedEmail}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only sm:not-sr-only">
                          {clientEmail ?? content.hero.copyEmail}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Print-only direct contact row */}
              <div className="mt-4 hidden text-xs text-[#475569] print:block">
                {clientEmail && (
                  <span className="mr-6 inline-block">
                    {content.hero.printEmailLabel} {clientEmail}
                  </span>
                )}
                <span className="inline-block">
                  {content.hero.printLinkedinLabel}{" "}
                  {CONTACT_INFO.linkedinDisplay}
                </span>
              </div>
            </div>

            <div className="self-start md:self-center">
              <ProfileAvatar hasProfilePhoto={hasProfilePhoto} />
            </div>
          </div>
        </section>

        {/* 2. Key Figures Strip */}
        <section
          aria-label={content.metricsLabel}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4"
        >
          {content.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs print:p-3 print:shadow-none"
            >
              <div className="text-2xl font-bold tracking-tight text-[#0F2A4A] print:text-lg">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#1E293B]">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                {metric.detail}
              </p>
            </div>
          ))}
        </section>

        {/* 3. Core Technical Stack */}
        <section id="core-stack" className="mt-14 scroll-mt-24 print:mt-8">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-wider text-[#0F2A4A] uppercase">
              {content.sections.coreStack.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F2A4A]">
              {content.sections.coreStack.title}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-[#475569] sm:text-base">
              {content.sections.coreStack.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 print:grid-cols-2">
            {content.sections.coreStack.categories.map((category, index) => {
              const Icon = stackIcons[index % stackIcons.length];
              return (
                <div
                  key={category.title}
                  className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 shadow-xs print:p-4 print:shadow-none"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#0F2A4A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-[#0F2A4A]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#1E293B]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Key Projects & Impact */}
        <section id="projects" className="mt-14 scroll-mt-24 print:mt-8">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-wider text-[#0F2A4A] uppercase">
              {content.sections.projects.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F2A4A]">
              {content.sections.projects.title}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-[#475569] sm:text-base">
              {content.sections.projects.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 print:grid-cols-2">
            {content.sections.projects.items.map((project, index) => (
              <article
                key={project.title}
                className={`flex break-inside-avoid flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs print:p-4 print:shadow-none ${
                  index === 0 && content.sections.projects.items.length % 2 === 1
                    ? "md:col-span-2 print:col-span-2"
                    : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wide text-[#475569] uppercase">
                      {project.company}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-[#0F2A4A]">
                      {project.impact}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#0F2A4A] sm:text-lg">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Career Timeline */}
        <section id="experience" className="mt-14 scroll-mt-24 print:mt-8">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-wider text-[#0F2A4A] uppercase">
              {content.sections.experience.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F2A4A]">
              {content.sections.experience.title}
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm text-[#475569] sm:text-base">
              {content.sections.experience.subtitle}
            </p>
          </div>

          <div className="space-y-5">
            {/* Foundever grouped card */}
            <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7 print:p-4 print:shadow-none">
              <div className="flex flex-col justify-between gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2A4A] text-white">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#0F2A4A]">
                      {content.sections.experience.featured.company}
                    </h3>
                    <p className="text-xs text-[#475569] sm:text-sm">
                      {content.sections.experience.featured.summary}
                    </p>
                  </div>
                </div>
                <span className="self-start rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold whitespace-nowrap text-[#0F2A4A] sm:self-center">
                  {content.sections.experience.featured.totalPeriod}
                </span>
              </div>

              <div className="mt-5 space-y-6 border-l-2 border-slate-200 pl-4 sm:ml-4 sm:pl-6">
                {content.sections.experience.featured.roles.map((role) => (
                  <div key={role.title} className="relative break-inside-avoid">
                    <span
                      className="absolute -left-[23px] top-1.5 h-3 w-3 rounded-full border-2 border-[#0F2A4A] bg-white sm:-left-[31px]"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h4 className="text-base font-bold text-[#1E293B]">
                        {role.title}
                      </h4>
                      <span className="text-xs font-semibold text-[#0F2A4A] sm:text-sm">
                        {role.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#475569]">
                      {role.location}
                    </p>
                    <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#475569]">
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>

            {/* Betta Group, DDS, Olitel Telecom */}
            {content.sections.experience.entries.map((entry) => (
              <article
                key={`${entry.company}-${entry.period}`}
                className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 shadow-xs print:p-4 print:shadow-none"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-base font-bold text-[#0F2A4A] sm:text-lg">
                      {entry.company}
                    </h3>
                    <p className="text-sm font-semibold text-[#1E293B]">
                      {entry.role}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="text-xs font-semibold text-[#0F2A4A] sm:text-sm">
                      {entry.period}
                    </span>
                    <p className="text-xs text-[#475569]">{entry.location}</p>
                  </div>
                </div>

                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#475569]">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Early Career (2003 - 2007) Accordion */}
            <div className="break-inside-avoid rounded-xl border border-slate-200 bg-white shadow-xs print:shadow-none">
              <button
                type="button"
                onClick={() => setShowEarlyCareer((prev) => !prev)}
                aria-expanded={showEarlyCareer}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50 print:cursor-default print:hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#0F2A4A]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#0F2A4A] sm:text-base">
                      {content.sections.experience.earlyCareerTitle}
                    </h3>
                    <p className="text-xs text-[#475569]">
                      {content.sections.experience.earlyCareerSubtitle}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2A4A] print:hidden">
                  <span className="hidden sm:inline">
                    {showEarlyCareer
                      ? content.sections.experience.earlyCareerToggleHide
                      : content.sections.experience.earlyCareerToggleShow}
                  </span>
                  {showEarlyCareer ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>

              <div
                className={`border-t border-slate-100 px-6 py-4 ${
                  showEarlyCareer ? "block" : "hidden print:block"
                }`}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {content.sections.experience.earlyCareer.map((item) => (
                    <div
                      key={`${item.company}-${item.period}`}
                      className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-bold text-[#0F2A4A]">
                          {item.company}
                        </h4>
                        <span className="text-xs font-medium text-[#475569]">
                          {item.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-[#1E293B]">
                        {item.role} • {item.location}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Education & Languages */}
        <section id="education" className="mt-14 scroll-mt-24 print:mt-8">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-wider text-[#0F2A4A] uppercase">
              {content.sections.educationAndLanguages.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F2A4A]">
              {content.sections.educationAndLanguages.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 print:grid-cols-2">
            {/* Education Column */}
            <div className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 shadow-xs print:p-4 print:shadow-none">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#0F2A4A]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[#0F2A4A]">
                  {content.sections.educationAndLanguages.educationTitle}
                </h3>
              </div>

              <div className="mt-4 space-y-4">
                {content.sections.educationAndLanguages.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="border-l-2 border-slate-200 pl-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-[#0F2A4A]">
                        {edu.institution}
                      </h4>
                      <span className="text-xs font-semibold text-[#475569]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-[#1E293B]">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-[#475569]">{edu.field}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages Column */}
            <div className="break-inside-avoid rounded-xl border border-slate-200 bg-white p-6 shadow-xs print:p-4 print:shadow-none">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[#0F2A4A]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-[#0F2A4A]">
                  {content.sections.educationAndLanguages.languagesTitle}
                </h3>
              </div>

              <ul className="mt-4 divide-y divide-slate-100">
                {content.sections.educationAndLanguages.languages.map(
                  (lang) => (
                    <li
                      key={lang.name}
                      className="py-2.5 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-[#0F2A4A]">
                          {lang.name}
                        </span>
                        <span className="text-xs font-semibold text-[#1E293B]">
                          {lang.level}
                        </span>
                      </div>
                      {lang.note && (
                        <p className="mt-0.5 text-xs text-[#475569]">
                          {lang.note}
                        </p>
                      )}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Conditional Modular Recommendations */}
        {recommendations.length > 0 && (
          <section
            id="recommendations"
            className="mt-14 scroll-mt-24 print:mt-8"
          >
            <div className="mb-6">
              <p className="text-xs font-bold tracking-wider text-[#0F2A4A] uppercase">
                {content.sections.recommendations.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0F2A4A]">
                {content.sections.recommendations.title}
              </h2>
              <p className="mt-1.5 max-w-3xl text-sm text-[#475569] sm:text-base">
                {content.sections.recommendations.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {recommendations.map((rec) => (
                <blockquote
                  key={rec.id}
                  className="flex break-inside-avoid flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs print:shadow-none"
                >
                  <div>
                    <Quote
                      className="h-5 w-5 text-[#0F2A4A]/40"
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm leading-relaxed text-[#1E293B] italic">
                      &ldquo;{rec.quote[locale]}&rdquo;
                    </p>
                  </div>

                  <footer className="mt-4 border-t border-slate-100 pt-3">
                    <div className="text-sm font-bold text-[#0F2A4A]">
                      {rec.author}
                    </div>
                    <div className="text-xs font-medium text-[#475569]">
                      {rec.role} • {rec.company}
                    </div>
                    <div className="mt-0.5 text-xs text-[#475569]">
                      {rec.relationship[locale]}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* 8. Final Executive Contact Block / Footer */}
        <footer className="mt-14 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:mt-8 print:shadow-none">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-800">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{content.footer.availabilityBadge}</span>
              </div>

              <h2 className="mt-3 text-xl font-bold tracking-tight text-[#0F2A4A] sm:text-2xl">
                {content.footer.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {content.footer.subtext}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 print:hidden">
              <button
                type="button"
                onClick={handleOpenEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#0F2A4A] hover:bg-slate-50 sm:text-sm"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-[#0F2A4A]"
                  aria-hidden="true"
                />
                <span>{clientEmail ?? content.footer.emailButton}</span>
              </button>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition-colors hover:border-[#0F2A4A] hover:bg-slate-50 sm:text-sm"
              >
                <span>{content.footer.linkedinButton}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 shrink-0 text-[#475569]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_INFO.cvPath}
                download="Lebenslauf_Igor_Fuganti.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F2A4A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163A63] sm:text-sm"
              >
                <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{content.footer.downloadCvButton}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-[#475569] sm:flex-row sm:items-center">
            <span>{content.footer.copyright}</span>
            <span>{content.footer.privacyNote}</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
