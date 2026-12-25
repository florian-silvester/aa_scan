// Copied from the website (scripts/sync-website-texts.mjs). Change it there, not here.

/* The rules a website text must keep so it can't harm the page it stands
   on. The Studio shows them while an editor writes (it gets a copy of this
   file from scripts/sync-website-texts.mjs), and the website asks again
   before it shows a text (src/lib/texts.ts). */

/** What a text leaves open for the website to fill in, e.g. "{price}". */
export const holders = (text) => [...new Set(text.match(/\{\w+\}/g) ?? [])];

/**
 * What is wrong with a text, in words for the editor; undefined when it is fine.
 * An empty one is fine: the website then shows its own.
 * @param {unknown} value
 * @param {{ en: string, max: number, long?: boolean }} entry The text's place (src/data/website-texts.json).
 * @returns {string | undefined}
 */
export function textProblem(value, entry) {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string") return "Only plain text is possible here.";
  const text = value.trim();
  if (!text) return undefined;
  if (/[·•∙⋅]/.test(text)) return "Please use a comma or a slash instead of the dot in the middle.";
  if (!entry.long && /[\r\n]/.test(text)) return "This place holds one line only.";
  if (text.length > entry.max) return `Too long for this place: ${text.length} characters, ${entry.max} fit.`;
  const wanted = holders(entry.en);
  const missing = wanted.filter((holder) => !text.includes(holder));
  if (missing.length) return `Please keep ${missing.join(" and ")} in the text. The website fills it in.`;
  const unknown = holders(text).filter((holder) => !wanted.includes(holder));
  if (unknown.length) return `The website can't fill in ${unknown.join(" and ")} here.`;
  return undefined;
}
