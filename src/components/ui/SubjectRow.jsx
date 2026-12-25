import { memo } from "react";
import { Trash2 } from "lucide-react";
import { GRADE_LIST, GRADE_POINTS } from "../../data/gradeData";
import { getAcademicPeriods } from "../../data/universityData";
import { useLanguage } from "../../hooks/useLanguage";

function ReadOnlyField({ label, value, title }) {
  return (
    <div className="min-w-0">
      <span className="gp-label block">{label}</span>
      <div
        className="gp-input flex cursor-not-allowed items-center bg-(--gp-surface-2)"
        title={title ?? value}
      >
        <span className="truncate text-sm" style={{ color: "var(--gp-text)" }}>
          {value}
        </span>
      </div>
    </div>
  );
}

function SubjectRow({
  subject,
  index,
  university,
  onUpdate,
  onRemove,
  canRemove = true,
}) {
  const { t } = useLanguage();
  const periods = getAcademicPeriods(university);
  const inputId = `subject-${subject.id}`;
  const isPreset = Boolean(subject.courseCode);
  const isUngraded = !subject.grade;

  const handleChange = (field) => (event) => {
    const value =
      field === "credit" ? Number(event.target.value) : event.target.value;

    onUpdate(subject.id, { [field]: value });
  };

  return (
    <div
      className="min-w-0 rounded-xl border p-3 sm:p-4"
      style={{
        background: "var(--gp-surface)",
        borderColor: "var(--gp-border)",
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold"
            style={{
              background: "var(--gp-surface-2)",
              color: "var(--gp-text-muted)",
            }}
          >
            {index + 1}
          </span>

          {isPreset ? (
            <span className="flex min-w-0 flex-wrap items-center gap-2">
              <span
                className="font-mono text-xs font-semibold tracking-wide"
                style={{ color: "var(--gp-primary)" }}
              >
                {subject.courseCode}
              </span>
              <span
                className="truncate text-xs font-semibold"
                style={{ color: "var(--gp-text)" }}
                title={subject.name}
              >
                {subject.name}
              </span>
              {subject.nonCredit && (
                <span className="gp-badge gp-badge-warning">{t("Non-credit")}</span>
              )}
              {isUngraded && (
                <span className="gp-badge gp-badge-warning">{t("Not graded")}</span>
              )}
            </span>
          ) : (
            <span
              className="text-xs font-semibold"
              style={{ color: "var(--gp-text-secondary)" }}
            >
              {t("Subject {index}", { index: index + 1 })}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onRemove(subject.id)}
          disabled={!canRemove}
          aria-label={t("Remove subject {index}", { index: index + 1 })}
          title={t("Remove subject")}
          className="flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-(--gp-danger-bg) disabled:opacity-30"
          style={{ color: "var(--gp-danger)" }}
        >
          <Trash2 size={17} />
        </button>
      </div>

      <div className="mt-3 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.5fr)_90px_140px_minmax(0,1fr)]">
        {isPreset ? (
          <ReadOnlyField label={t("Course")} value={subject.name ?? ""} />
        ) : (
          <div className="min-w-0">
            <label htmlFor={`${inputId}-name`} className="gp-label">
              {t("Subject Name")}
            </label>

            <input
              id={`${inputId}-name`}
              type="text"
              value={subject.name ?? ""}
              onChange={handleChange("name")}
              placeholder={t("e.g. Mathematics")}
              autoComplete="off"
              maxLength={150}
              className="gp-input"
            />
          </div>
        )}

        {isPreset ? (
          <ReadOnlyField
            label={t("Credits")}
            value={t("{credit} credits", {
              credit: Number(subject.credit) || 0,
            })}
          />
        ) : (
          <div className="min-w-0">
            <label htmlFor={`${inputId}-credit`} className="gp-label">
              {t("Credits")}
            </label>

            <input
              id={`${inputId}-credit`}
              type="number"
              min="0"
              max="30"
              step="0.5"
              value={subject.credit ?? ""}
              onChange={handleChange("credit")}
              className="gp-input"
            />
          </div>
        )}

        <div className="min-w-0">
          <label htmlFor={`${inputId}-grade`} className="gp-label">
            {t("Grade")}
          </label>

          <select
            id={`${inputId}-grade`}
            value={subject.grade ?? ""}
            onChange={handleChange("grade")}
            className="gp-input cursor-pointer"
          >
            <option value="">{t("Select grade")}</option>
            {GRADE_LIST.map((grade) => (
              <option key={grade} value={grade}>
                {grade} · {GRADE_POINTS[grade].toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        {isPreset ? (
          <ReadOnlyField
            label={t(university === "national" ? "Academic Year" : "Semester")}
            value={t(subject.yearSemester)}
          />
        ) : (
          <div className="min-w-0">
            <label htmlFor={`${inputId}-period`} className="gp-label">
              {t(university === "national" ? "Academic Year" : "Semester")}
            </label>

            <select
              id={`${inputId}-period`}
              value={subject.yearSemester}
              onChange={handleChange("yearSemester")}
              className="gp-input cursor-pointer"
            >
              {periods.map((period) => (
                <option key={period} value={period}>
                  {t(period)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {subject.nonCredit && (
        <p
          className="mt-2 text-[11px]"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {t("Non-credit course — not counted in your GPA.")}
        </p>
      )}

      {!isPreset && Number(subject.credit) === 0 && (
        <p className="mt-2 text-[11px]" style={{ color: "var(--gp-warning)" }}>
          {t("0 credits — this subject is not counted in your GPA.")}
        </p>
      )}
    </div>
  );
}

export default memo(SubjectRow);
