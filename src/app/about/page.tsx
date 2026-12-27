import Link from 'next/link';
import { ArrowUpRight, Award, Briefcase, Download, GraduationCap, Mail, MapPin, Users } from 'lucide-react';
import { getSiteContent } from '@/lib/contentStore';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About — Arga Aryanta Indrafata',
  description:
    'IoT & Embedded Systems Engineer, Full-Stack Developer, and UI/UX Designer based in Purwokerto, Indonesia.',
};

export default function AboutPage() {
  const { profile: PROFILE } = getSiteContent();
  return (
    <main className="min-h-screen bg-[#f4f2ec] stage-frame">
      <div className="stage-card bg-[#0c0e11] text-[#f4f2ec] min-h-screen">
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 pt-28 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Portrait & Quick Actions (Balanced above-the-fold!) */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/14 bg-[#14171c] aspect-[4/5] max-h-[540px] w-full">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.fullName}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/85 via-black/35 to-transparent">
                  <div className="font-display font-bold text-xl text-[#f4f2ec]">
                    {PROFILE.fullName}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-white/70 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ff8c5a]" />
                    {PROFILE.location}
                  </div>
                </div>
              </div>

              {/* Action Buttons (All working — no dead # links!) */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f4f2ec] text-[#0c0e11] hover:bg-white font-semibold text-sm transition"
                >
                  <Download className="w-4 h-4 text-[#d9461f]" />
                  Resume (PDF)
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.14] border border-white/14 text-[#f4f2ec] font-semibold text-sm transition"
                >
                  <Mail className="w-4 h-4 text-[#34d399]" />
                  Email Me
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-white/85 transition"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-medium text-white/85 transition"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </aside>

            {/* Right Editorial Dossier */}
            <div className="lg:col-span-7 space-y-14">
              {/* Intro */}
              <section className="space-y-5">
                <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-4xl sm:text-6xl">
                  Bridging{' '}
                  <span className="font-serif-accent italic font-normal text-[#ff8c5a]">
                    physical hardware
                  </span>{' '}
                  &amp; digital craft.
                </h1>
                <p className="text-base sm:text-lg text-white/75 leading-relaxed">
                  {PROFILE.bioExtended}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {PROFILE.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-4"
                    >
                      <div className="font-display font-extrabold text-2xl text-[#f4f2ec]">
                        {h.value}
                      </div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/50 mt-1">
                        {h.label}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Experience */}
              <section className="space-y-6 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#34d399]">
                  <Briefcase className="w-3.5 h-3.5" />
                  Professional Experience
                </div>
                <div className="space-y-5">
                  {PROFILE.experiences.map((exp) => (
                    <div
                      key={`${exp.org}-${exp.role}`}
                      className="rounded-2xl bg-[#14171c] border border-white/10 p-5 sm:p-6 space-y-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <h2 className="font-display font-bold text-lg sm:text-xl text-[#f4f2ec]">
                            {exp.role}
                          </h2>
                          <div className="text-sm text-[#ff8c5a] font-medium">
                            {exp.org} · {exp.location}
                          </div>
                        </div>
                        <span className="font-mono-tech text-xs text-white/50">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        {exp.points.map((pt, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-white/70 leading-relaxed flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#34d399] shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Organizational Leadership */}
              <section className="space-y-5 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff8c5a]">
                  <Users className="w-3.5 h-3.5" />
                  Design &amp; Tech Leadership
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROFILE.organizations.map((org) => (
                    <div
                      key={org.org}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-1.5"
                    >
                      <div className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
                        {org.period}
                      </div>
                      <h3 className="font-display font-bold text-base text-[#f4f2ec]">
                        {org.role}
                      </h3>
                      <div className="text-xs font-medium text-[#34d399]">{org.org}</div>
                      <p className="text-xs text-white/65 leading-relaxed pt-1">
                        {org.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="space-y-5 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#34d399]">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Education &amp; Certifications
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROFILE.education.map((edu) => (
                    <div
                      key={edu.school}
                      className="rounded-2xl bg-[#14171c] border border-white/10 p-5 space-y-1.5"
                    >
                      <div className="font-mono-tech text-[11px] text-white/50">{edu.period}</div>
                      <h3 className="font-display font-bold text-base text-[#f4f2ec]">
                        {edu.school}
                      </h3>
                      <div className="text-xs text-[#ff8c5a] font-medium">{edu.degree}</div>
                      <p className="text-xs text-white/65 pt-1">{edu.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Awards */}
              <section className="space-y-5 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#ff8c5a]">
                  <Award className="w-3.5 h-3.5" />
                  Honors &amp; National Awards
                </div>
                <div className="divide-y divide-white/10 border-t border-b border-white/10">
                  {PROFILE.awards.map((aw) => (
                    <div
                      key={aw.title}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm"
                    >
                      <div>
                        <span className="font-medium text-[#f4f2ec]">{aw.title}</span>
                        <span className="text-white/50 text-xs block sm:inline sm:ml-2">
                          — {aw.org}
                        </span>
                      </div>
                      <span className="font-mono-tech text-xs text-[#34d399]">{aw.year}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bottom CTA to Projects */}
              <div className="pt-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#d42b1c] hover:bg-[#9e1a0e] text-[#f5f5f0] font-semibold text-sm transition"
                >
                  Projects
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
