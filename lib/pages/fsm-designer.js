const page = {
  line: "Draw a finite state machine on squared paper, type a word, and watch it run. A lamp follows the machine to Accepted or Rejected, with the reason. Based on an idea by Evan Wallace.",
  video: {
    src: "/assets/media/fsm-designer-v2.mp4",
    poster: "/assets/media/fsm-designer-v2-poster.webp",
    caption: "Finishing a machine that accepts words ending in 01, then running 1001 on it. It ends in the accept state. 20 seconds, no sound.",
  },
  problem: [
    "Students of automata draw state machines, then check them by hand, one letter at a time. It is easy to miss an arrow or lose your place.",
    "Evan Wallace’s Finite State Machine Designer made the drawing simple, but it only draws. This one also runs the machine, and tells you what is missing.",
  ],
  built: [
    "Running a word, by itself or one letter at a time, forward and back.",
    "Machines with more than one possible move: the ring splits and follows every way at once.",
    "The arrows as a table, and checks for a missing start, missing arrows and states no word can reach.",
    "Undo and redo, and drawing by touch or keyboard as well as mouse.",
    "Saving as PNG, SVG, LaTeX or a file, and a link that holds the whole machine.",
    "The lit paper, the lamp that follows the ring, and the stamp.",
  ],
  steps: {
    intro: "Everything happens on one sheet in the browser.",
    items: [
      { title: "Add states", text: "Double-click the paper. Double-click a state to make it an accept state." },
      { title: "Join them", text: "Pull an arrow from one state to another and type the letters it reads." },
      { title: "Run a word", text: "Type it and press Play. The ring walks the arrows and the lamp follows." },
      { title: "Read the answer", text: "The stamp says Accepted or Rejected, and names the state where the word ended or the letter that had no arrow." },
    ],
  },
  decisions: [
    {
      title: "One way to run every machine",
      text: "The program keeps the set of all states the machine could be in. Machines with one possible move and machines with several take the same path through the code.",
    },
    {
      title: "The result comes first, the movement after",
      text: "A run is worked out completely before anything moves. The ring and the lamp only play it back, so the animation cannot change the answer.",
    },
    {
      title: "The link is the machine",
      text: "A shared link carries the drawing itself, so it needs no account and no database. A check number refuses a link that was cut short. Very large machines are saved as a file instead.",
    },
    {
      title: "Limits stated plainly",
      text: "Each character on an arrow is one letter, and a machine has one start state. Turning a machine into a deterministic one, or making it smaller, is not included.",
    },
  ],
  results: [
    { value: "20,000", text: "runs on random machines agree with a second, separately written checker in the tests" },
    { value: "31 of 31", text: "words judged correctly on the live site by the machine in the video: every word of 0s and 1s up to four letters" },
    { value: "0", text: "outside libraries in the page" },
  ],
  pictures: [
    { src: "/assets/media/fsm-designer-v2-split.webp", alt: "Three brass rings moving along three arrows of a four state machine at once", caption: "The “Has aba inside” sample. Two arrows share the letter a, so the ring splits and follows both." },
    { src: "/assets/media/fsm-designer-v2-rejected.webp", alt: "A three state machine with a red Rejected stamp and the reason under it", caption: "The “Divides by three” sample. 111 is seven in binary, so it is rejected, and the stamp says why." },
    { src: "/assets/media/fsm-designer-v2-phone.webp", alt: "Three phone screens: the machine before, during and after a run", caption: "The “Ends in 01” sample on a phone: before, during and after running 110101." },
  ],
  credits:
    "Based on Finite State Machine Designer by Evan Wallace, 2010, MIT License (madebyevan.com/fsm). The way of drawing is his idea: double-click for a state, Shift and drag for an arrow, S_1 and \\beta for subscripts and Greek letters. The code of this version is written anew.",
};

export default page;
