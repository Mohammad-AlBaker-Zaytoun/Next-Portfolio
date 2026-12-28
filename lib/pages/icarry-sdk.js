const page = {
  line: "A typed Node.js client for the iCarry shipping API: rates, orders, tracking, warehouses and payments. Unofficial, and published on npm.",
  video: {
    src: "/assets/media/icarry-sdk-video.mp4",
    poster: "/assets/media/icarry-sdk-poster.webp",
    caption: "Three rates are compared and the cheapest is ordered. Then the server fails on purpose: reading is tried again, ordering is not. It runs against a local test server with invented prices. 17 seconds, no sound.",
  },
  problem: [
    "iCarry documents its API only as a Postman collection. Some field names are misspelled, the same thing is spelled differently from one address to the next, and many answers are not described.",
    "A shop needs to send exactly what the API expects, and must never ship the same order twice because a connection dropped.",
  ],
  built: [
    "One client for the merchant, marketplace and on-demand flows.",
    "Sign-in on the first call, shared by calls made at the same time, and renewed once when the token is refused.",
    "Readers for the answers seen on the live service: rates, tracking, cancelling and deleting.",
    "Masking of passwords, tokens and card details in request logs and errors.",
  ],
  steps: {
    intro:
      "You write clear names. The client turns them into what iCarry expects and gives you back one shape.",
    items: [
      { title: "Check", text: "The input is validated before anything is sent." },
      { title: "Translate", text: "Clear names become the exact names of the API, misspellings included." },
      { title: "Send", text: "With a token, a time limit, and another try only where that is safe." },
      { title: "Read", text: "The answer comes back in one shape, or as a typed error." },
    ],
  },
  decisions: [
    {
      title: "Only reading is tried again",
      text: "Lists and tracking are tried again after a failure. Creating, paying, cancelling and deleting never are, because a second try could ship or charge twice.",
    },
    {
      title: "Keep the misspellings",
      text: "The API expects names like COdCurrency. The client sends them exactly like that and hides them behind clear ones.",
    },
    {
      title: "Say when an answer is unknown",
      text: "Where iCarry does not describe an answer, the type says so and TypeScript makes you check it first. That is more work for the caller, but no field is promised that may not be there.",
    },
    {
      title: "You choose the address",
      text: "The client has no built-in server address, and accepts plain http only on your own computer. You always decide which server it talks to.",
    },
  ],
  results: [
    { value: "387", text: "tests passing, without calling iCarry" },
    { value: "22", text: "API addresses covered" },
    { value: "0", text: "runtime dependencies" },
  ],
  pictures: [
    { src: "/assets/media/icarry-sdk-wire.webp", alt: "Terminal showing the same parcel twice, first with clear names and then with the names of the API", caption: "The same parcel as you write it and as it is sent, on a local test server." },
    { src: "/assets/media/icarry-sdk-retry.webp", alt: "A script and its output: a list is requested three times, an order once", caption: "The test server answers 503. The list is asked for again, the order is not." },
    { src: "/assets/media/icarry-sdk-card.webp", alt: "Terminal with a request log where every card field reads REDACTED", caption: "A refused payment with an invented card. The log hides the card, and the error masks its number." },
    { src: "/assets/media/icarry-sdk-tests.webp", alt: "Terminal with the end of a test run, 387 tests passed and 8 skipped", caption: "The end of a test run: 387 passed. The 8 skipped ones need a real account." },
  ],
  credits:
    "Unofficial. Not affiliated with or endorsed by iCarry. MIT licence.",
};

export default page;
