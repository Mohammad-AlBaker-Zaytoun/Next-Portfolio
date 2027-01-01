const page = {
  line: "Short rides through one wet Lebanese street at night. Tap when you sense danger, and the street stops to show you what gave it away. In English, French and Arabic.",
  video: {
    src: "/assets/media/road-danger.mp4",
    poster: "/assets/media/road-danger-poster.webp",
    caption: "A motorcycle ride and a car ride, seen from above after the tap, then the list of rides and a question from the exam practice. 25 seconds, no sound here. The app itself has sound.",
  },
  problem: [
    "Theory tests ask what a sign means. On the road, what counts is noticing a small thing early: an arm raised at the kerb, a light that comes on in a parked car, a ball between two cars.",
    "The app had to train that eye on a street people here would recognise, run smoothly on a phone, and never show a crash.",
  ],
  built: [
    "The street, the vehicles and the people, drawn live in the browser.",
    "18 rides, 9 for the car and 9 for the motorcycle, and two quiet ones with no danger in them.",
    "The engine, rain, tyres and wind, made by code without a single sound file.",
    "Exam practice with 339 theory questions, by topic or as a full exam.",
    "The interface in English, French and Arabic, with right-to-left layout.",
  ],
  steps: {
    intro: "A test is three rides and five questions. It takes a few minutes.",
    items: [
      { title: "Ride", text: "You sit on the motorcycle or behind the wheel, in the rain." },
      { title: "Tap", text: "The earlier you sense the danger, the more of the five points you get." },
      { title: "See it from above", text: "Time stops, the camera lifts, and a ring marks the first sign." },
      { title: "Again, with new rides", text: "The next test brings other rides, or you pick one from the list." },
    ],
  },
  decisions: [
    {
      title: "The sign is never highlighted",
      text: "Every ride has a real early sign in the picture, and nothing points at it while you ride. It makes the first tries hard, and that is the training.",
    },
    {
      title: "No collision, ever",
      text: "Each ride stops before anything touches. A script checks the distance between all the vehicles and people in every ride.",
    },
    {
      title: "Each ride is a function of time",
      text: "Where everybody is depends only on the second. So a ride plays the same for everyone, scores can be compared, and a new ride is one file.",
    },
    {
      title: "Built for a phone first",
      text: "Light on the wet road is mostly prepared while loading, and no heavy effect runs while you ride. If a phone is slow, the picture gets a little softer instead of stuttering.",
    },
  ],
  results: [
    { value: "18", text: "rides to choose from" },
    { value: "339", text: "theory questions to practise" },
    { value: "321 kB", text: "of compressed code for the street, the rides and the sounds" },
  ],
  pictures: [
    { src: "/assets/media/road-danger-ride.webp", alt: "View over motorcycle handlebars on a wet street, with the door of a parked car opening ahead", caption: "From the rider's eye. The door of a parked car opens into your way." },
    { src: "/assets/media/road-danger-clue.webp", alt: "The street from above with a ring around a man at the kerb and light trails behind a taxi and a motorcycle", caption: "After the tap. The ring marks the first sign, a man raising his arm for a taxi." },
    { src: "/assets/media/road-danger-list.webp", alt: "A list of car and motorcycle rides, each with up to five lit lamps", caption: "All rides, with your best score as street lamps. The scores here are examples." },
    { src: "/assets/media/road-danger-arabic.webp", alt: "A road sign question in Arabic with the right answer ticked", caption: "Exam practice in Arabic." },
  ],
  credits:
    "Exam questions: Traffic Management Organization (Lebanon). Sign pictures: ArabQuest. This is practice, not the official exam. Drawn with Three.js, under the MIT License.",
};

export default page;
