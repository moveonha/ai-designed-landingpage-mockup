import { act } from 'react'
import { createRoot } from 'react-dom/client'
import React, { Suspense } from 'react'
import C01 from "../src/templates/T01SaasDashboard.jsx"
import C02 from "../src/templates/T02AiStartup.jsx"
import C03 from "../src/templates/T03MobileApp.jsx"
import C04 from "../src/templates/T04Fintech.jsx"
import C05 from "../src/templates/T05DevTool.jsx"
import C06 from "../src/templates/T06FashionBrand.jsx"
import C07 from "../src/templates/T07BeautyCosmetics.jsx"
import C08 from "../src/templates/T08TechGadget.jsx"
import C09 from "../src/templates/T09FurnitureLiving.jsx"
import C10 from "../src/templates/T10FoodDelivery.jsx"
import C11 from "../src/templates/T11FineDining.jsx"
import C12 from "../src/templates/T12CafeBakery.jsx"
import C13 from "../src/templates/T13HotelResort.jsx"
import C14 from "../src/templates/T14PensionStay.jsx"
import C15 from "../src/templates/T15TravelAgency.jsx"
import C16 from "../src/templates/T16FitnessGym.jsx"
import C17 from "../src/templates/T17YogaWellness.jsx"
import C18 from "../src/templates/T18MedicalClinic.jsx"
import C19 from "../src/templates/T19Dental.jsx"
import C20 from "../src/templates/T20PetCare.jsx"
import C21 from "../src/templates/T21LawFirm.jsx"
import C22 from "../src/templates/T22Consulting.jsx"
import C23 from "../src/templates/T23MarketingAgency.jsx"
import C24 from "../src/templates/T24RealEstate.jsx"
import C25 from "../src/templates/T25InteriorDesign.jsx"
import C26 from "../src/templates/T26OnlineCourse.jsx"
import C27 from "../src/templates/T27KidsAcademy.jsx"
import C28 from "../src/templates/T28ConferenceEvent.jsx"
import C29 from "../src/templates/T29WeddingPlanner.jsx"
import C30 from "../src/templates/T30Nonprofit.jsx"

export const comps = [
  { name: "T01SaasDashboard", C: C01 },
  { name: "T02AiStartup", C: C02 },
  { name: "T03MobileApp", C: C03 },
  { name: "T04Fintech", C: C04 },
  { name: "T05DevTool", C: C05 },
  { name: "T06FashionBrand", C: C06 },
  { name: "T07BeautyCosmetics", C: C07 },
  { name: "T08TechGadget", C: C08 },
  { name: "T09FurnitureLiving", C: C09 },
  { name: "T10FoodDelivery", C: C10 },
  { name: "T11FineDining", C: C11 },
  { name: "T12CafeBakery", C: C12 },
  { name: "T13HotelResort", C: C13 },
  { name: "T14PensionStay", C: C14 },
  { name: "T15TravelAgency", C: C15 },
  { name: "T16FitnessGym", C: C16 },
  { name: "T17YogaWellness", C: C17 },
  { name: "T18MedicalClinic", C: C18 },
  { name: "T19Dental", C: C19 },
  { name: "T20PetCare", C: C20 },
  { name: "T21LawFirm", C: C21 },
  { name: "T22Consulting", C: C22 },
  { name: "T23MarketingAgency", C: C23 },
  { name: "T24RealEstate", C: C24 },
  { name: "T25InteriorDesign", C: C25 },
  { name: "T26OnlineCourse", C: C26 },
  { name: "T27KidsAcademy", C: C27 },
  { name: "T28ConferenceEvent", C: C28 },
  { name: "T29WeddingPlanner", C: C29 },
  { name: "T30Nonprofit", C: C30 },
]
export { act, createRoot, React, Suspense }
