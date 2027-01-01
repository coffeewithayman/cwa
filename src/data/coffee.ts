// Roasters and equipment shown on /coffee. Add, remove or reorder entries here.

export interface Roaster {
  name: string;
  location: string;
  href: string;
}

export const roasters: Roaster[] = [
  { name: "Vesta Coffee Roasters", location: "Las Vegas, Nevada", href: "https://vestacoffee.com" },
  { name: "Black & White Coffee Roasters", location: "Raleigh area, North Carolina", href: "https://www.blackwhiteroasters.com" },
  { name: "Spyhouse Coffee Roasters", location: "Minneapolis, Minnesota", href: "https://www.spyhousecoffee.com" },
  { name: "Ritual Coffee Roasters", location: "San Francisco, California", href: "https://ritualcoffee.com/" },
];

export interface Gear {
  name: string;
  note?: string;
}

export const equipment: Gear[] = [
  { name: "AeroPress", note: "The first coffee device I owned!" },
  { name: "V60" },
  { name: "Kalita" },
  { name: "Clever Immersion Brewer" },
  { name: "Chemex" },
  { name: "Kruve Sifter" },
  { name: "Bonavita Immersion Brewer" },
];

export const grinders: Gear[] = [{ name: "DF64", note: "Original burrs" }];
