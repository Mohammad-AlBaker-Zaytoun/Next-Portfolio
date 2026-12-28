const page = {
  line: "A hosted WhatsApp inbox that a whole team shares, built for Libanex and made to work for any kind of business.",
  video: {
    src: "/assets/media/kallemo.mp4",
    poster: "/assets/media/kallemo-poster.webp",
    caption: "Finding a message, opening the chat, reading the reports, then the same screens in Arabic. Still screens joined into a video. 21 seconds, no sound.",
  },
  problem: [
    "When a company answers its customers on WhatsApp, several people often work on the same chats. They need one inbox, and they need to know who is handling what.",
    "It also had to fit more than one company. Each one brings its own WhatsApp numbers and its own business data.",
  ],
  built: [
    "One live inbox with assignments, notes and search inside messages.",
    "An AI co-pilot inside the inbox.",
    "Message templates, broadcasts and reports.",
    "Business modules that a company can add.",
    "Mobile-first screens, with Arabic in right-to-left layout.",
  ],
  steps: {
    intro: "Every company uses the same hosted application, which runs on AWS.",
    items: [
      { title: "WhatsApp numbers", text: "A company connects its own numbers through Meta." },
      { title: "Business data", text: "It connects its own data." },
      { title: "One inbox", text: "The team shares the chats, and the inbox updates live." },
    ],
  },
  decisions: [
    {
      title: "One database for every company",
      text: "KALLEMO is multi-tenant on a single MySQL database. There is one system to run and update. In exchange, the application has to keep each company's data apart.",
    },
    {
      title: "Live over WebSockets",
      text: "The inbox updates over WebSockets, so the team does not have to refresh the page.",
    },
    {
      title: "Phone first, and Arabic",
      text: "The screens are designed for the phone first and support right-to-left layout.",
    },
  ],
  pictures: [
    { src: "/assets/media/kallemo-chat.webp", alt: "Inbox with search results on the left, an open chat in the middle and the customer's details on the right", caption: "A search inside messages, the chat, and the customer's details beside it." },
    { src: "/assets/media/kallemo-reports.webp", alt: "Reports screen with response times and a chart of messages a day", caption: "Reports: response times and messages a day." },
    { src: "/assets/media/kallemo-inbox-arabic.webp", alt: "The same inbox in Arabic, right to left", caption: "The inbox in Arabic, right to left." },
    { src: "/assets/media/kallemo-inbox.webp", alt: "Public home page with a sample inbox: four chats on the left and one open chat on the right", caption: "The public home page, with a sample inbox." },
  ],
  credits: "Recorded in a test company with sample customers and numbers. The figures are test data, not results.",
};

export default page;
