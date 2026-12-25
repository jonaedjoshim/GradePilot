import { Component } from "react";
import { getStoredLanguage, translate } from "../lib/i18n.js";

export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (!this.state.error) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-6 text-center"
      >
        <h1
          className="text-xl font-semibold"
          style={{ color: "var(--gp-text)" }}
        >
          {translate(getStoredLanguage(), "Something went wrong")}
        </h1>
        <p
          className="max-w-md text-sm"
          style={{ color: "var(--gp-text-muted)" }}
        >
          {translate(
            getStoredLanguage(),
            "Your saved academic data is stored locally and in your account. Try reloading the page — if the problem continues, clear the site data for this origin and sign in again.",
          )}
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="gp-btn"
          style={{
            background: "var(--gp-primary)",
            color: "#ffffff",
          }}
        >
          {translate(getStoredLanguage(), "Reload page")}
        </button>
      </div>
    );
  }
}
