import { sameAsLinks } from "./social-links.ts";
import {
  absoluteUrl,
  PROFILE_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "./site-content.ts";

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["tantaihaha4487", "tantaihaha", "thanachot.xyz"],
      inLanguage: ["en", "th"],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      inLanguage: ["en", "th"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      alternateName: ["tantaihaha4487", "tantaihaha", "ธนโชติ พรมทอง"],
      url: SITE_URL,
      image: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#portrait`,
        url: absoluteUrl(PROFILE_IMAGE),
        width: 1920,
        height: 1280,
        caption:
          "Thanachot Phomthong sitting on a white bench outside a school building",
      },
      jobTitle: "Software Developer",
      description: SITE_DESCRIPTION,
      sameAs: sameAsLinks,
      alumniOf: { "@type": "School", name: "Narinukun School" },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Ubon Ratchathani University",
      },
      award: [
        "LangTake team honorable mention, pre-university project category, UBU Engineering Technology Day 2026",
        "Team gold medal (first place) at the district competition, lower-secondary Webpage Creation (Text Editor), 70th Student Arts and Crafts Competition (2022 academic year)",
        "Team bronze medal at the national-level Northeastern regional competition, lower-secondary Webpage Creation (Text Editor), 70th Student Arts and Crafts Competition (2022 academic year)",
      ],
      knowsAbout: [
        "Fabric Minecraft mod development",
        "TypeScript",
        "Python",
        "Next.js",
        "React",
        "Open-source software",
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "TH",
      },
      nationality: {
        "@type": "Country",
        name: "Thailand",
      },
    },
  ],
} as const;
