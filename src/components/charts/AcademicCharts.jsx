import { useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GRADE_POINTS } from "../../data/gradeData";

// Grade-ordered steps: strong grades carry the accent, weaker grades fall
// back to neutral steps, and F stays red so failure reads at a glance.
const GRADE_FILLS = {
  "A+": { fill: "var(--gp-primary)", opacity: 1 },
  A: { fill: "var(--gp-primary)", opacity: 0.8 },
  "A-": { fill: "var(--gp-primary)", opacity: 0.6 },
  "B+": { fill: "#737373", opacity: 1 },
  B: { fill: "#737373", opacity: 0.75 },
  "B-": { fill: "#737373", opacity: 0.5 },
  "C+": { fill: "#a3a3a3", opacity: 1 },
  C: { fill: "#a3a3a3", opacity: 0.7 },
  D: { fill: "#a3a3a3", opacity: 0.45 },
  F: { fill: "var(--gp-danger)", opacity: 1 },
};

const tooltipStyle = {
  background: "var(--gp-surface)",
  border: "1px solid var(--gp-border)",
  borderRadius: 12,
  color: "var(--gp-text)",
  fontSize: 12,
  boxShadow: "var(--gp-shadow-card)",
};

function getValidSubjects(subjects) {
  if (!Array.isArray(subjects)) return [];

  return subjects.filter(
    (subject) =>
      subject?.name?.trim() &&
      Object.hasOwn(GRADE_POINTS, subject.grade) &&
      Number(subject.credit) > 0,
  );
}

function shortenLabel(value, length = 12) {
  const text = String(value || "");

  return text.length > length ? `${text.slice(0, length)}…` : text;
}

function EmptyChart({
  message = "Add subjects with grades to view analytics.",
}) {
  return (
    <div
      className="flex h-65 items-center justify-center rounded-xl border border-dashed px-5 text-center text-xs sm:text-sm"
      style={{
        borderColor: "var(--gp-border)",
        color: "var(--gp-text-muted)",
      }}
    >
      {message}
    </div>
  );
}

function ChartContainer({ children, label }) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const element = containerRef.current;

    if (!element) return undefined;

    const updateSize = () => {
      const { width, height } = element.getBoundingClientRect();

      setSize((previous) => {
        const nextWidth = Math.floor(width);
        const nextHeight = Math.floor(height);

        if (previous.width === nextWidth && previous.height === nextHeight) {
          return previous;
        }

        return {
          width: nextWidth,
          height: nextHeight,
        };
      });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-65 w-full min-w-0 overflow-hidden"
      role="img"
      aria-label={label}
    >
      {label && <p className="sr-only">{label}</p>}
      {size.width > 0 && size.height > 0
        ? children(size.width, size.height)
        : null}
    </div>
  );
}

export function GradeDistributionChart({ subjects }) {
  const validSubjects = getValidSubjects(subjects);

  const gradeCount = validSubjects.reduce((result, subject) => {
    return {
      ...result,
      [subject.grade]: (result[subject.grade] || 0) + 1,
    };
  }, {});

  const data = Object.entries(gradeCount)
    .map(([grade, count]) => ({
      grade,
      count,
    }))
    .sort(
      (a, b) => (GRADE_POINTS[b.grade] ?? 0) - (GRADE_POINTS[a.grade] ?? 0),
    );

  if (data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ChartContainer
      label={`Grade distribution chart. ${data
        .map((entry) => `${entry.grade}: ${entry.count} subject(s)`)
        .join(", ")}.`}
    >
      {(width, height) => (
        <PieChart width={width} height={height}>
          <Pie
            data={data}
            dataKey="count"
            nameKey="grade"
            cx="50%"
            cy="47%"
            innerRadius={52}
            outerRadius={82}
            paddingAngle={3}
            stroke="none"
          >
            {data.map((entry) => {
              const style = GRADE_FILLS[entry.grade] ?? {
                fill: "var(--gp-primary)",
                opacity: 1,
              };
              return (
                <Cell
                  key={entry.grade}
                  fill={style.fill}
                  fillOpacity={style.opacity}
                />
              );
            })}
          </Pie>

          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [`${value} subjects`, "Count"]}
          />

          <Legend
            verticalAlign="bottom"
            iconSize={10}
            wrapperStyle={{ fontSize: 11, lineHeight: "18px" }}
            formatter={(value) => {
              const entry = data.find((item) => item.grade === value);
              return entry ? `${value} (${entry.count})` : value;
            }}
          />
        </PieChart>
      )}
    </ChartContainer>
  );
}

export function GPATrendChart({ subjects }) {
  const validSubjects = getValidSubjects(subjects);

  const data = validSubjects.reduce(
    (result, subject, index) => {
      const credits = Number(subject.credit);
      const gradePoint = GRADE_POINTS[subject.grade];

      const weightedPoints = result.weightedPoints + gradePoint * credits;

      const accumulatedCredits = result.accumulatedCredits + credits;

      const row = {
        name: `#${index + 1}`,
        subject: subject.name,
        gpa: gradePoint,
        runningGpa: Number((weightedPoints / accumulatedCredits).toFixed(2)),
      };

      return {
        weightedPoints,
        accumulatedCredits,
        rows: [...result.rows, row],
      };
    },
    {
      weightedPoints: 0,
      accumulatedCredits: 0,
      rows: [],
    },
  ).rows;

  if (data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ChartContainer
      label={`GPA trend chart for ${data.length} subject(s). Latest running GPA is ${
        data[data.length - 1]?.runningGpa ?? 0
      }.`}
    >
      {(width, height) => (
        <LineChart
          width={width}
          height={height}
          data={data}
          margin={{
            top: 10,
            right: 15,
            left: -15,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--gp-border)"
            vertical={false}
          />

          <XAxis
            dataKey="name"
            tick={{
              fontSize: 11,
              fill: "var(--gp-text-muted)",
            }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            domain={[0, 4]}
            ticks={[0, 1, 2, 3, 4]}
            tick={{
              fontSize: 11,
              fill: "var(--gp-text-muted)",
            }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            contentStyle={tooltipStyle}
            labelFormatter={(label, payload) =>
              payload?.[0]?.payload?.subject || label
            }
          />

          <Legend wrapperStyle={{ fontSize: 11 }} />

          <Line
            type="monotone"
            dataKey="gpa"
            name="Subject GPA"
            stroke="var(--gp-primary)"
            strokeWidth={2}
            dot={{ r: 3 }}
          />

          <Line
            type="monotone"
            dataKey="runningGpa"
            name="Running GPA"
            stroke="var(--gp-success)"
            strokeWidth={2}
            strokeDasharray="5 4"
            dot={{ r: 3 }}
          />
        </LineChart>
      )}
    </ChartContainer>
  );
}

export function CreditAnalysisChart({ subjects }) {
  const validSubjects = getValidSubjects(subjects);

  const data = validSubjects.map((subject) => ({
    name: shortenLabel(subject.name),
    fullName: subject.name,
    credits: Number(subject.credit),
  }));

  if (data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ChartContainer
      label={`Credits per subject chart. ${data.length} subject(s), ${data.reduce(
        (sum, entry) => sum + entry.credits,
        0,
      )} total credits.`}
    >
      {(width, height) => (
        <BarChart
          width={width}
          height={height}
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -15,
            bottom: 10,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--gp-border)"
            vertical={false}
          />

          <XAxis
            dataKey="name"
            hide={width < 520}
            tick={{
              fontSize: 10,
              fill: "var(--gp-text-muted)",
            }}
            axisLine={false}
            tickLine={false}
            angle={-30}
            textAnchor="end"
            height={64}
            interval={0}
          />

          <YAxis
            allowDecimals={false}
            tick={{
              fontSize: 11,
              fill: "var(--gp-text-muted)",
            }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip contentStyle={tooltipStyle} />

          <Bar
            dataKey="credits"
            name="Credits"
            fill="var(--gp-primary)"
            radius={[5, 5, 0, 0]}
            maxBarSize={44}
          />
        </BarChart>
      )}
    </ChartContainer>
  );
}

export function YearSemesterChart({ subjects }) {
  const validSubjects = getValidSubjects(subjects);

  const groups = validSubjects.reduce((result, subject) => {
    const period = subject.yearSemester || "Uncategorized";

    const previous = result[period] || {
      weightedPoints: 0,
      credits: 0,
    };

    const credits = Number(subject.credit);

    return {
      ...result,
      [period]: {
        weightedPoints:
          previous.weightedPoints + GRADE_POINTS[subject.grade] * credits,
        credits: previous.credits + credits,
      },
    };
  }, {});

  const data = Object.entries(groups).map(([name, values]) => ({
    // Years keep their full name ("1st Year"); only semesters shorten.
    name: name.startsWith("Semester ") ? name.replace("Semester", "Sem") : name,
    fullName: name,
    gpa: Number((values.weightedPoints / values.credits).toFixed(2)),
    credits: values.credits,
  }));

  if (data.length === 0) {
    return <EmptyChart />;
  }

  return (
    <ChartContainer
      label={`GPA by academic period chart. ${data
        .map((entry) => `${entry.fullName}: ${entry.gpa.toFixed(2)} GPA`)
        .join(", ")}.`}
    >
      {(width, height) => (
        <BarChart
          width={width}
          height={height}
          data={data}
          margin={{
            top: 10,
            right: 10,
            left: -15,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--gp-border)"
            vertical={false}
          />

          <XAxis
            dataKey="name"
            tick={{
              fontSize: 11,
              fill: "var(--gp-text-muted)",
            }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            domain={[0, 4]}
            ticks={[0, 1, 2, 3, 4]}
            tick={{
              fontSize: 11,
              fill: "var(--gp-text-muted)",
            }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            contentStyle={tooltipStyle}
            labelFormatter={(label, payload) =>
              payload?.[0]?.payload?.fullName || label
            }
            formatter={(value, name, item) => [
              `${Number(value).toFixed(2)} / 4.00 (${item.payload.credits} credits)`,
              name,
            ]}
          />

          <Bar
            dataKey="gpa"
            name="Period GPA"
            fill="var(--gp-primary)"
            radius={[5, 5, 0, 0]}
            maxBarSize={52}
          >
            <LabelList
              dataKey="gpa"
              position="top"
              formatter={(value) => Number(value).toFixed(2)}
              style={{ fontSize: 11, fill: "var(--gp-text-muted)" }}
            />
          </Bar>
        </BarChart>
      )}
    </ChartContainer>
  );
}
