import type { Article } from "../types";

const article: Article = {
  slug: "ashwa-vs-wheelseye",
  title: "Ashwa vs WheelsEye: how Ashwa compares",
  description:
    "Ashwa and WheelsEye compared from WheelsEye's own website: GPS tracking, trip records, trip profit, documents, vehicle types and API.",
  category: "Fleet management",
  published: "2026-12-22",
  readMinutes: 5,
  keywords: [
    "ashwa vs wheelseye",
    "wheelseye alternative",
    "wheelseye gps alternative",
    "wheelseye competitors",
    "truck gps tracking comparison",
    "wheelseye truck booking",
  ],
  intro:
    "We make Ashwa, so read this as a vendor's comparison. Everything here about WheelsEye comes from WheelsEye's own website, read on 22 December 2026 and linked at the end. We give no scores and no prices. This page covers the work Ashwa is built for; it is not a list of everything the other company sells. Products change, so confirm any point that matters with each company before you decide.",
  sections: [
    {
      heading: "Side by side",
      body: [
        "These two are less alike than they first look. WheelsEye's site is mainly about booking trucks, with GPS and FASTag for truck owners. Ashwa is software for running vehicles you operate. \"Not found\" means we did not see it on the pages we read. WheelsEye may still offer it, so ask.",
      ],
      table: {
        head: ["", "Ashwa", "WheelsEye"],
        rows: [
          ["Main purpose", "Tracking and fleet management software for vehicles you run", "Online truck booking for businesses, plus GPS and FASTag for truck owners"],
          ["GPS tracking", "Live map, route playback, geofences and alerts on web and mobile", "GPS solutions for truck owners, and live tracking of every booked truck"],
          ["Trip paperwork", "Trip records with stops, expenses, payments and dues", "For booked loads: e-bilty, proof of delivery and GST invoice in the app"],
          ["Trip profit for your own fleet", "Yes, trip profit and cost per kilometre, plus a driver cash ledger", "Not found on the pages we read"],
          ["Vehicle types", "Trucks, buses, cars, vans and other assets", "The pages we read speak to trucks"],
          ["Schools, rentals and dealers", "School transport with parent app, rental bookings, white-label for dealers", "Not found on the pages we read"],
          ["API", "API access and event webhooks", "Not found on the pages we read"],
        ],
      },
    },
    {
      heading: "Why choose Ashwa",
      body: [
        "Ashwa fits when the vehicles are yours and you want records as well as a location. These points come from our own product pages.",
      ],
      list: [
        "You run your own trips for your own customers. Ashwa moves each trip from planned to closed and keeps its expenses, payments and dues.",
        "You want to know what a truck earned. Trip profit and cost per kilometre are standard reports.",
        "You give drivers cash advances. Each driver has a ledger for advances and settlements.",
        "You track papers. National permit, state permit, fitness, insurance, PUC and road tax sit on a renewals calendar with reminders.",
        "Your fleet is not only trucks. School buses, rental cars, staff transport and waste collection vehicles each have their own tools.",
        "Your office has several people. Staff accounts, custom roles and branches decide who sees what.",
        "You need the data elsewhere. Ashwa provides API access and event webhooks.",
      ],
    },
    {
      heading: "Questions to ask both",
      body: [
        "For tracking your own vehicles, ask WheelsEye and us the same questions.",
      ],
      list: [
        "Is there a web login for the office as well as a mobile app?",
        "Can I add staff with limited access?",
        "Can I record trip expenses, payments and driver advances?",
        "Which alerts and reports are included?",
        "What happens to my device and my data if I stop renewing?",
      ],
    },
    {
      heading: "Sources",
      body: [
        "These are the WheelsEye pages we read on 22 December 2026. Its online shop and help site did not open for us, so we could not confirm device models, fuel sensors, cameras or the features of its GPS app. We have left those out. Statements about Ashwa come from the product and solution pages on this site.",
      ],
      sources: [
        { label: "WheelsEye home", url: "https://wheelseye.com/" },
        { label: "For truck owners", url: "https://wheelseye.com/fo/login" },
        { label: "Transport service page for Delhi", url: "https://wheelseye.com/ts/delhi-transport-service" },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Ashwa an alternative to WheelsEye?",
      a: "For GPS tracking and running your own vehicles, yes. Ashwa adds trips, expenses, driver ledgers, renewals and modules for schools and rentals."
    },
    {
      q: "Can Ashwa track vehicles other than trucks?",
      a: "Yes. Ashwa tracks trucks, buses, cars, vans and other assets, with separate modules for school transport and rentals.",
    },
    {
      q: "Can I record tolls and trip expenses in Ashwa?",
      a: "Yes. Tolls, loading charges, allowances and fuel cost are entered against the trip, so each trip shows what it cost and what it left.",
    },
  ],
  related: ["solutions/truck-tracking", "products/trip-management", "products/live-tracking", "solutions/gps-vehicle-tracking-system"],
};

export default article;
