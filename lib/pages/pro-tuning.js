// Content of /work/pro-tuning.
const page = {
  line: "The website and parts store of a car tuning workshop in Beirut. Choose your car, and the store shows the parts listed for it.",
  video: {
    src: "/assets/media/pro-tuning-store.mp4",
    poster: "/assets/media/pro-tuning-poster.webp",
    caption: "The opening scene, then parts for a 2018 BMW M3, a search and the cart. 17 seconds, no sound.",
  },
  problem: [
    "The store lists more than six thousand parts. Many are made for certain cars, so a plain list is of little use to someone who owns one car.",
    "Some work cannot be sold with a price and a button. A custom build needs a conversation first, so the site also has to take quote requests.",
  ],
  built: [
    "The workshop site: services, packages, process and contact.",
    "The store: vehicle filter, search, categories, sorting and a page for every part.",
    "A cart kept in the browser, with card payment through Whish Money.",
    "A quote form that already knows which part you came from.",
    "Opening scenes on the home page and the store that move as the page scrolls.",
  ],
  steps: {
    intro: "The catalog comes with the store page, and the browser does the filtering.",
    items: [
      { title: "Choose the car", text: "Make, then model, then year. Each choice fills the next list." },
      { title: "Narrow it down", text: "Search by name or pick a category inside the parts for that car." },
      { title: "Open the part", text: "Photos, price, stock and the cars it is listed for." },
      { title: "Buy or ask", text: "Add it to the cart, or send a quote request about it." },
    ],
  },
  decisions: [
    {
      title: "Filtering in the browser",
      text: "Changing the car or the search does not ask the server for a new list, so the results change in place. The cost is a heavier first load: the store page is 589 kB compressed.",
    },
    {
      title: "The car is remembered",
      text: "The choice is saved in the browser and written in the address. It is still there on the next visit, and a filtered list can be shared as a link.",
    },
    {
      title: "Honest about fitment",
      text: "Cars are matched from part names. The store says so, tells you how many parts list no year, and asks you to confirm before ordering.",
    },
    {
      title: "An opening you can skip",
      text: "The scene is a series of still pictures drawn one after another. They have to load first, so a Skip intro button is there from the start.",
    },
  ],
  results: [
    { value: "6,037", text: "products in the store" },
    { value: "35", text: "car makes to choose from" },
    { value: "6,037 to 35", text: "parts left after choosing a 2018 BMW M3" },
  ],
  pictures: [
    { src: "/assets/media/pro-tuning-home.webp", alt: "Pro Tuning home page with a dark car in a workshop behind the words Engineer your drive", caption: "The end of the opening scene on the home page." },
    { src: "/assets/media/pro-tuning-store.webp", alt: "Store filtered to a 2018 BMW M3 with three part cards", caption: "The store after choosing a 2018 BMW M3." },
    { src: "/assets/media/pro-tuning-product.webp", alt: "Product page of a downpipe with photos, price and buttons to add to cart or request a quote", caption: "A part page, with the cart and the quote request side by side." },
    { src: "/assets/media/pro-tuning-quote.webp", alt: "Empty quote form with vehicle fields and the name of the part already filled in", caption: "The quote form, opened from a part. The part is already named." },
  ],
};

export default page;
