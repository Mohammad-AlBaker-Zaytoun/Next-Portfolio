const page = {
  line: "A typed Node.js client for taking Whish Money payments. Unofficial, with no dependencies, and published on npm.",
  video: {
    src: "/assets/media/whish-pay-video.mp4",
    poster: "/assets/media/whish-pay-poster.webp",
    caption: "Install, create a payment, check it twice. The order is marked paid only when the server says so. It runs against a local test server with invented keys and amounts. 18 seconds, no sound.",
  },
  problem: [
    "A shop in Lebanon that wants to accept Whish payments has to call the payment API, send the customer to pay, and then decide whether the money really arrived.",
    "The last step is where mistakes cost money. A customer coming back to your success page does not prove a payment.",
  ],
  built: [
    "The client: create a payment, check its status, read the rate and the balance.",
    "Strict checks on amounts, currencies and order numbers before anything is sent.",
    "Typed errors for bad input, network trouble and answers that cannot be read.",
    "Documentation that shows the safe order of steps, with a Next.js example.",
  ],
  steps: {
    intro:
      "Your server asks Whish for the status itself. It never trusts the address the customer came back on.",
    items: [
      { title: "Create", text: "Your server creates the payment and saves its number with the order." },
      { title: "Pay", text: "The customer is sent to the Whish page and pays there." },
      { title: "Ask", text: "When Whish calls back, your server asks for the status of that number." },
      { title: "Compare", text: "The order is paid only if the status is success and the amount matches." },
    ],
  },
  decisions: [
    {
      title: "No dependencies",
      text: "It uses the fetch built into Node.js. A payment library should bring as little unknown code as possible. In exchange, it needs Node.js 18 or later.",
    },
    {
      title: "A refusal is not a crash",
      text: "When Whish refuses to create a payment, you get a normal result with a code and a message. Network and validation problems throw typed errors. The caller has to handle both.",
    },
    {
      title: "Strict order numbers",
      text: "An order number like 123abc is rejected, not read as 123. Reading it loosely could match the wrong order.",
    },
    {
      title: "Import and require",
      text: "The package ships both module formats, so older Node.js projects can use it without changing their setup.",
    },
  ],
  results: [
    { value: "99", text: "tests passing, against mocked answers" },
    { value: "0", text: "runtime dependencies" },
    { value: "15.9 kB", text: "for the whole client, before compression" },
  ],
  pictures: [
    { src: "/assets/media/whish-pay-types.webp", alt: "Code editor with a list of the client's eight methods and the signature of getPaymentStatus", caption: "The editor lists the eight methods and explains the selected one." },
    { src: "/assets/media/whish-pay-callbacks.webp", alt: "A script that tries seven return addresses, and its output with one accepted and six rejected", caption: "Seven return addresses. Only the well-formed one is accepted." },
    { src: "/assets/media/whish-pay-errors.webp", alt: "Terminal output of four failed payments: one returned result and three typed errors", caption: "Four ways a payment can fail, against a local test server. A refusal is returned, the rest are thrown." },
    { src: "/assets/media/whish-pay-tests.webp", alt: "Terminal with the end of a test run, 99 tests passed", caption: "The end of a test run: 99 passed." },
  ],
  credits:
    "Unofficial. Not affiliated with or endorsed by Whish Money. MIT licence.",
};

export default page;
