import { memo } from "react";
import { Trash2 } from "lucide-react";
import { GRADE_LIST, GRADE_POINTS } from "../../data/gradeData";
import { useLanguage } from "../../hooks/useLanguage";

function PresetSubjectRow({
  subject,
  index,
  onGradeChange,
  onRemove,
  canRemove = true,
}) {
  const { t } = useLanguage();
  const isUngraded = !subject.grade;

  return (
    <div
      className="flex min-w-0 flex-col gap-2 rounded-xl border px-3 py-2.5 sm:flex-row sm:items-center sm:gap-3"
      style={{
        background: "var(--gp-surface)",
        borderColor: "var(--gp-border)",
      }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <span
          className="flex size-7 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold"
          style={{
            background: "var(--gp-surface-2)",
            color: "var(--gp-text-muted)",
          }}
        >
          {index + 1}
        </span>

        <span
          className="shrink-0 font-mono text-[11px] font-semibold tracking-wide"
          style={{ color: "var(--gp-primary)" }}
        >
          {subject.courseCode}
        </span>

        <span
          className="line-clamp-2 min-w-0 text-xs font-medium sm:truncate sm:text-sm"
          title={subject.name}
          style={{ color: "var(--gp-text)" }}
        >
          {subject.name}
        </span>

        {subject.nonCredit && (
          <span className="gp-badge gp-badge-warning shrink-0 text-[11px]">
            {t("Non-credit")}
          </span>
        )}

        <span
          className="shrink-0 whitespace-nowrap text-[11px] sm:hidden"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {t("{credit} cr", { credit: Number(subject.credit) || 0 })}
        </span>
      </div>

      <div className="flex items-center gap-1.5 sm:shrink-0 sm:gap-2">
        <span
          className="hidden w-14 whitespace-nowrap text-right text-[11px] sm:block sm:w-16"
          title={subject.nonCredit ? t("Not counted in GPA") : undefined}
          style={{ color: "var(--gp-text-muted)" }}
        >
          {t("{credit} cr", { credit: Number(subject.credit) || 0 })}
        </span>

        <select
          value={subject.grade ?? ""}
          onChange={(event) => onGradeChange(subject.id, event.target.value)}
          data-grade-input
          data-subject-id={subject.id}
          aria-label={t("Grade for {name}", { name: subject.name })}
          className="gp-input w-32 cursor-pointer py-1.5 text-xs sm:w-36"
          style={
            isUngraded
              ? { borderColor: "var(--gp-warning)" }
              : undefined
          }
        >
          <option value="">{t("Select grade")}</option>
          {GRADE_LIST.map((grade) => (
            <option key={grade} value={grade}>
              {grade} · {GRADE_POINTS[grade].toFixed(2)}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => onRemove(subject.id)}
          disabled={!canRemove}
          aria-label={t("Remove {name}", { name: subject.name })}
          title={t("Remove course")}
          className="flex size-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-(--gp-danger-bg) disabled:opacity-30"
          style={{ color: "var(--gp-danger)" }}
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}

export default memo(PresetSubjectRow);
