import { memo, useState } from "react";
import { Trash2 } from "lucide-react";
import { GRADE_LIST, GRADE_POINTS } from "../../data/gradeData";

const MARK_STEPS = [
  ["A+", 80],
  ["A", 75],
  ["A-", 70],
  ["B+", 65],
  ["B", 60],
  ["B-", 55],
  ["C+", 50],
  ["C", 45],
  ["D", 40],
  ["F", 0],
];

function gradeFromMarks(raw) {
  if (raw === "") return "";

  const marks = Number(raw);

  if (!Number.isFinite(marks) || marks < 0 || marks > 100) return "";

  return MARK_STEPS.find(([, minimum]) => marks >= minimum)?.[0] ?? "";
}

function PresetSubjectRow({
  subject,
  index,
  onGradeChange,
  onRemove,
  canRemove = true,
}) {
  const isUngraded = !subject.grade;
  const [marks, setMarks] = useState("");

  const handleMarksChange = (event) => {
    setMarks(event.target.value);
  };

  const commitMarks = () => {
    const grade = gradeFromMarks(marks);

    if (grade) {
      onGradeChange(subject.id, grade);
    }
  };

  const handleMarksKeyDown = (event) => {
    if (event.key === "Enter") {
      event.currentTarget.blur();
    }
  };

  const handleGradeChange = (event) => {
    setMarks("");
    onGradeChange(subject.id, event.target.value);
  };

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
          className="shrink-0 font-mono text-[11px] font-bold tracking-wide"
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
          <span className="gp-badge gp-badge-warning shrink-0 text-[10px]">
            Non-credit
          </span>
        )}

        <span
          className="shrink-0 whitespace-nowrap text-[11px] sm:hidden"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {Number(subject.credit) || 0} cr
        </span>
      </div>

      <div className="flex items-center gap-1.5 sm:shrink-0 sm:gap-2">
        <span
          className="hidden w-14 whitespace-nowrap text-right text-[11px] sm:block sm:w-16"
          title={subject.nonCredit ? "Not counted in GPA" : undefined}
          style={{ color: "var(--gp-text-muted)" }}
        >
          {Number(subject.credit) || 0} cr
        </span>

        <input
          type="number"
          inputMode="numeric"
          min="0"
          max="100"
          step="1"
          value={marks}
          onChange={handleMarksChange}
          onBlur={commitMarks}
          onKeyDown={handleMarksKeyDown}
          placeholder="Marks"
          aria-label={`Marks for ${subject.name} (optional)`}
          title="Optional: enter marks (out of 100) to pick the grade automatically"
          className="gp-input w-14 shrink-0 py-1.5 text-xs sm:w-20"
        />

        <select
          value={subject.grade ?? ""}
          onChange={handleGradeChange}
          data-grade-input
          data-subject-id={subject.id}
          aria-label={`Grade for ${subject.name}`}
          className="gp-input w-32 cursor-pointer py-1.5 text-xs sm:w-36"
          style={
            isUngraded
              ? { borderColor: "var(--gp-warning)" }
              : undefined
          }
        >
          <option value="">Select grade</option>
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
          aria-label={`Remove ${subject.name}`}
          title="Remove course"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-(--gp-danger-bg) disabled:opacity-30"
          style={{ color: "var(--gp-danger)" }}
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}

export default memo(PresetSubjectRow);
