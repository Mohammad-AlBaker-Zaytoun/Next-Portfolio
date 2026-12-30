const page = {
  line: "A pancake shop you use like a breakfast table. Pull a plate close, pour the syrup yourself and put it on the tray. A demo shop, drawn by code.",
  video: {
    src: "/assets/media/pancake-paradise-v2.mp4",
    poster: "/assets/media/pancake-paradise-v2-poster.webp",
    caption: "Syrup is poured over a plate, three pancakes become five, the menu is filtered, and a second plate is carried to the tray. A demo shop with sample prices. 23 seconds, no sound.",
  },
  problem: [
    "Most food menus are a list of photos with an add button. Here, ordering breakfast should feel like sitting at the table, and still be quick for someone who only wants to read the menu.",
    "It also had to work with a mouse, a finger or a keyboard, and be honest that it is a demo shop.",
  ],
  built: [
    "The table, the six plates and the syrup jug, all drawn by code on a canvas.",
    "Syrup that runs downhill over the pancakes and settles on the plate.",
    "A menu with search, four tastes and sorting. Plates that do not match get a lid.",
    "Plates of two, three or five pancakes, with an extra topping, and the price as you choose.",
    "A tray that is still there after a reload.",
    "A demo order that is checked on the server. Nothing is stored, sent or charged.",
  ],
  steps: {
    intro: "The whole shop is one table. Each step moves you closer to it.",
    items: [
      { title: "Pick a plate", text: "Tap it on the table or choose it in the menu." },
      { title: "Pour the syrup", text: "Drag the jug over the plate, or let it pour by itself." },
      { title: "Put it on the tray", text: "A plate can also be carried straight from the table to the tray." },
      { title: "Check the tray", text: "It lists each plate with its syrup in millilitres, and the total." },
    ],
  },
  decisions: [
    {
      title: "Syrup that behaves like a liquid",
      text: "The syrup is a grid of small heights that flows downhill, clings to dry pancake and leaves a thin film. If you change the number of pancakes, it finds its way over the new stack.",
    },
    {
      title: "Real links on top of the drawing",
      text: "A canvas alone cannot be read by a screen reader or reached with the Tab key. So every plate is also a normal link with its own address, and the jug moves with the arrow keys and pours with Space.",
    },
    {
      title: "The server works out the price",
      text: "Prices are kept in whole cents. The server checks every plate and adds up the total itself. If it differs from the total on screen, the order is refused.",
    },
    {
      title: "Your plate stays as you left it",
      text: "The tray saves where the syrup lies, not only how much there is. This stays in the browser. If space runs out, the syrup is dropped before the plates are.",
    },
  ],
  results: [
    { value: "0", text: "photographs. The food, the table and the syrup are drawn by code" },
    { value: "60 ml", text: "in one jug. The tray shows how much of it is on each plate" },
    { value: "3", text: "ways to pour: by mouse, by finger or from the keyboard" },
  ],
  pictures: [
    { src: "/assets/media/pancake-paradise-v2-pour.webp", alt: "Syrup running from a jug over a plate of pancakes with berries, beside a slip with choices and the price", caption: "Pouring maple syrup over the Berry Pile. The slip counts the millilitres." },
    { src: "/assets/media/pancake-paradise-v2-nutty.webp", alt: "The table with three plates uncovered and three under lids, beside the menu with nutty selected", caption: "The menu filtered by “nutty”. The other three plates get a lid." },
    { src: "/assets/media/pancake-paradise-v2-tray.webp", alt: "A red tray with three plates, beside a bill with a total of $14.69", caption: "The tray with three plates, each with the syrup that was poured on it." },
    { src: "/assets/media/pancake-paradise-v2-phone.webp", alt: "Three phone screens: the table, syrup poured over a banana plate, and the tray", caption: "On a phone: the table, the syrup and the tray." },
  ],
  credits:
    "The project began as a fork of panini-cake by Stefano Galiffa, which builds on Next.js Commerce by Vercel, both under the MIT License. What remains of their code is small, mostly configuration. Fonts: Darumadrop One and Shantell Sans, under the SIL Open Font License. Five of the six plates, and their prices, are samples.",
};

export default page;
