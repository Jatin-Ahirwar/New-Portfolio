import React, {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { resumeData } from "../data/portfolioData";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TABS = [
  { id: "about", label: "About Me" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

const RESOLVED_SKILLS = resumeData.skills.map((skill) => ({
  ...skill,
  src: skill.icon.includes("/")
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}`
    : `https://api.iconify.design/${skill.icon.replace(":", "/")}.svg?color=${skill.filter ? "%23ffffff" : "%237af298"}`,
  fallbackSrc: skill.icon.includes("/")
    ? `https://api.iconify.design/simple-icons:${skill.name
        .toLowerCase()
        .replace(/[\s.+-]/g, "")}.svg?color=%23ffffff`
    : null,
}));

const AboutTab = memo(function AboutTab() {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4"
      id="tab-about"
    >
      <div className="md:col-span-2 bg-white/3 border border-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-1 sm:mb-2">
        <p className="text-[0.85rem] sm:text-[1.05rem] leading-[1.6] sm:leading-[1.7] text-custom-muted">
          {resumeData.about.text}
        </p>
      </div>
      {resumeData.about.info.map((item, i) => (
        <div
          className="bg-white/3 border border-white/5 rounded-lg sm:rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-1 sm:gap-2 transition-colors duration-200 hover:border-custom-accent/30"
          key={i}
        >
          <span className="text-[0.7rem] sm:text-[0.9rem] text-custom-muted font-medium uppercase tracking-wider">
            {item.label}
          </span>
          <span className="text-[0.85rem] sm:text-[1rem] text-custom-main font-semibold truncate">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
});

const ExperienceTab = memo(function ExperienceTab() {
  return (
    <div className="space-y-3 sm:space-y-4" id="tab-experience">
      {resumeData.experience.map((item, i) => (
        <div
          className="group relative bg-white/3 border border-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-colors duration-200 hover:border-custom-accent/30 hover:bg-white/5"
          key={i}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 sm:gap-3 mb-3">
            <span className="inline-block px-2 sm:px-3 py-1 text-[0.65rem] sm:text-[0.75rem] font-bold text-black bg-custom-accent rounded-full w-fit uppercase tracking-wider">
              {item.date}
            </span>
            <span className="text-[0.8rem] sm:text-[1rem] font-semibold text-custom-main/80">
              {item.company}
            </span>
          </div>
          <h4 className="font-heading text-[1rem] sm:text-[1.4rem] text-custom-main font-bold mb-1 sm:mb-2 group-hover:text-custom-accent transition-colors">
            {item.title}
          </h4>
          <p className="text-[0.8rem] sm:text-[0.95rem] text-custom-muted leading-relaxed">
            {item.desc}
          </p>
          {item.highlight && (
            <span className="inline-block mt-2 sm:mt-3 px-2 py-0.5 text-[0.65rem] sm:text-[0.7rem] font-bold text-custom-accent border border-custom-accent/20 rounded uppercase">
              {item.highlight}
            </span>
          )}
        </div>
      ))}
    </div>
  );
});

const SkillsTab = memo(function SkillsTab() {
  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 xl:grid-cols-3 gap-2 sm:gap-3"
      id="tab-skills"
    >
      {RESOLVED_SKILLS.map((skill, i) => (
        <div
          className="flex items-center gap-2 sm:gap-3 bg-white/3 border border-white/5 rounded-lg sm:rounded-xl p-2 sm:p-3 cursor-pointer transition-colors duration-200 hover:bg-white/5 hover:border-custom-accent/20 group"
          key={i}
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 flex items-center justify-center bg-white/5 rounded-md sm:rounded-lg transition-transform duration-200 group-hover:scale-110">
            <img
              src={skill.src}
              alt={skill.name}
              decoding="async"
              className={`w-4 h-4 sm:w-6 sm:h-6 object-contain ${skill.filter ? "brightness-0 invert" : ""}`}
              onError={(e) => {
                if (
                  skill.fallbackSrc &&
                  e.currentTarget.dataset.fallback !== "1"
                ) {
                  e.currentTarget.dataset.fallback = "1";
                  e.currentTarget.src = skill.fallbackSrc;
                } else {
                  e.currentTarget.style.display = "none";
                }
              }}
            />
          </div>
          <span className="text-[0.75rem] sm:text-[0.9rem] font-semibold text-custom-main group-hover:text-custom-accent truncate">
            {skill.name}
          </span>
        </div>
      ))}
    </div>
  );
});

const EducationTab = memo(function EducationTab() {
  return (
    <div className="space-y-3 sm:space-y-4" id="tab-education">
      {resumeData.education.map((item, i) => (
        <div
          className="group bg-white/3 border border-white/5 rounded-xl sm:rounded-2xl p-4 sm:p-6 transition-colors duration-200 hover:border-custom-accent/30"
          key={i}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <span className="text-custom-accent font-bold text-[0.65rem] sm:text-[0.75rem] tracking-widest uppercase">
              {item.date}
            </span>
            {item.highlight && (
              <span className="text-[0.65rem] sm:text-[0.8rem] text-custom-muted bg-white/5 px-2 sm:px-3 py-1 rounded-full w-fit">
                {item.highlight}
              </span>
            )}
          </div>
          <h4 className="font-heading text-[1rem] sm:text-[1.2rem] text-custom-main font-bold mb-1 group-hover:text-custom-accent transition-colors">
            {item.title}
          </h4>
          <p className="text-[0.8rem] sm:text-[0.95rem] text-custom-muted italic leading-snug">
            {item.company}
          </p>
        </div>
      ))}
    </div>
  );
});

const TabButton = memo(function TabButton({ tab, isActive, onSelect }) {
  return (
    <button
      type="button"
      className={`relative whitespace-nowrap lg:whitespace-normal flex-shrink-0 lg:flex-shrink-1 text-center lg:text-left px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-heading text-[0.8rem] sm:text-[1.05rem] font-bold transition-colors duration-200 group overflow-hidden ${
        isActive
          ? "bg-custom-accent text-black shadow-accent-glow"
          : "bg-white/3 text-custom-muted hover:text-custom-main hover:bg-white/5"
      }`}
      onClick={() => onSelect(tab.id)}
    >
      {tab.label}
      {!isActive && (
        <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:translate-x-1">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>
      )}
    </button>
  );
});

const Resume = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : false,
  );
  const sectionRef = useRef(null);
  const contentContainerRef = useRef(null);
  const activeTabRef = useRef("about");
  const stRef = useRef(null);
  const isClickNavRef = useRef(false);
  const overflowRef = useRef(0);
  const unlockCleanupRef = useRef(null);

  // Only update isDesktop when crossing the 1024px breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Measure and cache scrollable overflow only when tab or layout changes (not on every scroll frame)
  useLayoutEffect(() => {
    const container = contentContainerRef.current;
    if (!container) return;

    container.scrollTop = 0;
    const measure = () => {
      overflowRef.current = Math.max(
        0,
        container.scrollHeight - container.clientHeight,
      );
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    return () => ro.disconnect();
  }, [activeTab, isDesktop]);

  // GSAP ScrollTrigger: pin + progressive content reveal (desktop only)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const section = sectionRef.current;
      if (!section) return;

      const st = ScrollTrigger.create({
        trigger: section,
        pin: true,
        pinSpacing: true,
        start: "top top",
        end: "+=300%",
        onUpdate: (self) => {
          if (isClickNavRef.current) return;

          const progress = self.progress;
          const tabIndex = Math.min(
            TABS.length - 1,
            Math.floor(progress * TABS.length),
          );
          const newTab = TABS[tabIndex].id;

          if (activeTabRef.current !== newTab) {
            activeTabRef.current = newTab;
            setActiveTab(newTab);
          }

          const container = contentContainerRef.current;
          const overflow = overflowRef.current;
          if (container && overflow > 0) {
            const subProgress = progress * TABS.length - tabIndex;
            container.scrollTop = overflow * subProgress;
          }
        },
      });

      stRef.current = st;
      return () => {
        st.kill();
        stRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    return () => {
      if (unlockCleanupRef.current) unlockCleanupRef.current();
    };
  }, []);

  // Click a tab → sync scroll position so next scroll continues correctly
  const handleTabClick = useCallback(
    (tabId) => {
      activeTabRef.current = tabId;
      setActiveTab(tabId);

      if (isDesktop && stRef.current) {
        if (unlockCleanupRef.current) {
          unlockCleanupRef.current();
        }

        const st = stRef.current;
        const tabIndex = TABS.findIndex((t) => t.id === tabId);
        const totalDistance = st.end - st.start;
        const targetScroll =
          st.start + totalDistance * ((tabIndex + 0.02) / TABS.length);

        isClickNavRef.current = true;
        window.scrollTo({ top: targetScroll, behavior: "smooth" });

        const unlock = () => {
          if (Math.abs(window.scrollY - targetScroll) < 10) {
            cleanup();
          }
        };

        const timer = setTimeout(() => cleanup(), 800);

        const cleanup = () => {
          isClickNavRef.current = false;
          window.removeEventListener("scroll", unlock);
          clearTimeout(timer);
          unlockCleanupRef.current = null;
        };

        unlockCleanupRef.current = cleanup;
        window.addEventListener("scroll", unlock, { passive: true });
      }
    },
    [isDesktop],
  );

  const currentIndex = TABS.findIndex((t) => t.id === activeTab);

  return (
    <section
      ref={sectionRef}
      id="resume"
      className="relative px-[5%] sm:px-[10%] py-[60px] sm:py-[100px] lg:py-0 overflow-x-clip"
    >
      <div
        className={`max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-8 sm:gap-12 items-start ${
          isDesktop ? "min-h-screen pt-[88px] pb-[32px]" : ""
        }`}
      >
        {/* Left Side: Header & Tabs */}
        <div className="fade-in-scroll opacity-0 translate-y-[30px] transition-all duration-600 ease-out lg:self-center">
          <span className="block text-custom-accent font-heading text-xs font-bold tracking-[4px] uppercase mb-2 lg:mb-3">
            // RESUME
          </span>
          <h2 className="font-heading text-[clamp(1.8rem,5vw,2.8rem)] font-black leading-[1] text-custom-main uppercase mb-6 lg:mb-7 tracking-tight">
            Why Hire <br />
            <span className="relative inline-block text-transparent [-webkit-text-stroke:1px_var(--color-custom-outline)] hover:text-custom-hero hover:[-webkit-text-stroke:1px_transparent] transition-all duration-400 cursor-pointer">
              Me<span className="text-custom-accent">?</span>
            </span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-col gap-2 sm:gap-2.5 pb-1 lg:pb-0">
            {TABS.map((tab) => (
              <TabButton
                key={tab.id}
                tab={tab}
                isActive={activeTab === tab.id}
                onSelect={handleTabClick}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Tab Content (kept mounted & memoized to avoid DOM/image thrashing) */}
        <div className="fade-in-scroll opacity-0 translate-y-[30px] transition-all duration-600 ease-out relative lg:self-center">
          <div
            className={
              isDesktop
                ? "max-h-[calc(100vh-128px)] overflow-y-auto scrollbar-hide rounded-[24px] sm:rounded-[32px]"
                : "min-h-[400px] sm:min-h-[500px]"
            }
            ref={contentContainerRef}
          >
            <div className="bg-transparent sm:bg-custom-surface/60 border-none sm:border sm:border-white/5 rounded-[24px] sm:rounded-[32px] p-0 sm:p-7 lg:p-8 lg:pr-12 min-h-full">
              <div
                className={
                  activeTab === "about"
                    ? "block animate-[fadeIn_0.2s_ease_out]"
                    : "hidden"
                }
              >
                <AboutTab />
              </div>
              <div
                className={
                  activeTab === "experience"
                    ? "block animate-[fadeIn_0.2s_ease_out]"
                    : "hidden"
                }
              >
                <ExperienceTab />
              </div>
              <div
                className={
                  activeTab === "skills"
                    ? "block animate-[fadeIn_0.2s_ease_out]"
                    : "hidden"
                }
              >
                <SkillsTab />
              </div>
              <div
                className={
                  activeTab === "education"
                    ? "block animate-[fadeIn_0.2s_ease_out]"
                    : "hidden"
                }
              >
                <EducationTab />
              </div>
            </div>
          </div>

          {/* Progress dots - desktop only */}
          {isDesktop && (
            <div className="flex flex-col items-center gap-2 absolute right-4 top-1/2 -translate-y-1/2 z-10">
              {TABS.map((tab, i) => (
                <div
                  key={tab.id}
                  className={`rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? "w-2 h-6 bg-custom-accent shadow-accent-glow"
                      : i < currentIndex
                        ? "w-2 h-2 bg-custom-accent/50"
                        : "w-2 h-2 bg-white/15"
                  }`}
                  title={tab.label}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Resume;
