const page = {
  line: "The company website, online store and academy of Zaytoun Solutions, with the back office that runs them. All in one codebase.",
  video: {
    src: "/assets/media/zaytoun-solutions.mp4",
    poster: "/assets/media/zaytoun-solutions-poster.webp",
    caption: "Building a PC, searching the store in Arabic, and the 3D printing page. 18 seconds, no sound.",
  },
  problem: [
    "The company sells computers and parts, repairs them, prints in 3D and teaches. Each of these needs its own pages, but they share the same customers and the same staff.",
    "The store also has tens of thousands of products. Search and browsing had to stay quick without reading the whole database on every visit.",
  ],
  built: [
    "The company pages, the store, the academy and the blog.",
    "A PC builder that goes part by part, checks that the parts fit and shows the build as it grows.",
    "Store search that understands Arabic, and Arabic written in Latin letters.",
    "Checkout with Whish Money, cash on delivery or account balance.",
    "The back office: products, orders, customers, shipping, promo codes and more.",
    "The server side that the Zaytoun Store phone app also uses.",
  ],
  steps: {
    intro:
      "The store does not search the live database. It reads a packed copy of the catalogue.",
    items: [
      { title: "Products", text: "Staff add and edit them in the back office. They are kept in Firestore." },
      { title: "Packed copy", text: "Every night the catalogue is packed into a few compressed pieces. Edits made during the day are added on top." },
      { title: "One source", text: "Lists, search, sitemaps and the PC builder all read that copy." },
      { title: "Order", text: "The server reads the prices again and reserves the stock before it saves an order." },
    ],
  },
  decisions: [
    {
      title: "Say when a fact is missing",
      text: "If a product page does not give the length of a graphics card, the PC builder does not say it fits. It says that staff will check. Some builds carry a note because of this.",
    },
    {
      title: "Arabic words, English products",
      text: "Product names are in English. The search turns an Arabic word into the English one and looks for both, so nothing that was found before is lost.",
    },
    {
      title: "Prices come from the server",
      text: "The browser sends only which products and how many. The server works out the total, so a changed page cannot change a price.",
    },
    {
      title: "One codebase",
      text: "The website, store, academy and back office share sign-in, data and design. In exchange, a change to shared code has to be checked in all of them.",
    },
  ],
  results: [
    { value: "76,494", text: "product pages in the sitemap, December 2026" },
    { value: "296", text: "server routes in the code" },
    { value: "54", text: "back office pages" },
  ],
  pictures: [
    { src: "/assets/media/zaytoun-solutions-pc.webp", alt: "PC builder with an open computer case on the left and the parts with prices on the right", caption: "A finished build in the PC builder, with each part and its price." },
    { src: "/assets/media/zaytoun-solutions-search.webp", alt: "Store search box with an Arabic word and a list of monitors under it", caption: "Searching for \"screen\" in Arabic finds monitors." },
    { src: "/assets/media/zaytoun-solutions-print.webp", alt: "3D printing page with a finished printed object inside a printer", caption: "The 3D printing page. The object is printed as you scroll." },
    { src: "/assets/media/zaytoun-solutions-academy.webp", alt: "Olive Tree Academy page with an olive character beside the buttons", caption: "Olive Tree Academy, the teaching side." },
  ],
};

export default page;
