import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Linkedin, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import {
  DISCIPLINES,
  HARDWARE_ECOSYSTEM,
} from "./data/personalData";
import { useLivePortfolio } from "./data/useLivePortfolio";
import { AutonomyCurve } from "./components/AutonomyCurve";

export default function App() {
  const {
    profile: PROFILE,
    portraitUrl,
    metrics: METRICS,
    builds: BUILDS,
    milestones: CAREER_TIMELINE,
    credentials: CREDENTIALS,
  } = useLivePortfolio();
  const [activeBuildIndex, setActiveBuildIndex] = useState(0);
  const currentBuild = BUILDS[activeBuildIndex] ?? BUILDS[0];

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#141413]">
      {/* Minimal Swiss Masthead Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#D6D0C4] bg-[#F4F1EA]/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a href="#top" className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
            {PROFILE.fullName}
          </a>

          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-wider text-[#5A564F]">
            <a href="#index" className="hover:text-[#141413] transition">
              01 · Index
            </a>
            <a href="#simulation" className="hover:text-[#141413] transition">
              02 · Simulation
            </a>
            <a href="#practice" className="hover:text-[#141413] transition">
              03 · Practice
            </a>
            <a href="#ledger" className="hover:text-[#141413] transition">
              04 · Ledger
            </a>
            <a href="#contact" className="hover:text-[#141413] transition">
              05 · Contact
            </a>
          </nav>

          <a
            href={PROFILE.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#B45309] hover:text-[#141413] transition"
          >
            Company
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Editorial Hero Spread */}
      <section id="top" className="border-b border-[#D6D0C4]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B665D] mb-8">
            <span>Monograph · Electrical &amp; Solar Engineering</span>
            <span>{PROFILE.location} · Est. 2018</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-6xl sm:text-7xl lg:text-[84px] leading-[0.94] tracking-tight text-[#141413] mb-7">
                Precision solar &amp; electrical systems built to endure.
              </h1>
              <p className="text-base sm:text-lg text-[#45423C] leading-relaxed max-w-xl mb-8">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#index"
                  className="inline-flex items-center gap-2 bg-[#141413] px-6 py-3 font-mono text-xs uppercase tracking-wider text-[#F4F1EA] hover:bg-[#B45309] transition"
                >
                  Inspect Dossier
                </a>
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#141413] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] transition"
                >
                  {PROFILE.companyName}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="border border-[#D6D0C4] bg-[#FAF8F4] p-2.5">
                <img
                  src="./images/real-hero-solar.jpg"
                  alt="Solar power system by Engr. Aderoju Oluwatosin Olawuyi"
                  className="w-full aspect-[4/3] object-cover"
                />
                <figcaption className="pt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#6B665D]">
                  <span>Plate 01 · Aderoju Energy Systems LTD</span>
                  <span className="text-[#B45309]">Ibadan &amp; Lagos</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Hairline Metrics Strip */}
          <div className="mt-14 pt-8 border-t border-[#D6D0C4] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS.map((m, idx) => (
              <div key={m.label}>
                <p className="font-mono text-[10px] text-[#7C776E] mb-1">
                  0{idx + 1}
                </p>
                <p className="font-serif text-4xl text-[#141413]">{m.value}</p>
                <p className="text-xs text-[#5A564F] mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 · Interactive Numbered Dossier Index */}
      <section id="index" className="border-b border-[#D6D0C4] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45309] mb-2">
                01 · Selected Works Dossier
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#141413]">
                Commissioned builds &amp; field notes.
              </h2>
            </div>
            <p className="font-mono text-xs text-[#6B665D]">
              Select a row to inspect full engineering log
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Swiss Index Table */}
            <div className="lg:col-span-5 border-t border-[#141413]">
              {BUILDS.map((b, idx) => {
                const selected = idx === activeBuildIndex;
                return (
                  <button
                    key={b.slug}
                    type="button"
                    onClick={() => setActiveBuildIndex(idx)}
                    className={`w-full text-left py-4 px-3 border-b border-[#D6D0C4] transition cursor-pointer flex items-start justify-between gap-4 ${
                      selected
                        ? "bg-[#141413] text-[#F4F1EA]"
                        : "hover:bg-[#EAE5DA] text-[#141413]"
                    }`}
                  >
                    <div>
                      <p
                        className={`font-mono text-[10px] uppercase tracking-wider mb-1 ${
                          selected ? "text-[#F59E0B]" : "text-[#7C776E]"
                        }`}
                      >
                        0{idx + 1} · {b.category} · {b.year}
                      </p>
                      <p className="font-serif text-2xl leading-tight">{b.title}</p>
                      <p
                        className={`font-mono text-[11px] mt-1.5 ${
                          selected ? "text-[#D6D0C4]" : "text-[#5A564F]"
                        }`}
                      >
                        {b.inverterSpec} · {b.storageSpec}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-[11px] shrink-0 mt-1 ${
                        selected ? "text-[#F59E0B]" : "text-[#7C776E]"
                      }`}
                    >
                      {selected ? "ACTIVE" : "VIEW"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Dossier Plate */}
            <div className="lg:col-span-7 border border-[#D6D0C4] bg-[#FAF8F4]">
              <div className="aspect-[16/10] bg-[#141413] overflow-hidden">
                <img
                  src={currentBuild.image}
                  alt={currentBuild.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#6B665D] mb-2">
                  <span className="text-[#B45309] font-semibold">{currentBuild.role}</span>
                  <span>
                    {currentBuild.location} · {currentBuild.year}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#141413] mb-5">
                  {currentBuild.title}
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-[#D6D0C4] font-mono text-xs mb-6">
                  <div>
                    <span className="block text-[10px] text-[#7C776E]">INVERTER</span>
                    <strong className="text-[#141413]">{currentBuild.inverterSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#7C776E]">STORAGE</span>
                    <strong className="text-[#141413]">{currentBuild.storageSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#7C776E]">ARRAY</span>
                    <strong className="text-[#141413]">{currentBuild.solarSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#7C776E]">RESULT</span>
                    <strong className="text-[#15803D]">{currentBuild.outcomeMetric}</strong>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-[#45423C] leading-relaxed mb-6">
                  <p>
                    <strong className="text-[#141413]">Constraints:</strong>{" "}
                    {currentBuild.constraints}
                  </p>
                  <p>
                    <strong className="text-[#141413]">Engineering decisions:</strong>{" "}
                    {currentBuild.engineeringDecisions}
                  </p>
                  <p>
                    <strong className="text-[#141413]">Measured outcome:</strong>{" "}
                    {currentBuild.measuredResult}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5E0D5] text-xs">
                  <div>
                    <p className="font-mono uppercase tracking-wider text-[#7C776E] mb-2">
                      Hardware Stack
                    </p>
                    <ul className="space-y-1.5 text-[#33312C]">
                      {currentBuild.hardwareStack.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#B45309] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono uppercase tracking-wider text-[#7C776E] mb-2">
                      Commissioning Checks
                    </p>
                    <ul className="space-y-1.5 text-[#33312C]">
                      {currentBuild.commissioningChecks.map((check) => (
                        <li key={check} className="flex items-start gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#15803D] shrink-0 mt-0.5" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · Interactive 24-Hour Autonomy Curve */}
      <section id="simulation" className="border-b border-[#D6D0C4] py-16 sm:py-20 bg-[#EFEBE1]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45309] mb-2">
              02 · Autonomy Modeling
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#141413] mb-3">
              Systems sized by 24-hour energy curves, never guesswork.
            </h2>
            <p className="text-sm sm:text-base text-[#4A4741] leading-relaxed">
              Toggle between weather and overnight cooling profiles to inspect how PV yield,
              building load, and LiFePO4 battery state-of-charge balance across a full day.
            </p>
          </div>
          <AutonomyCurve />
        </div>
      </section>

      {/* 03 · Engineering Practice & Standards */}
      <section id="practice" className="border-b border-[#D6D0C4] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45309] mb-2">
            03 · Engineering Practice
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#141413] mb-12 max-w-2xl">
            Four disciplines held to one workmanship standard.
          </h2>

          <div className="grid md:grid-cols-2 border-t border-l border-[#D6D0C4]">
            {DISCIPLINES.map((d, idx) => (
              <div
                key={d.id}
                className="p-7 sm:p-9 border-r border-b border-[#D6D0C4] bg-[#FAF8F4]"
              >
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#7C776E] mb-4">
                  <span>0{idx + 1}</span>
                  <span className="text-[#B45309]">{d.standardsTag}</span>
                </div>
                <h3 className="font-serif text-3xl text-[#141413] mb-3">{d.title}</h3>
                <p className="text-sm text-[#4A4741] leading-relaxed mb-5">{d.summary}</p>
                <ul className="space-y-2 text-xs text-[#33312C] pt-4 border-t border-[#E5E0D5]">
                  {d.focusPoints.map((pt) => (
                    <li key={pt}>— {pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · Career Ledger & Credentials */}
      <section id="ledger" className="border-b border-[#D6D0C4] py-16 sm:py-20 bg-[#EFEBE1]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45309] mb-2">
                04 · Career Ledger
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#141413] mb-5">
                Nine years from first-fix panels to commercial hybrid plants.
              </h2>
              <p className="text-sm sm:text-base text-[#45423C] leading-relaxed mb-10">
                {PROFILE.extendedBio}
              </p>

              <div className="border-t border-[#141413]">
                {CAREER_TIMELINE.map((c) => (
                  <div
                    key={c.period}
                    className="py-6 border-b border-[#D6D0C4] grid sm:grid-cols-12 gap-4"
                  >
                    <div className="sm:col-span-4 font-mono text-xs text-[#B45309]">
                      {c.period}
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="font-serif text-2xl text-[#141413]">{c.role}</h3>
                      <p className="font-mono text-[11px] text-[#6B665D] mb-2">
                        {c.organization}
                      </p>
                      <p className="text-sm text-[#45423C] leading-relaxed">{c.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {portraitUrl ? (
                <figure className="border border-[#D6D0C4] bg-[#FAF8F4] p-2.5">
                  <img
                    src={portraitUrl}
                    alt={PROFILE.fullName}
                    className="w-full aspect-[4/5] object-cover"
                  />
                  <figcaption className="pt-2 px-1 font-mono text-[10px] uppercase tracking-wider text-[#6B665D]">
                    {PROFILE.fullName} · {PROFILE.location}
                  </figcaption>
                </figure>
              ) : (
                <div className="border border-dashed border-[#B5AEA0] bg-[#FAF8F4] p-6">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#B45309] mb-1">
                    Portrait Plate
                  </p>
                  <p className="font-serif text-2xl text-[#141413]">{PROFILE.fullName}</p>
                  <p className="text-xs text-[#6B665D] mt-1">
                    Upload your headshot in the Admin Studio to display it here.
                  </p>
                </div>
              )}

              <div className="border border-[#D6D0C4] bg-[#FAF8F4] p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#7C776E] mb-4">
                  Credentials &amp; Field Standards
                </p>
                <ul className="space-y-2.5 text-sm text-[#33312C]">
                  {CREDENTIALS.map((cred) => (
                    <li key={cred} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#B45309] shrink-0 mt-0.5" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#D6D0C4] bg-[#FAF8F4] p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#7C776E] mb-3">
                  Hardware Ecosystem
                </p>
                <p className="font-mono text-xs leading-7 text-[#45423C]">
                  {HARDWARE_ECOSYSTEM.join("  ·  ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 · Direct Contact & Company Handoff */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 border border-[#D6D0C4] bg-[#FAF8F4] p-8 sm:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B45309] mb-2">
              05 · Direct Correspondence
            </p>
            <h2 className="font-serif text-4xl text-[#141413] mb-3">
              Write to {PROFILE.name} directly.
            </h2>
            <p className="text-sm text-[#4A4741] leading-relaxed mb-7 max-w-lg">
              For engineering consultations, technical partnerships, or speaking inquiries.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 bg-[#141413] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#F4F1EA] hover:bg-[#B45309] transition"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#141413] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] transition"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#D6D0C4] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#45423C] hover:border-[#141413] transition"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#141413] text-[#F4F1EA] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F59E0B] mb-2">
                Installations &amp; Commercial Quotes
              </p>
              <h3 className="font-serif text-3xl mb-3">{PROFILE.companyName}</h3>
              <p className="text-sm text-[#C9C3B8] leading-relaxed mb-8">
                Site audits, turnkey hybrid solar builds, and maintenance contracts are handled
                through my company website.
              </p>
            </div>
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#F4F1EA] px-5 py-3 font-mono text-xs uppercase tracking-wider font-semibold text-[#141413] hover:bg-[#F59E0B] transition"
            >
              Visit Company Website
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#D6D0C4] py-8 font-mono text-[11px] text-[#6B665D]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.title}
          </span>
          <span>{PROFILE.location}</span>
        </div>
      </footer>
    </div>
  );
}
