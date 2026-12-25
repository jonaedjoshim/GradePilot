// Lightweight EN/BN UI translations.
//
// The English string is the key: components call t("Sign In") and when the
// active language is Bangla the dictionary below maps that exact English
// text to its Bangla translation. Anything missing falls back to English,
// so this is safe to adopt incrementally page by page.
//
// "GradePilot" is a brand name and intentionally stays in Latin script in
// both languages — never translate it.

export const LANGUAGE_STORAGE_KEY = "gradepilot_language";
export const LANGUAGES = ["en", "bn"];

const BN_TRANSLATIONS = {
  // Navigation / layout (also appended to by page translations)
  Dashboard: "ড্যাশবোর্ড",
  Calculator: "ক্যালকুলেটর",
  Syllabus: "সিলেবাস",
  Prediction: "প্রেডিকশন",
  Improvement: "ইমপ্রুভমেন্ট",
  Insights: "ইনসাইটস",
  FAQ: "সাধারণ জিজ্ঞাসা",
  About: "সম্পর্কে",
  "Academic overview": "একাডেমিক ওভারভিউ",
  "GPA & CGPA": "GPA ও CGPA",
  "NU course lists": "NU কোর্স তালিকা",
  "Future performance": "ভবিষ্যৎ পারফরম্যান্স",
  "Grade optimization": "গ্রেড অপ্টিমাইজেশন",
  "Academic analytics": "একাডেমিক অ্যানালিটিক্স",
  "Help & grading": "সহায়তা ও গ্রেডিং",
  "About GradePilot": "GradePilot সম্পর্কে",
  Workspace: "ওয়ার্কস্পেস",
  "Academic Workspace": "একাডেমিক ওয়ার্কস্পেস",
  Navigation: "নেভিগেশন",
  "Collapse sidebar": "সাইডবার ছোট করো",
  "Expand sidebar": "সাইডবার বড় করো",
  "Switch to light mode": "লাইট মোডে যাও",
  "Switch to dark mode": "ডার্ক মোডে যাও",
  "Light mode": "লাইট মোড",
  "Dark mode": "ডার্ক মোড",
  "Sign In": "সাইন ইন",
  "Sign Out": "সাইন আউট",
  "Signing out...": "সাইন আউট হচ্ছে...",
  "Create Account": "অ্যাকাউন্ট খোলো",
  "Open navigation menu": "নেভিগেশন মেনু খোলো",
  "Close navigation menu": "নেভিগেশন মেনু বন্ধ করো",
  "Close navigation": "নেভিগেশন বন্ধ করো",
  "Mobile navigation": "মোবাইল নেভিগেশন",
  "Mobile main navigation": "মোবাইল মেনু",
  "Account menu": "অ্যাকাউন্ট মেনু",
  "Account options": "অ্যাকাউন্ট অপশন",
  "Loading account": "অ্যাকাউন্ট লোড হচ্ছে",
  English: "English",
  Bangla: "বাংলা",
  "Switch language to Bangla": "ভাষা বাংলায় বদলাও",
  "Switch language to English": "ভাষা English-এ বদলাও",
  "GradePilot Dashboard": "GradePilot ড্যাশবোর্ড",
  "Main navigation": "মূল নেভিগেশন",
  "Academic analytics, made simple.": "একাডেমিক অ্যানালিটিক্স, সহজভাবে।",
  "Built by Md Jonaed Joshim": "তৈরি করেছেন Md Jonaed Joshim",
  User: "ব্যবহারকারী",
  profile: "প্রোফাইল",
  "Unable to sign out": "সাইন আউট করা যাচ্ছে না",
  "Signed out successfully": "সফলভাবে সাইন আউট হয়েছে",
  "Unable to sign out. Please try again": "সাইন আউট করা যাচ্ছে না। আবার চেষ্টা করো",
  "Signed in": "সাইন ইন করা হয়েছে",
};

const LANGUAGE_CHANGE_EVENT = "gp-language-change";
const listeners = new Set();

export function getStoredLanguage() {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "bn"
      ? "bn"
      : "en";
  } catch {
    return "en";
  }
}

export function subscribeLanguage(listener) {
  listeners.add(listener);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, listener);
  window.addEventListener("storage", listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

export function setStoredLanguage(language) {
  const nextLanguage = language === "bn" ? "bn" : "en";

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
  } catch {
    // Storage can be unavailable (private mode); language still switches
    // for the session via the event below.
  }

  document.documentElement.lang = nextLanguage === "bn" ? "bn-BD" : "en";
  window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
}

function interpolate(text, params) {
  if (!params) return text;

  return text.replace(/\{(\w+)\}/g, (match, name) =>
    Object.hasOwn(params, name) ? String(params[name]) : match,
  );
}

export function translate(language, key, params) {
  const english = String(key).replace(/\s+/g, " ").trim();
  const bangla = language === "bn" ? BN_TRANSLATIONS[english] : undefined;

  return interpolate(bangla ?? english, params);
}
