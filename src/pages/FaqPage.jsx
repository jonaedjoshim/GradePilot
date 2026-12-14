import { Link } from "react-router";
import { Helmet } from "react-helmet-async";
import { ArrowRight, ExternalLink, HelpCircle, ShieldCheck } from "lucide-react";
import { GRADE_LIST, GRADE_MARKS, GRADE_POINTS } from "../data/gradeData";

const FAQS = [
  {
    question: "How is my CGPA calculated?",
    answer:
      "GradePilot uses the credit-weighted method: every subject contributes grade point × credit. Add those up and divide by total credits. Example: A (3.75) in a 4-credit course gives 15 points; B+ (3.25) in a 3-credit course gives 9.75. CGPA = (15 + 9.75) ÷ 7 = 3.54. Non-credit courses do not affect your GPA.",
  },
  {
    question: "How do I load my NU Honours courses?",
    answer:
      "Open the Calculator, tap “Load my syllabus”, then choose your department, syllabus session (2024-2025 for students admitted in 2024-25 or later, 2013-2014 for earlier students) and the years you need. Courses appear with their official codes and credits — you only select grades. You can also pick a department from the Syllabus page.",
  },
  {
    question: "I don't know my syllabus session. Which one should I choose?",
    answer:
      "Check your NU registration card. Admission year 2024 or later means the 2024-2025 syllabus; before that usually means 2013-2014. The credit values differ between sessions, so choosing the wrong one changes your GPA.",
  },
  {
    question: "Can I enter marks instead of grades?",
    answer:
      "Yes. On a pre-loaded course there is an optional Marks box. Type your marks (out of 100), press Tab or Enter, and the matching grade is selected automatically using the table below. You can always change the grade manually afterwards.",
  },
  {
    question: "Is GradePilot an official NU result?",
    answer:
      "No. GradePilot is an unofficial calculation tool made for students. Course codes and credits come from official nu.ac.bd syllabus PDFs, but the final result must be confirmed through your college or the official NU result notice.",
  },
  {
    question: "Is my data saved? Do I need an account?",
    answer:
      "You can calculate everything as a guest — your data stays on this device. A free account syncs your data to the cloud so you can continue on another device, unlock PDF export, and use predictions, improvement simulations and insights. PNG export is free without an account.",
  },
  {
    question: "Why does a 0-credit subject not count in CGPA?",
    answer:
      "Some NU courses are non-credit (for example physical education). They are recorded for completeness but carry no credit weight, so they cannot change your GPA or CGPA.",
  },
];

function FaqItem({ question, answer }) {
  return (
    <details className="gp-card group p-5">
      <summary
        className="cursor-pointer list-none text-sm font-semibold sm:text-base"
        style={{ color: "var(--gp-text)" }}
      >
        {question}
      </summary>

      <p
        className="mt-3 text-sm leading-relaxed"
        style={{ color: "var(--gp-text-secondary)" }}
      >
        {answer}
      </p>
    </details>
  );
}

export default function FaqPage() {
  return (
    <div className="min-w-0 space-y-6">
      <Helmet>
        <title>FAQ & NU Grading Scale — GradePilot</title>
        <meta
          name="description"
          content="How NU CGPA is calculated, the official grading scale (marks to grade point), how to load your Honours syllabus, and where official results are published."
        />
      </Helmet>

      <header>
        <span className="gp-badge gp-badge-primary mb-3">
          <HelpCircle size={14} />
          Help & FAQ
        </span>

        <h1
          className="text-2xl font-bold sm:text-[28px]"
          style={{ color: "var(--gp-text)" }}
        >
          Frequently asked questions
        </h1>

        <p className="mt-2 text-sm" style={{ color: "var(--gp-text-muted)" }}>
          How grading works, how to load your syllabus, and where your data
          goes.
        </p>

        <p className="mt-1 text-xs" style={{ color: "var(--gp-text-muted)" }}>
          GPA ক্যালকুলেট করতে ডিপার্টমেন্ট ও সেশন বেছে কোর্স লোড করুন, তারপর
          শুধু গ্রেড দিন।
        </p>
      </header>

      <section className="space-y-3">
        {FAQS.map((faq) => (
          <FaqItem key={faq.question} {...faq} />
        ))}
      </section>

      <section className="gp-card p-5 sm:p-6">
        <h2 className="text-base font-semibold" style={{ color: "var(--gp-text)" }}>
          NU grading scale
        </h2>

        <p className="mt-1 text-xs" style={{ color: "var(--gp-text-muted)" }}>
          Marks you obtained (out of 100) convert to these letter grades and
          grade points.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-96 text-left text-sm">
            <thead>
              <tr style={{ color: "var(--gp-text-muted)" }}>
                <th className="pb-2 pr-4 font-medium">Grade</th>
                <th className="pb-2 pr-4 font-medium">Marks</th>
                <th className="pb-2 font-medium">Grade point</th>
              </tr>
            </thead>

            <tbody>
              {GRADE_LIST.map((grade) => (
                <tr
                  key={grade}
                  className="border-t"
                  style={{ borderColor: "var(--gp-border)" }}
                >
                  <td
                    className="py-2 pr-4 font-semibold"
                    style={{ color: "var(--gp-text)" }}
                  >
                    {grade}
                  </td>
                  <td
                    className="py-2 pr-4"
                    style={{ color: "var(--gp-text-secondary)" }}
                  >
                    {GRADE_MARKS[grade]}
                  </td>
                  <td
                    className="py-2"
                    style={{ color: "var(--gp-text-secondary)" }}
                  >
                    {GRADE_POINTS[grade].toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="gp-card p-5 sm:p-6">
        <h2 className="text-base font-semibold" style={{ color: "var(--gp-text)" }}>
          Official results & notices
        </h2>

        <p className="mt-1 text-sm" style={{ color: "var(--gp-text-secondary)" }}>
          Exam results and syllabus files are published by National University
          on its official website. GradePilot links there only — it never
          publishes official results itself.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="https://www.nu.ac.bd/"
            target="_blank"
            rel="noopener noreferrer"
            className="gp-btn gp-btn-secondary"
          >
            nu.ac.bd
            <ExternalLink size={15} />
          </a>

          <Link to="/syllabus" className="gp-btn gp-btn-primary">
            Browse syllabi
            <ArrowRight size={15} />
          </Link>
        </div>

        <p
          className="mt-4 flex items-center gap-1.5 text-[11px]"
          style={{ color: "var(--gp-text-muted)" }}
        >
          <ShieldCheck size={12} />
          Unofficial tool — not affiliated with National University.
        </p>
      </section>
    </div>
  );
}
