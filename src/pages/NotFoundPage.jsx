import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p
        className="text-5xl font-semibold"
        style={{ color: "var(--gp-text-muted)" }}
      >
        404
      </p>
      <h1 className="text-xl font-semibold" style={{ color: "var(--gp-text)" }}>
        Page not found
      </h1>
      <p className="max-w-md text-sm" style={{ color: "var(--gp-text-muted)" }}>
        This page does not exist or may have moved.
      </p>
      <Link
        to="/"
        className="gp-btn"
        style={{ background: "var(--gp-primary)", color: "#ffffff" }}
      >
        Back to dashboard
      </Link>
    </div>
  );
}
