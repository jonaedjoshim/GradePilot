import { NavLink } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  PanelLeftClose,
} from "lucide-react";
import { useAcademic } from "../../hooks/useAcademic";
import { useLanguage } from "../../hooks/useLanguage";
import { NAV_ITEMS } from "./navigation";

export default function Sidebar() {
  const { t } = useLanguage();
  const { state, dispatch } = useAcademic();
  const collapsed = state.sidebarCollapsed;

  const toggleSidebar = () => {
    dispatch({ type: "TOGGLE_SIDEBAR" });
  };

  return (
    <aside
      className="relative hidden shrink-0 border-r transition-[width] duration-300 lg:block"
      style={{
        width: collapsed ? 72 : 260,
        background: "var(--gp-surface)",
        borderColor: "var(--gp-border)",
      }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="flex h-17 shrink-0 items-center gap-3 px-4">
        <NavLink
          to="/"
          title={collapsed ? t("GradePilot Dashboard") : undefined}
          className="flex min-w-0 items-center gap-3"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-(--gp-primary) text-(--gp-on-primary) shadow-sm">
            <GraduationCap size={23} strokeWidth={2} />
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <span
                className="block text-[17px] font-semibold"
                style={{ color: "var(--gp-text)" }}
              >
                GradePilot
              </span>
              <span
                className="block text-[11px] font-medium"
                style={{ color: "var(--gp-text-muted)" }}
              >
                {t("Academic Workspace")}
              </span>
            </div>
          )}
        </NavLink>
      </div>

      <div
        className="mx-4 border-t"
        style={{ borderColor: "var(--gp-border)" }}
      />

      <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-6">
        {!collapsed && (
          <p
            className="mb-3 px-3 text-[11px] font-semibold"
            style={{ color: "var(--gp-text-muted)" }}
          >
            {t("Workspace")}
          </p>
        )}

        <nav aria-label={t("Main navigation")} className="space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              title={collapsed ? t(label) : undefined}
              className={({ isActive }) =>
                `group relative flex h-11 items-center gap-3 rounded-xl text-[13px] font-medium transition-colors ${
                  collapsed ? "justify-center px-2" : "px-3"
                } ${isActive ? "font-semibold" : ""}`
              }
              style={({ isActive }) => ({
                background: isActive ? "var(--gp-primary-bg)" : "transparent",
                color: isActive ? "var(--gp-primary)" : "var(--gp-text-muted)",
              })}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      className="absolute top-2 bottom-2 left-0 w-0.75 rounded-r-full"
                      style={{ background: "var(--gp-primary)" }}
                    />
                  )}

                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.2 : 1.8}
                    className="shrink-0"
                  />

                  {!collapsed && (
                    <span className="min-w-0 truncate">{t(label)}</span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div
        className="shrink-0 border-t p-3"
        style={{ borderColor: "var(--gp-border)" }}
      >
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={t(collapsed ? "Expand sidebar" : "Collapse sidebar")}
          title={t(collapsed ? "Expand sidebar" : "Collapse sidebar")}
          className={`flex h-10 w-full items-center rounded-xl text-xs font-medium transition-colors hover:bg-(--gp-surface-2) ${
            collapsed ? "justify-center" : "justify-between px-3"
          }`}
          style={{ color: "var(--gp-text-muted)" }}
        >
          {!collapsed && (
            <span className="flex items-center gap-2">
              <PanelLeftClose size={17} />
              {t("Collapse sidebar")}
            </span>
          )}

          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={17} />}
          </button>
        </div>
      </div>
    </aside>
  );
}
