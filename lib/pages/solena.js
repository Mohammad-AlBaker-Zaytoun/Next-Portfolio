// Content of /work/solena.
const page = {
  line: "An online store for a skincare brand in Lebanon: a serum, a face cream and a Gua Sha, sold one by one or as sets.",
  video: {
    src: "/assets/media/solena-store.mp4",
    poster: "/assets/media/solena-poster.webp",
    caption: "Scrolling the home page, adding the serum, then turning the bag into a set. 16 seconds, no sound.",
  },
  problem: [
    "The collection is small: three products and two sets. The store has to explain each product well and show how they work together, not help people search through a long list.",
    "The sets cost less than the products bought one by one. A customer who already has the serum in the bag should not have to start again to get the set price.",
  ],
  built: [
    "The store: product pages with ingredients and directions, sets, search, favorites and skincare guides.",
    "A bag that offers the matching set and swaps it in with one click.",
    "Checkout as a guest or with an account, with cash on delivery.",
    "Reviews, a newsletter and an order page for customers.",
    "Cookie settings where analytics and ads are two separate choices.",
  ],
  steps: {
    intro: "The bag stays in the browser. The server works out what it costs.",
    items: [
      { title: "Add to bag", text: "The browser saves the product, size and quantity." },
      { title: "Check the price", text: "The bag page sends product ids and quantities to the server, which returns the total." },
      { title: "Offer the set", text: "If one more product completes a set, the bag shows it with the saving." },
      { title: "Check out", text: "Delivery is priced for the chosen location. The customer pays in cash when the order arrives." },
    ],
  },
  decisions: [
    {
      title: "Prices come from the server",
      text: "The browser never sends a price, only what is in the bag. An old or edited bag cannot change the total. In exchange, the bag page waits a moment for the answer.",
    },
    {
      title: "The set replaces the product",
      text: "When you accept the offer, the serum line becomes the Daily Care Duo. There is one line, one price and no discount code to type.",
    },
    {
      title: "Three products, three words",
      text: "Nourish, Hydrate and Massage each stand for one product. The same words appear on the home page, in the shop and on the product pages.",
    },
  ],
  pictures: [
    { src: "/assets/media/solena-home.webp", alt: "Soléna home page with the words In rhythm with your skin around a woman holding the face cream", caption: "The home page." },
    { src: "/assets/media/solena-shop.webp", alt: "Three product cards: Gua Sha, face cream and serum, each with a price and an Add to bag button", caption: "The three products in the shop, with filters above." },
    { src: "/assets/media/solena-cream.webp", alt: "Product page of the face cream with price, quantity and an offer for the full set", caption: "A product page. The box on the right offers the full set." },
    { src: "/assets/media/solena-ritual.webp", alt: "Page of the Complete Ritual Set at 90 dollars instead of 120", caption: "The set of three, with the saving next to the price." },
  ],
};

export default page;
