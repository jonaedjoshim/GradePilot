import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, Loader2, X } from "lucide-react";
import { expandPreset, listDepartments, loadSyllabus } from "../../lib/syllabus";
import { NU_FACULTIES, NU_PROGRAMME_LABELS } from "../../data/nu";
import { trapTab } from "../../lib/focus-trap";
import { useLanguage } from "../../hooks/useLanguage";
import { translate } from "../../lib/i18n.js";

const YEAR_ORDER = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

const SESSION_OPTIONS = [
  {
    value: "2024-2025",
    title: "New syllabus (2024-2025)",
    description: "For students admitted in 2024-25 or later. 1st and 2nd Year available for most departments; later years are added as NU publishes them.",
  },
  {
    value: "2013-2014",
    title: "Old syllabus (2013-2014)",
    description: "For students admitted before 2024-25. All four years available.",
  },
  {
    value: "2015-2016",
    title: "Professional syllabus (2015-2016)",
    description:
      "For BBA in Tourism & Hospitality Management students. Semester programme effective from 2015-2016.",
  },
];

function availableYearsFor(datasetsBySession) {
  const years = new Set();
  for (const dataset of Object.values(datasetsBySession)) {
    if (!dataset) continue;
    for (const year of Object.keys(dataset.years)) {
      years.add(year);
    }
  }
  return YEAR_ORDER.filter((year) => years.has(year));
}

function sessionsForYear(datasetsBySession, year) {
  return Object.entries(datasetsBySession)
    .filter(([, dataset]) => dataset?.years?.[year])
    .map(([session]) => session);
}

function packageKey(year, groupId) {
  return `${year}:${groupId}`;
}

const LAST_SELECTION_KEY = "gradepilot_syllabus_last";

function readLastSelection() {
  try {
    const stored = window.localStorage.getItem(LAST_SELECTION_KEY);
    const parsed = stored ? JSON.parse(stored) : null;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

function formatSourceDate(value) {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function SyllabusLoaderModal({ open, onClose, onLoad }) {
  const { t, language } = useLanguage();
  const departments = useMemo(() => listDepartments(), []);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  // Callers pass inline handlers, so depending on onClose in the effect below
  // made it re-run on every parent render (re-focusing the close button and
  // re-registering the key listener while the dialog was open). Keep only the
  // latest handler in a ref and key the effect on `open`.
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const [departmentSlug, setDepartmentSlug] = useState(
    () => readLastSelection()?.departmentSlug ?? "",
  );
  const [selectedFacultyId, setSelectedFacultyId] = useState(() => {
    const slug = readLastSelection()?.departmentSlug ?? "";

    return departments.find((item) => item.slug === slug)?.faculty ?? "";
  });
  const [baseSession, setBaseSession] = useState(
    () => readLastSelection()?.baseSession ?? "2024-2025",
  );
  const [loadedData, setLoadedData] = useState({ slug: "", bySession: {}, error: "" });
  const [selectedYears, setSelectedYears] = useState(
    () => readLastSelection()?.selectedYears ?? [],
  );
  const [sessionByYear, setSessionByYear] = useState(
    () => readLastSelection()?.sessionByYear ?? {},
  );
  const [selectedPackages, setSelectedPackages] = useState(
    () => readLastSelection()?.selectedPackages ?? {},
  );
  const [selectedExclusiveGroups, setSelectedExclusiveGroups] = useState(
    () => readLastSelection()?.selectedExclusiveGroups ?? {},
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      } else {
        trapTab(event, dialogRef.current);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !departmentSlug) {
      return;
    }

    const department = departments.find((item) => item.slug === departmentSlug);
    if (!department) {
      return;
    }

    let cancelled = false;

    Promise.all(
      department.sessions.map(async (session) => {
        try {
          return [session, await loadSyllabus(department.slug, session)];
        } catch {
          return [session, null];
        }
      }),
    )
      .then((entries) => {
        if (cancelled) return;
        setLoadedData({
          slug: departmentSlug,
          bySession: Object.fromEntries(entries),
          error: "",
        });
      })
      .catch(() => {
        if (!cancelled) {
          setLoadedData({
            slug: departmentSlug,
            bySession: {},
            error: translate(
              language,
              "Could not load syllabus data. Please try again.",
            ),
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, departmentSlug, departments, language]);

  const datasetsBySession = useMemo(
    () => (loadedData.slug === departmentSlug ? loadedData.bySession : {}),
    [loadedData, departmentSlug],
  );
  const loading = Boolean(departmentSlug) && loadedData.slug !== departmentSlug;
  const loadError = loadedData.slug === departmentSlug ? loadedData.error : "";

  const availableYears = useMemo(
    () => availableYearsFor(datasetsBySession),
    [datasetsBySession],
  );

  const resolveSessionForYear = (year) => {
    const available = sessionsForYear(datasetsBySession, year);
    if (available.length === 0) return null;
    const preferred = sessionByYear[year] ?? baseSession;
    return available.includes(preferred) ? preferred : available[0];
  };

  const selectedYearData = useMemo(
    () =>
      selectedYears
        .map((year) => {
          const session = resolveSessionForYear(year);
          const dataset = session ? datasetsBySession[session] : null;
          return { year, session, dataset, yearData: dataset?.years?.[year] ?? null };
        })
        .filter((item) => item.yearData),
    // resolveSessionForYear is derived from these three sources
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedYears, sessionByYear, baseSession, datasetsBySession],
  );

  const groupsReady = selectedYearData.every((item) => {
    const regularReady = (item.yearData.optionGroups ?? []).every((group) => {
      const selected = selectedPackages[packageKey(item.year, group.id)] ?? [];
      return selected.length === group.choose;
    });
    const exclusiveGroups = item.yearData.exclusiveOptionGroups ?? [];
    const chosenExclusive = exclusiveGroups.find(
      (group) => group.id === selectedExclusiveGroups[item.year],
    );
    const exclusiveReady =
      exclusiveGroups.length === 0 ||
      (Boolean(chosenExclusive) &&
        (selectedPackages[packageKey(item.year, chosenExclusive.id)] ?? [])
          .length === chosenExclusive.choose);

    return regularReady && exclusiveReady;
  });

  const preview = useMemo(() => {
    let count = 0;
    let credits = 0;

    for (const { year, yearData } of selectedYearData) {
      count += yearData.courses.length;
      credits += yearData.courses.reduce((sum, course) => sum + course.credits, 0);

      for (const group of yearData.optionGroups ?? []) {
        const selected = new Set(selectedPackages[packageKey(year, group.id)] ?? []);
        for (const pkg of group.packages) {
          if (!selected.has(pkg.id)) continue;
          count += pkg.courses.length;
          credits += pkg.courses.reduce((sum, course) => sum + course.credits, 0);
        }
      }

      const chosenExclusive = (yearData.exclusiveOptionGroups ?? []).find(
        (group) => group.id === selectedExclusiveGroups[year],
      );
      if (chosenExclusive) {
        const selected = new Set(
          selectedPackages[packageKey(year, chosenExclusive.id)] ?? [],
        );
        for (const pkg of chosenExclusive.packages) {
          if (!selected.has(pkg.id)) continue;
          count += pkg.courses.length;
          credits += pkg.courses.reduce((sum, course) => sum + course.credits, 0);
        }
      }
    }

    return { count, credits };
  }, [selectedYearData, selectedPackages, selectedExclusiveGroups]);

  const canLoad =
    Boolean(departmentSlug) &&
    !loading &&
    selectedYearData.length > 0 &&
    selectedYearData.length === selectedYears.length &&
    groupsReady;

  const handleDepartmentChange = (event) => {
    const slug = event.target.value;

    setDepartmentSlug(slug);
    setSelectedFacultyId(
      departments.find((item) => item.slug === slug)?.faculty ?? "",
    );
    setSelectedYears([]);
    setSessionByYear({});
    setSelectedPackages({});
    setSelectedExclusiveGroups({});
  };

  const handleFacultyChange = (facultyId) => {
    setSelectedFacultyId(facultyId);

    const currentDepartment = departments.find(
      (item) => item.slug === departmentSlug,
    );

    if (currentDepartment?.faculty !== facultyId) {
      setDepartmentSlug("");
      setSelectedYears([]);
      setSessionByYear({});
      setSelectedPackages({});
      setSelectedExclusiveGroups({});
    }
  };

  const handleBaseSessionChange = (session) => {
    setBaseSession(session);
    setSessionByYear({});
    setSelectedPackages({});
    setSelectedExclusiveGroups({});
  };

  const toggleYear = (year) => {
    setSelectedYears((previous) =>
      previous.includes(year)
        ? previous.filter((item) => item !== year)
        : [...previous, year],
    );
  };

  const handleYearSessionChange = (year, session) => {
    setSessionByYear((previous) => ({ ...previous, [year]: session }));
    setSelectedPackages((previous) => {
      const next = { ...previous };
      for (const key of Object.keys(next)) {
        if (key.startsWith(`${year}:`)) {
          delete next[key];
        }
      }
      return next;
    });
    setSelectedExclusiveGroups((previous) => {
      const next = { ...previous };
      delete next[year];
      return next;
    });
  };

  const selectExclusiveGroup = (year, groupId) => {
    setSelectedExclusiveGroups((previous) => ({ ...previous, [year]: groupId }));
    setSelectedPackages((previous) => {
      const next = { ...previous };
      for (const key of Object.keys(next)) {
        if (key.startsWith(`${year}:`) && key !== packageKey(year, groupId)) {
          delete next[key];
        }
      }
      return next;
    });
  };

  const togglePackage = (year, group, packageId) => {
    const key = packageKey(year, group.id);
    setSelectedPackages((previous) => {
      const current = previous[key] ?? [];
      const next = current.includes(packageId)
        ? current.filter((item) => item !== packageId)
        : current.length < group.choose
          ? [...current, packageId]
          : current;
      return { ...previous, [key]: next };
    });
  };

  const renderOptionGroup = (group, item, exclusiveActive = null) => {
    const key = packageKey(item.year, group.id);
    const selected = selectedPackages[key] ?? [];
    const isActive = exclusiveActive === null || exclusiveActive;

    return (
      <div
        key={group.id}
        className={`rounded-xl border p-3 ${isActive ? "" : "opacity-60"}`}
        style={{
          borderColor:
            exclusiveActive === true
              ? "var(--gp-primary)"
              : "var(--gp-border)",
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p className="text-xs font-semibold" style={{ color: "var(--gp-text-secondary)" }}>
            {t(group.label)}
            <span style={{ color: "var(--gp-text-muted)" }}>
              {" "}
              {t("— choose {choose} ({selected}/{choose} selected)", {
                choose: group.choose,
                selected: selected.length,
              })}
            </span>
          </p>

          {exclusiveActive !== null && (
            <button
              type="button"
              aria-pressed={exclusiveActive}
              onClick={() => selectExclusiveGroup(item.year, group.id)}
              className="gp-btn gp-btn-secondary px-2 py-1 text-[11px]"
            >
              {exclusiveActive ? t("Selected group") : t("Use this group")}
            </button>
          )}
        </div>

        <div className="mt-2 space-y-1.5">
          {group.packages.map((pkg) => {
            const checked = selected.includes(pkg.id);
            const details = pkg.courses
              .map(
                (course) =>
                  `${course.code} · ${course.title} (${t("{credit} cr", { credit: course.credits })})`,
              )
              .join("; ");
            return (
              <label key={pkg.id} className={`flex items-start gap-2.5 text-sm ${isActive ? "cursor-pointer" : "cursor-not-allowed"}`} style={{ color: "var(--gp-text)" }}>
                <input
                  type="checkbox"
                  checked={checked}
                  disabled={!isActive}
                  onChange={() => togglePackage(item.year, group, pkg.id)}
                  className="mt-0.5 size-4 shrink-0 accent-(--gp-primary)"
                />
                <span>
                  <span className="font-medium">{t(pkg.label ?? pkg.id)}</span>
                  <span className="block text-[11px] leading-relaxed" style={{ color: "var(--gp-text-muted)" }}>
                    {details}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>
    );
  };

  const handleLoad = async () => {
    if (!canLoad) return;

    const rows = [];
    const sessions = {};

    for (const { year, session, dataset } of selectedYearData) {
      sessions[year] = session;
      const yearData = dataset.years[year];
      const packagesForYear = {};
      for (const group of yearData.optionGroups ?? []) {
        packagesForYear[group.id] =
          selectedPackages[packageKey(year, group.id)] ?? [];
      }
      const chosenExclusive = (yearData.exclusiveOptionGroups ?? []).find(
        (group) => group.id === selectedExclusiveGroups[year],
      );
      if (chosenExclusive) {
        packagesForYear[chosenExclusive.id] =
          selectedPackages[packageKey(year, chosenExclusive.id)] ?? [];
      }
      rows.push(
        ...expandPreset(dataset, {
          years: [year],
          selectedPackages: packagesForYear,
          selectedExclusiveGroups: chosenExclusive ? [chosenExclusive.id] : [],
        }),
      );
    }

    try {
      // onLoad can be async (it may ask to replace stale courses), so keep the
      // dialog open until the caller has resolved the decision.
      await onLoad(rows, {
        department: departmentSlug,
        sessionsByYear: sessions,
      });

      // Remember the selection so reopening the loader starts where the user
      // left off instead of asking for department/session again.
      try {
        window.localStorage.setItem(
          LAST_SELECTION_KEY,
          JSON.stringify({
            departmentSlug,
            baseSession,
            selectedYears,
            sessionByYear,
            selectedPackages,
            selectedExclusiveGroups,
          }),
        );
      } catch {
        // Storage can be unavailable (private mode); remembering is optional.
      }

      onClose();
    } catch {
      // Loading failed: keep the dialog open so the selection can be retried.
    }
  };

  if (!open) return null;

  const department = departments.find((item) => item.slug === departmentSlug);

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={onClose}
        aria-label={t("Close syllabus loader")}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
      />

      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="syllabus-loader-title"
        className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-[var(--gp-shadow-modal)]"
        style={{
          background: "var(--gp-surface)",
          borderColor: "var(--gp-border)",
        }}
      >
        <div className="flex items-start justify-between gap-4 border-b p-5 sm:p-6" style={{ borderColor: "var(--gp-border)" }}>
          <div className="flex items-start gap-3">
            <div
              className="flex size-11 shrink-0 items-center justify-center rounded-xl"
              style={{ background: "var(--gp-primary-bg)", color: "var(--gp-primary)" }}
            >
              <BookOpen size={22} />
            </div>
            <div>
              <h2 id="syllabus-loader-title" className="text-lg font-semibold" style={{ color: "var(--gp-text)" }}>
                {t("Load my syllabus")}
              </h2>
              <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--gp-text-muted)" }}>
                {t("Pick your department and years — courses will be added ungraded, you only select grades.")}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t("Close")}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-(--gp-surface-2)"
            style={{ color: "var(--gp-text-muted)" }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--gp-text)" }}>
              {t("1. Faculty & department")}
            </h3>

            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NU_FACULTIES.map((faculty) => {
                const departmentCount = departments.filter(
                  (item) => item.faculty === faculty.id,
                ).length;
                const active = selectedFacultyId === faculty.id;

                return (
                  <button
                    key={faculty.id}
                    type="button"
                    disabled={departmentCount === 0}
                    aria-pressed={active}
                    onClick={() => handleFacultyChange(faculty.id)}
                    className="rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      borderColor: active
                        ? "var(--gp-primary)"
                        : "var(--gp-border)",
                      background: active
                        ? "var(--gp-primary-bg)"
                        : "var(--gp-surface)",
                    }}
                  >
                    <span
                      className="block text-xs font-semibold"
                      style={{ color: "var(--gp-text)" }}
                    >
                      {t(faculty.title)}
                    </span>
                    <span
                      className="mt-0.5 block text-[11px]"
                      style={{ color: "var(--gp-text-muted)" }}
                    >
                      {departmentCount > 0
                        ? t("{count} departments", { count: departmentCount })
                        : t("Coming soon")}
                    </span>
                  </button>
                );
              })}
            </div>

            <select
              value={departmentSlug}
              onChange={handleDepartmentChange}
              disabled={!selectedFacultyId}
              className="gp-input mt-3 cursor-pointer disabled:opacity-50"
              aria-label={t("Department")}
            >
              <option value="">
                {selectedFacultyId
                  ? t("Select department")
                  : t("Select faculty first")}
              </option>
              {departments
                .filter((item) => item.faculty === selectedFacultyId)
                .map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title}
                    {NU_PROGRAMME_LABELS[item.programme]
                      ? ` · ${NU_PROGRAMME_LABELS[item.programme]}`
                      : ""}
                  </option>
                ))}
            </select>
            {department && (
              <p className="mt-2 text-[11px]" style={{ color: "var(--gp-text-muted)" }}>
                {t("Showing the National University Honours syllabus for {title}{programme}.", {
                  title: department.title,
                  programme: NU_PROGRAMME_LABELS[department.programme]
                    ? ` (${NU_PROGRAMME_LABELS[department.programme]})`
                    : "",
                })}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold" style={{ color: "var(--gp-text)" }}>
              {t("2. Admission session / syllabus")}
            </h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {SESSION_OPTIONS.map((option) => {
                const availableForDepartment =
                  !department || department.sessions.includes(option.value);
                const active = baseSession === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={!availableForDepartment}
                    aria-pressed={active}
                    onClick={() => handleBaseSessionChange(option.value)}
                    className="rounded-xl border p-3 text-left transition-colors disabled:opacity-40"
                    style={{
                      borderColor: active ? "var(--gp-primary)" : "var(--gp-border)",
                      background: active ? "var(--gp-primary-bg)" : "var(--gp-surface)",
                    }}
                  >
                    <span className="text-sm font-semibold" style={{ color: "var(--gp-text)" }}>
                      {t(option.title)}
                    </span>
                    <span className="mt-1 block text-[11px] leading-relaxed" style={{ color: "var(--gp-text-muted)" }}>
                      {t(option.description)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed" style={{ color: "var(--gp-text-muted)" }}>
              {t("Not sure? Check your registration card for your session, or ask your college office. You can use a different session for an individual year below.")}
            </p>
          </div>

          {loading && (
            <p className="flex items-center gap-2 text-sm" style={{ color: "var(--gp-text-muted)" }}>
              <Loader2 size={16} className="animate-spin" />
              {t("Loading syllabus data…")}
            </p>
          )}

          {loadError && (
            <p className="text-sm" style={{ color: "var(--gp-danger)" }}>
              {loadError}
            </p>
          )}

          {departmentSlug && !loading && availableYears.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold" style={{ color: "var(--gp-text)" }}>
                {t("3. Years to load")}
              </h3>
              <div className="mt-2 space-y-2">
                {availableYears.map((year) => {
                  const sessions = sessionsForYear(datasetsBySession, year);
                  const resolved = resolveSessionForYear(year);
                  const checked = selectedYears.includes(year);
                  const yearData = resolved
                    ? datasetsBySession[resolved]?.years?.[year]
                    : null;
                  const publishedAt = formatSourceDate(yearData?.publishedAt);
                  return (
                    <div
                      key={year}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3"
                      style={{ borderColor: "var(--gp-border)", background: "var(--gp-surface)" }}
                    >
                      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium" style={{ color: "var(--gp-text)" }}>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleYear(year)}
                          className="size-4 accent-(--gp-primary)"
                        />
                        <span>
                          {t(year)}
                          {publishedAt && (
                            <span
                              className="block text-[11px] font-normal"
                              style={{ color: "var(--gp-text-muted)" }}
                            >
                              {t("nu.ac.bd · updated {date}", {
                                date: publishedAt,
                              })}
                            </span>
                          )}
                        </span>
                      </label>

                      <select
                        value={resolved ?? ""}
                        onChange={(event) => handleYearSessionChange(year, event.target.value)}
                        disabled={!checked || sessions.length < 2}
                        aria-label={t("Syllabus session for {year}", {
                          year: t(year),
                        })}
                        className="gp-input w-auto cursor-pointer text-xs disabled:opacity-50"
                      >
                        {sessions.map((session) => (
                          <option key={session} value={session}>
                            {t(
                              session === "2024-2025"
                                ? "New (2024-2025)"
                                : "Old (2013-2014)",
                            )}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {selectedYearData
            .filter(
              (item) =>
                (item.yearData.optionGroups ?? []).length > 0 ||
                (item.yearData.exclusiveOptionGroups ?? []).length > 0,
            )
            .map((item) => (
              <div key={item.year}>
                <h3 className="text-sm font-semibold" style={{ color: "var(--gp-text)" }}>
                  {t("4. Optional papers — {year}", { year: t(item.year) })}
                </h3>
                <div className="mt-2 space-y-3">
                  {(item.yearData.optionGroups ?? []).map((group) =>
                    renderOptionGroup(group, item, null),
                  )}
                  {(item.yearData.exclusiveOptionGroups ?? []).map((group) =>
                    renderOptionGroup(
                      group,
                      item,
                      selectedExclusiveGroups[item.year] === group.id,
                    ),
                  )}
                </div>
              </div>
            ))}
        </div>

        <div className="border-t p-5 sm:p-6" style={{ borderColor: "var(--gp-border)" }}>
          <p className="mb-3 text-xs" style={{ color: "var(--gp-text-muted)" }} aria-live="polite">
            {selectedYearData.length > 0 ? (
              <>
                {t("{count} courses · {credits} credits will be loaded ungraded.", {
                  count: preview.count,
                  credits: preview.credits,
                })}{" "}
                {!groupsReady &&
                  t("Select the required optional papers above to continue.")}
              </>
            ) : (
              t("Select a department and at least one year.")
            )}
          </p>

          <p
            className="mb-3 text-[11px]"
            style={{ color: "var(--gp-text-muted)" }}
          >
            {t(
              "Course data is taken from official nu.ac.bd syllabus files. GradePilot is unofficial and not affiliated with National University.",
            )}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleLoad}
              disabled={!canLoad}
              className="gp-btn gp-btn-primary flex-1 justify-center"
            >
              {t("Load syllabus")}
            </button>
            <button type="button" onClick={onClose} className="gp-btn gp-btn-secondary justify-center">
              {t("Cancel")}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
