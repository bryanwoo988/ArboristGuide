# Release rule

Every change that ships to users adds an entry at the top of `js/releases.js`:
new version, Malaysian (UTC+8) date, UTC `at` time, and what changed in plain
words in English, 中文 and Bahasa Melayu. Then run `node tools/build-sw.mjs`.
Bug fixes bump the last digit, new features the middle one.

Shared standard for all of Bryan Woo's apps:
https://github.com/bryanwoo988/woobrothers.my/blob/main/APP-STANDARDS.md

# Content rules

- Every note, term and quiz question carries the Guide page(s) it rests on.
- Notes are written in our own words; never copy book text or figures, and never commit the reference PDF.
- Facts on pages listed in `GAPS` (js/sources.js) are flagged in the app until checked against the printed book.
- All three languages must stay in step: every `T(en, zh, ms)` needs all three strings.
- Lab models that are qualitative say so ("Illustrative model") and do not present invented numbers as the Guide's.
