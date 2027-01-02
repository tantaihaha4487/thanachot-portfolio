// Run after a production build with node --test tests/built-profile.mts.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "../app/lib/site-content.ts";
import { structuredData } from "../app/lib/structured-data.ts";

const html = await readFile(".next/server/app/index.html", "utf8");

test("prerendered metadata and identity graph match the canonical profile", () => {
  assert.ok(html.includes(`<title>${SITE_TITLE}</title>`));
  assert.ok(html.includes(`<link rel="canonical" href="${SITE_URL}"`));
  for (const prefix of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
    assert.ok(html.includes(`<meta ${prefix} content="${SITE_DESCRIPTION}"`));
  }
  for (const prefix of ['property="og:title"', 'name="twitter:title"']) {
    assert.ok(html.includes(`<meta ${prefix} content="${SITE_TITLE}"`));
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.deepEqual(schemas.map(match => JSON.parse(match[1])), [structuredData]);
});

test("visible profile pairs the names and links bilingual recognition entries to official sources", () => {
  const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
  assert.ok(main);
  assert.equal(main.match(/<h1\b/g)?.length, 1);
  assert.match(main, /<h1>Thanachot Phomthong[\s\S]*?<span lang="th"[^>]*>ธนโชติ พรมทอง<\/span>/);
  const section = main.match(/<section id="education"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.doesNotMatch(section, /\bhidden\b|—/);
  assert.match(section, /graduated from Narinukun School.*pursuing a bachelor’s degree.*Ubon Ratchathani University/);
  assert.match(section, /<p lang="th">ผมจบจากโรงเรียนนารีนุกูล.*กำลังศึกษาระดับปริญญาตรี.*มหาวิทยาลัยอุบลราชธานี/);
  assert.match(section, /selected for Batch 2 of the Google Student Ambassador program/);
  assert.match(section, /<p lang="th">ผมได้รับคัดเลือกเป็น Google Student Ambassador รุ่นที่ 2/);
  assert.match(section, /LangTake · UBU Engineering Technology Day 2026.*Our team received an honorable mention.*pre-university project/);
  assert.match(section, /<p lang="th">ทีมของเราได้รับรางวัลชมเชย.*LangTake/);
  assert.match(section, /Webpage Creation \(Text Editor\) · 70th Student Arts and Crafts Competition/);
  assert.match(section, /My teammate and I represented Don Mod Daeng Wittayakhom School.*lower-secondary.*2022 academic year.*first place and a gold medal at the district competition/);
  assert.match(section, /bronze medal at the national-level Northeastern regional competition in Roi Et/);
  assert.match(section, /<p lang="th">ผมกับเพื่อนร่วมทีม.*ชนะเลิศเหรียญทองระดับเขต.*เหรียญทองแดง งานศิลปหัตถกรรมนักเรียนระดับชาติ ภาคตะวันออกเฉียงเหนือ ครั้งที่ 70 \(ปีการศึกษา 2565\)/);
  assert.deepEqual([...section.matchAll(/<a [^>]*href="([^"]+)"/g)].map(match => match[1].replaceAll("&amp;", "&")), [
    "https://www.googlestudentambassador.info/th/listGSA",
    "https://enapp.ubu.ac.th/App/entech2026/List_reward_project.php",
    "https://esan70.sillapa.net/sm-ubn1/modules/report/report_winner.php?order=school",
    "https://esan70.sillapa.net/sm-esan/modules/report/report_all_compet_office.php?area_sm=48&area_type_id=2&province_id=76&zone_num=1",
  ]);
});
