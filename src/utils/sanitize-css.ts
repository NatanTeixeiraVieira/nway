/**
 * Makes tenant-authored CSS safe to drop into a `<style>` tag.
 *
 * The HTML side of a published page goes through DOMPurify; the CSS did not.
 * Note what does the heavy lifting here: the Content-Security-Policy set in
 * `next.config.ts` already constrains where CSS may fetch from — `img-src`
 * governs `background: url(...)`, which is the classic attribute-selector
 * exfiltration channel, and `style-src` governs `@import`. Rewriting every
 * external `url()` here would break legitimate background images served from
 * the storage bucket while adding little the CSP does not already give.
 *
 * So this handles what CSP cannot: legacy script-bearing declarations, and
 * the fact that the same string is also interpolated into an iframe
 * `srcDoc`, where a literal `</style>` really can break out of the tag.
 */
const AT_IMPORT = /@import\b[^;]*;?/gi;
const SCRIPTING_DECLARATION = /\b(?:behavior|-moz-binding|expression)\s*:[^;}]*/gi;
const STYLE_CLOSE = /<\s*\/\s*style/gi;

export const sanitizeCss = (css: string): string =>
  css
    .replace(AT_IMPORT, '')
    .replace(SCRIPTING_DECLARATION, '')
    .replace(STYLE_CLOSE, '&lt;/style');
