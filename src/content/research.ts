/**
 * Research shown on the site. Everything in `practice` is checkable in the
 * repositories. The paper was checked against its selection email and author
 * list. At Sreehari's request it says "a team of five": no names, and no
 * "author" or "co-author". Selection is not publication: never write "published" unless it is.
 */
export const research = {
  practice: [
    {
      project: "Kshetra Sannidhi",
      href: "/work/kshetra-sannidhi",
      title: "A Malayalam calendar engine, validated against the national almanac",
      body: "An astronomical engine for Malayalam month, tithi and nakshatra, checked against the Government of India's Rashtriya Panchang for 2026 to 2027: all 400 tithi endings and 390 nakshatra endings fell within one minute.",
    },
    {
      project: "Kshetra Sannidhi",
      href: "/work/kshetra-sannidhi",
      title: "A source-backed record of 126 temples",
      body: "816 statements, each tied to its sources, drawn from 355 catalogued sources with reliability ratings. Software can never mark a statement Verified; only a human reviewer can.",
    },
    {
      project: "Harvest Lens",
      href: "/work/harvest-lens",
      title: "A crop forecast tested on years it never saw",
      body: "7,874 forecasts from 2012 to 2019, each made using only earlier years. 72.7% landed within 20% of the real yield, against 72.4% for repeating last season's yield. The gain is on big misses: 9% lower log error.",
    },
    {
      project: "Buddy2Trade",
      href: "/work/buddy2trade",
      title: "Strategy research that tries not to fool itself",
      body: "Parameter sweeps across 11,000+ variations, judged out of sample over four data splits, with Indian transaction costs modelled before any result is taken seriously. Paper trading is going well so far; I publish no figures until the record is longer.",
    },
  ],
  paper: {
    verified: true,
    title:
      "Amodal 4D Layer Fields: Feed-Forward Decomposition of Monocular Video into Editable, Temporally Persistent 3D Object Layers",
    venue: "IRIS'27, International Research Conference on Computer Vision, IIT Madras",
    // Changed to true automatically on 4 January 2027 by .github/workflows/paper-presented.yml.
    presented: false,
    upcoming: {
      status: "Presenting at IIT Madras on 2 and 3 January 2027",
      journey: "Our team of five had a paper selected for IRIS'27. We present the poster on 2 and 3 January 2027 at the conference hosted by Shaastra, IIT Madras.",
    },
    done: {
      status: "Presented at IIT Madras, 2 and 3 January 2027",
      journey: "Our team of five presented a paper as a poster on 2 and 3 January 2027 at IRIS'27, the conference hosted by Shaastra, IIT Madras.",
    },
    role: "Made in a team of five from Jain (Deemed-to-be University), Kochi",
    body: "One model that splits a single-camera video into separate 3D objects, including the sides the camera never saw, so an object edited once stays changed in every frame. On 999 synthetic test clips, training all its parts together gave small but significant gains over the same model trained in two stages. The shapes it recovers are still coarse.",
    link: { label: "Visit the IRIS'27 site", href: "https://iris.shaastra.org/" },
  },
};
