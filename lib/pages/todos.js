const page = {
  line: "A to-do list on a sheet of paper, on a desk by a window. The light on the desk follows the hour, the sun and the weather outside. No account needed.",
  video: {
    src: "/assets/media/todos-v2.mp4",
    poster: "/assets/media/todos-v2-poster.webp",
    caption: "A task is written, another is ticked, it rains, the sun is dragged into the evening, and a task moves to tomorrow. Invented tasks, with the place and hour set to an afternoon in Beirut. 21 seconds, no sound.",
  },
  problem: [
    "A to-do list is opened for a few seconds, many times a day. It has to work at once, without signing up, and it must not lose what was written.",
    "It should also be a nice place to come back to. The desk changes through the day, but the list stays easy to read and use.",
  ],
  built: [
    "Two sheets, today and tomorrow. Tasks can be added, ticked, edited, moved and deleted, with undo.",
    "The desk and the window, drawn with WebGL: sun, shadows, rain, night and a lamp.",
    "The sun's path, calculated for the place and the date.",
    "Live weather from Open-Meteo, through the site's own server.",
    "A layout for phones, and control by keyboard.",
    "Arabic tasks, written from right to left.",
  ],
  steps: {
    intro: "The list works like paper. The window can be left alone or played with.",
    items: [
      { title: "Write", text: "Type a task and press Enter. The ink is blue at first, then dries." },
      { title: "Tick or move", text: "Tick what is done. What can wait goes to tomorrow's sheet." },
      { title: "Drag the sun", text: "See the desk at any hour of the day. One button goes back to now." },
      { title: "Come back tomorrow", text: "At midnight, tomorrow's sheet becomes today's. Open tasks stay until you clear them." },
    ],
  },
  decisions: [
    {
      title: "The list stays in the browser",
      text: "There is no account and no database, and tasks are not sent to a server. In exchange, the list stays on that one browser and device.",
    },
    {
      title: "Weather without asking where you are",
      text: "The city is guessed from the connection, and only a position rounded to about 11 km goes to the weather service. The guess can be wrong. When there is none, the page uses Beirut and says so.",
    },
    {
      title: "Two tabs, one list",
      text: "Each change is made to the newest saved list, not to the tab's own copy. Two open tabs add to each other's work instead of overwriting it.",
    },
    {
      title: "Damaged data does not break the page",
      text: "If the saved list is damaged, the good entries are kept, the old text is set aside, and the page says what happened.",
    },
  ],
  results: [
    { value: "0", text: "tasks sent to a server, checked while adding, deleting and undoing on the live site" },
    { value: "0.05°", text: "largest error allowed for the sun's height, tested against six positions published by NASA's JPL" },
    { value: "73", text: "automatic tests pass, for the list, saving, the sun and the weather" },
  ],
  pictures: [
    { src: "/assets/media/todos-v2-light.webp", alt: "A to-do list on a wooden desk in afternoon light, with shadows of the window and a plant", caption: "Afternoon. The window and the plant throw shadows across the desk." },
    { src: "/assets/media/todos-v2-rain.webp", alt: "Rain on the window, grey light on the desk and a task being edited", caption: "Rain, picked by hand, while a task is edited on the sheet." },
    { src: "/assets/media/todos-v2-evening.webp", alt: "The desk at night with the lamp on and the sheets for today and tomorrow side by side", caption: "Evening. The lamp turns on and tomorrow's sheet slides in." },
    { src: "/assets/media/todos-v2-phone.webp", alt: "Three phone screens: the list at midday, in the rain, and tomorrow's sheet at night", caption: "On a phone: midday, rain, and tomorrow's sheet at night." },
  ],
  credits:
    "Weather data by Open-Meteo.com, under CC BY 4.0. Type is IBM Plex Sans, under the SIL Open Font License. The tasks are invented. The pictures use Open-Meteo's hourly data for Beirut.",
};

export default page;
