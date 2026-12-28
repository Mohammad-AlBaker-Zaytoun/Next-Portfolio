const page = {
  line: "Business messaging over WhatsApp, Messenger, Instagram, SMS and VoIP, built at Protel. I led and mentored a team of about 25 engineers on it.",
  video: {
    src: "/assets/media/cpaas-platform.mp4",
    poster: "/assets/media/cpaas-platform-poster.webp",
    caption: "Campaigns, the form for a new one, the shared chats, the channels and the social media calendar. Still screens joined into a video. 20 seconds, no sound.",
  },
  problem: [
    "The platform puts WhatsApp, Messenger, Instagram, SMS and VoIP in one product, with flows, campaigns, ticketing and accounts for resellers.",
    "Its WhatsApp Campaigns feature was struggling when I took it over. A campaign can go to millions of people, and sending it must not hold up the rest of the platform.",
  ],
  built: [
    "WhatsApp Campaigns, rebuilt end to end.",
    "A mobile-first redesign of the user experience, which I led.",
    "The internal Meta microservices, with Laravel and Docker.",
  ],
  decisions: [
    {
      title: "Sending in system workers",
      text: "Campaigns are sent by Linux system workers, so a very large campaign does not become a bottleneck for the platform.",
    },
    {
      title: "Guard services",
      text: "The workers run with guard services, so campaigns keep sending reliably.",
    },
    {
      title: "Meta in its own services",
      text: "The work with Meta's APIs sits in internal microservices, built with Laravel and run in Docker.",
    },
  ],
  results: [
    { value: "Millions", text: "of recipients reached by campaigns" },
    { value: "5", text: "channels in one product" },
    { value: "About 25", text: "engineers on the team I led" },
  ],
  pictures: [
    { src: "/assets/media/cpaas-platform-campaign.webp", alt: "Form for a new campaign with name, channel, template, sender and recipients, next to a phone preview", caption: "A new campaign: channel, template, sender and recipients." },
    { src: "/assets/media/cpaas-platform-chats.webp", alt: "Shared chat list with open chats, unread counts and who each chat is assigned to", caption: "Chats, with who is handling each one." },
    { src: "/assets/media/cpaas-platform-channels.webp", alt: "Cards for WhatsApp, Instagram, Facebook, SMS, OTP, email, AI agent and website chat", caption: "The channels and services an account can connect." },
    { src: "/assets/media/cpaas-platform-calendar.webp", alt: "Month calendar for social media posts, with one published post open at the side", caption: "The calendar for social media posts." },
  ],
  credits: "Recorded in a test account. The customer names and messages are invented. The balance and the text of a test post are hidden.",
};

export default page;
