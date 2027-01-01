// Projects on /work, in order. "page" links to a page of its own on this site.
export const projects = [
  {
    num: "01",
    category: "Fullstack",
    title: "CPaaS Platform",
    page: "/work/cpaas-platform",
    short:
      "Omni-channel communications platform at Protel for business messaging over WhatsApp, Messenger, Instagram, SMS and VoIP. I led and mentored a team of about 25 engineers and rebuilt WhatsApp Campaigns to send to millions of recipients reliably.",
    description: "Omni-channel communications platform at Protel for business messaging over WhatsApp, Messenger, Instagram, SMS and VoIP, with flows, campaigns, ticketing and reseller accounts. I led and mentored a team of about 25 engineers, rebuilt WhatsApp Campaigns to send to millions of recipients reliably, and built the internal Meta microservices with Laravel and Docker.",
    stack: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "Docker" },
      { name: "Node.Js" },
      { name: "SQL Server" },
      { name: "Meta APIs" },
      { name: "Ubuntu" }
    ],
    image: "/assets/work/cpaas-platform.jpg",
    live: "https://cpaas.cerqle.ai/cpaas/",
    github: ""
  },
  {
    num: "02",
    category: "Fullstack",
    title: "KALLEMO",
    page: "/work/kallemo",
    short:
      "Hosted WhatsApp team inbox with an AI co-pilot, built for Libanex. Each company connects its own WhatsApp numbers and business data, then the team shares one live inbox with assignments, templates, broadcasts and reports, in English and Arabic.",
    description: "Hosted WhatsApp team inbox with an AI co-pilot, built for Libanex and made to work for any kind of business. Each company connects its own WhatsApp numbers through Meta and its own business data, then the team shares one live inbox with assignments, notes, message templates, broadcasts, reports and add-on business modules. Multi-tenant on one database, live over WebSockets, mobile first with Arabic right-to-left support, running on AWS.",
    stack: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "Vue.Js" },
      { name: "TypeScript" },
      { name: "MySQL" },
      { name: "WebSockets" },
      { name: "Meta APIs" },
      { name: "AI" },
      { name: "AWS" }
    ],
    image: "/assets/work/kallemo.jpg",
    live: "https://smartchat.libanex.co",
    github: ""
  },
  {
    num: "03",
    category: "Frontend",
    title: "Lebanon in 3D",
    short:
      "Interactive 3D map of Lebanon in eleven chapters, from its mountains, snow and rain to its people, elections, prices and night lights. Built from public data with every source credited, in English and Arabic.",
    description: "Interactive 3D map of Lebanon in eleven chapters, from its mountains, snow and rain to its people, elections, prices and night lights. Built from public data with every source credited, with village search, a picture or PDF of your own place to keep, touch controls, and full English and Arabic with right-to-left support.",
    stack: [
      { name: "TypeScript" },
      { name: "Three.Js" },
      { name: "WebGL" },
      { name: "GLSL" },
      { name: "Vite" }
    ],
    image: "/assets/work/lebanon-3d.jpg",
    live: "https://lebanon.zaytounsolutions.com",
    github: "",
    page: "/work/lebanon-in-3d"
  },
  {
    num: "04",
    category: "Frontend",
    title: "Road danger",
    page: "/work/road-danger",
    short:
      "Trains drivers and riders to notice danger early. Short 3D rides through a wet Lebanese street, by car or motorcycle: tap when you sense danger, and the view from above shows what gave it away. In English, French and Arabic.",
    description: "Trains drivers and riders to notice danger early. 18 short 3D rides through a wet Lebanese street, by car or motorcycle: tap when you sense danger, time stops, and the view from above shows what gave it away. With sound made by code, practice for the theory exam, and full English, French and Arabic.",
    stack: [
      { name: "JavaScript" },
      { name: "Three.Js" },
      { name: "WebGL" },
      { name: "GLSL" },
      { name: "Web Audio" }
    ],
    image: "/assets/work/road-danger.jpg",
    live: "https://roads.zaytounsolutions.com",
    github: ""
  },
  {
    num: "05",
    category: "Fullstack",
    title: "Home file",
    page: "/work/home-file",
    short:
      "Helps a family whose home was damaged or lost put old photos, papers and memories into one ordered PDF. The app draws each room in 3D, from a photo or from a few words. In Arabic and English, made for a phone first.",
    description: "Helps a family whose home was damaged or lost put old photos, papers and memories into one ordered PDF. The app draws each room in 3D, from a photo or from a few words, and lost things are marked with a tap. In Arabic and English, made for a phone first, with photos read on the device and a locked backup.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Three.Js" },
      { name: "ONNX Runtime" },
      { name: "pdf-lib" },
      { name: "Vercel" }
    ],
    image: "/assets/work/home-file.jpg",
    live: "https://homefile.zaytounsolutions.com",
    github: ""
  },
  {
    num: "06",
    category: "Fullstack",
    title: "Contact Search on a Globe",
    page: "/work/contact-search",
    short:
      "Search engine for contacts, shown on a 3D globe. Type a name, a number or a place and the globe flies to the matches. It corrects typos and matches names across Latin, Arabic and Hebrew letters. A private app: the contacts shown are invented.",
    description: "Search engine for contacts, shown on a 3D globe. Type a name, a number or a place and the globe flies to the matches. It reads Excel, Word, PDF and database files into one PostgreSQL database, corrects typos, and matches names across Latin, Arabic and Hebrew letters, all on one PC. It is a private app, and the contacts in the pictures are invented. Earth pictures by NASA Blue Marble.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "PostgreSQL" },
      { name: "Three.Js" },
      { name: "Node.Js" }
    ],
    image: "/assets/work/contact-search.webp",
    live: "",
    github: ""
  },
  {
    num: "07",
    category: "Open source",
    title: "whish-pay",
    page: "/work/whish-pay",
    description: "Type-safe Node.js SDK for Whish Money payments, published on npm. Zero dependencies, works with any framework.",
    stack: [
      { name: "TypeScript" },
      { name: "Node.Js" }
    ],
    image: "/assets/work/whish-pay.jpg",
    live: "https://www.npmjs.com/package/whish-pay",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/whish-pay"
  },
  {
    num: "08",
    category: "Fullstack",
    title: "Websites for local businesses",
    short:
      "19 websites for local businesses in Lebanon, from perfume houses and garages to clinics, bakeries and florists. Each one is in Arabic and English, with the tools its trade needs, such as WhatsApp orders and live opening hours.",
    description: "19 websites for local businesses in Lebanon, from perfume houses, garages and barber shops to clinics, bakeries and florists. Each one is in Arabic (right to left) and English, with the tools its trade needs, such as WhatsApp orders, booking builders and live opening hours.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/elvoria-perfumes.jpg",
    live: "",
    github: "",
    page: "/work/websites",
    pageLabel: "See all 19"
  },
  {
    num: "09",
    category: "Fullstack",
    title: "Mawa3ed",
    page: "/work/mawa3ed",
    short:
      "Appointment booking app for Lebanese businesses, from barbers to clinics. Arabic, English and French, a public booking link, WhatsApp reminders, offline support and a Pro unlock paid with Whish. The Android app is in Google Play testing.",
    description: "Appointment booking app for Lebanese businesses of any type, from barbers and clinics to garages and tutors. Arabic, English and French with right-to-left support, a one-minute onboarding, a public booking link, WhatsApp reminders, offline support as a PWA and a one-time Pro unlock paid with Whish. The Android app is built with Capacitor and is in Google Play testing.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "PostgreSQL" },
      { name: "Drizzle" },
      { name: "Firebase" },
      { name: "Capacitor" },
      { name: "Whish Pay" }
    ],
    image: "/assets/work/mawa3ed.jpg",
    live: "https://mawa3ed.zaytounsolutions.com",
    github: ""
  },
  {
    num: "10",
    category: "Fullstack",
    title: "Soulution",
    page: "/work/soulution",
    description: "Bilingual Arabic and English website for a psychological clinic in Lebanon. Mobile first, with right-to-left support, smooth animations and one-tap WhatsApp booking.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" }
    ],
    image: "/assets/work/soulution.jpg",
    live: "https://www.soulutionclinic.com",
    github: ""
  },
  {
    num: "11",
    category: "Fullstack",
    title: "Zaytoun Solutions",
    page: "/work/zaytoun-solutions",
    description: "Business platform for Zaytoun Solutions: company website, e-commerce store, academy and admin back office, plus the networking, Linux engineering and machine learning behind it.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Firebase" },
      { name: "Supabase" },
      { name: "Networking" },
      { name: "Linux Engineering" },
      { name: "Machine Learning" }
    ],
    image: "/assets/work/zaytoun-solutions.jpg",
    live: "https://zaytounsolutions.com",
    github: ""
  },
  {
    num: "12",
    category: "Backend",
    title: "SMS & WhatsApp OTP Service",
    description: "One-time password service at Protel that sends verification codes over SMS and WhatsApp, integrated with banks.",
    stack: [
      { name: "Node.Js" },
      { name: "PHP" },
      { name: "SQL Server" }
    ],
    image: "/assets/work/otp-service.jpg",
    live: "",
    github: ""
  },
  {
    num: "13",
    category: "Fullstack",
    title: "Ticketing System",
    description: "Live ticketing system at Protel for managing tickets between telecom carriers, with SMTP integration, live email monitoring with AI classification of incoming tickets, and a dashboard.",
    stack: [
      { name: "PHPRunner" },
      { name: "PHP" },
      { name: "SQL Server" },
      { name: "AI" }
    ],
    image: "/assets/work/ticketing-system.jpg",
    live: "",
    github: ""
  },
  {
    num: "14",
    category: "Fullstack",
    title: "Voucher Platform",
    description: "Voucher platform built at Protel for Syriatel, similar to the Whish Money app.",
    stack: [
      { name: "PHP" },
      { name: "SQL Server" }
    ],
    image: "/assets/work/voucher-platform.jpg",
    live: "",
    github: ""
  },
  {
    num: "15",
    category: "Fullstack",
    title: "HR System",
    description: "Full-stack human resources system built at Protel, with a C# integration that connects to hardware such as check-in machines over TCP.",
    stack: [
      { name: "PHP" },
      { name: "PHPRunner" },
      { name: "SQL Server" },
      { name: "Node.Js" },
      { name: "C#" }
    ],
    image: "/assets/work/hr-system.jpg",
    live: "",
    github: ""
  },
  {
    num: "16",
    category: "Fullstack",
    title: "FlashCalls Prevention",
    description: "Call firewall at Protel that automatically checks calls for spam, fraud and flash calls and blocks them, with SMTP, SMS and VoIP integration.",
    stack: [
      { name: "PHP" },
      { name: "SQL Server" },
      { name: "Ubuntu" },
      { name: "VoIP" }
    ],
    image: "/assets/work/flashcalls-prevention.jpg",
    live: "",
    github: ""
  },
  {
    num: "17",
    category: "Fullstack",
    title: "Soléna",
    page: "/work/solena",
    description: "Skincare e-commerce store with product sets, cash on delivery, a newsletter and a full admin dashboard.",
    stack: [
      { name: "Next.Js" },
      { name: "Firebase" },
      { name: "Supabase" }
    ],
    image: "/assets/work/solena-daily-care.jpg",
    live: "https://www.mysolena.com",
    github: ""
  },
  {
    num: "18",
    category: "Fullstack",
    title: "Pro Tuning",
    page: "/work/pro-tuning",
    description: "Car performance tuning store with a product catalog, cart, quote requests, order tracking and an admin dashboard.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" }
    ],
    image: "/assets/work/pro-tuning-shop.jpg",
    live: "https://protuningshop.com",
    github: ""
  },
  {
    num: "19",
    category: "Mobile",
    title: "Zaytoun Store App",
    description: "Flutter shopping app for Zaytoun Store on Android and iOS: catalog, search, favorites and a saved cart.",
    stack: [
      { name: "Flutter" },
      { name: "Dart" }
    ],
    image: "/assets/work/zaytoun-store-app.jpg",
    live: "",
    github: ""
  },
  {
    num: "20",
    category: "Open source",
    title: "icarry-sdk",
    page: "/work/icarry-sdk",
    description: "Type-safe client for the iCarry shipping API, published on npm: rates, shipments, tracking and payments.",
    stack: [
      { name: "TypeScript" },
      { name: "Node.Js" }
    ],
    image: "/assets/work/icarry-sdk.jpg",
    live: "https://www.npmjs.com/package/icarry-sdk",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/icarry-sdk"
  },
  {
    num: "21",
    category: "Open source",
    title: "olx-lebanon-sdk",
    page: "/work/olx-lebanon-sdk",
    description: "SDK, CLI and REST service for posting and managing your own OLX Lebanon ads from Node.js, published on npm.",
    stack: [
      { name: "TypeScript" },
      { name: "Node.Js" }
    ],
    image: "/assets/work/olx-lebanon-sdk.jpg",
    live: "https://www.npmjs.com/package/olx-lebanon-sdk",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/olx-lebanon-sdk"
  },
  {
    num: "22",
    category: "Backend",
    title: "Flyesim",
    page: "/work/flyesim",
    description: "eSIM store for travelers.",
    stack: [
      { name: "Node.Js" },
      { name: "MongoDB" },
      { name: "Firebase" },
      { name: "Supabase" }
    ],
    image: "/assets/work/flyesim.jpg",
    live: "https://flyesim.net",
    github: ""
  },
  {
    num: "23",
    category: "Fullstack",
    title: "QR Menu",
    page: "/work/qr-menu",
    short:
      "A restaurant menu that opens from a QR code. Your order prints as a paper ticket. Tear it off and follow it along the kitchen's rail.",
    description:
      "A restaurant menu that opens from a QR code on the table. The order prints as a paper ticket, and the guest tears it off and follows it along the kitchen's rail. Behind it are a kitchen screen and a staff area. It works in English and Arabic, by day and by night.",
    stack: [
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Firebase" },
      { name: "Supabase" },
      { name: "Tailwind CSS" }
    ],
    image: "/assets/work/qr-menu-v2.jpg",
    live: "https://qrmenu.zaytounsolutions.com",
    github: ""
  },
  {
    num: "24",
    category: "frontend",
    title: "Pancake Paradise",
    page: "/work/pancake-paradise",
    short:
      "A demo pancake shop you use like a breakfast table. Pull a plate close, pour the syrup yourself and put it on the tray.",
    description:
      "A demo pancake shop drawn by code as a breakfast table. Pick one of six plates, pour syrup that really runs over the pancakes, and carry it to the tray. It works with a mouse, a finger or the keyboard, and the server checks the price of every order.",
    stack: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Vitest" },
      { name: "Playwright" }
    ],
    image: "/assets/work/pancake-paradise-v2.jpg",
    live: "https://pancake.zaytounsolutions.com",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/pancake-world"
  },
  {
    num: "25",
    category: "Fullstack",
    title: "VivaPain",
    description: "Android application that will help you in your fitness road from food routine to workout routines with professional trainers and great system flow.",
    stack: [
      { name: "Node.Js" },
      { name: "Java" },
      { name: "MongoDB" }
    ],
    image: "/assets/work/vivapain.jpg",
    live: "",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/VIVAPAINNoPainNoGain"
  },
  {
    num: "26",
    category: "frontend",
    title: "Todos",
    page: "/work/todos",
    short:
      "A to-do list on a desk by a window. The light follows the hour, the sun and the weather outside. It works without an account and stays in your browser.",
    description:
      "A to-do list written on paper, on a desk by a window. The light on the desk follows the hour, the sun and the weather. Tasks go on two sheets, today and tomorrow. There is no account, and the list stays in the visitor's browser.",
    stack: [
      { name: "Next.js" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "WebGL" },
      { name: "Vitest" }
    ],
    image: "/assets/work/todos-v2.jpg",
    live: "https://todos.zaytounsolutions.com",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/Todo-next-WebApp"
  },
  {
    num: "27",
    category: "Fullstack",
    title: "YouTube Playlist Calculator",
    page: "/work/youtube-playlist-calculator",
    short:
      "Paste a YouTube playlist link. A cassette slides into a tape deck, a counter rolls to the real length, and you see the day you will finish it.",
    description:
      "A tape deck that tells you how long a YouTube playlist is. Pick a speed, choose which videos to count and turn a knob to the hours you have each day. It gives a finish date and a plan for every day. A server function reads the playlist, and two sample tapes work without YouTube.",
    stack: [
      { name: "TypeScript" },
      { name: "Vite" },
      { name: "Canvas" },
      { name: "Netlify Functions" },
      { name: "YouTube Data API" },
      { name: "Vitest" }
    ],
    image: "/assets/work/youtube-playlist-calculator-v2.jpg",
    live: "https://playlist.zaytounsolutions.com",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/YouTube-Playlist-Calculator"
  },
  {
    num: "28",
    category: "frontend",
    title: "Arabic Converter",
    page: "/work/arabic-converter",
    short:
      "Turns Arabic text into joined, correctly ordered letters for design programs that cannot write Arabic. Every letter is a printing block that rolls to its right shape.",
    description:
      "A web page for designers and video editors. It gives each Arabic letter its joined shape, puts the line in the right order and copies it for programs without Arabic support. It can also turn converted text back. In Arabic and English, and the text stays in the browser.",
    stack: [
      { name: "TypeScript" },
      { name: "Vite" },
      { name: "HTML canvas" },
      { name: "CSS" },
      { name: "Vitest" }
    ],
    image: "/assets/work/arabic-converter-v2.jpg",
    live: "https://arabic.zaytounsolutions.com",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/arabic-arabic-converter"
  },
  {
    num: "29",
    category: "frontend",
    title: "Finite State Machine Designer",
    page: "/work/fsm-designer",
    short:
      "Draw a finite state machine, type a word, and watch a lamp follow it to Accepted or Rejected. Based on Evan Wallace’s designer.",
    description:
      "A drawing sheet for finite state machines that also runs them. Type a word and a brass ring walks the arrows under a lamp until the stamp says Accepted or Rejected, and why. Works with mouse, touch or keyboard, and saves as PNG, SVG or LaTeX. Based on Evan Wallace’s designer.",
    stack: [
      { name: "TypeScript" },
      { name: "Vite" },
      { name: "SVG" },
      { name: "WebGL" },
      { name: "Vitest" }
    ],
    image: "/assets/work/fsm-designer-v2.jpg",
    live: "https://fsm.zaytounsolutions.com",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/Finite-State-Machine-Designer"
  },
  {
    num: "30",
    category: "Backend",
    title: "Muslim Prayers API",
    page: "/work/prayers-api",
    description: "API that will serve every Muslim his prayer times, calendar, Hijri dates, etc.",
    stack: [
      { name: "Node.Js" }
    ],
    image: "/assets/work/prayers-api.jpg",
    live: "",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/Prayers-API"
  },
  {
    num: "31",
    category: "Fullstack",
    title: "Zaytoun CRS",
    description: "Frontpage for the computer repair service Zaytoun CRS.",
    stack: [
      { name: "Weebly" }
    ],
    image: "/assets/work/zaytoun-crs.jpg",
    live: "https://zaitouncrs.weebly.com/",
    github: ""
  }
];

// Shown together on /work/websites.
export const websites = [
  {
    num: "01",
    category: "Fullstack",
    title: "ELVORIA Perfumes",
    description: "Website for perfume houses in Lebanon, first launched for ELVORIA French Perfumes. Bilingual Arabic (right to left) and English, mobile first, with a full catalogue, one-tap WhatsApp ordering and smooth motion.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/elvoria-perfumes.jpg",
    live: "https://elvoria.zaytounsolutions.com",
    github: ""
  },
  {
    num: "02",
    category: "Fullstack",
    title: "IRONCEDAR Moto Garage",
    description: "Website for motorcycle repair workshops. Bilingual Arabic (right to left) and English, a WhatsApp booking form, live open-now status, an animated rev-counter ignition and a custom spark-plug cursor.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/ironcedar-moto-garage.jpg",
    live: "https://ironcedar.zaytounsolutions.com",
    github: ""
  },
  {
    num: "03",
    category: "Fullstack",
    title: "ROADLINE Motorcycles",
    description: "Website for motorcycle dealers and resellers. Bilingual Arabic (right to left) and English, a filterable bike inventory with shareable bike links, photo galleries, WhatsApp enquiries and a bike that rolls in on page load.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/roadline-motorcycles.jpg",
    live: "https://roadline.zaytounsolutions.com",
    github: ""
  },
  {
    num: "04",
    category: "Fullstack",
    title: "GEARHOUSE Auto Care",
    description: "Website for independent car repair garages. Bilingual Arabic (right to left) and English, a symptom guide, service prices, fixed-price packages, WhatsApp booking with validation and a warning-light ignition self-test. Built mobile first and fully static on Vercel.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/gearhouse-auto-care.jpg",
    live: "https://gearhouse.zaytounsolutions.com",
    github: ""
  },
  {
    num: "05",
    category: "Fullstack",
    title: "MERIDIAN Auto Gallery",
    description: "Website for car dealers in Lebanon. Bilingual Arabic (right to left) and English, a filterable showroom with deep links, side-by-side car comparison, quick search and WhatsApp enquiries per car, with a custom car-key cursor.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/meridian-auto-gallery.jpg",
    live: "https://meridian.zaytounsolutions.com",
    github: ""
  },
  {
    num: "06",
    category: "Fullstack",
    title: "OLD TOWN Barber Co.",
    description: "Website for barber shops. Bilingual Arabic (right to left) and English, a booking builder that picks services, barber, day and time and sends it on WhatsApp, a price board, lookbook and an animated barber pole.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/oldtown-barber.jpg",
    live: "https://oldtown.zaytounsolutions.com",
    github: ""
  },
  {
    num: "07",
    category: "Fullstack",
    title: "PAGES & PENS Library",
    description: "Website for Lebanese libraries that sell books and school supplies. Bilingual Arabic (right to left) and English with books in Arabic, English and French, Arabic-aware search, school-list requests sent on WhatsApp, and a bookshelf hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/pages-and-pens-library.jpg",
    live: "https://pagesandpens.zaytounsolutions.com",
    github: ""
  },
  {
    num: "08",
    category: "Fullstack",
    title: "EMBER & OLIVE Kitchen",
    description: "Website for restaurants, cafés and snack shops in Lebanon. Bilingual Arabic (right to left) and English, a searchable menu with sticky category tabs, dish options and a basket that becomes one WhatsApp order, with delivery areas, minimums and live opening hours.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/ember-olive-kitchen.jpg",
    live: "https://emberolive.zaytounsolutions.com",
    github: ""
  },
  {
    num: "09",
    category: "Fullstack",
    title: "MAISON LAYAL Beauty Studio",
    description: "Website for women’s beauty salons: hair, nails, lashes, brows and makeup. Bilingual Arabic (right to left) and English, a service menu with packages, a booking builder that matches specialists to their days, gift cards and a polish-shade fan that opens on page load.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/maison-layal-beauty.jpg",
    live: "https://maisonlayal.zaytounsolutions.com",
    github: ""
  },
  {
    num: "10",
    category: "Fullstack",
    title: "HAVEN & KEY Properties",
    description: "Website for real estate agencies in Lebanon. Bilingual Arabic (right to left) and English, filterable listings for sale and rent with shareable links, photo galleries, side-by-side compare, agent WhatsApp enquiries and a list-your-property form.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/haven-and-key-properties.jpg",
    live: "https://havenkey.zaytounsolutions.com",
    github: ""
  },
  {
    num: "11",
    category: "Fullstack",
    title: "VOLTA Mobile",
    description: "Website for phone and electronics shops. Bilingual Arabic (right to left) and English, a pegboard catalogue of accessories and refurbished phones with a basket, a repair request builder and a trade-in form, each sent as a WhatsApp message, and a charging battery hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/volta-mobile.jpg",
    live: "https://volta.zaytounsolutions.com",
    github: ""
  },
  {
    num: "12",
    category: "Fullstack",
    title: "LUMA Dental & Skin Clinic",
    description: "Website for dental and skin clinics in Lebanon. Bilingual Arabic (right to left) and English, department tabs with treatments and prices, doctor profiles, an appointment request builder that follows each doctor’s days, and a clear emergency line. No medical claims or invented reviews.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/luma-dental-skin.jpg",
    live: "https://luma.zaytounsolutions.com",
    github: ""
  },
  {
    num: "13",
    category: "Fullstack",
    title: "PULSE ROOM Fitness",
    description: "Website for gyms and fitness studios. Bilingual Arabic (right to left) and English, a live weekly timetable that opens on today, coaches, membership plans with real savings and a plan helper, a free-trial builder on WhatsApp and a loading-barbell hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/pulse-room-fitness.jpg",
    live: "https://pulseroom.zaytounsolutions.com",
    github: ""
  },
  {
    num: "14",
    category: "Fullstack",
    title: "SUKKAR & CO. Patisserie",
    description: "Website for cake and sweets shops in Lebanon. Bilingual Arabic (right to left) and English, a counter of Lebanese sweets and French pastries sold by the piece or the kilo, a box that becomes a WhatsApp order, a custom cake builder with allergen notes and a piped-icing hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/sukkar-and-co.jpg",
    live: "https://sukkar.zaytounsolutions.com",
    github: ""
  },
  {
    num: "15",
    category: "Fullstack",
    title: "MORNING OVEN Manakish",
    description: "Website for manakish bakeries (فرن مناقيش) in Lebanon. Bilingual Arabic (right to left) and English, an oven menu by the piece with allergens, a build-your-own manousheh with a live drawing, family and office trays whose toppings must add up, early-morning oven status and a WhatsApp order for pickup or delivery.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/morning-oven-manakish.jpg",
    live: "https://morningoven.zaytounsolutions.com",
    github: ""
  },
  {
    num: "16",
    category: "Fullstack",
    title: "HABBE Roastery",
    description: "Website for nut and coffee roasteries (محمصة). Bilingual Arabic (right to left) and English, a counter sold by weight with a scale dial, a coffee bar with roast, cardamom and grind, gift trays filled compartment by compartment, a weekly roasting board and one WhatsApp order with exact totals.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/habbe-roastery.jpg",
    live: "https://habbe.zaytounsolutions.com",
    github: ""
  },
  {
    num: "17",
    category: "Fullstack",
    title: "PETAL & STEM Florist",
    description: "Website for florists and gift shops. Bilingual Arabic (right to left) and English, arrangements by occasion, a bouquet builder that draws the bouquet stem by stem, gifts and card messages, delivery to someone else with a same-day countdown, and a WhatsApp order with recipient and sender kept apart.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/petal-and-stem-florist.jpg",
    live: "https://petalstem.zaytounsolutions.com",
    github: ""
  },
  {
    num: "18",
    category: "Fullstack",
    title: "FOLD & PRESS Laundry",
    description: "Website for laundries and dry cleaners (مصبغة). Bilingual Arabic (right to left) and English, a price list per item and service, a ticket builder with express speeds the shop can really meet, pickup and delivery windows by area, a ready-by date, a care-label guide and a spinning washing-machine hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/fold-and-press-laundry.jpg",
    live: "https://foldpress.zaytounsolutions.com",
    github: ""
  },
  {
    num: "19",
    category: "Fullstack",
    title: "SHINE BAY Car Wash",
    description: "Website for car washes and detailing studios. Bilingual Arabic (right to left) and English, prices that follow the car size, a booking builder whose times follow opening hours, bays and job length, add-ons, pickup by area, monthly wash plans with real savings and a squeegee that wipes the hero clean.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" }
    ],
    image: "/assets/work/shine-bay-car-wash.jpg",
    live: "https://shinebay.zaytounsolutions.com",
    github: ""
  }
];
