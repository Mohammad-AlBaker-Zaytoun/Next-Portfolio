const page = {
  line: "A map of Lebanon drawn in contour lines that turns to stone where the sun touches it. Eleven chapters, in English and Arabic.",
  video: {
    src: "/assets/media/lebanon-3d.mp4",
    poster: "/assets/media/lebanon-3d-poster.webp",
    caption: "The land, the snow line and the people. 18 seconds, no sound.",
  },
  problem: [
    "Public data about Lebanon exists, but it sits in separate files: terrain, population, prices, elections, aid and night lights. The map puts them in one place, so anyone can see how they relate to the land.",
    "It also had to open quickly and feel good to touch.",
  ],
  built: [
    "The interface, the 3D scene and its shaders.",
    "The scripts that turn public files into small grids and tables.",
    "Village search, and a picture or PDF of your own place to keep.",
    "Full English and Arabic, with right-to-left layout.",
  ],
  steps: {
    intro:
      "There is no server behind it. Scripts prepare the data once, and the browser does the rest.",
    items: [
      { title: "Public files", text: "Terrain, population, prices, elections, aid and night lights." },
      { title: "Python, once", text: "Scripts read the files and pack them." },
      { title: "Small grids and tables", text: "Plain files on a static site." },
      { title: "Your browser", text: "Draws the land, the lines and the light." },
    ],
  },
  decisions: [
    {
      title: "Sunlight as two numbers",
      text: "Each piece of ground stores when the sun first and last reaches it on 21 December. You can drag the sun freely with no shadow calculation. In exchange, the light is only true for that day.",
    },
    {
      title: "Lines computed for every pixel",
      text: "Contours are drawn by the shader, not stored in a picture, so they stay fine at any distance.",
    },
    {
      title: "Coarse ground first",
      text: "The scene opens on 240 m ground, moves to 120 m, and loads 30 m tiles when you come close. You can see the ground sharpen while you look, and that is the price of opening fast.",
    },
    {
      title: "No interface framework",
      text: "The interface is TypeScript and plain HTML. All eleven chapters together come to 462 kB of compressed JavaScript.",
    },
  ],
  results: [
    { value: "18.6 million", text: "cells of 30 m terrain" },
    { value: "1,727", text: "places you can search" },
    { value: "268 kB", text: "of JavaScript on the first screen" },
  ],
  pictures: [
    { src: "/assets/media/lebanon-land.webp", alt: "Lebanon in relief, half lit stone and half contour lines", caption: "Lines turn to stone where the sun touches them." },
    { src: "/assets/media/lebanon-snow.webp", alt: "Snow on the mountains above the sea", caption: "From the sea to the snow." },
    { src: "/assets/media/lebanon-world.webp", alt: "Threads from Lebanon to other countries on a globe", caption: "People from Lebanon living abroad, one thread for every thousand." },
    { src: "/assets/media/lebanon-years.webp", alt: "Lights hanging below the map at different depths, one for each old place", caption: "Seventy old places. The deeper, the older." },
  ],
  credits:
    "Data: Copernicus, EMODnet, CDR/OCHA, OpenStreetMap contributors, Kontur (CC BY 4.0), World Bank, UN DESA, Natural Earth, Wikidata, NASA Black Marble, Gherbal Initiative. The map lists every source.",
};

export default page;
