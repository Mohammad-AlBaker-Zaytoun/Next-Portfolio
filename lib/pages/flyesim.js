const page = {
  line: "A store for travel eSIMs. Travellers pick a country, a region or a global plan and buy mobile data before they leave. I worked on the backend.",
  video: {
    src: "/assets/media/flyesim.mp4",
    poster: "/assets/media/flyesim-poster.webp",
    caption: "Searching for Japan, choosing a plan, the regions, then the store in Arabic. 18 seconds, no sound.",
  },
  problem: [
    "Travellers need mobile data when they land, without looking for a SIM card shop. An eSIM is installed on the phone, so it can be bought before the trip.",
    "The store lists 208 local destinations and 11 regions, counted on 28 December 2026. Each one opens a page with its plans, their data, validity and price.",
  ],
  built: ["Backend work with Node.js, MongoDB, Firebase and Supabase."],
  steps: {
    intro: "This is the product as a traveller sees it.",
    items: [
      { title: "Choose a destination", text: "Search for a country, or open the regional and global lists." },
      { title: "Compare plans", text: "Each plan shows its data, how many days it lasts and its price in dollars." },
      { title: "Check out", text: "Pick a plan and go to the checkout." },
      { title: "Install the eSIM", text: "A guide covers iOS and Android, with automatic and manual activation." },
    ],
  },
  pictures: [
    { src: "/assets/media/flyesim-destinations.webp", alt: "Flyesim store with a search box and a list of countries with flags", caption: "The list of destinations, with search and local, regional and global tabs." },
    { src: "/assets/media/flyesim-plans.webp", alt: "Plans for Japan with data, validity and price", caption: "The plans for Japan." },
    { src: "/assets/media/flyesim-arabic.webp", alt: "Flyesim store in Arabic with country names and flags, laid out right to left", caption: "The store in Arabic, right to left." },
  ],
};

export default page;
