const fs = require("fs");

const file = process.argv[2] || "app.js";
let src = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "");
const original = src;

src = src.replace(/[\u2010-\u2015\u2212]/g, "-");
src = src.replace(/[\u2018\u2019]/g, "'");
src = src.replace(/[\u201C\u201D]/g, "\"");
src = src.replace(/\u00A0/g, " ");
src = src.replace(/\u2026/g, "...");

if (src !== original) {
  fs.writeFileSync(file, src, "utf8");
  console.log("Fixed dangerous Unicode characters in " + file);
} else {
  console.log("No dangerous Unicode characters found in " + file);
}
