export type TransactieType = 'inkomst' | 'uitgave';
export type TransactieCategorie = 'freelance' | 'hosting' | 'software' | 'hardware' | 'reizen' | 'abonnement' | 'andere';

export interface Transactie {
  id: string;
  datum: string;
  beschrijving: string;
  bedrag: number;
  type: TransactieType;
  categorie: TransactieCategorie;
  btw?: number;
  factuurNummer?: string;
  gekoppeldeOfferteId?: string;
}
