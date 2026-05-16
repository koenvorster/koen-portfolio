export interface Klant {
  naam: string;
  bedrijf?: string;
  email: string;
  adres?: string;
  btwnummer?: string;
}

export interface OfferteItem {
  id: string;
  beschrijving: string;
  hoeveelheid: number;
  eenheidsprijs: number;
  totaal: number;
}

export type OfferteStatus = 'concept' | 'verstuurd' | 'geaccepteerd' | 'geweigerd';

export interface Offerte {
  id: string;
  nummer: string;
  klant: Klant;
  items: OfferteItem[];
  status: OfferteStatus;
  btw: number;
  aangemaakt: string;
  geldigTot: string;
  notities?: string;
  subtotaal: number;
  btwBedrag: number;
  totaal: number;
}
