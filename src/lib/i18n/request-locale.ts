import { getCountries, type CountryCode } from "libphonenumber-js";
import { isLocale, type Locale } from "./messages";

export function detectLocale(requested: string | null | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(requested)) return requested;

  for (const part of (acceptLanguage ?? "").split(",")) {
    const tag = part.trim().split(";")[0]?.toLowerCase() ?? "";
    if (tag.startsWith("sw")) return "sw";
    if (tag.startsWith("fr")) return "fr";
  }

  return "en";
}

export function detectCountry(countryHeader: string | null, acceptLanguage: string | null): CountryCode {
  const countries = getCountries() as readonly string[];
  const edgeCountry = countryHeader?.trim().toUpperCase();
  if (edgeCountry && countries.includes(edgeCountry)) return edgeCountry as CountryCode;

  for (const part of (acceptLanguage ?? "").split(",")) {
    const tag = part.trim().split(";")[0] ?? "";
    try {
      const region = new Intl.Locale(tag).region;
      if (region && countries.includes(region)) return region as CountryCode;
    } catch {
      // Ignore malformed language tags and continue.
    }
  }

  return "KE";
}
