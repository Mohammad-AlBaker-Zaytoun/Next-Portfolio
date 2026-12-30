const page = {
  line: "Paste a link to a YouTube playlist. A cassette slides into a tape deck, a counter rolls to the real length, and you see the day you will finish it.",
  video: {
    src: "/assets/media/youtube-playlist-calculator-v2.mp4",
    poster: "/assets/media/youtube-playlist-calculator-v2-poster.webp",
    caption: "A tape goes in and is counted, the speed goes up to 1.5x, the knob sets two hours a day, and weekends are taken out of the plan. These are the app's own sample tapes, with invented videos. 20 seconds, no sound.",
  },
  problem: [
    "It is hard to see from a playlist how much time it asks for. Forty videos can be an evening or a month, and most people do not watch at normal speed or on every day of the week.",
    "This page answers two questions on one screen: how long is it, and on which day will I be done.",
  ],
  built: [
    "The tape deck: a cassette with turning reels, a rolling counter, speed keys and a knob for the hours per day.",
    "The strip of tape under it, where each block is a video and two handles pick the part you want.",
    "The daily plan, with a start date, the weekdays you watch and the list of videos for each day.",
    "A server function that reads public playlists from YouTube.",
    "A link that brings the same settings back, and the plan as text to copy.",
    "Two sample tapes with invented videos, so the page works before you paste anything.",
  ],
  steps: {
    intro: "Every change updates the total and the finish date at once.",
    items: [
      { title: "Load a tape", text: "Paste a playlist link or its ID. A link shared from the YouTube app works too." },
      { title: "Set the speed", text: "Five keys, from 1x to 2x. The counter rolls to the new time." },
      { title: "Set your day", text: "Turn the knob to the time you have, from 15 minutes to 12 hours." },
      { title: "Follow the plan", text: "One small reel for each day. Open one to see which videos to watch." },
    ],
  },
  decisions: [
    {
      title: "The browser never talks to YouTube",
      text: "The page sends only the playlist ID to a function on the server, and the function asks YouTube. The access key stays on the server.",
    },
    {
      title: "Few questions, kept answers",
      text: "YouTube limits how much a site may ask in a day. The server asks for 50 videos at a time and keeps an answer for a few hours, so a popular playlist is not read again for each visitor.",
    },
    {
      title: "Videos stay whole",
      text: "The plan does not cut a video to fill a day. Only a video longer than one day's time is split, and it starts on a fresh day.",
    },
    {
      title: "Missing videos are shown",
      text: "Deleted, private and live videos have no length to add. The page says how many were left out and why, so the total is not wrong in silence.",
    },
  ],
  results: [
    { value: "21", text: "requests to YouTube for a playlist of 500 videos, counted from the code. One request per video would be 500" },
    { value: "5,000", text: "videos is the longest playlist it reads" },
    { value: "0", text: "cookies, and no requests from the page to other sites, checked in the browser on the live site" },
  ],
  pictures: [
    { src: "/assets/media/youtube-playlist-calculator-v2-deck.webp", alt: "A cassette with red tape in a deck, beside a counter showing 12 hours, 20 minutes and 34 seconds", caption: "The sample tape at 1.5x and two hours a day. The date on the right is the day you finish." },
    { src: "/assets/media/youtube-playlist-calculator-v2-range.webp", alt: "The deck with only videos 5 to 12 in red and the rest of the tape in grey", caption: "Only videos 5 to 12. The rest of the tape turns grey, on the reels and on the strip." },
    { src: "/assets/media/youtube-playlist-calculator-v2-plan.webp", alt: "Nineteen small reels with dates, and a card listing the two videos for Thursday 7 January", caption: "The plan, weekdays only. The fuller the reel, the longer the day." },
    { src: "/assets/media/youtube-playlist-calculator-v2-phone.webp", alt: "Three phone screens: the deck, the knob with the finish date, and the videos for one day", caption: "The same page on a phone: the deck, the finish date and the daily plan." },
  ],
  credits:
    "The idea of adding up a playlist came from playlistlength by Aman Kumar (github.com/amanyara21/playlistlength.github.io). The code here was written from scratch. Playlist data comes from YouTube API Services; the site is not made or approved by YouTube. Fonts: Barlow and Reenie Beanie, under the SIL Open Font License. The playlists in the video and pictures are invented samples.",
};

export default page;
