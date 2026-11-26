export type LocationDef = {
  id: string;
  name: string;
  roles: string[];
};

// Fixed classic pack. Order is column-major so a 2-column grid matches the mock:
// left column first, then the right column.
export const LOCATIONS: LocationDef[] = [
  {
    id: "airplane",
    name: "Airplane",
    roles: ["Pilot", "Co-pilot", "Flight Attendant", "Passenger", "Air Marshal", "Mechanic", "First-class Guest", "Baggage Handler"],
  },
  {
    id: "beach",
    name: "Beach",
    roles: ["Lifeguard", "Surfer", "Tourist", "Ice Cream Vendor", "Beach Photographer", "Volleyball Player", "Snorkeler", "Beach Waiter"],
  },
  {
    id: "cathedral",
    name: "Cathedral",
    roles: ["Priest", "Choir Singer", "Tourist", "Organist", "Parishioner", "Beggar", "Candle Seller", "Bell Ringer"],
  },
  {
    id: "embassy",
    name: "Embassy",
    roles: ["Ambassador", "Diplomat", "Security Officer", "Journalist", "Secretary", "Translator", "Visa Clerk", "Attaché"],
  },
  {
    id: "hotel",
    name: "Hotel",
    roles: ["Manager", "Receptionist", "Guest", "Housekeeper", "Concierge", "Bellhop", "Bartender", "Doorman"],
  },
  {
    id: "movie-studio",
    name: "Movie Studio",
    roles: ["Director", "Actor", "Cameraman", "Producer", "Stunt Double", "Makeup Artist", "Extra", "Sound Engineer"],
  },
  {
    id: "polar-station",
    name: "Polar Station",
    roles: ["Expedition Leader", "Scientist", "Medic", "Radio Operator", "Geologist", "Cook", "Mechanic", "Researcher"],
  },
  {
    id: "school",
    name: "School",
    roles: ["Teacher", "Principal", "Student", "Janitor", "Coach", "Librarian", "Nurse", "Hall Monitor"],
  },
  {
    id: "submarine",
    name: "Submarine",
    roles: ["Captain", "Navigator", "Sonar Operator", "Cook", "Engineer", "Sailor", "Medic", "Radio Operator"],
  },
  {
    id: "theater",
    name: "Theater",
    roles: ["Actor", "Director", "Stagehand", "Usher", "Playwright", "Audience Member", "Costume Designer", "Prompter"],
  },
  {
    id: "bank",
    name: "Bank",
    roles: ["Manager", "Teller", "Customer", "Security Guard", "Consultant", "Armored-car Driver", "Loan Officer", "Robber"],
  },
  {
    id: "casino",
    name: "Casino",
    roles: ["Dealer", "Gambler", "Bartender", "Bouncer", "Manager", "Hustler", "Pit Boss", "Cashier"],
  },
  {
    id: "circus",
    name: "Circus",
    roles: ["Acrobat", "Clown", "Ringmaster", "Magician", "Juggler", "Spectator", "Animal Trainer", "Ticket Seller"],
  },
  {
    id: "hospital",
    name: "Hospital",
    roles: ["Doctor", "Nurse", "Surgeon", "Patient", "Intern", "Paramedic", "Anesthesiologist", "Orderly"],
  },
  {
    id: "military-base",
    name: "Military Base",
    roles: ["General", "Soldier", "Medic", "Engineer", "Radio Operator", "Cook", "Guard", "Mechanic"],
  },
  {
    id: "pirate-ship",
    name: "Pirate Ship",
    roles: ["Captain", "First Mate", "Quartermaster", "Gunner", "Cook", "Lookout", "Navigator", "Cabin Hand"],
  },
  {
    id: "restaurant",
    name: "Restaurant",
    roles: ["Chef", "Waiter", "Host", "Food Critic", "Line Cook", "Diner", "Sommelier", "Dishwasher"],
  },
  {
    id: "space-station",
    name: "Space Station",
    roles: ["Commander", "Pilot", "Scientist", "Engineer", "Doctor", "Astronaut", "Communications Officer", "Botanist"],
  },
  {
    id: "supermarket",
    name: "Supermarket",
    roles: ["Manager", "Cashier", "Stocker", "Butcher", "Customer", "Security Guard", "Baker", "Bag Clerk"],
  },
  {
    id: "university",
    name: "University",
    roles: ["Professor", "Student", "Dean", "Teaching Assistant", "Janitor", "Librarian", "Researcher", "Admissions Officer"],
  },
];

// New York pack. Hardcoded like Classic: no env vars, no remote list.
// Order is column-major in the round grid, same as the classic pack.
export const NEW_YORK: LocationDef[] = [
  {
    id: "central-park-boathouse",
    name: "Central Park Boathouse",
    roles: ["Rower", "Boat Attendant", "Park Ranger", "Tourist", "Picnic Guest", "Vendor", "Photographer", "Swan Boat Guide"],
  },
  {
    id: "times-square",
    name: "Times Square",
    roles: ["Street Performer", "Tourist", "Billboard Tech", "TKTS Seller", "Costumed Character", "Hot Dog Vendor", "Police Officer", "Selfie Taker"],
  },
  {
    id: "grand-central-terminal",
    name: "Grand Central Terminal",
    roles: ["Conductor", "Commuter", "Ticket Clerk", "Tourist", "Info Booth Agent", "Station Master", "Shoe Shiner", "Passenger"],
  },
  {
    id: "the-met",
    name: "The Met",
    roles: ["Curator", "Guard", "Tourist", "Docent", "Gift Shop Clerk", "Art Student", "Photographer", "Coat Check"],
  },
  {
    id: "moma",
    name: "MoMA",
    roles: ["Curator", "Guard", "Tourist", "Art Handler", "Gift Shop Clerk", "Art Student", "Café Server", "Membership Clerk"],
  },
  {
    id: "statue-of-liberty-ferry",
    name: "Statue of Liberty Ferry",
    roles: ["Deckhand", "Tourist", "Captain", "Ticket Taker", "Souvenir Seller", "Park Ranger", "Photographer", "Snack Cashier"],
  },
  {
    id: "brooklyn-bridge",
    name: "Brooklyn Bridge",
    roles: ["Cyclist", "Jogger", "Tourist", "Photographer", "Street Musician", "Vendor", "Painter", "Commuter"],
  },
  {
    id: "coney-island-boardwalk",
    name: "Coney Island Boardwalk",
    roles: ["Ride Operator", "Hot Dog Vendor", "Lifeguard", "Tourist", "Photographer", "Arcade Attendant", "Beachgoer", "Ticket Seller"],
  },
  {
    id: "yankee-stadium",
    name: "Yankee Stadium",
    roles: ["Player", "Umpire", "Hot Dog Vendor", "Fan", "Usher", "Groundskeeper", "Mascot", "Announcer"],
  },
  {
    id: "madison-square-garden",
    name: "Madison Square Garden",
    roles: ["Player", "Referee", "Usher", "Fan", "Security Guard", "Concession Worker", "Performer", "Ice Crew"],
  },
  {
    id: "broadway-theater",
    name: "Broadway Theater",
    roles: ["Actor", "Usher", "Director", "Audience Member", "Stagehand", "Ticket Taker", "Musician", "Costume Designer"],
  },
  {
    id: "katzs-deli",
    name: "Katz's Deli",
    roles: ["Counter Cutter", "Server", "Tourist", "Regular", "Cashier", "Busser", "Sandwich Maker", "Ticket Holder"],
  },
  {
    id: "corner-bodega",
    name: "Corner Bodega",
    roles: ["Cashier", "Owner", "Regular", "Delivery Cyclist", "Sandwich Maker", "Lottery Player", "Stock Clerk", "Night Clerk"],
  },
  {
    id: "halal-cart",
    name: "Halal Cart",
    roles: ["Cart Cook", "Helper", "Hungry Commuter", "Regular", "Late-Night Customer", "Sauce Person", "Student", "Office Worker"],
  },
  {
    id: "dollar-pizza-slice-shop",
    name: "Dollar Pizza Slice Shop",
    roles: ["Slice Server", "Cashier", "Regular", "Late-Night Customer", "Dough Maker", "Student", "Owner", "Counter Regular"],
  },
  {
    id: "rooftop-bar",
    name: "Rooftop Bar",
    roles: ["Bartender", "Guest", "Bouncer", "Server", "DJ", "Host", "Photographer", "Tourist"],
  },
  {
    id: "l-train",
    name: "L Train",
    roles: ["Conductor", "Commuter", "Performer", "Tourist", "Station Agent", "Busker", "Passenger", "Map Reader"],
  },
  {
    id: "staten-island-ferry",
    name: "Staten Island Ferry",
    roles: ["Captain", "Deckhand", "Commuter", "Tourist", "Snack Seller", "Photographer", "Passenger", "Crew Member"],
  },
  {
    id: "yellow-cab",
    name: "Yellow Cab",
    roles: ["Driver", "Passenger", "Tourist", "Front-seat Rider", "Off-duty Driver", "Airport Runner", "Hotel Guest", "Lost Rider"],
  },
  {
    id: "the-high-line",
    name: "The High Line",
    roles: ["Walker", "Tourist", "Photographer", "Vendor", "Gardener", "Jogger", "Artist", "Local"],
  },
  {
    id: "chelsea-market",
    name: "Chelsea Market",
    roles: ["Vendor", "Shopper", "Tourist", "Barista", "Baker", "Stall Cook", "Gift Clerk", "Regular"],
  },
  {
    id: "smorgasburg",
    name: "Smorgasburg",
    roles: ["Vendor", "Food Blogger", "Tourist", "Line Waiter", "Chef", "Sampler", "Musician", "Picnic Guest"],
  },
  {
    id: "washington-square-park",
    name: "Washington Square Park",
    roles: ["Chess Player", "Student", "Musician", "Tourist", "Dog Walker", "Street Performer", "Fountain Visitor", "Park Regular"],
  },
  {
    id: "rockefeller-center-ice-rink",
    name: "Rockefeller Center Ice Rink",
    roles: ["Skater", "Tourist", "Rink Guard", "Skate Clerk", "Photographer", "Spectator", "Cocoa Vendor", "Beginner"],
  },
  {
    id: "bryant-park-winter-village",
    name: "Bryant Park Winter Village",
    roles: ["Shopper", "Vendor", "Skater", "Tourist", "Cocoa Server", "Gift Seller", "Caroler", "Rink Attendant"],
  },
  {
    id: "trader-joes-union-square",
    name: "Trader Joe's Union Square",
    roles: ["Cashier", "Shopper", "Sample Server", "Stock Clerk", "Crew Member", "Tourist", "Line Waiter", "Flower Clerk"],
  },
  {
    id: "equinox",
    name: "Equinox",
    roles: ["Trainer", "Member", "Front Desk Clerk", "Yoga Teacher", "Spin Instructor", "Locker Attendant", "Juice Server", "New Member"],
  },
  {
    id: "nyu-library",
    name: "NYU Library",
    roles: ["Librarian", "Student", "Researcher", "Security Guard", "Study Partner", "Shelver", "Professor", "Floor Monitor"],
  },
  {
    id: "wall-street-trading-floor",
    name: "Wall Street Trading Floor",
    roles: ["Trader", "Analyst", "Runner", "Visitor", "Floor Broker", "Intern", "Security Guard", "Reporter"],
  },
  {
    id: "studio-walk-up-apartment",
    name: "Studio Walk-Up Apartment",
    roles: ["Tenant", "Roommate", "Super", "Guest", "Neighbor", "Delivery Person", "Subletter", "Visiting Friend"],
  },
];

// TJ's NYC pack. Hardcoded like the others: no env vars, no remote list.
export const TJS_NYC: LocationDef[] = [
  {
    id: "zero-bond",
    name: "Zero Bond",
    roles: ["Member", "Host", "Bartender", "Door Host", "DJ", "Guest", "Server", "Coat Check"],
  },
  {
    id: "casa-cipriani",
    name: "Casa Cipriani",
    roles: ["Member", "Concierge", "Bartender", "Guest", "Server", "Doorman", "Sommelier", "Chef"],
  },
  {
    id: "the-ned",
    name: "The Ned",
    roles: ["Member", "Receptionist", "Bartender", "Guest", "Server", "Doorman", "DJ", "Concierge"],
  },
  {
    id: "chez-margaux",
    name: "Chez Margaux",
    roles: ["Chef", "Server", "Host", "Sommelier", "Diner", "Pastry Chef", "Bartender", "Regular"],
  },
  {
    id: "anagram",
    name: "Anagram",
    roles: ["Bartender", "Guest", "Host", "Server", "DJ", "Bouncer", "Regular", "Barback"],
  },
  {
    id: "6-train",
    name: "6 Train",
    roles: ["Conductor", "Commuter", "Performer", "Tourist", "Station Agent", "Passenger", "Busker", "Map Reader"],
  },
  {
    id: "rubirosa",
    name: "Rubirosa",
    roles: ["Pizza Maker", "Server", "Host", "Diner", "Cashier", "Busser", "Regular", "Bartender"],
  },
  {
    id: "bond-st-sushi",
    name: "Bond St Sushi",
    roles: ["Sushi Chef", "Server", "Host", "Diner", "Itamae", "Busser", "Regular", "Sommelier"],
  },
  {
    id: "5th-ave-hotel",
    name: "5th Ave Hotel",
    roles: ["Manager", "Receptionist", "Guest", "Housekeeper", "Concierge", "Bellhop", "Bartender", "Doorman"],
  },
  {
    id: "tjs-equinox",
    name: "Equinox",
    roles: ["Trainer", "Member", "Front Desk Clerk", "Pilates Teacher", "Spin Instructor", "Locker Attendant", "Smoothie Server", "Guest Pass"],
  },
  {
    id: "riviera-office",
    name: "Riviera Office",
    roles: ["Founder", "Assistant", "Engineer", "Designer", "Intern", "Office Manager", "Client", "Recruiter"],
  },
  {
    id: "cote-steak",
    name: "Cote Steak",
    roles: ["Grill Chef", "Server", "Host", "Diner", "Sommelier", "Butcher", "Bartender", "Regular"],
  },
  {
    id: "scalinatella",
    name: "Scalinatella",
    roles: ["Chef", "Server", "Host", "Sommelier", "Diner", "Pasta Cook", "Bartender", "Regular"],
  },
  {
    id: "philippe-chow",
    name: "Philippe Chow",
    roles: ["Chef", "Server", "Host", "Diner", "Wok Cook", "Bartender", "Busser", "Regular"],
  },
  {
    id: "cafe-charmant",
    name: "Cafe Charmant",
    roles: ["Chef", "Server", "Host", "Sommelier", "Diner", "Pastry Chef", "Bartender", "Regular"],
  },
  {
    id: "dannys",
    name: "Danny's",
    roles: ["Chef", "Server", "Host", "Line Cook", "Diner", "Bartender", "Busser", "Regular"],
  },
  {
    id: "whole-foods",
    name: "Whole Foods",
    roles: ["Cashier", "Shopper", "Stocker", "Butcher", "Baker", "Sample Server", "Team Member", "Produce Clerk"],
  },
  {
    id: "great-falls-house",
    name: "Great Falls House",
    roles: ["Parent", "Kid", "Grandparent", "Guest", "Sibling", "Neighbor", "Host", "Cousin"],
  },
  {
    id: "ambassadors-club",
    name: "Ambassadors Club",
    roles: ["Chef", "Server", "Host", "Diner", "Tandoor Cook", "Bartender", "Busser", "Regular"],
  },
];

export type PackId = "classic" | "new-york" | "tjs-nyc";

export type PackDef = {
  id: PackId;
  name: string;
  locations: LocationDef[];
};

export const PACKS: PackDef[] = [
  { id: "classic", name: "Classic", locations: LOCATIONS },
  { id: "new-york", name: "New York", locations: NEW_YORK },
  { id: "tjs-nyc", name: "TJ's NYC", locations: TJS_NYC },
];

export const DEFAULT_PACK_ID: PackId = "classic";

export function packById(id: string | null | undefined): PackDef | undefined {
  return PACKS.find((pack) => pack.id === id);
}

export function packOrClassic(id: string | null | undefined): PackDef {
  return packById(id) ?? PACKS[0];
}

export function locationsForPack(id: string | null | undefined): LocationDef[] {
  return packOrClassic(id).locations;
}

export function locationById(id: string): LocationDef | undefined {
  for (const pack of PACKS) {
    const found = pack.locations.find((location) => location.id === id);
    if (found) return found;
  }
  return undefined;
}
