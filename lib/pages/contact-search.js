const page = {
  line: "Type a name, a number or a place, and the globe flies to the matches. A private app that runs on one PC. The contacts shown here are invented.",
  video: {
    src: "/assets/media/contact-search.mp4",
    poster: "/assets/media/contact-search-poster.webp",
    caption: "A misspelt name is corrected, the globe moves to France and one contact is opened. Every contact is invented. 17 seconds, no sound.",
  },
  problem: [
    "Contacts pile up in spreadsheets, PDFs, exports and databases, each with its own columns and spelling. I wanted one search field over all of them that forgives typos and reads names across Latin, Arabic and Hebrew letters.",
    "It had to stay on my own computer, with no search server and no cloud. The app is private, so the video and the pictures on this page use invented contacts.",
  ],
  built: [
    "A worker that reads Excel, Word, PDF, CSV, JSON, SQLite and PostgreSQL sources into one shape.",
    "The search: whole words first, then parts of words, then typos.",
    "The globe, with a flat map for browsers without WebGL.",
    "Sign-in, encrypted history and backups, and a security log.",
  ],
  steps: {
    intro:
      "Each refresh of a source becomes a new copy. The old copy stays searchable until the new one is ready.",
    items: [
      { title: "Read the source", text: "A file or a database is read and its columns are mapped to the same fields." },
      { title: "Load a new copy", text: "The rows go into a new table that nobody can search yet." },
      { title: "Index, then swap", text: "The indexes are built, and one transaction makes the new copy the live one." },
      { title: "Search and fly", text: "Matches are counted by place, and the globe flies to the country or city." },
    ],
  },
  decisions: [
    {
      title: "Replace a whole partition",
      text: "A refresh never edits the rows people are searching. It attaches a new PostgreSQL partition in their place. The cost is disk space for two copies of a source.",
    },
    {
      title: "Make the typos, then look them up",
      text: "For a longer word that matches nothing, the app writes out every word one edit away and looks those up by primary key. The work does not grow with the number of stored words.",
    },
    {
      title: "Two indexes for two questions",
      text: "A whole-word index answers names, numbers, places and filters. A trigram index answers parts of words. Both are built after loading, not row by row.",
    },
    {
      title: "Refuse a suspicious refresh",
      text: "If a new copy is empty or has fewer than half the rows of the old one, it waits for an admin to confirm it.",
    },
  ],
  pictures: [
    { src: "/assets/media/globe-at-rest.webp", alt: "A green globe made of dots with an empty search field across it", caption: "The globe at rest, with one search field." },
    { src: "/assets/media/globe-typo-corrected.webp", alt: "A map of France with four cities marked, beside a list of invented contacts and a note that the spelling was corrected", caption: "The search says what it corrected." },
    { src: "/assets/media/globe-city-lights.webp", alt: "A globe over the Americas with city names and counts of invented contacts", caption: "A light for every city with contacts. The counts come from invented data." },
    { src: "/assets/media/globe-connections.webp", alt: "Lines on the globe from one invented organisation to others in several cities, beside a panel listing 15 connections", caption: "Invented organisations joined because they share a website." },
  ],
  credits:
    "Map: © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. City names by GeoNames, CC BY 4.0. Earth pictures by NASA Blue Marble. Borders by Natural Earth.",
};

export default page;
