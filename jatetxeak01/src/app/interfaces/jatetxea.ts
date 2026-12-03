export interface Jatetxea {
  id: string;

  documentName: string;
  documentDescription: string;
  templateType: string;

  locality: string;
  municipality: string;
  municipalitycode: string;

  territory: string;
  territorycode: string;

  country: string;
  countrycode: string;

  address?: string;
  phone?: string;
  email: string;
  web: string;
  webpage: string;

  postalCode: string;
  postalcode: string;

  latitudelongitude: string;
  latwgs84: string;
  lonwgs84: string;

  qualityQ: string;
  qualityIconDescription: string;

  accesibility: string;
  accesibilityIconDescription: string;

  marks: string;
  physical: string;
  visual: string;
  auditive: string;
  intellectual: string;
  organic: string;

  qualityAssurance: string;
  tourismEmail: string;

  importance: string;
  room: string;
  productClub: string;
  visit: string;
  capacity: string;
  store: string;
  gastronomical: string;
  surfing: string;

  restorationType: string;

  recomended: string;
  recomendedURLIcon: string;
  recomendedIconDescription: string;

  restaurant: string;
  bodega: string;
  michelinStar: string;
  repsolSun: string;

  placename: string;

  friendlyUrl: string;
  physicalUrl: string;
  dataXML: string;
  metadataXML: string;
}