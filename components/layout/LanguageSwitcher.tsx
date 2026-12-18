"use client";

// components/layout/LanguageSwitcher.tsx
// Site-wide language menu (machine translation by Google Translate).
//
// How it works
// - English is the original. Picking another language stores it in the
//   "googtrans" cookie (the cookie Google's translator reads) and loads Google's
//   translate script, which translates the page in the browser. The choice stays
//   on every page and on the next visit, until English is picked again.
// - Speed and privacy: nothing from Google loads for visitors who stay in
//   English. The script (and the page text it sends to Google) only loads after
//   a visitor picks another language.
// - The English text stays the official version; the menu says so.
// - Google's own banner and pop-ups are hidden (see globals.css, "Language menu").

import { useEffect, useRef, useState } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";

type Lang = { code: string; label: string; english: string };

export const LANGUAGES: Lang[] = [
  { code: "en", label: "English", english: "English" },
  { code: "hi", label: "हिन्दी", english: "Hindi" },
  { code: "ar", label: "العربية", english: "Arabic" },
  { code: "zh-CN", label: "中文 (简体)", english: "Chinese" },
  { code: "fr", label: "Français", english: "French" },
  { code: "de", label: "Deutsch", english: "German" },
  { code: "it", label: "Italiano", english: "Italian" },
  { code: "ja", label: "日本語", english: "Japanese" },
  { code: "ko", label: "한국어", english: "Korean" },
  { code: "pt", label: "Português", english: "Portuguese" },
  { code: "ru", label: "Русский", english: "Russian" },
  { code: "es", label: "Español", english: "Spanish" },
];

const SCRIPT_ID = "lg-google-translate";
const STORE_KEY = "lg-lang";

type GoogleWindow = Window & {
  google?: { translate?: { TranslateElement?: new (opts: Record<string, unknown>, id: string) => unknown } };
  lgTranslateInit?: () => void;
  __lgDomPatched?: boolean;
};

function readCookieLang(): string {
  const m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]*\/([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "en";
}

function writeCookie(value: string, maxAge: number) {
  const host = window.location.hostname;
  const parts = host.split(".");
  const parent = parts.length > 2 ? "." + parts.slice(-2).join(".") : "";
  const base = `googtrans=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  document.cookie = base;
  document.cookie = `${base}; domain=${host}`;
  if (parent) document.cookie = `${base}; domain=${parent}`;
}

// Google's translator swaps text nodes for its own <font> tags. React can then
// fail when it later removes or moves a node that is no longer where it left it.
// These two small guards (a well-known fix) stop that from breaking the page.
function patchDomForTranslation() {
  const w = window as GoogleWindow;
  if (w.__lgDomPatched || typeof Node !== "function") return;
  w.__lgDomPatched = true;
  const proto = Node.prototype as Node & {
    removeChild: <T extends Node>(child: T) => T;
    insertBefore: <T extends Node>(node: T, ref: Node | null) => T;
  };
  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insertBefore.call(this, node, ref) as T;
  };
}

function loadGoogleTranslate() {
  const w = window as GoogleWindow;
  if (document.getElementById(SCRIPT_ID)) return;
  w.lgTranslateInit = () => {
    const TE = w.google?.translate?.TranslateElement;
    if (!TE) return;
    new TE(
      {
        pageLanguage: "en",
        includedLanguages: LANGUAGES.filter((l) => l.code !== "en").map((l) => l.code).join(","),
        autoDisplay: false,
      },
      "google_translate_element"
    );
  };
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.src = "https://translate.google.com/translate_a/element.js?cb=lgTranslateInit";
  s.async = true;
  document.body.appendChild(s);
}

// After the script is ready, switching language needs no reload: set Google's
// hidden select box and tell it the value changed.
function switchWithGoogle(code: string): boolean {
  const select = document.querySelector<HTMLSelectElement>("#google_translate_element select.goog-te-combo");
  if (!select) return false;
  select.value = code;
  select.dispatchEvent(new Event("change"));
  return true;
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  // returning visitor who chose a language before: translate again
  useEffect(() => {
    const saved = readCookieLang();
    if (saved && saved !== "en") {
      setLang(saved);
      patchDomForTranslation();
      loadGoogleTranslate();
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const choose = (code: string) => {
    setOpen(false);
    if (code === lang) return;
    if (code === "en") {
      writeCookie("", 0);
      try {
        localStorage.removeItem(STORE_KEY);
      } catch {}
      window.location.reload(); // cleanest way back to the original English page
      return;
    }
    writeCookie(`/en/${code}`, 60 * 60 * 24 * 365);
    try {
      localStorage.setItem(STORE_KEY, code);
    } catch {}
    setLang(code);
    patchDomForTranslation();
    if (!switchWithGoogle(code)) loadGoogleTranslate(); // first time: the script reads the cookie
  };

  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  return (
    <div ref={boxRef} className={`notranslate relative ${className}`} translate="no">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.english}. Change language`}
        className="flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
      >
        <Globe className="h-3.5 w-3.5 text-cyan-400" />
        <span>{current.label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-[60] mt-1.5 w-60 md:left-auto md:right-0 overflow-hidden rounded-xl border border-white/10 bg-[#04120f] shadow-2xl">
          <ul role="listbox" aria-label="Choose a language" className="max-h-[60vh] overflow-y-auto py-1">
            {LANGUAGES.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={l.code === lang}
                  onClick={() => choose(l.code)}
                  lang={l.code}
                  className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-sm transition-colors ${
                    l.code === lang ? "bg-cyan-500/15 text-white" : "text-gray-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>
                    {l.label}
                    {l.label !== l.english && <span className="ml-2 text-xs text-gray-400">{l.english}</span>}
                  </span>
                  {l.code === lang && <Check className="h-4 w-4 text-cyan-400" />}
                </button>
              </li>
            ))}
          </ul>
          <p className="border-t border-white/10 px-3.5 py-2.5 text-[11px] leading-snug text-gray-400">
            Machine translation by Google Translate. The English text is the official version.
          </p>
        </div>
      )}

      {/* Google's translator attaches here (kept hidden) */}
      <div id="google_translate_element" className="lg-gt-host" aria-hidden="true" />
    </div>
  );
}
