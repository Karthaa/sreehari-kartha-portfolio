import type { Project } from "./types";

/** Source: github.com/Karthaa/spacego-2 (README, docs/ARCHITECTURE.md, intent.yaml). */
export const spacego: Project = {
  slug: "spacego",
  title: "SpaceGo",
  category: "Full-stack product · Workspace marketplace",
  tagline:
    "Book any space in Kochi by the hour or the day, from a desk to an auditorium, with host-confirmed reservations and an MCP server for AI assistants.",
  colors: { bg: "#b4cfda", fg: "#10291d", pop: "#7a1c18" },
  drawing: {
    kind: "plans",
    count: 64,
    caption: "real Kochi venues in the directory, one floor plan each. Those whose owners have not joined are marked 'Not on SpaceGo yet'.",
  },
  year: "Nov – Dec 2026",
  role: "Product and engineering, end to end",
  context: "Built during my AI Engineer Internship at Orunbase",
  status: {
    label: "Staging deployment",
    tone: "live",
    detail: "A working trial focused on Kochi. Online payment is not live yet; guests pay the host directly.",
  },
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Supabase",
    "PostgreSQL + PostGIS",
    "MapLibre GL",
    "MCP",
    "Cloudflare Workers",
    "GitHub Actions",
    "Playwright + axe",
  ],
  cover: {
    src: "/media/spacego/home.webp",
    alt: "SpaceGo home page: 'Book any space in Kochi, by the hour or the day' with a search bar for place, type of space and people",
    frame: "browser",
    width: 1600,
    height: 1000,
  },
  gallery: [
    { src: "/media/spacego/spaces.webp", alt: "The list of spaces with filters for booking length, price and people", caption: "Search with filters for booking length, price in rupees, people and review state.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/spacego/map.webp", alt: "Spaces near you on a map of Kochi", caption: "Near me: PostGIS radius search on a map, with approximate points to protect addresses.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/spacego/venue.webp", alt: "A venue page with capacity, area and how to book", caption: "Venue pages put capacity and place first, and say plainly when a venue is not on SpaceGo yet.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/spacego/ai.webp", alt: "The Book with AI page with the connector address and setup steps", caption: "Book with AI: Claude, ChatGPT and other MCP clients can search, check times and price a booking.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/spacego/home-dark.webp", alt: "Browse by type of space in dark mode, with a floor-plan drawing per type", caption: "Floor-plan drawings instead of stock photos, so no borrowed image passes for a real venue.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/spacego/fees.webp", alt: "The fees page: free to list, 0% brokerage, 10% service fee for guests", caption: "Fees in one place in the code, read by the fees page, the booking panel and the MCP server.", frame: "browser", width: 1600, height: 1000 },
    { src: "/media/spacego/home-phone.webp", alt: "SpaceGo on a phone", caption: "On a phone, the search stacks and a tab bar keeps the main actions in reach.", frame: "phone", width: 585, height: 1266 },
  ],
  live: {
    label: "Visit live project",
    href: "https://spacego-2-web-stage.kartha.workers.dev/",
    note: "Staging deployment",
  },
  source: { label: "View source on GitHub", href: "https://github.com/Karthaa/spacego-2" },
  sections: [
    {
      id: "overview",
      title: "Overview",
      body: [
        "SpaceGo is a marketplace for flexible spaces in Kochi: desks, offices, meeting rooms, studios, event halls, auditoriums and parking. Guests search by area or near them, compare on a map and request a booking; hosts list for free and accept or decline each request; admins review every listing before it goes live.",
        "AI assistants are first-class users too. SpaceGo's MCP server lets Claude, ChatGPT and other clients search spaces, check a time and price a booking, then hand the guest a link that opens the booking already filled in.",
      ],
    },
    {
      id: "problem",
      title: "The problem",
      body: [
        "Finding a short-term space in Kochi means phone calls, unclear prices and brokers. Owners of idle floors have no simple way to rent them by the hour, and guests rarely see the full price before they commit.",
      ],
    },
    {
      id: "why",
      title: "Why I built it",
      body: [
        "To build a complete, trustworthy marketplace end to end during my internship, and to explore what booking looks like when an AI assistant is one of the clients.",
      ],
    },
    {
      id: "users",
      title: "Who it is for",
      list: [
        { title: "Guests", body: "Find a space by area or near them, see the full price in rupees, and request or instantly book." },
        { title: "Hosts", body: "List for free with 0% brokerage, set hourly, daily or monthly prices, choose a cancellation policy, and accept or decline requests." },
        { title: "Admins", body: "Review listings, record dated checks, handle reports, moderate reviews and manage roles." },
        { title: "AI assistants", body: "Search, check availability and price bookings through read-only MCP tools." },
      ],
    },
    {
      id: "features",
      title: "Key workflows",
      list: [
        { title: "Search and Near me", body: "Search by area, type and filters, or find spaces within 1 to 25 km on a map using PostGIS." },
        { title: "Host-confirmed booking", body: "The guest sees host price, the 10% service fee and the total before sending. The database refuses overlapping bookings and keeps every status change." },
        { title: "Listing review", body: "Every host listing is reviewed by an admin before publishing. Verification badges appear only for checks an admin actually recorded, with a date." },
        { title: "Genuine reviews", body: "Only guests whose confirmed stay has ended can review, once per booking." },
        { title: "Book with AI", body: "An MCP server at /mcp exposes search, availability and pricing tools that need no sign-in, and hands back a booking link." },
        { title: "64 real Kochi venues", body: "Venues whose owners have not joined are marked 'Not on SpaceGo yet', show their sources, and let guests ask SpaceGo to bring them on board." },
      ],
    },
    {
      id: "architecture",
      title: "Architecture",
      body: [
        "A Next.js 16 app runs on Cloudflare Workers through OpenNext. The browser talks to Supabase directly with a publishable key, so the database enforces every rule itself: row-level security on every table, guarded SECURITY DEFINER functions for bookings and reviews, triggers that send edited listings back to review, and a sanitised view that rounds map points and hides private fields.",
        "Server layouts verify the session and role for the guest, host and admin areas. Security headers, including a Content-Security-Policy, are applied on every page.",
      ],
    },
    {
      id: "role",
      title: "My role",
      body: [
        "Product and engineering, end to end: the data model and its security rules, the interface, the MCP server, tests, and the move of the deployment from Vercel to Cloudflare Workers through Orunbase's Orun pipeline.",
      ],
    },
    {
      id: "decisions",
      title: "Challenges and decisions",
      list: [
        { title: "Security in the database", body: "Because the browser holds a public key, every permission lives in Postgres. SQL tests run each rule inside a rolled-back transaction." },
        { title: "Privacy by default", body: "Maps show an approximate point. The street address stays hidden until the host shows it or confirms a booking." },
        { title: "Trust over growth", body: "No invented ratings, photos or availability. Floor-plan drawings stand in for venues without real photos." },
        { title: "Merging is deploying", body: "A merge to main deploys stage, smoke-tests it, then deploys production. CI runs lint, types, unit tests, Playwright with axe accessibility checks, and a gitleaks scan of history." },
      ],
    },
    {
      id: "status",
      title: "Where it stands",
      body: [
        "A working trial in Kochi. The link above opens the staging deployment. SpaceGo takes no payment online yet: guests pay the host directly and hosts receive a monthly statement of service fees.",
      ],
    },
    {
      id: "next",
      title: "What comes next",
      list: [
        { title: "Bring venues on board", body: "Turn 'Not on SpaceGo yet' venues into listed hosts." },
        { title: "Online payment", body: "Add payment on SpaceGo, with at least 30 days' notice to hosts before terms change." },
      ],
    },
  ],
};
