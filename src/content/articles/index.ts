import type { Article } from "../types";

import vsFleetx from "./ashwa-vs-fleetx";
import vsLoconav from "./ashwa-vs-loconav";
import vsTrackobit from "./ashwa-vs-trackobit";
import vsWheelseye from "./ashwa-vs-wheelseye";
import rentalSetup from "./rental-car-tracking-setup";
import schoolBusCost from "./school-bus-tracking-cost";
import smallTruckFleets from "./truck-tracking-for-small-fleet-owners";
import ais140Explained from "./ais-140-explained";
import fleetChecklist from "./fleet-management-software-buying-checklist";
import fleetTrackingCost from "./fleet-tracking-cost-in-india";
import howGpsWorks from "./how-gps-vehicle-tracking-works";
import fuelTheft from "./how-to-reduce-fuel-theft-in-trucks";
import companiesCompared from "./gps-tracking-companies-compared";
import schoolBusRules from "./school-bus-rules-by-state";
import schoolBusSafety from "./school-bus-safety-and-tracking-guide";
import documentRenewals from "./vehicle-document-renewals-checklist";
import trackerTypes from "./wired-vs-obd-vs-wireless-gps-trackers";

/** Newest first. */
export const articles: Article[] = [
  schoolBusCost,
  smallTruckFleets,
  rentalSetup,
  vsLoconav,
  vsFleetx,
  vsTrackobit,
  vsWheelseye,
  schoolBusRules,
  companiesCompared,
  documentRenewals,
  schoolBusSafety,
  ais140Explained,
  fleetChecklist,
  fuelTheft,
  fleetTrackingCost,
  trackerTypes,
  howGpsWorks,
];
