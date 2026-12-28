const page = {
  line: "A menu that guests open by scanning a QR code, with an admin area for the people who run the place. Built for restaurants and cafés.",
  video: {
    src: "/assets/media/qr-menu-demo.mp4",
    poster: "/assets/media/qr-menu-poster.webp",
    caption: "Changing sections, opening a dish and building a basket on the demo menu. 16 seconds, no sound.",
  },
  problem: [
    "A printed menu has to be printed again when a dish or a price changes. A menu on the guest's phone changes when the staff save it.",
    "The staff also need one place for what comes after the menu: orders, the kitchen, tables and reservations.",
  ],
  built: [
    "The menu: sections, search, dietary filters, favourites and a link to any single dish.",
    "A basket with notes per dish, for dine in, delivery or pickup. Guests sign in to send an order.",
    "Table reservations, and a screen for delivery drivers.",
    "An admin area for the menu, orders, the kitchen, tables, stock, users, reports and the QR code.",
  ],
  steps: {
    intro: "Guests and staff use the same web app. Firebase holds the data and Supabase holds the pictures.",
    items: [
      { title: "Scan", text: "The QR code opens the menu in the phone's browser." },
      { title: "Choose", text: "The guest fills a basket and picks a table, delivery or pickup." },
      { title: "Send", text: "The order is saved, and WhatsApp can open with the order already written." },
      { title: "Prepare", text: "The kitchen screen updates as orders arrive and move forward." },
    ],
  },
  decisions: [
    {
      title: "Browse first, sign in last",
      text: "Anyone can read the menu and fill a basket. An account is only asked for when the order is sent.",
    },
    {
      title: "One price, two currencies",
      text: "Each dish has one price. The second currency is worked out from an exchange rate kept in the settings, so a rate change does not mean editing every dish.",
    },
    {
      title: "Direction follows the text",
      text: "A description written in Arabic is laid out right to left on its own, next to English ones.",
    },
    {
      title: "Favourites without an account",
      text: "Favourites are kept in the guest's browser. Nothing to sign up for, but they do not follow the guest to another phone.",
    },
  ],
  results: [
    { value: "11", text: "dishes and drinks in 4 sections on the demo menu" },
    { value: "12", text: "screens in the admin area" },
  ],
  pictures: [
    { src: "/assets/media/qr-menu-list.webp", alt: "Menu list with section tabs, search and dishes with photos and prices", caption: "The food section, with prices in US dollars and Lebanese pounds." },
    { src: "/assets/media/qr-menu-item.webp", alt: "Avocado toast opened with its description, ingredients, calories and price", caption: "One dish, with ingredients, calories and an add to basket button." },
    { src: "/assets/media/qr-menu-order.webp", alt: "Order window with two dishes, quantities, notes, total and dining option", caption: "The basket, with a note for each dish and the choice of table." },
    { src: "/assets/media/qr-menu-dark.webp", alt: "Drinks section of the menu in dark mode", caption: "The drinks section in dark mode." },
  ],
};

export default page;
