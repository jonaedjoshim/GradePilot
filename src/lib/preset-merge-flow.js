import Swal from "sweetalert2";
import { getStalePresetSubjects, mergePresetForYears } from "./syllabus";

/**
 * Resolve the next subject list for a syllabus load. Reloading a year with a
 * different session or optional package leaves courses that are no longer
 * selected. If any of those still carry a grade, ask whether to replace them
 * or keep them as custom rows; otherwise replace silently.
 */
export async function resolveSyllabusLoad(existingSubjects, incomingRows) {
  const stale = getStalePresetSubjects(existingSubjects, incomingRows);
  const gradedStale = stale.filter((subject) => subject.grade);

  if (gradedStale.length === 0) {
    return mergePresetForYears(existingSubjects, incomingRows, {
      replaceStale: stale.length > 0,
    });
  }

  const result = await Swal.fire({
    title: "Replace previous syllabus courses?",
    text: `${stale.length} course(s) from your previous selection are not in this one, including ${gradedStale.length} graded course(s). Replace them, or keep them as custom subjects.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Replace courses",
    cancelButtonText: "Keep as custom",
    confirmButtonColor: "#4f46e5",
    cancelButtonColor: "#64748b",
  });

  return mergePresetForYears(existingSubjects, incomingRows, {
    replaceStale: result.isConfirmed,
  });
}
