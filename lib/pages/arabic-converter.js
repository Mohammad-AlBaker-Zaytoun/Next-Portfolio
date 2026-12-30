const page = {
  line: "For designers and video editors whose program shows Arabic letters apart and in the wrong order. Type the text, see it set in letter blocks, and copy a version made for such programs.",
  video: {
    src: "/assets/media/arabic-converter-v2.mp4",
    poster: "/assets/media/arabic-converter-v2-poster.webp",
    caption: "Broken letters roll into “morning coffee”, then “open from 8 to 5” is typed, gets Arabic digits, and is stamped and copied. 21 seconds, no sound.",
  },
  problem: [
    "An Arabic letter has up to four shapes, and the line runs from right to left. A program that does not know this draws every letter alone, starting from the left.",
    "Converted text looks scrambled in a normal text box, so it is hard to check before pasting. The page had to show the result clearly, also to someone who does not know why the letters break.",
  ],
  built: [
    "The conversion: joined shapes, lam-alef, vowel marks, numbers, brackets and mixed Arabic and English.",
    "The way back, from converted text to normal Arabic.",
    "The letter blocks, drawn on a canvas. They roll, can be dragged, and also work with the keyboard.",
    "A table of the letter shapes that lights up what the text uses and types a letter when pressed.",
    "Settings for vowel marks, digits, direction and line length.",
    "The interface in Arabic and English, for computer and phone.",
  ],
  steps: {
    intro: "The conversion runs in the browser while you type.",
    items: [
      { title: "Cut", text: "The text becomes letters with their marks. Lam and alef become one block." },
      { title: "Join", text: "Each letter gets its alone, start, middle or end shape." },
      { title: "Order", text: "The Unicode rules for mixed directions decide where each block stands." },
      { title: "Copy", text: "The line is written from left to right, ready for a program that draws it that way." },
    ],
  },
  decisions: [
    {
      title: "Show the problem too",
      text: "One switch shows the same text without the tool. It is a drawing of what such a program does, so the difference is clear before anything is pasted.",
    },
    {
      title: "Send people away when they do not need it",
      text: "Current Photoshop, Illustrator, InDesign and After Effects can write Arabic themselves. The help explains how to turn that on first, because normal text stays easy to edit.",
    },
    {
      title: "Numbers stay as typed",
      text: "The strict Unicode order shows 25% as %25 inside Arabic. A designer types a price or a date the way it must look, so numbers written with 0-9 keep their signs in place.",
    },
    {
      title: "Say what it cannot do",
      text: "Some letters, such as a few Kurdish ones, have no ready-made joined shapes in Unicode. The page names them. The help also says that the result has not been tried inside an Adobe program.",
    },
  ],
  results: [
    { value: "861,948", text: "official Unicode test cases for text direction, all passed" },
    { value: "32,856", text: "letter combinations joined the same way as HarfBuzz, a widely used text engine" },
    { value: "0", text: "requests sent while typing, converting and turning text back" },
  ],
  pictures: [
    { src: "/assets/media/arabic-converter-v2-without.webp", alt: "Ten separate Arabic letter blocks in the wrong order, with the switch set to Without the tool", caption: "“Morning coffee” without the tool: every letter alone, starting from the left." },
    { src: "/assets/media/arabic-converter-v2-back.webp", alt: "Converted text in the input box, the correct words in blocks, and a link to turn it back to normal Arabic", caption: "Converted text pasted back in. The page recognises it and offers to turn it into normal Arabic." },
    { src: "/assets/media/arabic-converter-v2-arabic.webp", alt: "The Arabic interface with a holiday greeting in blocks and the letter kaf highlighted in the blocks and in the table", caption: "The Arabic interface, with a greeting that has vowel marks. The chosen letter is also marked in the table below." },
    { src: "/assets/media/arabic-converter-v2-phone.webp", alt: "Three phone screens: broken letters, joined letters, and the stamped result in Arabic", caption: "On a phone: “welcome” without the tool, with it, and stamped in the Arabic interface." },
  ],
  credits:
    "Letter data: Unicode Character Database, © Unicode, Inc., under the Unicode License. Fonts: Noto Kufi Arabic and Vazirmatn, under the SIL Open Font License. The idea of the first version came from The Arabic Writer by Omar Muhammad. None of its code is used here.",
};

export default page;
