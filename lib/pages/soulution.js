const page = {
  line: "A calm website for a psychological clinic in Hadath, Lebanon. One page, in Arabic and English, with booking by WhatsApp or a phone call.",
  video: {
    src: "/assets/media/soulution.mp4",
    poster: "/assets/media/soulution-poster.webp",
    caption: "The breathing exercise, the questions, then the switch to Arabic. 19 seconds, no sound.",
  },
  problem: [
    "Someone looking for a clinic may be tired or worried. The site has to answer the first questions quietly: what happens in a session, where the clinic is, which days it opens and how to book.",
    "Most of it had to work with one thumb on a phone, and read naturally in Arabic.",
  ],
  built: [
    "The whole page in Arabic and English, with right-to-left layout for Arabic.",
    "A breathing exercise: a circle that grows and shrinks to a slow count.",
    "A bar at the bottom of the phone screen with a call button and a WhatsApp button.",
    "Search engine details for each language, a sitemap and structured data for the clinic.",
  ],
  steps: {
    intro:
      "There is no database and no admin area. The pages are prepared once and served as ready files.",
    items: [
      { title: "Two sets of words", text: "One file holds every sentence in Arabic and in English." },
      { title: "Settings", text: "The phone number, address and clinic days are settings, not code." },
      { title: "Build", text: "Next.js prepares one page for each language." },
      { title: "WhatsApp", text: "The booking button opens a chat with the first message already written." },
    ],
  },
  decisions: [
    {
      title: "No booking form",
      text: "Booking opens WhatsApp or a call. The site stores nothing about the visitor. In exchange, the clinic arranges each time by hand.",
    },
    {
      title: "Arabic first",
      text: "The main address opens in Arabic, and English is one tap away. Changing language loads the page again, so the direction and the fonts change together.",
    },
    {
      title: "Motion you can turn off",
      text: "If a visitor asks their device for less motion, the page follows that setting.",
    },
    {
      title: "First screen without waiting",
      text: "The opening animation is plain CSS, so the first screen shows before the JavaScript arrives.",
    },
  ],
  results: [
    { value: "410 kB", text: "to load the English page the first time" },
    { value: "56 seconds", text: "for the full breathing exercise, in four rounds" },
    { value: "0", text: "cookies set when the page opens" },
  ],
  pictures: [
    { src: "/assets/media/soulution-home.webp", alt: "Soulution home page in English with an armchair and a plant inside an arch", caption: "The first screen in English." },
    { src: "/assets/media/soulution-breathe.webp", alt: "A large green circle with the word Hold on a dark green page", caption: "The breathing exercise, on hold in the first round." },
    { src: "/assets/media/soulution-steps.webp", alt: "Four numbered steps in Arabic, laid out from right to left", caption: "The four steps in Arabic, from right to left." },
    { src: "/assets/media/soulution-phone.webp", alt: "Three phone screens in Arabic: the first screen, the menu and the questions", caption: "On a phone: the first screen, the menu and the questions." },
  ],
  credits: "The clinic's phone number and the therapist's name are left out of the video and pictures.",
};

export default page;
