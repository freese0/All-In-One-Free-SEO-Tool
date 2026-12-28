"use server";

import { revalidatePath } from "next/cache";
import { setSetting, getSetting } from "@/lib/settings-store";
import { guardAction } from "@/lib/action-guard";
import { isUiLanguage, type UiLanguage } from "@/lib/languages";

/**
 * Interface language. Stored like the theme: one workspace setting, read in
 * the root layout so <html lang> and the translator agree on every route.
 */
export async function getUiLanguage(): Promise<UiLanguage> {
  await guardAction("personal");
  const stored = await getSetting<string>("ui.lang");
  return isUiLanguage(stored) ? stored : "en";
}

export async function setUiLanguage(language: UiLanguage) {
  await guardAction("personal");
  await setSetting("ui.lang", isUiLanguage(language) ? language : "en");
  revalidatePath("/", "layout");
}
