/**
 * Languages offered by the app, in one place.
 *
 * The onboarding wizard used to carry its own hand-written list of twelve
 * language options — Vietnamese was not one of them, so a Vietnamese site
 * had no way to say so at setup. One list now, shared by the client form
 * and the interface language picker.
 */

export type LanguageOption = { code: string; label: string };

/** Language of a client's site — drives keyword discovery, content and targeting. */
export const CLIENT_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "es", label: "Spanish" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "hi", label: "Hindi" },
  { code: "pt", label: "Portuguese" },
  { code: "ja", label: "Japanese" },
  { code: "ar", label: "Arabic" },
  { code: "zh", label: "Chinese" },
  { code: "it", label: "Italian" },
  { code: "nl", label: "Dutch" },
  { code: "ru", label: "Russian" },
  { code: "th", label: "Thai" },
  { code: "id", label: "Indonesian" },
  { code: "ko", label: "Korean" },
];

/** Languages the interface itself can be shown in. */
export const UI_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "vi", label: "Tiếng Việt" },
] as const;

export type UiLanguage = (typeof UI_LANGUAGES)[number]["code"];

export function isUiLanguage(value: unknown): value is UiLanguage {
  return value === "en" || value === "vi";
}
