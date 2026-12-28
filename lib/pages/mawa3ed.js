const page = {
  line: "An appointment book for Lebanese businesses of any type. Clients book from a link, and the owner sees the day on one screen. Arabic, English and French.",
  video: {
    src: "/assets/media/mawa3ed.mp4",
    poster: "/assets/media/mawa3ed-poster.webp",
    caption: "A client books a haircut, the owner finds it in the calendar, then the same app in Arabic. Invented shop and names. 20 seconds, no sound.",
  },
  problem: [
    "A barber, a clinic and a garage all need the same thing: to know who is coming and when. The app has to speak the language of each trade, in Arabic first, and be simple enough to use without training.",
    "Clients should be able to book without calling and without making an account.",
  ],
  built: [
    "The booking page: service, time, name and phone number.",
    "The owner's app: today, calendar by day, week and month, clients and settings.",
    "A six-step setup that fills in services and hours for the type of business.",
    "WhatsApp reminders with the text ready to send.",
    "An offline mode that keeps the owner's changes and sends them when the connection returns.",
    "The one-time Pro payment with Whish, and the Android app with Capacitor.",
  ],
  steps: {
    intro: "The client and the owner use the same web app, from two sides.",
    items: [
      { title: "Set up", text: "The owner types a name and picks a type of business. Services and hours are suggested." },
      { title: "Share the link", text: "Each business gets its own booking page." },
      { title: "The client books", text: "They pick a service and a free time, then leave a name and a number." },
      { title: "The owner sees it", text: "The appointment is in the calendar, with buttons for WhatsApp and calls." },
    ],
  },
  decisions: [
    {
      title: "The database refuses double bookings",
      text: "A rule in PostgreSQL stops one person from having two appointments at the same time. If two clients press confirm together, one gets the time and the other is asked to pick again. Only the owner can allow an overlap.",
    },
    {
      title: "Words that follow the trade",
      text: "A doctor has patients and a barber has clients. Each type of business brings its own words, services and durations, in three languages.",
    },
    {
      title: "Same free times, online or offline",
      text: "The phone and the server use the same code to work out free times. An offline booking can still lose its time to someone else, so the owner is then asked to choose a new one.",
    },
    {
      title: "Payments are checked, not trusted",
      text: "When Whish sends a customer back, the server asks Whish for the status and the amount before it unlocks Pro.",
    },
  ],
  results: [
    { value: "1 of 20", text: "bookings accepted when 20 were sent for the same time at once, in a local test repeated three times" },
    { value: "13", text: "types of business to start from" },
    { value: "3", text: "languages, with right-to-left layout for Arabic" },
  ],
  pictures: [
    { src: "/assets/media/mawa3ed-today.webp", alt: "The owner's Today screen with the next appointment at 4:00 PM and a list of the day", caption: "Today: the next client, the rest of the day and the free time left." },
    { src: "/assets/media/mawa3ed-day.webp", alt: "Calendar for one day with a column for each of two barbers", caption: "The calendar for one day, with a column for each barber." },
    { src: "/assets/media/mawa3ed-booking-arabic.webp", alt: "Arabic booking page with days of the week and free times", caption: "The booking page in Arabic, at the step where the client picks a time." },
    { src: "/assets/media/mawa3ed-business-types.webp", alt: "Setup screen asking what kind of business it is, with illustrated choices", caption: "Step 2 of the setup: the kind of business." },
  ],
  credits: "The shop, the names and the appointments in the video and pictures are invented.",
};

export default page;
