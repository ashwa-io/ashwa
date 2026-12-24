import type { Faq, TitledText } from "./types";

/** A free browser tool: the form and PDF live in src/components/tools/defs, the words around it here. */
export interface Tool {
  slug: string;
  name: string;
  /** Who it is for, shown on the card. */
  kicker: string;
  blurb: string;
  seo: { title: string; description: string };
  h1: string;
  lede: string;
  about: { title: string; paras: string[] };
  /** What the document should carry. */
  parts: TitledText[];
  steps: string[];
  faqs: Faq[];
  /** A calculator, not a document: listed apart, with its own section headings. */
  calc?: { partsTitle: string; stepsTitle: string };
  /** The Ashwa module that does this job without paper. */
  product: { href: string; label: string; body: string };
}

const PRIVATE: Faq = {
  q: "Is my data saved or sent anywhere?",
  a: "No. The tool runs entirely in your browser. What you type is kept in your browser's own storage so a refresh does not lose it, and it is never uploaded to Ashwa or anyone else. Press Clear to wipe it.",
};
const CALC_PRIVATE: Faq = {
  q: "Is what I type saved or sent anywhere?",
  a: "No. The sums are done in your browser. Nothing you type is stored or sent to Ashwa or anyone else, and it is gone when you close the page.",
};
const FREE = (thing: string): Faq => ({
  q: `Is this ${thing} maker really free?`,
  a: "Yes. There is no sign-up, no watermark and no limit on how many you make. Add your own logo and colour, then download the PDF.",
});
const PDF: Faq = {
  q: "How do I get the PDF?",
  a: "Press Download PDF. Your browser's print window opens: choose \"Save as PDF\" as the printer and save. On a phone, pick \"Save as PDF\" from the same print screen. You can also print it directly on A4 paper.",
};

export const TOOLS: Tool[] = [
  {
    slug: "bilty-format",
    name: "Bilty / Lorry Receipt maker",
    kicker: "Transporters",
    blurb: "Fill in consignor, consignee, goods and freight. Get a clean LR as a PDF.",
    seo: {
      title: "Bilty Format: Free Lorry Receipt (LR) Maker, PDF",
      description:
        "Make a transport bilty online for free. Fill in consignor, consignee, goods, vehicle and freight, add your logo and download the lorry receipt (LR) as a PDF.",
    },
    h1: "Bilty format: make a lorry receipt online, free",
    lede: "Type the consignment details once and download a print-ready LR. No Word file to fix, no Excel sheet to align, no sign-up.",
    about: {
      title: "What a bilty is, and why the format matters",
      paras: [
        "A bilty, also called a lorry receipt (LR) or consignment note, is the document a transporter issues when it takes charge of goods. It says who sent the goods, who will receive them, what was loaded, on which vehicle, and what freight is due and from whom.",
        "It does three jobs at once. It is the sender's proof that the goods were handed over, the driver's authority to carry them, and the receiver's claim to take delivery. Under GST, issuing a consignment note is also what marks a transporter as a goods transport agency, so the note should be numbered, dated and complete.",
        "Most transporters still keep a Word or Excel bilty format and retype it for every load. This tool keeps the layout fixed and lets you change only what changes: the parties, the goods and the freight.",
      ],
    },
    parts: [
      { title: "LR number and date", body: "A running serial number and the date of loading. Every other paper for the load refers back to this number." },
      { title: "Consignor and consignee", body: "Name, address and GSTIN of the sender and the receiver, as they appear on the tax invoice." },
      { title: "Route and vehicle", body: "Loading point, destination, vehicle registration number, and the driver's name and phone." },
      { title: "Goods", body: "Description, number of packages, type of packing, actual weight and the weight charged." },
      { title: "Freight and who pays", body: "Freight, loading and other charges, any advance, and whether the load is Paid, To Pay or To Be Billed." },
      { title: "E-way bill and invoice", body: "The e-way bill number and the party's invoice number and value, so the load can be checked on the road." },
    ],
    steps: [
      "Enter your transport company's name, address and GSTIN once. They stay in your browser for the next bilty.",
      "Fill in the consignor, consignee, vehicle, goods and freight. The receipt on the right updates as you type.",
      "Pick the copy (consignor, consignee, driver or office) and press Download PDF. Repeat for each copy you need.",
    ],
    faqs: [
      {
        q: "Is a bilty the same as a lorry receipt or consignment note?",
        a: "Yes. Bilty, LR, lorry receipt and consignment note are names for the same document issued by a road transporter when it accepts goods for carriage.",
      },
      {
        q: "Is a bilty different from an e-way bill?",
        a: "Yes. The bilty is issued by the transporter. The e-way bill is generated on the government's e-way bill portal for goods above the notified value, usually by the supplier or the transporter. A truck normally carries both, along with the tax invoice. Check the current threshold for your state on the portal.",
      },
      {
        q: "How many copies of a bilty are made?",
        a: "Commonly three or four: one each for the consignor, the consignee and the driver, and often an office copy for the transporter. This tool lets you label and download each copy.",
      },
      {
        q: "What do Paid, To Pay and To Be Billed mean?",
        a: "Paid means the sender has paid the freight at loading. To Pay means the receiver pays at delivery. To Be Billed means the transporter will raise a freight bill later, usually to a regular customer on credit.",
      },
      FREE("bilty"),
      PRIVATE,
    ],
    product: {
      href: "/products/trip-management",
      label: "Trip management",
      body: "Once a load is on the road, Ashwa tracks the truck, the route and the delivery time against the trip, so the LR is not the only record you have.",
    },
  },
  {
    slug: "transport-bill-format",
    name: "Transport bill maker",
    kicker: "Transporters and fleet owners",
    blurb: "A freight invoice with LR-wise lines, GST note, bank details and a paid stamp.",
    seo: {
      title: "Transport Bill Format: Free Freight Invoice Maker",
      description:
        "Create a transport bill online for free. Add LR-wise trips, detention and other charges, GST details and bank account, mark it paid and download the PDF.",
    },
    h1: "Transport bill format: make a freight invoice online",
    lede: "List the trips, add the extra charges, and send a bill that looks like it came from an accounts department. Mark it paid when the money lands.",
    about: {
      title: "What goes into a transport bill",
      paras: [
        "A transport bill, or freight invoice, is what a transporter sends a customer to collect payment for goods carried. Where the bilty travels with each load, the bill usually comes afterwards and can cover many loads at once.",
        "A good one lets the customer's accounts team match every line to a lorry receipt without phoning you: LR number, date, vehicle, route and amount, then the extras such as detention or loading, and a clear total.",
        "GST on road freight depends on who you are and who you bill. Many transporters bill without charging GST because the recipient pays it under reverse charge; others charge it themselves. The tool supports both and a no-GST bill. Ask your accountant which applies to you.",
      ],
    },
    parts: [
      { title: "Bill number and date", body: "A serial number for your own books, the bill date and, if you give credit, the due date." },
      { title: "Billed to", body: "The customer's legal name, address, GSTIN and state." },
      { title: "Trip lines", body: "One line per lorry receipt: LR number, date, vehicle number, route, weight or basis, and freight." },
      { title: "Other charges", body: "Detention or halting, loading and unloading, and anything else agreed with the customer." },
      { title: "GST note", body: "Either the GST you charge, or a line stating that GST is payable by the recipient under reverse charge." },
      { title: "Bank details", body: "Account name, number, IFSC and UPI ID, so the customer can pay without asking." },
    ],
    steps: [
      "Enter your business details and the customer you are billing.",
      "Add one line for each LR, then any detention, loading or other charges. Totals and the amount in words are worked out for you.",
      "Choose the GST treatment, add bank details and download. When the customer pays, switch on Mark as paid and download the stamped copy.",
    ],
    faqs: [
      {
        q: "What is the difference between a bilty and a transport bill?",
        a: "A bilty is a receipt for goods taken for carriage and travels with the load. A transport bill is the transporter's demand for payment and is sent to whoever owes the freight. One bill can list many bilties.",
      },
      {
        q: "Can I make a transport bill without GST?",
        a: "The tool lets you. Whether you should depends on your registration and on who pays GST for the service. Choose \"No GST\" or \"GST payable by recipient (reverse charge)\" as your accountant advises.",
      },
      {
        q: "Which SAC code is used for goods transport by road?",
        a: "Road transport of goods falls under SAC heading 9965. Confirm the exact code for your service with your accountant before putting it on a tax invoice.",
      },
      FREE("transport bill"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/trip-management",
      label: "Trip management",
      body: "Ashwa records each trip's distance, stops and delivery time automatically, which is the proof customers ask for when they question a bill.",
    },
  },
  {
    slug: "trip-sheet-format",
    name: "Trip sheet / duty slip maker",
    kicker: "Taxi and cab operators",
    blurb: "Opening and closing km, hours, extras and the final fare on one duty slip.",
    seo: {
      title: "Trip Sheet Format for Taxi: Free Duty Slip Maker",
      description:
        "Make a taxi trip sheet or driver duty slip online for free. Enter opening and closing km, time, toll, parking and driver allowance, and download the PDF.",
    },
    h1: "Trip sheet format for taxi: make a duty slip online",
    lede: "Enter the km and time readings and the package. Extra km, extra hours and the total are calculated for you, ready for the guest to sign.",
    about: {
      title: "What a trip sheet records",
      paras: [
        "A trip sheet, also called a duty slip, is the record a taxi or cab operator keeps for each duty: who travelled, in which car, with which driver, from when to when, and how many kilometres. It is what the bill is worked out from.",
        "Corporate clients and travel agents usually pay only against a duty slip signed by the guest. For the operator it settles arguments about extra kilometres and waiting time, and it is the driver's proof of hours worked.",
        "Many operators count kilometres and time from garage to garage. Whatever your rule, the readings on the slip should be the ones on the odometer and the clock.",
      ],
    },
    parts: [
      { title: "Duty details", body: "Slip number, date, vehicle number and type, driver's name and phone." },
      { title: "Guest and booking", body: "Guest name, the company or agent who booked, pickup point, drop point and the type of duty." },
      { title: "Readings", body: "Opening and closing kilometres, start and end date and time. Total km and hours follow from these." },
      { title: "Package and extras", body: "The hire package (for example 8 hours and 80 km), the rate for extra km and extra hours." },
      { title: "Out-of-pocket charges", body: "Toll, parking, state permit or tax, driver allowance and night halt." },
      { title: "Signatures", body: "Guest and driver sign the slip at the end of the duty." },
    ],
    steps: [
      "Enter your travel business details, the car and the driver.",
      "Add the guest, the readings and your package. Extra km and hours are calculated from the readings.",
      "Add toll, parking and allowances, then download the PDF or print it for the guest to sign.",
    ],
    faqs: [
      {
        q: "Is a trip sheet the same as a duty slip?",
        a: "In the taxi trade, yes. Both mean the per-duty record of km, time and charges signed by the passenger. Some states also use \"trip sheet\" for the record a permit holder must keep; check your permit conditions for what that record must contain.",
      },
      {
        q: "How are extra km and extra hours calculated?",
        a: "Total km is closing minus opening reading; total hours is end time minus start time. Whatever exceeds the km and hours in your package is charged at your extra rates. The tool does this arithmetic for you.",
      },
      {
        q: "Can I use it for outstation trips over several days?",
        a: "Yes. Enter the start and end dates and the readings for the whole trip, and add driver allowance and night halt charges as separate amounts.",
      },
      FREE("trip sheet"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/trip-history",
      label: "Trip history",
      body: "With a tracker in the car, Ashwa keeps the km, route and timings of every duty automatically, so the slip can be checked against what actually happened.",
    },
  },
  {
    slug: "vehicle-rental-agreement-format",
    name: "Vehicle rental agreement maker",
    kicker: "Car and bike rentals",
    blurb: "Owner, renter, vehicle, rent, deposit and the usual terms, laid out to sign.",
    seo: {
      title: "Vehicle Rental Agreement Format: Free PDF Maker",
      description:
        "Create a car or vehicle rental agreement online for free. Fill in owner, renter, vehicle, rent, deposit, km limit and fuel terms, and download a PDF to sign.",
    },
    h1: "Vehicle rental agreement format: make one online",
    lede: "Fill in who is renting what, for how long and for how much. The agreement is written out in plain clauses, with space for both signatures.",
    about: {
      title: "Why put a rental in writing",
      paras: [
        "A rental agreement records what the owner and the renter agreed before the keys changed hands: the vehicle, the period, the rent, the deposit, and who pays for fuel, fines and damage. When something goes wrong, it is the paper both sides go back to.",
        "For a rental business, the handover details matter as much as the money. The odometer reading, fuel level and existing damage noted at the start are what a damage or extra-km claim is measured against at the end.",
        "This is a general template, not legal advice. Stamp duty, notarisation and the permits needed to rent vehicles commercially differ from state to state. Have a lawyer check the agreement you intend to rely on.",
      ],
    },
    parts: [
      { title: "The parties", body: "Full name, address and phone of the owner and the renter, with the renter's driving licence number and ID proof." },
      { title: "The vehicle", body: "Make and model, registration number, colour, fuel type, and the odometer and fuel level at handover." },
      { title: "Period", body: "The date and time the rental starts and the date and time the vehicle is due back." },
      { title: "Money", body: "Rent and how it is charged, the security deposit, the km allowed, and the charges for extra km and late return." },
      { title: "Use and responsibility", body: "Who may drive, where the vehicle may go, and who bears fuel, tolls, traffic fines and damage." },
      { title: "Signatures", body: "Owner, renter and two witnesses, with the place and date." },
    ],
    steps: [
      "Enter the owner's and renter's details exactly as on their ID.",
      "Add the vehicle, the handover readings, the period, rent, deposit and limits.",
      "Download the PDF, print two copies and have both parties sign each page.",
    ],
    faqs: [
      {
        q: "Is this rental agreement legally valid?",
        a: "An agreement signed by both parties is evidence of what they agreed. Whether it needs stamp paper or notarisation, and how much weight it carries, depends on your state's rules and the amount involved. Treat this as a starting template and get legal advice for anything important.",
      },
      {
        q: "Can I use it for a bike, a tempo or a commercial vehicle?",
        a: "Yes. The vehicle section takes any make, model and registration number. Add any extra conditions in the special terms box.",
      },
      {
        q: "What should I check when the vehicle is handed over?",
        a: "Note the odometer reading and fuel level, photograph existing scratches and dents, check the documents in the vehicle, and keep a copy of the renter's licence and ID.",
      },
      FREE("rental agreement"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/rental-management",
      label: "Rental management",
      body: "Ashwa keeps bookings, handover readings, km used and the vehicle's live location in one place, so a rental does not depend on a paper file.",
    },
  },
  {
    slug: "driver-salary-slip-format",
    name: "Driver salary slip maker",
    kicker: "Fleet owners and employers",
    blurb: "Basic pay, trip allowance, overtime, advances and net pay on a signed slip.",
    seo: {
      title: "Driver Salary Slip Format: Free PDF Maker",
      description:
        "Make a driver salary slip online for free. Enter basic pay, trip allowance, overtime, advances and deductions, get net pay in words and download the PDF.",
    },
    h1: "Driver salary slip format: make a pay slip online",
    lede: "List what the driver earned and what was deducted. Net pay is totalled and written in words, on a slip you can hand over or send on WhatsApp.",
    about: {
      title: "What a driver's salary slip should show",
      paras: [
        "A salary slip is the employer's written statement of what a driver was paid for the month and how the figure was reached. Drivers need it for bank loans, rental agreements and visa papers; employers need it to show that advances and deductions were agreed and recorded.",
        "Driver pay is rarely one number. There is a basic salary, then trip allowance or bhatta, overtime, night halt and incentives, and on the other side advances, fines and statutory deductions. Showing each line avoids the month-end argument.",
        "This slip is a record of payment. It does not work out provident fund, ESI or tax for you; enter those amounts as your accountant calculates them.",
      ],
    },
    parts: [
      { title: "Employer and driver", body: "Business name and address, the driver's name, employee number, designation and licence number." },
      { title: "Pay period", body: "The month the slip covers, days worked, trips completed and the date of payment." },
      { title: "Earnings", body: "Basic salary, trip allowance or bhatta, overtime, incentives and any other payment." },
      { title: "Deductions", body: "Advances recovered, fines or challans, and statutory deductions such as PF and ESI where they apply." },
      { title: "Net pay", body: "Earnings minus deductions, in figures and in words, with the mode of payment." },
      { title: "Signatures", body: "The employer's signature and the driver's acknowledgement of receipt." },
    ],
    steps: [
      "Enter your business details and the driver's details.",
      "Add each earning and each deduction on its own line. Net pay updates as you type.",
      "Switch on Mark as paid once the salary is paid, then download the PDF.",
    ],
    faqs: [
      {
        q: "Can I give a salary slip to a driver paid in cash?",
        a: "Yes. Choose Cash as the payment mode and have the driver sign the slip to acknowledge receipt. Keep a signed copy for your records.",
      },
      {
        q: "What is bhatta or trip allowance?",
        a: "It is the daily or per-trip amount paid to a driver for food and expenses on the road, on top of the basic salary. Show it as its own earning line so it is not confused with salary.",
      },
      {
        q: "Does the tool calculate PF, ESI or TDS?",
        a: "No. Rates and applicability depend on your business. Enter the amounts your accountant gives you as deduction lines.",
      },
      FREE("salary slip"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/driver-management",
      label: "Driver management",
      body: "Ashwa keeps each driver's trips, hours and driving record, which is the basis for trip allowance, overtime and incentives.",
    },
  },
  {
    slug: "vehicle-log-book-format",
    name: "Vehicle log book maker",
    kicker: "Any fleet",
    blurb: "A printable log book page: date, from, to, km, purpose, fuel and signature.",
    seo: {
      title: "Daily Vehicle Log Book Format: Free Printable PDF",
      description:
        "Print a vehicle log book page for free. Add your company, vehicle and driver, type the trips or leave blank rows to fill by hand, and download the PDF.",
    },
    h1: "Vehicle log book format: print a log sheet online",
    lede: "One sheet per vehicle per month. Type the entries in, or print blank rows and fill them by hand in the cab.",
    about: {
      title: "What a vehicle log book is for",
      paras: [
        "A vehicle log book records every journey a vehicle makes: date, from, to, opening and closing kilometres, purpose and fuel filled. Companies keep it to separate business use from private use, to check fuel against distance, and to know who had the vehicle when.",
        "It only works if the readings join up. The closing kilometres of one trip should be the opening kilometres of the next; a gap means a trip nobody wrote down. That is the first thing to look for when you read a log book.",
        "On paper it depends on the driver filling it in and someone else reading it. Print a month's sheet for each vehicle and collect them at month end.",
      ],
    },
    parts: [
      { title: "Vehicle and driver", body: "Registration number, vehicle type, the regular driver and the month the sheet covers." },
      { title: "Date, from and to", body: "When the trip happened and the two ends of it." },
      { title: "Opening and closing km", body: "Odometer readings at the start and end. The distance is the difference." },
      { title: "Purpose", body: "Why the trip was made: site visit, delivery, client meeting, staff pickup." },
      { title: "Fuel filled", body: "Litres filled on that day, so fuel can be compared with distance run." },
      { title: "Signatures", body: "The driver signs each line; a supervisor signs the sheet after checking it." },
    ],
    steps: [
      "Enter your company, the vehicle and the month.",
      "Type the trips you already know, or set how many blank rows to print for handwriting.",
      "Download the PDF and print one sheet for each vehicle.",
    ],
    faqs: [
      {
        q: "How many rows fit on one page?",
        a: "Roughly 20 rows fit on the first A4 page. Set more and the rows continue on a second page.",
      },
      {
        q: "Should I keep a log book for a personal car used for work?",
        a: "If you claim running costs from an employer or in your accounts, a log of business trips is the usual supporting record. Ask your accountant what they need from it.",
      },
      {
        q: "Is a log book the same as a trip sheet?",
        a: "Not quite. A log book is a running record of every journey a vehicle makes. A trip sheet or duty slip is the record of one hired duty, used for billing a customer.",
      },
      FREE("log book"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/trip-history",
      label: "Trip history",
      body: "With a tracker fitted, Ashwa logs every trip, its route and its distance on its own, so the log book cannot have gaps.",
    },
  },
  {
    slug: "vehicle-inspection-checklist",
    name: "Vehicle inspection checklist",
    kicker: "Drivers and supervisors",
    blurb: "A one-page daily walk-round check: tyres, lights, fluids, safety kit, documents.",
    seo: {
      title: "Vehicle Inspection Checklist: Free Daily Format, Printable PDF",
      description:
        "Free vehicle inspection checklist for the daily walk-round. Tick lights, tyres, brakes, fluids, safety kit and papers, add your own checks, then print or save as PDF.",
    },
    h1: "Daily vehicle inspection checklist, ready to print",
    lede: "The walk-round check a driver does before the first trip, on one page. Add your company, the vehicle and any checks of your own.",
    about: {
      title: "Why a daily check is worth five minutes",
      paras: [
        "A daily inspection is the walk-round a driver does before starting: tyres, lights, brakes, fluids, mirrors, safety kit and documents. It catches the soft tyre and the dead brake light in the yard instead of on the highway.",
        "Writing it down matters as much as doing it. A ticked and signed sheet shows the vehicle was checked that morning, tells the workshop what to look at, and makes it obvious when a defect has been reported three days running and not fixed.",
        "This checklist covers the common items for cars, vans, buses and trucks. Add checks for your own equipment in the extra items box.",
      ],
    },
    parts: [
      { title: "Exterior and lights", body: "New damage, headlights, brake and tail lights, indicators, mirrors, windscreen, wipers and number plates." },
      { title: "Tyres and wheels", body: "Pressure, tread, sidewalls, wheel nuts, and the spare wheel with its jack and spanner." },
      { title: "Under the bonnet", body: "Engine oil, coolant, brake fluid, battery terminals and any leak under the vehicle." },
      { title: "Cabin and controls", body: "Brakes, steering, horn, seat belts, warning lights and fuel level." },
      { title: "Safety and documents", body: "Fire extinguisher, first-aid box, warning triangle, and the vehicle's papers and the driver's licence." },
      { title: "Defects and sign-off", body: "Space to write what was found and what was done, signed by the driver and a supervisor." },
    ],
    steps: [
      "Enter your company, the vehicle and the driver.",
      "Add any extra checks, one per line, for equipment specific to your vehicles.",
      "Download the PDF and print a pad of them for each vehicle.",
    ],
    faqs: [
      {
        q: "How often should a vehicle inspection be done?",
        a: "A basic walk-round check is normally done by the driver before the first trip of each day, with a fuller inspection at each service. Follow the schedule in the manufacturer's manual and any rules that apply to your type of operation.",
      },
      {
        q: "Can I change the checklist items?",
        a: "The standard items stay, and you can add your own in the extra items box, such as a tail lift, a reefer unit, or the attendant's roster and speed governor seal on a school bus.",
      },
      {
        q: "What should happen when something is marked Not OK?",
        a: "The driver writes the defect on the sheet and tells the supervisor before leaving. A fault that affects brakes, steering, tyres or lights should be fixed before the vehicle goes out.",
      },
      FREE("checklist"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/maintenance",
      label: "Maintenance",
      body: "Ashwa keeps each vehicle's service history and reminds you when a service or a document renewal is due, so checks do not rely on memory.",
    },
  },
  {
    slug: "school-bus-fee-receipt",
    name: "School bus fee receipt maker",
    kicker: "Schools and bus contractors",
    blurb: "A stamped transport fee receipt with student, route, stop, period and amount.",
    seo: {
      title: "School Bus Fee Receipt Format: Free PDF Maker",
      description:
        "Make a school bus fee receipt online for free. Add student, class, route, stop, fee period and amount, stamp it paid and download the PDF for parents.",
    },
    h1: "School bus fee receipt format: make one online",
    lede: "Give parents a proper receipt for transport fees, with the route, the stop and the months covered, stamped paid.",
    about: {
      title: "A receipt parents can keep",
      paras: [
        "A transport fee receipt confirms that a parent has paid the school bus fee for a stated period. It should name the student, the route and stop, the months covered, the amount and how it was paid, so that neither side has to remember.",
        "Most disputes at the transport desk are about which months a payment covered. Writing the period on the receipt, and keeping a copy, settles them.",
        "Bus contractors who collect fees directly can use the same receipt with their own name at the top.",
      ],
    },
    parts: [
      { title: "School and session", body: "School or contractor name, address, phone and the academic session." },
      { title: "Student", body: "Name, class and section, admission number and the parent's name." },
      { title: "Route and stop", body: "The bus route and the stop where the child boards, which decide the fee." },
      { title: "Period and amount", body: "The months paid for, each fee line, any late fee, and the total in words." },
      { title: "Payment", body: "Cash, UPI, cheque or bank transfer, with the reference number and the date." },
      { title: "Paid stamp and signature", body: "A paid stamp with the date, and the cashier's signature." },
    ],
    steps: [
      "Enter the school's details once. They stay in your browser for the next receipt.",
      "Fill in the student, route, stop, period and fee lines.",
      "Download the PDF. Switch the stamp off if you want a fee demand note instead of a receipt.",
    ],
    faqs: [
      {
        q: "Can I use it for monthly, quarterly or yearly fees?",
        a: "Yes. Write the period the payment covers, for example \"April to June 2026\", and add a line for each fee head.",
      },
      {
        q: "Can a bus contractor use this instead of the school?",
        a: "Yes. Put the contractor's name and address at the top, and add the school's name to the class line.",
      },
      {
        q: "Can I send the receipt on WhatsApp?",
        a: "Yes. Download the PDF and share the file like any other document.",
      },
      FREE("fee receipt"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/school-transport",
      label: "School transport",
      body: "Ashwa gives the school live bus tracking, stop-wise rosters and a parent app that shows where the bus is, so the transport desk answers fewer calls.",
    },
  },
  {
    slug: "school-bus-fee-structure",
    name: "School bus fee structure maker",
    kicker: "Schools",
    blurb: "A route-wise or distance-wise transport fee sheet with monthly, quarterly and yearly fees.",
    seo: {
      title: "School Bus Fee Structure Format: Free PDF Maker",
      description:
        "Create a school bus fee structure online for free. List routes or distance slabs with monthly fees; quarterly and yearly fees are calculated. Download the PDF.",
    },
    h1: "School bus fee structure format: make a fee sheet",
    lede: "List your routes or distance slabs and the monthly fee. Quarterly and yearly amounts are worked out, on a sheet you can print or send to parents.",
    about: {
      title: "One sheet that answers the fee question",
      paras: [
        "A transport fee structure is the list of what a school charges for the bus, usually by route, zone or distance slab. Publishing it at the start of the session answers most fee questions before they are asked.",
        "A clear sheet names the areas each zone covers, so a parent can find their own stop, and shows the fee for each way of paying: monthly, quarterly and for the year.",
        "Rules on school fees, including transport fees, differ between states and boards. This tool only lays out the sheet; set your fees according to the rules that apply to your school.",
      ],
    },
    parts: [
      { title: "School and session", body: "School name and address, the academic session and the date the fees take effect." },
      { title: "Route or zone", body: "How you group stops: by bus route, by zone or by distance from the school." },
      { title: "Areas and stops", body: "The localities or stops in each zone, so parents can find theirs." },
      { title: "Monthly fee", body: "The fee per month for each zone. Quarterly and yearly fees follow from it." },
      { title: "Months charged", body: "How many months of the year transport is billed, if vacation months are not charged." },
      { title: "Notes for parents", body: "Due dates, late fee, and how to ask for a change of stop." },
    ],
    steps: [
      "Enter the school, the session and the date the fees apply from.",
      "Add each route or zone with its areas and monthly fee.",
      "Add notes for parents, then download the PDF to print or share.",
    ],
    faqs: [
      {
        q: "How should a school set bus fees?",
        a: "Most schools charge by distance slab or by route, based on the cost of running each bus and the number of children on it. Check your state's fee regulation rules and your board's guidelines before fixing or revising fees.",
      },
      {
        q: "How is the yearly fee calculated?",
        a: "It is the monthly fee multiplied by the number of months you charge for, which you set. Quarterly is three months' fee.",
      },
      {
        q: "Can I list individual stops instead of zones?",
        a: "Yes. Use one line per stop or per route; the first column takes any name.",
      },
      FREE("fee structure"),
      PDF,
      PRIVATE,
    ],
    product: {
      href: "/products/school-transport",
      label: "School transport",
      body: "Ashwa plans routes and stops, tracks every bus live and tells parents when the bus is near, on top of the fee sheet you publish.",
    },
  },
  {
    slug: "fuel-mileage-calculator",
    name: "Fuel mileage calculator",
    kicker: "Fleet owners and drivers",
    blurb: "Work out km per litre and fuel cost per km from two full-tank fills.",
    seo: {
      title: "Fuel Mileage Calculator: Km per Litre and Cost per Km",
      description:
        "Free mileage calculator for cars, trucks and buses. Enter two odometer readings and the fuel filled to get km per litre, fuel cost per km and total fuel cost.",
    },
    h1: "Fuel mileage calculator: km per litre and cost per km",
    lede: "Fill the tank, drive, fill it again. Enter the two odometer readings and the second fill, and get the vehicle's real mileage.",
    calc: { partsTitle: "What each number means", stepsTitle: "How to measure mileage properly" },
    about: {
      title: "Why the full-tank method is the one to trust",
      paras: [
        "Mileage is distance divided by fuel used. The hard part is knowing how much fuel was really used, because a fuel gauge is not accurate enough to tell you.",
        "The full-tank method solves that. Fill the tank to the brim and note the odometer. Drive as usual. Fill to the brim again at the same pump if you can. The litres that went in at the second fill are what the vehicle burned over that distance.",
        "One stretch can mislead: a loaded trip, hills or city traffic all change the figure. Repeat it over three or four fills and compare vehicles on the same kind of work.",
      ],
    },
    parts: [
      { title: "Odometer at the first fill", body: "The reading when you filled the tank to full the first time. This is the starting point." },
      { title: "Odometer at the next fill", body: "The reading when you next filled to full. The difference is the distance covered." },
      { title: "Fuel filled at the second fill", body: "The litres that went in the second time. This is the fuel used over that distance, as long as both fills were to full." },
      { title: "Fuel price", body: "Optional. Enter the price you paid per litre to see fuel cost per km and for the whole stretch." },
      { title: "Km per litre", body: "Distance covered divided by fuel used. Higher is better." },
      { title: "Fuel cost per km", body: "What each kilometre costs in fuel. This is the figure to use when you quote a trip." },
    ],
    steps: [
      "Fill the tank to full and write down the odometer reading.",
      "Drive normally, then fill to full again and note the odometer and the litres filled.",
      "Enter the three numbers here. Repeat over a few fills for a figure you can rely on.",
    ],
    faqs: [
      {
        q: "How do I calculate mileage by hand?",
        a: "Subtract the first odometer reading from the second to get the distance. Divide that distance by the litres filled at the second full-tank fill. The answer is km per litre.",
      },
      {
        q: "Why is my mileage lower than the manufacturer's figure?",
        a: "Published figures come from a standard test. Load, speed, traffic, tyre pressure, idling, air conditioning and driving style all lower the figure on real roads.",
      },
      {
        q: "A vehicle's mileage dropped suddenly. What should I check?",
        a: "Check tyre pressure, a dragging brake, the air filter and whether a service is overdue. Then check the fuel entries: a fill that is larger than the tank, or fuel bought far from the route, deserves a question.",
      },
      {
        q: "Does this work for diesel trucks and CNG vehicles?",
        a: "Yes for any fuel sold by the litre. For CNG sold by the kilogram, enter kilograms in place of litres and read the answer as km per kg.",
      },
      CALC_PRIVATE,
    ],
    product: {
      href: "/products/maintenance",
      label: "Maintenance",
      body: "Ashwa stores each fuel fill with its quantity, cost and odometer against the vehicle, and sets fuel entries beside the distance the tracker recorded.",
    },
  },
  {
    slug: "trip-cost-calculator",
    name: "Trip cost calculator",
    kicker: "Transporters and taxi operators",
    blurb: "Fuel, tolls, driver allowance and other costs for a trip, with cost per km.",
    seo: {
      title: "Trip Cost Calculator for Trucks and Taxis: Cost per Km",
      description:
        "Free trip cost calculator. Enter distance, mileage, fuel price, tolls, driver allowance and other costs to get total trip cost, cost per km and what is left.",
    },
    h1: "Trip cost calculator for trucks, buses and taxis",
    lede: "Before you quote a trip, know what it costs you. Enter the distance and your running costs, and see the total, the cost per km and what the freight leaves.",
    calc: { partsTitle: "What goes into a trip's cost", stepsTitle: "How to cost a trip" },
    about: {
      title: "A trip that looks profitable can still lose money",
      paras: [
        "Freight is agreed in a phone call. The costs arrive later and in pieces: diesel at two pumps, tolls, the driver's bhatta, loading charges, a permit at a state border. Unless they are added up against the trip, nobody knows whether it earned anything.",
        "This calculator covers the running costs of one trip. It does not include the costs that do not change with the trip, such as loan instalments, insurance, the driver's salary and tyre wear. Spread those over the month's kilometres and add them to the cost per km when you set your rates.",
        "Count the empty return too. If the vehicle comes back without a load, enter the distance both ways.",
      ],
    },
    parts: [
      { title: "Distance", body: "The whole trip, including the return leg if the vehicle comes back empty." },
      { title: "Mileage", body: "The vehicle's real km per litre under load, not the brochure figure. Use the mileage calculator to find it." },
      { title: "Fuel price", body: "The price per litre you expect to pay on this route." },
      { title: "Tolls and parking", body: "Every toll plaza on the route, both ways, plus parking and entry fees." },
      { title: "Driver allowance", body: "Bhatta, food, night halt and any trip incentive paid on top of salary." },
      { title: "Other costs", body: "Loading and unloading, border permits or tax, weighbridge, and anything else paid for this trip." },
    ],
    steps: [
      "Enter the distance, the vehicle's mileage and the fuel price.",
      "Add tolls, the driver's allowance and any other cost for this trip.",
      "Enter the freight or fare to see what the trip leaves, then decide your quote.",
    ],
    faqs: [
      {
        q: "How do I work out the cost per km of a truck?",
        a: "Add up the running costs of a trip (fuel, tolls, driver allowance and other trip expenses) and divide by the kilometres. For a full figure, add your monthly fixed costs divided by the kilometres run in the month.",
      },
      {
        q: "Which costs are not included here?",
        a: "Fixed and long-term costs: loan instalments, insurance, road tax, permits paid yearly, salaries, tyres, servicing and depreciation. They are real, so build them into your rate per km.",
      },
      {
        q: "Should I count the empty return trip?",
        a: "Yes. If the vehicle returns without a load, the return distance, fuel and tolls are a cost of the outward trip. Enter the distance both ways.",
      },
      {
        q: "Can I use this for a taxi or a bus?",
        a: "Yes. The same costs apply. Enter the fare or the total of tickets in the last box to see what the trip leaves.",
      },
      CALC_PRIVATE,
    ],
    product: {
      href: "/products/trip-management",
      label: "Trip management",
      body: "Ashwa keeps each trip's expenses, fuel cost and payments on the trip itself, so the money in and the money out are worked out for you.",
    },
  },
];

/** Guides worth reading next to each document, shown under the tool. */
export const TOOL_GUIDES: Record<string, string[]> = {
  "fuel-mileage-calculator": ["how-to-reduce-fuel-theft-in-trucks", "fleet-tracking-cost-in-india"],
  "trip-cost-calculator": ["how-to-reduce-fuel-theft-in-trucks", "fleet-management-software-buying-checklist"],
  "bilty-format": ["how-to-reduce-fuel-theft-in-trucks", "fleet-tracking-cost-in-india"],
  "transport-bill-format": ["fleet-tracking-cost-in-india", "fleet-management-software-buying-checklist"],
  "trip-sheet-format": ["how-gps-vehicle-tracking-works", "vehicle-document-renewals-checklist"],
  "vehicle-rental-agreement-format": ["wired-vs-obd-vs-wireless-gps-trackers", "vehicle-document-renewals-checklist"],
  "driver-salary-slip-format": ["how-to-reduce-fuel-theft-in-trucks", "fleet-management-software-buying-checklist"],
  "vehicle-log-book-format": ["how-gps-vehicle-tracking-works", "how-to-reduce-fuel-theft-in-trucks"],
  "vehicle-inspection-checklist": ["vehicle-document-renewals-checklist", "ais-140-explained"],
  "school-bus-fee-receipt": ["school-bus-rules-by-state-in-india", "school-bus-safety-and-tracking-guide"],
  "school-bus-fee-structure": ["school-bus-rules-by-state-in-india", "school-bus-safety-and-tracking-guide"],
};

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);
