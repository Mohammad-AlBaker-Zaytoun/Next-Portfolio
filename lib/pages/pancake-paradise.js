const page = {
  line: "A website for a pancake shop that was starting out: what it makes, where it is and how to order.",
  video: {
    src: "/assets/media/pancake-paradise-demo.mp4",
    poster: "/assets/media/pancake-paradise-poster.webp",
    caption: "The home page, the featured pancake, its product page and the product list. 17 seconds, no sound.",
  },
  problem: [
    "A new pancake shop needed a page it could send people to, with its products and a way to order.",
  ],
  built: [
    "The shop's version of the site: name, logo, illustrations and text.",
    "Products, menu and pages kept in the code, in place of a Shopify connection.",
    "A call to order button on the product page, in place of an online cart.",
    "An about page, and a contact page with a map.",
  ],
  decisions: [
    {
      title: "Order by phone",
      text: "The product page calls the shop instead of filling a cart. There is no checkout to run, and no online payment.",
    },
    {
      title: "No shop service behind it",
      text: "The products live in the code, so there is no Shopify account to keep. A change to the menu is a change to the code.",
    },
  ],
  pictures: [
    { src: "/assets/media/pancake-paradise-home.webp", alt: "Pancake Paradise home page with the logo, navigation and a pancake illustration", caption: "The home page." },
    { src: "/assets/media/pancake-paradise-featured.webp", alt: "Featured products with a card for the Normal Pancake", caption: "The featured pancake on the home page." },
    { src: "/assets/media/pancake-paradise-product.webp", alt: "Product page with a photo of a pancake stack, price and call to order button", caption: "The product page, with price and call to order." },
  ],
  credits: "Built on panini-cake, an open source storefront by Stefano Galiffa.",
};

export default page;
