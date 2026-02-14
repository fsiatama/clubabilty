import "server-only";
import type { Locale } from "@/lib/i18n-config";

// We enumerate all dictionaries here for better linting and typescript support
const dictionaries = {
  en: {
    common: () =>
      import("@/i18n/dictionaries/en/common.json").then((module) => module.default),
    auth: () =>
      import("@/i18n/dictionaries/en/auth.json").then((module) => module.default)
  },
  es: {
    common: () =>
      import("@/i18n/dictionaries/es/common.json").then((module) => module.default),
    auth: () =>
      import("@/i18n/dictionaries/es/auth.json").then((module) => module.default)
  },
};

type BaseDictionary = (typeof dictionaries)["en"];
type DictionaryNamespace = keyof BaseDictionary;

export type Dictionary<T extends keyof BaseDictionary> = Awaited<
  ReturnType<BaseDictionary[T]>
>;

export const getDictionary = async <T extends DictionaryNamespace>(
  locale: Locale,
  namespace: T
) => {
  const safeLocale = dictionaries[locale] ? locale : "en";

  const getLoader = (dictionaries[safeLocale] as any)[namespace];

  if (!getLoader || typeof getLoader !== "function") {
    console.warn(
      `⚠️ Dictionary namespace "${namespace}" not found for locale "${locale}". Falling back to English.`
    );

    const fallbackLoader = dictionaries["en"][namespace];

    if (!fallbackLoader) {
      throw new Error(
        `Dictionary namespace "${namespace}" found in NEITHER "${locale}" nor "en". Check your filenames.`
      );
    }

    return fallbackLoader() as Promise<Awaited<ReturnType<BaseDictionary[T]>>>;
  }
  return getLoader() as Promise<Awaited<ReturnType<BaseDictionary[T]>>>;
};
