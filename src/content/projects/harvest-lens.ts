import type { Project } from "./types";

/** Source: github.com/Karthaa/harvest-lens (README; backtest re-run Dec 2026 and matched). */
export const harvestLens: Project = {
  slug: "harvest-lens",
  title: "Harvest Lens",
  category: "Machine learning · Agriculture",
  tagline: "Crop yield forecasts for 30 Indian states, tested only on years the model had never seen.",
  colors: { bg: "#d5ec55", fg: "#10291d", pop: "#7a1c18" },
  drawing: {
    kind: "stalks",
    /** Fixed by src/content/harvest.ts, which holds the result of every forecast. */
    count: 7874,
    caption: "forecasts tested against the real harvest, one stalk each. The 73% still standing landed within 20% of it.",
  },
  year: "2026",
  role: "Model, testing, dashboard and deployment",
  context: "Rebuilt from a hackathon prototype by Team Error404",
  status: {
    label: "Live",
    tone: "live",
    detail: "Live and public. The records end in 2019, so the dashboard forecasts the 2020 season.",
  },
  stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "pytest", "JavaScript", "SVG charts", "GitHub Actions", "Vercel"],
  cover: {
    src: "/media/harvest/home.webp",
    alt: "Harvest Lens dashboard: 'Rice yield in Kerala is up 36% since 1998', with key figures and a chart of yield by year against the national line",
    frame: "browser",
    width: 1600,
    height: 1000,
  },
  gallery: [
    { src: "/media/harvest/forecast.webp", alt: "The forecast form set to winter rice in Kerala, showing 3.07 tonnes per hectare for 2020 with a low and high end", caption: "Pick a crop, state and season, and get a forecast with a low and a high end.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/harvest/model.webp", alt: "Six approaches compared on the same test, with a year-by-year chart of the model against last season", caption: "The results page shows the simple guess beside the model, including where it wins.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/harvest/states.webp", alt: "Rice yield and area by state, with Kerala highlighted", caption: "Every state ranked, with the chosen one picked out.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/harvest/climate.webp", alt: "Season mix for rice in Kerala beside a scatter of rainfall against yield", caption: "Which season carries the crop, and how yield moves with rain.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/harvest/phone.webp", alt: "Harvest Lens on a phone, showing the forecast and what drove it", caption: "On a phone, the forecast comes with the reasons behind it.", frame: "phone", width: 585, height: 1266 },
  ],
  live: { label: "Visit live project", href: "https://harvest-lens-opal.vercel.app" },
  source: { label: "View source on GitHub", href: "https://github.com/Karthaa/harvest-lens" },
  sections: [
    {
      id: "overview",
      title: "Overview",
      body: [
        "Harvest Lens forecasts the next season's yield for a crop, state and season in India. It learns from 23 years of state records covering 55 crops and 30 states, and puts the forecast in a dashboard anyone can open.",
        "It began as a hackathon prototype that placed 4th in the Smart India Hackathon internal round with Team Error404. I went back to it, found that its accuracy could not be trusted, and rebuilt it from scratch.",
      ],
    },
    {
      id: "problem",
      title: "What was wrong with the first one",
      list: [
        { title: "The answer was in the question", body: "Yield is production divided by area, and the prototype was given production as an input." },
        { title: "The future leaked into the past", body: "Records were split at random, so the model trained on later years and was tested on earlier ones." },
        { title: "Two columns were not real", body: "Fertilizer and pesticide were one national rate multiplied by area. They said nothing about any field, so they are gone." },
        { title: "Nothing to compare with", body: "There was no simple guess to beat, so a good score meant very little." },
      ],
    },
    {
      id: "testing",
      title: "How it is tested",
      body: [
        "For every year from 2012 to 2019, the model trains only on earlier years and then forecasts that one. Each forecast is compared with the harvest that was actually recorded, and with what you would get by repeating last season's yield.",
        "Automated tests change the later years and check that the inputs for earlier ones stay the same. They run on every push.",
      ],
    },
    {
      id: "features",
      title: "Results",
      list: [
        { title: "7,874", body: "forecasts tested, each on a year the model had not seen" },
        { title: "72.7%", body: "landed within 20% of the real yield. Repeating last season's yield gets 72.4%, so on a typical year the two are level" },
        { title: "9%", body: "lower error on the measure that punishes big misses (log RMSE 0.261, against 0.288 for last season's yield). This is what the model adds" },
        { title: "473", body: "records removed as likely data-entry errors, such as 12.4 million hectares of rice in Odisha in 2012" },
      ],
    },
    {
      id: "architecture",
      title: "How it works",
      body: [
        "A gradient-boosted model (300 small trees, scikit-learn) starts from last season's yield and learns how far to adjust it, using the recent trend, the crop's long-run level in that state and season, and rainfall.",
        "There is no server. The trained trees are exported to a file and run in the visitor's browser, and an automated check confirms that the browser and Python give the same forecasts.",
      ],
    },
    {
      id: "role",
      title: "My role",
      body: ["The rebuild: data cleaning, the model, its tests, the dashboard and the deployment. The original prototype was a Team Error404 project."],
    },
    {
      id: "decisions",
      title: "Challenges and decisions",
      list: [
        { title: "Publishing a modest number", body: "Last season's yield is a hard guess to beat. I show it beside the model instead of leaving it out." },
        { title: "A range, not one figure", body: "Each forecast has a low and a high end that cover 80% of the errors in the test." },
        { title: "Choosing the smaller model", body: "A random forest scored about the same. Gradient boosting is smaller to send to a browser." },
        { title: "Coconuts", body: "Coconut is counted in nuts, not tonnes. Left alone, that one crop makes any accuracy score look better than it is." },
      ],
    },
    {
      id: "status",
      title: "What it cannot do",
      body: [
        "It describes a typical field in a state, not a particular farm, soil or variety. The test also used the rainfall that was really recorded. A true forecast would need a rainfall outlook, so the scores are slightly optimistic. Rain turned out to matter least, so the effect is small.",
      ],
    },
    {
      id: "next",
      title: "What comes next",
      list: [
        { title: "Districts instead of states", body: "Smaller areas would make the forecast useful to someone who farms there." },
        { title: "Weather by season", body: "Rain and temperature during the growing months say more than a yearly total." },
      ],
    },
  ],
};
