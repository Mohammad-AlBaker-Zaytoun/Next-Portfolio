const page = {
  line: "A todo list that opens and works without an account. It also shows the time, the weather and how much is done.",
  video: {
    src: "/assets/media/todos-demo.mp4",
    poster: "/assets/media/todos-poster.webp",
    caption: "Adding a todo, ticking one off, editing one and deleting one. 19 seconds, no sound.",
  },
  built: [
    "Adding, editing, ticking off and deleting todos.",
    "Two counters, for all todos and finished ones.",
    "A clock, and the weather for the city your connection comes from.",
    "A check that stops an empty todo from being saved.",
  ],
  decisions: [
    {
      title: "Saved in the browser",
      text: "The list is kept in the browser's local storage. There is nothing to sign up for, but it stays on that one browser and device.",
    },
    {
      title: "No location prompt",
      text: "The city is looked up from the internet address, so the browser never asks for your location. It can be wrong, for example behind a VPN.",
    },
  ],
  pictures: [
    { src: "/assets/media/todos-list.webp", alt: "Todo list with two finished and two open todos, beside the clock, weather and counters", caption: "The list, with the clock, weather and counters." },
    { src: "/assets/media/todos-edit.webp", alt: "A todo being edited with Save and Cancel buttons", caption: "Editing a todo in place." },
    { src: "/assets/media/todos-new.webp", alt: "New todo form showing an Invalid Title message", caption: "An empty title is refused." },
  ],
};

export default page;
