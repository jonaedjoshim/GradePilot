import { useAcademic } from "./useAcademic";
import { useLanguage } from "./useLanguage";
import { translate } from "../lib/i18n.js";
import { GRADE_POINTS } from "../data/gradeData";
import toast from "react-hot-toast";

// The Gemini call happens server-side (api/ai-insights.js) so the API key
// never reaches the browser bundle. When the server has no key configured
// (or the request fails), the local rule-based engine below takes over.

export function useGeminiAI() {
  const { t, language } = useLanguage();
  const { state, dispatch, computed } = useAcademic();

  async function analyzeAcademics() {
    const { subjects, targetCGPA, remainingCredits } = state;
    const validSubjects = subjects.filter(
      (s) =>
        s.name?.trim() &&
        Object.hasOwn(GRADE_POINTS, s.grade) &&
        Number(s.credit) > 0,
    );

    if (validSubjects.length === 0) {
      toast.error(t("Add at least one subject before analyzing"));
      return;
    }

    dispatch({ type: "SET_AI_LOADING", payload: true });

    const payload = {
      currentCGPA: computed.cgpa,
      targetCGPA: parseFloat(targetCGPA) || 3.5,
      completedCredits: computed.totalCredits,
      remainingCredits: parseFloat(remainingCredits) || 0,
      subjects: validSubjects.map((s) => ({
        name: s.name,
        credit: s.credit,
        grade: s.grade,
        gpa: GRADE_POINTS[s.grade] || 0,
      })),
    };

    try {
      const res = await fetch("/api/ai-insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ data: payload }),
      });

      if (!res.ok) {
        throw new Error(`AI request failed: ${res.status}`);
      }

      const data = await res.json();

      if (!data?.result) {
        throw new Error("Invalid AI response");
      }

      dispatch({ type: "SET_AI_INSIGHTS", payload: data.result });
      toast.success(t("AI analysis complete!"));
    } catch {
      // Fallback to local engine
      const result = localAIEngine(payload, language);
      dispatch({ type: "SET_AI_INSIGHTS", payload: result });
      toast.success(t("Analysis complete (local engine)!"));
    }
  }

  return { analyzeAcademics };
}

// Local academic intelligence engine (no API required)
function localAIEngine(
  { currentCGPA, targetCGPA, completedCredits, remainingCredits, subjects },
  language,
) {
  const weakAreas = subjects.filter((s) => s.gpa < 2.75).map((s) => s.name);
  const strongSubjects = subjects
    .filter((s) => s.gpa >= 3.5)
    .map((s) => s.name);
  const hasF = subjects.some((s) => s.grade === "F");
  const avgGpa =
    subjects.reduce((a, b) => a + b.gpa, 0) / (subjects.length || 1);

  // Calculate required GPA for remaining credits
  let requiredGPA = 0;
  if (remainingCredits > 0 && targetCGPA > 0) {
    const totalFuture = completedCredits + remainingCredits;
    requiredGPA =
      (targetCGPA * totalFuture - currentCGPA * completedCredits) /
      remainingCredits;
    requiredGPA = Math.min(4.0, Math.max(0, requiredGPA));
  }

  let status = "Easy";
  if (requiredGPA > 3.75) status = "Very Hard";
  else if (requiredGPA > 3.5) status = "Hard";
  else if (requiredGPA > 3.0) status = "Moderate";

  let riskLevel = "Low";
  if (hasF || currentCGPA < 2.0) riskLevel = "High";
  else if (weakAreas.length >= 2 || currentCGPA < 2.75) riskLevel = "Medium";

  const gap = targetCGPA - currentCGPA;
  const suggestions = [];
  if (hasF)
    suggestions.push(
      translate(language, "Retake failed subjects to recover GPA points immediately."),
    );
  if (weakAreas.length > 0)
    suggestions.push(
      translate(language, "Focus study time on: {subjects}.", {
        subjects: weakAreas.slice(0, 3).join(", "),
      }),
    );
  if (gap > 0.5)
    suggestions.push(translate(language, "Consider enrolling in extra credit hours this semester."));
  if (strongSubjects.length > 0)
    suggestions.push(
      translate(language, "Maintain performance in: {subjects}.", {
        subjects: strongSubjects.slice(0, 2).join(", "),
      }),
    );
  if (avgGpa < 3.0)
    suggestions.push(
      translate(language, "Seek academic counseling for a personalized improvement plan."),
    );
  suggestions.push(translate(language, "Set weekly study goals and track progress consistently."));

  const verdict =
    gap <= 0
      ? translate(language, "You have already achieved your target CGPA. Maintain consistency.")
      : status === "Very Hard"
        ? translate(language, "Target is very ambitious. Significant improvement needed in remaining semesters.")
        : status === "Hard"
          ? translate(language, "Target is achievable with consistent high performance.")
          : translate(language, "Target is realistic. Stay focused and maintain discipline.");

  return {
    status,
    requiredGPA: parseFloat(requiredGPA.toFixed(2)),
    riskLevel,
    weakAreas,
    suggestions,
    verdict,
  };
}
