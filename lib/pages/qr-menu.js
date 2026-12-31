const page = {
  line: "A restaurant menu that opens from a QR code. The order prints as a paper ticket, and the guest tears it off and follows it along the kitchen's rail.",
  video: {
    src: "/assets/media/qr-menu-v2.mp4",
    poster: "/assets/media/qr-menu-v2-poster.webp",
    caption: "Two dishes print on the ticket, one gets a note, and the ticket is torn off. In the demo kitchen it is cooked, marked ready and served. Sample menu, no real order. 23 seconds, no sound.",
  },
  problem: [
    "A guest who orders from a phone often cannot tell what happens next. Here the order is a ticket they can see: first in the printer, then on the kitchen's rail.",
    "The people who run the place need the other side of it: the kitchen, the tables, the menu and the bookings, also from a phone.",
  ],
  built: [
    "The menu, with search over every dish, filters, favourites and a link to any single dish.",
    "A till that prints each dish you add, with a note per dish and a total in dollars and Lebanese pounds.",
    "Orders for a table, pick up or delivery, and table reservations.",
    "A kitchen screen where tickets hang under Waiting, Cooking and Ready.",
    "A staff area for orders, dishes, tables, stock, bookings, users, reports and QR codes, and a screen for drivers.",
    "English and Arabic, with the whole page turned right to left, and day and night colours.",
  ],
  steps: {
    intro: "Guests and staff use the same web app. Firebase holds the accounts and orders, and Supabase holds the pictures.",
    items: [
      { title: "Scan", text: "Each table can have its own QR code, which opens the menu with the table filled in." },
      { title: "Choose", text: "Every dish you add prints on the ticket. It is still there after a reload." },
      { title: "Tear and send", text: "Pull the paper or press the button. A real order needs an account." },
      { title: "Follow it", text: "The kitchen moves the ticket along, and the guest sees each step on their own screen." },
    ],
  },
  decisions: [
    {
      title: "The server sets the price",
      text: "The browser sends only which dishes and how many. The server reads the names and prices from the database. If a price changed in the meantime, the guest is asked to look again.",
    },
    {
      title: "Sending twice makes one order",
      text: "Each ticket carries its own key. If the phone loses its connection and sends again, the server finds the same order and does not make a second one.",
    },
    {
      title: "Try it without an account",
      text: "A visitor can send a ticket to a pretend kitchen and play the cook. It is marked as a demo, runs in the browser and saves nothing.",
    },
    {
      title: "Guests see only their own tickets",
      text: "The database rules let a customer read their own orders and nobody else's. Staff pages are checked on the server for the right role.",
    },
  ],
  results: [
    { value: "409", text: "automated tests on the menu, the ticket, the orders and who may do what" },
    { value: "13", text: "parts in the staff area, laid out for a phone too" },
    { value: "2", text: "languages, each in its own reading direction" },
  ],
  pictures: [
    { src: "/assets/media/qr-menu-v2-ticket.webp", alt: "Orange menu with avocado toast, salad and sandwich, a yellow paper ticket in a till, and a green kitchen wall with order tickets", caption: "The menu, the ticket in the till and the demo kitchen, with sample orders." },
    { src: "/assets/media/qr-menu-v2-arabic.webp", alt: "The dessert section in Arabic with night colours, laid out from right to left", caption: "Desserts in Arabic with the night colours. Dish names stay as the restaurant wrote them." },
    { src: "/assets/media/qr-menu-v2-phone.webp", alt: "Three phone screens: the menu, the open ticket and the demo kitchen", caption: "On a phone: the menu, the ticket pulled up, and the demo kitchen." },
    { src: "/assets/media/qr-menu-v2-staff.webp", alt: "Two phone screens for staff: the kitchen rail with waiting tickets, and a report of orders by day", caption: "The staff side on a phone: the kitchen and the daily report. All orders and amounts are samples." },
  ],
  credits:
    "The dish pictures on the demo menu are rendered with code for this project. Fonts: Lalezar, Cairo, Marhey, Martian Mono and Reenie Beanie, under the SIL Open Font License.",
};

export default page;
