import type { Article } from "../types";

const article: Article = {
  slug: "rental-car-tracking-setup-guide",
  title: "Setting up GPS tracking for a rental car fleet",
  description:
    "A setup guide for self-drive and chauffeur rental operators: choosing devices, geofences and speed alerts, linking rentals to bookings, handover checks and customer consent.",
  category: "Fleet management",
  published: "2026-12-22",
  readMinutes: 7,
  keywords: [
    "rental car gps tracking",
    "self drive car tracking",
    "gps tracker for rental cars",
    "car rental fleet tracking setup",
    "rental car geofence alert",
    "chauffeur car live tracking link",
  ],
  intro:
    "To set up tracking for a rental fleet, fit a hidden wired tracker with a power-cut alert in the cars you own, set a speed limit and a boundary geofence that match your rental terms, and tie every rental to a booking so each alert and each kilometre belongs to a known customer. Add a check at handover and return, share a live trip link where it helps the guest, and tell every customer in writing that the car is tracked.",
  sections: [
    {
      heading: "Choosing the device: wired or OBD",
      body: [
        "A rental car spends its working life with people you do not know well. The device has to keep reporting when the person holding the keys would prefer it did not.",
        "For cars you own, a wired tracker is the usual choice. A technician connects it to the car's power and hides it behind the trim. It cannot be pulled out in a moment, and most models carry a small backup battery so they can send a power-cut alert when someone disconnects them.",
        "An OBD tracker plugs into the diagnostic port with no wiring. It suits leased cars, cars attached from a partner and cars under a warranty you do not want to disturb. The port is easy to find, so the device is easy to remove. You get an unplug alert, but tracking stops. Confirm that the port on your exact models supports the device before ordering.",
        "Whichever you choose, ask the supplier how the device reports tampering, and test it. Disconnect the device once in your own yard and see how fast the alert reaches your phone.",
      ],
      table: {
        head: ["Point", "Wired tracker", "OBD tracker"],
        rows: [
          ["Fitting", "By a technician, hidden in the car", "Plugged into the diagnostic port by anyone"],
          ["Removal by a customer", "Difficult without tools", "Easy once the port is found"],
          ["Tamper signal", "Power-cut alert, sent on backup battery where fitted", "Unplug alert, then tracking stops"],
          ["Moving to another car", "Needs a technician visit", "Takes a minute"],
          ["Suits", "Owned cars in daily rental use", "Leased, attached or warranty-sensitive cars"],
        ],
      },
    },
    {
      heading: "Geofences and speed alerts that match your terms",
      body: [
        "Alerts are useful only when they reflect something the customer agreed to. Start from your rental agreement and turn its limits into settings.",
        "If the agreement limits where the car may go, draw that area as a geofence: the city, the state or a custom zone. You are alerted when the car leaves it. A geofence does not stop the car. It tells you early enough to call the customer the same day.",
        "Set a speed limit and receive an overspeed alert with the time and place. Choose a limit that marks clearly unsafe driving, not one that triggers on every highway stretch. Add a geofence around your own yard as well, so each departure and return is recorded with its time.",
        "Decide who receives the alerts and what they do. An alert that reaches the owner's phone at night with no agreed next step is only a worry. Write down the response for each type: who calls the customer, after how long, and what is noted on the booking.",
      ],
    },
    {
      heading: "Tying each rental to a booking",
      body: [
        "A position on a map tells you where a car is. It does not tell you who has it. The link between tracking and bookings is what makes the data usable.",
        "Enter every rental as a booking with the customer, the vehicle and the start and end dates, including walk-in hires. For chauffeur-driven work, assign the driver to the booking too. Then every overspeed event, boundary exit and kilometre during those dates belongs to a named customer or driver.",
        "This also keeps the desk honest with itself. A calendar of bookings by vehicle shows a car still out when the next customer is due, before that customer arrives. And when a challan or a damage question comes up weeks later, the record of who had the car on that date is already there.",
      ],
    },
    {
      heading: "Handover and return checks",
      body: [
        "Tracking supports the handover routine. It does not replace it. A few minutes at each end of the rental prevent most disputes.",
        "At return, the route history for the rental dates lets you confirm the distance and the places visited against the terms. Raise any issue while the customer is still at the counter, with the record open.",
      ],
      list: [
        "At handover, confirm the device is reporting and the car shows at your location with a current update time.",
        "Note the odometer and fuel level on the booking, and photograph the car with the customer present.",
        "Check that the speed limit and boundary for this rental are the ones in the agreement.",
        "Remind the customer that the car is tracked and which limits apply.",
        "At return, note the odometer and fuel again and compare the distance with the tracked figure.",
        "Review overspeed and boundary events for the rental before closing the booking.",
        "Close the booking so the calendar frees the car for its next hire.",
      ],
    },
    {
      heading: "Sharing a live trip link",
      body: [
        "For chauffeur-driven bookings, the customer's most common question is where the car is. A live trip link answers it without a call to the desk or to the driver.",
        "Share the link for the trip with the person who booked, or with a family member or travel agent who wants to follow the journey. It is useful for airport pickups and for outstation tours where relatives want to know the car has reached.",
        "Keep the sharing narrow. A link should cover that one trip and nothing else about your fleet. Send it only to people the customer has named, and make sure it stops working when the trip is over.",
      ],
    },
    {
      heading: "What to tell the customer about tracking",
      body: [
        "Be open about it. Tell every customer, before they take the car, that it carries a GPS tracker. Hidden tracking discovered later damages your name far more than a clear statement at the counter.",
        "Put it in the rental agreement in plain words. State that the vehicle is tracked, what is recorded, such as location, speed and distance, and why: recovery of the vehicle, safety and checking the rental terms. State the speed limit and the permitted area, and what follows if they are crossed. Ask the customer to sign or accept it.",
        "Treat the data with care. Limit who on your staff can see a customer's trips, use the data only for the purposes you stated, and do not share it with outsiders without a proper reason. Rules on location data and consent can change, so have the wording of your agreement reviewed by a legal adviser.",
        "Ashwa supports this setup with wired and OBD devices, speed and boundary alerts, a bookings calendar, driver assignment and a shareable trip link for a rental. The transparency with customers is the operator's part, and no software does it for you.",
      ],
    },
  ],
  faqs: [
    {
      q: "Which GPS tracker is best for self-drive rental cars?",
      a: "For cars you own, a hidden wired tracker with a power-cut alert is the usual choice, because it is hard to remove. An OBD tracker is quicker to fit and move, which suits leased or attached cars, but a customer can unplug it.",
    },
    {
      q: "Can a tracker stop a rental car from leaving the city or state?",
      a: "A geofence does not stop the car. It alerts you when the car leaves the area you drew. What you do next, such as calling the customer or applying a charge, should follow your rental agreement.",
    },
    {
      q: "Do I have to tell customers that the rental car is tracked?",
      a: "You should, and in writing. State it in the rental agreement along with what is recorded and why, and have the customer accept it. For the exact legal requirement in your case, take advice from a legal adviser.",
    },
    {
      q: "What should I do if the tracker goes offline during a rental?",
      a: "Check the time of the last update and the last known position, and whether a power-cut or unplug alert came first. A car in a basement or a poor network area may simply be out of coverage. If an alert came first, call the customer straight away.",
    },
    {
      q: "Can my customer follow the car they have booked?",
      a: "Yes, where your system offers a shareable live trip link. It is most useful for chauffeur-driven bookings, so the guest can see the car arriving. The link should show that one trip only.",
    },
  ],
  related: [
    "solutions/rental-fleet-management",
    "products/rental-management",
    "products/geofencing",
    "industries/car-rentals",
  ],
};

export default article;
