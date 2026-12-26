import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Helmet } from "react-helmet-async";
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  BookOpen,
  Briefcase,
  Calculator,
  CalendarDays,
  ExternalLink,
  FlaskConical,
  Landmark,
  Languages,
  Leaf,
  Loader2,
  Megaphone,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import {
  NU_DEPARTMENTS,
  NU_FACULTIES,
  NU_PROGRAMME_LABELS,
  getNuDepartment,
  loadNuSyllabus,
} from "../data/nu";
import { useLanguage } from "../hooks/useLanguage";

/**
 * Same key the syllabus loader modal uses to remember the last selection
 * (`src/components/syllabus/SyllabusLoaderModal.jsx`).
 */
const LAST_SELECTION_KEY = "gradepilot_syllabus_last";

function rememberSelection(selection) {
  try {
    const stored = window.localStorage.getItem(LAST_SELECTION_KEY);
    const previous = stored ? JSON.parse(stored) : null;

    window.localStorage.setItem(
      LAST_SELECTION_KEY,
      JSON.stringify({
        ...(previous && typeof previous === "object" ? previous : {}),
        ...selection,
      }),
    );
  } catch {
    // Remembering is optional convenience; the loader still opens.
  }
}

function formatDate(value) {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function countOptionCourses(yearData) {
  return [
    ...(yearData.optionGroups ?? []),
    ...(yearData.exclusiveOptionGroups ?? []),
  ].reduce(
    (sum, group) =>
      sum +
      group.packages.reduce(
        (packageSum, pkg) => packageSum + pkg.courses.length,
        0,
      ),
    0,
  );
}

// Per-department glyph on the index cards; unknown slugs fall back to
// the generic book so a future department never renders a broken tile.
const DEPARTMENT_ICONS = {
  physics: Atom,
  chemistry: FlaskConical,
  bangla: ScrollText,
  english: Languages,
  accounting: Calculator,
  management: Briefcase,
  "finance-and-banking": Landmark,
  marketing: Megaphone,
};

const FACULTY_ICONS = {
  arts: ScrollText,
  "social-science": Landmark,
  science: FlaskConical,
  business: Briefcase,
  "life-earth": Leaf,
};

function DepartmentCard({ department }) {
  const { t } = useLanguage();
  const Icon = DEPARTMENT_ICONS[department.slug] ?? BookOpen;
  return (
    <Link
      to={`/syllabus/${department.slug}`}
      className="gp-card group block p-5 transition-shadow hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            background: "var(--gp-primary-bg)",
            color: "var(--gp-primary)",
          }}
        >
          <Icon size={19} />
        </div>

        <ArrowRight
          size={16}
          className="mt-1 shrink-0 transition-transform group-hover:translate-x-0.5"
          style={{ color: "var(--gp-text-muted)" }}
        />
      </div>

      <h2
        className="mt-3 text-base font-semibold"
        style={{ color: "var(--gp-text)" }}
      >
        {department.title}
      </h2>

      <p className="mt-1 text-xs" style={{ color: "var(--gp-text-muted)" }}>
        {t(NU_PROGRAMME_LABELS[department.programme] ?? "Honours")}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {department.sessions.map((session) => (
          <span
            key={session}
            className="gp-tabular-nums text-xs font-medium"
            style={{ color: "var(--gp-text-muted)" }}
          >
            {session}
          </span>
        ))}
      </div>
    </Link>
  );
}

function SyllabusIndex() {
  const { t } = useLanguage();
  const [selectedFacultyId, setSelectedFacultyId] = useState(null);

  const selectedFaculty = NU_FACULTIES.find(
    (faculty) => faculty.id === selectedFacultyId,
  );
  const selectedDepartments = NU_DEPARTMENTS.filter(
    (department) => department.faculty === selectedFacultyId,
  );

  return (
    <div className="min-w-0 space-y-6">
      <Helmet>
        <title>{t("NU Honours Syllabus & CGPA Calculator — GradePilot")}</title>
        <meta
          name="description"
          content={t(
            "Official National University Honours course lists with codes and credits. Pick your department, load the syllabus and calculate your GPA/CGPA.",
          )}
        />
      </Helmet>

      <header>
        <h1
          className="text-2xl font-semibold sm:text-[28px]"
          style={{ color: "var(--gp-text)" }}
        >
          {t("National University Honours syllabi")}
        </h1>

        <p
          className="mt-2 max-w-2xl text-sm"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {t(
            "Official course lists with codes and credits, taken from nu.ac.bd. Pick your department to see the years available, then load it into the calculator and just select your grades.",
          )}
        </p>

        <p
          className="mt-2 flex items-center gap-1.5 text-[11px]"
          style={{ color: "var(--gp-text-muted)" }}
        >
          <ShieldCheck size={12} />
          {t("Unofficial tool — not affiliated with National University.")}
        </p>
      </header>

      {selectedFaculty ? (
        <section className="space-y-3">
          <button
            type="button"
            onClick={() => setSelectedFacultyId(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: "var(--gp-primary)" }}
          >
            <ArrowLeft size={14} />
            {t("All faculties")}
          </button>

          <h2
            className="text-base font-semibold"
            style={{ color: "var(--gp-text)" }}
          >
            {t(selectedFaculty.title)}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {selectedDepartments.map((department) => (
              <DepartmentCard key={department.slug} department={department} />
            ))}
          </div>
        </section>
      ) : (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {NU_FACULTIES.map((faculty) => {
            const Icon = FACULTY_ICONS[faculty.id] ?? BookOpen;
            const departmentCount = NU_DEPARTMENTS.filter(
              (department) => department.faculty === faculty.id,
            ).length;

            return (
              <button
                key={faculty.id}
                type="button"
                disabled={departmentCount === 0}
                onClick={() => setSelectedFacultyId(faculty.id)}
                aria-pressed={false}
                className="gp-card group block p-5 text-left transition-shadow hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--gp-primary-bg)",
                      color: "var(--gp-primary)",
                    }}
                  >
                    <Icon size={19} />
                  </div>

                  {departmentCount > 0 && (
                    <ArrowRight
                      size={16}
                      className="mt-1 shrink-0 transition-transform group-hover:translate-x-0.5"
                      style={{ color: "var(--gp-text-muted)" }}
                    />
                  )}
                </div>

                <h2
                  className="mt-3 text-base font-semibold"
                  style={{ color: "var(--gp-text)" }}
                >
                  {t(faculty.title)}
                </h2>

                <p
                  className="mt-1 text-xs"
                  style={{ color: "var(--gp-text-muted)" }}
                >
                  {departmentCount > 0
                    ? t("{count} departments", { count: departmentCount })
                    : t("Coming soon")}
                </p>
              </button>
            );
          })}
        </section>
      )}
    </div>
  );
}

function SyllabusDetail({ department }) {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [datasets, setDatasets] = useState(null);

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      department.sessions.map(async (session) => {
        try {
          const dataset = await loadNuSyllabus(department.slug, session);
          return [session, dataset];
        } catch {
          return [session, null];
        }
      }),
    ).then((entries) => {
      if (!cancelled) {
        setDatasets(Object.fromEntries(entries));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [department]);

  const loadYearInCalculator = (session, year) => {
    rememberSelection({
      departmentSlug: department.slug,
      baseSession: session,
      selectedYears: [year],
      sessionByYear: { [year]: session },
      selectedPackages: {},
    });

    navigate(`/calculator?syllabus=${department.slug}`);
  };

  return (
    <div className="min-w-0 space-y-6">
      <Helmet>
        <title>
          {t("{title} NU Honours Syllabus{programme} — GradePilot", {
            title: department.title,
            programme: NU_PROGRAMME_LABELS[department.programme]
              ? ` (${t(NU_PROGRAMME_LABELS[department.programme])})`
              : "",
          })}
        </title>
        <meta
          name="description"
          content={t(
            "{title} Honours syllabus with official course codes and credits (sessions {sessions}). Load it into the free CGPA calculator and just select your grades.",
            {
              title: department.title,
              sessions: department.sessions.join(` ${t("and")} `),
            },
          )}
        />
      </Helmet>

      <header>
        <Link
          to="/syllabus"
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
          style={{ color: "var(--gp-primary)" }}
        >
          <ArrowLeft size={14} />
          {t("All departments")}
        </Link>

        <h1
          className="mt-3 text-2xl font-semibold sm:text-[28px]"
          style={{ color: "var(--gp-text)" }}
        >
          {t("{title} — NU Honours syllabus", { title: department.title })}
        </h1>

        <p className="mt-2 text-sm" style={{ color: "var(--gp-text-muted)" }}>
          {t(
            "{programme} · Course data from official nu.ac.bd syllabus files.",
            {
              programme: t(
                NU_PROGRAMME_LABELS[department.programme] ?? "Honours",
              ),
            },
          )}
        </p>
      </header>

      {!datasets && (
        <p
          className="flex items-center gap-2 text-sm"
          style={{ color: "var(--gp-text-muted)" }}
          role="status"
        >
          <Loader2 size={16} className="animate-spin" />
          {t("Loading syllabus data…")}
        </p>
      )}

      {datasets &&
        department.sessions.map((session) => {
          const dataset = datasets[session];

          if (!dataset) return null;

          return (
            <section key={session} className="space-y-3">
              <h2
                className="text-base font-semibold"
                style={{ color: "var(--gp-text)" }}
              >
                {t(
                  session === "2024-2025"
                    ? "Syllabus {session} (new)"
                    : "Syllabus {session} (old)",
                  { session },
                )}
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {Object.entries(dataset.years).map(([year, yearData]) => {
                  const publishedAt = formatDate(yearData.publishedAt);
                  const optionCount = countOptionCourses(yearData);

                  return (
                    <article key={year} className="gp-card p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className="text-sm font-semibold"
                          style={{ color: "var(--gp-text)" }}
                        >
                          {t(year)}
                        </h3>

                        <span
                          className="gp-tabular-nums text-xs font-semibold"
                          style={{ color: "var(--gp-text-secondary)" }}
                        >
                          {t("{credits} credits", {
                            credits: yearData.totalCredits,
                          })}
                        </span>
                      </div>

                      <p
                        className="mt-2 text-xs"
                        style={{ color: "var(--gp-text-muted)" }}
                      >
                        {t(
                          optionCount > 0
                            ? "{courses} core courses · {options} optional courses to choose from · {marks} marks"
                            : "{courses} core courses · {marks} marks",
                          {
                            courses: (yearData.courses ?? []).length,
                            options: optionCount,
                            marks: yearData.totalMarks,
                          },
                        )}
                      </p>

                      {publishedAt && (
                        <p
                          className="mt-1 flex items-center gap-1.5 text-[11px]"
                          style={{ color: "var(--gp-text-muted)" }}
                        >
                          <CalendarDays size={12} />
                          {t("nu.ac.bd · updated {date}", {
                            date: publishedAt,
                          })}
                        </p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => loadYearInCalculator(session, year)}
                          className="gp-btn gp-btn-primary px-3 py-2 text-xs"
                        >
                          <BookOpen size={14} />
                          {t("Load in calculator")}
                        </button>

                        {yearData.sourceUrl && (
                          <a
                            href={yearData.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold"
                            style={{ color: "var(--gp-primary)" }}
                          >
                            {t("Official source")}
                            <ExternalLink size={13} />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}

      <p
        className="flex items-center gap-1.5 text-[11px]"
        style={{ color: "var(--gp-text-muted)" }}
      >
        <ShieldCheck size={12} />
        {t(
          "Unofficial calculation tool — always confirm your result through your college / NU official notice.",
        )}
      </p>
    </div>
  );
}

export default function SyllabusPage() {
  const { department: slug } = useParams();
  const { t } = useLanguage();

  if (!slug) {
    return <SyllabusIndex />;
  }

  const department = getNuDepartment(slug);

  if (!department) {
    return (
      <div className="min-w-0 space-y-4">
        <h1
          className="text-2xl font-semibold"
          style={{ color: "var(--gp-text)" }}
        >
          {t("Department not found")}
        </h1>

        <p className="text-sm" style={{ color: "var(--gp-text-muted)" }}>
          {t("“{slug}” is not one of the supported NU departments yet.", {
            slug,
          })}
        </p>

        <Link
          to="/syllabus"
          className="gp-btn gp-btn-primary inline-flex"
        >
          <ArrowLeft size={15} />
          {t("Browse departments")}
        </Link>
      </div>
    );
  }

  return <SyllabusDetail department={department} />;
}
