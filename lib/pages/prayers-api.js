const page = {
  line: "An API that answers with the day's prayer times for Beirut, turns a date into its Hijri date, and sends an email when a time arrives.",
  video: {
    src: "/assets/media/prayers-api.mp4",
    poster: "/assets/media/prayers-api-poster.webp",
    caption: "Prayer times, two Hijri dates, then the Asr email. The API has no screen of its own, so this view shows its real answers and log, with the waiting cut and the clock set to just before Asr. 18 seconds, no sound.",
  },
  problem: [
    "Prayer times change every day. This puts the times for today at one address, and sends a message when a time arrives.",
  ],
  built: [
    "A route for the prayer times of the day in Beirut.",
    "A route that turns any date into its Hijri date.",
    "A job that checks the clock every minute and sends the email.",
    "A log line for every request, with the route, the method and the time.",
  ],
  steps: {
    intro:
      "It is one small Node.js server. The times and dates come from the public Aladhan API.",
    items: [
      { title: "Every minute", text: "A scheduled job wakes up." },
      { title: "Get the times", text: "It asks Aladhan for today's times in Beirut." },
      { title: "Compare", text: "It checks each time against the clock in Beirut." },
      { title: "Send", text: "If one matches, it sends an email and writes it in the log." },
    ],
  },
  decisions: [
    {
      title: "Always on Beirut time",
      text: "The clock is read in the Beirut time zone, so the check follows Beirut even when the server runs in another country.",
    },
    {
      title: "Nothing stored",
      text: "There is no database. The times are asked for again on every check. In exchange, no alert goes out when Aladhan does not answer.",
    },
    {
      title: "Two kinds of message",
      text: "The email for each of the five prayers carries the call to prayer in Arabic and a line in English. Sunrise and Imsak get a short note.",
    },
  ],
  results: [
    { value: "11", text: "times of the day in one answer" },
    { value: "Every minute", text: "the clock is checked" },
    { value: "1", text: "file holds the whole server" },
  ],
  pictures: [
    { src: "/assets/media/prayers-api-times.webp", alt: "The answer of the prayer times route next to the server log", caption: "The times for Beirut on 28 December 2026, and the server log." },
    { src: "/assets/media/prayers-api-hijri.webp", alt: "Two requests to the Hijri date route with their answers", caption: "Two dates and their Hijri dates. The second is the first day of Ramadan." },
    { src: "/assets/media/prayers-api-alert.webp", alt: "The Asr alert email above two lines of the server log", caption: "The email sent at Asr, caught on my own computer with example addresses." },
  ],
  credits: "Prayer times and Hijri dates: Aladhan API.",
};

export default page;
