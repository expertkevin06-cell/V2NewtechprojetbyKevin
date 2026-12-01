const fs = require("fs");

const file = process.argv[2] || "app.js";
const raw = fs.readFileSync(file, "utf8");
const src = raw.replace(/^\uFEFF/, "");
const lines = src.split(/\r?\n/);

const issues = [];

const dangerous = /[\u2010-\u2015\u2212\u2018\u2019\u201C\u201D\u00A0\u2026]/g;
const nonAscii = /[^\x00-\x7F]/g;

const badHyphenKey = /^[A-Za-z_$][A-Za-z0-9_$]*-[A-Za-z0-9_$]+\s*:/;
const badDigitKey = /^[0-9][A-Za-z0-9_$]*\s*:/;
const badHashKey = /^#[A-Za-z0-9_$]+\s*:/;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const trimmed = line.trim();

  const d = line.match(dangerous);
  const n = line.match(nonAscii);

  const hk = badHyphenKey.test(trimmed);
  const dk = badDigitKey.test(trimmed);
  const hashk = badHashKey.test(trimmed);

  if (d || n || hk || dk || hashk) {
    const chars = [];
    if (d) {
      for (let j = 0; j < d.length; j++) {
        if (chars.indexOf(d[j]) < 0) {
          chars.push(d[j]);
        }
      }
    }

    issues.push({
      line: i + 1,
      dangerous: chars,
      nonAsciiCount: n ? n.length : 0,
      unquotedHyphenKey: hk,
      unquotedDigitKey: dk,
      unquotedHashKey: hashk,
      sample: trimmed.slice(0, 180)
    });
  }
}

if (issues.length) {
  console.error("FAIL: " + file + " has " + issues.length + " issue(s).");

  issues.slice(0, 30).forEach(function (x) {
    console.error(
      "Line " + x.line + ": " +
      JSON.stringify({
        dangerous: x.dangerous,
        nonAsciiCount: x.nonAsciiCount,
        unquotedHyphenKey: x.unquotedHyphenKey,
        unquotedDigitKey: x.unquotedDigitKey,
        unquotedHashKey: x.unquotedHashKey,
        sample: x.sample
      })
    );
  });

  process.exit(1);
}

console.log("OK: " + file + " is ASCII-safe and has no obvious unquoted hyphen/digit/hash keys.");
