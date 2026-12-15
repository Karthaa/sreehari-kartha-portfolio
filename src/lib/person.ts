import { education, site } from "@/content/profile";
import { skillGroups } from "@/content/skills";

/** Who the site is about, in the form search engines read (schema.org). Built from the content files. */
export const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${site.url}/`,
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    alternateName: site.alsoKnownAs,
    givenName: site.firstName,
    familyName: "Kartha",
    description: site.description,
    url: `${site.url}/`,
    image: `${site.url}/media/portrait/palms.webp`,
    jobTitle: site.role,
    address: { "@type": "PostalAddress", addressLocality: "Kochi", addressRegion: "Kerala", addressCountry: "IN" },
    [education.graduated ? "alumniOf" : "affiliation"]: { "@type": "CollegeOrUniversity", name: education.university },
    knowsAbout: skillGroups.flatMap((g) => g.items.filter((s) => s.evidence?.length).map((s) => s.name)),
    sameAs: [site.contact.linkedin, site.contact.github],
  },
};
