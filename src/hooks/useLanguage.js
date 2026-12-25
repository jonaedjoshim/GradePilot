import { useSyncExternalStore } from "react";
import {
  getStoredLanguage,
  setStoredLanguage,
  subscribeLanguage,
  translate,
} from "../lib/i18n.js";

function getServerSnapshot() {
  return "en";
}

export function useLanguage() {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getStoredLanguage,
    getServerSnapshot,
  );

  return {
    language,
    isBangla: language === "bn",
    setLanguage: setStoredLanguage,
    toggleLanguage() {
      setStoredLanguage(language === "bn" ? "en" : "bn");
    },
    t(key, params) {
      return translate(language, key, params);
    },
  };
}
