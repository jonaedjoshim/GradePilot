import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { track } from "@vercel/analytics";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Download,
  GraduationCap,
  Image,
  Layers,
  LockKeyhole,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { useAcademic } from "../hooks/useAcademic";
import { useLanguage } from "../hooks/useLanguage";
import { useSession } from "../lib/auth-client";
import { createAuthLink } from "../lib/auth-redirect";
import LoginPromptModal from "../components/auth/LoginPromptModal";
import SubjectRow from "../components/ui/SubjectRow";
import PresetSubjectRow from "../components/ui/PresetSubjectRow";
import SyllabusLoaderModal from "../components/syllabus/SyllabusLoaderModal";
import { getSyllabusProgress } from "../lib/syllabus";
import { resolveSyllabusLoad } from "../lib/preset-merge-flow";
import { GRADE_POINTS, GRADE_MARKS, GRADE_LIST, DEFAULT_SUBJECT } from "../data/gradeData";
import {
  getAcademicPeriods,
  getUniversityConfig,
  UNIVERSITY_TYPES,
} from "../data/universityData";
// exportPDF (jsPDF + canvas rendering) is imported lazily inside the export
// handlers below so it stays out of the calculator's initial chunk.

function getGpaColor(gpa) {
  if (gpa >= 3.5) return "var(--gp-success)";
  if (gpa >= 3) return "var(--gp-primary)";
  if (gpa >= 2.5) return "var(--gp-warning)";
  return "var(--gp-danger)";
}

function getPeriodStats(subjects) {
  const valid = subjects.filter(
    (subject) =>
      subject.name?.trim() &&
      Object.hasOwn(GRADE_POINTS, subject.grade) &&
      Number(subject.credit) > 0,
  );

  const result = valid.reduce(
    (accumulator, subject) => {
      const credits = Number(subject.credit);

      return {
        weightedPoints:
          accumulator.weightedPoints + GRADE_POINTS[subject.grade] * credits,
        credits: accumulator.credits + credits,
      };
    },
    { weightedPoints: 0, credits: 0 },
  );

  return {
    gpa: result.credits ? result.weightedPoints / result.credits : 0,
    credits: result.credits,
    count: valid.length,
  };
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <Icon
        size={20}
        className="mt-0.5 shrink-0"
        style={{ color: "var(--gp-text-muted)" }}
      />

      <div className="min-w-0">
        <h2
          className="text-sm font-semibold sm:text-base"
          style={{ color: "var(--gp-text)" }}
        >
          {title}
        </h2>

        <p className="mt-1 text-xs" style={{ color: "var(--gp-text-muted)" }}>
          {description}
        </p>
      </div>
    </div>
  );
}

function ResultCard({ cgpa, totalCredits }) {
  const { t } = useLanguage();
  const value = Number.isFinite(Number(cgpa)) ? Number(cgpa) : 0;

  const progress = Math.max(0, Math.min(100, (value / 4) * 100));

  return (
    <section className="gp-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p
            className="text-xs font-semibold"
            style={{ color: "var(--gp-text-muted)" }}
          >
            {t("Academic Result")}
          </p>

          <h2
            className="mt-1 text-base font-semibold"
            style={{ color: "var(--gp-text)" }}
          >
            {t("Current CGPA")}
          </h2>
        </div>

        <div
          className="flex size-11 items-center justify-center rounded-xl"
          style={{
            background: "var(--gp-primary-bg)",
            color: "var(--gp-primary)",
          }}
        >
          <GraduationCap size={22} />
        </div>
      </div>

      <div className="mt-7 text-center">
        <span
          className="gp-tabular-nums text-5xl font-semibold tracking-tight"
          style={{ color: getGpaColor(value) }}
        >
          {value.toFixed(2)}
        </span>

        <p className="mt-2 text-xs" style={{ color: "var(--gp-text-muted)" }}>
          {t("Out of 4.00")}
        </p>
      </div>

      <div
        className="mt-6 h-2.5 overflow-hidden rounded-full"
        style={{ background: "var(--gp-surface-2)" }}
      >
        <div
          className="h-full w-full origin-left rounded-full transition-transform duration-300"
          style={{
            transform: `scaleX(${progress / 100})`,
            background: getGpaColor(value),
          }}
        />
      </div>

      <div
        className="mt-5 flex justify-between border-t pt-4 text-xs"
        style={{ borderColor: "var(--gp-border)" }}
      >
        <span style={{ color: "var(--gp-text-muted)" }}>{t("Total Credits")}</span>

        <strong style={{ color: "var(--gp-text)" }}>{totalCredits}</strong>
      </div>
    </section>
  );
}

function SummaryCard({ subjects, totalCredits }) {
  const { t } = useLanguage();
  const valid = subjects.filter(
    (subject) =>
      subject.name?.trim() &&
      Object.hasOwn(GRADE_POINTS, subject.grade) &&
      Number(subject.credit) > 0,
  );

  const average = valid.length
    ? valid.reduce((sum, subject) => sum + GRADE_POINTS[subject.grade], 0) /
      valid.length
    : 0;

  const failed = valid.filter((subject) => subject.grade === "F").length;

  const stats = [
    ["Total Credits", totalCredits],
    ["Subjects", valid.length],
    ["Failed Subjects", failed],
    ["Average Grade Point", average.toFixed(2)],
  ];

  return (
    <section className="gp-card p-5">
      <h2 className="text-sm font-semibold" style={{ color: "var(--gp-text)" }}>
        {t("Result Summary")}
      </h2>

      <div className="mt-5 space-y-4">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span style={{ color: "var(--gp-text-muted)" }}>{t(label)}</span>

            <strong
              style={{
                color:
                  label === "Failed Subjects" && value > 0
                    ? "var(--gp-danger)"
                    : "var(--gp-text)",
              }}
            >
              {value}
            </strong>
          </div>
        ))}
      </div>

      <details
        className="mt-4 border-t pt-4 text-xs"
        style={{ borderColor: "var(--gp-border)" }}
      >
        <summary
          className="cursor-pointer font-semibold"
          style={{ color: "var(--gp-text-secondary)" }}
        >
          {t("NU grading scale")}
        </summary>

        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
          {GRADE_LIST.map((grade) => (
            <div key={grade} className="flex justify-between gap-2">
              <span style={{ color: "var(--gp-text-muted)" }}>{grade}</span>
              <span style={{ color: "var(--gp-text-secondary)" }}>
                {GRADE_MARKS[grade]}
              </span>
            </div>
          ))}
        </div>
      </details>
    </section>
  );
}

function GuestSuggestionCard({ cgpa }) {
  const { t } = useLanguage();
  return (
    <section
      className="relative overflow-hidden rounded-xl border p-5 sm:p-6"
      style={{
        background: "var(--gp-primary-bg)",
        borderColor: "var(--gp-border)",
      }}
    >
      <div className="relative z-10">
        <span className="gp-badge gp-badge-primary">
          {t("Your Next Step")}
        </span>

        <h2
          className="mt-4 text-lg font-semibold"
          style={{ color: "var(--gp-text)" }}
        >
          {t("Want to improve your CGPA?")}
        </h2>

        <p
          className="mt-3 text-xs leading-relaxed"
          style={{ color: "var(--gp-text-secondary)" }}
        >
          {t("Your current calculated CGPA is")}{" "}
          <strong style={{ color: "var(--gp-primary)" }}>
            {cgpa.toFixed(2)}
          </strong>
          {t(". Create a free account to use predictions, improvement simulations, and academic insights.")}
        </p>

        <div className="mt-5 space-y-3">
          {[
            "Explore future CGPA predictions",
            "Simulate better subject grades",
            "Discover academic strengths and weaknesses",
          ].map((benefit) => (
            <div key={benefit} className="flex items-start gap-2">
              <ShieldCheck
                size={16}
                className="shrink-0"
                style={{ color: "var(--gp-primary)" }}
              />

              <span
                className="text-xs"
                style={{ color: "var(--gp-text-secondary)" }}
              >
                {t(benefit)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={createAuthLink("/register", "/prediction")}
            className="gp-btn gp-btn-primary"
          >
            {t("See predictions")}
            <ArrowRight size={16} />
          </Link>

          <Link
            to={createAuthLink("/login", "/prediction")}
            className="gp-btn gp-btn-secondary"
          >
            {t("Sign In")}
          </Link>
        </div>

        <p
          className="mt-4 text-[11px]"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {t("Free to get started. Your current data remains on this device.")}
        </p>
      </div>
    </section>
  );
}

export default function CalculatorPage() {
  const { t } = useLanguage();
  const { state, dispatch, computed } = useAcademic();
  const { data: session, isPending } = useSession();

  const { university, subjects } = state;

  const { cgpa, totalCredits } = computed;

  const [collapsedPeriods, setCollapsedPeriods] = useState({});
  const [manualMode, setManualMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [exportPrompt, setExportPrompt] = useState(null);
  const [searchParams] = useSearchParams();

  // The syllabus browse page links here with ?syllabus=<slug> after storing
  // the chosen department/year in localStorage, so start with the loader open.
  const [syllabusLoaderOpen, setSyllabusLoaderOpen] = useState(() =>
    Boolean(searchParams.get("syllabus")),
  );

  const isAuthenticated = Boolean(session?.user);

  const periods = getAcademicPeriods(university);
  const universityConfig = getUniversityConfig(university);

  const periodLabel =
    university === UNIVERSITY_TYPES.NATIONAL
      ? t("Year-wise")
      : t("Semester-wise");

  const validSubjects = subjects.filter(
    (subject) =>
      subject.name?.trim() &&
      Object.hasOwn(GRADE_POINTS, subject.grade) &&
      Number(subject.credit) > 0,
  );

  const hasAcademicData = validSubjects.length > 0;

  const hasContent = subjects.some(
    (subject) => subject.name?.trim() || subject.courseCode,
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (subject) =>
    !normalizedQuery ||
    `${subject.courseCode ?? ""} ${subject.name ?? ""}`
      .toLowerCase()
      .includes(normalizedQuery);

  const handleUpdate = (id, data) => {
    dispatch({
      type: "UPDATE_SUBJECT",
      payload: { id, data },
    });
  };

  const handleGradeChange = (id, grade) => {
    dispatch({
      type: "UPDATE_SUBJECT",
      payload: { id, data: { grade } },
    });

    if (!grade) return;

    const selects = Array.from(
      document.querySelectorAll("[data-grade-input]"),
    );
    const currentIndex = selects.findIndex(
      (element) => element.dataset.subjectId === id,
    );

    if (currentIndex === -1) return;

    // Jump straight to the next course that still needs a grade.
    selects
      .slice(currentIndex + 1)
      .find((element) => !element.value)
      ?.focus();
  };

  const handleRemove = async (id) => {
    const subject = subjects.find((item) => item.id === id);

    if (subject?.courseCode && subject.grade) {
      const result = await Swal.fire({
        title: t("Remove this graded course?"),
        text: t(
          '"{name}" has grade {grade}. Removing it loses that grade; reloading the syllabus adds it back ungraded.',
          { name: subject.name, grade: subject.grade },
        ),
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#6b6b6b",
        confirmButtonText: t("Remove"),
      });

      if (!result.isConfirmed) return;
    }

    dispatch({
      type: "REMOVE_SUBJECT",
      payload: id,
    });
  };

  const handleAddToPeriod = (period) => {
    dispatch({
      type: "ADD_SUBJECT_WITH_DATA",
      payload: {
        ...DEFAULT_SUBJECT(),
        yearSemester: period,
      },
    });

    toast.success(t("Subject added"), {
      id: "gradepilot-subject",
    });
  };

  const handleSyllabusLoad = async (rows, meta) => {
    if (!rows.length) return;

    const nextSubjects = await resolveSyllabusLoad(subjects, rows);

    dispatch({
      type: "SET_SUBJECTS",
      payload: nextSubjects,
    });

    track("syllabus_loaded", {
      courses: rows.length,
      department: meta?.department ?? "unknown",
    });

    toast.success(
      t("{count} courses loaded — now select your grades", {
        count: rows.length,
      }),
      {
      id: "gradepilot-syllabus-load",
    });
  };

  const handleClearYearPreset = async (period) => {
    const presetInPeriod = subjects.filter(
      (subject) => subject.courseCode && subject.yearSemester === period,
    );

    if (presetInPeriod.length === 0) return;

    const gradedCount = presetInPeriod.filter((subject) => subject.grade).length;

    const result = await Swal.fire({
      title: t("Clear {period} syllabus courses?", { period }),
      text: `${t("This removes {count} preset course(s)", {
        count: presetInPeriod.length,
      })}${gradedCount > 0 ? t(", including {count} graded course(s)", { count: gradedCount }) : ""}${t(". Your custom subjects in this year will stay.")}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b6b6b",
      confirmButtonText: t("Clear courses"),
    });

    if (!result.isConfirmed) return;

    dispatch({
      type: "SET_SUBJECTS",
      payload: subjects.filter(
        (subject) => !(subject.courseCode && subject.yearSemester === period),
      ),
    });

    toast.success(t("{period} preset courses cleared", { period }), {
      id: "gradepilot-clear-year",
    });
  };

  const handleReset = async () => {
    const result = await Swal.fire({
      title: t("Reset academic results?"),
      text: t("This will clear your {university} results.", {
          university: universityConfig.label,
        }),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#171717",
      cancelButtonColor: "#6b6b6b",
      confirmButtonText: t("Reset results"),
    });

    if (result.isConfirmed) {
      dispatch({ type: "RESET" });

      toast.success(t("Academic results reset"), {
        id: "gradepilot-reset",
      });
    }
  };

  const handleExportPDF = () => {
    if (isPending) return;

    if (!isAuthenticated) {
      setExportPrompt("pdf");
      return;
    }

    return toast.promise(
      Promise.resolve()
        .then(async () => {
          const { exportToPDF } = await import("../utils/exportPDF");
          return exportToPDF({
            cgpa,
            totalCredits,
            subjects,
            aiInsights: state.aiInsights,
          });
        })
        .then(() => track("export_pdf")),
      {
        loading: t("Generating PDF..."),
        success: t("PDF exported successfully"),
        error: t("Could not export PDF"),
      },
      {
        id: "gradepilot-export",
      },
    );
  };

  const handleExportImage = () => {
    if (isPending) return;

    return toast.promise(
      Promise.resolve()
        .then(async () => {
          const { exportToImage } = await import("../utils/exportPDF");
          return exportToImage({
            cgpa,
            totalCredits,
            subjects,
          });
        })
        .then(() => track("export_png")),
      {
        loading: t("Generating image..."),
        success: t("Image exported successfully"),
        error: t("Could not export image"),
      },
      {
        id: "gradepilot-export",
      },
    );
  };

  const togglePeriod = (period, collapsed) => {
    setCollapsedPeriods((previous) => ({
      ...previous,
      [period]: !collapsed,
    }));
  };

  return (
    <>
      <div
        id="gradepilot-export-root"
        className="min-w-0 space-y-6 pb-24 sm:space-y-7 lg:pb-0"
      >
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1
              className="text-2xl font-semibold sm:text-[28px]"
              style={{ color: "var(--gp-text)" }}
            >
              {t("GPA & CGPA Calculator")}
            </h1>

            <p
              className="mt-2 text-sm"
              style={{ color: "var(--gp-text-muted)" }}
            >
              {t("Calculate your results using a credit-weighted 4.00 grading scale.")}
            </p>
          </div>
        </header>

        <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-5">
            <section className="gp-card min-w-0 p-4 sm:p-6">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <SectionHeading
                  icon={Layers}
                  title={t("{periodLabel} Results", { periodLabel })}
                  description={t("Manage your {university} academic results.", {
                    university: universityConfig.shortLabel,
                  })}
                />

                <div className="flex flex-wrap items-center gap-2">
                  {hasContent && (
                    <label className="relative">
                      <span className="sr-only">{t("Search courses by name or code")}</span>
                      <Search
                        size={14}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
                        style={{ color: "var(--gp-text-muted)" }}
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder={t("Search course or code")}
                        className="gp-input w-full py-2 pl-8 text-xs sm:w-56"
                      />
                    </label>
                  )}

                  {hasContent && (
                    <span
                      className="gp-tabular-nums text-xs font-semibold"
                      style={{ color: "var(--gp-text-muted)" }}
                    >
                      {t("{graded}/{total} graded", {
                        graded: validSubjects.length,
                        total: subjects.length,
                      })}
                    </span>
                  )}

                  {hasContent && university === UNIVERSITY_TYPES.NATIONAL && (
                    <button
                      type="button"
                      onClick={() => setSyllabusLoaderOpen(true)}
                      className="gp-btn gp-btn-secondary"
                    >
                      <BookOpen size={16} />
                      {t("Change syllabus")}
                    </button>
                  )}
                </div>
              </div>

              {hasContent && university === UNIVERSITY_TYPES.NATIONAL && (
                <p
                  className="mb-4 flex items-center gap-1.5 text-[11px]"
                  style={{ color: "var(--gp-text-muted)" }}
                >
                  <ShieldCheck size={12} />
                  {t("Official nu.ac.bd course data · Unofficial, not affiliated with NU")}
                </p>
              )}

              {!hasContent && !manualMode ? (
                <div
                  className="rounded-xl border border-dashed px-5 py-8 text-center sm:px-10 sm:py-12"
                  style={{ borderColor: "var(--gp-border)" }}
                >
                  <div
                    className="mx-auto flex size-14 items-center justify-center rounded-xl"
                    style={{
                      background: "var(--gp-primary-bg)",
                      color: "var(--gp-primary)",
                    }}
                  >
                    <GraduationCap size={28} />
                  </div>

                  <h2
                    className="mt-4 text-lg font-semibold"
                    style={{ color: "var(--gp-text)" }}
                  >
                    {university === UNIVERSITY_TYPES.NATIONAL
                      ? t("Load your NU syllabus and start grading")
                      : t("Add your first subject")}
                  </h2>

                  <p
                    className="mx-auto mt-2 max-w-md text-sm"
                    style={{ color: "var(--gp-text-muted)" }}
                  >
                    {university === UNIVERSITY_TYPES.NATIONAL
                      ? t("Pick your department and session — every Honours course loads with its official credits, so all you do is choose grades.")
                      : t("Enter your course name, credit and grade. You can add as many subjects per semester as you need.")}
                  </p>

                  {university === UNIVERSITY_TYPES.NATIONAL && (
                    <p
                      className="mx-auto mt-2 max-w-md text-xs"
                      style={{ color: "var(--gp-text-muted)" }}
                    >
                      ডিপার্টমেন্ট ও সেশন বেছে নিন — কোর্সগুলো ক্রেডিটসহ লোড হবে,
                      শুধু গ্রেড দিলেই GPA বের হবে।
                    </p>
                  )}

                  <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    {university === UNIVERSITY_TYPES.NATIONAL && (
                      <button
                        type="button"
                        onClick={() => setSyllabusLoaderOpen(true)}
                        className="gp-btn gp-btn-primary w-full sm:w-auto"
                      >
                        <BookOpen size={17} />
                        {t("Load my syllabus")}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setManualMode(true)}
                      className="gp-btn gp-btn-secondary w-full sm:w-auto"
                    >
                      <Plus size={17} />
                      {t("Add subject manually")}
                    </button>
                  </div>

                  <p
                    className="mt-6 flex items-center justify-center gap-1.5 text-[11px]"
                    style={{ color: "var(--gp-text-muted)" }}
                  >
                    <ShieldCheck size={13} />
                    {t("Official nu.ac.bd course data · Unofficial, not affiliated with NU")}
                  </p>
                </div>
              ) : (
              <div className="space-y-4">
                  {periods.map((period) => {
                    const periodSubjects = subjects.filter(
                      (subject) => subject.yearSemester === period,
                    );

                    if (normalizedQuery && !periodSubjects.some(matchesSearch)) {
                      return null;
                    }

                    const visibleSubjects = periodSubjects.filter(matchesSearch);
                    const stats = getPeriodStats(periodSubjects);
                    const progress = getSyllabusProgress(subjects, period);
                    // Periods without any subject (e.g. the twelve semesters
                    // for non-NU universities) start collapsed; periods with
                    // courses start expanded. User toggles win. Search opens
                    // every matching period.
                    const collapsed = normalizedQuery
                      ? false
                      : (collapsedPeriods[period] ??
                        periodSubjects.length === 0);

                    return (
                      <div
                        key={period}
                        className="min-w-0 overflow-hidden rounded-xl border"
                        style={{ borderColor: "var(--gp-border)" }}
                      >
                        <button
                          type="button"
                          onClick={() => togglePeriod(period, collapsed)}
                          aria-expanded={!collapsed}
                          className="flex w-full items-center justify-between gap-3 p-4 text-left"
                          style={{ background: "var(--gp-surface-2)" }}
                        >
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            {collapsed ? (
                              <ChevronRight size={17} />
                            ) : (
                              <ChevronDown size={17} />
                            )}

                            <span
                              className="truncate text-sm font-semibold"
                              style={{ color: "var(--gp-text)" }}
                            >
                              {t(period)}
                            </span>

                            <span
                              className="gp-tabular-nums text-xs font-semibold"
                              style={{ color: "var(--gp-text-muted)" }}
                            >
                              {stats.count}
                            </span>

                            {progress.total > 0 && (
                              <span
                                className="gp-tabular-nums text-xs font-semibold"
                                style={{
                                  color: progress.complete
                                    ? "var(--gp-success)"
                                    : "var(--gp-warning)",
                                }}
                              >
                                {t(
                                  "{graded}/{total} graded · {gradedCredits}/{totalCredits} cr",
                                  {
                                    graded: progress.graded,
                                    total: progress.total,
                                    gradedCredits: progress.gradedCredits,
                                    totalCredits: progress.totalCredits,
                                  },
                                )}
                              </span>
                            )}
                          </div>

                          <div className="shrink-0 text-right">
                            <p
                              className="text-sm font-semibold"
                              style={{ color: getGpaColor(stats.gpa) }}
                            >
                              {stats.gpa.toFixed(2)}
                            </p>

                            <p
                              className="text-[11px]"
                              style={{ color: "var(--gp-text-muted)" }}
                            >
                              {t("{credits} credits", { credits: stats.credits })}
                            </p>
                          </div>
                        </button>

                        {!collapsed && (
                          <div className="space-y-3 p-3 sm:p-4">
                            {visibleSubjects.length > 0 ? (
                              <div className="space-y-2">
                                {visibleSubjects.map((subject, index) =>
                                  subject.courseCode ? (
                                    <PresetSubjectRow
                                      key={subject.id}
                                      subject={subject}
                                      index={index}
                                      onGradeChange={handleGradeChange}
                                      onRemove={handleRemove}
                                      canRemove={subjects.length > 1}
                                    />
                                  ) : (
                                    <SubjectRow
                                      key={subject.id}
                                      subject={subject}
                                      index={index}
                                      university={university}
                                      onUpdate={handleUpdate}
                                      onRemove={handleRemove}
                                      canRemove={subjects.length > 1}
                                    />
                                  ),
                                )}
                              </div>
                            ) : (
                              <p
                                className="py-4 text-center text-xs"
                                style={{ color: "var(--gp-text-muted)" }}
                              >
                                {t("No subjects added to this period.")}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => handleAddToPeriod(period)}
                                className="gp-btn gp-btn-secondary w-full sm:w-auto"
                              >
                                <Plus size={16} />
                                {t("Add Subject")}
                              </button>

                              {progress.total > 0 && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => setSyllabusLoaderOpen(true)}
                                    className="gp-btn gp-btn-secondary w-full sm:w-auto"
                                  >
                                    <BookOpen size={16} />
                                    {t("Change syllabus")}
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => handleClearYearPreset(period)}
                                    className="gp-btn gp-btn-ghost w-full sm:w-auto"
                                    style={{ color: "var(--gp-danger)" }}
                                  >
                                    {t("Clear this year")}
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {normalizedQuery &&
                    !periods.some((period) =>
                      subjects.some(
                        (subject) =>
                          subject.yearSemester === period &&
                          matchesSearch(subject),
                      ),
                    ) && (
                      <p
                        className="py-6 text-center text-sm"
                        style={{ color: "var(--gp-text-muted)" }}
                      >
                        {t(
                          "No course matches “{query}”. Try a name or a course code.",
                          { query: searchQuery },
                        )}
                      </p>
                    )}

                  <button
                    type="button"
                    onClick={handleReset}
                    className="gp-btn gp-btn-secondary"
                  >
                    <RotateCcw size={16} />
                    {t("Reset All")}
                  </button>
                </div>
              )}
            </section>
          </div>

          <aside className="min-w-0 space-y-5 xl:sticky xl:top-22">
            <ResultCard cgpa={cgpa} totalCredits={totalCredits} />

            <SummaryCard subjects={subjects} totalCredits={totalCredits} />

            {!isPending && !isAuthenticated && hasAcademicData && (
              <GuestSuggestionCard cgpa={cgpa} />
            )}

            {validSubjects.length > 0 && (
              <section className="gp-card p-5">
                <h2
                  className="text-sm font-semibold"
                  style={{ color: "var(--gp-text)" }}
                >
                  {t("{periodLabel} GPA", { periodLabel })}
                </h2>

                <div className="mt-5 space-y-4">
                  {periods.map((period) => {
                    const periodSubjects = subjects.filter(
                      (subject) => subject.yearSemester === period,
                    );

                    const stats = getPeriodStats(periodSubjects);

                    if (!stats.count) return null;

                    return (
                      <div key={period}>
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span style={{ color: "var(--gp-text-muted)" }}>
                            {t(period)}
                          </span>

                          <strong style={{ color: getGpaColor(stats.gpa) }}>
                            {stats.gpa.toFixed(2)}
                          </strong>
                        </div>

                        <div
                          className="h-1.5 overflow-hidden rounded-full"
                          style={{ background: "var(--gp-surface-2)" }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.min(100, (stats.gpa / 4) * 100)}%`,
                              background: getGpaColor(stats.gpa),
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="gp-card p-5">
              <div className="flex items-center justify-between gap-3">
                <h2
                  className="text-sm font-semibold"
                  style={{ color: "var(--gp-text)" }}
                >
                  {t("Export Your Result")}
                </h2>
              </div>

              <p
                className="mt-1 text-xs"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {isAuthenticated
                  ? t("Download your academic summary.")
                  : t("PNG is free. A PDF report needs a free account.")}
              </p>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={handleExportPDF}
                  disabled={!hasAcademicData || isPending}
                  className="gp-btn gp-btn-primary w-full"
                >
                  {!isAuthenticated && <LockKeyhole size={16} />}
                  {isAuthenticated && <Download size={17} />}
                  {t("Export PDF Report")}
                </button>

                <button
                  type="button"
                  onClick={handleExportImage}
                  disabled={!hasAcademicData || isPending}
                  className="gp-btn gp-btn-secondary w-full"
                >
                  <Image size={17} />
                  {t("Export as PNG")}
                </button>
              </div>

              {!isPending && !isAuthenticated && hasAcademicData && (
                <p
                  className="mt-4 text-center text-[11px]"
                  style={{ color: "var(--gp-text-muted)" }}
                >
                  {t("Add a free account for PDF reports and cloud sync")}
                </p>
              )}
            </section>

            <div
              className="rounded-xl border p-5"
              style={{
                background: "var(--gp-primary-bg)",
                borderColor: "var(--gp-border)",
              }}
            >
              <div className="flex items-center gap-2">
                <TrendingUp size={18} style={{ color: "var(--gp-primary)" }} />

                <h3
                  className="text-sm font-semibold"
                  style={{ color: "var(--gp-text)" }}
                >
                  {t("Plan Your Next Result")}
                </h3>
              </div>

              <p
                className="mt-3 text-xs leading-relaxed"
                style={{ color: "var(--gp-text-secondary)" }}
              >
                {t("Explore how future grades could influence your academic performance.")}
              </p>

              <Link
                to="/prediction"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: "var(--gp-primary)" }}
              >
                {t("Explore Prediction")}
                <ArrowRight size={15} />
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {hasAcademicData && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm lg:hidden"
          style={{
            background: "var(--gp-surface)",
            borderColor: "var(--gp-border)",
          }}
        >
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <div>
              <p
                className="text-[11px]"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {t("Your CGPA")}
              </p>

              <p
                className="text-lg font-semibold leading-tight"
                style={{ color: getGpaColor(cgpa) }}
              >
                {cgpa.toFixed(2)}
                <span
                  className="ml-1.5 text-[11px] font-medium"
                  style={{ color: "var(--gp-text-muted)" }}
                >
                  {t("· {totalCredits} cr", { totalCredits })}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportImage}
                disabled={isPending}
                className="gp-btn gp-btn-secondary px-3 py-2 text-xs"
              >
                <Image size={15} />
                {t("PNG")}
              </button>

              <button
                type="button"
                onClick={handleExportPDF}
                disabled={isPending}
                className="gp-btn gp-btn-primary px-3 py-2 text-xs"
              >
                {isAuthenticated ? (
                  <Download size={15} />
                ) : (
                  <LockKeyhole size={15} />
                )}
                {t("PDF")}
              </button>
            </div>
          </div>
        </div>
      )}

      <SyllabusLoaderModal
        open={syllabusLoaderOpen}
        onClose={() => setSyllabusLoaderOpen(false)}
        onLoad={handleSyllabusLoad}
      />

      <LoginPromptModal
        open={Boolean(exportPrompt) && !isAuthenticated}
        onClose={() => setExportPrompt(null)}
        title={t("Want to download your PDF result?")}
        description={t("Sign in to download PDF reports, use CGPA predictions and cloud sync. PNG export stays free.")}
        benefits={[
          t("Download PDF academic reports"),
          t("Keep your data synced across devices"),
          t("Access CGPA predictions and simulations"),
        ]}
        redirect="/calculator"
      />
    </>
  );
}
