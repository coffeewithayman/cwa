// Favorite roasters shown on /coffee. Add, remove or reorder entries here.

export interface Roaster {
  name: string;
  location: string;
  href: string;
}

export const roasters: Roaster[] = [
  { name: "Vesta Coffee Roasters", location: "Las Vegas, Nevada", href: "https://vestacoffee.com" },
  { name: "Black & White Coffee Roasters", location: "Raleigh area, North Carolina", href: "https://www.blackwhiteroasters.com" },
  { name: "Spyhouse Coffee Roasters", location: "Minneapolis, Minnesota", href: "https://www.spyhousecoffee.com" },
  { name: "Ritual Coffee Roasters", location: "San Francisco, California", href: "https://www.ritualroasters.com" },
];
