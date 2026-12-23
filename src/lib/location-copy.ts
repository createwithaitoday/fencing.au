import type { CouncilRecord, SuburbRecord } from "@/lib/locations-db";

export function suburbIntro(suburb: SuburbRecord) {
  const coverage =
    suburb.status === "active"
      ? `${suburb.name} is listed as an active enquiry area.`
      : suburb.status === "planned"
        ? `${suburb.name} is listed as a planned service area. Include the suburb with your enquiry so coverage can be confirmed.`
        : `${suburb.name} is not currently listed as a serviced area.`;

  return `${suburb.name} is a ${suburb.classification} locality in ${suburb.councilName}, ${suburb.region}, ${suburb.state} ${suburb.postcode}. Fencing.au takes Colorbond fencing, matching gate and fence extension enquiries for this locality. ${coverage} Fencing.au does not claim a physical office or a completed project in ${suburb.name} unless that has been verified.`;
}

export function suburbPropertyNotes(suburb: SuburbRecord) {
  if (suburb.classification === "regional") {
    return `${suburb.name} sits in the ${suburb.region} region rather than the inner metropolitan core. Access, slope, travel and whether an existing fence must be removed are common quotation details for regional properties.`;
  }
  if (suburb.market === "sydney") {
    return `Sydney properties around ${suburb.name} often need confirmation of boundary length, side access, slope and the existing fence type before a Colorbond quotation is prepared.`;
  }
  if (suburb.market === "melbourne") {
    return `Melbourne properties around ${suburb.name} often vary by lot width, rear access and whether the existing boundary is timber, Colorbond or mixed. Photographs help confirm those details.`;
  }
  return `South-East Queensland properties around ${suburb.name} often need confirmation of exposure, access and the existing fence condition before a Colorbond quotation is prepared.`;
}

export function councilIntro(council: CouncilRecord) {
  return `${council.name} covers ${council.suburbCount} verified suburbs and localities in ${council.region}. This page lists those localities and the Colorbond fencing, gate and fence extension services that can be quoted. It does not claim a council office or a local Fencing.au branch.`;
}
