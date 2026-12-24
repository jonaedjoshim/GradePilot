import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import { Analytics } from "@vercel/analytics/react";
import { AcademicProvider } from "./context/AcademicContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Layout from "./components/layout/Layout";
import ErrorBoundary from "./components/ErrorBoundary";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const CalculatorPage = lazy(() => import("./pages/CalculatorPage"));
const PredictionPage = lazy(() => import("./pages/PredictionPage"));
const ImprovementPage = lazy(() => import("./pages/ImprovementPage"));
const InsightsPage = lazy(() => import("./pages/InsightsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const SyllabusPage = lazy(() => import("./pages/SyllabusPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-4"
    >
      <div
        className="size-10 animate-spin rounded-full border-4 border-t-transparent"
        style={{
          borderColor: "var(--gp-border)",
          borderTopColor: "var(--gp-primary)",
        }}
      />

      <div className="text-center">
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--gp-text)" }}
        >
          Loading workspace
        </p>

        <p className="mt-1 text-xs" style={{ color: "var(--gp-text-muted)" }}>
          Preparing your academic tools...
        </p>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="/calculator" element={<CalculatorPage />} />

        <Route
          path="/prediction"
          element={
            <ProtectedRoute>
              <PredictionPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/improvement"
          element={
            <ProtectedRoute>
              <ImprovementPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/insights"
          element={
            <ProtectedRoute>
              <InsightsPage />
            </ProtectedRoute>
          }
        />

        <Route path="/syllabus" element={<SyllabusPage />} />
        <Route path="/syllabus/:department" element={<SyllabusPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <AcademicProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "var(--gp-surface)",
                color: "var(--gp-text)",
                border: "1px solid var(--gp-border)",
                borderRadius: "12px",
                fontSize: "13px",
                fontFamily: "var(--font-body)",
              },
            }}
          />

          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <AppRoutes />
            </Suspense>
          </ErrorBoundary>

          <Analytics />
        </BrowserRouter>
      </AcademicProvider>
    </HelmetProvider>
  );
}
