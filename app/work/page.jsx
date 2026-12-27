"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Link from "next/link";
import Image from "next/image";
import WorkSliderBtns from "@/components/WorkSliderBtns";

const projects = [
  {
    num: "01",
    category: "Fullstack",
    title: "CPaaS Platform",
    description:
      "Omni-channel communications platform at Protel for business messaging over WhatsApp, Messenger, Instagram, SMS and VoIP, with flows, campaigns, ticketing and reseller accounts. I led and mentored a team of about 25 engineers, rebuilt WhatsApp Campaigns to send to millions of recipients reliably, and built the internal Meta microservices with Laravel and Docker.",
    stack: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "Docker" },
      { name: "Node.Js" },
      { name: "SQL Server" },
      { name: "Meta APIs" },
      { name: "Ubuntu" },
    ],
    image: "/assets/work/cpaas-dashboard.jpg",
    live: "https://cpaas.cerqle.ai/cpaas/",
    github: "",
  },
  {
    num: "02",
    category: "Fullstack",
    title: "SmartChat",
    description:
      "Hosted WhatsApp team inbox with an AI co-pilot, built for Libanex and made to work for any kind of business. Each company connects its own WhatsApp numbers through Meta and its own business data, then the team shares one live inbox with assignments, notes, message templates, broadcasts, reports and add-on business modules. Multi-tenant on one database, live over WebSockets, mobile first with Arabic right-to-left support, running on AWS.",
    stack: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "Vue.Js" },
      { name: "TypeScript" },
      { name: "MySQL" },
      { name: "WebSockets" },
      { name: "Meta APIs" },
      { name: "AI" },
      { name: "AWS" },
    ],
    image: "/assets/work/smartchat.jpg",
    live: "https://smartchat.libanex.co",
    github: "",
  },
  {
    num: "03",
    category: "Frontend",
    title: "Lebanon in 3D",
    description:
      "Interactive 3D map of Lebanon in eleven chapters, from its mountains, snow and rain to its people, elections, prices and night lights. Built from public data with every source credited, with village search, a picture or PDF of your own place to keep, touch controls, and full English and Arabic with right-to-left support.",
    stack: [
      { name: "TypeScript" },
      { name: "Three.Js" },
      { name: "WebGL" },
      { name: "GLSL" },
      { name: "Vite" },
    ],
    image: "/assets/work/lebanon-3d.jpg",
    live: "https://lebanon.zaytounsolutions.com",
    github: "",
  },
  {
    num: "04",
    category: "Fullstack",
    title: "Mawa3ed",
    description:
      "Appointment booking app for Lebanese businesses of any type, from barbers and clinics to garages and tutors. Arabic, English and French with right-to-left support, a one-minute onboarding, a public booking link, WhatsApp reminders, offline support as a PWA and a one-time Pro unlock paid with Whish. The Android app is built with Capacitor and is in Google Play testing.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "PostgreSQL" },
      { name: "Drizzle" },
      { name: "Firebase" },
      { name: "Capacitor" },
      { name: "Whish Pay" },
    ],
    image: "/assets/work/mawa3ed.jpg",
    live: "https://mawa3ed.zaytounsolutions.com",
    github: "",
  },
  {
    num: "05",
    category: "Fullstack",
    title: "Soulution",
    description:
      "Bilingual Arabic and English website for a psychological clinic in Lebanon. Mobile first, with right-to-left support, smooth animations and one-tap WhatsApp booking.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
    ],
    image: "/assets/work/soulution.jpg",
    live: "https://www.soulutionclinic.com",
    github: "",
  },
  {
    num: "06",
    category: "Fullstack",
    title: "Zaytoun Solutions",
    description:
      "Business platform for Zaytoun Solutions: company website, e-commerce store, academy and admin back office, plus the networking, Linux engineering and machine learning behind it.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Firebase" },
      { name: "Supabase" },
      { name: "Networking" },
      { name: "Linux Engineering" },
      { name: "Machine Learning" },
    ],
    image: "/assets/work/zaytoun-solutions.jpg",
    live: "https://zaytounsolutions.com",
    github: "",
  },
  {
    num: "07",
    category: "Fullstack",
    title: "ELVORIA Perfumes",
    description:
      "White-label website template for perfume houses in Lebanon, first launched for ELVORIA French Perfumes. Bilingual Arabic (right to left) and English, mobile first, with a full catalogue, one-tap WhatsApp ordering and smooth motion. A new client is a config change: name, logo, colours, products and contacts.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/elvoria-perfumes.jpg",
    live: "https://elvoria.zaytounsolutions.com",
    github: "",
  },
  {
    num: "08",
    category: "Fullstack",
    title: "IRONCEDAR Moto Garage",
    description:
      "White-label website template for motorcycle repair workshops. Bilingual Arabic (right to left) and English, a WhatsApp booking form, live open-now status, an animated rev-counter ignition and a custom spark-plug cursor. Each client is a config change on one shared codebase.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/ironcedar-moto-garage.jpg",
    live: "https://ironcedar.zaytounsolutions.com",
    github: "",
  },
  {
    num: "09",
    category: "Fullstack",
    title: "ROADLINE Motorcycles",
    description:
      "White-label website template for motorcycle dealers and resellers. Bilingual Arabic (right to left) and English, a filterable bike inventory with shareable bike links, photo galleries, WhatsApp enquiries and a bike that rolls in on page load. One codebase, one deployment per dealer.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/roadline-motorcycles.jpg",
    live: "https://roadline.zaytounsolutions.com",
    github: "",
  },
  {
    num: "10",
    category: "Fullstack",
    title: "GEARHOUSE Auto Care",
    description:
      "White-label website template for independent car repair garages. Bilingual Arabic (right to left) and English, a symptom guide, service prices, fixed-price packages, WhatsApp booking with validation and a warning-light ignition self-test. Built mobile first and fully static on Vercel.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/gearhouse-auto-care.jpg",
    live: "https://gearhouse.zaytounsolutions.com",
    github: "",
  },
  {
    num: "11",
    category: "Fullstack",
    title: "MERIDIAN Auto Gallery",
    description:
      "White-label website template for car dealers in Lebanon. Bilingual Arabic (right to left) and English, a filterable showroom with deep links, side-by-side car comparison, quick search and WhatsApp enquiries per car, with a custom car-key cursor.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/meridian-auto-gallery.jpg",
    live: "https://meridian.zaytounsolutions.com",
    github: "",
  },
  {
    num: "12",
    category: "Fullstack",
    title: "OLD TOWN Barber Co.",
    description:
      "White-label website template for barber shops. Bilingual Arabic (right to left) and English, a booking builder that picks services, barber, day and time and sends it on WhatsApp, a price board, lookbook and an animated barber pole. Each shop is a config change.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/oldtown-barber.jpg",
    live: "https://oldtown.zaytounsolutions.com",
    github: "",
  },
  {
    num: "13",
    category: "Fullstack",
    title: "PAGES & PENS Library",
    description:
      "White-label website template for Lebanese libraries that sell books and school supplies. Bilingual Arabic (right to left) and English with books in Arabic, English and French, Arabic-aware search, school-list requests sent on WhatsApp, and a bookshelf hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/pages-and-pens-library.jpg",
    live: "https://pagesandpens.zaytounsolutions.com",
    github: "",
  },
  {
    num: "14",
    category: "Fullstack",
    title: "EMBER & OLIVE Kitchen",
    description:
      "White-label website template for restaurants, cafés and snack shops in Lebanon. Bilingual Arabic (right to left) and English, a searchable menu with sticky category tabs, dish options and a basket that becomes one WhatsApp order, with delivery areas, minimums and live opening hours.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/ember-olive-kitchen.jpg",
    live: "https://emberolive.zaytounsolutions.com",
    github: "",
  },
  {
    num: "15",
    category: "Fullstack",
    title: "MAISON LAYAL Beauty Studio",
    description:
      "White-label website template for women’s beauty salons: hair, nails, lashes, brows and makeup. Bilingual Arabic (right to left) and English, a service menu with packages, a booking builder that matches specialists to their days, gift cards and a polish-shade fan that opens on page load.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/maison-layal-beauty.jpg",
    live: "https://maisonlayal.zaytounsolutions.com",
    github: "",
  },
  {
    num: "16",
    category: "Fullstack",
    title: "HAVEN & KEY Properties",
    description:
      "White-label website template for real estate agencies in Lebanon. Bilingual Arabic (right to left) and English, filterable listings for sale and rent with shareable links, photo galleries, side-by-side compare, agent WhatsApp enquiries and a list-your-property form.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/haven-and-key-properties.jpg",
    live: "https://havenkey.zaytounsolutions.com",
    github: "",
  },
  {
    num: "17",
    category: "Fullstack",
    title: "VOLTA Mobile",
    description:
      "White-label website template for phone and electronics shops. Bilingual Arabic (right to left) and English, a pegboard catalogue of accessories and refurbished phones with a basket, a repair request builder and a trade-in form, each sent as a WhatsApp message, and a charging battery hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/volta-mobile.jpg",
    live: "https://volta.zaytounsolutions.com",
    github: "",
  },
  {
    num: "18",
    category: "Fullstack",
    title: "LUMA Dental & Skin Clinic",
    description:
      "White-label website template for dental and skin clinics in Lebanon. Bilingual Arabic (right to left) and English, department tabs with treatments and prices, doctor profiles, an appointment request builder that follows each doctor’s days, and a clear emergency line. No medical claims or invented reviews.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/luma-dental-skin.jpg",
    live: "https://luma.zaytounsolutions.com",
    github: "",
  },
  {
    num: "19",
    category: "Fullstack",
    title: "PULSE ROOM Fitness",
    description:
      "White-label website template for gyms and fitness studios. Bilingual Arabic (right to left) and English, a live weekly timetable that opens on today, coaches, membership plans with real savings and a plan helper, a free-trial builder on WhatsApp and a loading-barbell hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/pulse-room-fitness.jpg",
    live: "https://pulseroom.zaytounsolutions.com",
    github: "",
  },
  {
    num: "20",
    category: "Fullstack",
    title: "SUKKAR & CO. Patisserie",
    description:
      "White-label website template for cake and sweets shops in Lebanon. Bilingual Arabic (right to left) and English, a counter of Lebanese sweets and French pastries sold by the piece or the kilo, a box that becomes a WhatsApp order, a custom cake builder with allergen notes and a piped-icing hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/sukkar-and-co.jpg",
    live: "https://sukkar.zaytounsolutions.com",
    github: "",
  },
  {
    num: "21",
    category: "Fullstack",
    title: "MORNING OVEN Manakish",
    description:
      "White-label website template for manakish bakeries (فرن مناقيش) in Lebanon. Bilingual Arabic (right to left) and English, an oven menu by the piece with allergens, a build-your-own manousheh with a live drawing, family and office trays whose toppings must add up, early-morning oven status and a WhatsApp order for pickup or delivery.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/morning-oven-manakish.jpg",
    live: "https://morningoven.zaytounsolutions.com",
    github: "",
  },
  {
    num: "22",
    category: "Fullstack",
    title: "HABBE Roastery",
    description:
      "White-label website template for nut and coffee roasteries (محمصة). Bilingual Arabic (right to left) and English, a counter sold by weight with a scale dial, a coffee bar with roast, cardamom and grind, gift trays filled compartment by compartment, a weekly roasting board and one WhatsApp order with exact totals.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/habbe-roastery.jpg",
    live: "https://habbe.zaytounsolutions.com",
    github: "",
  },
  {
    num: "23",
    category: "Fullstack",
    title: "PETAL & STEM Florist",
    description:
      "White-label website template for florists and gift shops. Bilingual Arabic (right to left) and English, arrangements by occasion, a bouquet builder that draws the bouquet stem by stem, gifts and card messages, delivery to someone else with a same-day countdown, and a WhatsApp order with recipient and sender kept apart.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/petal-and-stem-florist.jpg",
    live: "https://petalstem.zaytounsolutions.com",
    github: "",
  },
  {
    num: "24",
    category: "Fullstack",
    title: "FOLD & PRESS Laundry",
    description:
      "White-label website template for laundries and dry cleaners (مصبغة). Bilingual Arabic (right to left) and English, a price list per item and service, a ticket builder with express speeds the shop can really meet, pickup and delivery windows by area, a ready-by date, a care-label guide and a spinning washing-machine hero.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/fold-and-press-laundry.jpg",
    live: "https://foldpress.zaytounsolutions.com",
    github: "",
  },
  {
    num: "25",
    category: "Fullstack",
    title: "SHINE BAY Car Wash",
    description:
      "White-label website template for car washes and detailing studios. Bilingual Arabic (right to left) and English, prices that follow the car size, a booking builder whose times follow opening hours, bays and job length, add-ons, pickup by area, monthly wash plans with real savings and a squeegee that wipes the hero clean.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
      { name: "Motion" },
      { name: "Vercel" },
    ],
    image: "/assets/work/shine-bay-car-wash.jpg",
    live: "https://shinebay.zaytounsolutions.com",
    github: "",
  },
  {
    num: "26",
    category: "Backend",
    title: "SMS & WhatsApp OTP Service",
    description:
      "One-time password service at Protel that sends verification codes over SMS and WhatsApp, integrated with banks.",
    stack: [{ name: "Node.Js" }, { name: "PHP" }, { name: "SQL Server" }],
    image: "/assets/work/otp-service.jpg",
    live: "",
    github: "",
  },
  {
    num: "27",
    category: "Fullstack",
    title: "Ticketing System",
    description:
      "Live ticketing system at Protel for managing tickets between telecom carriers, with SMTP integration, live email monitoring with AI classification of incoming tickets, and a dashboard.",
    stack: [
      { name: "PHPRunner" },
      { name: "PHP" },
      { name: "SQL Server" },
      { name: "AI" },
    ],
    image: "/assets/work/ticketing-system.jpg",
    live: "",
    github: "",
  },
  {
    num: "28",
    category: "Fullstack",
    title: "Voucher Platform",
    description:
      "Voucher platform built at Protel for Syriatel, similar to the Whish Money app.",
    stack: [{ name: "PHP" }, { name: "SQL Server" }],
    image: "/assets/work/voucher-platform.jpg",
    live: "",
    github: "",
  },
  {
    num: "29",
    category: "Fullstack",
    title: "HR System",
    description:
      "Full-stack human resources system built at Protel, with a C# integration that connects to hardware such as check-in machines over TCP.",
    stack: [
      { name: "PHP" },
      { name: "PHPRunner" },
      { name: "SQL Server" },
      { name: "Node.Js" },
      { name: "C#" },
    ],
    image: "/assets/work/hr-system.jpg",
    live: "",
    github: "",
  },
  {
    num: "30",
    category: "Fullstack",
    title: "FlashCalls Prevention",
    description:
      "Call firewall at Protel that automatically checks calls for spam, fraud and flash calls and blocks them, with SMTP, SMS and VoIP integration.",
    stack: [
      { name: "PHP" },
      { name: "SQL Server" },
      { name: "Ubuntu" },
      { name: "VoIP" },
    ],
    image: "/assets/work/flashcalls-prevention.jpg",
    live: "",
    github: "",
  },
  {
    num: "31",
    category: "Fullstack",
    title: "Soléna",
    description:
      "Skincare e-commerce store with subscriptions, Whish payments, newsletters and a full admin dashboard.",
    stack: [{ name: "Next.Js" }, { name: "Firebase" }, { name: "Supabase" }],
    image: "/assets/work/solena-store.jpg",
    live: "https://www.mysolena.com",
    github: "",
  },
  {
    num: "32",
    category: "Fullstack",
    title: "Pro Tuning",
    description:
      "Car performance tuning store with a product catalog, cart, quote requests, order tracking and an admin dashboard.",
    stack: [
      { name: "Next.Js" },
      { name: "TypeScript" },
      { name: "Tailwind Css" },
    ],
    image: "/assets/work/pro-tuning-shop.jpg",
    live: "https://protuningshop.com",
    github: "",
  },
  {
    num: "33",
    category: "Mobile",
    title: "Zaytoun Store App",
    description:
      "Flutter shopping app for Zaytoun Store on Android and iOS: catalog, search, favorites and a saved cart.",
    stack: [{ name: "Flutter" }, { name: "Dart" }],
    image: "/assets/work/zaytoun-store-app.jpg",
    live: "",
    github: "",
  },
  {
    num: "34",
    category: "Open source",
    title: "whish-pay",
    description:
      "Type-safe Node.js SDK for Whish Money payments, published on npm. Zero dependencies, works with any framework.",
    stack: [{ name: "TypeScript" }, { name: "Node.Js" }],
    image: "/assets/work/whish-pay.jpg",
    live: "https://www.npmjs.com/package/whish-pay",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/whish-pay",
  },
  {
    num: "35",
    category: "Open source",
    title: "icarry-sdk",
    description:
      "Type-safe client for the iCarry shipping API, published on npm: rates, shipments, tracking and payments.",
    stack: [{ name: "TypeScript" }, { name: "Node.Js" }],
    image: "/assets/work/icarry-sdk.jpg",
    live: "https://www.npmjs.com/package/icarry-sdk",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/icarry-sdk",
  },
  {
    num: "36",
    category: "Open source",
    title: "olx-lebanon-sdk",
    description:
      "SDK, CLI and REST service for posting and managing your own OLX Lebanon ads from Node.js, published on npm.",
    stack: [{ name: "TypeScript" }, { name: "Node.Js" }],
    image: "/assets/work/olx-lebanon-sdk.jpg",
    live: "https://www.npmjs.com/package/olx-lebanon-sdk",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/olx-lebanon-sdk",
  },
  {
    num: "37",
    category: "Backend",
    title: "Flyesim",
    description: "Esim services provider.",
    stack: [
      { name: "Node.Js" },
      { name: "MongoDB" },
      { name: "Firebase" },
      { name: "Supabase" },
    ],
    image: "/assets/work/flyesim.jpg",
    live: "https://flyesim.net",
    github: "",
  },
  {
    num: "38",
    category: "Fullstack",
    title: "QR Menu",
    description: "QR Menu SAAS system for rest-caffe with admin area",
    stack: [
      { name: "Next.Js" },
      { name: "Firebase" },
      { name: "Supabase" },
      { name: "Tailwind Css" },
    ],
    image: "/assets/work/qr-menu.jpg",
    live: "https://qr-menu-bay.vercel.app",
    github: "",
  },
  {
    num: "39",
    category: "Fullstack",
    title: "Pancake Paradise",
    description: "Beautiful landing page for a pancake shop startup.",
    stack: [
      { name: "Next.Js" },
      { name: "Html 5" },
      { name: "Tailwind Css" },
      { name: "Javascript" },
    ],
    image: "/assets/work/pancake-paradise.jpg",
    live: "https://pancake-world.vercel.app",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/pancake-world",
  },
  {
    num: "40",
    category: "Fullstack",
    title: "VivaPain",
    description:
      "Android application that will help you in your fitness road from food routine to workout routines with professional trainers and great system flow.",
    stack: [{ name: "Node.Js" }, { name: "Java" }, { name: "MongoDB" }],
    image: "/assets/work/vivapain.jpg",
    live: "",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/VIVAPAINNoPainNoGain",
  },
  {
    num: "41",
    category: "Fullstack",
    title: "Todos",
    description:
      "A todo list management web app that will make your life easier.",
    stack: [
      { name: "Next.Js" },
      { name: "Html 5" },
      { name: "Tailwind Css" },
      { name: "Javascript" },
    ],
    image: "/assets/work/todo-app.jpg",
    live: "https://todos-three-sage.vercel.app",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/Todo-next-WebApp",
  },
  {
    num: "42",
    category: "frontend",
    title: "YouTube Playlist Calculator",
    description: "Calculate your playlists time easily.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/youtube-playlist-calculator.jpg",
    live: "https://youtube-length-calculator.netlify.app",
    github:
      "https://github.com/Mohammad-AlBaker-Zaytoun/YouTube-Playlist-Calculator",
  },
  {
    num: "43",
    category: "frontend",
    title: "Arabic Arabic Converter for Adobe",
    description:
      "Converts Arabic text to Adobe like format for designers, video editors and animators.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/arabic-converter.jpg",
    live: "https://arabic-typer.netlify.app",
    github:
      "https://github.com/Mohammad-AlBaker-Zaytoun/arabic-arabic-converter",
  },
  {
    num: "44",
    category: "frontend",
    title: "Finite State Machine Designer",
    description: "Design your finite state machines here.",
    stack: [{ name: "Html 5" }, { name: "Css 3" }, { name: "Javascript" }],
    image: "/assets/work/fsm-designer.jpg",
    live: "https://madebyzaytoun-fsm.netlify.app",
    github:
      "https://github.com/Mohammad-AlBaker-Zaytoun/Finite-State-Machine-Designer",
  },
  {
    num: "45",
    category: "Backend",
    title: "Muslim Prayers API",
    description:
      "API that will serve every Muslim his prayer times, calendar, Hijri dates, etc.",
    stack: [{ name: "Node.Js" }],
    image: "/assets/work/prayers-api.jpg",
    live: "",
    github: "https://github.com/Mohammad-AlBaker-Zaytoun/Prayers-API",
  },
  {
    num: "46",
    category: "Fullstack",
    title: "Zaytoun CRS",
    description: "Frontpage for the computer repair service zaytoun crs",
    stack: [{ name: "Weebly" }],
    image: "/assets/work/zaytoun-crs.jpg",
    live: "https://zaitouncrs.weebly.com/",
    github: "",
  },
];

const Work = () => {
  const [project, setProject] = useState(projects[0]);

  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setProject(projects[currentIndex]);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          <div
            className="w-full xl:w-[50%] xl:h-[460px] flex flex-col
          xl:justify-between order-2 xl:order-none"
          >
            <div className="flex flex-col gap-[30px] h-[50%]">
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
                {project.title}
              </h2>
              <h3 className="capitalize leading-none text-white group-hover:text-accent transition-all duration-500 -mt-3 mb-2">
                {project.category} Project
              </h3>
              <p className="text-white/60">{project.description}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {project.stack.map((item, index) => {
                  return (
                    <li key={index} className="text-xl text-accent">
                      {item.name}
                      {index !== project.stack.length - 1 && ","}
                    </li>
                  );
                })}
              </ul>
              <div className="border border-white/20"></div>
              <div className="flex items-center gap-4">
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                          <BsArrowUpRight className="text-white text-3xl group-hover:text-accent" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Live project</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Link>
                )}
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <TooltipProvider delayDuration={100}>
                      <Tooltip>
                        <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                          <BsGithub className="text-white text-3xl group-hover:text-accent" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Github repository</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Link>
                )}
              </div>
            </div>
          </div>
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[520px]
            mb-12"
              onSlideChange={handleSlideChange}
            >
              {projects.map((project, index) => {
                return (
                  <SwiperSlide key={index} className="w-gull">
                    <div className="aspect-[1200/944] xl:aspect-auto xl:h-[460px] relative group flex justify-center items-center">
                      <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10"></div>
                      <div className="relative w-full h-full">
                        <Image
                          src={project.image}
                          fill
                          className="object-cover"
                          alt=""
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
              <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
