import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { DISCIPLINES, HARDWARE_ECOSYSTEM } from "./data/personalData";
import { HERO_SOLAR_IMG } from "./data/bundledAssets";
import { useLivePortfolio } from "./data/useLivePortfolio";
import { AutonomyCurve } from "./components/AutonomyCurve";

const EDITORIAL_NAV = [
  { id: "index", label: "Index" },
  { id: "simulation", label: "Simulation" },
  { id: "practice", label: "Practice" },
  { id: "ledger", label: "Ledger" },
  { id: "contact", label: "Contact" },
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
    <div className="min-h-screen bg-[#F3EEE3] text-[#141413]">
      <div className="paper-grain" aria-hidden="true" />

      {/* Minimal Swiss Masthead Navigation */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ease-out ${
          isScrolled
            ? "border-[#C7C0B2] bg-[#F3EEE3]/90 backdrop-blur-xl"
            : "border-[#D5CEC0] bg-[#F3EEE3]"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-5 sm:px-8 flex items-center justify-between gap-4 transition-all duration-200 ease-out ${
            isScrolled ? "min-h-[54px]" : "min-h-[66px]"
          }`}
        >
          <a href="#top" className="font-serif text-lg sm:text-xl font-semibold tracking-tight">
            {PROFILE.fullName}
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-[#57534B]" aria-label="Primary">
            {EDITORIAL_NAV.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-label={item.label}
                  className={`nav-stable transition-colors duration-150 ${
                    active
                      ? "text-[#C64517] font-semibold"
                      : "font-medium hover:text-[#141413] hover:underline"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={PROFILE.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#141413] hover:text-[#C64517] hover:underline transition-colors duration-150"
          >
            Company
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[1.5px] w-full origin-left bg-[#C64517] pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </header>

      {/* Editorial Hero Spread */}
      <section id="top" className="border-b border-[#D5CEC0]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-18">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <h1
                className="font-serif font-semibold leading-[0.96] tracking-tight text-[#141413] mb-6"
                style={{ fontSize: "clamp(2.75rem, 6.2vw, 5.15rem)" }}
              >
                Precision solar and electrical systems built to endure
              </h1>
              <p className="text-base sm:text-lg text-[#45423C] leading-relaxed max-w-[64ch] mb-8">
                {PROFILE.bio}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
                <a
                  href={`https://wa.me/${PROFILE.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="press-cta trim-label inline-flex items-center justify-center gap-2 bg-[#C64517] px-6 py-3.5 text-sm font-semibold text-[#FAF7F0] hover:bg-[#AA3A12]"
                >
                  Schedule a site load audit
                </a>
                <a
                  href="#index"
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#141413] hover:text-[#C64517] hover:underline transition-colors duration-150"
                >
                  Inspect commissioned builds
                </a>
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1 px-2 py-2.5 text-sm font-medium text-[#57534B] hover:text-[#141413] hover:underline transition-colors duration-150"
                >
                  {PROFILE.companyName}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="mx-auto max-w-[320px] sm:max-w-md lg:max-w-none border border-[#D5CEC0] bg-[#FAF7F0] p-2.5">
                <img
                  src={portraitUrl}
                  alt={PROFILE.fullName}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full aspect-[4/5] object-cover object-top"
                />
                <figcaption className="pt-2.5 px-1 flex items-center justify-between text-xs text-[#57534B]">
                  <span className="font-medium text-[#141413]">{PROFILE.name}</span>
                  <span className="text-[#C64517]">Founder &amp; CEO · {PROFILE.location}</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Hairline Metrics Strip */}
          <div className="mt-14 pt-8 border-t border-[#D5CEC0] grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS.map((m) => (
              <div key={m.label}>
                <p className="font-serif text-4xl font-semibold text-[#141413] tabular-data">
                  {m.value}
                </p>
                <p className="text-xs text-[#57534B] mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Dossier Index */}
      <section id="index" className="border-b border-[#D5CEC0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2
              className="font-serif font-semibold text-[#141413] leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Commissioned builds and field notes
            </h2>
            <p className="text-xs text-[#57534B]">Select a row to inspect the full engineering log</p>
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
                    className={`w-full text-left py-4 px-3.5 border-b border-[#D5CEC0] transition-colors duration-150 cursor-pointer flex items-start justify-between gap-4 ${
                      selected
                        ? "bg-[#141413] text-[#F3EEE3]"
                        : "hover:bg-[#EAE3D5] text-[#141413]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        className={`font-mono text-[11px] mb-1 tabular-data ${
                          selected ? "text-[#F29D72]" : "text-[#57534B]"
                        }`}
                      >
                        {b.category} · {b.year}
                      </p>
                      <p className="card-title-clamp font-serif text-2xl font-semibold leading-tight">
                        {b.title}
                      </p>
                      <p
                        className={`font-mono text-[11px] mt-1.5 tabular-data ${
                          selected ? "text-[#D5CEC0]" : "text-[#57534B]"
                        }`}
                      >
                        {b.inverterSpec} · {b.storageSpec}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium shrink-0 mt-1 ${
                        selected ? "text-[#F29D72]" : "text-[#57534B]"
                      }`}
                    >
                      {selected ? "Open" : "Inspect"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Dossier Plate */}
            <div className="lg:col-span-7 border border-[#D5CEC0] bg-[#FAF7F0]">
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
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534B] mb-2">
                  <span className="text-[#C64517] font-semibold">{currentBuild.role}</span>
                  <span className="tabular-data">
                    {currentBuild.location} · {currentBuild.year}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#141413] mb-5">
                  {currentBuild.title}
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-y border-[#D5CEC0] text-xs mb-6 tabular-data">
                  <div>
                    <span className="block text-[11px] text-[#57534B]">Inverter</span>
                    <strong className="font-mono text-[#141413]">{currentBuild.inverterSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#57534B]">Storage</span>
                    <strong className="font-mono text-[#141413]">{currentBuild.storageSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#57534B]">Array</span>
                    <strong className="font-mono text-[#141413]">{currentBuild.solarSpec}</strong>
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#57534B]">Result</span>
                    <strong className="font-mono text-[#146C43]">{currentBuild.outcomeMetric}</strong>
                  </div>
                </div>

                <div className="space-y-4 text-sm text-[#45423C] leading-relaxed max-w-[64ch] mb-6">
                  <p>
                    <strong className="text-[#141413]">Constraints.</strong>{" "}
                    {currentBuild.constraints}
                  </p>
                  <p>
                    <strong className="text-[#141413]">Engineering decisions.</strong>{" "}
                    {currentBuild.engineeringDecisions}
                  </p>
                  <p>
                    <strong className="text-[#141413]">Measured outcome.</strong>{" "}
                    {currentBuild.measuredResult}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 pt-5 border-t border-[#E5DFD2] text-xs">
                  <div>
                    <p className="font-semibold text-[#141413] mb-2">Hardware stack</p>
                    <ul className="space-y-1.5 text-[#33312C]">
                      {currentBuild.hardwareStack.map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#C64517] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#141413] mb-2">Commissioning checks</p>
                    <ul className="space-y-1.5 text-[#33312C]">
                      {currentBuild.commissioningChecks.map((check) => (
                        <li key={check} className="flex items-start gap-1.5">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#146C43] shrink-0 mt-0.5" />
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

      {/* Interactive 24-Hour Autonomy Curve */}
      <section id="simulation" className="border-b border-[#D5CEC0] py-16 sm:py-20 bg-[#ECE6D8]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <h2
              className="font-serif font-semibold text-[#141413] leading-tight mb-3"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Systems sized by 24-hour energy curves, never guesswork
            </h2>
            <p className="text-sm sm:text-base text-[#4A4741] leading-relaxed max-w-[64ch]">
              Toggle between weather and overnight cooling profiles to inspect how{" "}
              <abbr title="Photovoltaic">PV</abbr> yield, building load, and LiFePO4 battery
              state-of-charge balance across a full day.
            </p>
          </div>
          <AutonomyCurve />
        </div>
      </section>

      {/* Engineering Practice & Standards */}
      <section id="practice" className="border-b border-[#D5CEC0] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2
            className="font-serif font-semibold text-[#141413] leading-tight mb-12 max-w-2xl"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            Four disciplines held to one workmanship standard
          </h2>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10 border-t border-[#141413] pt-8">
            {DISCIPLINES.map((d) => (
              <div key={d.id} className="pb-8 border-b border-[#D5CEC0]">
                <p className="font-mono text-xs text-[#C64517] mb-2">{d.standardsTag}</p>
                <h3 className="font-serif text-3xl font-semibold text-[#141413] mb-3">{d.title}</h3>
                <p className="narrow-copy text-sm text-[#4A4741] leading-relaxed max-w-[60ch] mb-4">
                  {d.summary}
                </p>
                <ul className="space-y-1.5 text-xs text-[#33312C] pt-3 border-t border-[#E5DFD2]">
                  {d.focusPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#C64517]">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Ledger & Credentials */}
      <section id="ledger" className="border-b border-[#D5CEC0] py-16 sm:py-20 bg-[#ECE6D8]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2
                className="font-serif font-semibold text-[#141413] leading-tight mb-5"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Nine years from first-fix panels to commercial hybrid plants
              </h2>
              <p className="text-sm sm:text-base text-[#45423C] leading-relaxed max-w-[64ch] mb-10">
                {PROFILE.extendedBio}
              </p>

              <div className="border-t border-[#141413]">
                {CAREER_TIMELINE.map((c) => (
                  <div
                    key={c.period}
                    className="py-6 border-b border-[#D5CEC0] grid sm:grid-cols-12 gap-4"
                  >
                    <div className="sm:col-span-4 font-mono text-xs text-[#C64517] tabular-data">
                      {c.period}
                    </div>
                    <div className="sm:col-span-8">
                      <h3 className="font-serif text-2xl font-semibold text-[#141413]">{c.role}</h3>
                      <p className="text-xs text-[#57534B] mb-2">{c.organization}</p>
                      <p className="text-sm text-[#45423C] leading-relaxed max-w-[60ch]">
                        {c.summary}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <figure className="border border-[#D5CEC0] bg-[#FAF7F0] p-2.5">
                <img
                  src={HERO_SOLAR_IMG}
                  alt="Solar power installation by Aderoju Energy Systems LTD"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full aspect-[4/4] object-cover"
                />
                <figcaption className="pt-2 px-1 text-xs text-[#57534B]">
                  Field solar deployment · {PROFILE.companyName}
                </figcaption>
              </figure>

              <div className="border-t border-[#141413] pt-5">
                <p className="text-xs font-semibold text-[#141413] mb-4">
                  Credentials and field standards
                </p>
                <ul className="space-y-2.5 text-sm text-[#33312C]">
                  {CREDENTIALS.map((cred) => (
                    <li key={cred} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#C64517] shrink-0 mt-0.5" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#D5CEC0] pt-5">
                <p className="text-xs font-semibold text-[#141413] mb-3">Hardware ecosystem</p>
                <p className="font-mono text-xs leading-7 text-[#45423C]">
                  {HARDWARE_ECOSYSTEM.join("  ·  ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact & Company Handoff */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 border border-[#D5CEC0] bg-[#FAF7F0] p-8 sm:p-10">
            <h2
              className="font-serif font-semibold text-[#141413] leading-tight mb-3"
              style={{ fontSize: "clamp(2rem, 3.6vw, 2.75rem)" }}
            >
              Write to {PROFILE.name} directly
            </h2>
            <p className="text-sm text-[#4A4741] leading-relaxed mb-7 max-w-[60ch]">
              For engineering consultations, technical partnerships, or speaking inquiries.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="press-cta trim-label inline-flex items-center justify-center gap-2 bg-[#C64517] px-5 py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#AA3A12]"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#141413] hover:text-[#C64517] hover:underline transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={PROFILE.tiktokUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#57534B] hover:text-[#141413] hover:underline transition-colors duration-150"
              >
                <PlayCircle className="h-4 w-4 text-[#C64517]" />
                TikTok ({PROFILE.tiktokHandle})
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#141413] text-[#F3EEE3] p-8 sm:p-10 flex flex-col justify-between border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div>
              <h3 className="font-serif text-3xl font-semibold mb-3">{PROFILE.companyName}</h3>
              <p className="text-sm text-[#C9C3B8] leading-relaxed max-w-[58ch] mb-8">
                Site audits, turnkey hybrid solar builds, and maintenance contracts are handled
                through my company website.
              </p>
            </div>
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="press-cta trim-label inline-flex items-center justify-center gap-2 bg-[#F3EEE3] px-5 py-3 text-sm font-semibold text-[#141413] hover:bg-[#F29D72]"
            >
              Visit company website
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#D5CEC0] py-8 text-xs text-[#57534B]">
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
        className={`press-cta fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 items-center justify-center border border-[#141413]/25 bg-[#FAF7F0]/95 text-[#141413] backdrop-blur-sm transition-all duration-200 ease-out hover:border-[#C64517] hover:text-[#C64517] cursor-pointer ${
          isScrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
