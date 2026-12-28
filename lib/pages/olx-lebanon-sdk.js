const page = {
  line: "Post, edit and delete your own OLX Lebanon ads from Node.js. A typed client, a command line tool and a REST service, published on npm.",
  video: {
    src: "/assets/media/olx-lebanon-sdk-video.mp4",
    poster: "/assets/media/olx-lebanon-sdk-poster.webp",
    caption: "One product becomes one ad, then gets a new price. When an answer is lost, the next try stops instead of posting twice. It runs against a local test server with an invented account. 19 seconds, no sound.",
  },
  problem: [
    "OLX Lebanon has no public API. A shop that sells there has to type every product again by hand, and again when a price changes.",
    "The costly mistake is a duplicate ad. If the connection drops after posting, nobody knows whether the ad exists.",
  ],
  built: [
    "A typed client that sends what the OLX website sends, with your own signed-in account.",
    "Product sync that keeps one ad for each product.",
    "A command line tool, and a REST service for shops written in other languages.",
    "A browser extension that connects an OLX account to a shop's admin page.",
  ],
  steps: {
    intro:
      "You give it your product number and the ad. It remembers which ad belongs to which product.",
    items: [
      { title: "Compare", text: "The ad is compared with what was sent last time. If nothing changed, nothing is sent." },
      { title: "Wait", text: "Changes are spaced at least a minute apart, at most 20 an hour." },
      { title: "Send", text: "A new product is posted. A changed one is edited in place." },
      { title: "Remember", text: "The link between product and ad is saved in your own database." },
    ],
  },
  decisions: [
    {
      title: "Never post twice",
      text: "Posting is never tried again on its own. When the answer is lost, the product is set aside until someone checks whether the ad exists. That needs a person, and it avoids duplicate ads.",
    },
    {
      title: "A person's pace",
      text: "The default pace keeps an account close to how a person posts. Twenty changed products take about 25 minutes, so it belongs in a background job.",
    },
    {
      title: "Sign in by hand",
      text: "You sign in yourself in a real browser window. The tool does not store your password and does not solve CAPTCHAs.",
    },
    {
      title: "Places included",
      text: "OLX's list of places ships inside the package, so looking one up needs no connection. The list is from 26 October 2026 and has to be refreshed by a new version.",
    },
  ],
  results: [
    { value: "662", text: "places in Lebanon included" },
    { value: "10", text: "commands in the command line tool" },
    { value: "2", text: "direct dependencies" },
  ],
  pictures: [
    { src: "/assets/media/olx-lebanon-sdk-types.webp", alt: "Code editor with the list of sync methods and the signature of upsert", caption: "The editor lists what product sync can do." },
    { src: "/assets/media/olx-lebanon-sdk-lost.webp", alt: "A script and its output: a lost answer, a stopped second try, then the ad is linked and updated", caption: "The test server takes the ad and cuts the line. The second try stops until the ad is linked." },
    { src: "/assets/media/olx-lebanon-sdk-areas.webp", alt: "Terminal with the end of a list of areas in Beirut and their OLX numbers", caption: "The end of the list of 77 areas in Beirut, read without a connection." },
    { src: "/assets/media/olx-lebanon-sdk-help.webp", alt: "Terminal with the help text of the olx-lb command", caption: "The ten commands of the command line tool." },
  ],
  credits:
    "Unofficial. Not affiliated with or endorsed by OLX or Dubizzle Group. For your own ads only. MIT licence.",
};

export default page;
