import type { Article } from "../types";

const article: Article = {
  slug: "ashwa-vs-loconav",
  title: "Ashwa vs LocoNav: how Ashwa compares",
  description:
    "Ashwa and LocoNav compared from LocoNav's own website: school buses, trip money, rentals, white-label, hardware and API.",
  category: "Fleet management",
  published: "2026-12-22",
  readMinutes: 6,
  keywords: [
    "ashwa vs loconav",
    "loconav alternative",
    "loconav competitors",
    "loconav fleet management review",
    "loconav white label alternative",
    "fleet management software comparison",
  ],
  intro:
    "We make Ashwa, so read this as a vendor's comparison. Everything here about LocoNav comes from LocoNav's own website, read on 22 December 2026 and linked at the end. We give no scores and no prices. This page covers the work Ashwa is built for; it is not a list of everything the other company sells. Products change, so confirm any point that matters with each company before you decide.",
  sections: [
    {
      heading: "Side by side",
      body: [
        "Both products track vehicles live on web and mobile. They differ in what sits around the map. \"Not found\" means we did not see it on the pages we read. LocoNav may still offer it, so ask.",
      ],
      table: {
        head: ["", "Ashwa", "LocoNav"],
        rows: [
          ["Product shape", "Modules on one account: tracking, trips, maintenance, school transport, rentals", "Separate solutions: fleet management, video telematics, fuel monitoring, EV management, e-lock and EagleAI"],
          ["Trip money", "Expenses, payments, dues and profit on each trip, plus a driver cash ledger", "Trip management is listed. Trip expenses and profit: not found on the pages we read"],
          ["School buses", "Routes, stops, student rosters and a parent app", "Parent tracking app for Android and iOS, geofence alerts for parents and admins, SOS button. Student rosters: not found"],
          ["Rental bookings", "Yes, booking calendar with driver assignment", "Not found on the pages we read"],
          ["White-label", "Yes, with a dealer panel for stock, technicians, recharges and GST invoices", "Yes. Your logo, your domain and a rebranded app, with an administrator account"],
          ["Devices", "Concox GT06-protocol, JT/T 808 and Teltonika families. Other models on request", "A supported hardware page that names Teltonika and Concox and lists trackers, fuel sensors, dashcams, door sensors, e-locks and temperature sensors"],
          ["API", "API access and event webhooks", "The home page links to \"APIs for Developers\" on a separate developer site"],
        ],
      },
    },
    {
      heading: "Why choose Ashwa",
      body: [
        "Ashwa is stronger on the records around the vehicle: the trip, the money, the papers and the people. These points come from our own product pages.",
      ],
      list: [
        "You want to know what each trip earned. Ashwa keeps expenses, fuel cost, payments and dues on the trip, and reports trip profit and cost per kilometre.",
        "You settle cash with drivers. Each driver has a cash ledger for advances and settlements.",
        "You run a school. Routes, stops, student rosters, bus allocation and a parent app sit in one module.",
        "You rent vehicles. A booking calendar holds daily and scheduled rentals with a driver assigned to each.",
        "You are a dealer who needs back-office tools. The dealer panel covers device stock, technician records, bulk device commands, prepaid recharges and GST invoices.",
        "You track vehicle papers. Insurance, PUC, fitness, RC, road tax and permits sit on one renewals calendar with reminders.",
        "You want to start small. Begin with live tracking and add modules when you are ready.",
      ],
    },
    {
      heading: "Questions to ask both",
      body: [
        "Put the same questions to LocoNav and to us, and compare the answers in writing.",
      ],
      list: [
        "Which of your products do I need for my main task, and are they one login or several?",
        "Will my current tracker model work, or must I buy new devices?",
        "For white-label: who answers my customers' support calls, and what exactly carries my brand?",
        "Can I read the API documentation before I sign?",
        "What happens to my devices and my data if I leave?",
      ],
    },
    {
      heading: "Sources",
      body: [
        "These are the LocoNav pages we read on 22 December 2026. The developer site showed us only its title, so we say nothing about what the API covers. Statements about Ashwa come from the product and solution pages on this site.",
      ],
      sources: [
        { label: "LocoNav home", url: "https://loconav.com/" },
        { label: "Fleet management solutions", url: "https://loconav.com/fleet-management-solutions" },
        { label: "Video telematics", url: "https://loconav.com/telematics/video-telematics" },
        { label: "Fuel monitoring system", url: "https://loconav.com/fuel-monitoring-system" },
        { label: "School bus tracking system", url: "https://loconav.com/school-bus-tracking-system" },
        { label: "School bus industry page", url: "https://loconav.com/industries/school-bus-transport" },
        { label: "Supported hardware", url: "https://loconav.com/supported-hardware" },
        { label: "White-label solution", url: "https://loconav.com/white-label-solution" },
        { label: "Partner with us", url: "https://loconav.com/partner-with-us" },
        { label: "EagleAI", url: "https://loconav.com/eagle-ai" },
        { label: "Developer site", url: "https://developers.loconav.com/" },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Ashwa an alternative to LocoNav?",
      a: "Yes. Both track vehicles live and both offer white-label. Ashwa adds trip profit, driver cash ledgers, a renewals calendar, school transport with a parent app and rental bookings, all as modules on one account."
    },
    {
      q: "Do both Ashwa and LocoNav offer white-label GPS software?",
      a: "Yes. LocoNav's site describes your logo, your domain and a rebranded app. Ashwa offers a subdomain, logo, colours and login screen, with a dealer panel for stock, technicians, recharges and GST invoices. Ask each what the mobile apps show.",
    },
    {
      q: "Can I keep my existing trackers with either company?",
      a: "Possibly. LocoNav has a supported hardware page that names Teltonika and Concox. Ashwa supports Concox GT06-protocol, JT/T 808 and Teltonika families and onboards other models on request. Send your model number to both and get the answer in writing.",
    },
  ],
  related: ["solutions/fleet-management-software", "solutions/white-label-gps-platform", "products/trip-management", "products/school-transport"],
};

export default article;
