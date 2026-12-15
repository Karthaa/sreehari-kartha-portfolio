/**
 * Research shown on the site. Everything in `practice` is checkable in the
 * repositories. The paper stays hidden until its acceptance document and
 * author list have been checked: set `verified: true` and fill the fields.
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
      body: "7,874 forecasts from 2012 to 2019, each made using only earlier years. 72.7% landed within 20% of the real yield, shown beside the simple guess it has to beat.",
    },
    {
      project: "Buddy2Trade",
      href: "/work/buddy2trade",
      title: "Strategy research that tries not to fool itself",
      body: "Parameter sweeps across 11,000+ variations, judged out of sample over four data splits, with Indian transaction costs modelled before any result is taken seriously.",
    },
  ],
  paper: {
    verified: false,
    title:
      "Amodal 4D Layer Fields: Feed-Forward Decomposition of Monocular Video into Editable, Temporally Persistent 3D Object Layers",
    venue: "IRIS 27",
    authors: "",
    status: "",
  },
};
