import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";

// Lazy: lottie-web is large, and the page text should not wait for it.

// The bundler hands back the module namespace object for this package's
// default export, so unwrap `.default` when present (plain function
// otherwise) — rendering the namespace object crashes React (#130).
const Lottie = lazy(() =>
  import("lottie-react").then((module) => {
    // CJS interop nests the component two levels deep here
    // (module.default.default), so unwrap until we reach the function —
    // handing React the namespace object crashes the page (#306).
    let component = module.default ?? module;

    while (
      component &&
      typeof component === "object" &&
      "default" in component
    ) {
      component = component.default;
    }

    return { default: component };
  }),
);
import {
  ArrowUpRight,
  Calculator,
  CloudUpload,
  Code,
  FileDown,
  GraduationCap,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const FEATURES = [
  {
    icon: Calculator,
    title: "Real-time CGPA",
    desc: "Load your syllabus and see your GPA update instantly as you pick grades.",
  },
  {
    icon: TrendingUp,
    title: "Prediction Engine",
    desc: "Enter a target CGPA and see the average GPA you need in remaining credits.",
  },
  {
    icon: Lightbulb,
    title: "Academic Insights",
    desc: "Spot your strong subjects and the ones quietly dragging your CGPA down.",
  },
  {
    icon: ArrowUpRight,
    title: "Grade Improvement",
    desc: "Simulate retakes and see how much each improved grade moves your CGPA.",
  },
  {
    icon: FileDown,
    title: "PDF & PNG Export",
    desc: "Download a clean summary of your result to share or keep.",
  },
  {
    icon: CloudUpload,
    title: "Auto Save",
    desc: "Your data stays on this device, and syncs to the cloud when you sign in.",
  },
];

export default function AboutPage() {
  // Lottie's autoplay loop ignores the CSS reduced-motion rule, so stop
  // it ourselves and leave the first frame standing in.
  const [reduceMotion, setReduceMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = (event) => setReduceMotion(event.matches);
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }, []);

  return (
    <div className="min-w-0 space-y-5 sm:space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1
          className="text-2xl font-semibold"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--gp-text)",
          }}
        >
          About GradePilot
        </h1>

        <p className="text-sm mt-1" style={{ color: "var(--gp-text-muted)" }}>
          Load your NU syllabus, enter grades, and know exactly where your
          CGPA stands.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="gp-card p-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{
              background: "var(--gp-primary-bg)",
              color: "var(--gp-primary)",
            }}
          >
            <GraduationCap size={20} />
          </div>

          <h2
            className="font-semibold text-lg"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--gp-text)",
            }}
          >
            Our Mission
          </h2>
        </div>

        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--gp-text-muted)" }}
        >
          GradePilot is designed to help university students — especially those
          at National University — take control of their academic journey. By
          combining real-time CGPA calculation, predictive analytics, and
          practical academic insights, we help students make informed decisions
          about their studies, identify weaknesses early, and plan for academic
          success.
        </p>
      </motion.div>

      <div>
        <h2
          className="font-semibold text-base mb-4"
          style={{ color: "var(--gp-text)" }}
        >
          Key Features
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.05,
              }}
              className="gp-card p-4"
            >
              <div
                className="mb-3 flex size-10 items-center justify-center rounded-xl"
                style={{
                  background: "var(--gp-primary-bg)",
                  color: "var(--gp-primary)",
                }}
              >
                <Icon size={19} />
              </div>

              <h3
                className="font-semibold text-sm mb-1"
                style={{ color: "var(--gp-text)" }}
              >
                {title}
              </h3>

              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="gp-card p-5 sm:p-6"
      >
        <h2
          className="font-semibold text-base mb-5"
          style={{ color: "var(--gp-text)" }}
        >
          Developer
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
          <div className="w-full max-w-70 shrink-0 self-center sm:w-56 sm:max-w-none sm:self-start">
            <div
              className="aspect-video w-full overflow-hidden rounded-xl"
              style={{
                background: "var(--gp-surface-2)",
                border: "1px solid var(--gp-border)",
              }}
              aria-hidden="true"
            >
              <Suspense fallback={null}>
                <Lottie
                  path="/animations/developer-coding.json"
                  loop={!reduceMotion}
                  autoplay={!reduceMotion}
                  style={{ width: "100%", height: "100%" }}
                  rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
                />
              </Suspense>
            </div>
            <p
              className="mt-2 text-[11px] leading-snug"
              style={{ color: "var(--gp-text-muted)" }}
            >
              Coding animation by Priyanshu Rijhwani via LottieFiles, with
              elements by Freepik.
            </p>
          </div>

          <div className="flex-1 min-w-0">
            <h3
              className="font-semibold text-lg sm:text-xl"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--gp-text)",
              }}
            >
              Hi, I'm Jonaed Joshim
            </h3>

            <div className="flex flex-wrap gap-2 mt-2 mb-3">
              <div
                className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
                style={{
                  background: "var(--gp-primary-bg)",
                  color: "var(--gp-primary)",
                }}
              >
                <Code size={12} />
                Web Developer
              </div>

              <div
                className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
                style={{
                  background: "var(--gp-surface-2)",
                  color: "var(--gp-text-secondary)",
                  border: "1px solid var(--gp-border)",
                }}
              >
                <Lightbulb size={12} />
                Problem Solving Enthusiast
              </div>
            </div>

            <p
              className="text-sm leading-relaxed mb-4"
              style={{ color: "var(--gp-text-muted)" }}
            >
              I built GradePilot after one too many evenings doing CGPA math
              by hand and wondering what a single F would do to my result.
              It's the tool I wished existed as a student — load your
              syllabus, tap your grades, and see exactly where you stand. No
              spreadsheets, no guesswork.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <a
                href="https://github.com/jonaedjoshim"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{
                  background: "var(--gp-surface-2)",
                  color: "var(--gp-text)",
                  border: "1px solid var(--gp-border)",
                }}
              >
                <FaGithub size={16} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/jonaed-joshim"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{
                  background: "var(--gp-surface-2)",
                  color: "var(--gp-text)",
                  border: "1px solid var(--gp-border)",
                }}
              >
                <FaLinkedin size={16} />
                LinkedIn
              </a>

              <a
                href="https://wa.me/8801316323104"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors"
                style={{
                  background: "var(--gp-surface-2)",
                  color: "var(--gp-text)",
                  border: "1px solid var(--gp-border)",
                }}
              >
                <FaWhatsapp size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
