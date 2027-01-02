import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const surahDir = path.join(root, "quran", "surahs");
const files = (await readdir(surahDir))
  .filter(name => /^\d{3}\.json$/.test(name))
  .sort();

if (files.length !== 114) {
  throw new Error(`Expected 114 Quran surah files, found ${files.length}`);
}

const quran = [];
for (const file of files) {
  const surah = JSON.parse(await readFile(path.join(surahDir, file), "utf8"));
  for (const verse of surah.verses || []) {
    quran.push({
      surah: surah.surah_number,
      surahName: surah.name_ar,
      ayah: verse.ayah,
      text: verse.text_ar
    });
  }
}

if (quran.length !== 6236) {
  throw new Error(`Expected 6236 Quran verses, found ${quran.length}`);
}

const hadith = JSON.parse(await readFile(path.join(root, "hadith.json"), "utf8"));
if (!Array.isArray(hadith) || hadith.length !== 1000) {
  throw new Error(`Expected 1000 hadith records, found ${hadith.length}`);
}

const compactHadith = hadith.map(item => ({
  title: item.title || "",
  text: item.text || "",
  grade: item.grade || "غير محدد",
  narrator: item.narrator || "",
  source: item.source || "",
  gradeDetail: item.gradeDetail || "",
  gradeSource: item.gradeSource || "",
  gradeScope: item.gradeScope || "",
  sourceUrl: item.sourceUrl || ""
}));

const index = {
  version: 1,
  quranCount: quran.length,
  hadithCount: compactHadith.length,
  quran,
  hadith: compactHadith
};

await writeFile(
  path.join(root, "knowledge-index.json"),
  JSON.stringify(index),
  "utf8"
);

console.log(`Built knowledge-index.json: ${quran.length} Quran verses and ${compactHadith.length} hadith records.`);

// Regenerate the index whenever source data changes.

// Keep the generated search index synchronized with source records.
