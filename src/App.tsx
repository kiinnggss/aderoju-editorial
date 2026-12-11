import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, CheckCircle2, Mail, MessageCircle, PlayCircle, ShieldCheck } from "lucide-react";
import {
  DISCIPLINES,
  HARDWARE_ECOSYSTEM,
} from "./data/personalData";
import { HERO_SOLAR_IMG } from "./data/bundledAssets";
import { useLivePortfolio } from "./data/useLivePortfolio";
import { AutonomyCurve } from "./components/AutonomyCurve";

const EDITORIAL_NAV = [
  { id: "index", label: "01 · Index" },
  { id: "simulation", label: "02 · Simulation" },
  { id: "practice", label: "03 · Practice" },
  { id: "ledger", label: "04 · Ledger" },
  { id: "contact", label: "05 · Contact" },
];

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
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const currentBuild = BUILDS[activeBuildIndex] ?? BUILDS[0];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      let current = "";
      for (const item of EDITORIAL_NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 165) current = item.id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#141413]">
      <div className="paper-grain" aria-hidden="true" />

      {/* Minimal Swiss Masthead Navigation */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          isScrolled
            ? "border-[#C7C0B2] bg-[#F4F1EA]/82 backdrop-blur-xl shadow-[0_8px_28px_rgba(20,20,19,0.06)]"
            : "border-[#D6D0C4] bg-[#F4F1EA]/95 backdrop-blur-sm"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "min-h-[54px]" : "min-h-[66px]"
          }`}
        >
          <a href="#top" className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">
            {PROFILE.fullName}
          </a>

          <nav className="hidden md:flex items-center gap-7 font-mono text-[11px] uppercase tracking-wider text-[#5A564F]">
            {EDITORIAL_NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition ${
                  activeSection === item.id ? "text-[#B45309] font-semibold" : "hover:text-[#141413]"
                }`}
              >
                {item.label}
              </a>
            ))}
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
        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[1.5px] w-full origin-left bg-[#B45309] pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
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
              <h1 className="font-serif text-5xl sm:text-7xl lg:text-[82px] leading-[0.96] tracking-tight text-[#141413] mb-6">
                Precision solar &amp; electrical systems built to endure.
              </h1>
              <p className="text-sm sm:text-lg text-[#45423C] leading-relaxed max-w-[64ch] mb-7">
                {PROFILE.bio}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href="#index"
                  className="inline-flex items-center justify-center gap-2 bg-[#141413] px-6 py-3 font-mono text-xs uppercase tracking-wider text-[#F4F1EA] hover:bg-[#B45309] transition"
                >
                  Inspect Dossier
                </a>
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 border border-[#141413] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] transition"
                >
                  {PROFILE.companyName}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[320px] sm:max-w-md lg:max-w-none border border-[#D6D0C4] bg-[#FAF8F4] p-2.5">
                <img
                  src={portraitUrl}
                  alt={PROFILE.fullName}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
                <figcaption className="pt-2.5 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#6B665D]">
                  <span>{PROFILE.name}</span>
                  <span className="text-[#B45309]">Founder &amp; CEO</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Hairline Metrics Strip */}
          <div className="mt-14 pt-8 border-t border-[#D6D0C4] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS.map((m, idx) => (
              <div key={m.label}>
                <p className="font-mono text-[10px] text-[#5C5850] mb-1">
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
                          selected ? "text-[#F59E0B]" : "text-[#5C5850]"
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
                        selected ? "text-[#F59E0B]" : "text-[#5C5850]"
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
              <div className="aspect-[4/4] sm:aspect-[4/3] bg-[#141413] overflow-hidden">
                <img
                  src={currentBuild.image}
                  alt={currentBuild.title}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center"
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
                    <span className="block text-[10px] text-[#5C5850]">INVERTER</span>
                    <strong className="text-[#141413]">{currentBuild.inverterSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#5C5850]">STORAGE</span>
                    <strong className="text-[#141413]">{currentBuild.storageSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#5C5850]">ARRAY</span>
                    <strong className="text-[#141413]">{currentBuild.solarSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#5C5850]">RESULT</span>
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
                    <p className="font-mono uppercase tracking-wider text-[#5C5850] mb-2">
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
                    <p className="font-mono uppercase tracking-wider text-[#5C5850] mb-2">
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
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#5C5850] mb-4">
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
              <p className="text-sm sm:text-base text-[#45423C] leading-relaxed max-w-[64ch] mb-10">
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
              <figure className="border border-[#D6D0C4] bg-[#FAF8F4] p-2.5">
                <img
                  src={HERO_SOLAR_IMG}
                  alt="Solar power installation by Aderoju Energy Systems LTD"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full aspect-[4/4] object-cover"
                />
                <figcaption className="pt-2 px-1 font-mono text-[10px] uppercase tracking-wider text-[#6B665D]">
                  Field Solar Deployment · {PROFILE.companyName}
                </figcaption>
              </figure>

              <div className="border border-[#D6D0C4] bg-[#FAF8F4] p-6">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#5C5850] mb-4">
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
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#5C5850] mb-3">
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
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center justify-center gap-2 bg-[#141413] px-5 py-3 font-mono text-xs uppercase tracking-wider text-[#F4F1EA] hover:bg-[#B45309] transition"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#141413] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#141413] hover:bg-[#141413] hover:text-[#F4F1EA] transition"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={PROFILE.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#D6D0C4] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#45423C] hover:border-[#141413] transition"
              >
                <PlayCircle className="h-3.5 w-3.5 text-[#B45309]" />
                TikTok ({PROFILE.tiktokHandle})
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

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 items-center justify-center border border-[#141413]/25 bg-[#FAF8F4]/95 text-[#141413] backdrop-blur-sm shadow-sm transition-all duration-300 hover:border-[#B45309] hover:text-[#B45309] cursor-pointer ${
          isScrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
