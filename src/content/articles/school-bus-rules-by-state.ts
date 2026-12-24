import type { Article } from "../types";

const article: Article = {
  slug: "school-bus-rules-by-state-in-india",
  title: "School Bus Speed Limit in India: State Rules for GPS and CCTV",
  description:
    "School bus speed limit in India: central rules cap the governor at 60 km/h and many states set 40. State by state table for speed, GPS and CCTV, with sources.",
  category: "School transport",
  published: "2026-12-15",
  readMinutes: 9,
  keywords: [
    "school bus rules in india",
    "school bus rules by state",
    "maharashtra school bus rules 2026",
    "is gps mandatory in school bus",
    "school bus cctv rules",
    "school bus speed limit india",
  ],
  intro:
    "There is no single school bus rulebook for India. Central motor vehicle rules set a base, school boards add conditions for their schools, and each state writes its own rules. GPS and CCTV are required in some states, advised in others and not clearly covered in the rest. This guide lists what we could trace to a source as of 15 December 2026.",
  sections: [
    {
      heading: "The states at a glance",
      body: [
        "Each row is a short form of the state section below, where the source is linked. \"Not confirmed\" means we did not find a source good enough to rely on. It does not mean there is no rule.",
      ],
      table: {
        head: ["State", "GPS tracking", "CCTV", "Speed governor limit"],
        rows: [
          ["Maharashtra", "Required", "Required, 30 days of footage", "40 km/h in city limits, 50 outside"],
          ["Uttar Pradesh", "Required", "Required", "40 km/h"],
          ["Madhya Pradesh", "Required by court order", "Required by court order", "Governor required, figure not confirmed"],
          ["Tamil Nadu", "By education department instruction", "By education department instruction", "40 km/h in city limits, 50 outside"],
          ["Kerala", "Required by state guidelines", "Three cameras", "50 km/h, 30 near schools"],
          ["Punjab", "Reported under state policy", "Reported under state policy", "Governor required, figure not confirmed"],
          ["Delhi", "Not confirmed", "Not confirmed", "40 km/h"],
          ["Karnataka", "Not confirmed for school buses", "Not confirmed", "40 km/h reported"],
          ["West Bengal", "Advised", "Not confirmed", "Sources differ: 40 or 60 km/h"],
          ["Chhattisgarh", "Checked at inspections", "Checked at inspections", "Not confirmed"],
          ["Haryana", "In a 2024 draft policy", "In a 2024 draft policy", "Not confirmed"],
        ],
      },
    },
    {
      heading: "Rules that apply across India",
      body: [
        "Central motor vehicle rules require a speed governor on school buses built from 1 October 2015, set at no more than 60 km/h. Many states set a lower figure, and the lower figure is the one to follow there.",
        "CBSE told its affiliated schools in February 2017 to fit GPS and CCTV in every bus and keep both working, to limit buses to 40 km/h, to carry a trained attendant and to use drivers with five years of heavy vehicle experience. This binds CBSE schools in any state.",
        "The central rule on AIS-140 tracking devices is written for public service vehicles, which carry passengers for hire. The Motor Vehicles Act lists an educational institution bus separately. A contractor's bus may therefore be treated differently from one the school owns. Ask your transport office which applies to you.",
      ],
      sources: [
        { label: "Central Motor Vehicles Rules, rule 118", url: "https://indiankanoon.org/doc/46207025" },
        { label: "Motor Vehicles Act, section 2 definitions", url: "https://lawgist.in/motor-vehicles-act-1988/2" },
        { label: "CBSE circular of 23 February 2017, quoted by the Madras High Court", url: "https://indiankanoon.org/doc/103640635" },
      ],
    },
    {
      heading: "Maharashtra",
      body: [
        "Maharashtra amended its 2011 school bus rules on 16 July 2026. The amendment asks for a vehicle location tracking device, CCTV with 30 days of stored footage, and an app through which parents can follow the bus live. Press reports add panic buttons and seat belts, and a three month period to comply.",
        "The 2011 rules already set the governor at 40 km/h inside municipal corporation limits and 50 km/h outside, and asked for an attendant and a driver with five years of experience.",
        "The maximum age of a bus was reported as raised from 15 to 20 years. Reports differ on whether this covers the Mumbai Metropolitan Region, so confirm the age limit with your transport office.",
      ],
      sources: [
        { label: "Summary of the 2026 amendment, TeamLease RegTech", url: "https://www.teamleaseregtech.com/updates/article/58169/maharashtra-motor-vehicles-regulations-for-school-buses-first-amendment-rules-2026/" },
        { label: "Free Press Journal, 18 July 2026", url: "https://www.freepressjournal.in/education/maharashtra-regulates-school-bus-fares-for-first-time-makes-cctv-gps-and-seat-belts-mandatory" },
        { label: "Text of the 2011 rules", url: "https://www.legitquest.com/act/maharashtra-motor-vehicles-regulations-for-school-buses-rules-2011/C9B0" },
      ],
    },
    {
      heading: "Uttar Pradesh",
      body: [
        "The state's 2019 amendment to its motor vehicle rules makes a tracking device and CCTV compulsory on school vehicles and caps speed at 40 km/h. It asks for an attendant, who must be a woman where girls travel, and a driver with five years of experience.",
        "It limits age to 15 years for buses a school owns and 10 years for private contract buses and vans. A later notification, reported in January 2024, repeated the CCTV requirement for school vans. The rules may have been amended again since 2019, so check the current figures.",
      ],
      sources: [
        { label: "Text of the 26th Amendment Rules, 2019", url: "https://www.legitquest.com/act/uttar-pradesh-motor-vehicles-twenty-sixth-amendment-rules-2019/BEBB" },
        { label: "Careers360, 2 January 2024", url: "https://news.careers360.com/up-government-makes-cctv-cameras-mandatory-in-school-vans" },
      ],
    },
    {
      heading: "Madhya Pradesh",
      body: [
        "The High Court at Indore issued guidelines on 4 December 2024, to apply until the state amends its own rules. They ask for GPS and CCTV that parents can view on an app, a speed governor, and no bus older than 12 years.",
        "They also ask for a trained attendant, a teacher on board from the first stop to the last, and a driver with five years of heavy vehicle experience. We have not confirmed whether the state has amended its rules since.",
      ],
      sources: [
        { label: "LiveLaw, 9 December 2024", url: "https://www.livelaw.in/high-court/madhya-pradesh-high-court/madhya-pradesh-high-court-guidelines-children-school-bus-safety-277680" },
        { label: "SCC Online, 10 December 2024", url: "https://www.scconline.com/blog/post/2024/12/10/mp-high-court-issues-school-bus-safety-guidelines-following-dps-indore-tragedy-scc-times/" },
      ],
    },
    {
      heading: "Tamil Nadu",
      body: [
        "The 2012 special rules for school buses set the governor at 40 km/h inside corporation limits and 50 km/h elsewhere. They ask for an attendant aged 21 to 50 who holds a conductor's licence, and a driver with five years of experience.",
        "A 2022 amendment added a front camera, a rear camera and a rear sensor, which help the driver see around the bus. GPS and CCTV come from separate instructions issued by the Director of School Education in July 2019.",
      ],
      sources: [
        { label: "Special Rules, 2012", url: "https://indiankanoon.org/doc/92026828" },
        { label: "Gazette with the 2022 amendment (PDF)", url: "https://www.stationeryprinting.tn.gov.in/gazette/2022/42_III_1b.pdf" },
        { label: "2019 instructions, quoted by the Madras High Court", url: "https://indiankanoon.org/doc/103640635" },
      ],
    },
    {
      heading: "Kerala",
      body: [
        "Guidelines from the Motor Vehicles Department in 2022 ask for GPS and a speed governor, with 30 km/h near schools and 50 km/h elsewhere. They ask for door attendants and a driver with ten years of experience, five of them on heavy vehicles.",
        "Three cameras, at the front, at the rear and inside, were reported as compulsory from 1 April 2025. In August 2025 the High Court dismissed challenges to the state's safety measures, including one about school bus cameras.",
      ],
      sources: [
        { label: "Summary of the 2022 guidelines, TeamLease RegTech", url: "https://www.teamleaseregtech.com/updates/article/17191/kerala-motor-vehicle-department-has-issued-guidelines-for-school-buses/" },
        { label: "Onmanorama, 24 February 2025", url: "https://www.onmanorama.com/news/kerala/2025/02/24/cameras-mandatory-school-buses-contract-carriages-from-april-1-2025-kerala.html" },
        { label: "LiveLaw, 29 August 2025", url: "https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-upholds-mandatory-safety-measures-for-public-transport-operators-302314" },
      ],
    },
    {
      heading: "Delhi and Karnataka",
      body: [
        "Delhi's motor vehicle rules ask for a driver with five years of experience in that vehicle category and a licensed conductor on board. Transport papers circulated by the Directorate of Education in 2018 give 40 km/h for school buses. We found no GPS or CCTV requirement in the compiled rules, though a later order may exist.",
        "Karnataka has had rules for vehicles carrying school children since 2012. Press reports give a 15 year age limit, which the High Court upheld in 2013, and a 40 km/h governor. A tracking device order took effect for public service vehicles in December 2023, but it does not clearly name school buses.",
      ],
      sources: [
        { label: "Delhi Motor Vehicles Rules (PDF)", url: "https://transport.delhi.gov.in/sites/default/files/Transport/generic_multiple_files/delhi-motor-vehicles-rules-1993-as-amended-secretariat-6344833.pdf" },
        { label: "Delhi Directorate of Education papers, 2018 (PDF)", url: "https://edudel.nic.in/upload/upload_2017_18/25693_98_dt_22062018.pdf" },
        { label: "Citizen Matters, 7 July 2013", url: "https://citizenmatters.in/?p=2891" },
        { label: "Siasat, 28 November 2023", url: "https://www.siasat.com/karnataka-govt-mandates-location-tracking-panic-button-for-public-service-vehicles-2921402/" },
      ],
    },
    {
      heading: "Punjab and Haryana",
      body: [
        "Punjab enforces a Safe School Vahan policy. Newspaper reports describe working GPS and CCTV, a speed governor, a woman attendant where girls travel, and a 15 year age limit. We did not find the official text.",
        "Haryana circulated a draft Surakshit School Vahan policy in July 2024. The draft covers an attendant, a driver with five years of experience, and inspection of the speed governor, location tracking and cameras. We found no final notification, so treat it as a draft.",
      ],
      sources: [
        { label: "The Tribune, 25 November 2025", url: "https://www.tribuneindia.com/news/ludhiana/implementing-safe-vahan-policy-proving-uphill-task-for-institutes" },
        { label: "The Tribune, 29 March 2025", url: "https://www.tribuneindia.com/news/patiala/implement-school-vahan-policy-dc" },
        { label: "The Tribune on the Haryana draft, 25 July 2024", url: "https://www.tribuneindia.com/news/haryana/haryana-govt-reformulates-vahan-policy-for-safe-transport-of-schoolchildren-643067" },
      ],
    },
    {
      heading: "Chhattisgarh and West Bengal",
      body: [
        "In Chhattisgarh, the High Court upheld in 2025 a state rule that no school bus may be older than 12 years. Inspections before the school year, as reported from Korba, check the tracker, CCTV and speed governor.",
        "West Bengal advised schools in June 2024 to fit tracking devices, panic buttons and speed limiters, with 40 km/h as the limit. An older state notification from 2016 gives 60 km/h for school bus governors. Follow the lower figure until your transport office confirms.",
      ],
      sources: [
        { label: "LawTrend, 18 March 2025", url: "https://lawtrend.in/states-authority-to-ensure-school-bus-safety-cannot-be-compromised-chhattisgarh-high-court" },
        { label: "Patrika, 14 June 2025", url: "https://www.patrika.com/korba-news/schools-will-open-from-june-16-19669582" },
        { label: "Dinamalar, 25 June 2024", url: "https://www.dinamalar.com/news/kalvimalar-news-en/-bengal-govt-advises-schools-to-instal-location-tracking-devices-panic-buttons-in-buses/51085" },
        { label: "West Bengal notification, 2016", url: "https://wbxpress.com/transport-vehicles-speed-governor/" },
      ],
    },
    {
      heading: "What to do if your state is unclear",
      body: [
        "Rules change often, and district offices add their own orders. This page is a starting point for your own check and is not legal advice. Where two rules apply to the same bus, plan for the stricter one.",
        "Ashwa's school transport module covers bus tracking, routes, rosters, pickup and drop records and a parent app. Fitting it does not by itself make a school compliant. Confirm the device type and camera requirement with your transport office first.",
      ],
      list: [
        "Ask the regional transport office for the current school bus rules in writing.",
        "Ask your board for its latest transport circular.",
        "Check whether the tracking device must come from a state approved list.",
        "Confirm the age limit before you buy or hire a used bus.",
        "Write the same conditions into your transport contractor's agreement.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is GPS mandatory in school buses in India?",
      a: "Not through one national rule that clearly names every school bus. CBSE requires it for its affiliated schools, and states such as Maharashtra and Uttar Pradesh require it in their own rules. Check your state and your board.",
    },
    {
      q: "Is CCTV compulsory in school buses?",
      a: "It is for CBSE affiliated schools, and in states including Maharashtra and Uttar Pradesh. Maharashtra's 2026 amendment also asks for 30 days of stored footage.",
    },
    {
      q: "What is the speed limit for school buses in India?",
      a: "The central rule sets the governor at no more than 60 km/h. CBSE and several states set 40 km/h, and Maharashtra and Tamil Nadu allow 50 km/h outside city limits. The lowest figure that applies to your bus is the safe one to follow.",
    },
    {
      q: "How old can a school bus be?",
      a: "It depends on the state. Examples are 12 years in Chhattisgarh and under the Madhya Pradesh High Court guidelines, and 15 years for school owned buses under the 2019 Uttar Pradesh rules.",
    },
  ],
  related: ["solutions/school-bus-tracking", "products/school-transport", "products/route-management", "industries/education"],
};

export default article;
