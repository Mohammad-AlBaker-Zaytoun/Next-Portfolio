const page = {
  line: "For a family whose home was damaged or lost. Old photos, papers and memories become one ordered PDF. Made for a phone first, in Arabic and English.",
  video: {
    src: "/assets/media/home-file.mp4",
    poster: "/assets/media/home-file-poster.webp",
    caption: "A photo becomes a room, lost things are marked, a kitchen is drawn from memory, and it all goes into a PDF. The family is invented, and the sample photo and words use prepared answers. 23 seconds, no sound.",
  },
  problem: [
    "If someone pays for damaged homes one day, families will be asked what they had and what they can show for it. What is left is often scattered: a few photos on a phone, an old bill, and what people remember.",
    "The app had to help put that in order gently, on a phone, without asking people to hand their private photos and papers to a server. It promises no payment, and the file is not proof of ownership.",
  ],
  built: [
    "The interface in Arabic and English, with right-to-left layout.",
    "The 3D home, drawn from a photo or from a few words.",
    "Reading of room photos and printed papers in the browser.",
    "The PDF, in Arabic, English or both, and a zip of the untouched originals.",
    "A locked backup that opens with a recovery code.",
    "A private link, so a relative can add photos and memories from their own phone.",
  ],
  steps: {
    intro: "Each step only suggests. Nothing counts until the person confirms it.",
    items: [
      { title: "Add a photo", text: "The app draws the room and lists the things it can see." },
      { title: "Mark what was lost", text: "Tap a thing in the drawing or in a plain list. A year and a value are optional." },
      { title: "Tell the rest", text: "Rooms without a photo are described in words and drawn in pencil." },
      { title: "Get the PDF", text: "Photos, papers, the list and the person's own words, in order." },
    ],
  },
  decisions: [
    {
      title: "A sketch, never evidence",
      text: "The drawing only makes the file easier to fill in. What a photo shows is solid paper, what is remembered is pencil, and what was lost is faded. The drawing is labelled “Sketch, not evidence”, also in the PDF.",
    },
    {
      title: "Photos are read on the device",
      text: "In the online demo, recognition runs in the browser. It misses things and is sometimes wrong, so the person corrects the list. The first photo waits for a download of about 12 MB.",
    },
    {
      title: "A fingerprint, not the photo",
      text: "The server gets a SHA-256 code for each file you add and records when it arrived. The photo cannot be seen from it.",
    },
    {
      title: "Locked before it leaves",
      text: "A backup is encrypted on the device, and the key is never sent. In exchange, nobody can reset a lost recovery code. The demo deletes backups and links after one week.",
    },
  ],
  results: [
    { value: "7 pages", text: "in the PDF of the example home, made in the browser" },
    { value: "0", text: "photos or papers sent to a server to read them in the demo" },
    { value: "2", text: "languages, in the app and in the PDF" },
  ],
  pictures: [
    { src: "/assets/media/home-file-lost.webp", alt: "A drawn living room with a faded sofa and TV, beside a list of what was lost", caption: "Marking what was lost. The sofa and the TV fade, and the original photo stays in view." },
    { src: "/assets/media/home-file-kitchen.webp", alt: "A pencil colouring a kitchen drawn from a written memory", caption: "A kitchen drawn from two sentences. Pencil means remembered." },
    { src: "/assets/media/home-file-arabic.webp", alt: "The home from above in Arabic, with two rooms filled in and two still blank", caption: "The whole home in Arabic. Rooms not described yet stay blank paper." },
    { src: "/assets/media/home-file-pdf.webp", alt: "Three pages of the PDF: the summary, a photo and the sketch of the home", caption: "Three pages of the example PDF: the summary, the photo and the sketch." },
  ],
  credits:
    "Abu Karim, his family, home and papers are invented. Recognition uses D-FINE, SSD MobileNet V2 and Tesseract, all under the Apache License 2.0.",
};

export default page;
