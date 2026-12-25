import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Info,
  Target,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { Link } from "react-router";
import { useAcademic } from "../hooks/useAcademic";
import { useLanguage } from "../hooks/useLanguage";
import {
  calculateRequiredGPA,
  getPredictionDifficulty,
  predictCGPA,
} from "../lib/predictions";
import { calculateCGPA } from "../lib/calculations";
import { GRADE_POINTS } from "../data/gradeData";

const F_IMPROVEMENT_OPTIONS = ["F", "D", "C", "C+", "B-", "B"];

function formatGPA(value) {
  return Number.isFinite(value) ? value.toFixed(2) : "0.00";
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3">
      <Icon
        size={20}
        className="mt-0.5 shrink-0"
        style={{ color: "var(--gp-primary)" }}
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

function MetricCard({ label, value, description, icon: Icon }) {
  return (
    <div className="gp-card min-w-0 p-5">
      <div className="flex items-start justify-between gap-3">
        <p
          className="text-xs font-medium"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {label}
        </p>

        <Icon size={19} style={{ color: "var(--gp-text-muted)" }} />
      </div>

      <p
        className="gp-tabular-nums mt-3 text-2xl font-semibold"
        style={{ color: "var(--gp-text)" }}
      >
        {value}
      </p>

      <p className="mt-1 text-xs" style={{ color: "var(--gp-text-muted)" }}>
        {description}
      </p>
    </div>
  );
}

export default function PredictionPage() {
  const { t } = useLanguage();
  const { state, dispatch, computed } = useAcademic();

  const { cgpa, totalCredits } = computed;

  const [expectedGPA, setExpectedGPA] = useState(3.5);
  const [futureCredits, setFutureCredits] = useState(18);
  // Assumed grade for failed subjects in predictions. Capped at B (the NU
  // maximum from F); F means "no improvement" — use the actual CGPA.
  const [fImprovementGrade, setFImprovementGrade] = useState("B");

  const targetCGPA = state.targetCGPA;
  const remainingCredits = state.remainingCredits;
  const subjects = state.subjects ?? [];

  // Remaining credits auto-fill from the loaded syllabus: every listed
  // course credit minus the credits already graded. Typing a value in the
  // Remaining Credits field overrides the auto value.
  const loadedTotalCredits = subjects.reduce((sum, subject) => {
    const credit = Number(subject.credit);
    return typeof subject.name === "string" &&
      subject.name.trim() &&
      Number.isFinite(credit) &&
      credit > 0
      ? sum + credit
      : sum;
  }, 0);
  const autoRemainingCredits = Math.max(
    0,
    loadedTotalCredits - totalCredits,
  );
  const effectiveRemainingCredits =
    remainingCredits !== ""
      ? remainingCredits
      : autoRemainingCredits > 0
        ? String(autoRemainingCredits)
        : "";

  // NU improvement from an F is capped at B, so prediction assumes failed
  // subjects improve to the selected grade (default B, the maximum) instead
  // of staying at 0. Selecting F keeps the actual CGPA as the base.
  const failedSubjects = subjects.filter(
    (subject) =>
      subject.grade === "F" &&
      typeof subject.name === "string" &&
      subject.name.trim() &&
      Number(subject.credit) > 0,
  );
  const baseCGPA =
    failedSubjects.length > 0 && fImprovementGrade !== "F"
      ? calculateCGPA(
          subjects.map((subject) =>
            subject.grade === "F"
              ? { ...subject, grade: fImprovementGrade }
              : subject,
          ),
        ).cgpa
      : cgpa;

  const prediction = predictCGPA({
    currentCGPA: baseCGPA,
    completedCredits: totalCredits,
    expectedGPA,
    futureCredits,
  });

  const targetAnalysis = calculateRequiredGPA({
    currentCGPA: baseCGPA,
    completedCredits: totalCredits,
    targetCGPA,
    remainingCredits: effectiveRemainingCredits,
  });

  const difficulty = targetAnalysis
    ? getPredictionDifficulty(targetAnalysis.requiredGPA)
    : null;

  const hasAcademicData = totalCredits > 0;

  const toneColors = {
    success: "var(--gp-success)",
    warning: "var(--gp-warning)",
    danger: "var(--gp-danger)",
    primary: "var(--gp-primary)",
  };

  return (
    <div className="min-w-0 space-y-7">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1
            className="text-2xl font-semibold sm:text-[28px]"
            style={{ color: "var(--gp-text)" }}
          >
            {t("CGPA Prediction Engine")}
          </h1>

          <p
            className="mt-2 max-w-2xl text-sm leading-relaxed"
            style={{ color: "var(--gp-text-muted)" }}
          >
            {t("Explore future academic outcomes and calculate the GPA required to reach your target.")}
          </p>
        </div>

        <Link to="/calculator" className="gp-btn gp-btn-secondary self-start">
          <Calculator size={17} />
          {t("Edit Academic Data")}
        </Link>
      </header>

      {!hasAcademicData && (
        <div
          className="flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between"
          style={{
            background: "var(--gp-primary-bg)",
            borderColor: "var(--gp-border)",
          }}
        >
          <div className="flex items-start gap-3">
            <Info
              size={20}
              className="mt-0.5 shrink-0"
              style={{ color: "var(--gp-primary)" }}
            />

            <div>
              <h2
                className="text-sm font-semibold"
                style={{ color: "var(--gp-text)" }}
              >
                {t("Start with your academic results")}
              </h2>

              <p
                className="mt-1 text-xs leading-relaxed"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {t("Add your completed credits and grades for a meaningful prediction.")}
              </p>
            </div>
          </div>

          <Link to="/calculator" className="gp-btn gp-btn-primary shrink-0">
            {t("Open Calculator")}
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label={t("Current CGPA")}
          value={formatGPA(cgpa)}
          description={
            failedSubjects.length > 0
              ? fImprovementGrade === "F"
                ? t("Based on your actual grades (F subjects unchanged)")
                : t("Prediction assumes F subjects improve to {grade} (max): {value}", {
                    grade: fImprovementGrade,
                    value: formatGPA(baseCGPA),
                  })
              : t("Your existing academic average")
          }
          icon={GraduationCap}
        />

        <MetricCard
          label={t("Completed Credits")}
          value={totalCredits}
          description={t("Credits included in your CGPA")}
          icon={BookOpen}
        />

        <MetricCard
          label={t("Remaining Credits")}
          value={autoRemainingCredits}
          description={t("{loaded} loaded − {completed} completed", {
            loaded: loadedTotalCredits,
            completed: totalCredits,
          })}
          icon={Target}
        />
      </section>

      <section className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-2">
        <div className="gp-card min-w-0 p-5 sm:p-6">
          <SectionHeading
            icon={TrendingUp}
            title={t("What-If Simulator")}
            description={t("See how upcoming results may change your CGPA.")}
          />

          <div className="mt-7 space-y-7">
            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="expected-gpa"
                  className="text-xs font-medium"
                  style={{ color: "var(--gp-text-secondary)" }}
                >
                  {t("Expected GPA")}
                </label>

                <span
                  className="gp-tabular-nums text-sm font-semibold"
                  style={{ color: "var(--gp-primary)" }}
                >
                  {expectedGPA.toFixed(2)}
                </span>
              </div>

              <input
                id="expected-gpa"
                type="range"
                min="0"
                max="4"
                step="0.05"
                value={expectedGPA}
                onChange={(event) => setExpectedGPA(Number(event.target.value))}
                className="w-full cursor-pointer accent-(--gp-primary)"
              />

              <div
                className="mt-2 flex justify-between text-[11px]"
                style={{ color: "var(--gp-text-muted)" }}
              >
                <span>0.00</span>
                <span>4.00</span>
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between gap-3">
                <label
                  htmlFor="future-credits"
                  className="text-xs font-medium"
                  style={{ color: "var(--gp-text-secondary)" }}
                >
                  {t("Upcoming Credits")}
                </label>

                <span
                  className="gp-tabular-nums text-sm font-semibold"
                  style={{ color: "var(--gp-text)" }}
                >
                  {futureCredits}
                </span>
              </div>

              <input
                id="future-credits"
                type="range"
                min="1"
                max="40"
                step="1"
                value={futureCredits}
                onChange={(event) =>
                  setFutureCredits(Number(event.target.value))
                }
                className="w-full cursor-pointer accent-(--gp-primary)"
              />

              <div
                className="mt-2 flex justify-between text-[11px]"
                style={{ color: "var(--gp-text-muted)" }}
              >
                <span>{t("1 credit")}</span>
                <span>{t("40 credits")}</span>
              </div>
            </div>

            {failedSubjects.length > 0 && (
              <div>
                <label
                  htmlFor="f-improvement-grade"
                  className="text-xs font-medium"
                  style={{ color: "var(--gp-text-secondary)" }}
                >
                  {t("If F subjects improve to")}
                </label>

                <select
                  id="f-improvement-grade"
                  value={fImprovementGrade}
                  onChange={(event) => setFImprovementGrade(event.target.value)}
                  className="gp-input mt-2 w-48 cursor-pointer"
                >
                  {F_IMPROVEMENT_OPTIONS.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade === "F"
                        ? t("F — no improvement")
                        : `${grade} · ${GRADE_POINTS[grade].toFixed(2)}`}
                    </option>
                  ))}
                </select>

                <p
                  className="mt-1.5 text-[11px]"
                  style={{ color: "var(--gp-text-muted)" }}
                >
                  {t("NU caps improvement from F at B.")}
                </p>
              </div>
            )}

            <div
              className="rounded-xl border p-5 text-center"
              style={{
                background: "var(--gp-primary-bg)",
                borderColor: "var(--gp-border)",
              }}
            >
              <p
                className="text-xs font-semibold"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {t("Predicted CGPA")}
              </p>

              <p
                className="gp-tabular-nums mt-3 text-4xl font-semibold sm:text-5xl"
                style={{ color: "var(--gp-primary)" }}
              >
                {prediction ? formatGPA(prediction.cgpa) : "—"}
              </p>

              {prediction && (
                <p
                  className="mt-3 text-xs font-medium"
                  style={{
                    color:
                      prediction.change >= 0
                        ? "var(--gp-success)"
                        : "var(--gp-danger)",
                  }}
                >
                  {t("{change} CGPA change", {
                    change: `${prediction.change > 0 ? "+" : ""}${prediction.change.toFixed(2)}`,
                  })}
                </p>
              )}

              <p
                className="mt-2 text-[11px]"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {t("Based on {credits} total credits", { credits: prediction?.totalCredits ?? 0 })}
              </p>

              {failedSubjects.length > 0 &&
                fImprovementGrade !== "F" && (
                  <p
                    className="mt-1 text-[11px]"
                    style={{ color: "var(--gp-text-muted)" }}
                  >
                    {t("Assumes {count} F subject(s) improve to {grade} (the NU maximum from F is B).", {
                      count: failedSubjects.length,
                      grade: fImprovementGrade,
                    })}
                  </p>
                )}
            </div>
          </div>
        </div>

        <div className="gp-card min-w-0 p-5 sm:p-6">
          <SectionHeading
            icon={Target}
            title={t("Target CGPA Analysis")}
            description={t("Calculate the average GPA required for your goal.")}
          />

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="target-cgpa" className="gp-label">
                {t("Target CGPA")}
              </label>

              <input
                id="target-cgpa"
                type="number"
                min="0"
                max="4"
                step="0.01"
                placeholder={t("e.g. 3.50")}
                value={targetCGPA}
                onChange={(event) =>
                  dispatch({
                    type: "SET_TARGET_CGPA",
                    payload: event.target.value,
                  })
                }
                className="gp-input"
              />
            </div>

            <div>
              <label htmlFor="remaining-credits" className="gp-label">
                {t("Remaining Credits")}
              </label>

              <input
                id="remaining-credits"
                type="number"
                min="0"
                step="1"
                placeholder={
                  autoRemainingCredits > 0
                    ? t("Auto: {credits}", { credits: autoRemainingCredits })
                    : t("e.g. 60")
                }
                value={remainingCredits}
                onChange={(event) =>
                  dispatch({
                    type: "SET_REMAINING_CREDITS",
                    payload: event.target.value,
                  })
                }
                className="gp-input"
              />

              {autoRemainingCredits > 0 && (
                <p
                  className="mt-1.5 text-[11px]"
                  style={{ color: "var(--gp-text-muted)" }}
                >
                  {t("Auto from loaded courses: {loaded} total − {completed} completed. Type to override.", {
                    loaded: loadedTotalCredits,
                    completed: totalCredits,
                  })}
                </p>
              )}
            </div>
          </div>

          {targetAnalysis ? (
            <div className="mt-6 space-y-4">
              <div
                className="rounded-xl border p-5"
                style={{
                  background: "var(--gp-surface-2)",
                  borderColor: "var(--gp-border)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--gp-text-muted)" }}
                  >
                    {t("Required Average GPA")}
                  </span>

                  <span
                    className="gp-tabular-nums text-3xl font-semibold"
                    style={{
                      color: toneColors[difficulty.tone],
                    }}
                  >
                    {targetAnalysis.alreadySecured
                      ? "0.00"
                      : formatGPA(targetAnalysis.requiredGPA)}
                  </span>
                </div>

                <div
                  className="mt-4 flex items-center gap-2 border-t pt-4"
                  style={{ borderColor: "var(--gp-border)" }}
                >
                  {targetAnalysis.achievable ? (
                    <CheckCircle2
                      size={18}
                      style={{
                        color: "var(--gp-success)",
                      }}
                    />
                  ) : (
                    <TriangleAlert
                      size={18}
                      style={{
                        color: "var(--gp-danger)",
                      }}
                    />
                  )}

                  <span
                    className="text-xs font-semibold"
                    style={{
                      color: toneColors[difficulty.tone],
                    }}
                  >
                    {t(difficulty.label)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: "var(--gp-border)",
                  }}
                >
                  <p
                    className="text-[11px]"
                    style={{ color: "var(--gp-text-muted)" }}
                  >
                    {t("Maximum Possible CGPA")}
                  </p>

                  <p
                    className="gp-tabular-nums mt-2 text-xl font-semibold"
                    style={{ color: "var(--gp-text)" }}
                  >
                    {formatGPA(targetAnalysis.maximumCGPA)}
                  </p>
                </div>

                <div
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: "var(--gp-border)",
                  }}
                >
                  <p
                    className="text-[11px]"
                    style={{ color: "var(--gp-text-muted)" }}
                  >
                    {t("Minimum Possible CGPA")}
                  </p>

                  <p
                    className="gp-tabular-nums mt-2 text-xl font-semibold"
                    style={{ color: "var(--gp-text)" }}
                  >
                    {formatGPA(targetAnalysis.minimumCGPA)}
                  </p>
                </div>
              </div>

              {!targetAnalysis.achievable && (
                <div
                  className="flex items-start gap-2 rounded-xl p-4 text-xs"
                  style={{
                    background: "var(--gp-danger-bg)",
                    color: "var(--gp-danger)",
                  }}
                >
                  <TriangleAlert size={17} className="shrink-0" />

                  <p>
                    {t("Your target cannot be reached with the remaining credits on a 4.00 scale. Consider adjusting your target or reviewing your academic improvement options.")}
                  </p>
                </div>
              )}

              {targetAnalysis.achievable && (
                <div
                  className="flex items-start gap-2 rounded-xl p-4 text-xs"
                  style={{
                    background: "var(--gp-success-bg)",
                    color: "var(--gp-success)",
                  }}
                >
                  <CheckCircle2 size={17} className="shrink-0" />

                  <p>
                    {t("Your target is mathematically achievable based on the remaining credits. Actual results will depend on your grades.")}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div
              className="mt-6 flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed p-5 text-center"
              style={{
                borderColor: "var(--gp-border)",
              }}
            >
              <Target size={28} style={{ color: "var(--gp-text-muted)" }} />

              <p
                className="mt-3 text-sm font-semibold"
                style={{ color: "var(--gp-text)" }}
              >
                {t("Set your academic goal")}
              </p>

              <p
                className="mt-2 max-w-xs text-xs"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {t("Enter a target CGPA — remaining credits auto-fill from your loaded courses.")}
              </p>
            </div>
          )}
        </div>
      </section>

      <div
        className="flex items-start gap-3 rounded-xl border p-4"
        style={{
          background: "var(--gp-surface)",
          borderColor: "var(--gp-border)",
        }}
      >
        <Info
          size={18}
          className="mt-0.5 shrink-0"
          style={{ color: "var(--gp-primary)" }}
        />

        <p
          className="text-xs leading-relaxed"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {t("Predictions are mathematical estimates based on completed credits, expected grades, and the 4.00 grading scale. They are not guaranteed academic outcomes.")}
        </p>
      </div>
    </div>
  );
}
