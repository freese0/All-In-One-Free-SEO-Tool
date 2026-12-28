"use client";

import { useTransition } from "react";
import { setUiLanguage } from "@/app/settings/ui-language-actions";
import type { UiLanguage } from "@/lib/languages";

/**
 * English <-> Tiếng Việt. A reload follows the server action because the
 * translator works on the rendered DOM — a fresh page is the cleanest way to
 * undo the previous language's text swaps.
 */
export function LanguageToggle({ lang }: { lang: UiLanguage }) {
  const [pending, startTransition] = useTransition();
  const next: UiLanguage = lang === "vi" ? "en" : "vi";
  const label = lang === "vi" ? "Switch to English" : "Switch to Vietnamese";

  function onClick() {
    startTransition(async () => {
      await setUiLanguage(next);
      window.location.reload();
    });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      title={label}
      aria-label={label}
      className="grid h-8 min-w-8 place-items-center rounded-md px-1.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:opacity-50"
    >
      {lang === "vi" ? "VI" : "EN"}
    </button>
  );
}
