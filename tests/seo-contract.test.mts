import assert from "node:assert/strict";
import test from "node:test";
import { access, readFile } from "node:fs/promises";

import {
  absoluteUrl,
  galleryImages,
  minecraftMods,
  PROFILE_IMAGE,
  selectedWork,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
} from "../app/lib/site-content.ts";

test("canonical identity metadata is concise and consistent", async () => {
  assert.equal(SITE_URL, "https://www.thanachot.xyz");
  assert.equal(
    SITE_TITLE,
    "Thanachot Phomthong | Software Developer & DSSI Student",
  );
  assert.equal(
    SITE_DESCRIPTION,
    "Thanachot Phomthong is a software developer and DSSI student at Ubon Ratchathani University, building web tools, Fabric Minecraft mods, and open-source software.",
  );

  const layout = await readFile("app/layout.tsx", "utf8");
  assert.match(layout, /metadataBase: new URL\(SITE_URL\)/);
  assert.match(layout, /canonical: SITE_URL/);
  assert.match(layout, /site: "@TantaiHaha"/);
  assert.match(layout, /creator: "@TantaiHaha"/);
  assert.doesNotMatch(layout, /keywords:|alternateLocale|geo\.region|ICBM|classification/);
});

test("structured data graph describes only the site, profile, and real person", async () => {
  const schema = await readFile("app/lib/structured-data.ts", "utf8");
  const graphTypes = [...schema.matchAll(/^\s{6}"@type": "([^"]+)",$/gm)].map(
    (match) => match[1],
  );

  assert.deepEqual(graphTypes, ["WebSite", "ProfilePage", "Person"]);
  assert.match(schema, /"@graph"/);
  assert.match(schema, /PROFILE_IMAGE/);
  assert.match(schema, /sameAs: sameAsLinks/);
  assert.doesNotMatch(schema, /Organization|dateCreated|dateModified/);
});

test("robots and sitemap expose crawlable www URLs without invented freshness", async () => {
  const robots = await readFile("app/robots.ts", "utf8");
  const sitemap = await readFile("app/sitemap.ts", "utf8");

  assert.match(robots, /userAgent: "\*"/);
  assert.match(robots, /allow: "\/"/);
  assert.doesNotMatch(robots, /disallow|host:/i);
  assert.doesNotMatch(robots, /_next/);
  assert.match(sitemap, /PROFILE_IMAGE/);
  assert.match(sitemap, /galleryImages/);
  assert.match(sitemap, /mashiroImage/);
  assert.doesNotMatch(sitemap, /lastModified|changeFrequency|priority/);
});

test("the page has eight curated projects and every section is rendered", async () => {
  assert.equal(selectedWork.length, 5);
  assert.equal(minecraftMods.length, 3);
  assert.deepEqual(
    [...selectedWork, ...minecraftMods].map((item) => item.title),
    [
      "KebNgein",
      "RoV Draft",
      "Codie",
      "Mashiro",
      "LabGate",
      "SuperPickaxe",
      "AutoItemInActionBar",
      "DeathSound Broadcast",
    ],
  );

  const page = await readFile("app/page.tsx", "utf8");
  const work = await readFile("app/components/SelectedWork.tsx", "utf8");
  const mods = await readFile("app/components/MinecraftMods.tsx", "utf8");
  const gallery = await readFile("app/components/PhotoGallery.tsx", "utf8");
  assert.match(page, /<SelectedWork \/>/);
  assert.match(page, /<MinecraftMods \/>/);
  assert.match(work, /id="projects"/);
  assert.match(mods, /id="mods"/);
  assert.match(gallery, /id="photography"/);
});

test("one descriptive H1 carries identity and niche terms", async () => {
  const files = [
    "app/components/HeroSection.tsx",
    "app/components/CinematicHero.tsx",
    "app/components/HeroContent.tsx",
    "app/components/ProfileStory.tsx",
    "app/components/SelectedWork.tsx",
    "app/components/MinecraftMods.tsx",
    "app/components/PhotoGallery.tsx",
  ];
  const sources = await Promise.all(files.map((file) => readFile(file, "utf8")));
  const h1Count = sources.join("\n").match(/<h1\b/g)?.length ?? 0;
  const profile = sources[3];

  assert.equal(h1Count, 1);
  assert.match(profile, /<h1>\{SITE_NAME\}<span className="editorial-story__role">\{SITE_ROLE\}<\/span><\/h1>/);
  for (const term of [
    "tantaihaha4487",
    "tantaihaha",
    "ธนโชติ พรมทอง",
    "Ubon",
    "Fabric",
    "TypeScript",
    "Next.js",
    "public code",
  ]) {
    assert.match(profile, new RegExp(term.replace(".", "\\.")));
  }
});

test("optimized content images have unique filenames and useful alt text", async () => {
  assert.equal(galleryImages.length, 7);
  assert.equal(new Set(galleryImages.map((image) => image.src)).size, 7);
  assert.equal(new Set(galleryImages.map((image) => image.alt)).size, 7);

  const mashiroImage = selectedWork.find((work) => work.id === "mashiro")?.image;
  assert.ok(mashiroImage);
  const contentImages = [
    PROFILE_IMAGE,
    mashiroImage.src,
    ...galleryImages.map((image) => image.src),
  ];
  assert.equal(contentImages.length, 9);

  await Promise.all(contentImages.map((src) => access(`public${src}`)));
  for (const image of galleryImages) {
    assert.match(image.src, /^\/images\/[a-z0-9-]+\.webp$/);
    assert.ok(image.alt.length >= 40, image.alt);
    assert.equal(absoluteUrl(image.src).startsWith(`${SITE_URL}/images/`), true);
  }
});

test("copyright reconciles the prerendered year with the current browser year", async () => {
  const page = await readFile("app/page.tsx", "utf8");
  const copyright = await readFile("app/components/Copyright.tsx", "utf8");
  assert.match(page, /<Copyright initialYear=\{new Date\(\).getFullYear\(\)\}/);
  assert.match(copyright, /new Date\(\).getFullYear\(\)/);
  assert.match(copyright, /useSyncExternalStore\(subscribe, currentYear, \(\) => initialYear\)/);
  assert.match(copyright, /clearInterval/);
  assert.doesNotMatch(page, /Copyright 20\d{2}/);
});

test("active portfolio copy has no em dash or obsolete location claim", async () => {
  const files = ["app/page.tsx", "app/lib/site-content.ts", "app/lib/structured-data.ts",
    "app/components/HeroContent.tsx", "app/components/ProfileStory.tsx",
    "app/components/SelectedWork.tsx", "app/components/MinecraftMods.tsx",
    "app/components/PhotoGallery.tsx", "app/opengraph-image.tsx"];
  for (const file of files) {
    const source = await readFile(file, "utf8");
    assert.doesNotMatch(source, /—|Bangkok/, file);
  }
  assert.deepEqual(selectedWork.filter((project) => !project.links.length).map(p => p.id),
    ["rov-draft", "codie"]);
});

test("Minecraft mod logos are local, uniquely identified, and decorative beside their names", async () => {
  assert.equal(new Set(minecraftMods.map((mod) => mod.image.src)).size, 3);
  for (const mod of minecraftMods) {
    assert.match(mod.image.src, /^\/images\/mods\/[a-z0-9-]+\.webp$/);
    assert.equal(mod.image.alt, "");
    assert.equal(mod.image.width, 96);
    assert.equal(mod.image.height, 96);
    const bytes = await readFile(`public${mod.image.src}`);
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF");
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
  }
});


test("mod cards prioritize the name, retain actual links, and use a responsive image", async () => {
  const source = await readFile("app/components/MinecraftMods.tsx", "utf8");
  const css = await readFile("app/globals.css", "utf8");
  assert.match(source, /<h3>\{mod.title\}<\/h3>[\s\S]*<Image/);
  assert.match(source, /sizes="\(min-width: 1024px\) 44px, 40px"/);
  assert.match(css, /\.editorial-mod-card__identity\s*\{[\s\S]*?grid-template-columns: minmax\(0, 1fr\) auto/);
  assert.match(css, /@media \(min-width: 1024px\) \{\s*\.editorial-mod-grid/);
  for (const mod of minecraftMods) assert.equal(mod.links.length, 2);
});
